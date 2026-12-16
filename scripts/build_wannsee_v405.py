"""Generate local Wannsee shore details. See docs/wannsee-v405.md."""

from __future__ import annotations

import base64
import hashlib
import json
import math
import random
import sys
from collections import defaultdict
from pathlib import Path

import numpy as np
import osmium
import pyproj
import shapely as s

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src/app/src/data"
SOURCE = ROOT / "geo_data/regierungsviertel"
PBF_SHA = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
project = pyproj.Transformer.from_crs(4326, 25833, always_xy=True).transform


def world(lon, lat):
  x, y = project(lon, lat)
  return np.asarray(x) - 389500, 5820000 - np.asarray(y)


def mapped(feature):
  return s.transform(s.geometry.shape(feature["geometry"]), world, interleaved=False)


def extract(pbf):
  if hashlib.file_digest(pbf.open("rb"), "sha256").hexdigest() != PBF_SHA:
    raise ValueError("Unexpected OSM snapshot")
  fields = (
    "building",
    "highway",
    "natural",
    "man_made",
    "amenity",
    "landuse",
    "building:part",
  )
  objects = (
    osmium.FileProcessor(str(pbf))
    .with_locations()
    .with_filter(osmium.filter.KeyFilter(*fields))
  )

  def inside(p):
    return 13.04 < p.lon < 13.22 and 52.39 < p.lat < 52.46

  for a in objects:
    if a.is_node() and inside(a.location):
      yield a.id, dict(a.tags), (a.lon, a.lat)
    elif (
      a.is_way()
      and len(a.nodes) >= 2
      and a.nodes[0].location.valid()
      and inside(a.nodes[0].location)
    ):
      yield -a.id, dict(a.tags), [(p.lon, p.lat) for p in a.nodes if p.location.valid()]


def select(features, bank):
  retained = json.loads((OUT / "tegelLandscapeV378-wannsee.json").read_text())
  old = {
    (a[0] == "n", int(a[1:]))
    for tile in retained.values()
    for a in tile["owners"]
    if a[1:].isdigit()
  }
  s.prepare(bank)
  catalog = defaultdict(list)
  for i, tags, coords in features:
    if (i > 0, abs(i)) in old:
      continue
    if i > 0:
      key = "tree" if tags.get("natural") == "tree" else tags.get("amenity")
      if key not in ("tree", "bench"):
        continue
      geom = s.Point(*world(*coords))
    else:
      if len(coords) < 2:
        continue
      if tags.get("man_made") == "pier":
        key = "pier"
      elif tags.get("amenity") == "ferry_terminal":
        key = "ferry"
      elif "building" in tags or "building:part" in tags:
        key = "building"
      elif tags.get("wetland") == "reedbed":
        key = "reed"
      elif "highway" in tags:
        key = "road"
      elif tags.get("natural") == "wood" or tags.get("landuse") == "forest":
        key = "wood"
      else:
        continue
      xy = np.stack(world(*zip(*coords)), axis=1)
      polygon = coords[0] == coords[-1] and len(coords) >= 4
      geom = s.Polygon(xy).buffer(0) if polygon else s.LineString(xy)
    if bank.intersects(geom):
      catalog[key].append((i, tags, geom))
  return catalog


def parts(geom):
  if geom.is_empty:
    return
  if geom.geom_type == "Polygon":
    yield geom
  elif hasattr(geom, "geoms"):
    for member in geom.geoms:
      yield from parts(member)


def encode(data, dtype):
  return base64.b64encode(np.asarray(data, dtype=dtype).tobytes()).decode()


def write(name, data):
  (OUT / name).write_text(json.dumps(data, separators=(",", ":")) + "\n")


def build(features, source=SOURCE):
  sites = {
    f["properties"]["key"]: mapped(f)
    for f in json.loads((source / "west-lakes-v194-source.geojson").read_text())[
      "features"
    ]
  }
  bounds = mapped(
    json.loads((source / "bounds-outskirts-v187.geojson").read_text())["features"][0]
  )
  water = s.union_all(
    [
      sites[k]
      for k in (
        "grosser-wannsee",
        "kleiner-wannsee",
        "havel-pfaueninsel",
        "havel-wannsee",
      )
    ]
  )
  pfaueninsel = sites["pfaueninsel"]
  swans = max(
    (s.Polygon(h) for g in sites["havel-wannsee"].geoms for h in g.interiors),
    key=lambda h: h.area,
  )
  extent = s.box(-15500, 6630, -12400, 11640).union(pfaueninsel.buffer(150))
  # Keep Strandbad's own terrain, vegetation and decks. Never close waterway partitions.
  beach = s.box(-13490, 8245, -13075, 9256)
  region = (
    bounds.union(sites["kleiner-wannsee"].buffer(12)).union(pfaueninsel).union(swans)
  )
  bank = (
    water.buffer(40)
    .union(pfaueninsel)
    .union(swans)
    .intersection(extent)
    .intersection(region)
    .difference(beach)
  )
  c = select(features, bank)
  tiles = defaultdict(
    lambda: dict(
      owners=set(),
      verts={},
      triangles=[],
      walks=[],
      piles=[],
      plants=[],
      seats=[],
      bounds=[],
    )
  )

  def owner(x, z, ids, r=1):
    key = math.floor(x / 512), math.floor(z / 512)
    packet = tiles[key]
    packet["owners"].update(ids)
    packet["bounds"].extend(((x - r, z - r), (x + r, z + r)))
    return packet

  # Union touching fingers and ferry landings before meshing. Only the
  # established water boundary determines the estimated height of a ramp.
  decks = []
  private = []
  reach = water.buffer(0.95).intersection(bank)
  for i, tags, g in c["pier"] + c["ferry"]:
    if g.geom_type == "LineString":
      width = float(tags.get("width", "1.65"))
      g = g.buffer(width / 2, cap_style="flat", join_style="mitre")
    if not water.intersects(g):
      continue
    g = g.intersection(reach)
    if not g.is_empty:
      decks.append((i, g))
      if tags.get("access") in ("private", "no") or g.distance(swans) < 5:
        private.append(g)

  deck_area = s.union_all([g for _, g in decks])
  restricted = s.union_all(private)
  coast = water.boundary
  s.prepare(water)
  s.prepare(restricted)
  for g in parts(s.set_precision(deck_area, 0.01)):
    if g.area < 0.04:
      continue
    ids = [i for i, src in decks if g.intersects(src)]
    x0, z0, x1, z1 = g.bounds
    tile = owner((x0 + x1) / 2, (z0 + z1) / 2, ids)
    vertices = tile["verts"]
    tile["bounds"].extend(((x0, z0), (x1, z1)))

    def top(x, z):
      p = s.Point(x, z)
      return (
        max(-0.18, 3.15 - 0.23 * max(0, p.distance(coast) - 0.6))
        if water.contains(p)
        else 3.15
      )

    def vertex(x, z, y, mat):
      key = (round(100 * x), round(100 * y), round(100 * z), mat)
      return vertices.setdefault(key, len(vertices))

    # Retain exact mapped corners, subdivide long slopes for level tips.
    g = s.segmentize(g, 5.5)
    for tri in s.constrained_delaunay_triangles(g).geoms:
      a, b, d = list(tri.exterior.coords)[:3]
      if tri.exterior.is_ccw:
        b, d = d, b
      if not restricted.intersects(tri.centroid):
        tile["walks"].append(len(tile["triangles"]) // 3)
      tile["triangles"].extend(vertex(x, z, top(x, z), 0) for x, z in (a, b, d))
    for ring in [g.exterior, *g.interiors]:
      points = list(ring.coords)
      for (x, z), (u, v) in zip(points, points[1:]):
        y, h = top(x, z), top(u, v)
        a, b = vertex(x, z, y, 1), vertex(u, v, h, 1)
        d, e = vertex(u, v, h - 0.27, 2), vertex(x, z, y - 0.27, 2)
        tile["triangles"].extend((a, b, d, a, d, e))
      for n in range(math.ceil(ring.length / 7)):
        p = ring.interpolate(n / math.ceil(ring.length / 7), normalized=True)
        if water.contains(p):
          tile["piles"].append((p.x, p.y, top(p.x, p.y)))

  # Benches face the path. Backrests honour the individual mapped tags.
  roads = [g for _, _, g in c["road"] if g.geom_type == "LineString"]
  road_index = s.STRtree(roads)
  occupied = defaultdict(list)

  def is_free(x, z, r):
    ix, iz = math.floor(x / 10), math.floor(z / 10)
    for u in range(ix - 1, ix + 2):
      for v in range(iz - 1, iz + 2):
        for a, b in occupied.get((u, v), []):
          if (a - x) ** 2 + (b - z) ** 2 < r * r:
            return False
    return True

  def occupy(x, z):
    occupied[math.floor(x / 10), math.floor(z / 10)].append((x, z))

  dry = bank.difference(water)
  s.prepare(dry)
  for i, tags, p in c["bench"]:
    if not dry.contains(p):
      continue
    x, z = p.x, p.y
    road = roads[road_index.nearest(p)]
    distance = road.project(p)
    a = road.interpolate(max(0, distance - 1.5))
    b = road.interpolate(distance + 1.5)
    angle = math.atan2(b.y - a.y, b.x - a.x)
    q = road.interpolate(distance)
    if (p.y - q.y) * math.cos(angle) < (p.x - q.x) * math.sin(angle):
      angle += math.pi
    length = (
      max(1.3, min(3.2, 0.56 * int(tags["seats"])))
      if tags.get("seats", "").isdigit()
      else 1.86
    )
    owner(x, z, [i], 2)["seats"].append(
      (
        x,
        z,
        round(angle * 1000),
        round(length * 100),
        int(tags.get("backrest") != "no"),
      )
    )
    occupy(x, z)

  for i, tags, p in c["tree"]:
    if dry.contains(p):
      h = 98 + (i * 37) % 57
      owner(p.x, p.y, [i], 6)["plants"].append(
        (p.x, p.y, h, 1 if tags.get("leaf_type") == "needleleaved" else 0)
      )
      occupy(p.x, p.y)

  # Irregular and repeatable understorey within mapped woodland only.
  # Avoid paths, existing V187 illustrative tree candidates and houses.
  blocked = [g.buffer(8) for _, _, g in c["building"]]
  blocked.extend(
    g.buffer(7 if t["highway"] in {"footway", "path", "steps"} else 10)
    for _, t, g in c["road"]
  )
  blocked.extend((water.buffer(5), deck_area.buffer(5)))
  free = dry.difference(s.union_all(blocked))
  for ix in range(-17500, -12200):
    if ix % 42:
      continue
    for iz in range(6600, 11700):
      if iz % 42:
        continue
      seed = (ix * 73856093 ^ iz * 19349663) & 0xFFFFFFFF
      occupy(ix + seed % 11 - 5, iz + (seed >> 8) % 11 - 5)

  # Reed groups stay on the water side, away from piers and ferry routes.
  reed_area = bank.intersection(water.buffer(-0.85)).difference(deck_area.buffer(3.5))
  for kind, area, spacing, density in (
    ("wood", free, 9, 180),
    ("reed", reed_area, 4.4, 47),
  ):
    for i, tags, g in c[kind]:
      rng = random.Random(abs(i))
      for patch in parts(g.intersection(area)):
        x0, z0, x1, z1 = patch.bounds
        s.prepare(patch)
        count = int(patch.area / density + 0.5)
        for _ in range(min(count * 30, 6000)):
          if count == 0:
            break
          x, z = rng.uniform(x0, x1), rng.uniform(z0, z1)
          if not s.contains_xy(patch, x, z) or not is_free(x, z, spacing):
            continue
          h = rng.randrange(9, 21) if kind == "reed" else rng.randrange(85, 163)
          owner(x, z, [i], 6)["plants"].append((x, z, h, 2 if kind == "reed" else 0))
          occupy(x, z)
          count -= 1

  # Store only local centimetres, public map IDs, and indexed drawing data.
  hosts = []
  banks = defaultdict(dict)
  for (col, row), p in sorted(tiles.items()):
    x0, z0 = np.min(p["bounds"], axis=0)
    x1, z1 = np.max(p["bounds"], axis=0)
    ox, oz = round((x0 + x1) / 2), round((z0 + z1) / 2)
    assert x1 - x0 < 655 and z1 - z0 < 655, (col, row, x1 - x0, z1 - z0)
    assert len(p["verts"]) < 65535 and len(p["triangles"]) < 3 * 65535
    key = f"wannsee-v405-{col}_{row}"
    zone = (
      "pfaueninsel"
      if ox < -15600
      else "schwanenwerder"
      if oz < 8360
      else "west"
      if ox < -13900
      else "ost"
    )
    hosts.append(
      dict(
        id=key,
        bounds=[math.floor(x0), math.floor(z0), math.ceil(x1), math.ceil(z1)],
        zone=zone,
      )
    )

    def local(x, z):
      return round((x - ox) * 100), round((z - oz) * 100)

    banks[zone][key] = dict(
      origin=[ox, oz],
      owners=sorted(p["owners"]),
      verts=encode(
        [(x - ox * 100, y, z - oz * 100, c) for x, y, z, c in p["verts"]], "<i2"
      ),
      triangles=encode(p["triangles"], "<u2"),
      walk=encode(p["walks"], "<u2"),
      piles=encode([(*local(x, z), round(h * 100)) for x, z, h in p["piles"]], "<i2"),
      seats=encode(
        [(*local(x, z), a, span, b) for x, z, a, span, b in p["seats"]], "<i2"
      ),
      plants=encode([(*local(x, z), h, k) for x, z, h, k in p["plants"]], "<i2"),
    )
  write("wannseeV405-hosts.json", hosts)
  for zone, pk in banks.items():
    write(f"wannseeV405-{zone}.json", pk)
  used = set().union(*(p["owners"] for p in tiles.values()))
  print({k: sum(i in used for i, t, g in items) for k, items in c.items()})
  print(
    {
      k: sum(len(p[k]) for p in tiles.values())
      for k in ("verts", "triangles", "walks", "piles", "plants", "seats")
    }
  )
  print(
    len(tiles),
    "tiles,",
    sum(k == 2 for p in tiles.values() for _, _, _, k in p["plants"]),
    "reeds",
  )


if __name__ == "__main__":
  build(extract(Path(sys.argv[1])))
