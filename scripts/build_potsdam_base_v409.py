"""Step 10. Stream Potsdam and Kleinmachnow inside their OSM boundaries.

Source, coordinate conventions and estimated parts are listed in
docs/potsdamBaseV409.md. Run extract first, then pack.
"""

import argparse
import gzip
import hashlib
import json
import math
import re
import struct
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
import osmium as o
import shapely as s
from pyproj import Transformer

if __package__:
  from .build_palaces_v409 import exclusions
  from .build_regional_scope_v409 import previous
else:
  from build_palaces_v409 import exclusions
  from build_regional_scope_v409 import previous

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app/src"
DATA = APP / "data/potsdamBaseV409"
MANIFEST = ROOT / "geo_data/regierungsviertel"
TO_METRES = Transformer.from_crs(4326, 25833, always_xy=True)
TILE = 512
CITIES = {"Potsdam", "Kleinmachnow"}


def project(lon: float, lat: float) -> tuple:
  x, y = TO_METRES.transform(lon, lat)
  return x - 389500, 5820000 - y


def extract(pbf: Path, cache: Path) -> None:
  cache.mkdir(parents=True, exist_ok=True)
  with pbf.open("rb") as f:
    digest = hashlib.file_digest(f, "sha256").hexdigest()
  print("Source", digest, flush=True)
  shapes = o.geom.WKBFactory()
  areas = {}
  kinds = (
    "building",
    "natural",
    "landuse",
    "leisure",
    "highway",
    "waterway",
    "railway",
    "boundary",
    "amenity",
    "man_made",
  )
  # Keep only useful prefiltered candidates in the local offline staging file.
  # Administrative relations are needed in their entirety before clipping.
  it = (
    o.FileProcessor(str(pbf))
    .with_locations("sparse_mem_array")
    .with_areas(o.filter.KeyFilter(*kinds))
    .with_filter(o.filter.EntityFilter(o.osm.NODE | o.osm.WAY | o.osm.AREA))
    .with_filter(o.filter.KeyFilter(*kinds))
  )
  counts = Counter()
  with (cache / "candidates.ndjson").open("w") as file:
    for obj in it:
      area = obj.is_area()
      node = obj.is_node()
      if node:
        if obj.tags.get("natural") != "tree":
          continue
        loc = obj.location
      elif area:
        outer = next(iter(obj.outer_rings()), None)
        if outer is None:
          continue
        loc = outer[0].location
      else:
        if len(obj.nodes) < 2 or not (
          "highway" in obj.tags or "railway" in obj.tags or "waterway" in obj.tags
        ):
          continue
        loc = obj.nodes[0].location
      if not loc.valid() or not (12.68 < loc.lon < 13.35 and 52.22 < loc.lat < 52.65):
        continue
      tags = dict(obj.tags)
      source = (-1 if area and not obj.from_way() else 1) * (
        obj.orig_id() if area else obj.id
      )
      try:
        raw = (
          shapes.create_point(obj)
          if node
          else shapes.create_multipolygon(obj)
          if area
          else shapes.create_linestring(obj)
        )
      except RuntimeError:
        counts["incomplete"] += 1
        continue
      if (
        area
        and tags.get("boundary") == "administrative"
        and tags.get("name") in CITIES
        and tags.get("admin_level") in {"6", "8"}
      ):
        shape = s.transform(s.from_wkb(raw), project, interleaved=False)
        areas[tags["name"]] = (source, shape.buffer(0))
        print(tags["name"], source, shape.area, shape.bounds, flush=True)
        if set(areas) == CITIES:
          (cache / "boundary.wkb").write_bytes(
            s.to_wkb(s.union_all([g for _, g in areas.values()]))
          )
      elif "boundary" not in tags:
        kind = "pt" if node else "area" if area else "line"
        counts[kind] += 1
        print(json.dumps([kind, source, tags, raw], separators=(",", ":")), file=file)
  if set(areas) != CITIES:
    raise ValueError(f"Missing boundaries {areas.keys()}")
  info = {
    "pbf": digest,
    "areas": {k: [n, s.to_wkb(p, hex=True)] for k, (n, p) in areas.items()},
    "candidates": counts,
  }
  (cache / "area.json").write_text(json.dumps(info))
  print(counts)


ROADS = {
  "motorway": 9,
  "trunk": 8,
  "primary": 7.5,
  "secondary": 7,
  "tertiary": 6,
  "residential": 5.5,
  "unclassified": 5,
  "living_street": 4.5,
  "service": 3.6,
  "track": 2.7,
  "footway": 1.8,
  "path": 1.5,
  "cycleway": 2.2,
  "pedestrian": 5,
  "steps": 2,
  "bridleway": 1.6,
}
LAYER = {
  "wood": 1,
  "forest": 1,
  "scrub": 2,
  "park": 3,
  "garden": 3,
  "grass": 4,
  "meadow": 4,
  "recreation_ground": 4,
  "grassland": 4,
  "farmland": 5,
  "orchard": 6,
  "vineyard": 6,
  "water": 7,
  "riverbank": 7,
  "wetland": 8,
  "sand": 9,
  "beach": 9,
  "residential": 10,
  "commercial": 11,
  "retail": 11,
  "industrial": 11,
  "allotments": 12,
  "pitch": 13,
  "cemetery": 14,
  "parking": 15,
  "pedestrian": 16,
  "construction": 17,
  "school": 18,
  "hospital": 18,
  "university": 18,
}
TINY = {"detached", "semidetached_house", "house", "terrace", "bungalow", "farm"}
LOW = {
  "shed",
  "garage",
  "garages",
  "hut",
  "cabin",
  "allotment_house",
  "carport",
  "roof",
  "greenhouse",
  "barn",
}
HALL = {
  "industrial",
  "warehouse",
  "manufacture",
  "hangar",
  "sports_hall",
  "supermarket",
}
COLOURS = {
  "white": 1,
  "beige": 2,
  "cream": 2,
  "yellow": 3,
  "orange": 4,
  "red": 5,
  "brown": 6,
  "grey": 7,
  "gray": 7,
  "black": 8,
  "green": 9,
  "silver": 7,
  "pink": 10,
  "blue": 11,
  "terracotta": 5,
}


def number(value: str | None) -> float:
  m = re.match(r"^(\d+(?:[.,]\d+)?)(?:\s*m)?$", value.strip()) if value else None
  return float(m[1].replace(",", ".")) if m else 0.0


def colour(tone: str) -> int:
  return COLOURS.get(tone.lower().strip(), 0)


def building(tags: dict, source: int, area: float, counts: Counter) -> bytes:
  kind = tags["building"]
  levels = number(tags.get("building:levels"))
  measured = number(tags.get("height"))
  low = kind in LOW or (area < 40 and not levels)
  pitched = tags.get("roof:shape") in (
    "hipped",
    "gabled",
    "half-hipped",
    "pyramidal",
    "mansard",
    "gambrel",
    "skillion",
  )
  style = (
    1
    if low
    else 2
    if kind in HALL
    else 3
    if kind in TINY or area < 145
    else 4
    if area < 900
    else 5
  )
  if "roof:shape" not in tags:
    pitched = style == 3 or (style == 4 and levels <= 4 and area < 425)
  y0 = number(tags.get("min_height")) or 3.1 * number(tags.get("building:min_level"))
  # Distinguish the low terracotta rows on Mittelstraße from the adjacent
  # lighter Baroque plaster fronts and the 20th-century slab estates.
  dutch = (
    tags.get("addr:postcode") == "14467"
    and tags.get("addr:street") == "Mittelstraße"
    and not low
  )
  if dutch:
    style = 6
    counts["mittelstrasse"] += 1
    if "roof:shape" not in tags:
      pitched = True
  floors = levels or [0, 1, 1, 2, 3, 4, 2][style]
  high = measured or floors * 3.1 + (2.4 if pitched else 0.45)
  if not levels and not measured:
    high = 3.1 if low else 8.5 if kind in HALL else high
  high = max(0.5, min(240.0, high))
  counts["taggedHeight" if measured else "taggedLevels" if levels else "estimated"] += 1
  if not levels and measured and not low:
    floors = max(1, round((high - y0) / 3.3))
  return struct.pack(
    "<iHHBBBB",
    source,
    round(high * 100),
    round(min(y0, high - 0.35) * 100),
    min(99, max(1, round(floors))),
    style + 8 * pitched + 16 * (tags.get("roof:shape") == "gabled"),
    colour(tags.get("building:colour", ""))
    or (5 if tags.get("building:material") == "brick" else 0),
    colour(tags.get("roof:colour", "")),
  )


def road(t: dict) -> tuple[int, float]:
  if (
    t.get("tunnel", "no") != "no"
    or t.get("area") == "yes"
    or t.get("location") == "underground"
  ):
    return 0, 0.0
  h = t.get("highway", "")
  if h.endswith("_link"):
    h = "service"
  width = number(t.get("width"))
  if h in ROADS:
    code = (
      32
      if h in ("footway", "path", "track", "steps", "bridleway", "pedestrian")
      else 33
      if h == "cycleway"
      else 34
      if h == "service"
      else 35
    )
    return code, (width or ROADS[h])
  if t.get("railway") in ("rail", "light_rail", "tram", "narrow_gauge"):
    return 36, 2.55
  if t.get("waterway") in ("stream", "ditch", "drain"):
    return 37, width or 1.4
  return 0, 0.0


def land(t: dict) -> int:
  for key in ("natural", "landuse", "leisure", "amenity", "waterway", "highway"):
    if t.get(key) in LAYER:
      return LAYER[t[key]]
  return 0


def parts(g: s.Geometry, cls: type):
  if g.is_empty:
    return
  if isinstance(g, cls):
    yield g
  elif hasattr(g, "geoms"):
    for p in g.geoms:
      yield from parts(p, cls)


def poly(geo: s.Geometry) -> s.Geometry:
  return geo if geo.is_valid else geo.buffer(0)


def candidates(cache: Path, bounds: s.Geometry, counts: Counter):
  # Filter and transform batches natively, before the detailed clip.
  from itertools import batched

  with (cache / "candidates.ndjson").open() as f:
    for batch in batched(f, 4096):
      rows = [json.loads(line) for line in batch]
      wkbs = s.from_wkb([r[3] for r in rows])
      projected = s.transform(wkbs, project, interleaved=False)
      for i in np.flatnonzero(s.intersects(bounds, projected)):
        kind, source, tags, _ = rows[i]
        g = projected[i]
        if kind == "pt":
          yield 21, g, round(min(32, number(tags.get("height")) or 8 + source % 9) * 5)
          continue
        if kind == "line":
          code, w = road(tags)
          if code:
            if tags.get("bridge", "no") != "no":
              code += 8
            yield code, g, min(255, max(2, round(10 * w)))
          continue
        if (
          tags.get("building", "no") != "no"
          and tags.get("location") != "underground"
          and tags.get("building")
          not in {"construction", "proposed", "ruins", "demolished"}
        ):
          for part in parts(poly(g), s.Polygon):
            if part.area >= 1:
              yield 20, part, (source, tags)
          continue
        code = land(tags)
        if code and ("highway" not in tags or tags.get("area") == "yes"):
          yield code, poly(g), None


def cells(g: s.Geometry):
  a, b, c, d = g.bounds
  for x in range(math.floor(a / TILE) * TILE, math.floor(c / TILE) * TILE + 1, TILE):
    for z in range(math.floor(b / TILE) * TILE, math.floor(d / TILE) * TILE + 1, TILE):
      yield x, z


def keep(g: s.Geometry, cell: s.Geometry) -> s.Geometry:
  return g if cell.covers(g) else g.intersection(cell)


def rings(p: s.Polygon) -> list[np.ndarray]:
  return [s.get_coordinates(r)[:-1] for r in [p.exterior, *p.interiors]]


def encode_line(coords: np.ndarray, x: int, z: int) -> bytes:
  values = np.rint((coords - [x, z]) * 50).astype(np.int32)
  values[1:] = values[1:] - values[:-1]
  if np.max(np.abs(values)) > 32767:
    raise ValueError(f"Oversized ring {x} {z}")
  return struct.pack("<H", len(coords)) + values.astype("<i2").tobytes()


def canopy(cases: list, x: int, z: int) -> list:
  masks = []
  woods = []
  for code, g, data in cases:
    if code == 1:
      woods.append(g)
    if code in (7, 20, 21, 37) or code >= 32:
      masks.append(
        g.buffer(min(18, data * 0.05 + 2.5) if code >= 32 else 4, quad_segs=2)
      )
  if not woods:
    return []
  forest = s.union_all(woods)
  s.prepare(forest)
  rng = np.random.default_rng((x * 61441 + z) % 2**32)
  xx, zz = np.meshgrid(
    np.arange(x + 6.4, x + TILE, 12.8), np.arange(z + 6.4, z + TILE, 12.8)
  )
  xx = xx.ravel() + rng.uniform(-4.9, 4.9, xx.size)
  zz = zz.ravel() + rng.uniform(-4.9, 4.9, zz.size)
  valid = s.contains_xy(forest, xx, zz)
  pts = s.points(xx[valid], zz[valid])
  if masks and len(pts):
    indices, _ = s.STRtree(masks).query(pts, predicate="intersects")
    pts = np.delete(pts, np.unique(indices))
  return [(22, p, h) for p, h in zip(pts, rng.integers(63, 112, len(pts)), strict=True)]


def packets(cases: list, x: int, z: int, size: int, counts: Counter):
  # Avoid loading an entire dense city centre in a single frame on touch.
  cost = sum(
    s.get_num_coordinates(g) * (5 if code == 20 else 4 if code > 30 else 1)
    for code, g, _ in cases
  )
  if cost > 29500 and size > 128:
    half = size // 2
    for dx in (0, half):
      for dz in (0, half):
        u = x + dx
        v = z + dz
        rect = s.box(u, v, u + half, v + half)
        s.prepare(rect)
        split = []
        for code, g, data in cases:
          if 20 <= code <= 22:
            c = g.centroid
            if u <= c.x < u + half and v <= c.y < v + half:
              split.append((code, g, data))
          elif rect.intersects(g):
            split.append((code, keep(g, rect), data))
        if split:
          yield from packets(split, u, v, half, counts)
    return
  frame = bytearray()
  for code, g, data in cases:
    if code in (21, 22):
      frame += struct.pack(
        "<BhhB", code, round((g.x - x) * 50), round((g.y - z) * 50), data
      )
      counts[str(code)] += 1
    elif code >= 32:
      for path in parts(g, s.LineString):
        if path.length > 0.1:
          frame += bytes([code, data]) + encode_line(s.get_coordinates(path), x, z)
          counts[str(code)] += 1
    else:
      for p in parts(g, s.Polygon):
        if p.area <= 0.03:
          continue
        outline = rings(p)
        frame += struct.pack("<BH", code, len(outline))
        if code == 20:
          frame += data
        for coords in outline:
          frame += encode_line(coords, x, z)
        counts[str(code)] += 1
  if frame:
    payload = gzip.compress(frame, 9, mtime=0)
    yield [x, z, size, len(frame), len(payload)], payload


def split_data(cache: Path, bounds: s.Geometry, exclude: set, counts: Counter) -> dict:
  host = defaultdict(list)
  rects = {}
  s.prepare(bounds)
  hidden = set()
  for code, g, meta in candidates(cache, bounds, counts):
    if code == 20:
      source, tags = meta
      if source in exclude:
        hidden.add(source)
        counts["authorModel"] += 1
        continue
      c = g.centroid
      if bounds.covers(c):
        host[next(cells(c))].append((code, g, building(tags, source, g.area, counts)))
      continue
    if code == 21:
      host[next(cells(g))].append((code, g, meta))
      continue
    inside = keep(g, bounds)
    if inside.is_empty:
      continue
    for x, z in cells(inside):
      if (x, z) not in rects:
        rects[x, z] = s.box(x, z, x + TILE, z + TILE)
        s.prepare(rects[x, z])
      piece = keep(inside, rects[x, z])
      if not piece.is_empty:
        host[x, z].append((code, piece, meta))
  with (cache / "ground.ndjson").open("w") as out:
    for items in host.values():
      for code, geometry, _ in items:
        if code < 20:
          print(json.dumps([code, s.to_wkb(geometry, hex=True)]), file=out)
  print(
    "Clipped",
    len(host),
    counts,
    "No previous shell for",
    sorted(exclude - hidden),
    flush=True,
  )
  for x, z in cells(bounds):
    piece = bounds.intersection(s.box(x, z, x + TILE, z + TILE))
    if piece.area > 0:
      host[x, z].append((0, piece, None))
      host[x, z].extend(canopy(host[x, z], x, z))
  return host


def pack(cache: Path) -> None:
  info = json.loads((cache / "area.json").read_text())
  features = []
  for name, (source, hexwkb) in info["areas"].items():
    shape = s.from_wkb(hexwkb)
    features.append(
      {
        "type": "Feature",
        "properties": {
          "name": name,
          "osmRelation": -source,
          "areaM2": round(shape.area),
        },
        "geometry": s.geometry.mapping(shape),
      }
    )
  bounds = s.from_wkb((cache / "boundary.wkb").read_bytes())
  whole = bounds.area
  bounds = bounds.difference(previous())
  excluded = exclusions()
  counts = Counter()
  grouped = split_data(cache, bounds, set(excluded), counts)
  banks = defaultdict(list)
  for (x, z), cases in sorted(grouped.items()):
    banks[x // 2048, z // 2048].extend(packets(cases, x, z, TILE, counts))
  index = []
  hashes = {}
  DATA.mkdir(parents=True, exist_ok=True)
  urls = []
  for k, bank in enumerate(banks.values()):
    if not bank:
      continue
    filename = f"potsdamBase-{k}.bin"
    urls.append(
      f'  new URL("./data/potsdamBaseV409/{filename}?no-inline",import.meta.url),'
    )
    data = bytearray()
    for row, payload in bank:
      index.append(row + [len(urls) - 1, len(data)])
      data += payload
    hashes[filename] = hashlib.sha256(data).hexdigest()
    (DATA / filename).write_bytes(data)
  for old in DATA.glob("potsdamBase-*.bin"):
    if old.name not in hashes:
      old.unlink()
  (APP / "potsdamBaseBanksV409.ts").write_text(
    "// Generated by scripts/build_potsdam_base_v409.py. Open only one local bank at a time.\nexport const banks = [\n"
    + "\n".join(urls)
    + "\n];\n"
  )
  (APP / "data/potsdamBaseTilesV409.json").write_text(
    json.dumps(index, separators=(",", ":")) + "\n"
  )
  print(
    "Tiles",
    len(index),
    "payload",
    sum(r[4] for r in index),
    "max",
    max(r[3] for r in index),
    "stats",
    counts,
  )
  boundary = {
    "type": "FeatureCollection",
    "crsNote": "viewer XZ metres, EPSG:25833 E-389500, 5820000-N",
    "features": features,
  }
  (MANIFEST / "potsdamBaseBoundsV409.json").write_text(
    json.dumps(boundary, separators=(",", ":")) + "\n"
  )
  record = {
    "pbf": info["pbf"],
    "previousAreaM2": round(whole - bounds.area),
    "newAreaM2": round(bounds.area),
    "source": "© OpenStreetMap contributors, ODbL 1.0, Geofabrik Brandenburg",
    "counts": dict(sorted(counts.items())),
    "excluded": excluded,
    "banks": hashes,
  }
  (MANIFEST / "potsdamBaseSourcesV409.json").write_text(
    json.dumps(record, indent=2, ensure_ascii=False) + "\n"
  )


def main() -> None:
  p = argparse.ArgumentParser(description=__doc__)
  p.add_argument("cache", type=Path)
  p.add_argument("--extract", type=Path)
  args = p.parse_args()
  if args.extract:
    extract(args.extract, args.cache)
  else:
    pack(args.cache)


if __name__ == "__main__":
  main()
