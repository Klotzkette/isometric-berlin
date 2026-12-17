"""Cross-check Potsdam source ownership, openings and projected site plans."""

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/app/src/data"
PLANS = json.loads((DATA / "palacesPlansV409.json").read_bytes())


def test_individual_owners_are_exclusive() -> None:
  base = json.loads(
    (ROOT / "geo_data/regierungsviertel/potsdamBaseSourcesV409.json").read_bytes()
  )
  owners = {
    obj["plans"][0]["id"]
    for key, obj in PLANS.items()
    if key not in {"palace409-terraces", "palace409-urania"}
  }
  for key in ["sacrow", "urania"]:
    owners.add(PLANS["palace409-" + key]["plans"][1]["id"])
  assert len(owners) == 19
  assert sorted(owners) == base["excluded"]


def test_camera_anchors_match_finite_hosts() -> None:
  hosts = json.loads((DATA / "palacesHostsV409.json").read_bytes())
  views = json.loads((DATA / "palacesViewsV409.json").read_bytes())
  bounds = {h["id"]: h["bounds"] for h in hosts}
  assert set(bounds) == set(PLANS) - {"palace409-sacrow"}
  assert len(views) == len(PLANS) == 19
  for title, (owner, position, target, fov) in views.items():
    plan = PLANS[owner]
    assert plan["label"] == title
    assert 20 < math.dist(position, target) < 500
    assert fov == 52
    if owner in bounds:
      west, north, east, south = bounds[owner]
      assert west < target[0] < east and north < target[2] < south
    assert -24600 < plan["origin"][0] < -18900
    assert 9950 < plan["origin"][1] < 15100
    for part in plan["plans"]:
      for ring in part["rings"]:
        assert len(set(map(tuple, ring))) == len(ring) >= 3
        area = (
          abs(sum(x * v - u * z for (x, z), (u, v) in zip(ring, ring[1:] + ring[:1])))
          / 2
        )
        assert area > 1


def test_mapped_vineyard_gaps_and_market_hole() -> None:
  terraces = PLANS["palace409-terraces"]
  niches = sorted(terraces["niches"], key=lambda row: row[1])
  assert len(niches) == 168
  assert len(terraces["plans"][2:]) == 12
  for i in range(0, len(niches), 28):
    row = niches[i : i + 28]
    assert sum(1 for x, _, _, _ in row if x < 0) == 14
    assert max(n[1] for n in row) - min(n[1] for n in row) < 18
  church, obelisk, market = PLANS["palace409-nikolai"]["plans"]
  assert [part["id"] for part in (church, obelisk, market)] == [
    28491617,
    203336395,
    -19516976,
  ]
  assert sorted(market["rings"][1]) == sorted(obelisk["rings"][0])
