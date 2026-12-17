"""Step 10. Fit new finish details directly to the retained Mitte surfaces."""

from __future__ import annotations

import base64
import gzip
import json
import math
import struct
import subprocess
from collections import Counter
from pathlib import Path

import shapely as sh
from shapely.geometry import LineString, Point, Polygon, box, shape

ROOT = Path(__file__).resolve().parents[1]
GEO = ROOT / "geo_data/regierungsviertel"
DATA = ROOT / "src/app/src/data"
OUT = DATA / "mitteV410.json"


def read(path: Path) -> dict:
  """Support a sparse checkout of the retained evidence files."""
  raw = (
    path.read_bytes()
    if path.exists()
    else subprocess.check_output(
      ["git", "show", "HEAD:" + path.relative_to(ROOT).as_posix()], cwd=ROOT
    )
  )
  return json.loads(gzip.decompress(raw) if path.suffix == ".gz" else raw)


def row(
  kind: int,
  x: float,
  y: float,
  z: float,
  nx: float,
  nz: float,
  w: float,
  h: float,
  offset: float = 1.06,
) -> list:
  """Retain millimetre placement, face normal and independent native offset."""
  return [
    kind,
    *[round(v * 1000) for v in (x, y, z)],
    round(math.atan2(nx, nz) * 1e6),
    *[round(v * 1000) for v in (w, h, offset)],
  ]


def copper(faces: list, site: dict) -> list:
  """Place lights in existing measured copper faces between standing seams."""
  result = []
  for face in faces:
    rings = face["rings"]
    a, b = max(
      ((a, b) for a in rings[0] for b in rings[0]),
      key=lambda v: math.dist(v[0][::2], v[1][::2]),
    )
    if math.dist(a[::2], b[::2]) < 6:
      continue
    nx, _, nz = face["normal"]
    tx, tz = [(b[i] - a[i]) / math.dist(a[::2], b[::2]) for i in [0, 2]]
    polys = [
      [(tx * (x - a[0]) + tz * (z - a[2]), y) for x, y, z in ring] for ring in rings
    ]
    wall = Polygon(polys[0], polys[1:]).buffer(0)
    seams = face["members"]
    native = {round(n[0], 4): n for n in face["nativeMembers"]}
    for j, (p, q) in enumerate(zip(seams, seams[1:])):
      if abs(q[0] - p[0] - 1.3) > 0.02 or j % 5 == 4:
        continue
      # Preserve the measured slopes and setbacks instead of cutting through
      # the eaves. Long upper faces can carry a second row where high enough.
      u = (p[0] + q[0]) / 2
      for y, h in [(25.08, 2.13), (28.26, 1.98)]:
        if not wall.covers(box(u - 0.62, y - h / 2 - 0.14, u + 0.62, y + h / 2 + 0.14)):
          continue
        support = []
        for seam in (p, q):
          key = round(seam[0], 4)
          if key in native:
            r = site["nativeRows"][native[key][7]]
            support.append(
              (r[0] / 1000 + site["origin"][0] - a[0]) * nx
              + (r[2] / 1000 + site["origin"][2] - a[2]) * nz
            )
        if not support:
          continue
        result.append(
          row(1, a[0] + u * tx, y, a[2] + u * tz, nx, nz, 1.12, h, max(support))
        )
  return result


def enrol(data: dict, places: dict) -> None:
  """Build masonry and joinery from surveyed spans and published aperture rhythms."""
  for part in places["schools"][:3] + [places["places"][1]]:
    for f in part["faces"]:
      a, b = f["rings"][0][:2]
      nx, _, nz = f["normal"]
      length = math.dist(a[::2], b[::2])
      x, z = (a[0] + b[0]) / 2, (a[2] + b[2]) / 2
      lo = min(p[1] for p in f["rings"][0])
      hi = min(a[1], b[1])
      if part["owner"] == "OSM-way-98765758":
        for i in f["boxes"]:
          px, py, pz, w, h, *_ = part["boxes"][i]
          if w > 0.2 and h > 10:
            data["bms"].append(row(2, px, py, pz, nx, nz, w, h))
      elif part["owner"] == "DEBE01YYK0000BOt":
        data["soap"].append(row(3, x, lo, z, nx, nz, length, hi - lo))
      elif part["owner"] in ("OSM-way-23991547", "DEBE01YYK00001Eq"):
        data["school"].append(
          row(4 if lo > 4 else 5, x, lo, z, nx, nz, length, hi - lo)
        )


def courtyard() -> tuple[list, set]:
  """Select rails and lights by their exact v250 role, owner and wall sheet."""
  out = []
  ledger = read(GEO / "choriner-v250-evidence.json")
  details = read(DATA / "chorinerV250.json")
  for face, receipt in zip(details["faces"], ledger["faces"], strict=True):
    assert all(face[k] == receipt[k] for k in ("owner", "partId", "sheet"))
    if face["style"] == "zehdenicker7a":
      continue
    x, z = face["a"]
    tx, tz = face["t"]
    nx, nz = face["n"]
    for member, role in zip(face["members"], receipt["roles"], strict=True):
      u, y, w, h, d = [n / 1000 for n in member[:5]]
      if role in ("handrail", "metal-rail") and w >= 0.9:
        kind = 6
      elif role == "continuous-window-ribbon":
        kind = 7
      elif role == "glazing" and w > 0.7 and h > 2:
        kind = 8
      else:
        continue
      out.append(row(kind, x + u * tx + nx * d, y, z + u * tz + nz * d, nx, nz, w, h))
  return out, {r["owner"] for r in ledger["owners"]}


def streets(data: dict, special: set) -> None:
  """Keep earlier nearby windows, split lights and their exact terrain offsets."""
  bounds = {
    "gips": (1900, -971, 2050, -830),
    "soap": (1930, -1145, 1995, -1050),
    "bms": (1215, -949, 1350, -808),
    "courts": (2240, -1360, 2400, -1185),
  }
  source = read(GEO / "north-mitte-fronts-v239-source.json.gz")
  owners = set()
  for f in source["windows"]:
    x, y, z = f["center"]
    if f["owner"] in special or len(f.get("triangles", [])) != 2:
      continue
    nx, _, nz = f["normal"]
    for key, (a, b, c, d) in bounds.items():
      if a < x < c and b < z < d:
        owners.add(f["owner"])
        data[key].append(
          row(
            9,
            x,
            y,
            z,
            nx,
            nz,
            f["width"],
            f["height"],
            f.get("nativeAdditionalOffset", 0.95),
          )
        )
  print(len(owners), "surrounding house owners")


def greens() -> list:
  """Follow OSM gate gaps, footways, masonry, grass and actual street furniture."""
  layout = read(ROOT / "docs/mitte-gips-v410.json")
  terrain = read(ROOT / "src/app/public/mesh/regierungsviertel/ground-context.json")

  def ground(x: float, z: float) -> float:
    h = terrain["ground_height"]
    col = int(
      (x / terrain["cell_m"] - terrain["grid"]["min_x_idx"]) // h["stride_cells"]
    )
    j = int((z / terrain["cell_m"] - terrain["grid"]["min_z_idx"]) // h["stride_cells"])
    return h["y_dm"][j * h["cols"] + col] / 10

  mask = sh.union_all(
    [
      LineString(r).buffer(1.16) if kind == "footway" else Point(r[0]).buffer(1.25)
      for _, kind, r, _ in layout
      if kind in ("gate", "footway")
    ]
  )
  rows = []
  for oid, kind, r, direction in layout:
    x, z = r[0]
    h = ground(x, z)
    if kind == "bench":
      # Preserve the three supports already in the municipal playground source.
      if oid in (7932215945, 7932215946, 9782267128):
        continue
      angle = math.radians(float(direction or (106 if oid == 9782267123 else 164)))
      rows.append(row(10, x, h, z, math.sin(angle), -math.cos(angle), 1.9, 0.86, 0))
    if kind in ("bollard", "waste_basket"):
      rows.append(row(11 if kind == "bollard" else 12, x, h, z, 0, 1, 0.28, 0.8, 0))
    if kind in ("wall", "fence"):
      for a, b in zip(r, r[1:]):
        for line in sh.get_parts(LineString([a, b]).difference(mask)):
          if line.length < 0.28:
            continue
          p, q = line.coords
          nx, nz = (p[1] - q[1]) / line.length, (q[0] - p[0]) / line.length
          n = math.ceil(line.length / 3.6)
          for j in range(n):
            x, z = line.interpolate((j + 0.5) / n, normalized=True).coords[0]
            rows.append(
              row(
                13 if kind == "wall" else 14,
                x,
                ground(x, z),
                z,
                nx,
                nz,
                line.length / n,
                0.6 if kind == "wall" else 1.03,
                0,
              )
            )
  # A few broken clumps of grass, clipped to both existing lawn polygons.
  for f in read(GEO / "gips-koppen-v252-source.json")["features"]:
    if f["properties"].get("osm_way_id") not in ("1065187943", "1065187944"):
      continue
    lawn = shape(f["geometry"]).buffer(-0.75).difference(mask.buffer(0.6))
    for j in range(420):
      x, z = 1913 + (j * 17.84) % 80, -926 + (j * 29.149) % 60
      if lawn.contains(Point(x, z)):
        rows.append(row(15, x, ground(x, z), z, 0, 1, 0.38, 0.16, 0))
  return rows


def build() -> dict:
  """Rebuild the tiny independently decodable sets from the preserved sources."""
  data = {key: [] for key in ("bms", "school", "soap", "courts", "gips")}
  faces = read(GEO / "schools-courts-v274-evidence.json")["sites"][0]
  assert faces["key"] == "metropolitan"
  data["bms"] = copper(
    faces["faces"], read(DATA / "schoolsCourtsV274.json")["sites"][0]
  )
  locations = read(DATA / "schoolsPlacesV205.json")
  enrol(data, locations)
  data["courts"], special = courtyard()
  data["gips"] = greens()
  streets(
    data, special | {b["owner"] for b in locations["schools"] + locations["places"]}
  )
  result = {}
  for key, rows in data.items():
    print(key, len(rows), Counter(r[0] for r in rows))
    raw = json.dumps(rows, separators=(",", ":")).encode()
    result["mitte410-" + key] = base64.b64encode(
      gzip.compress(raw, compresslevel=9, mtime=0)
    ).decode()
  return result


def upper() -> dict:
  """Encode the measured copper envelope for use ahead of the optional school layer."""
  source = read(DATA / "schoolsCourtsV274.json")
  raw = base64.b64decode(source["bmsUpperPositions"])
  # Preserve the exact float coordinates and triangle order. Shared corners
  # repeat often, so pack once with an index for each occurrence.
  corners = list(struct.iter_unpack("<fff", raw))
  keys = list(dict.fromkeys(corners))
  idx = {key: i for i, key in enumerate(keys)}
  assert len(keys) < 256
  packed = b"".join(struct.pack("<fff", *key) for key in keys) + bytes(
    idx[key] for key in corners
  )
  site = source["sites"][0]
  assert site["key"] == "metropolitan"
  cells = []
  for r in site["nativeRows"]:
    if r[3:6] == [2000] * 3 and source["palette"][r[6]] == source["bmsUpperColor"]:
      assert all(i % 1000 == 0 for i in r[:3])
      cells.extend(i // 1000 + 128 for i in r[:3])

  def encode(raw: bytes) -> str:
    return base64.b64encode(gzip.compress(raw, compresslevel=9, mtime=0)).decode()

  return {
    "origin": site["origin"],
    "color": source["bmsUpperColor"],
    "vertices": len(keys),
    "drawn": encode(packed),
    "native": encode(bytes(cells)),
  }


if __name__ == "__main__":
  (DATA / "mitteCopperV410.json").write_text(json.dumps(upper(), indent=2) + "\n")
  OUT.write_text(json.dumps(build(), indent=2) + "\n")
