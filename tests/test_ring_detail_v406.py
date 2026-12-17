"""Replay the Ringbahn receipt against retained v190 station and v307 terrain data."""

import json
from collections import Counter

import pytest
from shapely import Point, Polygon

from scripts import build_ring_detail_v406 as builder


def test_all_directed_platforms_and_every_target_coordinate():
  receipt = json.loads(builder.EVIDENCE.read_text())
  data = json.loads(builder.TARGET.read_text())
  rail = builder.read("railStationsV190")
  assert len(receipt["anchors"]) == 27
  assert (
    receipt["sha256"]
    == "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
  )
  assert builder.compile_ring(rail, receipt) == data
  stations = data["stations"]
  assert [s["name"] for s in stations] == [s["name"] for s in rail["stations"][:27]]
  assert [s["name"] for s in stations if len(set(s["platforms"])) > 1] == [
    "Gesundbrunnen",
    "Treptower Park",
  ]
  assert [s["platforms"][0] for s in stations] == receipt["routes"]["14981"][:-1]
  assert [s["platforms"][1] for s in stations] == list(
    reversed(receipt["routes"]["14983"][1:])
  )
  by_id = {p["id"]: p for p in rail["platforms"]}
  assert by_id["relation/3673123"]["sourceTags"]["layer"] == "2"
  assert by_id["relation/6863392"]["sourceTags"]["layer"] == "1"
  ids = set()
  for s in stations:
    assert s["furniture"]
    for key, kind, index, x, z, y, ny in s["furniture"]:
      assert key not in ids
      ids.add(key)
      p = by_id["relation/" + str(s["platforms"][index])]
      assert p["station"] == s["name"]
      assert builder.polygon(p).contains(Point(x, z))
      if s["name"] in ("Wedding", "Schöneberg"):
        assert y == ny == 10.46
      if s["name"] not in builder.GRADED:
        assert y == ny
    for roof, *coords, top in s["edges"]:
      p = next(
        r for r in rail["roofs"] if r["id"] == roof and r["station"] == s["name"]
      )
      assert coords[:2] in p["rings"][0] and coords[2:] in p["rings"][0]
      assert top == pytest.approx(p["y"] + (6.5 if s["name"] == "Wedding" else 0))
  assert len(ids) == sum(len(s["furniture"]) for s in stations) == 289
  assert sum(len(s["edges"]) for s in stations) == 96


def test_portal_profiles_and_fittings_stay_on_their_owner():
  records = builder.read("railSseNavigationV307")["records"]
  data = json.loads(builder.TARGET.read_text())
  assert len(data["portals"]) == 5
  for portal in data["portals"]:
    roof = next(r for r in records if r["key"] == portal["id"] and not r["native"])
    assert portal["top"] == roof["high"]
    assert all(corner in roof["ring"] for corner in portal["corners"])
    assert Polygon(portal["corners"]).area > 135
  for station in data["stations"]:
    if station["name"] not in builder.GRADED:
      continue
    tiles = [
      (Polygon(r["ring"]), r["high"])
      for r in records
      if r["native"] and r["key"].startswith(station["name"] + "-native-platform-")
    ]
    for _, _, _, x, z, _, base in station["furniture"]:
      assert any(
        abs(base - y) < 0.00051 and cell.covers(Point(x, z)) for cell, y in tiles
      )


def test_stair_tops_match_the_actual_independent_mesh_owners():
  records = builder.read("railSseNavigationV307")["records"]
  data = json.loads(builder.TARGET.read_text())
  flights = {k: (a, b, w) for s in data["stations"] for k, a, b, w in s["flights"]}
  assert len(flights) == 32
  for native in (False, True):
    actual = [
      r for r in records if r["native"] == native and r["role"] == "stair-tread"
    ]
    assert {k for k, f in flights.items() if f[int(native)]} == {
      r["key"].split("-tread")[0] for r in actual
    }
    for key, f in flights.items():
      rows = [r for r in actual if r["key"].startswith(key + "-tread-")]
      ends = f[int(native)]
      if not rows:
        assert not ends
        continue
      for r, stride in ((rows[0], 0), (rows[-1], 3)):
        x, y, z = r["centre"]
        assert ends[stride : stride + 3] == pytest.approx(
          [x, y + r["size"][1] / 2, z], abs=0.00051
        )
  assert Counter(s["name"] for s in data["stations"] if s["flights"]) == Counter(
    ["Gesundbrunnen", "Landsberger Allee"]
  )
