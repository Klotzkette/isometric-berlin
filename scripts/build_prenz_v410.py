"""Bake the Hagenauer survey and brewery yards from retained local sources."""

import gzip
import json
import math
from pathlib import Path

import shapely as s
from build_prenzlauer_streets_v380 import COLORS, COURSES, Packet, graded_walk, parts
from build_ryke_streets_v381 import assemble

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src/app/src/data"


def surface(packet, region, color, y, joints=0):
  for patch in parts(region, "Polygon"):
    for tri in s.constrained_delaunay_triangles(patch).geoms:
      coords = list(s.orient_polygons(tri, exterior_cw=True).exterior.coords)[:3]
      packet.facet(
        [(x, 3 + (y(x, z) if callable(y) else y), z) for x, z in coords],
        color,
        joints,
      )


def walk(street):
  packet = Packet(6, -5)
  areas, bands, _ = assemble(street)
  lowered = [
    (s.from_wkb(w), 0.296 if tags["bor"] == 3 else 0.319)
    for _, tags, w in street["layers"]["bd_bordstein"]
    if tags["bor"] in (2, 3)
  ]
  index = s.STRtree([g for g, _ in lowered])
  for (tone, y), area in areas.items():
    for poly in parts(area, "Polygon"):
      patches = (
        graded_walk(poly, tone, y, lowered, index)
        if y in (0.367, 0.40, 0.419)
        else [(poly, tone, y)]
      )
      for patch, _, h in patches:
        surface(packet, patch, COLORS[tone], h, COURSES.get(tone, 0))
  for code, y in [(1, 0.425), (2, 0.321), (3, 0.30)]:
    surface(packet, bands[code], COLORS["kerb" if code == 1 else "lowered"], y)
    if code == 1:
      for line in parts(bands[code].boundary, "LineString"):
        for (x, z), (u, v) in zip(line.coords, list(line.coords)[1:]):
          packet.facet([(x, 3.285, z), (x, 3 + y, z), (u, 3 + y, v)], 0xA6A297)
          packet.facet([(x, 3.285, z), (u, 3 + y, v), (u, 3.285, v)], 0xA6A297)
  return packet


def stack(packet, ring, height, native):
  # Missing north stack. Two adjacent bDOM cells constrain the top, while
  # its base intersects the retained Maschinenhaus roof under the mapped ring.
  cx, cz = ring.centroid.coords[0]
  r = math.sqrt(ring.area / math.pi)
  sides = 4 if native else 24
  bottom = 12.9
  top = 3 + height
  profile = [(bottom, r), (bottom + 2.8, r)]
  for i in range(1, 7):
    y = bottom + 2.8 + (top - bottom - 4.7) * i / 6
    radius = r - i * 0.083
    if native:
      profile.append((y - 0.18, profile[-1][1]))
    profile.extend(
      [
        (y - 0.16, radius),
        (y - 0.14, radius + 0.06),
        (y - 0.02, radius + 0.06),
        (y, radius),
      ]
    )
  profile.extend(
    [
      (top - 1.55, 1.19),
      (top - 1.48, 1.38),
      (top - 1.26, 1.38),
      (top - 1.21, 1.28),
      (top - 0.4, 1.28),
      (top - 0.35, 1.5),
      (top, 1.5),
      (top, 0.92),
      (top - 0.46, 0.92),
      (top - 0.46, 0),
    ]
  )
  for i in range(sides):

    def point(j, y, radius):
      angle = (j + (0.5 if native else 0)) * math.tau / sides
      a = radius * (math.sqrt(2) if native else 1)
      return cx + a * math.cos(angle), y, cz + a * math.sin(angle)

    tone = [0x9E543A, 0xB76847, 0xBF7551, 0xA65B41][i * 4 // sides]
    for (a, u), (b, v) in zip(profile, profile[1:]):
      color = (
        0x342D29
        if a >= top - 0.46 and u <= 0.92
        else 0xE2B782
        if a == b or 0.18 < b - a < 0.36
        else 0x634C41
        if b - a < 0.17
        else tone
      )
      p, q = point(i, a, u), point(i + 1, a, u)
      j, k = point(i, b, v), point(i + 1, b, v)
      packet.facet([p, j, q], color)
      packet.facet([q, j, k], color)


def brewery(data, ways):
  north = json.loads((OUT / "northV185.json").read_text())
  walls = s.union_all(
    [
      s.geometry.shape(v["geometry"])
      for v in north["owners"]
      if v["kind"] == "kulturbrauerei"
    ]
  ).buffer(0.10, join_style="mitre")
  survey = s.from_wkb(data["survey"])
  gardens = [ways[i].difference(walls) for i in [1064420546, 1064431037]]
  yard = s.union_all([ways[i] for i in [38348889, 38704170, 611674344]])
  yard = yard.difference(s.union_all([walls, survey, *gardens]), grid_size=0.01)
  inner = yard.buffer(-0.49, join_style="mitre")
  packet = Packet(5, -5)
  surface(packet, inner, 0xB9AA98, 0.26, 0.16)
  surface(packet, yard.difference(inner), 0x938778, 0.26, 0.13)
  tables = []
  for i, g in enumerate(gardens):
    surface(packet, g, [0xD6BF9B, 0xBCAB92][i], 0.27)
    x0, z0, x1, z1 = g.bounds
    for x in range(math.ceil(x0) + 1, math.floor(x1), 4):
      for z in range(math.ceil(z0) + 1, math.floor(z1), 4):
        if g.contains(s.box(x - 1.42, z - 1.42, x + 1.42, z + 1.42)):
          tables.append([x, z, i])
  return packet, tables


def bake(out=OUT):
  data = json.load(gzip.open(ROOT / "docs/prenz-v410.json.gz"))
  ways = {-i: s.Polygon(r) for i, _, r in data["osm"] if i < 0}
  street = walk(data["street"])
  court, tables = brewery(data, ways)
  fixtures = {"tables": tables, "lamps": [], "doors": [], "benches": []}
  for i, t, p in data["osm"]:
    if i < 0:
      continue
    if t.get("natural") == "tree":
      court.trees.append([*p, 3.24, 6 + i % 3, 3.8, 84, 0, len(court.trees)])
    else:
      key = "lamps" if "highway" in t else "doors" if "entrance" in t else "benches"
      fixtures[key].append(p)
  for kind in ["drawn", "minecraft"]:
    path = ROOT / f"src/app/public/mesh/surrounding-berlin-v159/5_-5.{kind}.json.gz"
    tile = json.load(gzip.open(path))
    old = next(
      b for b in tile["nav"]["buildings"] if b["sourceId"] == "DEBE03YY600003b2"
    )
    x, _, z = tile["origin"]
    fixtures[kind] = {
      "height": 3 + old["height"],
      "ring": [[round(x + u, 2), round(z + v, 2)] for u, v in old["ring"]],
    }
    # Five residual western tenements have no retained facade recipe.
    # Preserve real recessed openings in the smooth rings. In cardinal mode,
    # merge collinear two metre edges before fitting one row on each plane.
    street_path = path.with_name("6_-5." + kind + ".json.gz")
    buildings = json.load(gzip.open(street_path))["nav"]["buildings"]
    bare = {"DEBE03YY60000" + k for k in ("76m", "621", "6u6", "A81", "44y")}
    fronts = []
    for b in buildings:
      if b["sourceId"] not in bare:
        continue
      ring = s.Polygon(b["ring"]).simplify(0.001).exterior.coords
      for (a, u), (c, v) in zip(ring, list(ring)[1:]):
        if abs(a - 13) <= 1 and abs(a - c) < 0.1 and abs(u - v) > 4:
          fronts.append(
            [round(3072 + a, 2), u - 2560, round(3072 + c, 2), v - 2560, b["height"]]
          )
    fixtures[kind]["fronts"] = fronts
    tower = Packet(5, -5)
    stack(tower, ways[1557723183], max(data["height"]), kind == "minecraft")
    tower.save(out / f"prenzStackV410-{kind}.json")
  street.save(out / "prenzWalkV410.json")
  court.save(out / "prenzYardV410.json")
  (out / "prenzSitesV410.json").write_text(
    json.dumps(fixtures, separators=(",", ":")) + "\n"
  )


if __name__ == "__main__":
  bake()
