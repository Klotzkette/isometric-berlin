"""Check shipped data against retained survey IDs, walls and measured park pitches."""

import base64
import collections
import gzip
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
PROOF = json.loads((ROOT / "docs/kreuz-v410.json").read_bytes())
BANK = APP / "src/data"
MESH = APP / "public/mesh/surrounding-berlin-v159"


def packets(family):
  for zone in ("forster", "west", "platz", "ost"):
    key = f"{family}-{zone}"
    blob = json.loads((BANK / f"kreuzV410-{key}.json").read_bytes())["blob"]
    data = json.loads(gzip.decompress(base64.b64decode(blob, validate=True)))
    assert {k: len(v) for k, v in data.items()} == PROOF[key]
    yield data


class TestKreuz(unittest.TestCase):
  def test_survey_trees(self):
    points = {tuple(p[:2]): p[2:] for p in PROOF["trees"].values()}
    for family in ("drawn", "minecraft"):
      for packet in packets(family):
        for x, z, h, d, t, _ in packet["trees"]:
          height, crown = points[x, z]
          assert h == round(height or 9, 2)
          if crown:
            assert round(crown, 2) == d
          assert 0.08 <= t <= 1.05

  def test_park(self):
    assert {55503803, 55503807}.issubset(PROOF["osmIds"])
    for family in ("drawn", "minecraft"):
      parts = list(packets(family))
      pitches = [row for p in parts for row in p["pitches"]]
      assert collections.Counter(p[-1] for p in pitches) == {
        1: 2,
        2: 3,
        3: 1,
        4: 1,
        5: 1,
      }
      assert [4622.859, 2733.789, 94.5, 61.64, 0.531207, 2] in pitches
      pond = [p for p in parts[-1]["floors"] if p[0] == -37]
      assert len(pond) > 100
      for row in pond:
        assert all(4700e3 < x < 4950e3 for x in row[2::2])
        assert all(2600e3 < z < 2920e3 for z in row[3::2])

  def test_retained_fronts(self):
    faces = json.loads(
      gzip.decompress((MESH / "district-facades-v188-evidence.json.gz").read_bytes())
    )["faces"]
    authority = {f["owner"]: f for f in faces if f["owner"] in set(PROOF["frontages"])}
    assert len(authority) == 87
    panes = []
    for f in authority.values():
      panes.append(
        [
          *[round(v, 3) for v in f["a"]],
          *f["b"],
          *f["normal"],
          f["low"],
          f["high"],
          sum(map(ord, f["owner"])),
          f.get("omittedWindowColumns", []),
        ]
      )
    assert sorted(row for p in packets("drawn") for row in p["fronts"]) == sorted(panes)
    for p in packets("minecraft"):
      assert all(x == u or z == v for x, z, u, v, *_ in p["fronts"])
