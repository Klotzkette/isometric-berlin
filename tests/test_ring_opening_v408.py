"""Verify the station preview against the geometry owner it yields to."""

import json
from collections import defaultdict

import pytest
from shapely import Polygon

from scripts import build_ring_opening_v408 as builder


def test_replay_and_match_all_steps_in_both_variants():
  data = json.loads(builder.TARGET.read_text())
  replay = json.dumps(builder.compile_opening(), separators=(",", ":")) + "\n"
  assert builder.TARGET.read_text() == replay
  rows = json.loads((builder.DATA / "railSseNavigationV307.json").read_text())[
    "records"
  ]
  for mode in ("native", "drawn"):
    treads = [
      r
      for r in rows
      if r["native"] == (mode == "native") and r["role"] == "stair-tread"
    ]
    assert len(treads) == (916 if mode == "native" else 930)
    for i, site in enumerate(data[mode]):
      groups = defaultdict(list)
      for r in treads:
        if (r["centre"][0] < 2000) == (i == 0):
          groups[r["key"].split("-tread")[0]].append(r)
      assert len(groups) == len(site["runs"])
      for run, flight in zip(site["runs"], groups.values(), strict=True):
        n = run[0]
        assert len(flight) == n
        for k, r in enumerate(flight):
          t = k / max(1, n - 1)
          assert [
            a + (b - a) * t for a, b in zip(run[1:4], run[4:7], strict=True)
          ] == pytest.approx(r["centre"], abs=1e-8)
          assert run[7:10] == r["size"]
          assert run[10] == r["yaw"]


def test_preserve_surveyed_roofs_concourse_and_platform_footprints():
  data = json.loads(builder.TARGET.read_text())
  rows = json.loads((builder.DATA / "railSseNavigationV307.json").read_text())[
    "records"
  ]

  def area(points):
    return Polygon([(p[0], p[2]) for p in points]).area

  drawn = defaultdict(float)
  for site in data["drawn"]:
    for k in range(0, len(site["indices"]), 3):
      triangle = [site["points"][j] for j in site["indices"][k : k + 3]]
      color = triangle[0][3]
      assert all(p[3] == color for p in triangle)
      drawn[color] += area(triangle)
  native = defaultdict(float)
  for site in data["native"]:
    for x, y, z, w, h, d, color in site["boxes"]:
      assert min(w, h, d) > 0
      native[color] += w * d
  expected = defaultdict(float)
  compiled = defaultdict(float)
  for r in rows:
    role = r["role"]
    if r["native"] and role == "actual-compiled-solid":
      name = r["key"].rsplit("-", 1)[0]
      color = {
        "estimated-source-bound-open-roof-pier": builder.PIER,
        "mapped-street-bridge-deck": builder.DECK,
        "complete-mapped-open-platform-canopy": builder.CANOPY,
        "independent-native-open-station-roof": builder.ROOF,
        "Gesundbrunnen-native-platform": builder.PLATFORM,
        "Landsberger Allee-native-platform": builder.PLATFORM,
      }.get(name)
      if color:
        compiled[color] += Polygon(r["ring"]).area
    if role == "source-bound-reference-deck":
      expected[builder.DECK] += Polygon(
        r["geometry"]["coordinates"][0], r["geometry"]["coordinates"][1:]
      ).area
    if role == "graded-platform":
      expected[builder.PLATFORM] += Polygon(r["ring"], r["holes"]).area
    if role == "open-thin-canopy":
      if "roofTriangles" in r:
        expected[builder.ROOF] += sum(area(t) for t in r["roofTriangles"])
      else:
        expected[builder.CANOPY] += Polygon(r["ring"], r["holes"]).area
  assert drawn == pytest.approx(expected, abs=0.03)
  assert native == pytest.approx(compiled, abs=0.03)
