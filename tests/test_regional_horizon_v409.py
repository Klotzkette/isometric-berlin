"""Step 10. Guard the aerial map, its boundaries and its packet costs."""

import gzip
import hashlib
import json
import struct

import numpy as np
import shapely as sh
from shapely.geometry import shape

from scripts.build_regional_horizon_v409 import DATA, DEST, TILE, pack
from scripts.build_regional_scope_v409 import ROOT, perimeter, previous, source


def test_aerial_map_respects_owner_approved_territory():
  receipt = json.loads((ROOT / "docs/horizon-v409.json").read_bytes())
  ring = perimeter()
  municipal = sh.union_all(
    [
      shape(f["geometry"])
      for f in json.loads(
        source(ROOT / "geo_data/regierungsviertel/potsdamBaseBoundsV409.json")
      )["features"]
    ]
  )
  scope = ring.union(municipal)
  assert abs(receipt["a10SqM"] - ring.area) < 0.1
  assert abs(receipt["outsideRingSqM"] - municipal.difference(ring).area) < 0.1
  assert abs(receipt["newGroundSqM"] - scope.difference(previous()).area) < 0.1
  boundary = json.loads((DATA / "regionalBoundaryV409.json").read_bytes())
  assert np.allclose(scope.bounds, boundary["bounds"], atol=0.01)
  assert sh.hausdorff_distance(scope.exterior, sh.LineString(boundary["ring"])) < 0.01


def test_aerial_banks_and_all_vertex_addresses():
  digest = json.loads((ROOT / "docs/horizon-v409.json").read_bytes())["sha256"]
  tiles = json.loads((DATA / "horizonHostsV409.json").read_bytes())
  assert len(digest) == len(tiles) == len(list(DEST.glob("*.bin")))
  assert sum(row[2] for row in tiles) < 4 * 1024**2
  for x, z, size, expanded, west, north, east, south in tiles:
    file = DEST / f"h-{x}_{z}.bin"
    blob = file.read_bytes()
    assert hashlib.sha256(blob).hexdigest() == digest[file.name]
    assert len(blob) == size
    data = gzip.decompress(blob)
    assert len(data) == expanded < 1024**2
    count, indices = struct.unpack_from("<II", data)
    assert 8 + count * 5 + indices * 2 == expanded
    assert indices % 3 == 0
    vertices = np.frombuffer(data, dtype="<u2", offset=8, count=count * 2).reshape(
      -1, 2
    )
    assert vertices.max() <= TILE * 10
    assert west >= x and east <= x + TILE and north >= z and south <= z + TILE
    assert (
      np.frombuffer(data, dtype="<u2", offset=8 + count * 4, count=indices).max()
      < count
    )
    assert max(data[-count:]) < 15


def test_terrain_pack_keeps_holes_and_draw_order():
  ground = sh.box(100, 120, 300, 240).difference(sh.box(110, 150, 280, 210))
  water = sh.box(120, 130, 180, 138)
  frame, _ = pack(0, 0, {14: [water], 0: [ground]})
  raw = gzip.decompress(frame)
  n, k = struct.unpack_from("<II", raw)
  vertices = np.frombuffer(raw, "<u2", n * 2, 8).reshape(-1, 2) / 10
  indices = np.frombuffer(raw, "<u2", k, 8 + n * 4).reshape(-1, 3)
  labels = np.frombuffer(raw, "u1", n, len(raw) - n)
  triangles = sh.polygons(vertices[indices])
  assert sh.union_all(triangles[labels[indices[:, 0]] == 0]).equals(ground)
  assert sh.union_all(triangles[labels[indices[:, 0]] == 14]).equals(water)
  assert np.all(np.diff(labels[indices[:, 0]].astype(int)) >= 0)
