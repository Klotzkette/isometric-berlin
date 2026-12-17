"""V406 spatial join. Existing visible building owners always take precedence.

Run with a JSON survey built by build_institutions_v406.py, and a directory
of optional archived LoD2 selections from select_institutions_v406.py.
"""

import base64
import collections
import gzip
import hashlib
import json
import math
import re
import struct
import sys
import unicodedata
from pathlib import Path

import numpy as np
import shapely as sh
from shapely import Polygon, STRtree
from shapely.geometry import shape

root = Path(__file__).resolve().parents[1]
app = root / "src/app"
data = app / "src/data"
city = app / "public/mesh/surrounding-berlin-v159"
w = Path(sys.argv[2])


def read(p):
  return json.loads(p.read_bytes())


def dump(d):
  return json.dumps(d, ensure_ascii=False, separators=(",", ":")).encode()


def sha(b):
  return hashlib.sha256(b).hexdigest()


raw = Path(sys.argv[1]).read_bytes()
sites = json.loads(raw)
order = "hospital prison court gymnasium iss primary middle school music church synagogue mosque buddhist faith memorial".split()


def power(s):
  return order.index(s["type"])


buildings = {}
users = collections.defaultdict(list)
for s in sorted(sites, key=power):
  for b in s["buildings"]:
    if not b.get("shared") or b["id"] not in buildings:
      buildings[b["id"]] = b
    users[b["id"]].append(s)


def valid(p):
  return p if p.is_valid else sh.make_valid(p)


def poly(b):
  return valid(Polygon(b["ring"], b.get("holes", [])))


def parts(g):
  if g.geom_type == "Polygon":
    if g.area > 0.05:
      yield g
  else:
    for p in getattr(g, "geoms", []):
      yield from parts(p)


def nav():
  for row in read(city / "manifest.json")["chunks"]:
    # Outline and slope packets can contain buildings even without a count.
    q = json.loads(gzip.open(city / row["drawn"]["url"]).read())
    x, _, z = q["origin"]
    for b in q.get("nav", {}).get("buildings", []):
      if not b.get("ring"):
        continue
      base = q["nav"]["groundY"] + b.get("groundOffset", 0)
      yield (
        row["id"],
        b.get("parentId", b.get("sourceId")),
        x,
        z,
        base + b.get("minHeight", 0),
        base + b["height"],
        b["ring"],
        b.get("holes", []),
      )


old = []
owners = []


def add(p, id="", key="", y=16, base=3):
  if not p.is_empty and p.area > 1:
    old.append(p)
    owners.append((id, key, y, base))


def moved(r, x, z, scale=1):
  return [(a * scale + x, b * scale + z) for a, b in r]


for b in read(app / "public/mesh/regierungsviertel/lod2-prisms.json")["buildings"]:
  add(
    Polygon(moved(b["ring"], 0, 0, 0.1), [moved(r, 0, 0, 0.1) for r in b["holes"]]),
    "",
    b["id"],
    (b["y0_dm"] + b["h_dm"]) / 10,
    b["y0_dm"] / 10,
  )
for tile, key, x, z, lo, hi, r, h in nav():
  if len(r) >= 3:
    add(
      Polygon(moved(r, x, z), [moved(c, x, z) for c in h if len(c) >= 3]),
      tile,
      key,
      hi,
      lo,
    )
for f in [
  "districtCourtsV229Navigation",
  "hospitalV228Navigation",
  "hospitalArchitectureV308Profile",
  "townhallV227Navigation",
]:
  for site in read(data / (f + ".json"))["sites"]:
    for b in site.get("owners", site.get("navigation", [])):
      if b.get("ring"):
        add(poly(b))
for b in read(data / "prisonsMemorialsV209Navigation.json")["owners"]:
  add(shape(b["geometry"]))
add(poly(read(data / "bundeswehrHospitalV215Navigation.json")))


# Marzahn / Hellersdorf V405 is streamed separately from the V326 manifest.
# A school or place of worship in a residential building shares that body.
# Empty-height records are supporting ground and cannot own a building.
def housing():
  for tile, encoded in read(data / "marzahnHousingV405Drawn.json").items():
    ox, oz = [int(q) * 600 for q in tile.removeprefix("marzahn405-").split("_")]
    raw = base64.b64decode(encoded, validate=True)
    offset = 0
    while offset < len(raw):
      key, height, count = struct.unpack_from("<16sHB", raw, offset)
      offset += 19
      loops = []
      for _ in range(count):
        size, x, z = struct.unpack_from("<Hii", raw, offset)
        offset += 10
        loop = [(ox + x / 100, oz + z / 100)]
        for _ in range(1, size):
          dx, dz = struct.unpack_from("<hh", raw, offset)
          x += dx
          z += dz
          offset += 4
          loop.append((ox + x / 100, oz + z / 100))
        loops.append(loop)
      if height and loops:
        add(
          valid(Polygon(loops[0], loops[1:])),
          tile,
          key.decode("ascii"),
          3 + height / 100,
          3,
        )
    assert offset == len(raw)


housing()
# Check every packet including holes and already dedicated civic and prison bodies.
tree = STRtree(old)
print("Index", len(old), flush=True)


def overlaps(p):
  a = []
  for i in tree.query(p):
    g = valid(old[i])
    area = p.intersection(g).area
    if area > 0.1:
      a.append((area, int(i)))
  return sorted(a, reverse=True)


solids = {}
matched = {}
sheet = {}
registry = {}
tileIDs = collections.defaultdict(dict)
for key, b in buildings.items():
  p = poly(b)
  if p.area < 15:
    continue
  hits = overlaps(p)
  if hits:
    if hits[0][0] / p.area > 0.2 or sum(v for v, i in hits) / p.area > 0.45:
      matched[key] = hits[0][1]
      for area, i in hits:
        tile, owner, hi, base = owners[i]
        if (
          tile
          and owner
          and area / old[i].area > 0.75
          and hi - base > 4
          and not b.get("shared")
        ):
          tileIDs[tile][owner] = power(users[key][0])
    elif key == "w150566434":
      # Havelklinik has one prior pavilion with the same OSM identity.
      # Retain this complete old wing. Fill only its unclaimed complement.
      remaining = p.difference(sh.union_all([valid(old[i]) for _, i in hits]))
      if remaining.area > 15:
        solids[key] = remaining
    continue
  # Avoid creating a second city-centre body over a bespoke landmark whose
  # predecessor was removed from the base map. No point makes a new building.
  x, z = p.centroid.coords[0]
  if -3160 < x < 2300 and -2350 < z < 2710 and key not in ("w26807602", "w26807608"):
    continue
  if b.get("minHeight", 0) > 0 or users[key][0]["type"] == "memorial":
    continue
  if "Scharfenberg" in users[key][0].get("name", ""):
    continue
  solids[key] = p
lod = collections.defaultdict(list)
for f in sorted(w.glob("LoD2_*.zip.json")):
  rec = read(f)
  registry[f.name[:-5]] = rec["sha256"]
  for owner, body in rec["buildings"].items():
    if not body["roof"] or not body["walls"]:
      continue
    key = max(body["ids"], key=body["ids"].get)
    if key not in solids:
      continue
    polys = list(
      parts(
        sh.union_all(
          [
            valid(
              Polygon(
                [q[:2] for q in face[0]], [[q[:2] for q in ring] for ring in face[1:]]
              )
            )
            for face in body["base"]
          ]
        )
      )
    )
    if not polys:
      continue
    ground = sh.union_all(polys)
    if overlaps(ground) or (solids[key].intersection(ground).area < 0.83 * ground.area):
      continue
    lod[key].append((owner, ground, body))
print("Matched", len(matched), "New", len(solids), "LoD", len(lod), flush=True)


# The wire unit is cm. Retain the millimetre precision of surveyed corners:
# reducing these to whole cm can fold a narrow recess back across a wall.
def cm(value):
  mm = round(value * 1000)
  return mm // 10 if mm % 10 == 0 else mm / 10


def ring2(r, x, z):
  return [[cm(a - x), cm(b - z)] for a, b, *_ in list(r.coords)[:-1]]


def package(p, x, z):
  return [ring2(r, x, z) for r in [p.exterior, *p.interiors]]


def native(p):
  # The centre of each one-metre native cell must be inside the actual
  # outline. Preserve interior gardens and atria as independent hole rings.
  x, z, a, c = p.bounds
  out = []
  if a - x > 600 or c - z > 600:
    return []
  X, Z = np.meshgrid(
    np.arange(math.floor(x), math.ceil(a)), np.arange(math.floor(z), math.ceil(c))
  )
  mask = sh.contains_xy(p, X + 0.5, Z + 0.5)
  u, v = X[mask], Z[mask]
  if not len(u):
    return []
  for g in parts(sh.coverage_union_all(sh.box(u, v, u + 1, v + 1))):
    out.append(g.simplify(0))
  return out


def faces(items, x, z, zero):
  return [
    [[[cm(u - x), cm(v - z), cm(h - zero)] for u, v, h in ring[:-1]] for ring in face]
    for face in items
  ]


def zone(p):
  x, z = p.centroid.coords[0]
  return (math.floor(x / 800), math.floor(z / 800))


groups = collections.defaultdict(list)
tracking = {}
edges = collections.defaultdict(list)
claimed = []
claims = STRtree([])
latest = 0


def occupied(p):
  if any(claimed[i].intersection(p).area > 0.1 for i in claims.query(p)):
    return True
  return any(q.intersects(p) and q.intersection(p).area > 0.1 for q in claimed[latest:])


def commit(p):
  global latest, claims
  claimed.append(p)
  if len(claimed) - latest >= 32:
    claims = STRtree(claimed)
    latest = len(claimed)


def finish(b):
  if b.get("kind") in [
    "church",
    "chapel",
    "mosque",
    "synagogue",
    "temple",
    "cathedral",
  ]:
    return 4
  if b.get("shared"):
    return 5
  if b.get("kind") in ["sports_hall", "sports_centre", "gymnasium"]:
    return 6
  kind = users[b["id"]][0]["type"]
  return (
    1
    if kind == "hospital"
    else 2
    if kind in ("court", "prison")
    else 4
    if kind in ("church", "mosque", "synagogue", "buddhist", "faith")
    and b.get("kind") in ("religious", "place_of_worship")
    else 3
  )


def parsePaint(b, key):
  v = b.get(key, "")
  if re.fullmatch("#[a-fA-F0-9]{6}", v or ""):
    return int(v[1:], 16)
  return {
    "brick": 0xA6624D,
    "red": 0xB7624B,
    "white": 0xECE9DF,
    "grey": 0x959995,
    "beige": 0xE2CEB2,
    "brown": 0x92654D,
    "yellow": 0xE7D1A1,
    "green": 0x759584,
  }.get(v, 0)


def emit(key, p, y, who, sheets=None, base=None):
  p = sh.set_precision(p, 0.001)
  if p.is_empty or occupied(p):
    return False
  card = native(p)
  if not card:
    return False
  b = buildings[key]
  i, j = zone(p)
  x, z = 800 * i, 800 * j
  family = finish(b)
  h = max(3, min(147, y))
  sur = [
    who,
    family,
    round(h * 100),
    parsePaint(b, "color"),
    parsePaint(b, "roofColor"),
    [package(q, x, z) for q in parts(p)],
    [package(q, x, z) for q in card],
  ]
  if sheets:
    sur.extend([faces(sheets["walls"], x, z, base), faces(sheets["roof"], x, z, base)])
  groups[i, j].append(sur)
  tracking.setdefault(key, (i, j, h, who))
  edges[i, j].append(p.bounds)
  commit(p)
  return True


estimates = 0
for key, p in sorted(
  solids.items(), key=lambda row: (row[0] not in lod, -row[1].area, row[0])
):
  b = buildings[key]
  rows = lod[key]
  if rows and sh.union_all([r[1] for r in rows]).intersection(p).area / p.area > 0.70:
    for owner, g, s in rows:
      zero = min(v[2] for f in s["base"] for ring in f for v in ring)
      high = max(v[2] for f in s["roof"] for ring in f for v in ring) - zero
      if 3 < high < 147:
        emit(key, g, high, owner, s, zero)
  if key in tracking:
    continue
  measured = b.get("height") or 0
  fallback = ((b.get("levels") or 0) * 3.3 + (b.get("roofHeight") or 0)) or [
    9,
    15,
    12,
    10,
    14,
    12,
    7,
  ][finish(b)]
  if emit(key, p, measured or fallback, key) and not measured:
    estimates += 1
print(
  "New sites with geometry",
  len(tracking),
  "Measured sheets",
  sum(len(r) > 7 for g in groups.values() for r in g),
  "estimated",
  estimates,
  flush=True,
)

# Retain original ground on all overlapping parcels, including previously
# published gardens. Fill only missing areas, without covering actual yards.
footprints = [
  poly(f) for f in read(city / "manifest.json")["footprint"] if len(f["ring"]) > 2
]
soil = STRtree(footprints)
pads = collections.defaultdict(list)
paved = []
seen = set()


def pad(g, i, j, kind):
  if g.is_empty:
    return
  cuts = [footprints[t] for t in soil.query(g, predicate="intersects")]
  cuts.extend(q for q in paved if g.intersects(q))
  if cuts:
    g = g.difference(sh.union_all(cuts))
  if g.is_empty:
    return
  for q in parts(sh.set_precision(g, 0.001)):
    if q.area < 2:
      continue
    pads[i, j].append([kind, package(q, 800 * i, 800 * j)])
    edges[i, j].append(q.bounds)
    paved.append(q)


for s in sites:
  ids = [b["id"] for b in s["buildings"] if b["id"] in tracking]
  if not ids:
    continue
  for c in ([s["campus"]] if "campus" in s else []) + s.get("campusParts", []):
    g = poly(c)
    if g.wkb in seen or g.area > 180000:
      continue
    seen.add(g.wkb)
    close = [k for k in ids if solids[k].intersects(g)]
    if close:
      pad(g, *tracking[close[0]][:2], 1)
for k, (i, j, h, _) in tracking.items():
  pad(solids[k].buffer(1.6, join_style="mitre"), i, j, 0)


def host(i, j):
  return f"civic406-{i}_{j}"


banks = []
hosts = []
sizes = []
load = 0
prev = None
for i, j in sorted(groups, key=lambda key: (key[0] // 10, key[1] // 10, key)):
  payload = dump([800 * i, 800 * j, groups[i, j], pads[i, j]])
  packed = base64.b64encode(gzip.compress(payload, compresslevel=9, mtime=0)).decode()
  region = i // 10, j // 10
  if region != prev or load + len(packed) > 149000:
    banks.append({})
    load = 0
    prev = region
  bounds = edges[i, j]
  hosts.append(
    [
      i,
      j,
      math.floor(min(b[0] for b in bounds)) - 1,
      math.floor(min(b[1] for b in bounds)) - 1,
      math.ceil(max(b[2] for b in bounds)) + 1,
      math.ceil(max(b[3] for b in bounds)) + 1,
      len(banks) - 1,
    ]
  )
  banks[-1][host(i, j)] = packed
  load += len(packed)
  sizes.append(len(payload))
(data / "civicHostsV406.json").write_bytes(dump(hosts) + b"\n")
imports = []
for i, bank in enumerate(banks):
  f = f"institutionsV406{i:02d}.json"
  (data / f).write_bytes(dump(bank) + b"\n")
  imports.append(f'  () => import("./data/{f}"),')
for p in data.glob("institutionsV406??.json"):
  if int(p.stem[-2:]) >= len(banks):
    p.unlink()
(app / "src/civicBanksV406.ts").write_text(
  "// Generated by pack_institutions_v406.py. Separate lazy geographic modules.\nexport const civicBanksV406: (() => Promise<{default:Record<string,string>}>)[] = [\n"
  + "\n".join(imports)
  + "\n];\n"
)


def slug(name):
  norm = unicodedata.normalize("NFKD", name).lower().replace("ß", "ss")
  return re.sub("[^a-z0-9]+", "-", re.sub("[\u0300-\u036f]", "", norm)).strip("-")


# Higher-detail views have priority. Do not mark their dedicated stream owners
# as optional by registering a legacy building under the same name.
dedicated = {
  "Nathanaelkirche",
  "Immanuelkirche",
  "Rosenkranz-Basilika",
  "Advent-Kirche",
  "Hoffnungskirche",
  "Königin-Luise-Gedächtniskirche",
  "Sankt Johannes Basilika",
  "Synagoge Rykestraße",
  "Vivantes Klinikum Am Urban",
}
names = {slug(n) for n in dedicated}
views = []
counts = {}
records = {}


def main(s, k):
  b = buildings[k]
  weight = 0.1 if b.get("kind") in ["sports_hall", "gymnasium", "garage", "shed"] else 1
  g = poly(b)
  return weight * g.area / (1 + g.distance(sh.Point(s["x"], s["z"])) / 55)


for s in sorted(sites, key=power):
  if s["type"] == "memorial":
    continue
  name = s.get("name", "").strip()
  stat = counts.setdefault(s["type"], collections.Counter())
  stat["sites"] += 1
  keys = [b["id"] for b in s["buildings"] if b["id"] in tracking or b["id"] in matched]
  if not keys:
    continue
  stat["matchedSites"] += 1
  if any(k in tracking for k in keys):
    stat["withAdditions"] += 1
  if not name or "Scharfenberg" in name:
    continue
  if name in dedicated:
    continue
  if s["id"] == "w167575115":
    name += " · Grundbuchamt"
  if s["id"] == "w32334710":
    name += " · Mandrellaplatz 6"
  if slug(name) in names:
    where = s.get("street") or ", ".join(s.get("schoolCodes", [])) or s["id"]
    name = (name + " · " + where + " " + str(s.get("number", ""))).strip()
  if (
    not slug(name)
    or slug(name) in names
    or name in ("__proto__", "constructor", "prototype")
  ):
    continue
  k = max(keys, key=lambda k: main(s, k))
  g = poly(buildings[k])
  if k in tracking:
    i, j, h, who = tracking[k]
    tile = host(i, j)
    y = 3 + 0.48 * h
  else:
    idx = matched[k]
    tile, who, hi, base = owners[idx]
    y = (hi + base) * 0.5
    h = hi - base
  x, z = g.centroid.coords[0]
  a, c, d, e = g.bounds
  if not (-38613 < x < 33741 and -22272 < z < 24839):
    continue
  names.add(slug(name))
  views.append(
    [
      name,
      round(x, 1),
      round(z, 1),
      round(y, 1),
      round(max(46, min(295, 1.3 * max(d - a, e - c, h)))),
      tile,
    ]
  )
  if s["id"] == "w700483283":
    views[-1][1:5] = [4658, -630, 16, 268]
  records[s["id"]] = [name, k, who, tile]
  stat["views"] += 1
(data / "institutionViewsV406.json").write_bytes(dump(views) + b"\n")
report = dict(
  surveySHA256=sha(raw),
  LoD2=registry,
  sites=counts,
  views=len(views),
  geometries=len(buildings),
  retained=len(matched),
  newFootprints=len(tracking),
  newBodies=sum(map(len, groups.values())),
  officialBodies=sum(len(r) > 7 for g in groups.values() for r in g),
  estimatedHeights=estimates,
  hosts=len(hosts),
  newGroundParts=sum(map(len, pads.values())),
  banks=len(banks),
  maxDecodedBytes=max(sizes),
  maxBankBytes=max(map(lambda b: len(dump(b)), banks)),
)
print({k: v for k, v in report.items() if k != "LoD2"}, flush=True)
print(
  "retained",
  collections.Counter(k.split("-")[0] for k in tileIDs).most_common(10),
  sum(map(len, tileIDs.values())),
  flush=True,
)
print(
  "new",
  [v[:2] for v in views if v[-1].startswith("civic406-") and "Gymnasium" in v[0]][:10],
  flush=True,
)
report["cameraOwners"] = records
(root / "geo_data/regierungsviertel/institutions-geometry-v406.json").write_bytes(
  dump(report) + b"\n"
)
