"""Step 10. Identify exposed residential walls on the older eastern packets."""

from __future__ import annotations

import base64
import gzip
import json
import math
import re
import sys
from pathlib import Path

import numpy as np
import shapely as sh

from scripts.build_regional_scope_v409 import DATA, MANIFEST


def housing_ids(folder: Path) -> set[str]:
  """Use the same LoD2 intake as build_estates_v416, including occupied land."""
  ids = set()
  for file in sorted(folder.glob("LoD2_*.zip.json.gz")):
    _, records = json.loads(gzip.decompress(file.read_bytes()))
    for owner, parts in records:
      area = sum(
        sh.Polygon(rings[0], rings[1:]).area for _, flat, rings in parts if flat
      )
      if area >= 88e6 and max(p[0] for p in parts) >= 14:
        ids.add(owner)
  for data in (
    "surveyedBuildingFacadesV377",
    "buildingFacadeProfilesV377",
    "houseDoorsV233",
    "roofHouseV233",
    "outerRoofsV262",
  ):
    ids.difference_update(
      re.findall(r"DEBE\w{12}", (DATA / f"{data}.json").read_text())
    )
  regions = json.loads((DATA / "districtFrontsIndexV379.json").read_bytes())
  for key, names in regions.items():
    if any(n.startswith(("east200-", "outer187-")) for n in names):
      src = DATA / "districtFrontsV379" / (key + ".json")
      ids.difference_update(re.findall(r"DEBE\w{12}", src.read_text()))
  return ids


def generic_triangles(packet: dict) -> set[tuple]:
  """Only untreated original plaster triangles. Exclude custom wall paint."""
  result = set()
  color = np.rint(((np.array([211, 208, 195]) / 255 + 0.055) / 1.055) ** 2.4 * 255)
  for part in packet["meshes"]:
    if part["kind"] != "city":
      continue
    xyz = np.frombuffer(base64.b64decode(part["positions"]), "<u2").reshape(-1, 3)
    rgb = np.frombuffer(base64.b64decode(part["colors"]), "u1").reshape(-1, 3)
    tri = np.frombuffer(base64.b64decode(part["indices"]), "<u4").reshape(-1, 3)
    mask = np.all(rgb == color, axis=1)
    for points in xyz[tri[np.all(mask[tri], axis=1)]].tolist():
      result.add(tuple(sorted(map(tuple, points))))
  return result


def confirmed(tris: set[tuple], a: list, b: list, lo: float, hi: float) -> bool:
  """Reject tile cuts, even where navigation contains an artificial closing edge."""

  def point(p: list, y: float) -> tuple:
    return round(100 * p[0]), round(100 * y), round(100 * p[1])

  u, v, w, t = point(a, lo), point(b, lo), point(b, hi), point(a, hi)

  def has(*points: tuple) -> bool:
    return tuple(sorted(points)) in tris

  return (has(u, v, w) and has(u, w, t)) or (has(u, v, t) and has(v, w, t))


def walls(packet: dict, ids: set[str], bounds: list) -> dict:
  """Require clearance on the outer side in addition to the triangle proof."""
  ox, oy, oz = packet["origin"]
  x0, z0, x1, z1 = bounds
  buildings = packet["nav"]["buildings"]
  selected = [
    b
    for b in buildings
    if b["sourceId"] in ids
    and b["height"] >= 14
    and b["minHeight"] == 0
    and len(b["ring"]) > 3
  ]
  if not selected:
    return {}
  triangles = generic_triangles(packet)
  other = sh.STRtree([sh.Polygon(b["ring"]) for b in buildings if len(b["ring"]) > 3])
  hits = {}
  for house in selected:
    lo = packet["nav"]["groundY"] + house.get("groundOffset", 0)
    hi = lo + house["height"]
    ring = house["ring"]
    ccw = sh.LinearRing(ring).is_ccw
    for a, b in zip(ring, ring[1:] + ring[:1], strict=True):
      length = math.dist(a, b)
      if length < 3 or not confirmed(triangles, a, b, lo - oy, hi - oy):
        continue
      if ccw:
        a, b = b, a
      nx, nz = (a[1] - b[1]) / length, (b[0] - a[0]) / length
      approach = sh.Polygon(
        [
          (v[0] + nx * t, v[1] + nz * t)
          for v, t in ((a, 0.02), (b, 0.02), (b, 0.25), (a, 0.25))
        ]
      )
      if any(
        ox + v[0] < x0 + 0.26
        or ox + v[0] > x1 - 0.26
        or oz + v[1] < z0 + 0.26
        or oz + v[1] > z1 - 0.26
        for v in (a, b)
      ):
        continue
      if len(other.query(approach, predicate="intersects")):
        continue
      hits.setdefault(house["sourceId"], []).append(
        [round(v, 2) for v in (ox + a[0], oz + a[1], ox + b[0], oz + b[1], lo, hi)]
      )
  return hits


def build(folder: Path) -> dict:
  """Use only the original district bodies, skipping existing pane companions."""
  ids = housing_ids(folder)
  chunks = json.loads(MANIFEST.read_bytes())["chunks"]
  protected = {d.get("detailCompanionOf") for d in chunks}
  protected.update(
    k.split(":")[1]
    for k in json.loads((DATA / "outerFacadesV262.json").read_bytes())["packets"]
  )
  result = {}
  for tile in chunks:
    name = tile["id"]
    x, z, *_ = tile["bounds"]
    if name in protected or not name.startswith(("east200-", "outer187-")):
      continue
    if not (5000 <= x <= 11500 and -8000 <= z <= 4000):
      continue
    for mode in ("drawn", "minecraft"):
      path = MANIFEST.parent / tile[mode]["url"]
      faces = walls(json.loads(gzip.decompress(path.read_bytes())), ids, tile["bounds"])
      if faces:
        result[f"{mode}:{name}"] = faces
  return result


if __name__ == "__main__":
  catalog = build(Path(sys.argv[1]))
  print(
    len(catalog),
    len({k for r in catalog.values() for k in r}),
    sum(len(v) for r in catalog.values() for v in r.values()),
  )
  hosts = sorted({key.split(":")[1] for key in catalog})
  (DATA / "estateFrontsIndexV416.json").write_text(
    json.dumps(hosts, separators=(",", ":")) + "\n"
  )
  (DATA / "estateFrontsV416.json").write_text(
    json.dumps(catalog, separators=(",", ":")) + "\n"
  )
