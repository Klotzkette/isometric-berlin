"""Pack only the station structures required before the full v307 handover."""

from __future__ import annotations

import json
import math
from collections import defaultdict
from pathlib import Path

from shapely import Polygon, box, constrained_delaunay_triangles
from shapely.geometry import shape

from scripts.build_ring_detail_v406 import delta

DATA = Path(__file__).resolve().parents[1] / "src/app/src/data"
TARGET = DATA / "ringOpeningV408.json"
ROOF = 0xD3D7D0
DECK = 0xB1B6AB
PIER = 0x76847E
PLATFORM = 0xB5B4A8
CANOPY = 0xA5B0AA


def compile_opening():
  records = json.loads((DATA / "railSseNavigationV307.json").read_text())["records"]
  profiles = {
    r["key"]: r
    for r in json.loads((DATA / "railSseTerrainV307.json").read_text())["profiles"]
  }
  return {
    name: [compile_site(records, profiles, native, gesund) for gesund in [True, False]]
    for name, native in [("drawn", False), ("native", True)]
  }


def compile_site(records, profiles, native, gesund):
  """Keep v307 roof triangles, deck openings, actual platform grades and all treads."""
  boxes = []
  stairs = defaultdict(list)
  cells = defaultdict(list)
  points = {}
  indices = []

  def add(face, color):
    for x, y, z in face:
      key = (round(x, 4), round(y, 5), round(z, 4), color)
      indices.append(points.setdefault(key, len(points)))

  def plane(geometry, y, color):
    for tri in constrained_delaunay_triangles(geometry).geoms:
      add([(x, y(x, z), z) for x, z in list(tri.exterior.coords)[:3]], color)

  for r in records:
    if r["native"] != native:
      continue
    role = r["role"]
    if role == "stair-tread":
      if (r["centre"][0] < 2000) == gesund:
        stairs[r["key"].split("-tread")[0]].append(r)
      continue
    if role == "source-bound-reference-deck":
      if gesund:
        plane(shape(r["geometry"]), lambda x, z: 20, DECK)
      continue
    if "ring" not in r or (r["ring"][0][0] < 2000) != gesund:
      continue
    if role == "open-thin-canopy":
      if "roofTriangles" in r:
        for tri in r["roofTriangles"]:
          add(tri, ROOF)
      else:
        plane(Polygon(r["ring"], r["holes"]), lambda x, z, h=r["high"]: h, CANOPY)
    if role == "graded-platform":
      footprint = Polygon(r["ring"], r["holes"])
      field = profiles[r["field"]]
      w, n, e, s = footprint.bounds
      for z in range(math.floor(n / 4) * 4, math.ceil(s / 4) * 4, 4):
        for x in range(math.floor(w / 4) * 4, math.ceil(e / 4) * 4, 4):
          cell = footprint.intersection(box(x, z, x + 4, z + 4))
          if cell.area <= 0:
            continue
          for corner in [(x + 4, z), (x, z + 4)]:
            region = cell.intersection(Polygon([(x, z), corner, (x + 4, z + 4)]))
            if region.area > 0:
              plane(
                region,
                lambda a, b, p=field, base=r["baseY"]: base + delta(p, a, b),
                PLATFORM,
              )
    if role != "actual-compiled-solid":
      continue
    name = r["key"].rsplit("-", 1)[0]
    color = {
      "estimated-source-bound-open-roof-pier": PIER,
      "mapped-street-bridge-deck": DECK,
      "complete-mapped-open-platform-canopy": CANOPY,
      "independent-native-open-station-roof": ROOF,
      "Gesundbrunnen-native-platform": PLATFORM,
      "Landsberger Allee-native-platform": PLATFORM,
    }.get(name)
    if color is None:
      continue
    x, z, e, s = Polygon(r["ring"]).bounds
    cells[(z, s, r["low"], r["high"], color)].append((x, e))
  # Adjacent two-metre cells with identical elevation can share one box.
  for (z, s, lo, hi, color), spans in cells.items():
    merged = []
    for x, e in sorted(spans):
      if merged and merged[-1][1] == x:
        merged[-1][1] = e
      else:
        merged.append([x, e])
    for x, e in merged:
      boxes.append(
        [
          *map(
            lambda n: round(n, 5),
            [(x + e) / 2, (lo + hi) / 2, (z + s) / 2, e - x, hi - lo, s - z],
          ),
          color,
        ]
      )
  runs = []
  for group in stairs.values():
    first = group[0]
    runs.append(
      [len(group), *first["centre"], *group[-1]["centre"], *first["size"], first["yaw"]]
    )
  return dict(boxes=boxes, runs=runs, points=list(points), indices=indices)


if __name__ == "__main__":
  TARGET.write_text(json.dumps(compile_opening(), separators=(",", ":")) + "\n")
