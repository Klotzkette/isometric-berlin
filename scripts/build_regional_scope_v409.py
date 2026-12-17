"""Step 10: the A10 fill mask preserves the previous city's complete ground."""

from __future__ import annotations

import gzip
import json
import subprocess
from pathlib import Path

import shapely as sh
from shapely.geometry import shape

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
A10 = ROOT / "geo_data/regierungsviertel/a10-transport-v347-source.json.gz"
DATA = APP / "src/data"
MANIFEST = APP / "public/mesh/surrounding-berlin-v159/manifest.json"


def source(path: Path) -> bytes:
  if path.exists():
    return path.read_bytes()
  return subprocess.check_output(
    ["git", "show", "HEAD:" + path.relative_to(ROOT).as_posix()], cwd=ROOT
  )


def perimeter():
  records = json.loads(gzip.decompress(source(A10)))["records"]
  roads = sh.MultiLineString([shape(f["geometry"]) for f in records if f["main"]])
  loops = list(sh.get_parts(sh.line_merge(roads)))
  if len(loops) != 2 or not all(sh.is_ring(r) for r in loops):
    raise ValueError("Expected the two closed A10 carriageways")
  return max(map(sh.Polygon, loops), key=lambda p: p.area)


def previous():
  core = json.loads(source(DATA / "surroundingCityScope.json"))["core"]
  polygons = [core, *json.loads(source(MANIFEST))["footprint"]]
  for name in ("namedScopeV194", "namedScopeV198"):
    polygons.extend(json.loads(source(DATA / (name + ".json")))["footprint"])

  def parts(poly):
    return [
      p
      for p in sh.get_parts(
        sh.make_valid(sh.Polygon(poly["ring"], poly.get("holes", [])))
      )
      if p.geom_type == "Polygon"
    ]

  return sh.union_all([part for poly in polygons for part in parts(poly)])


def uncovered():
  return perimeter().difference(previous())


if __name__ == "__main__":
  import sys

  region = uncovered()
  print(region.bounds, region.area, sh.get_num_coordinates(region), region.is_valid)
  if len(sys.argv) > 1:
    Path(sys.argv[1]).write_bytes(sh.to_wkb(region))
