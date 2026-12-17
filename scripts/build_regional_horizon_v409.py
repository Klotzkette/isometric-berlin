"""Generate the low foreground-cost map below the fully detailed ground.

Run after build_orbital_v409 and build_potsdam_base_v409. These banks are
independently fetched foreground colours, never the source of a collision
or an owner replacement. All XZ coordinates are in viewer metres.
"""

from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import struct
from collections import defaultdict
from pathlib import Path

import numpy as np
import shapely as sh

from scripts.build_orbital_v409 import candidates
from scripts.build_regional_scope_v409 import DATA, perimeter, previous, uncovered

TILE = 4096
DEST = DATA / "horizonV409"
# Fit the same habitat bins to both municipal and orbital inputs.
MUNICIPAL = (0, 10, 11, 7, 9, 4, 5, 14, 13, 3, 1, 2, 6, 9, 7, 2, 2, 3, 1)


def surfaces(orbital: Path, potsdam: Path):
  seen = set()
  for path in (orbital / "berlin.bin", orbital / "brandenburg.bin"):
    for key, kind, _width, g in candidates(path, []):
      if not 1 <= kind <= 14 or key in seen:
        continue
      seen.add(key)
      if g.area >= 1200:
        yield kind, g
  with (potsdam / "ground.ndjson").open() as rows:
    for line in rows:
      layer, wkb = json.loads(line)
      if 0 < layer < len(MUNICIPAL):
        g = sh.from_wkb(wkb)
        if g.area >= 1200:
          yield MUNICIPAL[layer], g


def tiles(mask, items):
  """Clip first, then simplify the distant reading only. Keep the footprint."""
  parts = []
  labels = []
  for k, g in items:
    if not g.is_valid:
      g = sh.make_valid(g)
    parts.append(g)
    labels.append(k)
  tree = sh.STRtree(parts)
  x0, z0, x1, z1 = mask.bounds
  for z in range(int(z0 // TILE) * TILE, int(z1) + 1, TILE):
    for x in range(int(x0 // TILE) * TILE, int(x1) + 1, TILE):
      clip = mask.intersection(sh.box(x, z, x + TILE, z + TILE))
      if clip.area < 1:
        continue
      hits = sorted(tree.query(clip))
      if hits:
        sh.prepare(clip)
        geometries = tree.geometries.take(hits)
        contained = sh.covers(clip, geometries)
        overlaps = ~contained & sh.intersects(clip, geometries)
        overlays = geometries.copy()
        overlays[~contained] = None
        overlays[overlaps] = sh.intersection(geometries[overlaps], clip)
        keep = np.flatnonzero(sh.area(overlays) > 200)
        overlays = sh.simplify(overlays.take(keep), 4, preserve_topology=True)
      else:
        keep = []
      ordered = defaultdict(list)
      ordered[0].append(clip)
      for i, j in enumerate(keep):
        ordered[labels[hits[j]]].append(overlays[i])
      yield x, z, ordered


def pack(x, z, layers):
  """Decimetre tile-local vertices and indices. Stable draw order within one draw."""
  colours = []
  faces = []
  coords = []
  count = 0
  for layer, polys in sorted(layers.items()):
    gt = sh.constrained_delaunay_triangles(polys)
    triangles = sh.get_parts(gt)
    if not len(triangles):
      continue
    points = (
      sh.get_coordinates(triangles).reshape((-1, 4, 2))[:, :3, :].reshape((-1, 2))
    )
    points = np.rint((points - [x, z]) * 10)
    if points.min() < 0 or points.max() > TILE * 10:
      raise ValueError("outside regional overview tile")
    unique, ids = np.unique(points.astype("<u2"), axis=0, return_inverse=True)
    coords.append(unique)
    faces.append(ids.reshape(-1) + count)
    count += len(unique)
    colours.append(bytes([layer]) * len(unique))
  if not 0 < count < 65536:
    raise ValueError("split this overview tile")
  indices = np.concatenate(faces).astype("<u2")
  raw = (
    struct.pack("<II", count, len(indices))
    + np.concatenate(coords).tobytes()
    + indices.tobytes()
    + b"".join(colours)
  )
  return gzip.compress(raw, compresslevel=9, mtime=0), len(raw)


def build(orbital, potsdam):
  region = sh.from_wkb((potsdam / "boundary.wkb").read_bytes())
  border = perimeter()
  outside = region.difference(border)
  mask = uncovered()
  if outside.area > 0:
    mask = mask.union(outside.difference(previous()))
  DEST.mkdir(exist_ok=True, parents=True)
  records = []
  digests = {}
  for x, z, layers in tiles(mask, surfaces(orbital, potsdam)):
    data, size = pack(x, z, layers)
    stem = f"h-{x}_{z}.bin"
    (DEST / stem).write_bytes(data)
    digests[stem] = hashlib.sha256(data).hexdigest()
    records.append([x, z, len(data), size, *[round(c, 2) for c in layers[0][0].bounds]])
  (DATA / "horizonHostsV409.json").write_text(
    json.dumps(records, separators=(",", ":")) + "\n"
  )
  # Only the outer shell is needed to wake and navigate the stream. Full
  # polygons are subtracted before the first distant triangle is generated.
  shell = border.union(region)
  if shell.geom_type != "Polygon":
    raise ValueError("Unexpected detached area")
  (DATA / "regionalBoundaryV409.json").write_text(
    json.dumps(
      {
        "bounds": list(shell.bounds),
        "ring": np.round(shell.exterior.coords, 2).tolist(),
        "holes": [],
      },
      separators=(",", ":"),
    )
    + "\n"
  )
  receipt = {
    "a10SqM": border.area,
    "outsideRingSqM": outside.area,
    "newGroundSqM": mask.area,
    "sha256": digests,
  }
  (DATA.parents[3] / "docs" / "horizon-v409.json").write_text(
    json.dumps(receipt, indent=2) + "\n"
  )
  print(
    len(records),
    sum(r[2] for r in records),
    max(r[3] for r in records),
    shell.bounds,
    mask.area,
    outside.area,
  )


if __name__ == "__main__":
  cli = argparse.ArgumentParser()
  cli.add_argument("orbital", type=Path)
  cli.add_argument("potsdam", type=Path)
  args = cli.parse_args()
  build(args.orbital, args.potsdam)
