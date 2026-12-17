"""Step 10: fit street objects, active frontages and school detailing in western Berlin."""

from __future__ import annotations

import argparse
import base64
import collections
import gzip
import hashlib
import json
import math
from pathlib import Path

import numpy as np
import osmium as o
import shapely as s
from shapely import LineString, Point, Polygon, STRtree
from shapely.affinity import affine_transform

from scripts.build_boroughs_v409 import (
  CORE,
  DATA,
  EXTRACT,
  PROJECT,
  ROOT,
  STREAM,
  StreetGround,
  compact,
  encode,
  polygon,
  read,
  survey,
)

CENTRE = "DEBE07YY90000121"
STEP = 512


def districts(folder: Path) -> dict:
  dists = {
    f["properties"]["nam"]: affine_transform(
      s.geometry.shape(f["geometry"]), [1, 0, 0, -1, -389500, 5820000]
    )
    for f in survey(folder, "alkis")["features"]
    if f["properties"]["nam"] in ("Moabit", "Friedenau")
  }
  dists.update(
    {
      "Hansaviertel": s.box(-2410, -385, -1910, 172),
      "Walther-Schreiber-Platz": Point(-3064, 5871).buffer(256),
      "Heesestraße": Point(-3230, 6818).buffer(315),
    }
  )
  return dists


def extract(pbf: Path, folder: Path) -> None:
  with pbf.open("rb") as f:
    assert hashlib.file_digest(f, "sha256").hexdigest() == EXTRACT
  dists = {
    f["properties"]["nam"]: affine_transform(
      s.geometry.shape(f["geometry"]), [1, 0, 0, -1, -389500, 5820000]
    )
    for f in read(folder / "alkis.geojson")["features"]
    if f["properties"]["nam"] in ("Moabit", "Hansaviertel", "Friedenau")
  }
  area = s.union_all([*dists.values(), s.box(-3750, 5320, -2500, 7100)])
  s.prepare(area)
  rows = []
  for w in (
    o.FileProcessor(str(pbf), o.osm.NODE | o.osm.WAY)
    .with_locations()
    .with_filter(
      o.filter.KeyFilter(
        "entrance",
        "amenity",
        "barrier",
        "emergency",
        "highway",
        "building",
        "building:part",
        "natural",
        "leisure",
        "man_made",
        "public_transport",
        "railway",
        "power",
        "historic",
        "artwork_type",
        "sport",
        "advertising",
        "information",
        "landuse",
        "shop",
      )
    )
  ):
    point = w.is_node()
    if not point and len(w.nodes) < 2:
      continue
    a = w if point else w.nodes[0]
    if not a.location.valid() or not (
      13.286 <= a.lon <= 13.394 and 52.444 <= a.lat <= 52.563
    ):
      continue
    pts = [w] if point else w.nodes
    if not all(p.location.valid() for p in pts):
      continue
    x, y = PROJECT(*zip(*[(p.lon, p.lat) for p in pts]))
    coords = [(round(a - 389500, 2), round(5820000 - b, 2)) for a, b in zip(x, y)]
    geom = Point(*coords[0]) if point else LineString(coords)
    if not area.intersects(geom):
      continue
    rows.append([w.id, coords, dict(w.tags)])
  (folder / "west.gz").write_bytes(gzip.compress(compact(rows), mtime=0))


def boundaries(rows: list, region: s.Geometry) -> tuple:
  roads = []
  portals = []
  for _, pts, t in rows:
    if len(pts) == 1 and t.get("entrance"):
      portals.append(Point(pts[0]))
    elif (
      len(pts) > 1
      and t.get("highway")
      in (
        "residential",
        "tertiary",
        "primary",
        "secondary",
        "living_street",
        "pedestrian",
        "unclassified",
      )
      and t.get("name")
      and t.get("layer", "0") == "0"
    ):
      q = LineString(pts)
      if q.length > 1 and q.distance(region) < 34:
        roads.append(q)
  return STRtree(roads), STRtree(portals)


def fit(roads: STRtree, x: float, z: float) -> tuple:
  pt = Point(x, z)
  street = roads.geometries[roads.nearest(pt)]
  u = street.project(pt)
  a, b = (
    street.interpolate(max(0, u - 1)),
    street.interpolate(min(street.length, u + 1)),
  )
  normal = math.atan2(-(b.y - a.y), b.x - a.x)
  near = street.interpolate(u)
  if math.sin(normal) * (near.x - x) + math.cos(normal) * (near.y - z) < 0:
    normal += math.pi
  return normal, pt.distance(street)


def fixtures(rows: list, region: s.Geometry, roads: STRtree) -> list:
  reserved = []
  for i, p, t in rows:
    if len(p) < 2:
      continue
    if (
      t.get("leisure") in ("playground", "pitch", "garden", "park")
      or t.get("amenity") in ("grave_yard", "parking")
      or t.get("landuse") in ("allotments", "cemetery")
      or t.get("natural") == "water"
    ):
      if len(p) > 3 and p[0] == p[-1]:
        reserved.append(["protect", i, p, {}])
  ground = StreetGround(region, reserved)
  fixtures = []
  occupied = set()
  for i, p, t in rows:
    if (
      len(p) != 1
      or t.get("access") in ("private", "no")
      or t.get("level", "0") != "0"
      or t.get("layer", "0") != "0"
      or t.get("indoor", "no") != "no"
      or t.get("location") in ("indoor", "underground")
    ):
      continue
    pt = Point(p[0])
    x, z = p[0]
    if not region.contains(pt):
      continue
    kind = t.get("amenity")
    if t.get("barrier") == "bollard":
      kind = "bollard"
    if kind == "vending_machine" and t.get("vending") == "parking_tickets":
      kind = "meter"
    if kind == "recycling" and t.get("recycling_type") != "container":
      continue
    if kind == "charging_station" and t.get("operator") == "ubitricity":
      continue
    if kind not in (
      "meter",
      "waste_basket",
      "recycling",
      "post_box",
      "charging_station",
      "bollard",
    ):
      continue
    radius = {
      "meter": 0.34,
      "waste_basket": 0.30,
      "post_box": 0.40,
      "charging_station": 0.45,
      "bollard": 0.12,
      "recycling": 0.83,
    }[kind]
    if not ground.open(pt, radius):
      continue
    yaw, dist = fit(roads, x, z)
    if dist > 37:
      continue
    key = round(x * 2), round(z * 2)
    if key in occupied:
      continue
    occupied.add(key)
    style = (
      int(t.get("operator") == "Deutsche Post")
      if kind == "post_box"
      else int(
        t.get("colour") in ("red", "red;white", "white;red")
        or t.get("bollard") == "removable"
      )
      if kind == "bollard"
      else int(t.get("recycling:clothes") == "yes")
    )
    fixtures.append(
      [
        kind,
        i,
        round(x * 100),
        round(z * 100),
        *ground.heights(x, z),
        round(yaw * 10000),
        style,
      ]
    )
  return fixtures


def sides(poly: Polygon):
  coords = list(s.orient_polygons(poly, exterior_cw=True).exterior.coords)
  for (x, z), (u, v) in zip(coords, coords[1:]):
    length = math.hypot(u - x, v - z)
    if length > 1.3:
      yield ((x + u) / 2, (z + v) / 2, -math.atan2(v - z, u - x), length)


def cardinals(region: s.Geometry) -> tuple:
  vox = read(CORE / "minecraft-voxels.json")
  ox, oz = vox["grid"]["min_x_idx"], vox["grid"]["min_z_idx"]
  cells = {}
  for iz, rr in enumerate(vox["building_rows"]):
    for ix, n, y, top, *_ in rr:
      for j in range(n):
        cells[ix + j + ox, iz + oz] = y / 10, top / 10
  exposed = []
  for (ix, iz), (y, top) in cells.items():
    x, z = ix * 4 + 2, iz * 4 + 2
    if top - y < 6 or not region.contains(Point(x, z)):
      continue
    for dx, dz in ((1, 0), (0, 1), (-1, 0), (0, -1)):
      if (ix + dx, iz + dz) not in cells:
        exposed.append((x + dx * 2, z + dz * 2, math.atan2(dx, dz), 4, y, top))
  return STRtree([Point(x, z) for x, z, *_ in exposed]), exposed


def surface_pairs(packet: dict) -> set:
  # Verify both triangles of each vertical edge against the released packet.
  walls = set()
  for m in packet["meshes"]:
    if m["kind"] != "city":
      continue
    p = np.frombuffer(base64.b64decode(m["positions"]), dtype="<u2").reshape(
      -1, 3
    ).astype("i4") + np.rint(np.asarray(packet["origin"]) * 100).astype("i4")
    tri = p[np.frombuffer(base64.b64decode(m["indices"]), dtype="<u4").reshape(-1, 3)]
    for t in tri[np.ptp(tri[:, :, 1], axis=1) >= 700]:
      walls.add(tuple(sorted(map(tuple, t.tolist()))))
  return walls


def exact(walls: set, edge: tuple) -> bool:
  x, z, a, length, y, top = edge
  u = math.cos(a) * length / 2
  v = -math.sin(a) * length / 2
  p, q, r, h = [
    (round((x + i * u) * 100), round(yy * 100), round((z + i * v) * 100))
    for i, yy in ((-1, y), (1, y), (1, top), (-1, top))
  ]
  return any(
    tuple(sorted([w, bb, u])) in walls and tuple(sorted([w, u, zz])) in walls
    for w, bb, u, zz in ((p, q, r, h), (q, r, h, p))
  )


def blocked(region: s.Geometry) -> tuple:
  manifest = read(STREAM / "manifest.json")
  bodies = [[], []]
  shells = {}
  for m in manifest["chunks"]:
    if not region.intersects(s.box(*m["bounds"])):
      continue
    layers = []
    for mode, item in enumerate(("drawn", "minecraft")):
      d = json.loads(gzip.decompress((STREAM / m[item]["url"]).read_bytes()))
      x, _, z = d["origin"]
      walls = surface_pairs(d)
      side = {}
      for b in d["nav"].get("buildings", []):
        if len(b["ring"]) < 3:
          continue
        q = polygon(b, x=x, z=z)
        bodies[mode].append(q)
        if (
          b["height"] < 7
          or b.get("minHeight", 0) > 0.01
          or q.geom_type != "Polygon"
          or not region.intersects(q)
        ):
          continue
        owner = b.get("sourceId", "")
        face = side.setdefault(owner, [])
        for u, v, angle, width in sides(q):
          e = (u, v, angle, width, 3, 3 + b["height"])
          if exact(walls, e) and (mode == 0 or abs(math.sin(angle * 2)) < 0.001):
            face.append(e)
      layers.append(side)
    for owner, fronts in layers[0].items():
      if owner and fronts and layers[1].get(owner):
        shells[owner] = (fronts, layers[1][owner])
  core = []
  for b in read(CORE / "lod2-prisms.json")["buildings"]:
    if len(b["ring"]) < 3:
      continue
    q = polygon(b, 0.1)
    bodies[0].append(q)
    if q.geom_type != "Polygon" or b["h_dm"] < 105 or not region.intersects(q):
      continue
    core.append(
      (
        b["id"],
        [
          (u, v, a, w, b["y0_dm"] / 10, (b["y0_dm"] + b["h_dm"]) / 10)
          for u, v, a, w in sides(q)
        ],
      )
    )
  return shells, core, [STRtree(v) for v in bodies]


def businesses(rows: list, region: s.Geometry, roads: STRtree) -> tuple:
  reach = []
  for i, p, t in rows:
    if (
      len(p) != 1
      or t.get("level", "0") not in ("0", "ground")
      or t.get("indoor", "no") != "no"
      or t.get("location") == "underground"
    ):
      continue
    use = t.get("shop", t.get("amenity"))
    if use not in (
      "restaurant",
      "fast_food",
      "bakery",
      "cafe",
      "pub",
      "kiosk",
      "florist",
      "convenience",
      "hairdresser",
      "optician",
      "bicycle",
      "clothes",
      "shoes",
      "books",
      "ice_cream",
      "jewelry",
      "beauty",
    ):
      continue
    pt = Point(p[0])
    if not region.contains(pt):
      continue
    yaw, ds = fit(roads, *p[0])
    if ds > 28:
      continue
    reach.append((i, use, pt, yaw))
  return STRtree([v[2] for v in reach]), reach


def pack(edge: tuple) -> list:
  x, z, a, w, y, top = edge
  return [
    round(x * 100),
    round(z * 100),
    round(a * 100000),
    round(w * 100),
    round(y * 100),
    round(top * 100),
  ]


def closures(
  sites: tuple, houses: tuple, roads: STRtree, portals: STRtree, region: s.Geometry
) -> tuple:
  idx, shops = sites
  shells, core, bodies, vox = houses
  native, nf = vox
  fronts = []
  mall = []
  for mode, flanks in enumerate(shells[CENTRE]):
    for e in flanks:
      x, z, a, w, y, t = e
      if x < -3096 or math.sin(a) < 0.16:
        continue
      mall.append([mode, *pack(e)])
  nearby = set()

  def front(owner: str, wall: tuple, support: list | None) -> None:
    x, z, a, w, y, top = wall
    center = Point(x, z)
    if not region.contains(center) or not 4.25 < w < 56 or top - y > 30:
      return
    street, dist = fit(roads, x, z)
    if not 3.3 < dist < 19 or math.cos(street - a) < 0.85:
      return
    normal, along = (math.sin(a), math.cos(a)), (math.cos(a), -math.sin(a))
    options = []
    for j in idx.query(center, predicate="dwithin", distance=min(25, 11 + w * 0.5)):
      key, use, p, street_angle = shops[j]
      if key in nearby or math.cos(street_angle - a) < 0.7:
        continue
      dx, dz = p.x - x, p.y - z
      u = dx * along[0] + dz * along[1]
      depth = -(dx * normal[0] + dz * normal[1])
      if not -0.40 <= depth <= 10 or abs(u) > w * 0.5 - 0.8:
        continue
      options.append((abs(depth), key, u, use))
    if not options:
      return
    for _, key, u, use in sorted(options):
      width = min(4.4, w - 0.54)
      u = max(-w / 2 + width / 2 + 0.24, min(w / 2 - width / 2 - 0.24, u))
      xx, zz = x + along[0] * u, z + along[1] * u
      focus = Point(xx, zz)
      if support is None:
        faces = [nf[j] for j in native.query(focus, predicate="dwithin", distance=3.0)]
      else:
        faces = support
      best = None
      for X, Z, A, W, Y, T in faces:
        if math.cos(A - a) < 0.70 or W < 1.98 or abs(Y - y) > 2.0:
          continue
        shift = max(
          -W / 2 + 1, min(W / 2 - 1, (xx - X) * math.cos(A) - (zz - Z) * math.sin(A))
        )
        x2, z2 = X + shift * math.cos(A), Z - shift * math.sin(A)
        dist = math.hypot(x2 - xx, z2 - zz)
        if dist > 3 or (best and dist >= best[0]):
          continue
        w2 = min(W - 2 * abs(shift) - 0.23, width)
        best = (dist, (x2, z2, A, w2, Y, T))
      if not best:
        continue
      pair = [(xx, zz, a, width, y, top), best[1]]
      for mode, (X, Z, A, W, _, _) in enumerate(pair):
        lean = LineString(
          [
            (
              X + math.sin(A) * 0.47 + sg * W * 0.5 * math.cos(A),
              Z + math.cos(A) * 0.47 - sg * W * 0.5 * math.sin(A),
            )
            for sg in (-1, 1)
          ]
        )
        if len(portals.query(lean, predicate="dwithin", distance=0.94)) or len(
          bodies[mode].query(lean, predicate="dwithin", distance=0.38)
        ):
          break
      else:
        if any(
          math.hypot(X / 100 - xx, Z / 100 - zz) < width / 2 + W / 200
          or math.hypot(U / 100 - best[1][0], V / 100 - best[1][1])
          < best[1][3] / 2 + L / 200
          for _, _, _, (X, Z, _, W, _, _), (U, V, _, L, _, _) in fronts
        ):
          continue
        fronts.append([owner, key, use, *map(pack, pair)])
        nearby.add(key)
        break

  for owner, (wall, old) in shells.items():
    if owner == CENTRE or not owner.startswith("DEBE"):
      continue
    for e in wall:
      front(owner, e, old)
  for owner, wall in core:
    if owner == "K0002Tlk":
      continue
    for e in wall:
      front(owner, e, None)
  return fronts, mall


def aula() -> list:
  # Source edges of the blue hall, with the adjacent classroom walls cut out.
  parts = read(DATA.parent / "gymnasiumTiergartenSource.json")["parts"]
  hall_ids = ("ruAxvlwz", "neNfHjtD", "lnB9I8b8")
  geoms = [Polygon(p["ring"]) for p in parts]
  blue = [q for p, q in zip(parts, geoms) if p["id"][-8:] in hall_ids]
  body = s.union_all(geoms)
  panels = []
  for q in blue:
    for x, z, a, w in sides(q):
      if w < 4:
        continue
      # Limit to the outward walls that face the Altonaer Straße approach.
      if max(math.sin(a), math.cos(a)) < 0.8:
        continue
      if any(
        body.contains(
          Point(
            x + 0.2 * math.sin(a) + u * math.cos(a),
            z + 0.2 * math.cos(a) - u * math.sin(a),
          )
        )
        for u in (-w * 0.45, 0, w * 0.45)
      ):
        continue
      panels.append([10, 0, *pack((x, z, a, w, 9.78, 15.75))])
  for x in range(-2159, -2127, 2):
    for z in range(-123, -87, 2):
      if not any(q.contains(Point(x, z)) for q in blue):
        continue
      for dx, dz in ((1, 0), (0, 1)):
        if body.contains(Point(x + dx * 2, z + dz * 2)):
          continue
        panels.append(
          [10, 1, *pack((x + dx, z + dz, math.atan2(dx, dz), 2, 9.78, 15.17))]
        )
  return panels


def school() -> tuple:
  campus = [[], []]
  extension = [[], []]
  for name in ("steglitzSchoolV250", "steglitzCourtyardV251", "steglitzWindowsV273"):
    d = read(DATA / (name + ".json"))
    scale = 1 if "palette" not in d else 100
    for mode, key in enumerate(("boxes", "nativeRows")):
      for r in d[key]:
        clr = d["palette"][r[-1]] if scale != 1 else r[-1]
        if clr != 0x819A9B:
          continue
        x, y, z, w, h, depth = (v / scale for v in r[:6])
        x += d["origin"][0]
        z += d["origin"][2]
        angle = r[6] / (1 if scale == 1 else 10000) if mode == 0 else 0
        if mode and w < depth:
          w, depth, angle = depth, w, math.pi / 2
        if not (0.73 < w < 1.8 and 2.4 <= h < 4.2 and depth < 0.1):
          continue
        campus[mode].append(pack((x, z, angle, w, y, h)))
  school = next(
    item
    for item in read(DATA / "schoolsCourtsV274.json")["sites"]
    if item["key"] == "tiergarten"
  )
  for mode, key in enumerate(("boxes", "nativeRows")):
    for r in school[key]:
      if r[-1] != 10 or r[4] != 65:
        continue
      x, y, z, w, h, depth = (v / 1000 for v in r[:6])
      x += school["origin"][0]
      z += school["origin"][2]
      angle = r[6] / 1e6 if mode == 0 else 0
      if mode and w < depth:
        w, depth, angle = depth, w, math.pi / 2
      extension[mode].append(pack((x, z, angle, w, y, depth)))
  return campus, extension


def trade(use: str) -> int:
  groups = (
    ("restaurant", "fast_food"),
    ("cafe", "pub", "ice_cream"),
    ("bakery",),
    ("hairdresser", "beauty"),
    ("optician",),
    ("florist",),
    ("bicycle",),
    ("books",),
  )
  return next((i for i, kinds in enumerate(groups, 1) if use in kinds), 0)


def frontages(houses: tuple, fronts: list) -> list:
  # Source nodes at Turmstr. 14, Birkenstr. 22, Rheinstr. 56, Bundesallee 87.
  # The outer end points are clipped to 13 m either side of the shop anchor.
  shells, core, _, (_, native) = houses
  result = []
  for family, node in enumerate((605618234, 12691114993, 7554171393, 3644067094)):
    shop = next(r for r in fronts if r[1] == node)
    for mode in range(2):
      sx, sz, angle, width, _, _ = shop[3 + mode]
      x, z, a = sx / 100, sz / 100, angle / 1e5
      if family < 2:
        faces = [e for _, edges in core for e in edges] if mode == 0 else native
      else:
        faces = [
          e
          for owner, edges in shells.items()
          if owner.startswith("DEBE")
          for e in edges[mode]
        ]
      eligible = []
      for X, Z, A, W, Y, T in faces:
        if math.hypot(X - x, Z - z) > 14 + W / 2 or math.cos(A - a) < 0.96:
          continue
        n = (X - x) * math.sin(A) + (Z - z) * math.cos(A)
        u = (X - x) * math.cos(A) - (Z - z) * math.sin(A)
        if abs(n) > 2.15:
          continue
        left, right = max(-13, u - W / 2), min(13, u + W / 2)
        if right - left < 1.6:
          continue
        if not mode and family == 2 and n < -0.6 and u > 8 and W > 6:
          continue  # recessed wall behind second bay
        shift = (left + right) * 0.5 - u
        edge = (X + shift * math.cos(A), Z - shift * math.sin(A), A, right - left, Y, T)
        eligible.append(
          [
            11,
            mode,
            *pack(edge),
            family,
            round((-u - shift) * 100),
            width if left < 0 < right and abs(n) < 0.02 else 0,
          ]
        )
      assert sum(1 for r in eligible if r[-1]) == 1
      result.extend(eligible)
  return result


def arrival() -> dict:
  # The original school walls and roofs are copied losslessly in millimetres.
  # Fold in every accepted paint correction, preserving native cell dimensions.
  original = read(DATA / "steglitzV182Source.json")
  native = read(DATA / "steglitzV182Native.json")
  tones, panels = {}, {}
  accents = [[], []]
  for name in ("steglitzSchoolV250", "steglitzCourtyardV251", "steglitzWindowsV273"):
    src = read(DATA / (name + ".json"))
    tones.update(src["surfaceColors"])
    panels.update(src["nativeColors"])
    scale = 100 if "palette" in src else 1
    for mode, key in enumerate(("boxes", "nativeRows")):
      for r in src[key]:
        clr = src["palette"][r[-1]] if scale == 100 else r[-1]
        x, y, z, w, h, d = [v / scale for v in r[:6]]
        x += src["origin"][0]
        z += src["origin"][2]
        # Retain glazing, long string courses, doors and small clock-gable panes.
        if (
          clr != 0x819A9B
          and max(w, d) < 4
          and not (abs(x + 3221.3) < 1.17 and abs(z - 6824) < 5.2)
          and not (abs(x + 3200) < 1.6 and abs(z - 6825) < 2.4 and y < 11.5)
        ):
          continue
        if max(w, d) > 45:
          continue
        yaw = 0 if mode else r[6] / (10000 if scale == 100 else 1)
        accents[mode].append(
          [round(v * 1000) for v in [x + 3200, y, z - 6800, w, h, d]]
          + [round(yaw * 1e5), clr]
        )
  triangles = []
  for i, surface in enumerate(original["surfaces"]):
    if surface["owner"] != "DEBE06YYB0000AUq":
      continue
    for tri in surface["triangles"]:
      triangles.append(
        [
          tones.get(i, surface["color"]),
          *[round(v * 1000) for x, y, z in tri for v in [x + 3200, y, z - 6800]],
        ]
      )
  cells = []
  for i, (x, y, z, w, h, d, color) in enumerate(native["boxes"]):
    if not (-3297 < x < -3197 and 6778 < z < 6857):
      continue
    cells.append(
      [round(v * 2) for v in (x + 3200, y, z - 6800, w, h, d)] + [panels.get(i, color)]
    )
  assert len(cells) == 2614 and len(triangles) == 546
  court = read(DATA / "steglitzCourtyardV251.json")
  rods = [
    [*r[:7], court["palette"][r[-1]]]
    for r in court["rods"]
    if abs(r[0] - 1870) < 60 or (r[1] > 1640 and abs(r[2] - 430) < 1290)
  ]
  return {
    "drawn": encode([triangles, accents[0], rods]),
    "native": encode([cells, accents[1]]),
  }


def write_results(
  fixtures0: list, fronts: list, mall: list, regs: dict, houses: tuple
) -> None:
  bins = collections.defaultdict(list)
  audit = []

  def record(kind: str, x: float, z: float, row: list, owner: str) -> None:
    key = f"west410-{math.floor(x / STEP)}_{math.floor(z / STEP)}"
    district = next((k for k, q in regs.items() if q.intersects(Point(x, z))), None)
    audit.append([key, district, kind, owner])
    bins[key].append(row)

  objects = [
    "meter",
    "bollard",
    "waste_basket",
    "charging_station",
    "recycling",
    "post_box",
  ]
  for kind, i, x, z, *args in fixtures0:
    record(kind, x / 100, z / 100, [objects.index(kind), x, z, *args], f"node/{i}")
  for owner, key, use, r, n in fronts:
    record(
      "canopy",
      r[0] / 100,
      r[1] / 100,
      [6, key % 5, *r, *n, trade(use)],
      f"node/{key}/{use}/{owner}",
    )
  for mode, *r in mall:
    record("ssc", r[0] / 100, r[1] / 100, [7, mode, *r], CENTRE)
  campus, extension = school()
  for code, schoolset in enumerate((campus, extension), 8):
    for mode, pieces in enumerate(schoolset):
      for r in pieces:
        bins["west410--7_13" if code == 8 else "west410--5_-1"].append([code, mode, *r])
  bins["west410--5_-1"].extend(aula())
  for r in frontages(houses, fronts):
    host = ["-3_-2", "-4_-3", "-6_10", "-7_10"][r[8]]
    bins["west410-" + host].append(r)
  (DATA / "westSchoolV410.json").write_bytes(compact(arrival()))
  index = {}
  for k, v in sorted(bins.items()):
    x, z = map(int, k[8:].split("_"))
    index[k] = [x * STEP - 45, z * STEP - 45, (x + 1) * STEP + 45, (z + 1) * STEP + 45]
  (DATA / "westIndexV410.json").write_bytes(compact(index))
  (DATA / "westPacketsV410.json").write_bytes(
    compact({k: encode(v) for k, v in sorted(bins.items())})
  )
  ledger = {
    "extract": EXTRACT,
    "districts": dict(collections.Counter(v[1] for v in audit)),
    "types": dict(collections.Counter(v[2] for v in audit)),
    "steGlazing": list(map(len, campus)),
    "tierSills": list(map(len, extension)),
    "entries": audit,
  }
  (ROOT / "docs/west-v410.json").write_bytes(compact(ledger))
  print({k: v for k, v in ledger.items() if k != "entries"}, len(index))


def main() -> None:
  p = argparse.ArgumentParser()
  p.add_argument("folder", type=Path)
  p.add_argument("--pbf", type=Path)
  args = p.parse_args()
  regs = districts(args.folder)
  region = s.union_all(list(regs.values()))
  s.prepare(region)
  if args.pbf:
    extract(args.pbf, args.folder)
  rows = json.loads(gzip.decompress((args.folder / "west.gz").read_bytes()))
  roads, portals = boundaries(rows, region)
  houses = (*blocked(region), cardinals(region))
  fronts, mall = closures(
    businesses(rows, region, roads), houses, roads, portals, region
  )
  write_results(fixtures(rows, region, roads), fronts, mall, regs, houses)


if __name__ == "__main__":
  main()
