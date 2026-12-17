"""Step 10. Stream mapped land, water and roads to the outer A10 carriageway.

Input data, output conventions and one-command reproduction in docs/orbital-v409.md.
Derived map database © OpenStreetMap contributors (ODbL 1.0).
"""

from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import math
import struct
from collections import Counter
from pathlib import Path
from typing import Iterator

import numpy as np
import pyproj
import shapely as s
from shapely.geometry import shape

if __package__:
  from .build_regional_scope_v409 import A10, perimeter, source, uncovered
else:
  from build_regional_scope_v409 import A10, perimeter, source, uncovered

ROOT = Path(__file__).resolve().parents[1]
GEO = ROOT / "geo_data/regierungsviertel"
TS = ROOT / "src/app/src"
SIZE = 2048
Q = 20  # 5 cm. Never change the retained A10 centre/edge owners.
PROJECT = pyproj.Transformer.from_crs(4326, 25833, always_xy=True).transform
LAND = {
  "residential": 1,
  "commercial": 2,
  "retail": 2,
  "industrial": 2,
  "railway": 2,
  "construction": 3,
  "farmyard": 3,
  "quarry": 3,
  "farmland": 4,
  "orchard": 5,
  "plant_nursery": 5,
  "vineyard": 5,
  "allotments": 6,
  "recreation_ground": 7,
  "cemetery": 7,
  "meadow": 8,
  "grass": 9,
  "village_green": 9,
  "forest": 10,
  "reservoir": 14,
  "basin": 14,
}
NATURAL = {
  "beach": 3,
  "sand": 3,
  "grassland": 8,
  "wood": 10,
  "scrub": 11,
  "heath": 12,
  "wetland": 13,
  "water": 14,
}
LEISURE = {"park": 7, "garden": 7, "pitch": 9, "golf_course": 8}
WAYS = {
  "path": (17, 1.7),
  "bridleway": (17, 2.4),
  "footway": (17, 2),
  "steps": (17, 2),
  "cycleway": (18, 2.6),
  "track": (19, 3.3),
  "service": (20, 3.6),
  "pedestrian": (20, 4),
  "living_street": (21, 5),
  "residential": (21, 5.5),
  "unclassified": (21, 5.5),
  "tertiary": (22, 6.2),
  "secondary": (23, 7),
  "primary": (24, 7.5),
  "trunk": (25, 8),
  "motorway": (26, 9.5),
}
CHANNELS = {
  "ditch": (15, 1.1),
  "drain": (15, 1.5),
  "stream": (16, 2.2),
  "canal": (16, 6.5),
  "river": (16, 6.5),
}
LABELS = [
  "exclusion",
  "housing",
  "business",
  "open",
  "farmland",
  "orchards",
  "allotments",
  "parks",
  "meadow",
  "grass",
  "forest",
  "scrub",
  "heath",
  "marsh",
  "water",
  "ditches",
  "channels",
  "paths",
  "cycles",
  "tracks",
  "service",
  "residential",
  "tertiary",
  "secondary",
  "primary",
  "trunk",
  "motorway",
  "a10",
]


def read(path: Path) -> dict:
  data = path.read_bytes()
  return json.loads(gzip.decompress(data) if path.suffix == ".gz" else data)


def digest(path: Path) -> str:
  with path.open("rb") as stream:
    return hashlib.file_digest(stream, "sha256").hexdigest()


def coordinates(x: np.ndarray, y: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
  a, b = PROJECT(x, y)
  return a - 389500, 5820000 - b


def road(tags: dict) -> tuple[int, int] | None:
  if (
    tags.get("tunnel", "no") != "no"
    or tags.get("covered") == "yes"
    or tags.get("area") == "yes"
  ):
    return None
  hw = tags.get("highway", "")
  link = hw.endswith("_link")
  choice = WAYS.get(hw.removesuffix("_link")) or CHANNELS.get(tags.get("waterway"))
  if not choice:
    return None
  k, width = choice
  if link:
    width = 5.0
  if k >= 21:
    try:
      n = int(tags.get("lanes", ""))
      if 1 <= n <= 8:
        width = n * (3.5 if k >= 25 else 3.1) + (
          2.5 if hw == "motorway" else 1.5 if link else 0.4
        )
    except ValueError:
      pass
  try:
    metres = float(tags.get("width", "").replace(",", ".").removesuffix("m").strip())
    if 0.25 <= metres <= 42:
      width = metres
  except ValueError:
    pass
  return k, round(width * 100)


def extract(path: Path, dest: Path, mask: s.Geometry, routes: list) -> None:
  """Only keep bounded candidates on disk. No PBF data enters the viewer."""
  import osmium as o

  fields = ["natural", "landuse", "leisure", "waterway", "building"]
  fp = (
    o.FileProcessor(str(path))
    .with_locations("sparse_mem_array")
    .with_areas(o.filter.KeyFilter(*fields))
    .with_filter(o.filter.EntityFilter(o.osm.AREA | o.osm.WAY))
    .with_filter(o.filter.KeyFilter("highway", *fields))
  )
  fac = o.geom.WKBFactory()
  known = {int(r["id"].split("/")[1]) for r in routes}
  footprints = s.box(7980, 10480, 14520, 16520)
  s.prepare(mask)
  count = bad = 0
  rows = []

  def flush() -> None:
    nonlocal count
    geos = s.from_wkb([v[3] for v in rows])
    # Geographic envelope filter only. The final cut is the exact XZ polygon.
    idx = np.flatnonzero(s.intersects(geos, s.box(12.78, 52.27, 13.83, 52.74)))
    if len(idx):
      geos = s.transform(geos[idx], coordinates, interleaved=False)
      for i in np.flatnonzero(s.intersects(mask, geos)):
        key, kind, width, _ = rows[idx[i]]
        if kind == 0 and not footprints.intersects(geos[i]):
          continue
        payload = s.to_wkb(geos[i])
        stream.write(struct.pack("<qBHI", key, kind, width, len(payload)))
        stream.write(payload)
        count += 1
    rows.clear()

  with dest.open("wb") as stream:
    for obj in fp:
      t = obj.tags
      area = obj.is_area()
      if area:
        k = (
          NATURAL.get(t.get("natural"))
          or LAND.get(t.get("landuse"))
          or LEISURE.get(t.get("leisure"))
        )
        if not k and t.get("waterway") == "riverbank":
          k = 14
        if not k:
          if not t.get("building"):
            continue
          # Only the Schönefeld addition has ordinary city buildings here.
          first = next(iter(obj.outer_rings()))[0].location
          if not first.valid() or not (
            13.48 < first.lon < 13.64 and 52.35 < first.lat < 52.44
          ):
            continue
          k = 0
        width = 0
        key = obj.orig_id() * (1 if obj.from_way() else -1)
      else:
        if ("highway" not in t and "waterway" not in t) or obj.id in known:
          continue
        detail = road(t)
        if not detail:
          continue
        k, width = detail
        key = obj.id
      try:
        line = (
          fac.create_multipolygon(obj) if area else fac.create_linestring(obj.nodes)
        )
      except RuntimeError:
        bad += 1
        continue
      rows.append((key, k, width, bytes.fromhex(line)))
      if len(rows) >= 8192:
        flush()
    if rows:
      flush()
  print("Regional candidates", count, "invalid sources", bad, flush=True)


def candidates(path: Path, routes: list) -> Iterator[tuple[int, int, int, s.Geometry]]:
  with path.open("rb") as stream:
    while header := stream.read(15):
      key, kind, width, size = struct.unpack("<qBHI", header)
      yield key, kind, width, s.from_wkb(stream.read(size))
  for record in routes:
    tags = record["tags"]
    _, width = road(tags) or (27, 500)
    yield (
      int(record["id"].split("/")[1]),
      27 if record["main"] else 26,
      width,
      shape(record["renderGeometry"]),
    )


def projected(cache: Path, routes: list, scope: s.Geometry) -> tuple[np.ndarray, ...]:
  """Deduplicate overlapping extracts by OSM entity, including dual-use ways."""
  seen = set()
  rows = []
  for stem in ("berlin", "brandenburg"):
    for key, k, w, g in candidates(
      cache / (stem + ".bin"), routes if stem == "brandenburg" else []
    ):
      value = (key, k > 14)
      if value not in seen:
        rows.append((key, k, w, g))
        seen.add(value)
  keys = np.array([r[0] for r in rows], np.int64)
  kinds = np.array([r[1] for r in rows], np.uint8)
  widths = np.array([r[2] for r in rows], np.uint16)
  shapes = np.array([r[3] for r in rows], object)
  del rows, seen
  s.prepare(scope)
  keep = np.flatnonzero(s.intersects(scope, shapes))
  keep = keep[np.lexsort((keys[keep], kinds[keep]))]
  shapes = shapes[keep]
  bad = ~s.is_valid(shapes)
  shapes[bad] = s.make_valid(shapes[bad])
  print("Inside mask", len(keep), "repaired", sum(bad), flush=True)
  return keys[keep], kinds[keep], widths[keep], shapes


def cropped(
  geos: np.ndarray, mask: s.Geometry, perimeter_rows: np.ndarray, tile: s.Geometry
) -> tuple[np.ndarray, np.ndarray]:
  """Preserve holes at tile margins. Never join separate paths."""
  s.prepare(mask)
  inside = s.contains(mask, geos)
  cut = ~inside & ~perimeter_rows
  geos[cut] = s.intersection(geos[cut], mask)
  # The outer carriageway defines the edge of the scope. Intersecting it
  # with a newly noded version of itself can lose collinear pieces when
  # float coordinates differ in the last bit. Keep every mapped centreline.
  if np.any(perimeter_rows):
    geos[perimeter_rows] = s.intersection(geos[perimeter_rows], tile)
  multi = np.any(s.get_type_id(geos) >= 4)
  if multi:
    geos, index = s.get_parts(geos, return_index=True)
    while np.any(s.get_type_id(geos) >= 4):
      geos, subindex = s.get_parts(geos, return_index=True)
      index = index[subindex]
  else:
    index = np.arange(len(geos))
  return geos, index


def grid_forest(
  x: int, z: int, size: int, parts: np.ndarray, types: np.ndarray, widths: np.ndarray
) -> np.ndarray:
  """Sparse illustrative marks inside woodland, avoiding mapped roads/water."""
  woods = parts[types == 10]
  if not len(woods):
    return np.empty((0, 2), dtype="<u2")
  rng = np.random.default_rng((x * 81331 + z * 10993) & 0xFFFFFFFF)
  a = np.arange(16, size, 32)
  coords = np.stack(np.meshgrid(a, a), axis=-1).reshape(-1, 2)
  coords += rng.integers(-14, 15, coords.shape) + [x, z]
  forest = s.STRtree(woods)
  points = s.points(coords)
  may = np.unique(forest.query(points, predicate="within")[0])
  free = np.ones(len(may), bool)
  # Omit trunks along forest margins too. Retain the whole road buffer.
  exclude = (types != 10) & (types != 9) & (types != 8) & (types != 7)
  avoid = np.concatenate((parts[exclude], s.boundary(woods)))
  distance = np.concatenate((widths[exclude] * 0.005 + 6, np.full(len(woods), 3.0)))
  hits = s.STRtree(points[may]).query(avoid, predicate="dwithin", distance=distance)
  free[hits[1]] = False
  return ((coords[may[free]] - [x, z]) * Q).astype("<u2")


def write_points(body: bytearray, coords: list[list[int]]) -> None:
  body.extend(struct.pack("<HHH", len(coords), *coords[0]))
  x, z = coords[0]
  for nx, nz in coords[1:]:
    for d in (nx - x, nz - z):
      n = int(d)
      n = (n << 1) ^ (n >> 31)
      while n >= 128:
        body.append(128 + (n & 127))
        n >>= 7
      body.append(n)
    x, z = nx, nz


def packet(
  x: int,
  z: int,
  size: int,
  mask: s.Geometry,
  rows: np.ndarray,
  dataset: tuple,
  stats: dict,
) -> Iterator[tuple[list, bytes]]:
  if not len(rows) or mask.is_empty:
    return
  keys, kinds, widths, source = dataset
  parts, sub = cropped(
    source[rows], mask, kinds[rows] == 27, s.box(x, z, x + size, z + size)
  )
  ii = rows[sub]
  active = (s.get_type_id(parts) == np.where(kinds[ii] <= 14, 3, 1)) & ~s.is_empty(
    parts
  )
  ii, parts = ii[active], parts[active]
  if not len(parts):
    return
  lengths = s.get_num_coordinates(parts)
  cost = int(
    np.dot(
      lengths.astype(np.int64),
      np.select([kinds[ii] < 15, kinds[ii] < 21], [1, 2], default=4),
    )
  )
  if cost > 44500:
    half = size // 2
    if half < 128:
      raise ValueError((x, z, cost))
    for dx in (x, x + half):
      for dz in (z, z + half):
        limit = s.box(dx, dz, dx + half, dz + half)
        small = rows[s.intersects(source[rows], limit)]
        yield from packet(dx, dz, half, mask.intersection(limit), small, dataset, stats)
    return
  trees = grid_forest(x, z, size, parts, kinds[ii], widths[ii])
  body = bytearray()
  nv = nf = records = 0
  # Snap to the 5 cm wire grid only after clipping. Precision reduction
  # prevents zero-width waterways, holes or tracks poisoning triangulation.
  reduced = s.set_precision(parts, 1 / Q)
  shapes, origin = s.get_parts(reduced, return_index=True)
  valid = ~s.is_empty(shapes)
  shapes, ii = shapes[valid], ii[origin[valid]]
  if not len(shapes):
    return
  # Bulk coordinate access keeps a city-scale build feasible.
  holes = s.get_num_interior_rings(shapes)
  count = s.get_num_coordinates(shapes)
  coords = np.rint((s.get_coordinates(shapes) - [x, z]) * Q).astype(np.int32)
  assert coords.min() >= 0 and coords.max() <= size * Q
  coords = coords.tolist()
  pos = 0
  for i, ng, n, geom in zip(ii, holes, count, shapes, strict=True):
    k = int(kinds[i])
    if k:
      key = int(keys[i])
      width = int(widths[i])
      tint = key % 11
      body.extend(struct.pack("<BBH", k, tint, ng + 1 if k < 15 else width))
      records += 1
      if ng:
        p = pos
        for m in s.get_num_coordinates(s.get_rings(geom)):
          write_points(body, coords[p : p + m - 1])
          p += m
        assert p == pos + n
      else:
        write_points(body, coords[pos : pos + n - int(k < 15)])
      if k < 15:
        nv += n - ng - 1
        nf += n + ng
      else:
        bands = 2 if k < 21 else 4
        nv += n * bands
        nf += 2 * (n - 1) * (bands - 1)
      stats["owners"][k].add(key)
      stats["pieces"][k] += 1
    pos += n
  if not records:
    return
  assert 0 < nv <= 65535 and 0 <= nf <= 150_000
  header = struct.pack("<4sHHHI", b"A409", records, len(trees), nv, nf)
  raw = header + trees.tobytes() + body
  data = gzip.compress(raw, compresslevel=8, mtime=0)
  stats["trees"] += len(trees)
  stats["vertices"] += int(nv)
  stats["maxVertices"] = max(stats["maxVertices"], int(nv))
  stats["maxTrees"] = max(stats["maxTrees"], len(trees))
  stats["maxGeometry"] = max(
    stats["maxGeometry"], int(nv * 10 + nf * 6 + len(trees) * 76)
  )
  yield [x, z, size, len(data), len(raw)], data


def build(
  cache: Path, scope: s.Geometry, routes: list, folder: Path, towns: s.Geometry
) -> dict:
  dataset = projected(cache, routes, scope)
  main = dataset[1] == 27
  dataset[-1][main] = s.difference(dataset[-1][main], towns)
  lookup = s.STRtree(dataset[-1])
  index = []
  hashes = {}
  urls = []
  output = folder / "data/orbitalV409"
  output.mkdir(parents=True, exist_ok=True)
  report = dict(
    owners=[set() for _ in LABELS],
    pieces=Counter(),
    trees=0,
    vertices=0,
    maxTrees=0,
    maxVertices=0,
    maxGeometry=0,
  )
  a, b, c, d = scope.bounds
  boxes = SIZE * 4
  for x in range(math.floor(a / boxes) * boxes, math.ceil(c / boxes) * boxes, boxes):
    for z in range(math.floor(b / boxes) * boxes, math.ceil(d / boxes) * boxes, boxes):
      bounds = s.box(x, z, x + boxes, z + boxes)
      if not scope.intersects(bounds):
        continue
      bank = bytearray()
      local = bounds.intersection(scope)
      for dx in range(x, x + boxes, SIZE):
        for dz in range(z, z + boxes, SIZE):
          tile = s.box(dx, dz, dx + SIZE, dz + SIZE)
          if not local.intersects(tile):
            continue
          rows = np.sort(lookup.query(tile, predicate="intersects"))
          for row, data in packet(
            dx, dz, SIZE, tile.intersection(local), rows, dataset, report
          ):
            index.append(row + [len(urls), len(bank)])
            bank += data
      if not bank:
        continue
      assert len(bank) < 2 * 1024 * 1024
      name = f"orbital-{x // boxes}_{z // boxes}.bin"
      hashes[name] = hashlib.sha256(bank).hexdigest()
      urls.append(f'  new URL("./data/orbitalV409/{name}?no-inline", import.meta.url),')
      (output / name).write_bytes(bank)
      print(name, len(index), len(bank), flush=True)
  for path in output.glob("orbital-*.bin"):
    if path.name not in hashes:
      path.unlink()
  (folder / "orbitalBanksV409.ts").write_text(
    "// Generated by scripts/build_orbital_v409.py.\nexport const orbitalBanksV409 = [\n"
    + "\n".join(urls)
    + "\n];\n"
  )
  (folder / "data/orbitalTilesV409.json").write_text(
    json.dumps(index, separators=(",", ":")) + "\n"
  )
  report.update(
    packets=len(index),
    areaM2=round(scope.area, 3),
    wireBytes=sum(r[3] for r in index),
    maxPacketBytes=max(r[3] for r in index),
    maxDecodedBytes=max(r[4] for r in index),
    banks=hashes,
  )
  report["owners"] = {
    label: len(report["owners"][i]) for i, label in enumerate(LABELS) if i
  }
  report["pieces"] = {label: report["pieces"][i] for i, label in enumerate(LABELS) if i}
  return report


INPUT = {
  "berlin": "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1",
  "brandenburg": "328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63",
}


def main() -> None:
  cli = argparse.ArgumentParser(description=__doc__)
  cli.add_argument("cache", type=Path)
  cli.add_argument("--berlin", type=Path)
  cli.add_argument("--brandenburg", type=Path)
  cli.add_argument(
    "--boundary",
    type=Path,
    help="Potsdam and Kleinmachnow union from build_potsdam_base_v409.py",
  )
  cli.add_argument("--extract-only", action="store_true")
  args = cli.parse_args()
  args.cache.mkdir(exist_ok=True, parents=True)
  data = source(A10)
  routes = json.loads(gzip.decompress(data))["records"]
  for key, expected in INPUT.items():
    path = getattr(args, key)
    if path:
      if digest(path) != expected:
        raise ValueError(f"{key} input mismatch")
      extract(path, args.cache / (key + ".bin"), perimeter(), routes)
  if args.extract_only:
    return
  if args.boundary:
    towns = s.from_wkb(args.boundary.read_bytes())
  else:
    towns = s.union_all(
      [
        shape(f["geometry"])
        for f in json.loads(source(GEO / "potsdamBaseBoundsV409.json"))["features"]
      ]
    )
  mask = uncovered().difference(towns)
  report = build(args.cache, mask, routes, TS, towns)
  report.update(
    sources=INPUT,
    license="© OpenStreetMap contributors (ODbL 1.0), Geofabrik extracts. Earlier terrain subtracted.",
    a10V347=hashlib.sha256(data).hexdigest(),
    coordinates="EPSG:25833, x=E-389500, z=5820000-N, 5 cm rendering grid",
  )
  print(report)
  (ROOT / "docs/orbitalSourcesV409.json").write_text(
    json.dumps(report, indent=2, ensure_ascii=False) + "\n"
  )


if __name__ == "__main__":
  main()
