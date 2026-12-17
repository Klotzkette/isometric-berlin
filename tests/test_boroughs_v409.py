"""Verify the shipped recipes and geographic evidence without the OSM extract."""

import base64
import collections
import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/app/src/data"


def test_berlin_boroughs_v409() -> None:
  hosts = json.loads((DATA / "boroughsIndexV409.json").read_bytes())
  counts = collections.Counter()
  packet_ids = set()
  rows = []
  for bank in range(4):
    source = DATA / f"boroughsV409Bank{bank}.json"
    assert source.stat().st_size < 500_000
    for owner, encoded in json.loads(source.read_bytes()).items():
      assert owner not in packet_ids
      packet_ids.add(owner)
      west, north, east, south, target_bank = hosts[owner]
      assert target_bank == bank and owner.startswith("borough409-")
      recipe = json.loads(gzip.decompress(base64.b64decode(encoded)))
      assert recipe
      for row in recipe:
        kind, x, z, drawn, native = row[:5]
        assert west < x / 100 < east and north < z / 100 < south
        assert (drawn == 0) == (native == 0)
        assert 0 <= kind < 8
        if kind in (0, 5, 6):
          dx, dz, w, h, style = row[5:]
          assert 0 < dx**2 + dz**2 <= 602**2
          assert 7 <= w <= 170 and 44 <= h <= 370
        elif kind == 4:
          dx, dz, stands = row[5:]
          assert 0 < stands <= 50 and dx**2 + dz**2 <= 4002**2
        counts[kind] += 1
        rows.append((owner, kind, x, z))
  assert len(counts) == 8
  assert packet_ids == hosts.keys()
  survey = json.loads((ROOT / "docs/boroughs-v409.json").read_bytes())
  assert len(rows) == survey["rows"]
  assert set(survey["localities"]) >= {
    "Mitte",
    "Wedding",
    "Moabit",
    "Tiergarten",
    "Gesundbrunnen",
    "Hansaviertel",
    "Schöneberg",
    "Steglitz",
    "Pankow",
    "Prenzlauer Berg",
    "Friedrichshain",
    "Kreuzberg",
  }
  assert survey["surveyed_columns"] >= 100
  assert survey["kinds"]["Column"] == counts[1]
  assert survey["kinds"]["Pump"] == counts[2]
  assert survey["kinds"]["Bike"] == counts[4]
  anchor = set(rows)
  identities = set()
  for kind, osm_id, x, z, owner, city, districts in survey["records"]:
    k = survey["columns"].index(kind)
    assert (owner, k, round(x * 100), round(z * 100)) in anchor
    assert all(district in survey["localities"] for district in districts)
    assert not city or kind == "Column" and city.startswith("ag_werbesaeule.")
    key = ("way" if k in (0, 4, 5, 6) else "node", osm_id)
    assert key not in identities
    identities.add(key)
  assert len(identities) == survey["entries"]
