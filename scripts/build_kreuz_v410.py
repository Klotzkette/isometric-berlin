"""Step 10. Görlitzer Park and Forster Straße, V410 geometry capture.

Usage and provenance in docs/kreuz-v410.md.
"""

from __future__ import annotations

import base64
import concurrent.futures
import gzip
import hashlib
import json
import math
import sys
import urllib.parse
import urllib.request
from pathlib import Path

import numpy as np
import osmium as o
import shapely as s
from pyproj import Transformer
from shapely.affinity import affine_transform, translate

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
MESH = APP / "public/mesh/surrounding-berlin-v159"
BANK = APP / "src/data"
OSM_DIGEST = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
TREES = ("anlagenbaeume", "strassenbaeume")
STREET = (
  "cl_gehweg",
  "cm_fahrbahn",
  "bn_baumscheibe",
  "ck_parkflaeche",
  "ce_gruenflaeche",
  "bd_bordstein",
  "by_gehwegueberfahrt",
)
FAMILIES = ("drawn", "minecraft")
NAMES = ("Forster Straße", "Wiener Straße", "Görlitzer Straße")
SITES = ("forster", "west", "platz", "ost")
WFS = "https://gdi.berlin.de/services/wfs/"


def compact(obj: object) -> bytes:
  return json.dumps(
    obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False
  ).encode()


def fetch(cache: Path, layer: str) -> None:
  dst = cache / (layer + ".json.gz")
  if dst.exists():
    return
  srv = "baumbestand" if layer in TREES else "strassenbefahrung"
  bbox = (
    "393160,5816990,394450,5817800,EPSG:25833"
    if layer in TREES
    else "393410,5816990,393920,5817590,EPSG:25833"
  )
  params = urllib.parse.urlencode(
    dict(
      service="WFS",
      version="2.0.0",
      request="GetFeature",
      typeNames=srv + ":" + layer,
      srsName="EPSG:25833",
      outputFormat="application/json",
      count=20000,
      bbox=bbox,
    )
  )
  with urllib.request.urlopen(
    urllib.request.Request(
      WFS + srv + "?" + params,
      headers={"User-Agent": "Isometric-Berlin survey capture"},
    ),
    timeout=90,
  ) as f:
    d = f.read()
  v = json.loads(d)
  if len(v["features"]) != v["numberMatched"]:
    raise ValueError("Incomplete WFS response")
  dst.write_bytes(gzip.compress(d, mtime=0))


def extract(pbf: Path, cache: Path) -> None:
  with pbf.open("rb") as f:
    if hashlib.file_digest(f, "sha256").hexdigest() != OSM_DIGEST:
      raise ValueError("Wrong Geofabrik extract")
  t = Transformer.from_crs(4326, 25833, always_xy=True)
  a = []
  b = []
  c = []

  def pt(p):
    x, y = t.transform(p.lon, p.lat)
    return round(x - 389500, 3), round(5820000 - y, 3)

  def test(p):
    return p.valid() and 13.42 < p.lon < 13.46 and 52.485 < p.lat < 52.51

  class Grab(o.SimpleHandler):
    def node(self, n):
      if n.tags and test(n.location):
        x, z = pt(n.location)
        if 3500 < x < 5550 and 1950 < z < 3600:
          a.append((n.id, dict(n.tags), [x, z]))

    def way(self, n):
      if n.tags and n.nodes and test(n.nodes[0].location):
        x, z = pt(n.nodes[0].location)
        if 3500 < x < 5550 and 1950 < z < 3600:
          b.append((n.id, dict(n.tags), [pt(p.location) for p in n.nodes]))

  Grab().apply_file(str(pbf), locations=True)
  (cache / "raw.json").write_bytes(compact([a, b, c]))


def plate(x: float, z: float) -> str:
  if x < 4250 and z > 2580 + (x - 4229) * 0.58 - 14:
    return "forster"
  if x < 4290:
    return "west"
  if x < 4550:
    return "platz"
  return "ost"


def tile_visitors(native: bool) -> tuple:
  buildings = []
  roads = []
  water = []
  ground = []
  walls = {}
  for prefix in ("", "ring182-"):
    for ix in range(7, 10):
      for iz in (4, 5):
        key = f"{prefix}{ix}_{iz}"
        url = MESH / (key + "." + FAMILIES[int(native)] + ".json.gz")
        if not url.exists():
          continue
        q = json.loads(gzip.decompress(url.read_bytes()))
        x, y, z = q["origin"]
        assert q["nav"]["groundY"] == 3
        for cat, dest in [
          ("buildings", buildings),
          ("roads", roads),
          ("water", water),
          ("ground", ground),
        ]:
          for poly in q["nav"][cat]:
            p = translate(s.Polygon(poly["ring"], poly["holes"]), x, z)
            if p.is_valid:
              dest.append(p)
              if cat == "buildings":
                ground_y = 3 + poly.get("groundOffset", 0)
                walls.setdefault(poly["sourceId"], []).append(
                  (p, ground_y + poly["minHeight"], ground_y + poly["height"])
                )
  return (
    s.union_all(ground),
    s.union_all(buildings),
    s.union_all(roads),
    s.union_all(water),
    walls,
  )


def paint(poly: s.Geometry, layer: int, tone: int, native: bool, rows: list) -> None:
  if poly.is_empty or poly.area < 0.025:
    return
  # Stepped cut from centres of 0.35 or 0.6 metre cells for block surfaces.
  if native:
    size = 0.5 if layer < 0 else (0.35 if layer > 12 else 0.6)
    a, b, c, d = poly.bounds
    xx = np.arange(math.floor(a / size) * size + size / 2, c, size)
    zz = np.arange(math.floor(b / size) * size + size / 2, d, size)
    mask = s.contains_xy(poly, xx[None, :], zz[:, None])
    starts = np.argwhere(mask & ~np.pad(mask, ((0, 0), (1, 0)))[:, :-1])
    ends = np.argwhere(mask & ~np.pad(mask, ((0, 0), (0, 1)))[:, 1:])
    for (j, i), (k, r) in zip(starts, ends, strict=True):
      assert j == k
      rows.append(
        [
          layer,
          tone,
          round((xx[i] - size / 2) * 1000),
          round((zz[j] - size / 2) * 1000),
          round((xx[r] + size / 2) * 1000),
          round((zz[j] + size / 2) * 1000),
        ]
      )
    return
  for f in s.get_parts(s.constrained_delaunay_triangles(poly)):
    pts = [round(v * 1000) for p in list(f.exterior.coords)[:3] for v in p]
    if len(set(zip(pts[::2], pts[1::2]))) == 3:
      rows.append([layer, tone, *pts])


def build(cache: Path) -> tuple:
  survey = {
    layer: json.loads(gzip.decompress((cache / (layer + ".json.gz")).read_bytes()))[
      "features"
    ]
    for layer in (*TREES, *STREET)
  }
  nodes, ways, _ = json.loads((cache / "raw.json").read_bytes())
  park = s.Polygon(next(p for n, t, p in ways if n == 15740772))
  streets = s.union_all(
    [
      s.LineString(p)
      for _, t, p in ways
      if t.get("highway") and t.get("name") == "Forster Straße"
    ]
  )
  scope = streets.buffer(19)
  area = park.union(scope)
  faces = json.loads(
    gzip.decompress((MESH / "district-facades-v188-evidence.json.gz").read_bytes())
  )["faces"]
  tree_receipt = {}
  face_receipt = []
  osm = set()
  output = {}
  report = dict(
    osm=OSM_DIGEST,
    surveys={
      layer: hashlib.sha256(compact(sorted(v, key=lambda f: f["id"]))).hexdigest()
      for layer, v in survey.items()
    },
  )

  def world(f):
    return affine_transform(
      s.geometry.shape(f["geometry"]), [1, 0, 0, -1, -389500, 5820000]
    )

  keylist = (
    "trees",
    "fronts",
    "lamps",
    "bins",
    "bushes",
    "floors",
    "pitches",
    "walls",
    "equipment",
  )
  for native in [False, True]:
    packets = {k: {v: [] for v in keylist} for k in SITES}

    def row(kind, x, z, *args):
      packets[plate(x, z)][kind].append([round(x, 3), round(z, 3), *args])

    ground, buildings, roads, water, wallmap = tile_visitors(native)
    blocked = buildings.union(water)
    for g in (ground, blocked, roads, scope, area, park, water, buildings):
      s.prepare(g)
    for layer in TREES:
      for f in sorted(survey[layer], key=lambda q: q["id"]):
        p = f["properties"]
        name = p["namenr"] or ""
        if not (
          name in NAMES or name.startswith("Görlitzer Park") or "Forster Str." in name
        ):
          continue
        pos = world(f)
        if (
          not ground.contains(pos)
          or blocked.intersects(pos)
          or (layer == TREES[0] and roads.intersects(pos))
        ):
          continue
        h = p.get("baumhoehe") or 9
        d = p.get("kronedurch") or max(2, min(9, h * 0.53))
        if h < 1 or d < 0.5:
          continue
        trunk = max(0.08, min(1.05, (p.get("stammumfg") or h * 8) / 314))
        key = int(
          hashlib.md5(f["id"].encode(), usedforsecurity=False).hexdigest()[:7], 16
        )
        row(
          "trees", pos.x, pos.y, round(h, 2), round(d, 2), round(trunk, 2), key % 65521
        )
        tree_receipt[f["id"]] = [
          round(pos.x, 3),
          round(pos.y, 3),
          p.get("baumhoehe"),
          p.get("kronedurch"),
        ]
    for i, t, pt in nodes:
      pos = s.Point(pt)
      if not area.contains(pos) or blocked.intersects(pos) or not ground.contains(pos):
        continue
      if t.get("highway") == "street_lamp":
        row("lamps", *pt)
        osm.add(i)
      if t.get("amenity") == "waste_basket":
        row("bins", *pt)
        osm.add(i)
      if t.get("playground") in ("springy", "swing", "trampoline"):
        row("equipment", *pt, ["springy", "swing", "trampoline"].index(t["playground"]))
        osm.add(i)
    for f in faces:
      if f["streetName"] not in NAMES or f["chunk"] not in [
        "8_4",
        "7_4",
        "7_5",
        "8_5",
        "9_5",
      ]:
        continue
      if f["streetName"] != "Forster Straße" and not (3890 < f["a"][0] < 4700):
        continue
      seed = sum(map(ord, f["owner"]))
      if not native:
        face_receipt.append(f["owner"])
      for span in f["nativeSpans"] if native else [f]:
        x, z = span["a"]
        u, v = span["b"]
        row(
          "fronts",
          x,
          z,
          u,
          v,
          *span["normal"],
          span["low"],
          span["high"],
          seed,
          span.get("omittedWindowColumns", []),
        )
      if native and not f["nativeSpans"] and f["streetName"] == "Forster Straße":
        # Two-metre cardinal native walls did not receive any v188 panes.
        corridor = s.LineString([f["a"], f["b"]]).buffer(1.4, cap_style="flat")
        for wall, y0, y1 in wallmap.get(f["owner"], []):
          for (x, z), (u, v) in zip(
            wall.exterior.coords, list(wall.exterior.coords)[1:]
          ):
            ll = math.hypot(u - x, v - z)
            if not 1.99 < ll < 3 or x != u and z != v or y1 - y0 < 5:
              continue
            m = (x + u) / 2
            n = (z + v) / 2
            nx, nz = -(v - z) / ll, (u - x) / ll
            if nx * f["normal"][0] + nz * f["normal"][1] < 0:
              nx, nz = -nx, -nz
            if (
              nx * f["normal"][0] + nz * f["normal"][1] < 0.7
              or not corridor.contains(s.Point(m, n))
              or buildings.intersects(
                s.LineString(
                  [
                    (m + nx * 0.16 - nz * 0.75, n + nz * 0.16 + nx * 0.75),
                    (m + nx * 0.16 + nz * 0.75, n + nz * 0.16 - nx * 0.75),
                  ]
                )
              )
            ):
              continue
            row(
              "fronts",
              x,
              z,
              u,
              v,
              nx,
              nz,
              y0,
              y1,
              seed,
              [],
            )
    street = scope.intersection(ground).difference(blocked)
    for layer in STREET:
      if layer == "cm_fahrbahn":
        continue
      for f in sorted(survey[layer], key=lambda q: q["id"]):
        p = world(f)
        if not p.intersects(scope):
          continue
        typ = f["properties"].get("material")
        if layer == "bd_bordstein":
          if native:
            continue
          p = p.buffer(0.096, cap_style="flat", join_style="mitre")
        p = p.intersection(street)
        if p.area <= 0.03:
          continue
        y, color = {
          "cl_gehweg": (
            17,
            {"03": 0xBCB2A4, "04": 0xA49B90, "06": 0xB8A99A, "08": 0xDBCEBA}.get(
              typ, 0xCDC6B7
            ),
          ),
          "ck_parkflaeche": (14, 0x948E84),
          "bn_baumscheibe": (23, 0x796049),
          "ce_gruenflaeche": (19, 0x829866),
          "bd_bordstein": (25, 0xE0D9C9),
          "by_gehwegueberfahrt": (20, 0xAB9E91),
        }[layer]
        paint(p, y, color, native, packets["forster"]["floors"])
    sites = s.intersection(park, ground)
    grass = sites.difference(blocked).difference(roads)
    s.prepare(grass)
    for izone in s.get_parts(water):
      if len(izone.interiors) == 2 and park.contains(izone.centroid):
        # Raise this closed, isolated pond only. The supplied water already
        # excludes both islets and remains the movement authority.
        inner = izone.buffer(-1.65, quad_segs=3)
        paint(izone.difference(inner), -37, 0x729997, native, packets["ost"]["floors"])
        paint(inner, -37, 0x547F87, native, packets["ost"]["floors"])
        for j in np.arange(0, izone.exterior.length, 0.88):
          p = izone.exterior.interpolate(j)
          if not park.contains(p):
            continue
          if roads.distance(p) > 0.7 and math.cos(j * 0.113) > -0.5:
            row("bushes", p.x, p.y, round(0.43 + 0.12 * math.sin(j), 2), 1)
    clearance = roads.buffer(0.45)
    paths = {}
    for n, t, pts in ways:
      if len(pts) < 2 or not park.intersects(s.Point(pts[0])):
        continue
      mid = s.LineString(pts).centroid
      faces_here = packets[plate(mid.x, mid.y)]["floors"]
      if t.get("highway") in ("path", "footway") and "surface" in t:
        tone = {
          "sett": 0xBAA995,
          "dirt": 0xC3A77F,
          "asphalt": 0x918B81,
          "paving_stones": 0xCDC2AD,
          "compacted": 0xD2B99A,
          "fine_gravel": 0xD5C4A6,
          "grass_paver": 0x969978,
        }.get(t.get("surface"))
        if tone:
          poly = (
            s.LineString(pts)
            .buffer(0.71, cap_style="flat", quad_segs=3)
            .intersection(sites)
            .intersection(roads)
            .difference(blocked)
          )
          if poly.area > 1:
            # Join per finish below, so intersecting courses never z-fight.
            paths.setdefault(tone, []).append(poly)
            osm.add(n)
      if t.get("barrier") == "wall" and not (
        t.get("material") in ("brick", "stone", "sandstone", "masonry", "red_brick")
        or t.get("access") == "private"
      ):
        for path in s.get_parts(
          s.LineString(pts).intersection(grass).difference(clearance)
        ):
          if path.length < 1:
            continue
          for a, b in zip(path.coords, list(path.coords)[1:]):
            if math.dist(a, b) > 0.25:
              row("walls", *a, round(b[0], 3), round(b[1], 3))
              osm.add(n)
      if pts[0] != pts[-1] or len(pts) < 4:
        continue
      poly = s.make_valid(s.Polygon(pts))
      if t.get("natural") in ("scrub", "wetland") and poly.area > 7:
        for x in np.arange(poly.bounds[0], poly.bounds[2], 1.58):
          for z in np.arange(poly.bounds[1], poly.bounds[3], 1.63):
            a = x + 0.49 * math.sin(x * z)
            b = z + 0.56 * math.cos(x - z)
            if s.contains_xy(poly, a, b) and s.contains_xy(grass, a, b):
              row("bushes", a, b, round(1.43 + 0.4 * math.cos(x * z), 2), 0)
              osm.add(n)
      if t.get("leisure") in ("pitch", "track") and len(pts) == 5:
        a, b, c = pts[:3]
        u, v = math.dist(a, b), math.dist(b, c)
        if u < v:
          a, b = b, c
          u, v = v, u
        sports = {"basketball": 1, "soccer": 2, "beachvolleyball": 3, "skateboard": 4}
        sport = sports.get(t.get("sport"), 5 if t.get("athletics") == "sprint" else 0)
        if not sport:
          continue
        tone = {
          1: 0x508291,
          2: 0x54834E if t.get("surface") != "tartan" else 0xB17154,
          3: 0xE6CF9E,
          4: 0x9A6F45,
          5: 0xB76F50,
        }[sport]
        paint(poly.intersection(grass), 8, tone, native, faces_here)
        p = poly.centroid
        row(
          "pitches",
          p.x,
          p.y,
          round(u, 2),
          round(v, 2),
          round(math.atan2(b[1] - a[1], b[0] - a[0]), 6),
          sport,
        )
        osm.add(n)
      if t.get("leisure") == "playground" or t.get("natural") == "sand":
        paint(poly.intersection(grass), 6, 0xC3AC84, native, faces_here)
        osm.add(n)
      if t.get("landuse") in ("orchard", "farmyard") or t.get("natural") == "scrub":
        paint(
          poly.intersection(grass),
          5,
          0xA49772
          if t.get("landuse") == "farmyard"
          else (0x809952 if t.get("landuse") == "orchard" else 0x608149),
          native,
          faces_here,
        )
        osm.add(n)
    used = s.Polygon()
    for tone, regions in sorted(paths.items()):
      colours = s.union_all(regions)
      pieces = s.get_parts(colours.difference(used))
      for part in pieces:
        if part.area > 0.1:
          p = part.centroid
          paint(part, 16, tone, native, packets[plate(p.x, p.y)]["floors"])
      used = used.union(colours)
    for name, packet in packets.items():
      key = FAMILIES[int(native)] + "-" + name
      data = compact(packet)
      output[key] = base64.b64encode(gzip.compress(data, mtime=0)).decode()
      print(key, len(data), len(output[key]), {k: len(v) for k, v in packet.items()})
      report[key] = {k: len(v) for k, v in packet.items()}
  report.update(trees=tree_receipt, frontages=face_receipt, osmIds=sorted(osm))
  return output, report


if __name__ == "__main__":
  cache = Path(sys.argv[1])
  cache.mkdir(parents=True, exist_ok=True)
  if not (cache / "raw.json").is_file():
    extract(Path(sys.argv[2]), cache)
  with concurrent.futures.ThreadPoolExecutor(4) as pool:
    list(pool.map(lambda name: fetch(cache, name), (*TREES, *STREET)))
  data, receipt = build(cache)
  for key, value in data.items():
    (BANK / ("kreuzV410-" + key + ".json")).write_bytes(
      compact(dict(blob=value)) + b"\n"
    )
  (ROOT / "docs/kreuz-v410.json").write_bytes(compact(receipt) + b"\n")
