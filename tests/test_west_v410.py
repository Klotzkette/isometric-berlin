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


def test_school_arrival_preserves_every_wall_and_occupied_cell():
  source = DATA / "westSchoolV410.json"
  assert source.stat().st_size < 45_000
  arrivals = {
    k: json.loads(gzip.decompress(base64.b64decode(v)))
    for k, v in json.loads(source.read_bytes()).items()
  }
  drawn, accents, rods = arrivals["drawn"]
  cells, panels = arrivals["native"]
  assert [len(v) for v in (drawn, accents, rods, cells, panels)] == [
    546,
    727,
    328,
    2614,
    1011,
  ]
  assert all(r[6] > 0 and r[:3] != r[3:6] for r in rods)
  for layer in (accents, panels):
    assert all(min(r[3:6]) > 0 for r in layer)
  paint, block = {}, {}
  for suffix in ("SchoolV250", "CourtyardV251", "WindowsV273"):
    layer = json.loads((DATA / f"steglitz{suffix}.json").read_bytes())
    paint.update(layer["surfaceColors"])
    block.update(layer["nativeColors"])
  sheets = json.loads((DATA / "steglitzV182Source.json").read_bytes())["surfaces"]
  assert drawn == [
    [
      paint.get(i, surface["color"]),
      *[round(1000 * v) for x, y, z in tri for v in (x + 3200, y, z - 6800)],
    ]
    for i, surface in enumerate(sheets)
    if surface["owner"] == "DEBE06YYB0000AUq"
    for tri in surface["triangles"]
  ]
  old = json.loads((DATA / "steglitzV182Native.json").read_bytes())["boxes"]
  assert cells == [
    [round(2 * v) for v in (x + 3200, y, z - 6800, w, h, d)] + [block.get(i, colour)]
    for i, (x, y, z, w, h, d, colour) in enumerate(old)
    if i >= 25632
  ]


def test_shop_skins_meet_their_specific_awning():
  fronts = [r for rows in PACKETS.values() for r in rows if r[0] == 11]
  assert collections.Counter(r[1] for r in fronts) == {0: 10, 1: 28}
  for site, (host, node) in enumerate(
    zip(
      ("-3_-2", "-4_-3", "-6_10", "-7_10"),
      (605618234, 12691114993, 7554171393, 3644067094),
    )
  ):
    owner = f"west410-{host}"
    rows = PACKETS[owner]
    awning_id = [
      e[3].split("/")[1]
      for e in json.loads((ROOT / "docs/west-v410.json").read_bytes())["entries"]
      if e[0] == owner and e[2] == "canopy"
    ]
    shop = [r for r in rows if r[0] == 6][awning_id.index(str(node))]
    for mode in (0, 1):
      main = [r for r in rows if r[0] == 11 and r[1] == mode and r[8] == site and r[-1]]
      assert len(main) == 1
      _, _, x, z, a, w, y, t, _, offset, span = main[0]
      start = 2 + mode * 6
      px, pz, angle, width, base, top = shop[start : start + 6]
      assert abs(offset) + span * 0.5 <= w * 0.5
      assert (a, span, y, t) == (angle, width, base, top)
      assert (
        math.hypot(
          x + offset * math.cos(a / 1e5) - px, z - offset * math.sin(a / 1e5) - pz
        )
        < 2
      )
