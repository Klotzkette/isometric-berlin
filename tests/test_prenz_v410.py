"""Check source-bound fixtures and independently encoded scene variants."""

import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src/app/src/data"


def test_prenz_sources_v410():
  source = json.loads(gzip.decompress((ROOT / "docs/prenz-v410.json.gz").read_bytes()))
  assert source["height"] == [36.87, 36.71]
  assert len(source["street"]["layers"]["bd_bordstein"]) == 26
  assert len(source["street"]["layers"]["by_gehwegueberfahrt"]) == 11
  sites = json.loads((OUT / "prenzSitesV410.json").read_bytes())
  court = json.loads((OUT / "prenzYardV410.json").read_bytes())
  for label, key, expected, count in [
    ("lamps", "highway", "street_lamp", 36),
    ("benches", "amenity", "bench", 8),
    ("doors", "entrance", "yes", 13),
  ]:
    coords = [p for i, t, p in source["osm"] if i > 0 and t.get(key) == expected]
    assert len(coords) == count
    assert sites[label] == coords
  assert [row[:2] for row in court["trees"]] == [
    p for i, t, p in source["osm"] if i > 0 and t.get("natural") == "tree"
  ]
  assert len(court["trees"]) == 7
  assert len(sites["tables"]) == 32
  assert len(sites["drawn"]["fronts"]) == 10
  assert len(sites["minecraft"]["fronts"]) == 5
  assert sites["drawn"]["height"] == 45.19
  assert sites["minecraft"]["height"] == 45
  for x, z, u, v, h in sites["minecraft"]["fronts"]:
    assert x == u and abs(v - z) >= 14 and h in (22, 24)
  for kind in ("drawn", "minecraft"):
    stack = json.loads((OUT / f"prenzStackV410-{kind}.json").read_bytes())
    assert stack["faces"] > 160
  assert sum(path.stat().st_size for path in OUT.glob("prenz*V410*.json")) < 24000
