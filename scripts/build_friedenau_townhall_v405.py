"""Reproduce the two drawn packets and the independent 2 m edition of Rathaus Friedenau.

PYTHONPATH=. python scripts/build_friedenau_townhall_v405.py /path/to/LoD2_386_5814.zip
See docs/townhalls-v405.md for the architectural observations and assumptions.
"""

import argparse
import base64
import hashlib
import json
import math
from pathlib import Path
from tempfile import TemporaryDirectory

import build_surveyed_building_shells_v377 as shells
import numpy as np
from build_surveyed_shell_retirements_v377 import select_tile
from historic_architecture_voxels_v378 import create_native, display_colour

from scripts.build_windowless_buildings_v377 import tile_descriptors

OWNER = "DEBE07YY900006te"
TOWER = "DEBE3DoZhz9MSCch"
TILE = "city183--5_9"
SLIVER = "city183--6_9"
SOURCE_SHA = "073da55d14d35553d7c7ac51750815ededbe77fbbb0b89f2bf54d4c50e7c47f3"
SANDSTONE = (201, 173, 139)


def add_dials(body, origin, faces, native):
  """Add clock faces to the wall stream, never the walkable roof stream."""
  mesh = body["mesh"]
  # Upper tower material transitions follow the original crest in the same
  # centimetre geometry. There is deliberately no additional roof envelope.
  packed = np.frombuffer(base64.b64decode(mesh["positions"]), "<u2").reshape(-1, 3)
  colours = np.frombuffer(base64.b64decode(mesh["colors"]), "u1").reshape(-1, 3).copy()
  crest = packed[:, 1] / 100 + origin[1] > 63
  colours[crest] = display_colour((135, 157, 132), 1)
  mesh["colors"] = base64.b64encode(colours.tobytes()).decode()
  xyz, rgb, idx = [], [], []
  first = len(base64.b64decode(mesh["positions"])) // 6
  for a, b in faces:
    dx, dz = np.subtract(b, a) / math.dist(a, b)
    cx, cz = np.add(a, b) / 2

    def fan(points, depth, colour):
      i = first + len(xyz)
      for u, y in points:
        p = [cx + dx * u - dz * depth, 42.8 + y, cz + dz * u + dx * depth]
        xyz.append(np.rint((np.array(p) - origin) * 100).astype(int))
        rgb.append(display_colour(colour, 1))
      for j in range(1, len(points) - 1):
        idx.extend((i, i + j, i + j + 1))

    def bar(x, y, w, h, depth, colour):
      fan(
        [(x - w, y - h), (x + w, y - h), (x + w, y + h), (x - w, y + h)], depth, colour
      )

    for r, depth, colour in [
      (1.48, 0.10, (115, 88, 60)),
      (1.34, 0.14, (228, 213, 175)),
    ]:
      if native:
        bar(0, 0, r, r, depth, colour)
      else:
        fan(
          [
            (r * math.cos(i * math.pi / 12), r * math.sin(i * math.pi / 12))
            for i in range(24)
          ],
          depth,
          colour,
        )
    ink = (66, 54, 46)
    for i in range(12):
      t = math.pi * i / 6
      bar(1.14 * math.cos(t), 1.14 * math.sin(t), 0.07, 0.07, 0.18, ink)
    if native:
      bar(0.45, 0, 0.51, 0.07, 0.22, ink)
      bar(0, 0.35, 0.07, 0.41, 0.22, ink)
    else:
      for t, r in [(0.5, 1.05), (2.6, 0.81)]:
        fan(
          [
            (u * math.cos(t) - v * math.sin(t), u * math.sin(t) + v * math.cos(t))
            for u, v in [(-0.07, -0.065), (r, -0.065), (r, 0.065), (-0.07, 0.065)]
          ],
          0.22,
          ink,
        )
  assert len(faces) == 4 and np.min(xyz) >= 0 and np.max(xyz) <= 65535
  for key, values, dtype in (("positions", xyz, "<u2"), ("colors", rgb, "u1")):
    mesh[key] = base64.b64encode(
      base64.b64decode(mesh[key]) + np.array(values, dtype).tobytes()
    ).decode()
  start = body["roofIndexStart"] * 4
  old = base64.b64decode(mesh["indices"])
  mesh["indices"] = base64.b64encode(
    old[:start] + np.array(idx, "<u4").tobytes() + old[start:]
  ).decode()
  body["roofIndexStart"] += len(idx)


def native_fronts(strips):
  """Unify adjacent voxel faces below their lowest shared eave only."""

  def key(s):
    nx, nz = s["normal"]
    x, z = s["a"]
    return nx, nz, nx * x + nz * z, nz * x - nx * z

  run = None
  for s in sorted(strips, key=key):
    if s["low"] > 5 or s["high"] < 11:
      continue
    if run and run["a"] == s["b"] and run["normal"] == s["normal"]:
      run["a"] = s["a"]
      run["high"] = min(run["high"], s["high"])
    else:
      if run:
        yield run
      run = s.copy()
  if run:
    yield run


def facade(walls, native, body, origin):
  """Only supported wall sheets. Respect the separate cardinal native tracings."""
  profiles, faces, dials = [], [], []

  def band(kind, y, n=1, rows=1, w=1, h=1, x=(0, 1), color=0xDCC6A1):
    return dict(
      kind=kind, x=x, y=y, columns=n, rows=rows, fillX=w, fillY=h, color=color
    )

  def emit(a, b, base, top, bands):
    if bands not in profiles:
      profiles.append(bands)
    faces.append([*a, *b, base, top, 0, 1, 0, 1, profiles.index(bands)])

  for wall in native_fronts(walls) if native else walls:
    upper_wing = (
      not native
      and wall["sourcePartId"] == "DEBE3DnYEXzY9RAK"
      and abs(wall["low"] - 17.009) < 0.01
    )
    if wall["tile"] != TILE or (wall["low"] > 5 and not upper_wing):
      continue
    a, b = wall["a"], wall["b"]
    if native:
      a, b = b, a
    length = math.dist(a, b)
    front = min(a[1], b[1]) >= 5106 and wall["normal"][1] > 0.98
    if length < 1.9 or wall["high"] < 11:
      continue
    # Keep all fields below the eaves; the CityGML gables are separate polygons.
    top = min(
      wall["high"],
      26.65 if front or native or upper_wing or max(a[0], b[0]) < -2559 else 17,
    )
    if not native:
      top = min(
        top,
        min((p[1] for p in wall["rings"][0] if p[1] > wall["low"] + 4), default=top),
      )
    height = top - wall["low"]
    if height < 7:
      continue
    n = max(1, round(length / (4.65 if front else 3.45)))
    rows = max(1, round(height / 4.7))
    panes = [
      band("spandrel", (0.02, 0.055), color=0xAE967D),
      band("spandrel", (0.965, 1)),
      band("spandrel", (0.19, 0.21)),
    ]
    if front and rows >= 4:
      # Four rows of paired openings and the narrower attic rhythm above them.
      panes += [
        band("spandrel", (0.78, 0.801)),
        band("window", (0.80, 0.965), 2 * n, 1, 0.48, 0.62, color=0x5D6866),
      ]
      for side in (-1, 1):
        for i in range(n):
          centre = (i + 0.5 + side * 0.155) / n
          panes.append(
            band(
              "window",
              (0.025, 0.78),
              1,
              rows - 1,
              0.87,
              0.61,
              (centre - 0.14 / n, centre + 0.14 / n),
              0x526062,
            )
          )
    elif upper_wing:
      panes = [
        band("spandrel", (0.93, 1)),
        band("window", (0.03, 0.93), n, 2, 0.48, 0.58, color=0x5D6866),
      ]
    else:
      panes += [band("window", (0.06, 0.95), n, rows, 0.5, 0.61, color=0x576666)]
    emit(a, b, wall["low"], top, panes)

  # The measured south tower plane is split at the junction with the long wing.
  # Join only continuous, collinear strips supporting the entire clock band.
  by_normal = {}
  for wall in walls:
    if wall["low"] > 36 or wall["high"] < 55:
      continue
    if not native and wall["sourcePartId"] != TOWER:
      continue
    key = tuple(round(v) for v in wall["normal"])
    by_normal.setdefault(key, []).extend([wall["a"], wall["b"]])
  for (nx, nz), points in by_normal.items():
    ordered = sorted(points, key=lambda p: nz * p[0] - nx * p[1])
    a, b = ordered[0], ordered[-1]
    assert 8 <= math.dist(a, b) <= 11
    if native:
      assert len({nx * x + nz * z for x, z in points}) == 1
    dials.append((a, b))
    emit(
      a,
      b,
      36,
      55,
      [
        band("pier", (0, 1), 2, 1, 0.13, 1, (0.0, 1.0)),
        band("window", (0.0, 0.245), 1, 2, 0.19, 0.94, color=0x414D50),
        band("window", (0.545, 0.864), 1, 2, 0.14, 0.95, color=0x374043),
        band("spandrel", (0.248, 0.273)),
        band("spandrel", (0.438, 0.468)),
        band("pier", (0.466, 0.516), 14, 1, 0.56, 1, color=0xE6D4BB),
        band("spandrel", (0.515, 0.535)),
        band("spandrel", (0.883, 0.92), x=(0.34, 0.66)),
        band("spandrel", (0.96, 1)),
      ],
    )
  add_dials(body, origin, dials, native)
  key = ("minecraft:" if native else "drawn:") + TILE
  return dict(
    profiles=profiles,
    tiles={key: [dict(id=OWNER, owner="surveyed-shell:" + OWNER, faces=faces)]},
  )


def build(archive):
  if hashlib.sha256(archive.read_bytes()).hexdigest() != SOURCE_SHA:
    raise ValueError("Unexpected LoD2 edition")
  domains = shells.tile_domains([TILE, SLIVER], OWNER, tile_descriptors())
  base, surfaces = shells.read_surfaces(archive, OWNER)
  assert len({s[1] for s in surfaces}) == 11
  walls = [w for s in surfaces for w in shells.wall_segments(domains, OWNER, base, s)]
  colours = {}
  for kind, part, _, polygon, rings in surfaces:
    if kind == "RoofSurface" or (part == TOWER and min(p[1] for p in rings[0]) > 55):
      colours[polygon] = (122, 69, 50) if part == TOWER else (98, 76, 65)
  with TemporaryDirectory() as temp:
    file = Path(temp) / "shells.json"
    receipts = {OWNER: dict(archiveSha256=SOURCE_SHA)}
    shells.build_meshes(
      [(OWNER, SANDSTONE, domains, surfaces)],
      receipts,
      surface_colours={OWNER: colours},
      output=file,
      receipt_path=shells.GEO / "friedenau-townhall-v405.json",
    )
    drawn = json.loads(file.read_bytes())["tiles"]
  native, strips, _ = create_native(
    OWNER, surfaces, colours, {TILE: domains[TILE]}, walls, default_wall=SANDSTONE
  )
  for tile, mode in [(TILE, "drawn"), (SLIVER, "drawn"), (TILE, "minecraft")]:
    block = mode == "minecraft"
    body = native[tile] if block else drawn[tile][0]
    facades = (
      facade(strips if block else walls, block, body, domains[tile]["origin"])
      if tile == TILE
      else dict(profiles=[], tiles={})
    )
    retirement, _ = select_tile(tile, OWNER, mode)
    packet = dict(
      facades=facades,
      shells=dict(tiles={tile: [body]}),
      retirements=dict(packets={tile: retirement}),
    )
    shells.write(shells.DATA / f"friedenauV405_{mode}_{tile}.json", packet)


if __name__ == "__main__":
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("archive", type=Path)
  build(parser.parse_args().archive)
