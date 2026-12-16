"""Rebuild the Schulfarm exterior packet offline with Python, shapely>=2.1, numpy, pyproj and osmium.

Pass the directory containing the Berlin LoD2 archives (381_5825, 381_5826),
plus DGM1 and bDOM (380_5826 and 380_5824), then Geofabrik's berlin-261215.osm.pbf. All coordinates in ETRS89 / UTM 33N.
"""

import hashlib
import json
import math
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import numpy as np
import osmium
import shapely as s
from pyproj import Transformer

DATA = Path(__file__).resolve().parents[1] / "src/app/src/data"
ORIGIN = (-8400, -6200)
ISLAND = s.Polygon(
  json.loads((DATA / "westLakesV194Navigation.json").read_text())["drawn"][0][
    "polygons"
  ][0][7]
)
# LoD2 identifiers are pinned to avoid importing nearby unrelated buildings.
SCHOOLS = {
  "26Dd": "Altes Schulhaus",
  "24Xs": "Neues Schulhaus",
  "2ARM": "Schultrakt",
  "1xg6": "Haus der Künste",
  "1ygo": "Sporthalle",
  "1w3b": "Schultrakt West",
  "1v5M": "Haus 1",
  "26pT": "Haus 2",
  "271P": "Haus 3",
  "2Edg": "Freizeithaus",
  "25GT": "Haus 5",
  "2GFy": "Haus 6",
  "27VN": "Haus 7",
}
SOURCE = "https://gdi.berlin.de/data/a_lod2/atom/"
OSM = "https://download.geofabrik.de/europe/germany/berlin-261215.osm.pbf"


def digest(path):
  with path.open("rb") as file:
    return hashlib.file_digest(file, "sha256").hexdigest()


class Paths(osmium.SimpleHandler):
  def __init__(self):
    super().__init__()
    self.nodes = {}
    self.to_utm = Transformer.from_crs(4326, 25833, always_xy=True).transform
    self.ways = []

  def node(self, n):
    if 13.23 < n.location.lon < 13.27 and 52.56 < n.location.lat < 52.61:
      x, y = self.to_utm(n.location.lon, n.location.lat)
      self.nodes[n.id] = (round(x - 389500, 3), round(5820000 - y, 3))

  def way(self, w):
    if "highway" in w.tags or "building" in w.tags or w.tags.get("leisure") == "pitch":
      if all(p.ref in self.nodes for p in w.nodes):
        self.ways.append((w.id, dict(w.tags), [self.nodes[p.ref] for p in w.nodes]))


def faces(part, kind):
  for p in part.findall(".//{*}" + kind + "Surface//{*}Polygon"):
    yield [
      np.fromstring(a.text, sep=" ").reshape(-1, 3) for a in p.findall(".//{*}posList")
    ]


def xz(x, z):
  return [round(1000 * (x - ORIGIN[0])), round(1000 * (z - ORIGIN[1]))]


def block_runs(footprint, roofs):
  """Sample each real inclined roof at cell centres. Combine adjacent equal tops."""
  left, top, right, bottom = footprint.bounds
  runs = []
  for z in range(math.floor(top), math.ceil(bottom)):
    for x in range(math.floor(left), math.ceil(right)):
      p = s.Point(x + 0.5, z + 0.5)
      if not footprint.covers(p):
        continue
      h = []
      for shape, plane in roofs:
        if shape.covers(p):
          h.append(np.dot(plane, [x + 0.5, z + 0.5, 1]))
      if not h:
        continue
      height = max(1, round(max(h)))
      a, b = x - ORIGIN[0], z - ORIGIN[1]
      if (
        runs
        and runs[-1][1] == b
        and runs[-1][3] == height
        and runs[-1][0] + runs[-1][2] == a
      ):
        runs[-1][2] += 1
      else:
        runs.append([a, b, 1, height])
  assert runs
  return runs


def campus(archives):
  parts = []
  for archive in archives:
    with zipfile.ZipFile(archive) as file:
      root = ET.fromstring(file.read(file.namelist()[0]))
    for building in root.findall(".//{*}Building"):
      owner = building.attrib["{http://www.opengis.net/gml}id"]
      code = owner[-4:]
      if owner != "DEBE12YYJ000" + code or code not in SCHOOLS:
        continue
      for index, part in enumerate(
        building.findall(".//{*}BuildingPart") or [building]
      ):
        grounds = list(faces(part, "Ground"))
        assert len(grounds) == 1
        rings = [
          [(float(x - 389500), float(5820000 - y)) for x, y, _ in ring[:-1]]
          for ring in grounds[0]
        ]
        shape = s.Polygon(rings[0], rings[1:])
        assert ISLAND.covers(shape)
        base = grounds[0][0][0, 2]
        raw = np.vstack([q[0] for q in faces(part, "Roof")])[:, 2] - base
        # Several identical flat residence wings register at canopy height,
        # e.g. 25.9 m vs 6.8 m. Keep their plan; label the vertical estimates.
        estimated = bool(raw.max() > 13)
        limit = 6.55 if code in ("271P", "25GT", "2GFy", "26pT") else 8.3
        vertices = {}
        roof = []
        walls = []
        planes = []
        for kind, idx in (("Wall", walls), ("Roof", roof)):
          for face in faces(part, kind):
            projected = []
            lookup = {}
            for ring in face:
              axis = (
                2 if kind == "Roof" else int(np.argmin(np.ptp(face[0][:, :2], axis=0)))
              )
              uv = []
              for point in ring[:-1]:
                x, y, h = point
                u = tuple(np.delete(point, axis))
                uv.append(u)
                px, pz = xz(x - 389500, 5820000 - y)
                dy = h - base
                if estimated and dy > 0:
                  dy = min(dy, limit)
                vertex = (px, round(float(dy) * 1000), pz)
                lookup[u] = vertices.setdefault(vertex, len(vertices))
              projected.append(uv)
            polygon = s.Polygon(projected[0], projected[1:])
            for triangle in s.constrained_delaunay_triangles(polygon).geoms:
              corners = list(triangle.exterior.coords)[:3]
              idx.extend(lookup[v] for v in corners)
              if kind == "Roof":
                xyz = np.array(list(vertices))[idx[-3:]] / 1000
                xy = xyz[:, [0, 2]] + ORIGIN
                planes.append(
                  (s.Polygon(xy), np.linalg.solve(np.c_[xy, np.ones(3)], xyz[:, 1]))
                )
        parts.append(
          dict(
            id=owner,
            part=index,
            name=SCHOOLS[code],
            estimated=estimated,
            rings=[[xz(x, z) for x, z in r] for r in rings],
            vertices=list(vertices),
            roof=roof,
            walls=walls,
            runs=block_runs(shape, planes),
          )
        )
  assert len({p["id"] for p in parts}) == len(SCHOOLS)
  return parts


def grounds(ways, buildings):
  areas = [[], [], []]
  refs = []
  for key, tags, coords in ways:
    road = tags.get("highway")
    if road in ("footway", "service", "track", "path"):
      width = {"footway": 1.8, "service": 3.6, "track": 2.65, "path": 1.3}[road]
      profile = s.LineString(coords).buffer(width / 2, quad_segs=3)
      category = 0 if road in ("service", "track") else 1
    elif tags.get("leisure") == "pitch":
      profile = s.Polygon(coords)
      category = 2
    else:
      continue
    if not profile.intersects(ISLAND):
      continue
    refs.append(key)
    areas[category].append(profile)
  free = ISLAND.buffer(-2).difference(
    s.union_all([s.Polygon(np.array(b["rings"][0]) / 1000 + ORIGIN) for b in buildings])
  )
  layers = []
  for outlines in areas:
    g = s.union_all(outlines).intersection(free)
    free = free.difference(g)
    vertices = {}
    indices = []
    for t in s.constrained_delaunay_triangles(g).geoms:
      if t.area < 0.00001:
        continue
      for x, z in t.exterior.coords[:3]:
        p = tuple(xz(x, z))
        indices.append(vertices.setdefault(p, len(vertices)))
    layers.append(dict(vertices=list(vertices), indices=indices))
  return sorted(refs), layers


def canopy(folder, ways, buildings):
  """Sample bDOM - DGM1 local peaks, not individual surveyed trunk locations."""
  avoid = [
    s.Polygon(np.array(b["rings"][0]) / 1000 + ORIGIN).buffer(4) for b in buildings
  ]
  for _, tags, coords in ways:
    if "building" in tags or tags.get("leisure") == "pitch":
      if len(coords) >= 4:
        avoid.append(s.Polygon(coords).buffer(4))
    elif "highway" in tags and len(coords) >= 2:
      avoid.append(s.LineString(coords).buffer(3.2))
  valid = ISLAND.buffer(-4).difference(s.union_all(avoid))
  s.prepare(valid)
  peaks = []
  receipts = {}
  for north in (5824, 5826):
    name = f"380_{north}.zip"
    raster = []
    for kind, prefix, width, at in [("bdom", "", 29, 21), ("dgm1", "DGM1_", 30, 23)]:
      path = folder / (prefix + name)
      receipts["https://gdi.berlin.de/data/" + kind + "/atom/" + path.name] = digest(
        path
      )
      with zipfile.ZipFile(path) as archive:
        raw = archive.read(archive.namelist()[0])
      assert len(raw) == width * 4000000
      values = np.ndarray(
        (2000, 2000), dtype="S5", buffer=raw, offset=at, strides=(2000 * width, width)
      )
      raster.append((values if prefix else values[::-1]).astype(np.float32))
      del raw, values
    height = raster[0] - raster[1]
    z0 = 5820000 - 1000 * north
    for row in range(max(6, 5556 + z0), min(1994, 6559 + z0), 9):
      for col in range(790, 1350, 9):
        block = height[row : row + 9, col : col + 9]
        r, c = np.unravel_index(block.argmax(), block.shape)
        y, x = int(row + r), int(col + c)
        h = float(height[y, x])
        if not 6 < h < 36 or height[y - 4 : y + 5, x - 4 : x + 5].max() > h:
          continue
        u, v = x - 9499.5, z0 - y - 0.5
        if not s.contains_xy(valid, u, v):
          continue
        leaves = int((height[y - 4 : y + 5, x - 4 : x + 5] > h * 0.57).sum())
        if leaves >= 24:
          peaks.append([u, v, round(h, 2), round(math.sqrt(leaves / math.pi), 2)])
  crowns = []
  for x, z, h, r in sorted(peaks, key=lambda item: -item[2]):
    u, v = x - ORIGIN[0], z - ORIGIN[1]
    if all((u - p[0]) ** 2 + (v - p[1]) ** 2 > 7**2 for p in crowns):
      crowns.append([u, v, h, r, 3.01, 3.01])
  return crowns, receipts


def build(folder, osm_path, ways):
  archives = [folder / ("LoD2_381_" + n + ".zip") for n in ("5825", "5826")]
  buildings = campus(archives)
  refs, layers = grounds(ways, buildings)
  crowns, receipts = canopy(folder, ways, buildings)
  dry = [xz(x, z) for x, z in ISLAND.buffer(-2).simplify(0.05).exterior.coords[:-1]]
  packet = dict(
    origin=ORIGIN,
    buildings=buildings,
    paths=layers,
    crowns=crowns,
    dry=dry,
    sources={
      **receipts,
      **{SOURCE + p.name: digest(p) for p in archives},
      OSM: digest(osm_path),
    },
    credits="Geoportal Berlin LoD2. © OpenStreetMap contributors (ODbL 1.0).",
    osmWays=refs,
  )
  (DATA / "scharfenbergV405.json").write_text(
    json.dumps(packet, separators=(",", ":"), ensure_ascii=False) + "\n"
  )
  print(len(buildings), "parts,", len(refs), "mapped ways")


if __name__ == "__main__":
  paths = Paths()
  paths.apply_file(sys.argv[2])
  build(Path(sys.argv[1]), Path(sys.argv[2]), paths.ways)
