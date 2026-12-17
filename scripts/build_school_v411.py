"""Early Weinbergspark support clipped from existing v166, in local mm."""

import base64
import gzip
import json
from pathlib import Path

from shapely.geometry import Polygon, box

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/app/src/data"
BOUNDS = (2144, -1552, 2224, -1480)
AREA = box(*BOUNDS)


def pack(rows: list) -> str:
  raw = json.dumps(rows, separators=(",", ":")).encode()
  return base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode()


def generate() -> dict:
  early = json.loads((DATA / "mitteHeritageV166Source.json").read_bytes())
  x0, z0, x1, z1 = BOUNDS
  drawn, native = [], []
  for sheet in early["groundSurfaces"]:
    for tri in sheet["triangles"]:
      if (
        min(p[0] for p in tri) >= x1
        or max(p[0] for p in tri) <= x0
        or min(p[2] for p in tri) >= z1
        or max(p[2] for p in tri) <= z0
      ):
        continue
      part = Polygon([(x, z) for x, _, z in tri]).intersection(AREA)
      if part.area < 1e-6:
        continue
      points = [
        [round((x - x0) * 1000), round((z - z0) * 1000)]
        for x, z in part.exterior.coords[:-1]
      ]
      for i in range(1, len(points) - 1):
        p = [points[0], points[i], points[i + 1]]
        if Polygon(p).area > 0:
          drawn.append([sheet["color"], round(tri[0][1] * 1000), *sum(p, [])])
  for x, y, z, w, h, d, colour in early["groundRuns"]:
    left, right = max(x0, x - w / 2), min(x1, x + w / 2)
    if z0 < z < z1 and right > left:
      native.append([left, round(y, 3), z, right - left, h, d, colour])
  fittings = []
  for prop in early["props"]:
    x, z, tags = prop["x"], prop["z"], prop["tags"]
    if not (x0 < x < x1 and z0 < z < z1):
      continue
    kind = tags.get("natural") or tags.get("amenity") or tags.get("playground")
    if kind in {"tree", "bench", "swing", "slide"}:
      fittings.append([prop["id"], kind, x, z, int(tags.get("direction", 0))])
  return {
    "bounds": BOUNDS,
    "drawn": pack(drawn),
    "native": pack(native),
    "fittings": fittings,
  }


if __name__ == "__main__":
  target = DATA / "schoolParkV411.json"
  target.write_text(json.dumps(generate(), separators=(",", ":")) + "\n")
