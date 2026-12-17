"""Find exposed, undecorated faces on existing Mitte outer-shell packets.

The opening rhythm is illustrative. Actual wall extents, district, and the
independent native/cardinal support are taken from the frozen source families.
"""

from __future__ import annotations

import argparse
import base64
import json
import re
import struct
from collections import Counter
from itertools import pairwise

import numpy as np
import shapely as sh
from shapely.geometry import Polygon, shape

from scripts.build_district_facades_v188 import (
  GEO,
  OUT,
  ROOT,
  mesh_wall_triangles,
  read_json,
  source_wall_exists,
  world,
)
from scripts.build_house_doors_v233 import nav_fingerprint

DATA = ROOT / "src/app/src/data"
OUTPUT = DATA / "mitteWallsV412.json"
INDEX = DATA / "mitteWallsIndexV412.json"


def districts():
  return {
    f["properties"]["nam"]: world(shape(f["geometry"]))
    for f in read_json(GEO / "house-districts-v233.geojson")["features"]
    if f["properties"]["sch"][6:8] == "01"
  }


def protected():
  # Additional individual building owners may be dressed outside companion
  # packets. Exclude these even if only one of their elevations was authored.
  result = set()
  for pattern in [
    "*[Ff]ront*.json",
    "*[Ff]acade*.json",
    "*[Oo]wner*.json",
    "*[Pp]revious*.json",
    "*[Pp]rofile*.json",
    "*[Ll]andmark*.json",
    "*[Ff]idelity*.json",
    "districtFrontsV379/*.json",
    "wedding*.json",
    "moabit*.json",
    "lehrter*.json",
  ]:
    for path in DATA.glob(pattern):
      result.update(re.findall(rb"DEBE01[A-Za-z0-9]+", path.read_bytes()))
  return {s.decode() for s in result}


def points(packet):
  """Reserve existing companion fittings even without source owner labels."""
  for part in packet["meshes"]:
    pos = np.frombuffer(base64.b64decode(part["positions"]), "<u2").reshape(-1, 3)
    xyz = pos.astype(np.float64) / 100 + packet["origin"]
    yield xyz[xyz[:, 1] > 6, :][:, [0, 2]]


def fingerprint(part):
  value = 2166136261
  for key in ["positions", "colors", "indices"]:
    for byte in part[key].encode("ascii"):
      value = ((value ^ byte) * 16777619) & 0xFFFFFFFF
  return value


def build(family, district, exclude, descs):
  hosts = {}
  fittings = []
  occupied = []
  shapes = {}
  box = sh.box(*sh.union_all(list(district.values())).bounds).buffer(80)
  for desc in descs:
    if not box.intersects(sh.box(*desc["bounds"])):
      continue
    tile = desc["id"]
    if not desc.get("detailCompanionOf") and not desc.get("buildingCount"):
      continue
    packet = read_json(OUT / desc[family]["url"])
    if not packet["meshes"] or packet["meshes"][0]["kind"] != "city":
      fittings.extend(points(packet))
      continue
    fittings.extend(points({**packet, "meshes": packet["meshes"][1:]}))
    ox, _, oz = packet["origin"]
    for i, building in enumerate(packet["nav"]["buildings"]):
      geom = Polygon(np.array(building["ring"]) + [ox, oz])
      if not geom.is_valid:
        geom = geom.buffer(0)
      occupied.append(geom)
      if not building["sourceId"].startswith("DEBE01"):
        continue
      owner = next(
        (name for name, g in district.items() if g.covers(geom.representative_point())),
        None,
      )
      if owner:
        shapes[tile, i] = (geom, owner)
        hosts[tile] = packet
  for recipe in read_json(DATA / "moabitHousesV269.json")["chunks"].values():
    row = recipe[family]
    if row["boxes"]:
      fittings.append(
        np.array(row["boxes"])[:, [0, 2]] + np.array(row["origin"])[[0, 2]]
      )
  for key, row in read_json(DATA / "greyFacadesV263.json")["packets"].items():
    if key.startswith(family + ":") and row["windows"]:
      fittings.append(
        np.array(row["windows"])[:, [0, 2]] + np.array(row["origin"])[[0, 2]]
      )
  details = sh.STRtree(sh.points(np.concatenate(fittings)))
  structures = sh.STRtree(occupied)
  bank = {}
  owners, selected = set(), set()
  stats = Counter()
  reasons = Counter()
  for tile, packet in hosts.items():
    triangles = mesh_wall_triangles(packet)
    x, y, z = packet["origin"]
    entries = bytearray()
    for i, building in enumerate(packet["nav"]["buildings"]):
      if (tile, i) not in shapes:
        continue
      geom, name = shapes[tile, i]
      key = building["sourceId"]
      owners.add(key)
      if key in exclude:
        reasons["retained"] += 1
        continue
      low = (
        packet["nav"]["groundY"]
        + building.get("groundOffset", 0)
        + building["minHeight"]
      )
      high = low + building["height"] - building["minHeight"]
      if not 6 <= high - low <= 42 or building["minHeight"] > 0.15:
        reasons["height"] += 1
        continue
      candidates = []
      ring = building["ring"]
      for edge, (a, b) in enumerate(pairwise([*ring, ring[0]]), 1):
        delta = np.subtract(b, a)
        width = float(np.linalg.norm(delta))
        if not (5 if family == "drawn" else 4) <= width <= 85:
          continue
        if family == "minecraft" and delta[0] * delta[1] != 0:
          continue
        if not source_wall_exists(triangles, a, b, low - y, high - y):
          continue
        start = np.add(a, [x, z])
        end = np.add(b, [x, z])
        middle = (start + end) / 2
        n = np.array([-delta[1], delta[0]]) / width
        if geom.covers(sh.Point(middle + n * 0.15)):
          n, start, end = -n, end, start
          edge = -edge
        # A clipped boundary or party wall must never receive openings.
        if not geom.covers(sh.Point(middle - n * 0.15)):
          continue
        axis = (end - start) / width
        s, e = start + axis * 0.48, end - axis * 0.48
        if len(
          details.query(sh.LineString([s, e]), predicate="dwithin", distance=0.72)
        ):
          continue
        strip = Polygon([s + n * 0.10, e + n * 0.10, e + n * 2.3, s + n * 2.3])
        if len(structures.query(strip, predicate="intersects")):
          continue
        candidates.append((width, edge))
      # Keep the treatment small even on very articulated outlines.
      if candidates:
        selected.add(key)
        faces = [row for _, row in sorted(candidates, reverse=True)[:4]]
        for edge in faces:
          entries.extend(struct.pack("<Hh", i, edge))
        stats[name] += len(faces)
      else:
        reasons["no eligible face"] += 1
    if entries:
      bank[family + ":" + tile] = [
        fingerprint(packet["meshes"][0]),
        nav_fingerprint(packet["nav"]),
        packet["origin"],
        base64.b64encode(entries).decode(),
      ]
  print(
    family,
    "hosts",
    len(hosts),
    "tiles",
    len(bank),
    "owners",
    len(owners),
    "selected",
    len(selected),
    "faces",
    sum(stats.values()),
    stats,
    reasons,
  )
  return bank


def main():
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("--check", action="store_true")
  args = parser.parse_args()
  district = districts()
  for geom in district.values():
    sh.prepare(geom)
  exclude = protected()
  descs = read_json(OUT / "manifest.json")["chunks"]
  bank = {
    k: v
    for family in ["drawn", "minecraft"]
    for k, v in build(family, district, exclude, descs).items()
  }
  for path, obj in [(OUTPUT, bank), (INDEX, sorted({k.split(":")[1] for k in bank}))]:
    text = json.dumps(obj, separators=(",", ":"), allow_nan=False) + "\n"
    if args.check:
      if path.read_text() != text:
        raise ValueError(f"{path} differs")
    else:
      path.write_text(text)


if __name__ == "__main__":
  main()
