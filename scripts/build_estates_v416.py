"""Generate complementary, owner-keyed Berlin residential blocks from LoD2."""

from __future__ import annotations

import argparse
import base64
import collections
import gzip
import hashlib
import io
import json
import math
import re
import struct
import subprocess
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import shapely as sh

from scripts.build_regional_scope_v409 import DATA, ROOT, previous

# Inclusive sets of 1km CityGML tiles. These are selection areas, not
# administrative boundaries or a claim that every address belongs to an estate.
AREAS = {
  "Märkisches Viertel": (387, 390, 5827, 5829),
  "Fennpfuhl · Lichtenberg": (395, 399, 5819, 5822),
  "Friedrichsfelde · Karlshorst": (397, 400, 5816, 5818),
  "Hohenschönhausen · Welsekiez": (396, 400, 5823, 5826),
  "Gropiusstadt · Britz": (393, 396, 5808, 5811),
  "Falkenhagener Feld": (373, 377, 5822, 5824),
  "Staaken · Heerstraße": (373, 377, 5819, 5821),
  "Buch · Karow": (396, 399, 5831, 5833),
  "Lichterfelde Süd": (384, 385, 5807, 5809),
  "Marienfelde · Lankwitz": (386, 389, 5808, 5810),
  "Allende-Viertel · Köpenick": (403, 405, 5811, 5813),
  "Pankow": (390, 393, 5824, 5826),
  "Reinickendorf · Tegel": (382, 389, 5825, 5826),
  "Siemensstadt · Haselhorst": (379, 383, 5821, 5823),
}
TILES = {
  f"LoD2_{x}_{y}.zip": area
  for area, (x0, x1, y0, y1) in AREAS.items()
  for x in range(x0, x1 + 1)
  for y in range(y0, y1 + 1)
}
URL = "https://gdi.berlin.de/data/a_lod2/atom/"


def candidates(raw: bytes) -> list:
  """Extract residential ground polygons and heights at their original precision."""
  with zipfile.ZipFile(io.BytesIO(raw)) as archive:
    xml = archive.read(next(n for n in archive.namelist() if n.endswith(".xml")))
  result = []
  for b in xml.split(b'<bldg:Building gml:id="')[1:]:
    key = b[:16]
    if not re.fullmatch(rb"DEBE\w{12}", key):
      raise ValueError(f"Unexpected identifier {key!r}")
    if not re.search(rb"<bldg:function>31001_(1010|1110|1120)<", b):
      continue
    if b"<bldg:roofType>1000<" not in b:
      continue
    if not re.search(rb'name="Gemeindeschluessel">\s*<gen:value>110000\d{2}<', b):
      continue
    heights = re.findall(rb"<bldg:measuredHeight [^>]+>([\d.]+)<", b)
    if not heights or max(map(float, heights)) < 14:
      continue
    parts = []
    for part in b.split(b"<bldg:BuildingPart "):
      height = re.search(rb"<bldg:measuredHeight [^>]+>([\d.]+)<", part)
      if not height:
        continue
      for ground in part.split(b"<bldg:GroundSurface ")[1:]:
        ground = ground.partition(b"</bldg:GroundSurface>")[0]
        for polygon in re.findall(rb"<gml:Polygon .*?</gml:Polygon>", ground, re.S):
          rings = []
          for text in re.findall(rb"<gml:posList[^>]*>([^<]+)<", polygon):
            nums = np.fromstring(text, sep=" ").reshape(-1, 3)
            rings.append(
              np.rint((nums[:, :2] - [389500, 5820000]) * [1000, -1000])
              .astype(int)
              .tolist()
            )
          if rings:
            parts.append([float(height[1]), b"<bldg:roofType>1000<" in part, rings])
    if parts:
      result.append([key.decode(), parts])
  return result


def extract(path: Path, tile: str, expected: str) -> None:
  """Cache only the filtered records and file digest. Never retain the raw archive."""
  output = path / (tile + ".json.gz")
  if output.exists():
    if json.loads(gzip.decompress(output.read_bytes()))[0] != expected:
      raise ValueError(f"Different source edition in cache: {tile}")
    return
  archive = ROOT / "geo_data/regierungsviertel/raw/lod2" / tile
  raw = (
    archive.read_bytes()
    if archive.exists()
    else subprocess.check_output(
      ["curl", "-fsSL", "--max-time", "90", "--retry", "2", URL + tile]
    )
  )
  if hashlib.sha256(raw).hexdigest() != expected:
    raise ValueError(f"Different Geoportal edition: {tile}")
  rows = candidates(raw)
  payload = json.dumps([expected, rows], separators=(",", ":")).encode()
  output.write_bytes(gzip.compress(payload, mtime=0))


def screens() -> sh.STRtree:
  """Protect independent housing, science, transport and institution sheets."""
  beds = []
  for file in ("marzahnHousingV405Index", "scienceIndexV409", "mobilityV406Index"):
    bank = json.loads((DATA / (file + ".json")).read_text())
    for key, bounds in bank.get("new", bank).items():
      if file == "mobilityV406Index" and "yard" not in key:
        continue
      beds.append(sh.box(*bounds))
  for f in sorted(DATA.glob("institutionsV406??.json")):
    for encoded in json.loads(f.read_text()).values():
      x, z, items, _ = json.loads(gzip.decompress(base64.b64decode(encoded)))
      for item in items:
        for rings in item[5]:
          pts = np.asarray(rings[0])[:, :2] / 100 + [x, z]
          beds.append(sh.Polygon(pts))
  return sh.STRtree(beds)


def housing(parts: list) -> list:
  """Select flat-roof residential volumes and keep stepped silhouettes."""
  base = []
  for h, flat, rings in parts:
    pts = [np.asarray(r) / 1000 for r in rings]
    p = sh.Polygon(pts[0], pts[1:])
    if p.is_valid and p.area > 0 and h > 0:
      base.append((round(h * 100), flat, p))
  if not base:
    return []
  top = max(h for h, flat, p in base)
  if top < 1400 or sum(p.area for h, flat, p in base) < 88:
    return []
  if not any(flat and h >= 1400 for h, flat, p in base):
    return []
  return sorted(((h, p) for h, flat, p in base), key=lambda r: -r[0])


def separate(spans: list, footprint: sh.Geometry) -> list:
  """Resolve stacked ground sheets in height order. Minor measurement
  differences up to 0.1 m² across an owner keep their original sheets."""
  if sum(p.area for h, p in spans) <= footprint.area + 0.1:
    return spans
  ordered = []
  used = sh.GeometryCollection()
  for h, p in spans:
    exposed = p.difference(used)
    ordered.extend((h, part) for part in sh.get_parts(exposed) if part.area > 0)
    used = used.union(p)
  return ordered


def cardinal(g: sh.Geometry, step: float = 2) -> list[sh.Polygon]:
  """Independent centre sample grid. Consecutive cells form strips."""
  x0, z0, x1, z1 = g.bounds
  xx = np.arange(step * math.floor(x0 / step) + step / 2, x1, step)
  zz = np.arange(step * math.floor(z0 / step) + step / 2, z1, step)
  if not len(xx) or not len(zz):
    return []
  inside = sh.contains_xy(g, xx, zz[:, None])
  rows, edges = np.nonzero(np.diff(inside, axis=1, prepend=False, append=False))
  if not len(edges):
    return []
  xs = xx[0] - step / 2 + step * edges
  zs = zz[rows[::2]] - step / 2
  geom = sh.union_all(sh.box(xs[::2], zs, xs[1::2], zs + step))
  return list(sh.get_parts(sh.simplify(geom, 0)))


def restore_caps(packets: dict) -> None:
  """Only refine the tallest drawn part if the normal 2 m grid missed it.

  Reserve all neighbouring grid cells first. The refined cap takes priority over
  its own lower parts so there are no duplicate volumes below the cap.
  """
  volumes = [
    p for items in packets.values() for _, native in items for _, _, p in native
  ]
  owners = [
    key for items in packets.values() for _, native in items for key, _, _ in native
  ]
  tree = sh.STRtree(volumes)
  added = []
  for items in packets.values():
    for drawn, native in items:
      top = max(h for _, h, _ in drawn)
      if top == max(h for _, h, _ in native):
        continue
      key = drawn[0][0]
      peak = sh.union_all([p for _, h, p in drawn if h == top])
      neighbours = [
        volumes[i] for i in sorted(tree.query(peak.buffer(1))) if owners[i] != key
      ]
      reserved = sh.union_all([*neighbours, *added])
      high = sh.union_all(cardinal(peak, 0.5)).difference(reserved)
      if not high.area:
        raise ValueError(f"No free grid sample for {key}")
      added.append(high)
      lower = [
        (key, h, p)
        for _, h, part in native
        for p in sh.get_parts(part.difference(high))
        if p.area
      ]
      native[:] = [(key, top, p) for p in sh.get_parts(high) if p.area] + lower


def encode(key: str, h: int, polygon: sh.Polygon, tx: int, tz: int) -> bytes:
  """Reuse the v405 cm-delta format and its source IDs."""
  rings = [polygon.exterior, *polygon.interiors]
  raw = bytearray(struct.pack("<16sHB", key.encode(), h, len(rings)))
  for ring in rings:
    points = np.rint(np.asarray(ring.coords)[:-1] * 100).astype(np.int32)
    raw += struct.pack(
      "<Hii", len(points), points[0, 0] - tx * 60000, points[0, 1] - tz * 60000
    )
    delta = np.diff(points, axis=0)
    if np.max(np.abs(delta)) > 32767:
      raise ValueError(f"Oversize delta {key}")
    raw += delta.astype("<i2").tobytes()
  return raw


def packed(path: Path, tiles: dict, old: sh.Geometry, output: Path) -> dict:
  """Write per-family local sectors and a common conservative culling index."""
  sh.prepare(old)
  screen = screens()
  hashes = {}
  seen = set()
  counts = collections.Counter()
  registry = []
  packets = collections.defaultdict(list)
  for tile, area in tiles.items():
    f = path / (tile + ".json.gz")
    digest, rows = json.loads(gzip.decompress(f.read_bytes()))
    hashes[tile] = digest
    for key, parts in sorted(rows):
      if key in seen:
        continue
      seen.add(key)
      spans = housing(parts)
      if not spans:
        continue
      g = sh.union_all([p for h, p in spans]) if len(spans) > 1 else spans[0][1]
      if sh.intersects(old, g) or len(screen.query(g, predicate="intersects")):
        counts["retained"] += 1
        continue
      center = g.centroid
      x, z = center.x, center.y
      tx, tz = math.floor(x / 600), math.floor(z / 600)
      drawn = []
      native = []
      for h, p in separate(spans, g):
        shape = sh.set_precision(p, 0.01)
        drawn.extend((key, h, part) for part in sh.get_parts(shape) if part.area > 0)
        native.extend((key, h, part) for part in cardinal(p))
      if not native or not drawn:
        counts["no cell"] += 1
        continue
      packets[tx, tz].append((drawn, native))
      registry.append(
        (
          key,
          round(x, 2),
          round(z, 2),
          round(g.area, 2),
          spans[0][0] / 100,
          area,
          tx,
          tz,
        )
      )
      counts[area] += 1
  restore_caps(packets)
  data = collections.defaultdict(dict)
  index = {}
  banks = output / "estatesV416"
  banks.mkdir(parents=True, exist_ok=True)
  for (tx, tz), items in sorted(packets.items()):
    id = f"estates416-{tx}_{tz}"
    bounds = sh.total_bounds(
      [p for item in items for layer in item for key, h, p in layer]
    )
    x0, z0, x1, z1 = bounds
    index[id] = [math.floor(x0), math.floor(z0), math.ceil(x1), math.ceil(z1)]
    for i, flavour in enumerate(("drawn", "native")):
      pieces = [encode(key, h, p, tx, tz) for item in items for key, h, p in item[i]]
      data[f"{flavour}-{tx // 5}_{tz // 5}.json"][id] = base64.b64encode(
        b"".join(pieces)
      ).decode()

  def write(path: Path, obj: dict) -> None:
    path.write_text(json.dumps(obj, separators=(",", ":")) + "\n")

  for name, rows in data.items():
    write(banks / name, rows)
  write(output / "estatesV416Index.json", index)
  (path / "selected.tsv").write_text(
    "\n".join("\t".join(map(str, row)) for row in registry) + "\n"
  )
  return {
    "sources": hashes,
    "counts": dict(counts),
    "owners": len(registry),
    "tiles": len(index),
  }


def main() -> None:
  """Rebuild the exact source edition recorded in docs."""
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("cache", type=Path)
  parser.add_argument("--output", type=Path, default=DATA)
  args = parser.parse_args()
  args.cache.mkdir(parents=True, exist_ok=True)
  digests = json.loads((ROOT / "docs/estates-sources-v416.json").read_text())
  tiles = {tile: TILES[tile] for tile in digests}
  with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(lambda key: extract(args.cache, key, digests[key]), tiles))
  report = packed(args.cache, tiles, previous(), args.output)
  if report.pop("sources") != digests:
    raise ValueError("Unexpected LoD2 intake")
  print(json.dumps(report, indent=2, ensure_ascii=False))


if __name__ == "__main__":
  main()
