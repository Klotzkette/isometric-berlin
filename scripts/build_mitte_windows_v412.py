"""Select exposed, as yet unglazed ordinary core walls inside all six Mitte localities."""

from __future__ import annotations

import argparse
import base64
import collections
import json
import math
import struct

import shapely
from shapely.affinity import affine_transform
from shapely.geometry import LineString, Polygon, box, shape

from scripts.build_core_house_colours_v273 import (
  APP,
  ATTR,
  GEO,
  PRISMS,
  RESIDENTIAL,
  protections,
  source_owners,
)

OUTPUT = APP / "data/mitteWindowsV412.json"
USES = RESIDENTIAL | {
  "31001_1120",
  "31001_2020",
  "31001_2310",
  "31001_3010",
  "osm_context:office",
  "osm_context:commercial",
  "osm_context:hotel",
  "osm_context:school",
  "osm_context:university",
  "osm_context:civic",
}


def guard(b):
  """Hash integral source words, including contours, without runtime string creation."""
  words = [*map(ord, b["id"]), -1, b["h_dm"], b["y0_dm"], b["class"], b.get("roof", 0)]
  for ring in [b["ring"], *b.get("holes", [])]:
    words.append(len(ring))
    for x, z in ring:
      words.extend([x, z])
  words.extend([-1, *b.get("tone", [])])
  a, c = 2166136261, 2246822519
  for word in words:
    a = ((a ^ word) * 16777619) & 0xFFFFFFFF
    c = ((c ^ word) * 3266489917) & 0xFFFFFFFF
  return a, c


def build():
  buildings = json.loads(PRISMS.read_bytes())["buildings"]
  districts = {
    f["properties"]["nam"]: affine_transform(
      shape(f["geometry"]), [1, 0, 0, -1, -389500, 5820000]
    )
    for f in json.loads((GEO / "house-districts-v233.geojson").read_bytes())["features"]
    if f["properties"]["sch"][6:8] == "01"
  }
  for area in districts.values():
    shapely.prepare(area)
  owners = source_owners()
  protected, _ = protections()
  attributes = json.loads(ATTR.read_bytes())
  known = collections.Counter(b["id"] for b in buildings)
  # Exclude an entire named or individually modelled family, including side wings.
  blocked = {
    parent or key
    for records in owners.values()
    for key, parent, name, _ in records
    if name or {key, key[-8:], parent} & protected
  }
  polys = [
    Polygon(
      [(x / 10, z / 10) for x, z in b["ring"]],
      [[(x / 10, z / 10) for x, z in h] for h in b.get("holes", [])],
    )
    for b in buildings
  ]
  tree = shapely.STRtree(polys)
  custom = box(427, 354, 491, 463).union(box(556, 314, 635, 452))
  stats = {district: collections.Counter() for district in districts}
  entries = {}
  for i, b in enumerate(buildings):
    poly = polys[i]
    p = poly.representative_point()
    area = next((name for name, region in districts.items() if region.covers(p)), None)
    if not area:
      continue
    counter = stats[area]
    counter["examined"] += 1
    key = b["id"]
    records = owners.get(key, [])
    tags = (
      attributes["records"][attributes["prisms"][key]]["tags"]
      if key in attributes["prisms"]
      else {}
    )
    if (
      known[key] != 1
      or len(records) != 1
      or b["class"]
      or not 40 <= b["h_dm"] <= 580
      or not poly.is_valid
      or poly.area < 18
      or custom.intersects(poly)
      or tags.get("building:material") == "glass"
    ):
      continue
    full, parent, _, use = records[0]
    if (parent or full) in blocked or use not in USES:
      continue
    counter["ordinary"] += 1
    mask = 0
    idx = 0
    for exterior, ring in enumerate((poly.exterior, *poly.interiors)):
      points = list(ring.coords)
      sign = 1 if ring.is_ccw == (exterior == 0) else -1
      for a, end in zip(points, points[1:], strict=False):
        dx, dz = end[0] - a[0], end[1] - a[1]
        length = math.hypot(dx, dz)
        if length < 1e-6:
          continue
        idx += 1
        if length < 2.6:
          continue
        # Probe the entire opening span just outside the original ordered ring.
        nx, nz = sign * dz / length, -sign * dx / length
        line = LineString(
          [
            (a[0] + nx * 0.36 + dx * s, a[1] + nz * 0.36 + dz * s)
            for s in (0.66 / length, 1 - 0.66 / length)
          ]
        )
        if any(
          buildings[j]["y0_dm"] + buildings[j]["h_dm"] > b["y0_dm"] + 15
          and buildings[j]["y0_dm"] < b["y0_dm"] + b["h_dm"] - 6
          for j in tree.query(line, predicate="intersects")
        ):
          continue
        mask |= 1 << (idx - 1)
    if mask:
      k = guard(b)
      assert k not in entries
      entries[k] = mask.to_bytes((idx + 7) // 8, "little")
      counter["parts"] += 1
      counter["faces"] += mask.bit_count()
  print(json.dumps(stats, ensure_ascii=False))
  table = bytearray()
  masks = bytearray()
  for (a, c), mask in sorted(entries.items()):
    table += struct.pack("<IIH", a, c, len(masks))
    masks += mask
  return {"parts": len(entries), "data": base64.b64encode(table + masks).decode()}


if __name__ == "__main__":
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("--check", action="store_true")
  payload = json.dumps(build(), separators=(",", ":")) + "\n"
  if parser.parse_args().check:
    if OUTPUT.read_text() != payload:
      raise SystemExit("Unexpected core wall inventory")
  else:
    OUTPUT.write_text(payload)
