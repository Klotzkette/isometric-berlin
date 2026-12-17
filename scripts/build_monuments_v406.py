"""Generate small place-bound marker packets from the reviewed v406 profile."""

import argparse
import base64
import gzip
import hashlib
import json
from math import floor
from pathlib import Path

import numpy as np
from build_institutions_v406 import PACK_DIGEST, check_source
from shapely import Point, Polygon

APP = Path(__file__).resolve().parents[1] / "src/app"
MESH_ROOT = APP / "public/mesh/surrounding-berlin-v159"
# Existing works have priority. Oberschöneweide has a second source node only
# 1.8 m from the documented v326 clinker stele. Keep the existing assembly.
EXCLUDE = {
  "n603037654",
  "n12848922767",
  "n4998450868",
  # Installations or reliefs that a single upright slab would misrepresent.
  "n11220779302",
  "n8521567474",
  "n1227886081",
  "n1510190138",
  # Assemblies and cemetery compounds need their own architectural treatment.
  "n11885368444",
  "n1557373803",
  "n1617575100",
  "w25532349",
}
LABELS = {
  "n11875049641": "Friedliche Revolution · Mitte",
  "n12082780559": "Friedliche Revolution · Alexanderplatz",
  "n4536054939": "Den Opfern des Faschismus · Prenzlauer Berg",
  "n6445046906": "Den Opfern des Faschismus · Adlershof",
  "n13799788248": "Eisenbahnlinie durch die Mauer",
}
# Wikidata statement qualifiers P518 distinguish the pedestal from the bust.
# Type, total height, base width/depth, bust height/width in metres.
# Widths, depths and unrecorded heights use documented display estimates.
SPECIAL = {
  "n830076945": ("bust", 2.15, 0.38, 0.38, 0.65, 0.60),  # Q107399915
  "n13754799167": ("bust", 2.05, 0.44, 0.44, 0.45, 0.48),  # Q110824899
  "n3710430682": ("stele", 3.70, 0.52, 0.33, 0, 0),  # Q107232747
  "n2143522427": ("relief", 1.80, 5, 0.30, 0, 0),  # Q113304996
  "n2402934240": ("stele", 2.40, 0.75, 0.40, 0, 0),  # Q109608030
  "n1773517256": ("obelisk", 6.50, 1.9, 1.9, 0, 0),  # Q2109151
}


def inner(s, p):
  return Polygon(s["ring"], s.get("holes", [])).covers(p)


def scan(site, pkt):
  nav = pkt["nav"]
  x = site["x"] - pkt["origin"][0]
  z = site["z"] - pkt["origin"][2]
  p = Point(x, z)
  if not any(inner(s, p) for s in nav.get("ground", [])):
    return
  if any(inner(s, p) for key in ("water", "buildings") for s in nav.get(key, [])):
    return
  surfaces = []
  for mesh in pkt["meshes"]:
    if not mesh.get("indices"):
      continue
    t = np.frombuffer(base64.b64decode(mesh["indices"]), dtype="<u4").reshape(-1, 3)
    pts = (
      np.frombuffer(base64.b64decode(mesh["positions"]), dtype="<u2").reshape(-1, 3)
      * 0.01
    )
    y0 = pkt["origin"][1]
    minY, maxY = nav.get("groundY", 3) - 1.5, nav.get("groundY", 3) + 1.5
    eligible = pts[:, 1] + y0
    tri = pts[t[(eligible[t] >= minY).all(axis=1) & (eligible[t] <= maxY).all(axis=1)]]
    tr = tri[
      (tri[:, :, 0].min(axis=1) <= x)
      & (tri[:, :, 0].max(axis=1) >= x)
      & (tri[:, :, 2].min(axis=1) <= z)
      & (tri[:, :, 2].max(axis=1) >= z)
    ]
    for a, b, c in tr:
      d = np.array([[a[0], b[0], c[0]], [a[2], b[2], c[2]], [1, 1, 1]])
      if abs(np.linalg.det(d)) < 1e-8:
        continue
      weights = np.linalg.solve(d, [x, z, 1])
      if min(weights) >= -1e-6 and np.ptp([a[1], b[1], c[1]]) < 0.6:
        surfaces.append(sum(weights * np.array([a[1], b[1], c[1]])) + y0)
  if surfaces:
    return round(float(max(surfaces)), 3)


def hosts(site, descriptors):
  x, z = site["x"], site["z"]
  for d in descriptors:
    left, top, right, bottom = d["bounds"]
    if not left <= x < right or not top <= z < bottom:
      continue
    ys = []
    for version in ("drawn", "minecraft"):
      desc = d[version]
      path = MESH_ROOT / desc["url"]
      raw = path.read_bytes()
      if hashlib.sha256(raw).hexdigest() != desc["sha256"]:
        raise ValueError(f"Host fingerprint mismatch for {path}")
      y = scan(site, json.loads(gzip.decompress(raw)))
      if y is None:
        break
      ys.append(y)
    if len(ys) == 2:
      yield d["id"], *ys


def profile(site):
  kind = site["memorial"]
  material = site.get("material", "").split(";")[0]
  height = site.get("height")
  if kind == "bust":
    result = (kind, height or 1.92, 0.47, 0.42, 0.6, 0.62)
  elif kind == "obelisk":
    result = (kind, height or 3.8, 1.42, 1.42, 0, 0)
  elif material in {"metal", "steel", "wood", "bronze"}:
    result = (kind, height or 2.15, 0.64, 0.105, 0, 0)
  elif height and height < 1:
    result = (kind, height, 0.59, 0.22, 0, 0)
  else:
    result = (kind, height or 1.85, 0.68, 0.32, 0, 0)
  if site["id"] == "n1773517256":
    material = "sandstone"
  return (*SPECIAL.get(site["id"], result), material)


def generate(sites, descriptors, street):
  known = {q["osm_element"][0] + q["osm_id"] for q in street}
  records = {}
  bounds = {}
  for s in sites:
    key = s["id"]
    if (
      s["type"] != "memorial"
      or s.get("memorial") not in ("stele", "obelisk", "bust")
      or s.get("searchOnly")
      or key in known
      or key in EXCLUDE
      or not key.startswith("n")
    ):
      continue
    support = list(hosts(s, descriptors))
    if len(support) != 1:
      continue
    primary, yd, yn = support[0]
    x, z = s["x"], s["z"]
    host = f"monument406-{floor(x / 512)}_{floor(z / 512)}"
    title = LABELS.get(key, s["name"])
    kind, *shape = profile(s)
    # Only the existing mapped point and its supported ground are used.
    records.setdefault(host, []).append(
      [key, title, x, z, yd, yn, primary, kind, *shape]
    )
    old = bounds.setdefault(host, [x - 4, z - 4, x + 4, z + 4])
    bounds[host] = [
      min(old[0], x - 4),
      min(old[1], z - 4),
      max(old[2], x + 4),
      max(old[3], z + 4),
    ]
  return bounds, records


def main():
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("sites", type=Path)
  parser.add_argument("--out", type=Path, default=APP / "src/data")
  args = parser.parse_args()
  check_source(args.sites, PACK_DIGEST)
  sites = json.loads(args.sites.read_bytes())
  descriptors = json.loads((MESH_ROOT / "manifest.json").read_bytes())["chunks"]
  street = json.loads(
    (MESH_ROOT.parent / "regierungsviertel/street-details.json").read_bytes()
  )["monuments"]
  bounds, records = generate(sites, descriptors, street)
  for name, payload in (("Hosts", bounds), ("Bank", records)):
    (args.out / f"monument{name}V406.json").write_text(
      json.dumps(payload, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
      + "\n",
      encoding="utf-8",
    )
  print(sum(map(len, records.values())), "mapped monuments on", len(records), "tiles")


if __name__ == "__main__":
  main()
