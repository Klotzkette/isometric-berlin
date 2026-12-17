"""Audit the measured envelopes and retained Adlershof hosts without downloading raw data."""

import collections
import gzip
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
DATA = APP / "src/data"
OUT = DATA / "scienceV409"
OLD = APP / "public/mesh/surrounding-berlin-v159"
MANIFEST = json.loads((OLD / "manifest.json").read_bytes())
RECEIPT = json.loads((ROOT / "docs/science-v409.json").read_text())
INDEX = json.loads((DATA / "scienceIndexV409.json").read_text())


def test_science_immutable_sources_and_prior_admission():
  assert len(RECEIPT["archives"]) == 36
  assert (
    hashlib.sha256((OLD / "manifest.json").read_bytes()).hexdigest()
    == RECEIPT["previousManifestSha256"]
  )
  prior = json.load(gzip.open(OUT / "adlershof.json.gz"))
  assert sorted(prior) == INDEX["old"]
  exclude = {
    "DEBE09YYO0000JKS",
    "DEBE09YYO00007rF",
    "DEBE09YYO0000Gid",
    "DEBE09YYO00003li",
    "DEBE09YYO0000HEx",
  }
  blocked = set()
  fixtures = collections.defaultdict(set)
  for id, packet in prior.items():
    host = next(c for c in MANIFEST["chunks"] if c["id"] == id)
    buildings = json.load(gzip.open(OLD / host["drawn"]["url"]))["nav"]["buildings"]
    ids = {b["sourceId"] for b in buildings}
    assert ids.issuperset(packet["facades"])
    assert exclude.isdisjoint(packet["facades"])
    blocked.update(packet["facades"])
    for key, kind, owner, ring in packet["fixtures"]:
      fixtures[bool(kind)].add(key)
      assert len(ring) >= 9 and not len(ring) % 3
      if not kind:
        assert owner in ids
  assert len(blocked) == RECEIPT["existingOwners"] == 1331
  assert len(fixtures[False]) == 30 and len(fixtures[True]) == 6


def test_science_bank_inventory_envelopes_and_stations():
  tiles = {}
  assert {p.name for p in OUT.glob("*.json.gz")} == set(RECEIPT["files"])
  for name, (decoded, packed, sha) in RECEIPT["files"].items():
    raw = (OUT / name).read_bytes()
    assert len(raw) == packed < 160 * 1024
    assert hashlib.sha256(raw).hexdigest() == sha
    packet = gzip.decompress(raw)
    assert len(packet) == decoded <= 512 * 1024
    if name != "adlershof.json.gz":
      obj = json.loads(packet)
      assert tiles.keys().isdisjoint(obj)
      tiles.update(obj)
  assert sorted(tiles) == sorted(INDEX["new"])
  owners = set()
  trees = set()
  planes = 0
  stations = set()
  for id, (x, z, structures, rails, canopy) in tiles.items():
    west, north, east, south = INDEX["new"][id]
    assert id == f"science409-{x // 384}_{z // 384}"
    for key, role, faces in structures:
      if isinstance(key, str):
        assert key not in owners
        owners.add(key)
        planes += len(faces)
      if role == 6:
        assert key not in stations
        stations.add(key)
      for face in faces:
        for ring in face:
          assert len(ring) >= 9 and not len(ring) % 3
          assert all(
            west <= x + a / 100 <= east
            and north <= z + b / 100 <= south
            and 0 < c < 18000
            for a, b, c in zip(ring[::3], ring[1::3], ring[2::3], strict=True)
          )
    for key, cx, cz, h, r in canopy:
      assert key not in trees
      trees.add(key)
      assert (
        west <= x + cx / 100 <= east
        and north <= z + cz / 100 <= south
        and h > 0
        and r > 0
      )
    assert all(len(line) >= 4 and len(line) % 2 == 0 for _, line in rails)
  assert len(owners) == RECEIPT["count"]["lod2"] == 27113
  assert planes == RECEIPT["count"]["roofPlanes"] == 67711
  assert len(trees) == 5115
  assert stations == set(map(int, RECEIPT["stations"]))
  assert len(stations) == 8
