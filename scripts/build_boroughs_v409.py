"""Step 10. Berlin neighbourhood streetscape recipes, see docs/boroughs-v409.md."""

from __future__ import annotations

import argparse
import base64
import collections
import gzip
import hashlib
import json
import math
from pathlib import Path

import osmium as o
import shapely as s
from pyproj import Transformer
from shapely import LineString, Point, Polygon, STRtree
from shapely.affinity import affine_transform

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/app/src/data"
CORE = ROOT / "src/app/public/mesh/regierungsviertel"
STREAM = ROOT / "src/app/public/mesh/surrounding-berlin-v159"
EXTRACT = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
PROJECT = Transformer.from_crs(4326, 25833, always_xy=True).transform
INTEREST = [
  ("barrier", "hedge"),
  ("natural", "shrub"),
  ("man_made", "planter"),
  ("advertising", "column"),
  ("barrier", "planter"),
  ("man_made", "water_well"),
  ("amenity", "bicycle_parking"),
  ("barrier", "wall"),
  ("barrier", "fence"),
  ("landuse", "allotments"),
  ("landuse", "cemetery"),
  ("leisure", "playground"),
  ("tourism", "zoo"),
  ("amenity", "grave_yard"),
  ("landuse", "military"),
  ("leisure", "garden"),
  ("natural", "water"),
]
CYCLE = "bicycle_parking"
NAMES = ["Hedge", "Column", "Pump", "Shrub", "Bike", "Wall", "Railing", "Planter"]
STEP = 768
ALLOWED = {
  "ad": "8679ed3e824220ea10ac207cb29ac9219fb87b29409ee18c92e81e4f32cba6e0",
  "alkis": "2df9d4fc6a881a6208b6584ef9c50888809fc464d5bfc82bf6d9fbc013a70f67",
}


def survey(folder: Path, key: str) -> dict:
  sheet = read(folder / f"{key}.geojson")
  # GeoServer adds a request timestamp even when every feature is identical.
  if hashlib.sha256(compact(sheet["features"])).hexdigest() != ALLOWED[key]:
    raise ValueError(f"{key} feature selection changed")
  return sheet


def read(path: Path) -> dict:
  return json.loads(path.read_bytes())


def compact(value: object) -> bytes:
  return json.dumps(value, separators=(",", ":"), ensure_ascii=False).encode()


def encode(value: object) -> str:
  return base64.b64encode(gzip.compress(compact(value), mtime=0)).decode()


def grid(source: dict) -> dict:
  return {
    feature["properties"]["nam"]: affine_transform(
      s.geometry.shape(feature["geometry"]), [1, 0, 0, -1, -389500, 5820000]
    )
    for feature in source["features"]
    if feature["properties"]["sch"][:8] in ("11000001", "11000002", "11000003")
    or feature["properties"]["nam"] in ("Schöneberg", "Steglitz")
  }


def meters(v: str | None, default: float) -> float:
  try:
    return float((v or "").removesuffix("m").replace(",", "."))
  except ValueError:
    return default


def classify(t: dict, point: bool, area: bool) -> str | None:
  if area and (
    t.get("landuse") in ("allotments", "cemetery", "military")
    or t.get("amenity") == "grave_yard"
    or t.get("leisure") == "playground"
    or t.get("tourism") == "zoo"
    or t.get("natural") == "water"
  ):
    return "protect"
  if (
    t.get("layer", "0") != "0"
    or t.get("level", "0") != "0"
    or t.get("indoor", "no") != "no"
    or t.get("access") in ("no", "private")
    or t.get("location") in ("underground", "indoor", "roof")
    or t.get("bridge", "no") != "no"
    or t.get("tunnel", "no") != "no"
    or t.get("construction")
    or t.get("disused") == "yes"
  ):
    return None
  if point:
    if t.get("advertising") == "column":
      return "Column"
    if t.get("man_made") == "water_well" and t.get("pump") == "manual":
      return "Pump"
    if t.get("natural") == "shrub":
      return "Shrub"
    if t.get("man_made") == "planter" or t.get("barrier") == "planter":
      return "Planter"
  elif (
    area
    and t.get("amenity") == CYCLE
    and t.get(CYCLE) == "stands"
    and t.get("covered") != "yes"
  ):
    return "Bike"
  elif t.get("area") != "yes":
    if t.get("barrier") == "hedge":
      return "Hedge"
    if t.get("barrier") == "wall" and t.get("material", t.get("wall")) in (
      "brick",
      "sandstone",
      "stone",
      "masonry",
      "red_brick",
    ):
      return "Wall"
    if t.get("barrier") == "fence" and t.get("fence_type") in (
      "metal_bars",
      "wrought_iron",
      "decorative",
      "railing",
      "bars",
    ):
      return "Railing"
  return None


def records(pbf: Path, area: s.Geometry, destination: Path) -> None:
  with pbf.open("rb") as f:
    if hashlib.file_digest(f, "sha256").hexdigest() != EXTRACT:
      raise ValueError("OSM extract SHA-256")
  s.prepare(area)
  rows = []
  for w in (
    o.FileProcessor(str(pbf), o.osm.NODE | o.osm.WAY)
    .with_locations()
    .with_filter(
      o.filter.TagFilter(
        *INTEREST,
        ("highway", "footway"),
        ("highway", "path"),
        ("highway", "cycleway"),
        ("highway", "service"),
        ("highway", "pedestrian"),
        ("highway", "steps"),
        ("highway", "residential"),
        ("barrier", "gate"),
        ("barrier", "entrance"),
      )
    )
  ):
    point = w.is_node()
    if not point and (len(w.nodes) < 2 or not w.nodes[0].location.valid()):
      continue
    t = dict(w.tags)
    kind = classify(t, point, not point and w.is_closed())
    if not kind:
      if point and t.get("barrier") in ("gate", "entrance"):
        kind = "gate"
      elif (
        not point
        and t.get("highway")
        and t.get("layer", "0") == "0"
        and t.get("tunnel", "no") == "no"
      ):
        kind = "path"
      else:
        continue
    pts = [w] if point else w.nodes
    if not all(p.location.valid() for p in pts):
      continue
    x, y = PROJECT(*zip(*[(p.lon, p.lat) for p in pts]))
    coords = [(round(a - 389500, 2), round(5820000 - b, 2)) for a, b in zip(x, y)]
    geom = Point(*coords[0]) if point else LineString(coords)
    if not area.intersects(geom):
      continue
    rows.append([kind, w.id, coords, {} if kind in ("protect", "path", "gate") else t])
  destination.write_bytes(gzip.compress(compact(rows), mtime=0))


def polygon(owner: dict, scale: float = 1.0, x: float = 0, z: float = 0) -> s.Geometry:
  p = Polygon(owner["ring"], owner["holes"])
  if scale != 1 or x or z:
    p = affine_transform(p, [scale, 0, 0, scale, x, z])
  return p if p.is_valid else p.buffer(0)


class StreetGround:
  """Screen the shipped dry area and both navigation variants, with no change to them."""

  def __init__(self, region: s.Geometry, rows: list):
    manifest = read(STREAM / "manifest.json")
    self.core = polygon(read(DATA / "surroundingCityScope.json")["core"])
    self.coverage = s.union_all(
      [self.core]
      + [
        polygon(o)
        for o in manifest["footprint"]
        if region.intersects(s.box(*Polygon(o["ring"]).bounds))
      ]
    )
    s.prepare(self.coverage)
    s.prepare(self.core)
    self.terrain = read(CORE / "ground-context.json")
    small = [Point(*pts[0]).buffer(0.65) for kind, _, pts, _t in rows if kind == "gate"]
    small.extend(LineString(pts) for kind, _, pts, _t in rows if kind == "path")
    small.extend(
      s.make_valid(Polygon(pts))
      for kind, _, pts, _t in rows
      if kind == "protect" and len(pts) >= 4
    )
    for packet in sorted((DATA / "kollwitzStreetFurnitureV381").glob("drawn*.json")):
      small.extend(Point(x, z).buffer(4) for _id, x, z, *_ in read(packet)["columns"])
    small.extend(
      polygon(b, 0.1)
      for b in read(CORE / "lod2-prisms.json")["buildings"]
      if len(b["ring"]) >= 3
    )
    for file in sorted((DATA / "altMitteV169Navigation").glob("packet-00[12].json")):
      small.extend(polygon(b) for b in read(file) if len(b["ring"]) >= 3)
    vox = read(CORE / "minecraft-voxels.json")
    for iz, rr in enumerate(vox["building_rows"]):
      z = (iz + vox["grid"]["min_z_idx"]) * vox["cell_m"]
      for ix, n, *_ in rr:
        x = (ix + vox["grid"]["min_x_idx"]) * vox["cell_m"]
        small.append(s.box(x, z, x + n * vox["cell_m"], z + vox["cell_m"]))
    surface = read(CORE / "surface-polygons.json")
    for kind in ("water", "roads"):
      for f in surface[kind]:
        if len(f["ring"]) < 3:
          continue
        part = polygon(f, 0.1)
        if part.area > 15000:
          # Subdivide large core street unions for the spatial index.
          x0, z0, x1, z1 = [int(v // 200) for v in part.bounds]
          for gx in range(x0, x1 + 1):
            for gz in range(z0, z1 + 1):
              cut = s.clip_by_rect(
                part,
                200 * gx - 0.001,
                200 * gz - 0.001,
                200 * gx + 200.001,
                200 * gz + 200.001,
              )
              if not cut.is_empty:
                small.append(cut if cut.is_valid else cut.buffer(0))
        else:
          small.append(part if part.is_valid else part.buffer(0))
    s.prepare(region)
    for record in manifest["chunks"]:
      if not region.intersects(s.box(*record["bounds"])):
        continue
      for mode in ("drawn", "minecraft"):
        packet = json.loads(
          gzip.decompress((STREAM / record[mode]["url"]).read_bytes())
        )
        x, _, z = packet["origin"]
        for kind in ("water", "buildings", "bridges", "roads"):
          small.extend(
            polygon(b, x=x, z=z)
            for b in packet["nav"].get(kind, [])
            if len(b["ring"]) >= 3
          )
    self.exclusions = STRtree(small)

  def open(self, shape: s.Geometry, d: float) -> bool:
    return self.coverage.contains(shape.buffer(d)) and not len(
      self.exclusions.query(shape, predicate="dwithin", distance=d)
    )

  def heights(self, x: float, z: float) -> tuple:
    if not self.core.contains(Point(x, z)):
      return 0, 0
    data = self.terrain["ground_height"]
    grid = self.terrain["grid"]
    a = (x / self.terrain["cell_m"] - grid["min_x_idx"]) / data["stride_cells"]
    b = (z / self.terrain["cell_m"] - grid["min_z_idx"]) / data["stride_cells"]

    def sample(i, j):
      col = min(data["cols"] - 1, max(0, i))
      row = min(data["rows"] - 1, max(0, j))
      return data["y_dm"][row * data["cols"] + col]

    i = math.floor(a - 0.5)
    j = math.floor(b - 0.5)
    u, v = a - 0.5 - i, b - 0.5 - j
    drawn = (sample(i, j) * (1 - u) + sample(i + 1, j) * u) * (1 - v) + (
      sample(i, j + 1) * (1 - u) + sample(i + 1, j + 1) * u
    ) * v
    return round(drawn * 10), round(sample(math.floor(a), math.floor(b)) * 10)


def bike_rack(ring: list, tags: dict) -> list:
  # Reject islands, polygons too small for stands and missing capacity evidence.
  area = Polygon(ring)
  n = meters(tags.get("capacity"), 0)
  if not area.is_valid or n < 2 or n > 100 or not n.is_integer():
    return []
  rect = area.minimum_rotated_rectangle
  if not isinstance(rect, Polygon) or area.area < 0.84 * rect.area:
    return []
  edges = list(rect.exterior.coords)
  a, b = max(zip(edges, edges[1:]), key=lambda row: math.dist(*row))
  span = math.dist(a, b)
  width = rect.area / span
  if width < 1.17 or width > 4.5 or span > 40:
    return []
  cx, cz = rect.centroid.coords[0]
  slots = math.ceil(n / 2)
  if not 0.58 <= span / slots <= 2.4:
    return []
  # Every hoop, including its squarer Native reading, must be inside.
  dx, dz = (b[0] - a[0]) / span, (b[1] - a[1]) / span
  for i in range(slots):
    u = span * ((i + 0.5) / slots - 0.5)
    x, z = cx + u * dx, cz + u * dz
    v = LineString([(x - dz * 0.43, z + dx * 0.43), (x + dz * 0.43, z - dx * 0.43)])
    if not area.contains(v.buffer(0.08)):
      return []
  return [
    round(cx * 100),
    round(cz * 100),
    round(dx * span * 100),
    round(dz * span * 100),
    slots,
  ]


def build(rows: list, districts: dict, ground: StreetGround, adverts: dict) -> tuple:
  ads = {
    f["id"]: Point(x - 389500, 5820000 - y)
    for f in adverts["features"]
    for x, y in [f["geometry"]["coordinates"]]
  }
  index = STRtree(list(ads.values()))
  ids = list(ads)
  protected = {
    int(o["id"]) for o in read(DATA / "mitteHeritageV166Source.json")["barriers"]
  }
  protected.update(
    int(o["id"].split("/")[-1])
    for o in read(DATA / "orankeseeV209.json")["features"]
    if "barrier" in o["tags"]
  )
  for area in districts.values():
    s.prepare(area)
  s.prepare(ground.coverage)
  s.prepare(ground.core)
  bins = collections.defaultdict(list)
  records = []
  confirmations = 0
  streets = collections.Counter()
  matched = set()
  for kind, osm, pts, t in rows:
    if kind not in NAMES or (len(pts) > 1 and osm in protected):
      continue
    k = NAMES.index(kind)
    if kind == "Pump" and t.get("network") != "Berliner Straßenbrunnen":
      continue
    if kind == "Railing" and t.get("material") == "wood":
      continue
    profile = 0
    pieces = []
    anchor = None
    ident = None
    if kind in ("Hedge", "Wall", "Railing"):
      mx = {"Hedge": 0.85, "Wall": 0.30, "Railing": 0.14}[kind]
      w = meters(t.get("width"), mx)
      h = meters(t.get("height"), {"Hedge": 1.02, "Wall": 1.68, "Railing": 1.20}[kind])
      if not (0.07 <= w <= 1.7 and 0.44 <= h <= 3.7):
        continue
      material = t.get("material", t.get("wall"))
      if kind == "Wall":
        profile = (
          1
          if material in ("brick", "red_brick")
          else 2
          if material == "sandstone"
          else 0
        )
      if kind == "Railing":
        profile = int(t.get("fence_type") in ("wrought_iron", "decorative"))
      for (a, b), (c, d) in zip(pts, pts[1:]):
        if not 0.32 <= math.hypot(c - a, d - b) <= 150:
          continue
        # The original tangent never spans a mapped entrance. When crossing
        # paths cut a long side, retain its verified open subspans only.
        count = math.ceil(math.hypot(c - a, d - b) / 6)
        for i in range(count):
          ax, az = a + (c - a) * i / count, b + (d - b) * i / count
          ux, uz = a + (c - a) * (i + 1) / count, b + (d - b) * (i + 1) / count
          edge = LineString([(ax, az), (ux, uz)])
          if not ground.open(edge, w / 2 + 0.24):
            continue
          x, z = (ax + ux) / 2, (az + uz) / 2
          if ground.core.contains(Point(ax, az)) != ground.core.contains(Point(ux, uz)):
            continue
          pieces.append(
            (
              x,
              z,
              [
                round(100 * (ux - ax)),
                round(100 * (uz - az)),
                round(w * 100),
                round(h * 100),
                profile,
              ],
            )
          )
    elif kind == "Bike":
      fit = bike_rack(pts, t)
      if not fit or not ground.open(Polygon(pts), 0.09):
        continue
      x, z, dx, dz, slots = fit
      pieces.append((x / 100, z / 100, [dx, dz, slots]))
    else:
      location = Point(*pts[0])
      if kind == "Column":
        close = index.query(location, predicate="dwithin", distance=1.2)
        if len(close) == 1:
          ident = ids[close[0]]
          if ident in matched:
            continue
          location = ads[ident]
          matched.add(ident)
        profile = int(t.get("lit") == "yes")
      if kind == "Pump":
        style = t.get("pump:style", "")
        profile = (
          1
          if style in ("Lauchhammer", "Krause", "Neue Krause")
          else 2
          if style in ("Wolf", "Wolf 2")
          else 3
          if style == "Borsig"
          else 0
        )
      if not ground.open(
        location, {"Column": 0.78, "Pump": 0.6, "Shrub": 0.81, "Planter": 0.68}[kind]
      ):
        continue
      paint = {
        "gray": 0x858F90,
        "grey": 0x858F90,
        "blue": 0x2D6684,
        "red": 0x8E3932,
        "orange": 0xCC6629,
      }.get(t.get("colour"), 0x35412E)
      pieces.append(
        (location.x, location.y, [profile, paint] if kind == "Pump" else [profile])
      )
    touched = set()
    for x, z, detail in pieces:
      loc = Point(x, z)
      district = next((k for k, s in districts.items() if s.covers(loc)), None)
      if not district:
        continue
      ix, iz = math.floor(x / STEP), math.floor(z / STEP)
      owner = f"borough409-{ix}_{iz}"
      draw, native = ground.heights(x, z)
      row = [k, round(x * 100), round(z * 100), draw, native, *detail]
      bins[owner].append(row)
      touched.add(district)
      if anchor is None:
        anchor = (x, z, owner)
      if ident:
        confirmations += 1
    if anchor:
      for district in touched:
        streets[(district, kind)] += 1
      records.append([kind, osm, *anchor, ident, sorted(touched)])
  return bins, records, streets, confirmations


def save(bins: dict, records: list, streets: dict, confirmations: int) -> None:
  bounds = {}
  banks = [{} for _ in range(4)]
  for owner, rows in sorted(bins.items()):
    xx, zz = zip(*((r[1] / 100, r[2] / 100) for r in rows))
    area = (2 if sum(xx) > 0 else 0) + (1 if sum(zz) > 0 else 0)
    bounds[owner] = [
      math.floor(min(xx)) - 22,
      math.floor(min(zz)) - 22,
      math.ceil(max(xx)) + 22,
      math.ceil(max(zz)) + 22,
      area,
    ]
    banks[area][owner] = encode(rows)
  (DATA / "boroughsIndexV409.json").write_bytes(compact(bounds) + b"\n")
  for i, bank in enumerate(banks):
    (DATA / f"boroughsV409Bank{i}.json").write_bytes(compact(bank) + b"\n")
  report = dict(
    entries=len(records),
    kinds=dict(collections.Counter(r[0] for r in records)),
    surveyed_columns=confirmations,
    rows=sum(map(len, bins.values())),
    tiles=len(bins),
    largest=max(map(len, bins.values())),
    bytes=sum(len(compact(bank)) for bank in banks),
    localities={
      name: [streets[name, kind] for kind in NAMES]
      for name in sorted({k for k, v in streets})
    },
  )
  report.update(columns=NAMES, osm_sha256=EXTRACT, wfs_sha256=ALLOWED)
  # One ID per accepted feature. A way can contribute multiple short spans.
  # Each record carries the first accepted anchor and the localities it serves.
  report["lengths_m"] = {
    NAMES[i]: round(
      sum(
        math.hypot(*row[5:7]) for tile in bins.values() for row in tile if row[0] == i
      )
      / 100,
      2,
    )
    for i in (0, 5, 6)
  }
  report["stands"] = sum(
    row[7] for tile in bins.values() for row in tile if row[0] == 4
  )
  print(json.dumps(report, indent=2, ensure_ascii=False), flush=True)
  report["records"] = [
    [kind, oid, round(x * 100) / 100, round(z * 100) / 100, host, city, names]
    for kind, oid, x, z, host, city, names in records
  ]
  (ROOT / "docs/boroughs-v409.json").write_bytes(compact(report) + b"\n")


def main() -> None:
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("extract", type=Path)
  parser.add_argument("folder", type=Path)
  args = parser.parse_args()
  districts = grid(survey(args.folder, "alkis"))
  region = s.union_all(list(districts.values()))
  raw = args.folder / "boroughs-v409-filtered.json.gz"
  records(args.extract, region, raw)
  rows = json.loads(gzip.decompress(raw.read_bytes()))
  ground = StreetGround(region, rows)
  save(*build(rows, districts, ground, survey(args.folder, "ad")))


if __name__ == "__main__":
  main()
