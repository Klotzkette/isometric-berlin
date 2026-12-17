"""Validate the generated packets without requiring raster sheets or network access."""

import base64
import json
from pathlib import Path

import numpy as np

DATA = Path(__file__).resolve().parents[1] / "src/app/src/data"


def decode(value: str, width: int) -> np.ndarray:
  return np.frombuffer(base64.b64decode(value, validate=True), dtype="<u2").reshape(
    -1, width
  )


def test_terrain_hosts_have_disjoint_ids_and_bounded_local_geometry() -> None:
  hosts = json.loads((DATA / "tegelNatureHostsV406.json").read_bytes())
  expected = {host["id"]: host["marsh"] for host in hosts}
  assert len(expected) == len(hosts) == 68
  for bank in ("Forest", "Marsh"):
    seen = set()
    for name, packet in json.loads(
      (DATA / f"tegel{bank}V406.json").read_bytes()
    ).items():
      assert expected.pop(name) == (bank == "Marsh")
      vertices = decode(packet["points"], 4)
      faces = decode(packet["faces"], 3)
      assert len(vertices) < 65536 and len(faces) < 65536
      assert (faces < len(vertices)).all()
      assert (vertices[:, [0, 2]] <= 51200).all()
      seen.update(vertices[:, 3].tolist())
      peaks = decode(packet["crowns"], 3)
      assert (peaks[:, :2] < 51200).all()
      assert ((peaks[:, 2] >= 400) & (peaks[:, 2] <= 3900)).all()
      if bank == "Forest":
        assert not packet["tussocks"]
    assert seen == ({0, 1} if bank == "Forest" else set(range(1, 8)))
  assert not expected


def test_villa_borsig_matches_the_citygml_height_span() -> None:
  villa = json.loads((DATA / "tegelVillaV406.json").read_bytes())
  coords = np.array(villa["positions"]).reshape(-1, 3)
  assert len(coords) == len(villa["colors"])
  # Nonplanar roof rings are projected onto their best-fit planes for triangulation.
  assert abs(np.ptp(coords[:, 1]) - 20.64) < 0.03
  assert max(villa["indices"]) < len(coords)
  assert {tuple(row) for row in np.array(villa["roof"]).reshape(-1, 3)} <= {
    tuple(row) for row in coords
  }
