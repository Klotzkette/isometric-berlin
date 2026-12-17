"""Independent decode of all municipal source frames, including empty edges."""

import gzip
import hashlib
import json
import struct
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GEO = ROOT / "geo_data/regierungsviertel"
DATA = ROOT / "src/app/src/data"


def test_potsdam_base_coverage() -> None:
  bounds = json.loads((GEO / "potsdamBaseBoundsV409.json").read_bytes())
  record = json.loads((GEO / "potsdamBaseSourcesV409.json").read_bytes())
  assert {
    (row["properties"]["name"], row["properties"]["osmRelation"])
    for row in bounds["features"]
  } == {("Potsdam", 62369), ("Kleinmachnow", 447955)}
  assert (
    sum(row["properties"]["areaM2"] for row in bounds["features"])
    == record["previousAreaM2"] + record["newAreaM2"]
  )
  assert record["newAreaM2"] == 196945154
  assert len(record["excluded"]) == 19
  assert set(record["banks"]) == {
    p.name for p in (DATA / "potsdamBaseV409").glob("*.bin")
  }


def test_potsdam_all_frames_and_owners() -> None:
  record = json.loads((GEO / "potsdamBaseSourcesV409.json").read_bytes())
  tiles = json.loads((DATA / "potsdamBaseTilesV409.json").read_bytes())
  assert len({tuple(row[:3]) for row in tiles}) == len(tiles) == 889
  banks = {}
  for i in range(len(record["banks"])):
    name = f"potsdamBase-{i}.bin"
    blob = (DATA / "potsdamBaseV409" / name).read_bytes()
    assert hashlib.sha256(blob).hexdigest() == record["banks"][name]
    assert len(blob) < 250000
    banks[i] = blob
  totals = Counter()
  tails = Counter()
  for x, z, size, raw, length, bank, offset in tiles:
    assert size in {128, 256, 512}
    assert x % size == z % size == 0
    assert tails[bank] == offset
    tails[bank] += length
    data = gzip.decompress(banks[bank][offset : offset + length])
    assert len(data) == raw < 40000
    at = 0
    has_ground = False
    while at < len(data):
      code = data[at]
      at += 1
      totals[str(code)] += 1
      has_ground |= code == 0
      if code in {21, 22}:
        u, v, h = struct.unpack_from("<hhB", data, at)
        assert 0 <= u <= size * 50 and 0 <= v <= size * 50 and h > 0
        at += 5
        continue
      if code >= 32:
        assert 32 <= code <= 37 or 40 <= code <= 45
        assert data[at] > 0
        at += 1
        count = 1
      else:
        count = struct.unpack_from("<H", data, at)[0]
        at += 2
        if code == 20:
          owner, high, low, floors, shape, wall, cap = struct.unpack_from(
            "<iHHBBBB", data, at
          )
          assert owner and owner not in record["excluded"]
          assert 0 <= low < high <= 24000 and 0 < floors < 100
          assert 1 <= (shape & 7) <= 6 and max(wall, cap) <= 11
          at += 12
        else:
          assert code <= 18
      assert count > 0
      for _ in range(count):
        n = struct.unpack_from("<H", data, at)[0]
        assert n >= (2 if code >= 32 else 3)
        at += 2 + 4 * n
    assert at == len(data) and has_ground
  assert dict(tails) == {k: len(v) for k, v in banks.items()}
  assert totals == Counter({k: v for k, v in record["counts"].items() if k.isdecimal()})
  assert totals["20"] == 47798
  assert totals["20"] == sum(
    record["counts"][key] for key in ("taggedHeight", "taggedLevels", "estimated")
  )
  assert totals["7"] > 500 and totals["21"] == 12823 and totals["22"] == 313384
