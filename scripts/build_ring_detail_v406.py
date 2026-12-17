"""Reconcile both Ringbahn directions and compile small additions to existing owners."""

from __future__ import annotations

import argparse
import hashlib
import json
import math
from collections import defaultdict
from pathlib import Path

from shapely import Point, Polygon, STRtree

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/app/src/data"
EVIDENCE = ROOT / "geo_data/regierungsviertel/ring-v406.json"
TARGET = DATA / "ringDetailV406.json"
GRADED = {"Gesundbrunnen": "gesundbrunnen", "Landsberger Allee": "europasportpark"}
ROUTES = {14981: "S41", 14983: "S42"}


def read(name):
  return json.loads((DATA / (name + ".json")).read_text())


def encode(path, data):
  path.parent.mkdir(parents=True, exist_ok=True)
  path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")


def survey(path, rail):
  """Extract only necessary OSM attributes. Replays use this bounded receipt."""
  import osmium
  from pyproj import Transformer

  project = Transformer.from_crs(4326, 25833, always_xy=True).transform
  stations = rail["stations"][:27]
  names = {s["name"] for s in stations}
  platforms = [p for p in rail["platforms"] if p["station"] in names]
  included = STRtree([polygon(p) for p in platforms])
  ids = {int(s["anchor"].split("/")[1]) for s in stations}
  anchors, routes, nodes = {}, {}, []
  stream = osmium.FileProcessor(str(path), osmium.osm.NODE | osmium.osm.RELATION)
  stream.with_filter(
    osmium.filter.KeyFilter(
      "amenity", "highway", "man_made", "railway", "public_transport", "route"
    )
  )
  for o in stream:
    if o.is_relation():
      if o.id in ROUTES:
        assert o.tags.get("ref") == ROUTES[o.id]
        routes[str(o.id)] = [
          m.ref for m in o.members if m.type == "r" and m.role == "platform"
        ]
      continue
    t = o.tags
    kind = t.get("amenity")
    if t.get("highway") == "street_lamp":
      kind = "lamp"
    if t.get("man_made") == "clock":
      kind = "clock"
    if kind == "vending_machine" and t.get("vending") == "public_transport_tickets":
      kind = "ticket"
    if o.id not in ids and kind not in {
      "ticket",
      "bench",
      "lamp",
      "clock",
      "waste_basket",
    }:
      continue
    x, y = project(o.location.lon, o.location.lat)
    x, z = round(x - 389500, 3), round(5820000 - y, 3)
    if o.id in ids:
      anchors[str(o.id)] = [x, z]
    elif -6400 < x < 7400 and -3800 < z < 6100:
      q = Point(x, z)
      if len(included.query(q, predicate="within")):
        nodes.append([o.id, kind, x, z, t.get("level"), t.get("backrest")])
  with path.open("rb") as f:
    digest = hashlib.file_digest(f, "sha256").hexdigest()
  return dict(
    credit="© OpenStreetMap contributors, ODbL 1.0",
    sha256=digest,
    anchors=anchors,
    routes=routes,
    nodes=nodes,
  )


def polygon(p):
  return Polygon(p["rings"][0], p["rings"][1:])


def delta(profile, x, z):
  """Barycentric interpolation of the exact two triangles in a v307 cell."""
  w, n, e, s = profile["bounds"]
  if not w <= x < e or not n <= z < s:
    return 0
  i, a = divmod((x - w) / 4, 1)
  j, b = divmod((z - n) / 4, 1)
  i, j = int(i), int(j)
  r = profile["offsets"]
  return (
    r[j][i] * (1 - max(a, b))
    + r[j + 1][i + 1] * min(a, b)
    + r[j][i + 1] * max(0, a - b)
    + r[j + 1][i] * max(0, b - a)
  )


def stairs(records, name):
  """First/last tread tops in each independent v307 series, + actual stair width."""
  flights = defaultdict(list)
  for r in records:
    if r["role"] != "stair-tread" or (r["centre"][0] < 2000) != (
      name == "Gesundbrunnen"
    ):
      continue
    flights[r["key"].split("-tread")[0]].append(r)

  def ends(treads):
    if len(treads) < 2:
      return []
    return [
      round(v, 3)
      for r in (treads[0], treads[-1])
      for v in (r["centre"][0], r["centre"][1] + r["size"][1] / 2, r["centre"][2])
    ]

  return [
    [
      key,
      ends([r for r in group if not r["native"]]),
      ends([r for r in group if r["native"]]),
      next(r["size"][2] for r in group if not r["native"]),
    ]
    for key, group in flights.items()
  ]


def fascia(rail, ps):
  """Retain the actual leading and trailing eaves, including short corners."""
  name = ps[0]["station"]
  if name in GRADED or name == "Ostkreuz":
    return []
  edges = []
  selected = set()
  for p in ps:
    plate = polygon(p)
    roofs = [r for r in rail["roofs"] if r["station"] == name]
    roof = max(roofs, key=lambda r: polygon(r).intersection(plate).area)
    if roof["id"] in selected or polygon(roof).intersection(plate).area < 80:
      continue
    selected.add(roof["id"])
    f = p["frame"]
    ring = roof["rings"][0]
    for a, b in zip(ring, ring[1:]):
      length = math.dist(a, b)
      if (
        length < 1.5
        or abs((b[0] - a[0]) * f["dx"] + (b[1] - a[1]) * f["dz"]) > 0.7 * length
      ):
        continue
      edges.append(
        [roof["id"], *a, *b, round(roof["y"] + (6.5 if name == "Wedding" else 0), 3)]
      )
  return edges


def compile_ring(rail, receipt):
  """Check every anchor and match each directed stop to the existing platform."""
  records = read("railSseNavigationV307")["records"]
  profiles = {p["key"]: p for p in read("railSseTerrainV307")["profiles"]}
  routes = receipt["routes"]
  assert all(len(r) == 28 and r[0] == r[-1] for r in routes.values())
  by_id = {
    int(p["id"].split("/")[1]): p
    for p in rail["platforms"]
    if p["id"].startswith("relation/")
  }
  stations = []
  for i, s in enumerate(rail["stations"][:27]):
    name = s["name"]
    assert (
      s["ringOrder"] == i
      and receipt["anchors"][s["anchor"].split("/")[1]] == s["point"]
    )
    refs = [routes["14981"][i], routes["14983"][27 - i]]
    ps = [by_id[r] for r in dict.fromkeys(refs)]
    assert all(
      p["station"] == name and p["sourceTags"].get("light_rail") == "yes" for p in ps
    )
    rows = []
    cells = [
      (Polygon(r["ring"]), r["high"])
      for r in records
      if r["native"] and r["key"].startswith(name + "-native-platform-")
    ]
    prior = next(
      p
      for p in rail["platforms"]
      if p["station"] == name and p["sourceTags"].get("light_rail") == "yes"
    )["frame"]
    used = [
      (
        prior["x"] + prior["dx"] * u * prior["length"],
        prior["z"] + prior["dz"] * u * prior["length"],
        1.15,
      )
      for u in (-0.2, 0.2)
    ]
    for index, p in enumerate(ps):
      footprint = polygon(p)
      f = p["frame"]
      for key, kind, x, z, level, back in receipt["nodes"]:
        if abs(x - f["x"]) > 125 or abs(z - f["z"]) > 125:
          continue
        if level and p["sourceTags"].get("level") not in level.split(";"):
          continue
        if not level and name in {
          "Ostkreuz",
          "Südkreuz",
          "Gesundbrunnen",
          "Westkreuz",
          "Schöneberg",
        }:
          continue
        radius = {"bench": 1.1, "ticket": 0.6}.get(kind, 0.32)
        q = Point(x, z)
        if not footprint.contains(q) or footprint.boundary.distance(q) < radius + 0.23:
          continue
        if any(math.hypot(x - a, z - b) < radius + extra for a, b, extra in used):
          continue
        y = ny = 10.46 if name in {"Wedding", "Schöneberg"} else p["y"]
        if name in GRADED:
          y += delta(profiles[GRADED[name]], x, z)
          ny = next((v for cell, v in cells if cell.covers(q)), None)
          if ny is None:
            continue
        used.append((x, z, radius))
        rows.append(
          [
            key,
            "seat" if kind == "bench" and back == "no" else kind,
            index,
            x,
            z,
            round(y, 3),
            round(ny, 3),
          ]
        )
    axes = [[round(p["frame"][k], 6) for k in ("dx", "dz")] for p in ps]
    stations.append(
      dict(
        name=name,
        platforms=refs,
        axes=axes,
        furniture=rows,
        edges=fascia(rail, ps),
        flights=stairs(records, name) if name in GRADED else [],
      )
    )
  roof = next(r for r in records if r["key"] == "DEBE00YYNf00003i-open-roof")
  # Five eastern, flat stair covers at the main concourse. Keep the true
  # long sides and entrance edge, not the rectangular bounding box.
  portals = []
  for r in records:
    if r["role"] != "open-thin-canopy" or not r["key"].startswith("DEBE01YYK"):
      continue
    corners = r["ring"]
    east = max(
      range(len(corners)),
      key=lambda i: corners[i][0] + corners[(i + 1) % len(corners)][0],
    )
    portals.append(
      dict(
        id=r["key"],
        top=r["high"],
        corners=[corners[(east + k) % len(corners)] for k in (-1, 0, 1, 2)],
      )
    )
  assert len(portals) == 5
  return dict(
    stations=stations,
    roof=dict(ring=roof["ring"], low=round(roof["low"], 3), high=roof["high"]),
    portals=portals,
  )


def main():
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("--pbf", type=Path)
  args = parser.parse_args()
  rail = read("railStationsV190")
  if args.pbf:
    encode(EVIDENCE, survey(args.pbf, rail))
  encode(TARGET, compile_ring(rail, json.loads(EVIDENCE.read_text())))


if __name__ == "__main__":
  main()
