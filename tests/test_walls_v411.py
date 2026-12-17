"""Audit wall fragments from the retained Geofabrik subset, offline."""

import copy
import math

import pytest

from scripts import build_walls_v411 as walls


def test_rebuild_wall_packets() -> None:
  receipt = walls.read(walls.RECEIPT)
  index, packets = walls.build(receipt)
  assert len(packets) == len(index) == 7
  for key, output in [("Index", index), ("Packets", packets)]:
    path = walls.DATA / f"walls{key}V411.json"
    assert walls.compact(output) == path.read_bytes()
    assert path.stat().st_size < 1600
  selected = {item["id"] for packet in packets.values() for item in packet}
  left_alone = {i for ids in receipt["leftUnchanged"].values() for i in ids}
  assert not selected.intersection(left_alone)
  assert len(selected) == 13
  assert selected | left_alone == set(map(int, receipt["ways"]))


def test_preserved_courses_and_heights() -> None:
  evidence = walls.read(walls.RECEIPT)
  _, packets = walls.build(evidence)
  length = {}
  for key, packet in packets.items():
    distance = 0
    for row in packet:
      source = evidence["ways"][str(row["id"])]
      assert source["tags"]["barrier"] == "wall"
      if key == "walls411-gropius":
        topography = walls.read(walls.SRC / "topographyTerrorSource.json")
        assert row["line"] == topography["officialWall"]["line"]
        assert row["line"] != source["points"]
      else:
        assert row["line"] == source["points"]
      if "height" in source["tags"]:
        assert row["height"] == float(source["tags"]["height"])
      distance += sum(math.dist(a, b) for a, b in zip(row["line"], row["line"][1:]))
    length[key] = distance
  assert round(length.pop("walls411-gropius"), 2) == 195.80
  assert round(length.pop("walls411-stadt"), 2) == 34.67
  assert round(sum(length.values()), 2) == 558.11
  a, b = packets["walls411-stadt"]
  assert math.dist(a["line"][-1], b["line"][-1]) > 85


@pytest.mark.parametrize(
  "tag", [{"end_date": "1989"}, {"location": "indoor"}, {"barrier": "fence"}]
)
def test_never_restore_an_absent_wall(tag: dict) -> None:
  evidence = copy.deepcopy(walls.read(walls.RECEIPT))
  evidence["ways"]["518407196"]["tags"].update(tag)
  with pytest.raises(ValueError, match="Unverified"):
    walls.build(evidence)
