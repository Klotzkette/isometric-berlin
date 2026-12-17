"""Step 10. Check A10 face bounds, exact coverage subtraction and storage."""

import gzip
import hashlib
import json
import struct
from pathlib import Path

import numpy as np
import shapely as s
from shapely.geometry import shape

from scripts import build_orbital_v409 as orbital
from scripts.build_regional_scope_v409 import A10, source, uncovered

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app/src"
RECEIPT = json.loads((ROOT / "docs/orbitalSourcesV409.json").read_text())


def test_amended_orbital_scope_and_road_masks() -> None:
  raw = source(A10)
  towns = s.union_all(
    [
      shape(feature["geometry"])
      for feature in json.loads(source(orbital.GEO / "potsdamBaseBoundsV409.json"))[
        "features"
      ]
    ]
  )
  scope = uncovered().difference(towns)
  assert round(scope.area, 3) == RECEIPT["areaM2"]
  assert RECEIPT["a10V347"] == hashlib.sha256(raw).hexdigest()
  roads = [r for r in json.loads(gzip.decompress(raw))["records"] if r["main"]]
  shapes = np.array([shape(r["geometry"]) for r in roads])
  lines = s.difference(shapes, towns)
  # The original V347 assembly keeps every course. Only the Potsdam
  # municipality has its own new full-width surface at the edge.
  assert len(shapes) == 1001
  assert (s.length(lines) > 0).sum() == RECEIPT["owners"]["a10"] == 979
  for road in roads:
    k, width = orbital.road(road["tags"])
    assert k == 26
    assert width == int(road["tags"]["lanes"]) * 350 + 250


def test_orbital_map_banks_and_offsets() -> None:
  rows = json.loads((APP / "data/orbitalTilesV409.json").read_text())
  assert len(rows) == RECEIPT["packets"]
  banks = []
  for name, digest in RECEIPT["banks"].items():
    raw = (APP / "data/orbitalV409" / name).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == digest
    assert len(raw) < 2 * 1024 * 1024
    banks.append(raw)
  assert sum(map(len, banks)) == RECEIPT["wireBytes"]
  offsets = [0] * len(banks)
  vertices = trees = 0
  bounds = []
  for x, z, size, npacked, nraw, bank, offset in rows:
    assert size in {128, 256, 512, 1024, 2048}
    assert offset == offsets[bank]
    payload = gzip.decompress(banks[bank][offset : offset + npacked])
    assert len(payload) == nraw <= 1024 * 1024
    magic, records, canopy, nv, nf = struct.unpack_from("<4sHHHI", payload)
    assert magic == b"A409" and records and 0 < nv <= 65535 and nf <= 150_000
    offsets[bank] += npacked
    vertices += nv
    trees += canopy
    bounds.append(s.box(x, z, x + size, z + size))
  assert offsets == list(map(len, banks))
  assert trees == RECEIPT["trees"] and vertices == RECEIPT["vertices"]
  assert sum(s.area(bounds)) == s.union_all(bounds).area


def test_orbital_width_selection_and_omissions() -> None:
  assert orbital.road({"highway": "motorway", "lanes": "3"}) == (26, 1300)
  assert orbital.road({"highway": "residential", "width": "5,7 m"}) == (21, 570)
  assert orbital.road({"highway": "footway", "tunnel": "yes"}) is None
  assert orbital.road({"highway": "path", "area": "yes"}) is None
  assert orbital.road({"highway": "construction"}) is None
  assert orbital.road({"waterway": "stream"}) == (16, 220)
