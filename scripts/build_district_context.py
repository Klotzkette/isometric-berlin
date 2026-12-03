"""Bake the short-lived distant district underlay from both published source families.

Each texel takes the topmost triangle at a fixed XZ sample inside the original
navigation footprint. Pixels touching a footprint/hole border stay clear rather
than inventing ground. Build with Python, NumPy, Pillow and a C++17 compiler.
"""

import base64
import ctypes
import gzip
import json
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PACKETS = ROOT / "src/app/public/mesh/surrounding-berlin-v159"
OUT = ROOT / "src/app/src/data/districtContext"
SIDE = 32
METRES = 512 / SIDE
COLS = 48


def footprint(polygons, offset, side=SIDE):
  # Scan at texel centres and exclude each grid cell crossed by a boundary.
  # Exact tile-aligned edges do not run through any cell interior.
  xs = (np.arange(side) + 0.5) * METRES
  inside = np.zeros((side, side), dtype=bool)
  clear = np.zeros_like(inside)
  for poly in polygons:
    shape = np.zeros_like(inside)
    for ring in [poly["ring"], *poly["holes"]]:
      points = np.asarray(ring, dtype=np.float64) + offset
      if len(points) < 3:
        continue
      for a, b in zip(points, np.roll(points, -1, axis=0)):
        x0, y0 = a
        x1, y1 = b
        if y0 > y1:
          x0, y0, x1, y1 = x1, y1, x0, y0
        dy = y1 - y0
        for row in (
          range(
            max(0, int(np.floor(y0 / METRES))), min(side, int(np.ceil(y1 / METRES)))
          )
          if dy
          else ()
        ):
          start = max(y0, row * METRES)
          end = min(y1, (row + 1) * METRES)
          xa = x0 + (x1 - x0) * (start - y0) / dy
          xb = x0 + (x1 - x0) * (end - y0) / dy
          lo = max(0, int(np.floor(min(xa, xb) / METRES)))
          hi = min(side, int(np.ceil(max(xa, xb) / METRES)))
          clear[row, lo:hi] = True
          middle = (row + 0.5) * METRES
          if y0 <= middle < y1:
            shape[row] ^= xs < x0 + (x1 - x0) * (middle - y0) / dy
        # Horizontal edges within a row and vertical edges within a column.
        if dy == 0 and y0 % METRES and 0 <= y0 < 512:
          lo = max(0, int(np.floor(min(x0, x1) / METRES)))
          hi = min(side, int(np.ceil(max(x0, x1) / METRES)))
          clear[int(y0 / METRES), lo:hi] = True
    inside |= shape
  return inside & ~clear


def main():
  OUT.mkdir(parents=True, exist_ok=True)
  manifest = json.loads((PACKETS / "manifest.json").read_bytes())
  boxes = []
  atlases = [[], []]
  with tempfile.TemporaryDirectory() as work:
    library = Path(work) / "raster.so"
    subprocess.run(
      [
        "c++",
        "-std=c++17",
        "-O2",
        "-shared",
        "-fPIC",
        str(Path(__file__).with_name("district_context_raster.cpp")),
        "-o",
        str(library),
      ],
      check=True,
    )
    draw = ctypes.CDLL(str(library)).sample_district
    ptr = ctypes.c_void_p
    draw.argtypes = [
      ptr,
      ptr,
      ctypes.c_bool,
      ptr,
      ctypes.c_int,
      ctypes.c_double,
      ctypes.c_double,
      ctypes.c_double,
      ctypes.c_int,
      ptr,
      ptr,
    ]
    for tile in manifest["chunks"]:
      west, north, east, south = tile["bounds"]
      if tile.get("detailCompanionOf") or east - west != 512 or south - north != 512:
        continue
      images = []
      for family in ("drawn", "minecraft"):
        packet = json.loads(
          gzip.decompress((PACKETS / tile[family]["url"]).read_bytes())
        )
        rgba = np.zeros((SIDE, SIDE, 4), dtype=np.uint8)
        origin = packet["origin"]
        offset = np.array([origin[0] - west, origin[2] - north])
        clip = footprint(packet["nav"]["ground"], offset)
        if clip.any():
          heights = np.full((SIDE, SIDE), -np.inf, dtype=np.float32)
          for part in packet["meshes"]:
            words = part.get("colorType") == "u16linear"
            xyz = np.frombuffer(base64.b64decode(part["positions"]), dtype="<u2")
            colours = np.frombuffer(
              base64.b64decode(part["colors"]), dtype="<u2" if words else "u1"
            )
            indices = np.frombuffer(base64.b64decode(part["indices"]), dtype="<u4")
            assert (
              len(xyz) == len(colours)
              and len(indices) % 3 == 0
              and (not len(indices) or int(indices.max()) < len(xyz) // 3)
            )
            draw(
              xyz.ctypes.data,
              colours.ctypes.data,
              words,
              indices.ctypes.data,
              len(indices),
              offset[0] * 100,
              offset[1] * 100,
              origin[1] * 100,
              SIDE,
              heights.ctypes.data,
              rgba.ctypes.data,
            )
          rgba[~clip] = 0
        images.append(rgba)
      if any(image[:, :, 3].any() for image in images):
        boxes.append([tile["id"], west, north])
        atlases[0].append(images[0])
        atlases[1].append(images[1])
  (OUT / "owners.json").write_text(json.dumps(boxes, separators=(",", ":")) + "\n")
  # Eight one-byte rows per tile for cheap screen coverage estimates. A cell
  # counts only when at least half its texels have ground in both families.
  masks = bytearray()
  for drawn, native in zip(*atlases, strict=True):
    alpha = np.minimum(drawn[:, :, 3], native[:, :, 3])
    mapped = alpha.reshape(8, 4, 8, 4).sum(axis=(1, 3)) >= 8 * 255
    masks.extend(np.packbits(mapped, axis=1, bitorder="little").tobytes())
  (OUT / "coverage.json").write_text(
    json.dumps(base64.b64encode(masks).decode()) + "\n"
  )
  for family, tiles in zip(("drawn", "native"), atlases):
    image = Image.new("RGBA", (COLS * SIDE, ((len(boxes) + COLS - 1) // COLS) * SIDE))
    for i, tile in enumerate(tiles):
      image.paste(Image.fromarray(tile), ((i % COLS) * SIDE, (i // COLS) * SIDE))
    image.save(
      OUT / ("district-context-" + family + ".webp"),
      lossless=True,
      method=6,
      exact=True,
    )
  print(len(boxes), image.size, flush=True)


if __name__ == "__main__":
  main()
