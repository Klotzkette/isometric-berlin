"""Compile the central Potsdam detail packet from the v409 Brandenburg extract."""

import hashlib
import json
import sys
from pathlib import Path

import osmium
from pyproj import Transformer

SOURCE = "328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63"
DEST = Path(__file__).resolve().parents[1] / "src/app/src/data/riverV410.json"
# Luisenplatz relation 4127339 outer, four stair canopies and the fountain.
PLAZA = [297154293, 205236920, 205236919, 205236916, 205236922, 116034268]
WATER = [
  52510566,
  49447839,
  409440501,
  409440502,
  998591536,
  455145892,
  429320688,
  733581579,
  1206169075,
  690027836,
  493510580,
  1030508733,
  44582906,
  365260406,
  *range(673664904, 673664912),
]
BEDS = [1395174410, 1395174411]
XY = Transformer.from_crs(4326, 25833, always_xy=True).transform


def collect(path):
  with path.open("rb") as f:
    if hashlib.file_digest(f, "sha256").hexdigest() != SOURCE:
      raise ValueError("Use the Brandenburg extract documented for v409")
  ways = (
    osmium.FileProcessor(path)
    .with_locations()
    .with_filter(osmium.filter.IdFilter(PLAZA + WATER + BEDS))
  )
  paths = {w.id: [(n.lon, n.lat) for n in w.nodes] for w in ways if w.is_way()}
  nodes = osmium.FileProcessor(path, osmium.osm.NODE).with_filter(
    osmium.filter.TagFilter(("highway", "street_lamp"), ("amenity", "bench"))
  )
  return paths, (
    (n.id, n.lon, n.lat, "bench" if n.tags.get("amenity") == "bench" else "lamp")
    for n in nodes
    if 13.03 < n.lon < 13.09 and 52.38 < n.lat < 52.405
  )


def project(lon, lat):
  x, y = XY(lon, lat)
  return (round(x - 389500, 2), round(5820000 - y, 2))


def packet(paths, nodes):
  ret = {
    "ways": {},
    "luisen": {"bench": [], "lamp": []},
    "ufer": {"bench": [], "lamp": []},
  }
  for key in PLAZA + WATER + BEDS:
    p = [project(*pair) for pair in paths[key]]
    ret["ways"][key] = p[:-1] if p[0] == p[-1] else p
  for key, lon, lat, kind in nodes:
    x, z = project(lon, lat)
    if -22404 < x < -22252 and 12689 < z < 12773:
      ret["luisen"][kind].append([key, x, z])
    elif -21492 < x < -21112 and 13145 < z < 13460 and -8310 < x + z < -7770:
      ret["ufer"][kind].append([key, x, z])
  for name in ("ufer", "luisen"):
    for values in ret[name].values():
      values.sort()
  DEST.write_text(json.dumps(ret, separators=(",", ":")) + "\n")


if __name__ == "__main__":
  packet(*collect(Path(sys.argv[1])))
