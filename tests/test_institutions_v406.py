"""Offline v406 provenance checks, including negative geometry ownership cases."""

import gzip
import hashlib
import json
from collections import Counter
from pathlib import Path

from shapely import Point, Polygon

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "geo_data/regierungsviertel/institutions-v406-source.json.gz"
APP = ROOT / "src/app"


def source():
  data = gzip.decompress(ARCHIVE.read_bytes())
  assert (
    hashlib.sha256(data).hexdigest()
    == "e285a6e87ea4036841e69d901d911ac6b6bc00d622d0a238b29c4c2dbe112b58"
  )
  return json.loads(data)


def test_institution_identity_and_school_preservation():
  entries = source()
  by_id = {s["id"]: s for s in entries}
  assert len(entries) == len(by_id) == 3379
  codes = [k for s in entries for k in s.get("schoolCodes", [])]
  assert len(codes) == len(set(codes)) == 929
  assert sum("schoolCodes" in s for s in entries) == 906
  assert sum("campus" in s for s in entries) == 954
  assert [by_id[i]["type"] for i in ("w24649550", "w45899322", "r85531")] == [
    "court"
  ] * 3
  assert by_id["w49753550"]["type"] == "buddhist"
  assert by_id["n3590110577"]["type"] == "music"
  assert by_id["n956647501"]["searchOnly"]
  assert by_id["w28104405"]["searchOnly"]
  assert not any(i in by_id for i in ("w1109618842", "n6710135969", "w100594154"))


def test_institution_outlines_are_valid_and_shared_uses_retain_identical_walls():
  polygons = {}
  for s in source():
    campus = [s["campus"], *s.get("campusParts", [])] if s.get("campus") else []
    for outline in campus + s["buildings"]:
      p = Polygon(outline["ring"], outline["holes"])
      assert p.is_valid and p.area > 0 and outline["ring"][0] != outline["ring"][-1]
      if "id" not in outline:
        continue
      key = outline["id"]
      assert polygons.setdefault(key, p).equals_exact(p, 0)
      if s["id"].startswith("n") and p.distance(Point(s["x"], s["z"])) > 0.002:
        raise AssertionError(f"Point {s['id']} lies outside the claimed building {key}")
  assert len(polygons) == 5428


def test_named_monument_packets_avoid_old_owners_and_keep_measured_dimensions():
  sites = {s["id"]: s for s in source()}
  data = json.loads((APP / "src/data/monumentBankV406.json").read_bytes())
  rows = [r for packet in data.values() for r in packet]
  current = {r[0]: r for r in rows}
  previous = json.loads(
    (APP / "public/mesh/regierungsviertel/street-details.json").read_bytes()
  )["monuments"]
  occupied = {row["osm_element"][0] + row["osm_id"] for row in previous}
  assert len(rows) == len(current) == 55
  assert not current.keys() & (occupied | {"n603037654", "n12848922767", "n4998450868"})
  assert Counter(r[7] for r in rows) == {
    "bust": 20,
    "obelisk": 2,
    "relief": 1,
    "stele": 32,
  }
  for key, _, x, z, yd, yn, host, *_ in rows:
    record = sites[key]
    assert (x, z) == (record["x"], record["z"])
    assert record["type"] == "memorial" and not record.get("searchOnly")
    assert host and 2.9 <= yd <= 3.2 and 2.9 <= yn <= 3.2
  assert current["n830076945"][8:13] == [2.15, 0.38, 0.38, 0.65, 0.60]
  assert current["n2143522427"][8:10] == [1.8, 5]
  assert current["n3710430682"][8] == 3.7
