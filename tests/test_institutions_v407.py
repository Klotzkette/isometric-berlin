"""Verify the shipped packet topology and ownership after quantization."""

import base64
import gzip
import json
from pathlib import Path

import pytest
from shapely import Polygon, STRtree

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app/src/data"
REPORT = json.loads(
  (ROOT / "geo_data/regierungsviertel/institutions-geometry-v406.json").read_bytes()
)


@pytest.mark.parametrize("native", [False, True])
def test_one_body_per_owner_and_no_folded_navigation(native):
  occupied = []
  ids = set()
  housing = b"".join(
    base64.b64decode(value)
    for value in json.loads(
      (APP / "marzahnHousingV405Drawn.json").read_bytes()
    ).values()
  )
  count = 0
  for bank in sorted(APP.glob("institutionsV406??.json")):
    for packed in json.loads(bank.read_bytes()).values():
      raw = gzip.decompress(base64.b64decode(packed, validate=True))
      assert 0 < len(raw) <= 1024 * 1024
      x, z, bodies, _ = json.loads(raw)
      count += 1
      for body in bodies:
        source_id = body[0]
        assert source_id not in ids
        ids.add(source_id)
        if source_id.startswith("DEBE"):
          assert source_id.encode("ascii") not in housing
        for loops in body[6 if native else 5]:
          # Integer millimetres preserve the exact stored topology under translation.
          rings = [
            [(1000 * x + round(10 * u), 1000 * z + round(10 * v)) for u, v in ring]
            for ring in loops
          ]
          shape = Polygon(rings[0], rings[1:])
          assert shape.is_valid and shape.area > 0, source_id
          occupied.append(shape)
  assert len(ids) == REPORT["newBodies"]
  assert count == REPORT["hosts"]
  tree = STRtree(occupied)
  for index, shape in enumerate(occupied):
    for other in tree.query(shape):
      if other > index:
        assert shape.intersection(occupied[other]).area <= 100_000  # 0.1 square metres


def test_separate_packet_families_never_hide_the_original_owners():
  views = json.loads((APP / "institutionViewsV406.json").read_bytes())
  by_name = {v[0]: v for v in views}
  assert by_name["Victor-Klemperer-Kolleg"][-1] == "marzahn405-19_-3"
  assert by_name["Das Buddhistische Haus"][-1] == "buddhist347--9_-26"
  assert by_name["Das Buddhistische Haus"][3] > 14
  assert by_name["Humboldt-Gymnasium Berlin-Tegel"][-1] == "civic406--7_-11"
  assert sum(q["matchedSites"] for q in REPORT["sites"].values()) == 2393
