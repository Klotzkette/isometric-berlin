"""Step 10. Stream the finite Adlershof–BER corridor. See docs/science-v409.md."""

from __future__ import annotations

import base64
import collections
import gzip
import hashlib
import json
import math
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

import numpy as np
import osmium as o
import pyproj
import shapely as s
from shapely.affinity import affine_transform
from shapely.geometry import shape
from shapely.ops import polygonize

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
OLD = APP / "public/mesh/surrounding-berlin-v159"
DATA = APP / "src/data"
OUT = DATA / "scienceV409"
TRANS = pyproj.Transformer.from_crs(4326, 25833, always_xy=True).transform
# This polygon spans the Adlershof–BER motorway and S-Bahn approaches.
# Exclude the airport and other prior local delivery at the polygon level.
CORRIDOR = s.Polygon(
  [
    (9500, 9540),
    (12500, 9430),
    (14500, 11800),
    (14500, 16000),
    (8000, 16000),
    (8500, 11500),
  ]
)
CELL = 384


def digest(path):
  with path.open("rb") as f:
    return hashlib.file_digest(f, "sha256").hexdigest()


def project(nodes):
  x, y = TRANS(*zip(*nodes))
  return [(round(a - 389500, 2), round(5820000 - b, 2)) for a, b in zip(x, y)]


def textj(t):
  return json.dumps(t, separators=(",", ":"), ensure_ascii=False)


def parts(g):
  if g.is_empty:
    return
  if g.geom_type == "Polygon":
    if g.area > 0.05:
      yield g
  elif hasattr(g, "geoms"):
    for sub in g.geoms:
      yield from parts(sub)


def extract_lod(folder):
  """Use actual LoD2 roof planes as upper shell and their exterior fascia as wall alignment."""
  for f in sorted((folder / "lod").glob("LoD2_*.zip")):
    rows = []
    with zipfile.ZipFile(f) as z:
      for n in z.namelist():
        if not n.endswith((".xml", ".gml")):
          continue
        with z.open(n) as stream:
          for _, b in ET.iterparse(stream):
            if not b.tag.endswith("}Building"):
              continue
            key = b.attrib["{http://www.opengis.net/gml}id"]
            function = b.findtext(".//{*}function", "")
            ground = []
            roofs = []
            for face in b.iter():
              isroof = face.tag.endswith("}RoofSurface")
              if not (isroof or face.tag.endswith("}GroundSurface")):
                continue
              for poly in face.iterfind(".//{*}Polygon"):
                sides = []
                for ring in poly.iterfind(".//{*}posList"):
                  a = list(map(float, ring.text.split()))
                  if len(a) < 12:
                    continue
                  sides.append(
                    [
                      (
                        round(a[i] - 389500, 2),
                        round(5820000 - a[i + 1], 2),
                        round(a[i + 2], 2),
                      )
                      for i in range(0, len(a) - 3, 3)
                    ]
                  )
                if sides:
                  if isroof:
                    roofs.append(sides)
                  else:
                    ground.extend(p[2] for p in sides[0])
            b.clear()
            if roofs and ground:
              rows.append([key, function, min(ground), roofs])
    print(f.name, len(rows), flush=True)
    (folder / f"{f.stem}.json").write_text(textj(rows))


def extract_osm(pbf, folder):
  """Build bounded disposable caches for selected ways and complete relation members."""
  wanted = ("railway", "building", "generator:source", "landuse", "natural", "water")
  if pbf.stat().st_size == 100505187:
    points = []
    for n in o.FileProcessor(str(pbf), o.osm.NODE).with_filter(
      o.filter.TagFilter(("natural", "tree"))
    ):
      if 13.47 < n.lon < 13.63 and 52.33 < n.lat < 52.46:
        t = n.tags
        points.append(
          [
            n.id,
            n.lon,
            n.lat,
            t.get("height"),
            t.get("diameter_crown"),
            t.get("leaf_type"),
          ]
        )
    (folder / "nodes.json").write_text(textj(points))
  rel = {}
  for a in o.FileProcessor(str(pbf), o.osm.RELATION):
    if (
      a.tags.get("railway") == "platform"
      and "tram" not in a.tags
      and "bus" not in a.tags
    ) or a.tags.get("building"):
      rel[a.id] = [dict(a.tags), [(m.ref, m.role) for m in a.members if m.type == "w"]]
  ids = set(i for t, ways in rel.values() for i, r in ways)
  w = {}
  rows = []
  for a in (
    o.FileProcessor(str(pbf))
    .with_locations()
    .with_filter(o.filter.EntityFilter(o.osm.WAY))
  ):
    if len(a.nodes) < 2 or not a.nodes[0].location.valid():
      continue
    pt = a.nodes[0]
    if not (13.47 < pt.lon < 13.63 and 52.33 < pt.lat < 52.46):
      continue
    t = dict(a.tags)
    if not any(k in t for k in wanted) and a.id not in ids:
      continue
    src = [(n.lon, n.lat) for n in a.nodes if n.location.valid()]
    if a.id in ids:
      w[a.id] = src
    pts = project(src)
    if not (7000 < pts[0][0] < 16000 and 8100 < pts[0][1] < 17500):
      continue
    rows.append([a.id, t, pts])
  out = {}
  for i, (t, ways) in rel.items():
    if not any(j in w for j, r in ways):
      continue
    out[i] = [t, [(j, r, w[j]) for j, r in ways if j in w]]
  name, rels = (
    ("berlin", "rel") if pbf.stat().st_size == 100505187 else ("brandenburg", "br_rel")
  )
  (folder / f"{name}.json").write_text(textj(rows))
  (folder / f"{rels}.json").write_text(textj(out))


def mapped(folder):
  """Assemble station islands and building relations, including interior courtyards."""
  buildings = []
  platforms = []
  seen = set()
  rails = {}
  for locale, rels in [("berlin", "rel"), ("brandenburg", "br_rel")]:
    for i, (t, ways) in json.loads((folder / f"{rels}.json").read_text()).items():
      if -int(i) in seen or not (t.get("building") or t.get("railway") == "platform"):
        continue
      lines = [s.LineString(project(p)) for _, role, p in ways if role != "inner"]
      cuts = list(
        polygonize([s.LineString(project(p)) for _, role, p in ways if role == "inner"])
      )
      for poly in polygonize(lines):
        if not poly.intersects(CORRIDOR):
          continue
        if cuts:
          poly = poly.difference(s.unary_union(cuts))
        if not t.get("building"):
          platforms.append((-int(i), t, poly))
        elif -int(i) not in seen:
          buildings.extend((-int(i), t, g) for g in parts(poly))
          seen.update(j for j, _, _ in ways)
      seen.add(-int(i))
    for i, t, p in json.loads((folder / f"{locale}.json").read_text()):
      if i in seen:
        continue
      if (
        t.get("railway") in ("rail", "light_rail")
        and t.get("tunnel", "no") == "no"
        and not t.get("bridge")
        and t.get("location") != "underground"
      ):
        rails[i] = s.LineString(p)
      if not (t.get("building") or t.get("railway") == "platform"):
        continue
      if len(p) < 4 or p[0] != p[-1]:
        continue
      g = s.make_valid(s.Polygon(p))
      if t.get("railway") == "platform" and "tram" not in t and "bus" not in t:
        platforms.append((i, t, g))
      elif t.get("building") not in (None, "construction", "no", "ruins", "demolished"):
        buildings.extend((i, t, g) for g in parts(g))
      seen.add(i)
  return buildings, platforms, rails


def role(tags, area, height):
  b = tags.get("building")
  if b in ("roof", "carport"):
    return 5
  if (
    b
    in (
      "shed",
      "garage",
      "garages",
      "allotment_house",
      "service",
      "staircase",
      "transformer_tower",
    )
    or height < 3.6
    or area < 28
  ):
    return 0
  if b in ("warehouse", "industrial", "retail", "hangar", "manufacture", "commercial"):
    return 3
  if b in (
    "office",
    "hotel",
    "university",
    "college",
    "school",
    "laboratory",
    "research",
  ):
    return 4
  if b in ("apartments", "residential") or height > 12:
    return 2
  return 1


def height_tag(t):
  for k, m in [("height", 1), ("building:levels", 3.15)]:
    try:
      v = float(t.get(k, "").replace(",", ".").removesuffix("m").strip()) * m
      if 1 < v < 200:
        return v
    except ValueError:
      pass
  return 0


def cell(x, z):
  return int(x // CELL), int(z // CELL)


def coords(side, x, z, ground):
  return [
    v
    for a, b, h in side
    for v in (round((a - x) * 100), round((b - z) * 100), round((h - ground) * 100))
  ]


def flat(poly, h):
  return [
    [(x, z, h) for x, z in list(r.coords)[:-1]]
    for r in [poly.exterior, *poly.interiors]
  ]


def outer(g):
  return s.Polygon([r[:2] for r in g[0]], [[p[:2] for p in ring] for ring in g[1:]])


def existing(folder, manifest, rows, idx):
  # Authored, already fitted and changed owners stay on their previous rendering.
  blocked = {
    "DEBE09YYO0000JKS",
    "DEBE09YYO0000Gid",
    "DEBE09YYO00007rF",
    "DEBE09YYO00003li",
    "DEBE09YYO0000HEx",
  }
  fixtures = []
  for i, tags, path in json.loads((folder / "berlin.json").read_text()):
    if len(path) < 4 or path[0] != path[-1]:
      continue
    if tags.get("generator:source") == "solar":
      kind = 0
    elif tags.get("railway") == "platform" and tags.get("tram") == "yes":
      kind = 2 if tags.get("shelter") == "yes" else 1
    else:
      continue
    g = s.Polygon(path)
    if g.is_valid:
      fixtures.append((i, kind, g))
  for mask in [
    "mainRoadFrontsV346Packets*",
    "civicFacilitiesV350Packets*",
    "universitiesV322Packets*",
    "institution*V406*",
    "surveyedBuildingFacadesV377*",
    "greyFacadesV263*",
    "outerFacadesV262*",
  ]:
    for f in sorted(DATA.glob(mask + ".json")):
      blocked.update(re.findall(r"DEBE\w{12}", f.read_text()))
  old = {}
  for c in manifest["chunks"]:
    if not c["id"].startswith("east200-") or c["bounds"][1] < 8000:
      continue
    id = c["id"]
    fitted = next(
      (k for k in manifest["chunks"] if k["id"] == "outerfacade230-" + id), None
    )
    adm = {}
    # Both families use the same source ID and fit their own wall coordinates.
    packet = json.load(gzip.open(OLD / c["drawn"]["url"]))
    ox, _, oz = packet["origin"]
    windows = []
    if fitted:
      for m in json.load(gzip.open(OLD / fitted["drawn"]["url"]))["meshes"]:
        pts = np.frombuffer(base64.b64decode(m["positions"]), "<u2").reshape(-1, 3)
        windows.extend(s.points(pts[::4, 0] / 100, pts[::4, 2] / 100))
    tree = s.STRtree(windows)
    for b in packet["nav"]["buildings"]:
      key = b["sourceId"]
      if (
        not key.startswith("DEBE")
        or len(key) != 16
        or key in blocked
        or "roofTriangles" in b
        or b["height"] < 5.7
        or b["minHeight"]
      ):
        continue
      g = s.Polygon(b["ring"], b["holes"])
      if g.area < 60:
        continue
      if len(tree.query(g, predicate="dwithin", distance=0.45)):
        continue
      x, z = g.representative_point().coords[0]
      candidates = sorted(idx.query(s.Point(ox + x, oz + z), predicate="within"))
      tags = rows[candidates[0]][1] if candidates else {}
      if tags.get("building") in (
        "church",
        "chapel",
        "train_station",
        "castle",
        "cathedral",
        "tower",
        "sports_hall",
      ):
        continue
      typ = role(tags, g.area, b["height"])
      if typ in (0, 5):
        continue
      if (
        (ox + x) < 11300
        and (oz + z) > 9420
        and g.area > 430
        and typ != 3
        and tags.get("building") not in ("residential", "apartments", "house")
      ):
        typ = 4
      adm[key] = typ
    if not adm:
      continue
    additions = []
    cellbox = s.box(*c["bounds"])
    for i, kind, g in fixtures:
      if not cellbox.covers(g):
        continue
      local = affine_transform(g, [1, 0, 0, 1, -ox, -oz])
      if kind == 0:
        for b in packet["nav"]["buildings"]:
          host = s.Polygon(b["ring"], b["holes"])
          if b["height"] < 3 or not host.is_valid:
            continue
          clipped = local.intersection(host)
          for covered in parts(clipped):
            if covered.area > 0.5:
              additions.append(
                [i, kind, b["sourceId"], coords(flat(covered, 0)[0], 0, 0, 0)]
              )
      elif any(
        s.Polygon(m["ring"], m["holes"]).covers(local.centroid)
        for m in packet["nav"]["ground"]
      ):
        additions.append([i, kind, "", coords(flat(local, 0.32)[0], 0, 0, 0)])
    old[id] = {"facades": adm, "fixtures": additions}
  return old


def generate(folder):
  manifest = json.loads((OLD / "manifest.json").read_text())
  legacy = s.unary_union(
    [
      s.make_valid(s.Polygon(x["ring"], x["holes"]))
      for x in manifest["footprint"]
      if s.Polygon(x["ring"]).intersects(CORRIDOR)
    ]
  )
  scope = CORRIDOR.difference(legacy)
  state = affine_transform(
    shape(
      json.load(gzip.open(folder / "berlin-boundaries-v200-source.json.gz"))["state"][
        "features"
      ][0]["geometry"]
    ),
    [1, 0, 0, -1, -389500, 5820000],
  )
  berlin = scope.intersection(state)
  s.prepare(scope)
  s.prepare(berlin)
  rows, platforms, rails = mapped(folder)
  idx = s.STRtree([g for i, t, g in rows])
  print(
    "mapped",
    len(rows),
    [(i, t.get("name"), g.bounds) for i, t, g in platforms if g.intersects(CORRIDOR)],
    flush=True,
  )
  old = existing(folder, manifest, rows, idx)
  print("existing", len(old), sum(len(a["facades"]) for a in old.values()), flush=True)
  counts = collections.Counter()
  tiles = collections.defaultdict(lambda: [[], []])
  bounds = {}
  limits = {}

  def write(key, x, z, role, ground, roofs):
    ix, iz = cell(x, z)
    tx, tz = ix * CELL, iz * CELL
    packed = [[coords(side, tx, tz, ground) for side in face] for face in roofs]
    tiles[ix, iz][0].append([key, role, packed])
    limits.setdefault((ix, iz), []).extend(
      (a, b) for face in roofs for a, b, _ in face[0]
    )

  used = set()
  official = []
  for f in sorted(folder.glob("LoD2_*.json")):
    for key, fn, ground, roofs in json.loads(f.read_text()):
      if key in used:
        continue
      if not s.intersects_xy(berlin, *roofs[0][0][0][:2]):
        continue
      polys = [s.make_valid(outer(g)) for g in roofs if len(g[0]) >= 3]
      if not polys:
        continue
      full = s.unary_union(polys)
      if full.area < 1 or not berlin.contains_properly(full):
        continue
      q = full.representative_point()
      candidates = sorted(idx.query(q, predicate="within"))
      tags = rows[candidates[0]][1] if candidates else {}
      h = max(p[2] for g in roofs for p in g[0]) - ground
      if not (1 <= h < 180):
        continue
      typ = role(tags, full.area, h)
      if not tags and fn.endswith("_2000") and full.area > 270:
        typ = 3
      if fn == "51009_1610":
        typ = 5
      valid = [
        g
        for g in roofs
        if len(g[0]) >= 3 and outer(g).area > 0.04 and all(p[2] > ground for p in g[0])
      ]
      if not valid:
        continue
      write(key, q.x, q.y, typ, ground, valid)
      counts["lod2"] += 1
      counts["roofPlanes"] += len(valid)
      used.add(key)
      official.append(full)
  survey = s.STRtree(official)
  for i, t, g in rows:
    if not scope.contains_properly(g) or g.area < 2:
      continue
    if len(survey.query(g, predicate="intersects")):
      continue
    h = height_tag(t)
    if h:
      counts["taggedHeights"] += 1
    else:
      h = {
        "shed": 2.55,
        "garage": 2.7,
        "roof": 3.7,
        "carport": 2.7,
        "apartments": 14,
        "hotel": 14,
        "office": 13,
        "commercial": 8,
        "industrial": 8.5,
      }.get(t.get("building"), 6.8 if g.area > 52 else 3.1)
    q = g.representative_point()
    if t.get("building") == "roof" and g.area > 125 and not height_tag(t):
      h = 5.75
    write(i, q.x, q.y, role(t, g.area, h), 0, [flat(g, h)])
    counts["osmBerlin" if state.covers(q) else "osmBrandenburg"] += 1
  print(counts, flush=True)

  # A previous layer owns every mapped S-Bahn axis on this route. Keep those
  # paths, their sleepers and tunnel omissions intact.
  existing_rails = set()
  for f in (DATA / "transportV378").glob("*.json.gz"):
    for modes in json.load(gzip.open(f)).values():
      for packet in modes.values():
        existing_rails.update(row[0] for row in packet if row[1] in (3, 4))
  for key, line in sorted(rails.items()):
    if key in existing_rails or not scope.intersects(line):
      continue
    region = line.intersection(scope)
    for seg in s.get_parts(region):
      if seg.geom_type != "LineString" or seg.length < 2:
        continue
      for j in range(0, len(seg.coords) - 1, 32):
        path = seg.coords[j : j + 33]
        while len(path) > 1:
          n = 2
          while n < len(path) and math.dist(path[n], path[0]) < 245:
            n += 1
          points = path[:n]
          path = path[n - 1 :]
          ix, iz = cell(*points[len(points) // 2])
          limits.setdefault((ix, iz), []).extend(points)
          tiles[ix, iz][1].append(
            [
              key,
              [
                v
                for a, b in points
                for v in (round((a - ix * CELL) * 100), round((b - iz * CELL) * 100))
              ],
            ]
          )
          counts["railCm"] += round(s.LineString(points).length * 100)

  stations = {}
  for i, t, g in platforms:
    if not (
      i
      in (
        -5979370,
        -11765826,
        -11765927,
        -5997102,
        -5997103,
        -11765928,
        -16201260,
        -16201261,
      )
      or "schönefeld" in t.get("name", "").lower()
    ):
      continue
    for p in parts(g):
      q = p.centroid
      if not CORRIDOR.covers(p):
        continue
      stations[str(i)] = [
        t.get("name", "Schönefeld"),
        round(q.x, 2),
        round(q.y, 2),
        *cell(q.x, q.y),
      ]
      write(i, q.x, q.y, 6, 0, [flat(p, 0.99)])
      if i == -5979370:
        # Evidence is for a shelter, not its exact extents. Illustrate
        # only the central span inside the mapped platform and clear stairs.
        inner = (
          s.Polygon(p.exterior)
          .buffer(-2.2, join_style="mitre")
          .intersection(q.buffer(42))
        )
        for piece in parts(inner):
          if piece.area > 100:
            write(i, q.x, q.y, 7, 0, [flat(piece, 5.75)])
  # Exact street and garden trees on new Berlin ground. Keep mapped forests,
  # neighboring buildings, retained parks, stations and tracks free.
  objects = (
    list(official)
    + [g for _, _, g in rows]
    + [g for _, _, g in platforms]
    + list(rails.values())
  )
  for _, tags, path in json.loads((folder / "berlin.json").read_text()):
    if (
      tags.get("natural") in ("water", "wood", "wetland")
      or tags.get("landuse") in ("forest", "allotments")
      or "water" in tags
    ):
      if len(path) > 3 and path[0] == path[-1]:
        objects.append(s.make_valid(s.Polygon(path)))
  exclusion = s.STRtree(objects)
  nodes = json.loads((folder / "nodes.json").read_text())
  points = project([(a[1], a[2]) for a in nodes])
  crowns = collections.defaultdict(list)
  for (key, _, _, height, diameter, leaf), (x, z) in zip(nodes, points, strict=True):
    if not s.contains_xy(berlin, x, z):
      continue
    ix, iz = cell(x, z)
    if (ix, iz) not in tiles or len(
      exclusion.query(s.Point(x, z), predicate="dwithin", distance=1.5)
    ):
      continue
    h = height_tag({"height": height or ""})
    if not h:
      h = 5.8 + (key % 41) * 0.12
    r = height_tag({"height": diameter or ""}) * 0.5 or min(3.4, h * 0.3)
    crowns[ix, iz].append(
      [
        key,
        round((x - ix * CELL) * 100),
        round((z - iz * CELL) * 100),
        round(h * 100),
        round(r * 100),
      ]
    )
    limits[ix, iz].extend([(x - r, z - r), (x + r, z + r)])
    counts["streetTrees"] += 1
  counts["solarPolygons"] = len(
    {i for a in old.values() for i, k, *_ in a["fixtures"] if not k}
  )
  counts["tramPlatforms"] = len(
    {i for a in old.values() for i, k, *_ in a["fixtures"] if k}
  )
  OUT.mkdir(exist_ok=True, parents=True)
  bybank = collections.defaultdict(dict)
  for (ix, iz), rows in sorted(tiles.items()):
    p = limits[ix, iz]
    id = f"science409-{ix}_{iz}"
    bounds[id] = [
      math.floor(min(a for a, b in p)) - 2,
      math.floor(min(b for a, b in p)) - 2,
      math.ceil(max(a for a, b in p)) + 2,
      math.ceil(max(b for a, b in p)) + 2,
    ]
    bybank[f"{ix // 2}_{iz // 2}"][id] = [ix * CELL, iz * CELL, *rows, crowns[ix, iz]]
  bybank["adlershof"] = old
  total = 0
  files = {}
  for k, data in bybank.items():
    raw = textj(data).encode()
    out = OUT / f"{k}.json.gz"
    packed = gzip.compress(raw, compresslevel=9, mtime=0)
    out.write_bytes(packed)
    files[out.name] = [len(raw), len(packed), digest(out)]
    total += len(packed)
  for f in OUT.glob("*.json.gz"):
    if f.name not in files:
      f.unlink()
  index = {"new": bounds, "old": sorted(old)}
  (DATA / "scienceIndexV409.json").write_text(textj(index) + "\n")
  print(
    "tiles",
    len(bounds),
    "total",
    total,
    "max",
    max(v[0] for v in files.values()),
    "stations",
    stations,
    flush=True,
  )
  receipt = {
    "corridor": list(CORRIDOR.exterior.coords),
    "previousManifestSha256": digest(OLD / "manifest.json"),
    "stations": stations,
    "count": counts,
    "existingHostCount": len(old),
    "existingOwners": len(set().union(*(set(d["facades"]) for d in old.values()))),
    "files": files,
    "archives": {a.name: digest(a) for a in sorted((folder / "lod").glob("*.zip"))},
  }
  (ROOT / "docs/science-v409.json").write_text(
    json.dumps(receipt, indent=2, ensure_ascii=False) + "\n"
  )


if __name__ == "__main__":
  folder = Path(sys.argv[1])
  expected = json.loads((ROOT / "docs/science-v409.json").read_text())["archives"]
  found = {f.name: digest(f) for f in (folder / "lod").glob("*.zip")}
  if found != expected:
    raise ValueError("Incomplete or changed LoD2 archives. See docs/science-v409.md")
  if len(sys.argv) > 2:
    for f, sha in zip(
      map(Path, sys.argv[2:]),
      [
        "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1",
        "328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63",
      ],
      strict=True,
    ):
      if digest(f) != sha:
        raise ValueError(f"Unexpected snapshot {f}")
      extract_osm(f, folder)
    extract_lod(folder)
  generate(folder)
