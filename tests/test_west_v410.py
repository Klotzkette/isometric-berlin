"""Audit the V410 western details without external GIS downloads."""

import base64
import collections
import gzip
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
DATA = APP / "src/data"
STREAM = APP / "public/mesh/surrounding-berlin-v159"
OBJECTS = [
  "meter",
  "bollard",
  "waste_basket",
  "charging_station",
  "recycling",
  "post_box",
  "canopy",
  "ssc",
]
PACKETS = {
  k: json.loads(gzip.decompress(base64.b64decode(v)))
  for k, v in json.loads((DATA / "westPacketsV410.json").read_bytes()).items()
}


def test_mapped_sites_and_both_building_surfaces():
  hosts = json.loads((DATA / "westIndexV410.json").read_bytes())
  audit = json.loads((ROOT / "docs/west-v410.json").read_bytes())
  assert hosts.keys() == PACKETS.keys() and len(hosts) == 51
  assert (DATA / "westPacketsV410.json").stat().st_size < 40000
  origins = set()
  counts = collections.Counter()
  families = collections.Counter()
  trades = collections.Counter()
  for k, area, kind, owner in audit["entries"]:
    assert area in audit["districts"]
    if kind != "ssc":
      anchor = owner.split("/")[1]
      assert anchor not in origins
      origins.add(anchor)
    counts[k, kind] += 1
  assert len(origins) == 1231
  for k, rows in PACKETS.items():
    west, north, east, south = hosts[k]
    for r in rows:
      kind = r[0]
      x, z = r[1:3] if kind < 6 else r[2:4]
      assert west < x / 100 < east and north < z / 100 < south
      if kind < 8:
        counts[k, OBJECTS[kind]] -= 1
      if kind == 6:
        trades[r[14]] += 1
        assert math.hypot(x - r[8], z - r[9]) <= 301
        assert abs(math.sin(r[10] / 50000)) < 0.001
        assert 0 < r[11] <= r[5] <= 440
      if kind >= 7:
        assert r[1] in (0, 1)
        if r[1]:
          assert abs(math.sin(r[4] / 50000)) < 0.001
        families[kind, r[1]] += 1
  assert not any(counts.values())
  assert [trades[i] for i in range(9)] == [56, 96, 59, 15, 55, 5, 7, 5, 3]
  for mode in [0, 1]:
    assert families[8, mode] == audit["steGlazing"][mode] == 224
    assert families[9, mode] == audit["tierSills"][mode]
    assert families[10, mode] == (26 if mode else 4)


def test_schloss_strassen_center_walls_still_exist():
  manifest = json.loads((STREAM / "manifest.json").read_bytes())
  owner = next(m for m in manifest["chunks"] if m["id"] == "ring182--7_11")
  for mode, key in enumerate(("drawn", "minecraft")):
    body = json.loads(gzip.decompress((STREAM / owner[key]["url"]).read_bytes()))
    x, _, z = body["origin"]
    faces = []
    for b in body["nav"]["buildings"]:
      if b["sourceId"] != "DEBE07YY90000121":
        continue
      ring = b["ring"]
      for (a, c), (d, e) in zip(ring, ring[1:] + ring[:1]):
        faces.append(
          (
            100 * x + 50 * (a + d),
            100 * z + 50 * (c + e),
            100 * math.hypot(a - d, c - e),
            100 * b["height"],
          )
        )
    found = 0
    for code, n, u, v, _, w, y, t in [r for r in PACKETS["west410--7_11"] if r[0] == 7]:
      if n != mode:
        continue
      assert any(
        abs(X - u) < 0.51
        and abs(Z - v) < 0.51
        and abs(W - w) < 0.51
        and abs(H - t + y) < 0.51
        for X, Z, W, H in faces
      )
      found += 1
    assert found == (83 if mode else 21)
