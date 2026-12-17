"""Build Berlin bus and tram yards and fuel supplements from the frozen OSM extract.
See docs/mobility-v406.md for provenance, command and interpretation.
"""

import collections
import gzip
import hashlib
import json
import math
import subprocess
import sys
from pathlib import Path

import osmium as o
import pyproj
import shapely
from shapely import (
  LineString,
  Point,
  Polygon,
  STRtree,
  affinity,
  box,
  make_valid,
  unary_union,
)
from shapely.ops import polygonize

ROOT = Path(__file__).resolve().parents[1]
PBF = Path(sys.argv[1])
SHA = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
if hashlib.file_digest(PBF.open("rb"), "sha256").hexdigest() != SHA:
  raise ValueError("Unexpected OSM snapshot")
path = "geo_data/regierungsviertel/fuel-v351-dispositions.json.gz"
dispositions = json.loads(
  gzip.decompress(
    (ROOT / path).read_bytes()
    if (ROOT / path).exists()
    else subprocess.check_output(["git", "show", f"HEAD:{path}"], cwd=ROOT)
  )
)
# Two passes. First identify candidates and area relations, then retrieve their surroundings.
tags = [("amenity", t) for t in ("fuel", "bus_depot", "vehicle_depot", "parking")] + [
  ("landuse", "railway"),
  ("depot", "bus"),
  ("depot", "tram"),
  ("industrial", "depot"),
  ("public_transport", "depot"),
  ("railway", "depot"),
  ("operator", "BVG"),
  ("operator", "Berliner Verkehrsbetriebe"),
  ("operator", "Berliner Verkehrsbetriebe (BVG)"),
  ("name", "Berlin"),
  ("landuse", "depot"),
  ("amenity", "bus_station"),
  ("landuse", "industrial"),
]
pts = []
for a in o.FileProcessor(str(PBF)).with_locations().with_filter(o.filter.TagFilter(*tags)):
  t = dict(a.tags)
  if (
    t.get("amenity") != "fuel"
    and not any(
      k in str(t).lower() for k in ["depot", "betriebshof", "bvg", "verkehrsbetrieb", "hauptwerkstatt"]
    )
    and t.get("name") != "Berlin"
  ):
    continue
  if a.is_node():
    pts.append(["n" + str(a.id), t, [a.lon, a.lat]])
  if a.is_way() and len(a.nodes) >= 2 and a.nodes[0].location.valid():
    pts.append(["w" + str(a.id), t, [[p.lon, p.lat] for p in a.nodes if p.location.valid()]])
  if a.is_relation():
    pts.append(["r" + str(a.id), t, [[m.type, m.ref, m.role] for m in a.members if m.type == "w"]])

names = [
  "w4937364",
  "w24579060",
  "w25358698",
  "w25760035",
  "w27120864",
  "w31985319",
  "w51426530",
  "w93126705",
  "w110978811",
  "w111488604",
  "w156582306",
  "r20417938",
]
grid = set()


def stamp(x, y, d):
  for i in range(-d, d + 1):
    for j in range(-d, d + 1):
      grid.add((int(x * 500) + i, int(y * 800) + j))


m = {}
required = set()
for k, t, r in pts:
  if k not in names and k != "r62422" and t.get("amenity") != "fuel":
    continue
  m[k] = [t, r]
  if k[0] == "r":
    required.update(q[1] for q in r)
    if k == "r20417938":
      stamp(13.3479, 52.5604, 5)
  elif k[0] == "n":
    stamp(*r, 1)
  else:
    for p in r:
      stamp(*p, 3 if k in names else 1)


def inside(p):
  return (int(p.lon * 500), int(p.lat * 800)) in grid


used = (
  "building",
  "highway",
  "railway",
  "amenity",
  "parking",
  "man_made",
  "landuse",
  "advertising",
  "fuel",
  "shop",
  "service",
  "ref",
  "bus",
  "roof:shape",
  "construction",
  "building:levels",
  "height",
  "building:part",
  "parking:lane",
  "brand",
  "industrial",
  "name",
)
for w in (
  o.FileProcessor(str(PBF), o.osm.WAY | o.osm.NODE)
  .with_locations()
  .with_filter(o.filter.EntityFilter(o.osm.WAY))
):
  if len(w.nodes) < 2 or not w.nodes[0].location.valid():
    continue
  if w.id not in required and not inside(w.nodes[0].location):
    continue
  t = {k: v for k, v in w.tags if k in used}
  if w.id not in required and not any(k in t for k in used[:12]):
    continue
  k = "w" + str(w.id)
  if k not in m:
    m[k] = [t, [[p.lon, p.lat] for p in w.nodes if p.location.valid()]]

assert all("w" + str(k) in m for k in required)
trans = pyproj.Transformer.from_crs("EPSG:4326", "EPSG:25833", always_xy=True).transform


def xy(p):
  x, y = trans(*p)
  return round(x - 389500, 2), round(5820000 - y, 2)


def project(r):
  x, y = trans(*zip(*r))
  return [(round(a - 389500, 2), round(5820000 - b, 2)) for a, b in zip(x, y)]


def shape(k):
  t, r = m[k]
  if k[0] == "r":
    outer = [project(m["w" + str(q[1])][1]) for q in r if q[2] == "outer"]
    return unary_union(list(polygonize(outer)))
  if k[0] == "n":
    return Point(xy(r))
  coords = project(r)
  if (
    (t.get("building") or t.get("amenity") or t.get("landuse") or k in names)
    and len(r) > 3
    and r[0] == r[-1]
  ):
    return make_valid(Polygon(coords))
  return LineString(coords)


berlin = shape("r62422")
depots = {i: shape(i) for i in names}
fuel = {
  i: shape(i) for i, (t, r) in m.items() if t.get("amenity") == "fuel" and shape(i).intersects(berlin)
}

features = {k: shape(k) for k, (t, r) in m.items() if k[0] == "w" and len(r) > 1}
keys = list(features)
tree = STRtree(list(features.values()))


def near(area):
  return [keys[i] for i in sorted(tree.query(area, predicate="intersects"))]


disp = {
  r["id"].split("/")[0][0] + r["id"].split("/")[1]: r["representation"] for r in dispositions["records"]
}
assert set(fuel) == {k for k, state in disp.items() if state != "inactive-source"}
# Use the actual walls and heights found in each shipping navigation variant.
w = ROOT / "src/app/public/mesh/surrounding-berlin-v159"
manifest = json.load(open(w / "manifest.json"))
zones = {i: g.buffer(58 if i in fuel else 1) for i, g in {**fuel, **depots}.items()}
index = STRtree(list(zones.values()))
zone_keys = list(zones)
data = {i: {"drawn": [], "minecraft": []} for i in zones}
for c in manifest["chunks"]:
  hits = index.query(box(*c["bounds"]), predicate="intersects")
  if len(hits) == 0:
    continue
  for fam in ("drawn", "minecraft"):
    f = json.load(gzip.open(w / c[fam]["url"]))
    x, _, z = f["origin"]
    nav = f["nav"]
    for hit in hits:
      k = zone_keys[hit]
      area = zones[k]
      x0, z0, x1, z1 = area.bounds
      rows = []
      for b in nav["buildings"]:
        r = b["ring"]
        if not any(x0 <= p[0] + x <= x1 and z0 <= p[1] + z <= z1 for p in r) and not (
          min(p[0] for p in r) + x < x1
          and max(p[0] for p in r) + x > x0
          and min(p[1] for p in r) + z < z1
          and max(p[1] for p in r) + z > z0
        ):
          continue
        hp = Polygon(r, b.get("holes", []))
        hp = affinity.translate(hp, x, z)
        if hp.intersects(area):
          rows.append([b.get("sourceId"), b["height"], b.get("minHeight"), hp.wkt])
      if rows or nav["ground"]:
        data[k][fam].append([c["id"], nav["groundY"], rows])

nav = data
modes = ["drawn", "minecraft"]
reserved = {
  "w" + roof.split("/")[1]
  for record in dispositions["records"]
  for roof in record["roofs"]
}


def retained(k, fam):
  return [(oid, shapely.from_wkt(w), h) for name, y, rows in nav[k][fam] for oid, h, mi, w in rows]


def candidates(k, g):
  valid = []
  for i in near(g.buffer(14)):
    h = features[i]
    if m[i][0].get("building") != "roof" or h.geom_type != "Polygon" or not 54 <= h.area <= 1400:
      continue
    q = near(h)
    dr = [
      s for s in q if m[s][0].get("highway") == "service" and features[s].intersection(h).length >= 2
    ]
    if not (
      g.covered_by(h)
      or h.covered_by(g)
      or (dr and g.distance(h) <= 12 and (len(dr) > 1 or g.distance(h) < 7))
    ):
      continue
    if any(
      m[s][0].get("highway") in ("trunk", "primary", "secondary", "tertiary", "residential") for s in q
    ):
      continue
    valid.append((0 if g.intersects(h) else 1, g.distance(h), -len(dr), i, h))
  return sorted(valid)


yards = [
  "BVG-Betriebshof Cicerostraße",
  "BVG-Betriebshof Spandau",
  "Straßenbahnhof Niederschönhausen",
  "Busabstellung am Sportforum",
  "BVG-Betriebshof Britz",
  "Straßenbahnhof Marzahn",
  "BVG-Betriebshof Lichtenberg",
  "Straßenbahnhof Schöneweide",
  "Straßenbahnhof Köpenick",
  "Straßenbahnhof Weißensee",
  "BVG-Betriebshof Indira-Gandhi-Straße",
  "BVG-Betriebshof Müllerstraße",
]
palette = {
  "aral": 0x116BB3,
  "esso": 0xCA3D39,
  "shell": 0xFFC222,
  "total": 0xCD3D3B,
  "totalenergies": 0xD63F3A,
  "sprint": 0x238954,
  "agip": 0xF7CB1D,
  "eni": 0xF7CB1D,
  "hem": 0x178856,
  "jet": 0xFFC616,
  "star": 0xEF6823,
  "bft": 0xFA741B,
  "elan": 0xD7393B,
  "spreves": 0x1D7F63,
  "sb tank": 0xEB9D2B,
  "orlen": 0xDB3331,
}


def xylist(g):
  return [[round(x, 2), round(z, 2)] for x, z in g.coords]


def poly(g):
  assert not g.interiors
  return xylist(g.exterior)[:-1]


def axis(g):
  r = list(g.minimum_rotated_rectangle.exterior.coords)
  a, b = max(zip(r, r[1:]), key=lambda row: math.dist(*row))
  return math.atan2(b[1] - a[1], b[0] - a[0])


def pt(p):
  return [round(v, 2) for v in p.coords[0]]


def longest(geom):
  if not geom or geom.is_empty:
    return []
  if geom.geom_type == "LineString":
    return [geom]
  if not hasattr(geom, "geoms"):
    return []
  return [g for sub in geom.geoms for g in longest(sub)]


def vehicle(p, a, length):
  return (
    affinity.rotate(box(-length * 0.5, -1.45, length * 0.5, 1.45), a, origin=(0, 0), use_radians=True)
    if not p
    else affinity.translate(vehicle(None, a, length), p.x, p.y)
  )


def spots(q, angle, limit):
  # The mapped yard is a boundary. Rows depict parked stock, not an operating plan.
  xy = q.centroid
  local = affinity.rotate(q, -angle, origin=xy, use_radians=True)
  x0, z0, x1, z1 = local.bounds
  slots = []
  for z in range(math.ceil(z0 + 3), math.floor(z1 - 2), 4):
    for x in range(math.ceil(x0 + 8), math.floor(x1 - 7), 16):
      if local.contains(box(x - 6.65, z - 1.6, x + 6.65, z + 1.6)):
        p = affinity.rotate(Point(x, z), angle, origin=xy, use_radians=True)
        slots.append([*pt(p), round(angle, 6), 12])
  return slots[:limit]


def old_matches(p, old):
  # Earlier walls remain intact. Adopt the actual existing wall run where there is
  # one, or preserve a clipped or ambiguous overlap without adding a shell.
  intersects = [(q, q.intersection(p).area, h, name) for name, q, h in old if p.intersects(q)]
  if sum(a for q, a, h, name in intersects) < 0.20:
    return "vacant", None
  usable = [
    (q, h, name)
    for q, a, h, name in intersects
    if a > 0.65 * q.area
    and a > 0.55 * p.area
    and q.geom_type == "Polygon"
    and not q.interiors
    and h >= 2
  ]
  if len(usable) == 1:
    return "retained", usable[0]
  return "ambiguous", None


def build_yard(index, k, p):
  assert p.geom_type == "Polygon" and not p.interiors
  frames = [retained(k, t) for t in modes]
  halls = [[], []]
  yardbounds = p.buffer(0.01)
  grass = []
  parking = []
  bld = []
  sidings = []
  roads = []
  grounded = [q for rows in frames for _, q, _ in rows]
  for key in near(p):
    g = features[key]
    tags = m[key][0]
    if g.geom_type == "Polygon" and tags.get("building"):
      bld.append(g)
      if (
        g.area < 60
        or g.interiors
        or tags["building"] in ("roof", "bridge", "apartments", "house", "residential")
        or p.intersection(g).area < 0.92 * g.area
      ):
        continue
      office = (
        tags["building"] in ("commercial", "office") and "halle" not in str(tags.get("name", "")).lower()
      )
      h = (
        max(3.8 if office else 6.4, 3.35 * float(tags.get("building:levels", "1")) + 0.6)
        if tags.get("building:levels", "1").isnumeric()
        else 6.4
      )
      if "height" in tags and tags["height"].replace(".", "").isdigit():
        h = float(tags["height"])
      if not office and g.area > 2000:
        h = max(h, 9.3)
      for fam, old in enumerate(frames):
        state, info = old_matches(g, old)
        if state == "ambiguous":
          continue
        q, y, name = info or (g, h, key)
        if not yardbounds.buffer(2).covers(q) or not q.is_valid:
          continue
        lights = []
        if not office and q.area > 550:
          a = axis(q)
          o = q.centroid
          flat = affinity.rotate(q, -a, origin=o, use_radians=True)
          x0, z0, x1, z1 = flat.bounds
          for z in range(math.ceil(z0 + 4), math.floor(z1 - 3), 9):
            for x in range(math.ceil(x0 + 6), math.floor(x1 - 5), 14):
              if flat.contains(box(x - 5, z - 2, x + 5, z + 2)):
                lights.append(
                  [*pt(affinity.rotate(Point(x, z), a, origin=o, use_radians=True)), round(a, 6)]
                )
        halls[fam].append([key, poly(q), round(y, 2), int(state == "vacant"), int(office), name, lights])
    elif tags.get("landuse") == "grass":
      cut = g.intersection(p)
      if cut.geom_type == "Polygon" and not cut.interiors and cut.area > 8:
        grass.append(cut)
    elif tags.get("amenity") == "parking" and g.area > 100 and p.covers(g.representative_point()):
      parking.append(g)
    elif tags.get("railway") == "tram" and g.geom_type == "LineString":
      sidings.append((key, g))
    elif tags.get("highway") == "service":
      roads.append(g)
  obstacle = unary_union([make_valid(q) for q in bld + grounded + grass])
  dry = p.buffer(-2).difference(obstacle.buffer(1))
  tracks = []
  trams = []
  running = []
  for key, line in sidings:
    parts = longest(line.intersection(p).difference(obstacle))
    for segment in parts:
      if segment.length > 1:
        tracks.append([key, xylist(segment.simplify(0.24))])
      running.extend(longest(segment.intersection(dry)))
  limits = [0, 0, 2, 0, 0, 9, 7, 3, 3, 4, 0, 0]
  for seg in sorted(running, key=lambda g: -g.length):
    if len(trams) >= limits[index]:
      break
    for size in (28, 22, 17):
      if seg.length < size + 1:
        continue
      t = seg.length / 2
      a, b = seg.interpolate(t - size / 2), seg.interpolate(t + size / 2)
      center = seg.interpolate(t)
      angle = math.atan2(b.y - a.y, b.x - a.x)
      footprint = vehicle(center, angle, size)
      if (
        dry.contains(footprint)
        and all(footprint.distance(vehicle(Point(x, z), u, n)) > 0.65 for x, z, u, n in trams)
        and footprint.buffer(-0.85).intersection(seg).length > size - 2
      ):
        trams.append([*pt(center), round(angle, 6), size])
        break
  buses = []
  if index in (0, 1, 3, 4, 6, 10, 11):
    preferred = unary_union(parking).intersection(dry)
    open_yard = dry.difference(
      unary_union([g.buffer(3.2) for g in roads] + [g.buffer(4) for _, g in sidings])
    )
    angles = [axis(max(bld, key=lambda g: g.area)) if bld else axis(p), axis(p)]
    groups = []
    for a in angles:
      for direction in (a, a + math.pi / 2):
        for land in [preferred.intersection(open_yard), open_yard]:
          if land.area > 100:
            groups.append(spots(land, direction, min(16, 5 + int(p.area / 8500))))
    if groups:
      buses = max(groups, key=lambda g: len(g))
  roads_out = [
    xylist(seg.simplify(0.45))
    for g in roads
    for seg in longest(g.intersection(p).difference(obstacle))
    if seg.length > 5
  ]
  return dict(
    site=k,
    ground=poly(p),
    grass=[poly(q) for q in grass],
    halls=halls,
    tracks=tracks,
    roads=roads_out,
    buses=buses,
    trams=trams,
  )


def roof_profile(p, old):
  state, info = old_matches(p, old)
  if state == "ambiguous":
    return None
  q, height, owner = info or (p, 5.25, "")
  return [poly(q), round(height, 2), int(state == "vacant"), owner]


def pumps(h):
  # Infer pairs of islands perpendicular to observed travel lanes. Reject
  # approximate locations outside a roof or on a mapped vehicle centreline.
  lines = [features[key].intersection(h) for key in near(h) if m[key][0].get("highway") == "service"]
  segments = [s for g in lines for s in longest(g) if s.length >= 3]
  direction = axis(h)
  if segments:
    main = max(segments, key=lambda s: s.length)
    x0, y0 = main.coords[0]
    x1, y1 = main.coords[-1]
    direction = math.atan2(y1 - y0, x1 - x0)

  def rot(g):
    return affinity.rotate(g, -direction, origin=h.centroid, use_radians=True)

  local = rot(h)
  lanes = unary_union([rot(g) for g in segments])
  x0, y0, x1, y1 = local.bounds
  points = []
  for col in range(2 if x1 - x0 >= 20 else 1):
    x = local.centroid.x + (col - 0.5) * (x1 - x0) * 0.432 if x1 - x0 >= 20 else local.centroid.x
    candidates = []
    for j in range(5, math.floor((y1 - y0) * 2) - 4):
      y = y0 + 0.5 * j
      test = box(x - 1.6, y - 0.68, x + 1.6, y + 0.68)
      if not local.contains(test):
        continue
      clearance = 2 if lanes.is_empty else test.distance(lanes)
      if clearance < 0.7:
        continue
      candidates.append((-min(clearance, 2.4), abs(y - local.centroid.y), y))
    selected = []
    for _, __, y in sorted(candidates):
      if len(selected) >= min(3, max(1, int((y1 - y0) / 6))):
        break
      if all(abs(y - v) > 4.4 for v in selected):
        selected.append(y)
        points.append(pt(affinity.rotate(Point(x, y), direction, origin=h.centroid, use_radians=True)))
  return [round(direction, 6), points]


def make_station(k, g):
  choices = candidates(k, g)
  hosts = [retained(k, t) for t in modes]
  canopy = []
  # Nearby entries sometimes refer to two kinds of fuel on the same premises.
  # Never take a canopy already represented by a different V351 site.
  if choices and choices[0][3] not in reserved and (
    len(choices) == 1 or choices[1][1] > choices[0][1] + 1 or choices[0][2] < choices[1][2]
  ):
    _, _, n, r, q = choices[0]
    if not q.interiors and q.is_valid:
      profiles = [roof_profile(q, old) for old in hosts]
      if all(profiles):
        canopy = [r, -n, profiles, *pumps(q)]
  paletteName = m[k][0].get("brand") or m[k][0].get("name") or ""
  color = palette.get(paletteName.lower(), 0x386979)
  point = g if g.geom_type == "Point" else g.representative_point()
  # At unresolved sites the small map symbol is a locator only. Never assign
  # a canopy based on distance alone. Position at the surveyed object.
  positions = []
  for old in hosts:
    base = max([h for _, p, h in old if p.distance(point) < 1.1] + [0])
    positions.append(round(base, 2))
  return [
    k,
    *pt(point),
    color,
    positions,
    canopy,
    poly(g) if g.geom_type == "Polygon" and not g.interiors and g.area > 20 else [],
  ]


def build():
  datasets = {"Yards": {}, "West": {}, "East": {}}
  audit = {"depots": {}, "stations": {}}
  views = {}
  bounds = {}
  for j, (k, g) in enumerate(depots.items()):
    id = "mobility406-yard-" + k
    item = build_yard(j, k, g)
    datasets["Yards"][id] = item
    bounds[id] = [round(v, 1) for v in g.buffer(6).bounds]
    v = (*pt(g.centroid), int(max(g.bounds[2] - g.bounds[0], g.bounds[3] - g.bounds[1])))
    views[yards[j]] = [id, *v]
    audit["depots"][k] = dict(
      name=yards[j],
      tramSegments=len(item["tracks"]),
      trams=len(item["trams"]),
      buses=len(item["buses"]),
      halls=[len(h) for h in item["halls"]],
    )
    print(k, audit["depots"][k], flush=True)
  counts = collections.Counter()
  for k, g in fuel.items():
    if disp[k] != "unresolved-geometry":
      audit["stations"][k] = [disp[k]]
      continue
    row = make_station(k, g)
    region = "West" if g.centroid.x < 0 else "East"
    id = (
      "mobility406-"
      + region.lower()
      + "-"
      + str(math.floor(g.centroid.x / 2200))
      + "_"
      + str(math.floor(g.centroid.y / 2200))
    )
    datasets[region].setdefault(id, []).append(row)
    kind = "locator"
    cover = [g]
    if row[5]:
      roof, count, profiles = row[5][:3]
      kind = "open" if all(p[2] for p in profiles) else "fascia"
      cover.extend(Polygon(p[0]) for p in profiles)
    cover = unary_union(cover).buffer(6)
    if id in bounds:
      cover = cover.union(box(*bounds[id]))
    bounds[id] = [round(v, 1) for v in cover.bounds]
    counts[kind] += 1
    audit["stations"][k] = [kind, id, *row[5][:2]]
  print(counts, "hosts", len(bounds))
  assert len(audit["stations"]) == 292
  return datasets, views, bounds, audit


d, views, bounds, a = build()
audit = ROOT / "geo_data/regierungsviertel/mobility-v406.json"
audit.write_text(json.dumps(dict(sourceSHA256=SHA, **a), ensure_ascii=False, indent=2) + "\n")
out = ROOT / "src/app/src"


def pack(name, obj):
  (out / "data" / f"mobilityV406{name}.json").write_text(
    json.dumps(obj, separators=(",", ":"), ensure_ascii=False) + "\n"
  )


pack("Index", bounds)
for path, data in d.items():
  pack(path, data)
views2 = {}
for name, (host, x, z, s) in views.items():
  spread = max(90, round(s * 0.84))
  views2[name] = [
    host,
    [round(x + spread * 0.63), round(6 + spread * 0.63), round(z + spread * 0.84)],
    [round(x), 7, round(z)],
    55,
  ]
for k, n in [
  ("n83502731", "Tankstelle Märkische Allee 246"),
  ("n428081389", "Tankstelle Kurt-Schumacher-Damm 36"),
  ("n2891401011", "Tankstelle Berliner Straße 67"),
  ("n247687679", "Tankstelle Streitstraße 19"),
  ("n330499646", "Tankstelle Mariendorfer Damm 306"),
  ("n1120057606", "Tankstelle Pasewalker Straße 110"),
  ("n11407220633", "Tankstelle Straße vor Schönholz 3"),
  ("n8281283700", "Tankstelle Königstraße 58"),
]:
  row = a["stations"][k]
  host = row[1]
  r = next(item for item in d["East" if "east" in host else "West"][host] if item[0] == k)
  pts = r[5][2][0][0]
  x, z = [round(sum(q) / len(q)) for q in zip(*pts)]
  views2[n] = [host, [x + 28, 21, z + 31], [x, 6, z], 48]
(out / "data" / "mobilityViewsV406.json").write_text(
  json.dumps(views2, separators=(",", ":"), ensure_ascii=False) + "\n"
)
