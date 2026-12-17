"""Build the Tegel nature packets from EPSG:25833 city rasters and OSM.

Requires osmium, pyproj, NumPy and Shapely 2.1. The source manifest and the
coordinate convention are documented in docs/tegel-v406.md.
"""

import argparse
import base64
import gzip
import hashlib
import json
import zipfile
from collections import defaultdict
from collections.abc import Iterator
from pathlib import Path

import numpy as np
import osmium
import shapely as s
from pyproj import Transformer
from shapely.affinity import translate


def roads(pbf: Path, output: Path) -> None:
  tr = Transformer.from_crs(4326, 25833, always_xy=True)
  result = []
  bounds = s.box(-10100, -12000, 150, -5870)
  for way in (
    osmium.FileProcessor(str(pbf))
    .with_locations()
    .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
  ):
    if len(way.nodes) < 2:
      continue
    pt = way.nodes[0].location
    if not pt.valid() or not (13.11 < pt.lon < 13.42 and 52.56 < pt.lat < 52.68):
      continue
    kind = ""
    w = 0
    if "building" in way.tags and way.is_closed():
      kind = "roof"
    elif way.tags.get("natural") == "water" and way.is_closed():
      kind = "lake"
    elif way.tags.get("waterway") in ("stream", "ditch", "drain", "river"):
      kind = "brook"
      w = 1.3 if way.tags["waterway"] in ("stream", "river") else 0.55
    elif "highway" in way.tags:
      h = way.tags["highway"]
      if h in ("construction", "proposed") or way.tags.get("tunnel") == "yes":
        continue
      kind = (
        "trail"
        if h
        in ("path", "footway", "track", "service", "cycleway", "bridleway", "steps")
        and way.tags.get("access") not in ("private", "no")
        else "mask"
      )
      w = 1.75 if h in ("service", "track") else 1 if kind == "trail" else 2.5
      if way.tags.get("bridge", "no") != "no":
        kind = "mask"
    else:
      continue
    coords = [(n.lon, n.lat) for n in way.nodes if n.location.valid()]
    if len(coords) < 2:
      continue
    x, y = tr.transform(*zip(*coords))
    pts = np.round(np.array([np.array(x) - 389500, 5820000 - np.array(y)]).T, 2)
    if not s.LineString(pts).intersects(bounds):
      continue
    result.append([way.id, kind, w, pts.tolist()])
  output.write_text(json.dumps(result, separators=(",", ":")))


def grids(folder: Path, cache: Path, archives: dict) -> Iterator[tuple]:
  """Read bDOM and DGM1 as measured 1 m pixels in Berlin EPSG 25833."""
  for key in [
    "380_5828",
    "382_5828",
    "378_5828",
    "378_5826",
    "380_5826",
    "380_5824",
    "382_5826",
    "380_5830",
    "382_5830",
    "384_5828",
    "386_5828",
    "388_5828",
    "386_5830",
    "384_5830",
    "388_5830",
  ]:
    x, z = map(int, key.split("_"))
    prefix = cache / key
    for series, path in [
      ("dgm1", folder / ("DGM1_" + key + ".zip")),
      ("bdom", folder / (key + ".zip")),
    ]:
      with path.open("rb") as f:
        archives[path.name] = hashlib.file_digest(f, "sha256").hexdigest()
      outfile = prefix.with_suffix("." + series + "." + archives[path.name] + ".npy")
      if outfile.exists():
        continue
      with (
        zipfile.ZipFile(path) as archive,
        archive.open(archive.namelist()[0]) as table,
      ):
        values = np.loadtxt(table)
      raster = np.full((2000, 2000), np.nan, dtype=np.float32)
      raster[
        (values[:, 1] - 1000 * z).astype(int), (values[:, 0] - 1000 * x).astype(int)
      ] = values[:, 2]
      np.save(outfile, raster)
      print(path.name, len(values), flush=True)
      del values
    yield (
      x,
      z,
      np.load(prefix.with_suffix(".bdom.npy"), mmap_mode="r"),
      np.load(prefix.with_suffix(".dgm1.npy"), mmap_mode="r"),
    )


ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src/app"
DATA = APP / "src/data"
PUBLIC = APP / "public/mesh/surrounding-berlin-v159"
TILE = 512
WET = ["reedbed", "swamp", "marsh", "wet_meadow"]


def retained(data: Path, public: Path, bounds) -> s.Geometry:
  """Respect ground, open water and islands in both older scene variants."""
  old = []

  def add(records, ox=0, oz=0):
    for g in records:
      p = translate(s.Polygon(g["ring"], g.get("holes", [])), ox, oz)
      if bounds.intersects(p):
        old.append(p.buffer(0))

  add(json.loads((public / "manifest.json").read_bytes())["footprint"])
  for path in public.glob("tegeler-*.json.gz"):
    p = json.loads(gzip.decompress(path.read_bytes()))
    x, _, z = p["origin"]
    add(p["nav"]["water"] + p["nav"]["ground"], x, z)
  for suffix in ["forst", "tegel", "schloss", "reiherwerder", "fliess"]:
    for packet in json.loads(
      (data / ("tegelLandscapeV378-" + suffix + ".json")).read_bytes()
    ).values():
      for ring, *holes in packet["ground"]:
        old.append(translate(s.Polygon(ring, holes), *packet["origin"]).buffer(0))
  for mode in ("drawn", "native"):
    for site in json.loads((data / "westLakesV194Navigation.json").read_bytes())[mode]:
      if site["key"] == "tegel-water":
        old.extend(
          s.Polygon(ring, holes).buffer(0) for ring, *holes in site["polygons"]
        )
  for suffix in ("", "Native"):
    for site in json.loads((data / ("westLakesV194" + suffix + ".json")).read_bytes())[
      "sites"
    ]:
      if site["key"] in ("schloss-tegel-context", "villa-borsig-context"):
        xyz = np.array(site["positions"]).reshape((-1, 3))[:, [0, 2]]
        faces = xyz[np.array(site["indices"], dtype=int)].reshape((-1, 3, 2))
        old.extend(p for p in s.polygons(faces) if p.area > 0)
  return s.union_all(old, grid_size=0.01)


def masking(lines: Path, region: s.Geometry) -> tuple:
  masks = defaultdict(list)
  near = region.buffer(8)
  s.prepare(near)
  n = 0
  for _, kind, w, path in json.loads(lines.read_bytes()):
    line = s.LineString(path)
    if not near.intersects(line):
      continue
    if w == 0 and len(path) < 4:
      continue
    if kind == "trail":
      n += 1
    geom = (
      s.Polygon(path).buffer(0) if not w else line.simplify(0.25).buffer(w, quad_segs=2)
    )
    masks[kind].append(geom)
  print(n, "paths")
  return tuple(
    s.union_all(masks[key], grid_size=0.01)
    for key in ["trail", "roof", "mask", "lake", "brook"]
  )


def peaks(height: np.ndarray, step: int = 10) -> tuple:
  """One highest measured canopy return per sampling cell."""
  n = len(height) // step
  cells = (
    height[: n * step, : n * step]
    .reshape(n, step, n, step)
    .transpose(0, 2, 1, 3)
    .reshape(n, n, -1)
  )
  cells = np.where((cells > 4) & (cells <= 39), cells, 0)
  ids = cells.argmax(axis=2)
  hi = cells.max(axis=2)
  r, c = np.nonzero(hi)
  return r * step + ids[r, c] // step, c * step + ids[r, c] % step, hi[r, c]


def foliage(rasters: list, region: s.Geometry, exclusions: s.Geometry) -> tuple:
  """Use actual peak coordinates. Avoid a double crown at cell edges."""
  candidates = []
  s.prepare(region)
  s.prepare(exclusions)
  dtm = {}
  for col, row, surface, base in rasters:
    ox = col * 1000 - 389500
    oz = 5820000 - row * 1000
    dtm[col, row] = base
    r, c, h = peaks(surface - base)
    x, z = ox + c + 0.5, oz - r - 0.5
    use = s.contains_xy(region, x, z) & ~s.contains_xy(exclusions, x, z)
    candidates.extend(zip(h[use].tolist(), x[use].tolist(), z[use].tolist()))
  occupied = defaultdict(list)
  keep = []
  for h, x, z in sorted(candidates, reverse=True):
    i, j = x // 8, z // 8
    if any(
      (x - u) ** 2 + (z - v) ** 2 < 36
      for a in range(-1, 2)
      for b in range(-1, 2)
      for u, v in occupied.get((i + a, j + b), ())
    ):
      continue
    keep.append((x, z, round(h * 100)))
    occupied[i, j].append((x, z))
  return dtm, keep


def elevation(dtm: dict, x: int, z: int) -> float:
  e, n = x + 389500, 5820000 - z
  grid = dtm.get((e // 2000 * 2, n // 2000 * 2))
  if grid is None:
    return 3.01
  y = float(grid[n % 2000, e % 2000]) - 30
  return y if 0 < y < 100 else 3.01


def packed(rows: list) -> str:
  if rows and (np.max(rows) > 65535 or np.min(rows) < 0):
    raise ValueError("Overflow")
  return base64.b64encode(np.asarray(rows, dtype="<u2")).decode()


def terrain(
  layers: list, ox: int, oz: int, dtm: dict, edge: s.Geometry | None
) -> tuple:
  """Shared 32 m relief mesh. Cut along every mapped trail and habitat edge."""
  grid = np.arange(0, TILE, 32)
  starts = (ox + grid[:, None], oz + grid[None, :])
  boxes = s.box(*starts, starts[0] + 32, starts[1] + 32).ravel()
  tile = s.box(ox, oz, ox + TILE, oz + TILE)
  pts = {}
  triangles = []
  for code, cover in layers:
    if not cover.intersects(tile):
      continue
    part = s.intersection(cover.buffer(0), tile, grid_size=0.01).buffer(0)
    cells = s.intersection(boxes, part, grid_size=0.01)
    tri = s.get_parts(s.constrained_delaunay_triangles(cells))
    rings = s.get_coordinates(tri).reshape(-1, 4, 2)[:, :3]
    for ring in np.rint((rings - [ox, oz]) * 100).astype(int).tolist():
      vertices = []
      for x, z in ring:
        key = (x, z, code)
        vertices.append(pts.setdefault(key, len(pts)))
      if len(set(vertices)) == 3:
        triangles.append(vertices)
  if not pts:
    return [], []
  vertices = []
  xy = np.array(list(pts))[:, :2] / 100 + [ox, oz]
  # Pin the outer edge to the original flat viewer, tapering only the outer strip.
  heights = {}
  if dtm:
    strength = np.minimum(1, s.distance(s.points(xy), edge) / 72)
  for idx, (x, z, code) in enumerate(pts):
    y = 3.01
    if dtm:
      u, v = xy[idx] / 32
      a, b = int(np.floor(u)), int(np.floor(v))
      hh = 0
      for i in [a, a + 1]:
        for j in [b, b + 1]:
          if (i, j) not in heights:
            heights[i, j] = elevation(dtm, i * 32, j * 32)
          hh += heights[i, j] * (1 - abs(u - i)) * (1 - abs(v - j))
      y += strength[idx] * (hh - y)
    vertices.append((x, round(100 * y), z, code))
  return vertices, triangles


def clusters(area: s.Geometry, avoid: s.Geometry, walk: s.Geometry, seed: int) -> list:
  rng = np.random.default_rng(seed)
  out = []
  # Increase density near the real boardwalk, with no rectangular sample edge.
  for step, region in [(9, area), (3, area.intersection(walk.buffer(155)))]:
    if region.is_empty:
      continue
    x, z, u, v = region.bounds
    coords = np.stack(
      np.meshgrid(np.arange(x, u, step), np.arange(z, v, step)), axis=-1
    ).reshape(-1, 2)
    samples = np.round(coords + rng.uniform(0.1, 0.9, coords.shape) * step, 1)
    points = s.points(samples)
    take = s.contains(region, points) & ~s.intersects(avoid, points)
    if step == 3:
      take &= rng.random(len(points)) < np.exp(-((s.distance(walk, points) / 59) ** 2))
    for x, z in samples[take]:
      out.append((float(x), float(z), int(rng.integers(40, 132))))
  return out


def write_bank(
  name: str,
  areas: list,
  trees: list,
  grass: list,
  dtm: dict,
  edge: s.Geometry | None,
  hosts: list,
  out: Path,
) -> None:
  dest = {}
  buckets = defaultdict(lambda: [[], []])
  for idx, points in enumerate([trees, grass]):
    for x, z, height in points:
      buckets[int(x // TILE), int(z // TILE)][idx].append(
        (round((x % TILE) * 100), round((z % TILE) * 100), height)
      )
  for _, g in areas:
    if g.is_empty:
      continue
    x, z, u, v = g.bounds
    for i in range(int(x // TILE), int(u // TILE) + 1):
      for j in range(int(z // TILE), int(v // TILE) + 1):
        buckets[i, j]
  counts = [0, 0, 0, 0]
  for (i, j), (crowns, tussocks) in sorted(buckets.items()):
    ox, oz = i * TILE, j * TILE
    vertices, faces = terrain(areas, ox, oz, dtm, edge)
    if not (faces or crowns or tussocks):
      continue
    key = f"tegel406-{name}-{i}_{j}"
    rows = [vertices, faces, crowns, tussocks]
    dest[key] = dict(zip(["points", "faces", "crowns", "tussocks"], map(packed, rows)))
    counts = [a + len(r) for a, r in zip(counts, rows)]
    xz = np.array(
      [(r[0], r[2]) for r in vertices] + [(r[0], r[1]) for r in crowns + tussocks]
    ) / 100 + [ox, oz]
    bounds = [*(xz.min(axis=0) - 7), *(xz.max(axis=0) + 7)]
    hosts.append(
      dict(id=key, bounds=[round(float(t), 2) for t in bounds], marsh=name == "Marsh")
    )
  print(name, len(dest), counts)
  (out / ("tegel" + name + "V406.json")).write_text(
    json.dumps(dest, separators=(",", ":")) + "\n"
  )


def build(source: Path, cache: Path, rasters: Path, pbf: Path, output: Path) -> None:
  def frozen(file):
    return json.loads(gzip.decompress((source / file).read_bytes()))

  forst = frozen("tegeler-forst-source.json.gz")
  forest = s.geometry.shape(forst["forest"]["geometry"]).buffer(0)
  fliess = json.loads((source / "tegeler-fliess-source.json").read_bytes())
  reserve = s.geometry.shape(fliess["reserve"]["geometry"]).buffer(0)
  old = retained(DATA, PUBLIC, forest.union(reserve))
  print(
    "retained", int(old.intersection(forest).area), int(old.intersection(reserve).area)
  )
  cache.mkdir(parents=True, exist_ok=True)
  with pbf.open("rb") as stream:
    osm_digest = hashlib.file_digest(stream, "sha256").hexdigest()
  osmfile = cache / ("ways-" + osm_digest + ".json")
  if not osmfile.exists():
    roads(pbf, osmfile)
  trails, roofs, streets, lakes, brooks = masking(osmfile, forest.union(reserve))
  ground = (
    forest.difference(old)
    .difference(reserve)
    .difference(lakes)
    .difference(streets)
    .simplify(0.05)
  )
  stream = brooks.difference(old).intersection(reserve)
  wet = reserve.difference(old.union(streets)).difference(stream)
  areas = [(6, stream), (1, wet.intersection(trails))]
  wet = wet.difference(trails)
  reeds = []
  for code, kind in enumerate(WET):
    habitat = s.union_all(
      [
        s.geometry.shape(v["geometry"]).buffer(0)
        for v in fliess["vegetation"].values()
        if v["tags"].get("wetland") == kind
      ]
    ).intersection(reserve)
    reeds.append(habitat)
    areas.append((2 + code, wet.intersection(habitat)))
    wet = wet.difference(habitat)
  areas.append((7, wet))
  previous = frozen("tegel-landscape-source-v378.json.gz")
  water = []
  for file in PUBLIC.glob("tegeler-fliess-*.json.gz"):
    packet = json.loads(gzip.decompress(file.read_bytes()))
    x, _, z = packet["origin"]
    for surface in packet["nav"]["water"]:
      water.append(
        translate(s.Polygon(surface["ring"], surface.get("holes", [])), x, z).buffer(
          1.05
        )
      )
  walk = s.geometry.shape(fliess["boardwalk"]["geometry"])
  no_trees = s.union_all(
    [
      roofs.buffer(4),
      lakes.buffer(1),
      trails.buffer(0.8),
      streets,
      brooks,
      walk.buffer(2.4),
      *water,
      s.MultiPoint([r[:2] for r in previous["forestCrownPeaks"]]).buffer(8),
    ]
  )
  # Do not place new roots over the previously modelled forest sector.
  canopy = ground.union(s.union_all(reeds))
  hashes = {"berlin-latest.osm.pbf": osm_digest}
  dtm, trees = foliage(list(grids(rasters, cache, hashes)), canopy, no_trees)
  (cache / "hashes.json").write_text(
    json.dumps(hashes, sort_keys=True, indent=2) + "\n"
  )
  print("trees", len(trees))
  grass = clusters(s.union_all(reeds), no_trees, walk, 406)
  print("new ground", int(ground.area), [int(p.area) for _, p in areas], len(grass))
  hosts = []
  where = s.contains_xy(ground, *np.array(trees)[:, :2].T)
  write_bank(
    "Marsh",
    areas,
    [t for t, w in zip(trees, where) if not w],
    grass,
    {},
    None,
    hosts,
    output,
  )
  write_bank(
    "Forest",
    [(0, ground.difference(trails)), (1, ground.intersection(trails))],
    [t for t, w in zip(trees, where) if w],
    [],
    dtm,
    ground.boundary,
    hosts,
    output,
  )
  (output / "tegelNatureHostsV406.json").write_text(
    json.dumps(hosts, separators=(",", ":")) + "\n"
  )


if __name__ == "__main__":
  cli = argparse.ArgumentParser(description=__doc__)
  cli.add_argument("rasters", type=Path)
  cli.add_argument("pbf", type=Path)
  cli.add_argument("cache", type=Path)
  cli.add_argument("--source", type=Path, default=ROOT / "geo_data/regierungsviertel")
  cli.add_argument("--output", type=Path, default=DATA)
  args = cli.parse_args()
  args.output.mkdir(parents=True, exist_ok=True)
  build(args.source, args.cache, args.rasters, args.pbf, args.output)
