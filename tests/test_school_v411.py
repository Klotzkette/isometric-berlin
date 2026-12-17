"""Keep the v411 accent placement tied to the historical source bodies."""

import base64
import collections
import gzip
import json
import runpy
from pathlib import Path

from shapely.geometry import LineString, Point, Polygon

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
MESH = APP / "public/mesh"


def test_v411_school_bodies_and_sightline():
  prisms = json.loads((MESH / "regierungsviertel/lod2-prisms.json").read_bytes())
  school = next(p for p in prisms["buildings"] if p["id"] == "23991471")
  assert school["y0_dm"] + school["h_dm"] == 142
  core = Polygon([(x / 10, z / 10) for x, z in school["ring"]])
  assert core.covers(Point(2087.7, -835.2))
  for style in ["drawn", "minecraft"]:
    file = MESH / f"surrounding-berlin-v159/4_-2.{style}.json.gz"
    data = json.loads(gzip.decompress(file.read_bytes()))
    x, _, z = data["origin"]
    parts = data["nav"]["buildings"]
    wing = next(p for p in parts if p["sourceId"] == "DEBE01YYK00006XB")
    shape = Polygon([(a + x, b + z) for a, b in wing["ring"]]).buffer(0)
    # The earlier camera targeted the wall shared by the two school bodies.
    old = LineString([(2084, -846.1), (2080.25, -856.1)])
    new = LineString([(2102, -832), (2099.8, -856.1)])
    assert old.intersection(shape.union(core)).length > 8
    assert shape.distance(new) > 9
    assert core.distance(new) > 10
    main = [p for p in parts if p["sourceId"] == "DEBE01YYK00001Eq"]
    assert sorted(p["height"] for p in main) == [2.348, 22.248]


def test_v411_playground_support_reproduces_v166():
  generate = runpy.run_path(str(ROOT / "scripts/build_school_v411.py"))["generate"]
  rebuilt = generate()
  source = json.loads((APP / "src/data/schoolParkV411.json").read_bytes())
  assert len(json.dumps(source)) < 21000
  assert tuple(source["bounds"]) == rebuilt["bounds"]
  assert source["fittings"] == rebuilt["fittings"]
  assert collections.Counter(p[1] for p in source["fittings"]) == {
    "bench": 20,
    "tree": 15,
    "swing": 2,
    "slide": 1,
  }
  for style in ["drawn", "native"]:
    actual = gzip.decompress(base64.b64decode(source[style]))
    expected = gzip.decompress(base64.b64decode(rebuilt[style]))
    assert json.loads(actual) == json.loads(expected)
