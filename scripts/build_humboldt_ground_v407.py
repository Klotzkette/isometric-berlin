"""Build the Ziekowstraße surroundings after packing the v406 campus banks.

Run from repository root with the v406 PBF and the same pinned environment.
Linear widths are illustrative unless supplied by the mapped feature.
"""

import base64
import collections
import gzip
import json
import sys
from pathlib import Path

import osmium as o
import pyproj
import shapely as s
from build_institutions_v406 import PBF_DIGEST, check_source
from shapely import LineString, Point, Polygon, box

pbf = Path(sys.argv[1])
check_source(pbf, PBF_DIGEST)

pt = pyproj.Transformer.from_crs(25833, 4326, always_xy=True)
a, b = pt.transform(389500 - 5395.757, 5820000 + 8218.211)
fac = o.geom.WKBFactory()
fp = (
  o.FileProcessor(str(pbf))
  .with_locations()
  .with_filter(o.filter.EntityFilter(o.osm.NODE | o.osm.WAY))
  .with_filter(
    o.filter.KeyFilter(
      "highway",
      "natural",
      "landuse",
      "leisure",
      "footway",
      "waterway",
      "landcover",
      "area:highway",
    )
  )
)
d = []
for u in fp:
  if u.is_node():
    if u.tags.get("natural") != "tree":
      continue
    p = u.location
  else:
    if len(u.nodes) < 2:
      continue
    p = u.nodes[0].location
  if not p.valid() or abs(p.lon - a) > 0.017 or abs(p.lat - b) > 0.012:
    continue
  try:
    q = s.from_wkb(
      bytes.fromhex(fac.create_point(u) if u.is_node() else fac.create_linestring(u))
    )
  except RuntimeError:
    continue
  d.append([u.id, dict(u.tags), list(q.coords)])
root = Path("src/app")
bank = root / "src/data"
mesh = root / "public/mesh/surrounding-berlin-v159"
x, z = -5284.8, -8593.0
crop = box(x - 240, z - 205, x + 220, z + 248)
tr = pyproj.Transformer.from_crs(4326, 25833, always_xy=True)
ox, oz, bodies, pads = json.loads(
  gzip.decompress(
    base64.b64decode(
      json.loads(
        next(
          p
          for p in bank.glob("institutionsV406*.json")
          if b"civic406--7_-11" in p.read_bytes()
        ).read_bytes()
      )["civic406--7_-11"]
    )
  )
)


def poly(r, ox=ox, oz=oz):
  return Polygon(
    [(ox + u / 100, oz + v / 100) for u, v in r[0]],
    [[(ox + u / 100, oz + v / 100) for u, v in hole] for hole in r[1:]],
  )


owned = [poly(r) for k, r in pads]
for mode in ("drawn", "minecraft"):
  for ch in json.loads((mesh / "manifest.json").read_bytes())["chunks"]:
    if not box(*ch["bounds"]).intersects(crop):
      continue
    p = json.loads(gzip.decompress((mesh / ch[mode]["url"]).read_bytes()))
    u, _, v = p["origin"]
    for q in p["nav"]["ground"]:
      obj = s.affinity.translate(Polygon(q["ring"], q["holes"]), u, v)
      if crop.intersects(obj):
        owned.append(obj)

source = []
for key, t, pts in d:
  coords = [(u - 389500, 5820000 - v) for u, v in tr.itransform(pts)]
  p = Point(*coords[0]) if len(coords) == 1 else LineString(coords)
  if p.is_ring and not t.get("highway"):
    p = s.make_valid(Polygon(coords))
  if crop.intersects(p):
    source.append((key, t, p))


road = {
  "secondary": 8.4,
  "tertiary": 7.4,
  "residential": 5.7,
  "service": 3.3,
  "unclassified": 5.2,
  "footway": 1.85,
  "cycleway": 1.75,
  "path": 1.65,
  "track": 2.5,
  "steps": 1.9,
}
layers = collections.defaultdict(list)
mask = s.set_precision(box(-5490, -8766, -5080, -8380), 0.01)
ground = mask.difference(s.union_all(owned))
trees = []
refs = set()
for k, t, p in source:
  if not ground.intersects(p) or t.get("tunnel") == "yes":
    continue
  if t.get("natural") == "tree" and p.geom_type == "Point":
    trees.append([k, round((p.x + 5500) * 100), round((p.y + 8800) * 100)])
    continue
  if p.geom_type == "LineString" and t.get("highway") in road:
    hw = t["highway"]
    w = road[hw]
    try:
      w = min(15, max(1, float(t.get("width", w))))
    except (TypeError, ValueError):
      pass
    fc = 1 if w >= 3 else 3 if hw == "cycleway" else 4
    if t.get("service") == "parking_aisle":
      fc = 2
    path = p.buffer(w / 2, quad_segs=5)
    layers[fc].append(path)
    layers[5].append(path.buffer(0.21 if w >= 3 else 0.11, quad_segs=3))
    if hw in ("secondary", "tertiary", "residential"):
      layers[6].append(path.buffer(1.48, quad_segs=3))
    refs.add(k)
  if p.area and p.is_valid:
    ty = t.get("leisure") or t.get("natural") or t.get("landuse")
    idx = {
      "park": 8,
      "scrub": 9,
      "grassland": 10,
      "cemetery": 11,
      "allotments": 12,
      "recreation_ground": 13,
      "residential": 14,
      "retail": 15,
      "sports_centre": 13,
      "pitch": 7,
      "grass": 10,
    }.get(ty)
    if idx:
      layers[idx].append(p)
      refs.add(k)


def pos(p):
  return [round((p[0] + 5500) * 100), round((p[1] + 8800) * 100)]


vertices = []
lookup = {}


def index(c):
  p = tuple(pos(c))
  if p not in lookup:
    lookup[p] = len(vertices) // 2
    vertices.extend(p)
  return lookup[p]


def polyParts(g):
  if g.geom_type == "Polygon" and g.area > 0:
    yield g
  elif hasattr(g, "geoms"):
    for u in g.geoms:
      yield from polyParts(u)


def tri(g):
  out = []
  for p in polyParts(g):
    for t in s.constrained_delaunay_triangles(p).geoms:
      a, b, c = [index(q) for q in list(t.exterior.coords)[:3]]
      if len({a, b, c}) == 3:
        out.extend((a, c, b) if t.exterior.is_ccw else (a, b, c))
  return out


def ring(r):
  return [index(c) for c in r.coords[:-1]]


nav = [[ring(p.exterior), *[ring(h) for h in p.interiors]] for p in polyParts(ground)]
left = ground
faces = []
roads = []
for k in sorted(layers):
  shape = s.union_all(layers[k], grid_size=0.01)
  piece = left.intersection(shape)
  if k <= 2:
    roads.extend(
      [
        [ring(p.exterior), *[ring(h) for h in p.interiors]]
        for p in polyParts(piece)
        if p.area > 3
      ]
    )
  faces.append([k, tri(piece)])
  left = left.difference(shape)
faces.append([0, tri(left)])
out = dict(
  points=vertices, faces=faces, nav=nav, roads=roads, trees=trees, ways=sorted(refs)
)
path = bank / "humboldtGroundV407.json"
path.write_text(json.dumps(out, separators=(",", ":")) + "\n")
print(
  path.stat().st_size,
  len(trees),
  len(vertices),
  len(refs),
  len(nav),
  len(roads),
  len(faces),
)
