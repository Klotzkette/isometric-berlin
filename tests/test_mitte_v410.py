"""Check the retained Mitte owners and the small on-demand placement packets."""

import base64
import gzip
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
MESH = APP / "public/mesh"


def test_mitte_bodies_v410():
  bodies = json.loads((MESH / "regierungsviertel/lod2-prisms.json").read_bytes())
  assert {"23991547", "98765758"} <= {b["id"] for b in bodies["buildings"]}
  for tile, ids in {
    "3_-3": {"DEBE01YYK0000BOt"},
    "4_-2": {"DEBE01YYK00001Eq"},
    "4_-3": {
      "DEBE00YY1JO0001g",
      "DEBE01YYK00005YZ",
      "DEBE01YYK00007np",
      "DEBE01YYK00001UT",
      "DEBE01YYK0000En7",
      "DEBE01YYK00000vQ",
    },
  }.items():
    for style in ["drawn", "minecraft"]:
      path = MESH / f"surrounding-berlin-v159/{tile}.{style}.json.gz"
      district = json.loads(gzip.decompress(path.read_bytes()))
      assert ids <= {b["sourceId"] for b in district["nav"]["buildings"]}


def test_mitte_placement_v410():
  path = APP / "src/data/mitteV410.json"
  assert path.stat().st_size < 17000
  packets = json.loads(path.read_bytes())
  assert len(packets) == 5
  rows = []
  for encoded in packets.values():
    rows.extend(json.loads(gzip.decompress(base64.b64decode(encoded))))
  assert all(len(row) == 8 and min(row[5:7]) > 0 for row in rows)
  assert len(rows) == len({tuple(row) for row in rows})
  assert {r[0] for r in rows} == set(range(1, 16))
  layout = json.loads((ROOT / "docs/mitte-gips-v410.json").read_bytes())
  gates = [p[0] for _, kind, p, _ in layout if kind == "gate"]
  assert gates
  for role, x, _, z, normal, width, _, shift in rows:
    if role in (13, 14):
      # Actual shortest distance from a gate node to a wall/fence segment.
      assert shift == 0
      tx, tz = math.cos(normal / 1e6), -math.sin(normal / 1e6)
      for gx, gz in gates:
        dx, dz = x / 1000 - gx, z / 1000 - gz
        u = max(-width / 2000, min(width / 2000, dx * tx + dz * tz))
        assert math.hypot(dx - u * tx, dz - u * tz) > 1.24
    if role == 1:
      assert shift > 0 and width == 1120 and width < 1300  # one copper seam interval


def test_complete_upper_school_at_first_frame_v410():
  import struct

  data = APP / "src/data"
  support = json.loads((data / "mitteCopperV410.json").read_bytes())
  source = json.loads((data / "schoolsCourtsV274.json").read_bytes())
  raw = gzip.decompress(base64.b64decode(support["drawn"]))
  boundary = support["vertices"] * 12
  positions = list(struct.iter_unpack("<fff", raw[:boundary]))
  restored = b"".join(struct.pack("<fff", *positions[i]) for i in raw[boundary:])
  assert restored == base64.b64decode(source["bmsUpperPositions"])
  cells = gzip.decompress(base64.b64decode(support["native"]))
  expected = [
    tuple(r[:3])
    for r in source["sites"][0]["nativeRows"]
    if r[3:6] == [2000] * 3 and source["palette"][r[6]] == support["color"]
  ]
  assert len(expected) == 1052
  assert [
    tuple(1000 * (x - 128) for x in v) for v in struct.iter_unpack("BBB", cells)
  ] == expected
