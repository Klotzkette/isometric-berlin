"""Filter the reviewed memorials to Berlin and validate each underlying terrain."""

import argparse
import csv
import gzip
import hashlib
import json
from math import floor
from pathlib import Path

import numpy as np
from build_monuments_v406 import MESH_ROOT, hosts
from build_regional_scope_v409 import DATA, ROOT, previous, source
from pyproj import Transformer
from shapely import prepare
from shapely.geometry import Point, Polygon, shape
from shapely.ops import unary_union

tr = Transformer.from_crs(4326, 25833, always_xy=True).transform
file = ROOT / "geo_data/regierungsviertel/berlin-boundaries-v200-source.json.gz"
boundary = unary_union(
  [
    shape(f["geometry"])
    for f in json.loads(gzip.decompress(source(file)))["state"]["features"]
  ]
)
prepare(boundary)

desc = json.loads((MESH_ROOT / "manifest.json").read_bytes())["chunks"]
maps = json.loads((DATA / "orbitalTilesV409.json").read_bytes())
coreShape = Polygon(
  json.loads((DATA / "surroundingCityScope.json").read_bytes())["core"]["ring"]
)
historical = previous()
prepare(historical)
ground = json.loads(
  (MESH_ROOT.parent / "regierungsviertel/minecraft-voxels.json").read_bytes()
)
SELECTION = Path(__file__).with_name("people-v411.csv")
PBF_SHA256 = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"


def verify_source(pbf):
  """Optional replay against the pinned Berlin extract, with no network calls."""
  import osmium

  with pbf.open("rb") as file:
    if hashlib.file_digest(file, "sha256").hexdigest() != PBF_SHA256:
      raise ValueError("Berlin OSM extract differs")
  with SELECTION.open(encoding="utf-8") as file:
    pending = {int(r["osm_node"]): r for r in csv.DictReader(file)}
  kinds = osmium.filter.TagFilter(
    ("historic", "memorial"), ("historic", "monument"), ("tourism", "artwork")
  )
  for node in osmium.FileProcessor(pbf, osmium.osm.NODE).with_filter(kinds):
    row = pending.pop(node.id, None)
    if row is None:
      continue
    fields = {
      "name": "name",
      "material": "material",
      "artist": "artist_name",
      "wikidata": "wikidata",
      "source_height": "height",
    }
    if any(row[k] != node.tags.get(t, "") for k, t in fields.items()) or (
      float(row["lon"]),
      float(row["lat"]),
    ) != (node.location.lon, node.location.lat):
      raise ValueError(f"source mismatch for {node.id}")
  if pending:
    raise ValueError(f"missing nodes {list(pending)}")


def locate(x, z):
  p = Point(x, z)
  if coreShape.covers(p):
    g = ground["grid"]
    h = ground["ground_height"]
    s = h["stride_cells"]
    u = x / ground["cell_m"] - g["min_x_idx"]
    v = z / ground["cell_m"] - g["min_z_idx"]
    if 0 <= u < g["cols"] and 0 <= v < g["rows"]:
      y = h["y_dm"][floor(v / s) * h["cols"] + floor(u / s)] / 10
      return ("", y, y)
  a = list(hosts(dict(x=x, z=z), desc))
  if len(a) == 1:
    return a[0]
  if historical.covers(p):
    return
  owners = [
    f"orbit409-{u}_{v}" for u, v, w, *_ in maps if u <= x < u + w and v <= z < v + w
  ]
  x0, z0 = floor(x / 4096) * 4096, floor(z / 4096) * 4096
  path = DATA / f"horizonV409/h-{x0}_{z0}.bin"
  if not path.exists():
    return
  raw = gzip.decompress(path.read_bytes())
  count, faces = np.frombuffer(raw, "<u4", 2)
  pts = np.frombuffer(raw, "<u2", count * 2, 8).reshape((-1, 2)) * 0.1
  indices = np.frombuffer(raw, "<u2", faces, 8 + count * 4).reshape((-1, 3))
  tri = pts[indices]
  point = [x - x0, z - z0]
  touches = tri[
    (tri.min(axis=1) <= point).all(axis=1) & (tri.max(axis=1) >= point).all(axis=1)
  ]
  if any(Polygon(t).covers(Point(*point)) for t in touches):
    return (f"horizon409-{x0}_{z0}" + ("," + owners[0] if owners else ""), 2.84, 2.84)


def generate(out):
  street = json.loads(
    (MESH_ROOT.parent / "regierungsviertel/street-details.json").read_bytes()
  )["monuments"]
  known = {q["osm_id"]: q for q in street if q["osm_element"] == "node"}
  seen = {
    q[0][1:]
    for bank in json.loads((DATA / "monumentBankV406.json").read_bytes()).values()
    for q in bank
  }
  keys = []
  bounds = {}
  rows = {}
  titles = set()
  with SELECTION.open(encoding="utf-8") as file:
    for row in csv.DictReader(file):
      key = row["osm_node"]
      name = row["title"]
      if key in seen or name in titles:
        raise ValueError(f"duplicate memorial {key} {name}")
      seen.add(key)
      titles.add(name)
      e, n = tr(float(row["lon"]), float(row["lat"]))
      if not boundary.covers(Point(e, n)):
        raise ValueError(f"outside Berlin: {key}")
      x, z = round(e - 389500, 3), round(5820000 - n, 3)
      if key in known:
        old = known[key]
        if old["name"] != row["name"]:
          raise ValueError(f"identity drift {key}")
        if key == "278706862":
          # Exact retained Joseph Uphues model carries the body, anchor and cap.
          x, z = -1420.113409, 351.650691
        else:
          # Hegel moved by 73 cm in the PBF. Keep one current anchor.
          if key != "1608998742":
            x, z = old["x_dm"] / 10, old["z_dm"] / 10
          keys.append("node/" + key)
        if max(abs(x - e + 389500), abs(z + n - 5820000)) > 0.051:
          raise ValueError(f"moved {key}")
      result = locate(x, z)
      if result is None:
        raise ValueError(f"missing support {key}")
      support, yd, yn = result
      host = f"people411-{floor(x / 512)}_{floor(z / 512)}"
      material = row["material"].split(";")[0].split(",")[0]
      rows.setdefault(host, []).append(
        [
          "n" + key,
          name,
          x,
          z,
          yd,
          yn,
          support,
          row["form"],
          row["profile"],
          float(row["display_height"]),
          float(row["yaw"]),
          material,
        ]
      )
      b = bounds.setdefault(host, [x - 6, z - 6, x + 6, z + 6])
      bounds[host] = [
        round(v, 3)
        for v in [
          min(x - 6, b[0]),
          min(z - 6, b[1]),
          max(x + 6, b[2]),
          max(z + 6, b[3]),
        ]
      ]
  for name, data in [("Hosts", bounds), ("Bank", rows), ("Keys", keys)]:
    (out / f"people{name}V411.json").write_text(
      json.dumps(data, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
      + "\n",
      encoding="utf-8",
    )
  print(
    sum(map(len, rows.values())),
    "memorials on",
    len(rows),
    "detail hosts,",
    len(keys),
    "delegated generic markers",
  )


if __name__ == "__main__":
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("--out", type=Path, default=DATA)
  parser.add_argument("--verify-pbf", type=Path)
  args = parser.parse_args()
  if args.verify_pbf:
    verify_source(args.verify_pbf)
  generate(args.out)
