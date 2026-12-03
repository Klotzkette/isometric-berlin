"""Check the shipped distant-view texture against its original family, in world space."""

import base64
import gzip
import json
from functools import cache
from pathlib import Path

import numpy as np
import pytest
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PACKETS = ROOT / "src/app/public/mesh/surrounding-berlin-v159"
ATLAS = ROOT / "src/app/src/data/districtContext"


@cache
def owner_index():
  owners = json.loads((ATLAS / "owners.json").read_bytes())
  return {name: (i, west, north) for i, (name, west, north) in enumerate(owners)}


def test_ground_priority_masks_match_both_shipped_footprints():
  masks = base64.b64decode(json.loads((ATLAS / "coverage.json").read_bytes()))
  assert len(masks) == len(owner_index()) * 8
  with (
    Image.open(ATLAS / "district-context-drawn.webp") as drawn,
    Image.open(ATLAS / "district-context-native.webp") as native,
  ):
    alpha = np.minimum(
      np.asarray(drawn.getchannel("A")), np.asarray(native.getchannel("A"))
    )
    for i, _, _ in owner_index().values():
      x, y = i % 48 * 32, i // 48 * 32
      covered = alpha[y : y + 32, x : x + 32].reshape(8, 4, 8, 4).sum(axis=(1, 3))
      actual = np.unpackbits(
        np.frombuffer(masks, dtype=np.uint8, count=8, offset=i * 8), bitorder="little"
      )
      assert np.array_equal(actual.reshape(8, 8), covered >= 8 * 255)


def source_at(packet, x, z):
  """Independently intersect one vertical ray with the original indexed meshes."""
  top = -np.inf
  colours = []
  for part in packet["meshes"]:

    def array(key, dtype):
      return np.frombuffer(base64.b64decode(part[key]), dtype).reshape(-1, 3)

    indices = array("indices", "<u4")
    xyz = array("positions", "<u2").astype(float) + np.asarray(packet["origin"]) * 100
    a, b, c = xyz[indices[:, 0]], xyz[indices[:, 1]], xyz[indices[:, 2]]
    ab = b - a
    ac = c - a
    dx, dz = x * 100 - a[:, 0], z * 100 - a[:, 2]
    det = ab[:, 0] * ac[:, 2] - ab[:, 2] * ac[:, 0]
    with np.errstate(divide="ignore", invalid="ignore"):
      u = (dx * ac[:, 2] - dz * ac[:, 0]) / det
      v = (ab[:, 0] * dz - ab[:, 2] * dx) / det
      hits = np.where((det != 0) & (u >= 0) & (v >= 0) & (u + v <= 1))[0]
    if not len(hits):
      continue
    height = a[hits, 1] + u[hits] * ab[hits, 1] + v[hits] * ac[hits, 1]
    maximum = max(height)
    if maximum < top - 1e-3:
      continue
    if maximum > top + 1e-3:
      top = maximum
      colours.clear()
    words = part.get("colorType") == "u16linear"
    rgb = array("colors", "<u2" if words else "u1").astype(float) / (
      257 if words else 1
    )
    for i in hits[np.abs(height - top) < 1e-3]:
      ca, cb, cc = rgb[indices[i]]
      colours.append(ca + u[i] * (cb - ca) + v[i] * (cc - ca))
  return colours


@pytest.mark.parametrize(
  "family,filename", [("drawn", "drawn"), ("minecraft", "native")]
)
def test_western_screen_rays_and_distant_silhouettes_use_real_mapped_colours(
  family, filename
):
  manifest = json.loads((PACKETS / "manifest.json").read_bytes())
  descriptors = {tile["id"]: tile for tile in manifest["chunks"]}
  samples = {
    "-9_0": [(-4512, 204), (-4464, 131), (-4416, 58)],
    "-9_-1": [(-4369, -14), (-4321, -87), (-4273, -160), (-4225, -233)],
    "outer187--24_-7": [(-11805, -3318)],
    "outer187--21_-8": [(-10731, -3890)],
  }
  with Image.open(ATLAS / f"district-context-{filename}.webp") as image:
    for id, points in samples.items():
      i, west, north = owner_index()[id]
      descriptor = descriptors[id][family]
      packet = json.loads(gzip.decompress((PACKETS / descriptor["url"]).read_bytes()))
      for x, z in points:
        col, row = (x - west) // 16, (z - north) // 16
        r, g, b, alpha = image.getpixel((i % 48 * 32 + col, i // 48 * 32 + row))
        assert alpha == 255
        colours = source_at(packet, west + col * 16 + 8, north + row * 16 + 8)
        assert any(max(abs(rgb - [r, g, b])) <= 0.501 for rgb in colours)
    # This district has an actual hole in its canonical ground near its north
    # edge, roughly 77 x 66 metres. Its middle must not become a painted plaza.
    i, _, _ = owner_index()["outer187--27_5"]
    assert image.getpixel((i % 48 * 32 + 15, i // 48 * 32 + 2))[3] == 0
