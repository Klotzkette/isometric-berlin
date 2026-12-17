"""Generate Villa Borsig directly from the Berlin CityGML shell."""

import json
import math
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import numpy as np
import shapely as s
from build_tegel_castle_v378 import height, triangulate


def shell(path: Path) -> list:
  with zipfile.ZipFile(path) as archive:
    root = ET.fromstring(archive.read(archive.namelist()[0]))
  b = next(
    b for b in root.findall(".//{*}Building") if "DEBE12YYJ0001vVI" in b.attrib.values()
  )
  parts = []
  for kind in ("WallSurface", "RoofSurface", "GroundSurface"):
    for el in b.findall(".//{*}" + kind + "//{*}Polygon"):
      rings = []
      for row in el.findall(".//{*}posList"):
        xyz = np.array(list(map(float, row.text.split()))).reshape(-1, 3)
        rings.append(np.array([xyz[:, 0] - 389500, xyz[:, 2], 5820000 - xyz[:, 1]]).T)
      parts.append((kind, rings))
  return parts


def build(path: Path, data: Path) -> dict:
  parts = shell(path)
  base = min(y for _, rings in parts for r in rings for _, y, _ in r)
  vertices = {}
  indices = []
  roofs = []
  land = []
  for kind, parts3d in parts:
    if kind == "GroundSurface":
      land.append(s.Polygon(parts3d[0][:, [0, 2]], [r[:, [0, 2]] for r in parts3d[1:]]))
      continue
    for tri in triangulate(parts3d):
      tri[:, 1] += 3 - base
      normal = np.cross(tri[1] - tri[0], tri[2] - tri[0])
      norm = np.linalg.norm(normal)
      if norm < 0.00001:
        continue
      # Colours and warm/cool roof facets are estimates, not CityGML attributes.
      if kind == "RoofSurface":
        roofs.append(tri)
        n = normal * np.sign(normal[1]) / norm
        color = (
          0x9B5E4A
          if n[0] + n[2] > 0.35
          else 0x7A4637
          if n[0] + n[2] < -0.35
          else 0x8B5140
        )
      else:
        color = 0xD4BA85 if abs(normal[0]) > abs(normal[2]) else 0xE2CC9B
      for p in tri:
        key = (*np.round(p, 3).tolist(), color)
        indices.append(vertices.setdefault(key, len(vertices)))

  footprint = s.union_all(land)

  def top(x, z):
    return max((y for t in roofs if (y := height(t, x, z)) is not None), default=0)

  # The old cardinal exterior remains intact below the surveyed roof profile.
  old = next(
    site
    for site in json.loads((data / "westLakesV194Native.json").read_bytes())["sites"]
    if site["key"] == "villa-borsig"
  )
  prior = {}
  for x, y, z, w, h, d, _ in old["boxes"]:
    for i in range(math.ceil(x - w / 2 - 0.5), math.floor(x + w / 2 - 0.5) + 1):
      for j in range(math.ceil(z - d / 2 - 0.5), math.floor(z + d / 2 - 0.5) + 1):
        prior[i, j] = max(prior.get((i, j), 3), y + h / 2)
  boxes = []
  xmin, zmin, xmax, zmax = footprint.bounds
  cells = {}
  for i in range(math.floor(xmin), math.ceil(xmax)):
    for j in range(math.floor(zmin), math.ceil(zmax)):
      x, z = i + 0.5, j + 0.5
      if not footprint.covers(s.Point(x, z)):
        continue
      y = round(top(x, z) * 2) / 2
      cells[i, j] = y
      low = prior.get((i, j), 3)
      eave = min(y - 0.5, 16)
      for high, color in [(eave, 0xCEB884), (y, 0x94513F)]:
        if high > low:
          boxes.append([x, (high + low) / 2, z, 1, high - low, 1, color])
          low = high
  for (i, j), high in cells.items():
    for dx, dz in [(1, 0), (0, 1), (-1, 0), (0, -1)]:
      if cells.get((i + dx, j + dz), 0) > 12 or (i if dz else j) % 3:
        continue
      if high < 15:
        continue
      boxes.append(
        [
          i + 0.5 + dx * 0.5,
          13.75,
          j + 0.5 + dz * 0.5,
          1.05 if dz else 0.2,
          1.55,
          1.05 if dx else 0.2,
          0x53646A,
        ]
      )

  # Model the existing classical opening sequence on uninterrupted wall spans.
  # Keep only regular window rows below the measured eaves. Move dormers up
  # to the matching roof facet instead of leaving them inside the new shell.
  ring = np.round(footprint.exterior.coords, 3)
  bays = []
  dormers = []
  curve = 0
  for a, b in zip(ring, ring[1:]):
    length = np.linalg.norm(b - a)
    # The central curved projection consists of fourteen short faceted spans.
    if length < 0.74:
      continue
    unit = (b - a) / length
    n = np.array([-unit[1], unit[0]])
    if footprint.contains(s.Point((a + b) / 2 + n * 0.08)):
      n = -n
    eave = min(top(*(a + t * (b - a) - n * 0.03)) for t in (0.1, 0.5, 0.9))
    phase = -1
    if length < 1:
      phase = curve % 3
      curve += 1
    bays.append(np.round([*a, *b, *n, eave, phase], 6).tolist())
    if length < 7.5:
      continue
    for t in np.arange(0.5, max(2, int(length // 5))) / max(2, int(length // 5)):
      p = a + (b - a) * t - n * 0.72
      y = top(*p)
      if y < 15:
        continue
      dormers.append(np.round([*p, y + 0.41, *n], 5).tolist())
  result = dict(
    id="DEBE12YYJ0001vVI",
    positions=[q for vertex in vertices for q in vertex[:3]],
    colors=[vertex[3] for vertex in vertices],
    indices=indices,
    roof=[np.round(t, 3).ravel().tolist() for t in roofs],
    boxes=boxes,
    bays=bays,
    dormers=dormers,
    polygons=[[ring.tolist()]],
  )
  (data / "tegelVillaV406.json").write_text(
    json.dumps(result, separators=(",", ":")) + "\n"
  )
  return result


if __name__ == "__main__":
  import sys

  out = build(
    Path(sys.argv[1]), Path(__file__).resolve().parents[1] / "src/app/src/data"
  )
  print(
    len(out["roof"]),
    "roof triangles",
    len(out["boxes"]),
    "additional blocks",
    len(out["dormers"]),
    "dormers",
  )
