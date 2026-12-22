"""Checks on the Berlin residential packet compiler and its pinned coverage."""

from __future__ import annotations

import base64
import collections
import io
import json
import struct
import zipfile

import shapely as sh

from scripts.build_estates_v416 import (
  DATA,
  ROOT,
  TILES,
  candidates,
  cardinal,
  encode,
  housing,
  restore_caps,
  separate,
)


def test_residential_lo_d2_height_type_and_part_identity() -> None:
  ring = [[0, 0], [15000, 0], [15000, 10000], [0, 10000], [0, 0]]
  annex = [[15000, 0], [20000, 0], [20000, 5000], [15000, 5000], [15000, 0]]
  assert housing([[13.9, True, [ring]]]) == []
  assert housing([[32.1, False, [ring]], [4.2, True, [annex]]]) == []
  assert housing([[23, True, [annex]]]) == []
  parts = housing([[4.2, True, [annex]], [32.1, True, [ring]]])
  assert [(h, p.area) for h, p in parts] == [(3210, 150), (420, 25)]
  # A non-residential twin at identical coordinates must not be added.
  body = b"""<bldg:Building gml:id="DEBE12YYJ000039I">
    <gen:stringAttribute name="Gemeindeschluessel"><gen:value>11000012</gen:value></gen:stringAttribute>
    <bldg:function>31001_1010</bldg:function>
    <bldg:roofType>1000</bldg:roofType><bldg:measuredHeight uom="m">32.1</bldg:measuredHeight>
    <bldg:GroundSurface gml:id="Q"><gml:Polygon gml:id="P">
    <gml:posList>389500 5820000 3 389515 5820000 3 389515 5819990 3 389500 5819990 3 389500 5820000 3</gml:posList>
    </gml:Polygon></bldg:GroundSurface></bldg:Building>"""
  buf = io.BytesIO()
  with zipfile.ZipFile(buf, "w") as archive:
    archive.writestr("gml.xml", body + body.replace(b"31001_1010", b"31001_2500"))
  assert candidates(buf.getvalue()) == [["DEBE12YYJ000039I", [[32.1, True, [ring]]]]]


def test_native_court_and_negative_tiles() -> None:
  court = sh.box(-640, -640, -600, -600).difference(sh.box(-630, -630, -610, -610))
  native = cardinal(court)
  assert len(native) == 1 and native[0].equals(court)
  raw = encode("DEBE12YYJ000039I", 3210, native[0], -2, -2)
  assert struct.unpack_from("<16sHB", raw) == (b"DEBE12YYJ000039I", 3210, 2)


def test_pinned_estates() -> None:
  sources = json.loads((ROOT / "docs/estates-sources-v416.json").read_text())
  assert len(sources) == 88 and sources.keys() <= TILES.keys()
  assert all(len(value) == 64 for value in sources.values())
  index = json.loads((DATA / "estatesV416Index.json").read_text())
  tiles = collections.defaultdict(set)
  owners = collections.defaultdict(set)
  heights = collections.defaultdict(collections.Counter)
  for path in (DATA / "estatesV416").glob("*.json"):
    mode, sector = path.stem.split("-", 1)
    for key, text in json.loads(path.read_text()).items():
      assert key not in tiles[mode]
      tiles[mode].add(key)
      tx, tz = map(int, key.removeprefix("estates416-").split("_"))
      assert sector == f"{tx // 5}_{tz // 5}"
      lo_x, lo_z, hi_x, hi_z = index[key]
      data = base64.b64decode(text, validate=True)
      offset = 0
      while offset < len(data):
        owner, height, count = struct.unpack_from("<16sHB", data, offset)
        assert owner.startswith(b"DEBE") and height > 0 and count >= 1
        owners[mode].add((key, owner))
        heights[mode][owner] = max(heights[mode][owner], height)
        offset += 19
        for _ in range(count):
          n, x, z = struct.unpack_from("<Hii", data, offset)
          assert n >= 3
          offset += 10
          for j in range(n):
            if j:
              dx, dz = struct.unpack_from("<hh", data, offset)
              x += dx
              z += dz
              offset += 4
            if mode == "native":
              assert x % 50 == z % 50 == 0
            assert lo_x * 100 <= 60000 * tx + x <= hi_x * 100
            assert lo_z * 100 <= 60000 * tz + z <= hi_z * 100
      assert offset == len(data)
  assert tiles["native"] == tiles["drawn"] == set(index)
  assert owners["native"] == owners["drawn"]
  assert heights["native"] == heights["drawn"]
  assert len({owner for _, owner in owners["drawn"]}) == len(owners["drawn"]) == 2190


def test_stacked_source_parts_keep_the_upper_sheet() -> None:
  upper = sh.box(1, 1, 7, 6)
  foundation = sh.box(0, 0, 10, 10)
  levels = separate([(2250, upper), (400, foundation)], foundation)
  assert len(levels) == 2
  assert [height for height, _ in levels] == [2250, 400]
  assert levels[0][1].equals(upper)
  assert levels[1][1].equals(foundation.difference(upper))


def test_small_cap_preserves_measured_height_and_neighbours() -> None:
  short = sh.box(0, 0, 4, 4)
  high = sh.box(3.55, 0, 4.55, 2)
  neighbor = sh.box(4, 0, 6, 2)
  drawn = [("A", 3000, high), ("A", 2400, short)]
  native = [("A", 2400, short)]
  other = [("B", 1000, neighbor)]
  restore_caps({(0, 0): [(drawn, native), (other, other)]})
  assert native[0][1] == 3000
  assert native[0][2].intersection(neighbor).area == 0
  assert sum(p.area for _, _, p in native) == short.area
  assert native[0][2].intersection(native[1][2]).area == 0
