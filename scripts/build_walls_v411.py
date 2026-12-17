"""Step 10. Present-day physical wall fragments only. See docs/walls-v411.md."""

from __future__ import annotations

import argparse
import hashlib
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src/app/src"
DATA = SRC / "data"
RECEIPT = ROOT / "docs/walls-v411.json"
EXTRACT = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"

# The family selects detailing, not the height. Only tagged heights are measured
# inputs. Other sections are display estimates documented in the review.
SELECTED = {
  "nordbahnhof": [188242529, 188242527, 188242526, 1196526675, 188242528, 188242530],
  "bernauer": [1080465562],
  "liesen": [545536800],
  "vorfeld": [1505087101],
  "bornholmer": [56434759],
  "stadt": [518407196, 105742816],
  "gropius": [591200192],
}
REVIEW = {
  "retained owners v174, Invalidenfriedhof, v298": [
    1504490315,
    1504490317,
    446637390,
    446637389,
    446637038,
    1504490302,
    1504490305,
    1504490306,
    1504490297,
    1504490299,
    123011378,
    208089016,
    448158193,
    448158194,
    448172799,
    448172800,
    448173093,
  ],
  "existing packet road or building conflict in at least one family": [
    188242534,
    188242536,
    1504490303,
    107947997,
  ],
  "outside retained ground support": [
    1502511276,
    1502511277,
    72077926,
    72077899,
    59210914,
  ],
  "isolated exhibition or indoor pieces, not a continuous boundary": [
    719438020,
    719438021,
    1505087102,
  ],
}
IDS = {i for ids in [*SELECTED.values(), *REVIEW.values()] for i in ids}


def read(path: Path) -> dict:
  return json.loads(path.read_bytes())


def compact(data: dict) -> bytes:
  return (json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n").encode()


def extract(pbf: Path) -> dict:
  """Re-read the finite selection from the dated Berlin Geofabrik download."""
  import osmium as o
  from pyproj import Transformer

  with pbf.open("rb") as stream:
    if hashlib.file_digest(stream, "sha256").hexdigest() != EXTRACT:
      raise ValueError("Berlin OSM input changed, repeat the fragment review")
  project = Transformer.from_crs(4326, 25833, always_xy=True).transform
  ways = {}
  for way in (
    o.FileProcessor(str(pbf), o.osm.NODE | o.osm.WAY)
    .with_locations()
    .with_filter(o.filter.EntityFilter(o.osm.WAY))
    .with_filter(o.filter.IdFilter(sorted(IDS)))
  ):
    points = []
    for node in way.nodes:
      x, y = project(node.lon, node.lat)
      points.append([round(x - 389500, 3), round(5820000 - y, 3)])
    ways[str(way.id)] = {"tags": dict(way.tags), "points": points}
  if set(map(int, ways)) != IDS:
    raise ValueError("Missing selected way")
  return {
    "source": "© OpenStreetMap contributors, ODbL 1.0, Geofabrik Berlin 2026-12-15 21:21:14 UTC",
    "sha256": EXTRACT,
    "projected": "EPSG:25833 → x=E-389500, z=5820000-N, metres",
    "selection": SELECTED,
    "leftUnchanged": REVIEW,
    "ways": ways,
  }


def build(receipt: dict) -> tuple[dict, dict]:
  """Build small packets without shipping evidence, tags or prior facade arrays."""
  if (
    receipt["selection"] != SELECTED
    or receipt["leftUnchanged"] != REVIEW
    or receipt["sha256"] != EXTRACT
    or set(map(int, receipt["ways"])) != IDS
  ):
    raise ValueError("Review or source changed")
  packets = {}
  bounds = {}
  for site, ids in SELECTED.items():
    host = "walls411-" + site
    packet = []
    for i in ids:
      way = receipt["ways"][str(i)]
      tags, p = way["tags"], way["points"]
      if (
        tags.get("barrier") != "wall"
        or tags.get("end_date")
        or tags.get("location") == "indoor"
        or len(p) < 2
        or any(math.dist(a, b) < 0.2 for a, b in zip(p, p[1:]))
      ):
        raise ValueError(f"Unverified course {i}")
      if site == "gropius":
        # Already present. Keep the existing 195.8 m registration, holes and grade.
        p = read(SRC / "topographyTerrorSource.json")["officialWall"]["line"]
      packet.append({"id": i, "line": p, "height": float(tags.get("height", 3))})
    packets[host] = packet
    xs, zs = zip(*(pt for w in packet for pt in w["line"]))
    bounds[host] = [
      math.floor(min(xs)) - 18,
      math.floor(min(zs)) - 18,
      math.ceil(max(xs)) + 18,
      math.ceil(max(zs)) + 18,
    ]
  return bounds, packets


def main() -> None:
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("--pbf", type=Path)
  parser.add_argument("--check", action="store_true")
  args = parser.parse_args()
  evidence = extract(args.pbf) if args.pbf else read(RECEIPT)
  index, packets = build(evidence)
  for path, data in [
    (RECEIPT, evidence),
    (DATA / "wallsIndexV411.json", index),
    (DATA / "wallsPacketsV411.json", packets),
  ]:
    if args.check:
      if path.read_bytes() != compact(data):
        raise ValueError(f"Changed output {path}")
    else:
      path.write_bytes(compact(data))


if __name__ == "__main__":
  main()
