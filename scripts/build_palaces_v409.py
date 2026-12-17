"""Reproduce the Potsdam landmark plans and camera anchors. See docs/palaces-v409.md."""

import argparse
import hashlib
import json
import math
from pathlib import Path

import osmium as o
import pyproj
from shapely import Polygon, affinity, box

PBF_SHA = "328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63"
OUTPUT = Path(__file__).resolve().parents[1] / "src/app/src/data"

# Title, preferred direction of the horizontal axis, offset of camera and
# target in metres, then outer ways and inner courtyards or additional parts.
SITES = {
  "sanssouci": (
    "Schloss Sanssouci",
    0,
    [48, 60, 158],
    [0, 6, 21],
    [142038726, 696079137, 696079138, 618993201],
    [],
  ),
  "terraces": (
    "Weinbergterrassen Sanssouci",
    0,
    [86, 126, 353],
    [0, 2, 144],
    [
      142038726,
      73108880,
      1126778852,
      1126778858,
      1149359721,
      1126778860,
      1126778855,
      1126778856,
      1126778862,
      1126778854,
      1126778863,
      1126778857,
      1126531151,
      1126531150,
    ],
    [],
  ),
  "neues": ("Neues Palais", -90, [91, 111, 270], [0, 17, 14], [13792205], []),
  "sacrow": (
    "Heilandskirche Sacrow",
    0,
    [-54, 28, 44],
    [-5, 7, 0],
    [19606386, 189156466, 620666140, 1535247287, 1535247289],
    [],
  ),
  "urania": (
    "URANIA-Planetarium Potsdam",
    0,
    [26, 30, 42],
    [-5, 10, 3],
    [780224700, 28801904],
    [],
  ),
  "einstein": ("Einsteinturm", 0, [25, 16, 28], [0, 10, 2], [27139591, 642814194], []),
  "nikolai": (
    "Alter Markt Potsdam",
    0,
    [115, 122, 189],
    [10, 21, 35],
    [28491617, 203336395, 13218356],
    [],
  ),
  "rathaus": ("Altes Rathaus Potsdam", 90, [41, 32, 54], [0, 17, 0], [28491626], []),
  "barberini": ("Museum Barberini", 180, [38, 43, 91], [0, 9, 10], [244088233], []),
  "stadtschloss": (
    "Stadtschloss Potsdam",
    180,
    [-95, 102, 183],
    [0, 9, 12],
    [314791892],
    [243912965],
  ),
  "cecilienhof": (
    "Schloss Cecilienhof",
    0,
    [43, 79, 138],
    [0, 6, 1],
    [23019493],
    [23019541, 23019548, 23019550, 180683319, 180683332],
  ),
  "muehle": (
    "Historische Mühle Sanssouci",
    0,
    [44, 28, 38],
    [0, 16, 0],
    [23218347],
    [],
  ),
  "kammern": (
    "Neue Kammern von Sanssouci",
    0,
    [-46, 44, 114],
    [0, 6, 1],
    [13791980],
    [],
  ),
  "galerie": ("Bildergalerie Sanssouci", 0, [30, 33, 96], [0, 6, 2], [40486840], []),
  "charlottenhof": (
    "Schloss Charlottenhof",
    0,
    [33, 22, -41],
    [0, 5, 0],
    [13874239],
    [],
  ),
  "orangerie": (
    "Orangerieschloss",
    0,
    [113, 95, 257],
    [0, 9, 0],
    [13855666],
    [32349655, 32349656, 32349657],
  ),
  "babelsberg": ("Schloss Babelsberg", 0, [-62, 41, -76], [0, 11, 0], [22960067], []),
  "franz": ("Französische Kirche Potsdam", 0, [27, 21, 34], [0, 8, 0], [28403420], []),
  "tor": ("Brandenburger Tor Potsdam", -90, [-12, 12, 29], [0, 6, 0], [50637691], []),
}
RELATIONS = {"cecilienhof": 7661, "stadtschloss": 3297507, "orangerie": 102262}

# The surveyed layout has 14 niches on each side of each of six stair runs.
NICHES = [
  i
  for a, b in (
    (1125024976, 1125024989),
    (1125243741, 1125243742),
    (1125485197, 1125485198),
    (1125485200, 1125485206),
    (1125485209, 1125485212),
    (1125490959, 1125490988),
    (1125490990, 1125491014),
    (1125666872, 1125666899),
    (1126117019, 1126117046),
    (1126525277, 1126525304),
  )
  for i in range(a, b + 1)
]


def exclusions() -> list[int]:
  """The Potsdam base skips exactly these complete OSM owners."""
  owners = []
  for key, (*_, outer, _) in SITES.items():
    if key == "terraces":
      continue
    if key == "urania":
      owners.append(outer[1])
    elif key in RELATIONS:
      owners.append(-RELATIONS[key])
    else:
      owners.append(outer[0])
    if key == "sacrow":
      owners.append(outer[1])
  return sorted(owners)


def extract(pbf: Path) -> dict:
  with pbf.open("rb") as f:
    if hashlib.file_digest(f, "sha256").hexdigest() != PBF_SHA:
      raise ValueError("Unexpected Brandenburg snapshot")
  ways = set(NICHES)
  for *_, outer, inner in SITES.values():
    ways.update(outer + inner)
  paths = {}
  for obj in o.FileProcessor(str(pbf), o.osm.WAY).with_filter(o.filter.IdFilter(ways)):
    paths[obj.id] = [n.ref for n in obj.nodes]
  if paths.keys() != ways:
    raise ValueError("Incomplete Potsdam plan inventory")
  coords = {}
  wanted = set().union(*paths.values())
  for n in o.FileProcessor(str(pbf), o.osm.NODE).with_filter(o.filter.IdFilter(wanted)):
    coords[n.id] = (n.lon, n.lat)
  return {k: [coords[n] for n in v] for k, v in paths.items()}


def build(raw: dict, output: Path) -> None:
  trans = pyproj.Transformer.from_crs(4326, 25833, always_xy=True).transform

  def project(k: int) -> list:
    return [(x - 389500, 5820000 - z) for x, z in (trans(*p) for p in raw[k])]

  hosts = []
  plans = {}
  views = {}
  for key, (title, bearing, camera, aim, outer, inner) in SITES.items():
    host = "palace409-" + key
    shape = Polygon(project(outer[0]), [project(n) for n in inner])
    if not shape.is_valid:
      raise ValueError(f"{title} has an invalid source outline")
    rect = shape.minimum_rotated_rectangle
    coords = list(rect.exterior.coords)
    angles = [math.atan2(b[1] - a[1], b[0] - a[0]) for a, b in zip(coords, coords[1:])]
    angle = min(
      angles,
      key=lambda theta: abs(math.remainder(theta - math.radians(bearing), math.tau)),
    )
    ox, oz = rect.centroid.coords[0]

    def local(g: Polygon) -> Polygon:
      return affinity.rotate(
        affinity.translate(g, -ox, -oz), -angle, origin=(0, 0), use_radians=True
      )

    def plan(n: int, g: Polygon) -> dict:
      return {
        "id": n,
        "rings": [
          [[round(x, 3), round(z, 3)] for x, z in list(r.coords)[:-1]]
          for r in [g.exterior, *g.interiors]
        ],
      }

    def camera_point(p: list) -> list:
      x, y, z = p
      return [
        round(ox + x * math.cos(angle) - z * math.sin(angle), 2),
        3 + y,
        round(oz + x * math.sin(angle) + z * math.cos(angle), 2),
      ]

    n = -RELATIONS[key] if key in RELATIONS else outer[0]
    sub = [Polygon(project(q)) for q in outer[1:]]
    lo, top, hi, bottom = shape.union(sub[0]).bounds if sub else shape.bounds
    body = local(shape)
    fittings = [plan(k, local(s)) for k, s in zip(outer[1:], sub)]
    if key == "terraces":
      niches = []
      for ref in NICHES:
        poly = local(Polygon(project(ref)))
        center = poly.centroid
        edge = [
          (math.dist(p, q), math.atan2(q[1] - p[1], q[0] - p[0]))
          for p, q in zip(poly.exterior.coords, list(poly.exterior.coords)[1:])
        ]
        length, bearing = max(edge)
        niches.append(
          [
            round(center.x, 3),
            round(center.y, 3),
            round(math.remainder(bearing, math.pi), 6),
            round(length, 3),
          ]
        )

      lo -= 9
      hi += 14
    if key == "sanssouci":
      for q in sub[:2]:
        body = body.difference(local(q))
      body = max(getattr(body, "geoms", [body]), key=lambda g: g.area)
    if key == "nikolai":
      lo, top, hi, bottom = shape.union(sub[1]).bounds
      fittings[-1] = plan(-19516976, local(sub[1].difference(sub[0])))
      body = body.intersection(box(-50, -45, 50, 19.5))
    if key == "sacrow":
      fittings = [*fittings[:2], plan(n, body)]
      body = local(sub[2].union(sub[3]))
    if key == "stadtschloss":
      body = body.difference(box(-2.2, 53, 2.2, 71))
    if key == "tor":
      spans = body.difference(box(-2.45, -8, 2.45, 8))
      for x in (-5.85, 5.85):
        spans = spans.difference(box(x - 0.97, -8, x + 0.97, 8))
      parts = sorted(spans.geoms, key=lambda g: g.centroid.x)
      body = parts[0]
      fittings = [plan(n, g) for g in parts[1:]]
    if not isinstance(body, Polygon) or body.area < 1:
      raise ValueError(f"{key} needs a continuous footprint")
    detail = [plan(n, body), *fittings]
    plans[host] = {
      "origin": [round(ox, 3), round(oz, 3)],
      "yaw": round(angle, 8),
      "plans": detail,
      "label": title,
    }
    if key == "terraces":
      plans[host]["niches"] = niches
    hosts.append(
      {
        "id": host,
        "bounds": [
          math.floor(lo - 3),
          math.floor(top - 3),
          math.ceil(hi + 3),
          math.ceil(bottom + 3),
        ],
      }
    )
    if camera:
      views[title] = [host, camera_point(camera), camera_point(aim), 52]
  hosts = [host for host in hosts if host["id"] != "palace409-sacrow"]
  for name, rows in [("Plans", plans), ("Hosts", hosts), ("Views", views)]:
    path = output / f"palaces{name}V409.json"
    path.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n")


if __name__ == "__main__":
  cli = argparse.ArgumentParser(description=__doc__)
  cli.add_argument("pbf", type=Path)
  cli.add_argument("--exclude", type=Path)
  args = cli.parse_args()
  build(extract(args.pbf), OUTPUT)
  if args.exclude:
    args.exclude.write_text(json.dumps(exclusions()) + "\n")
