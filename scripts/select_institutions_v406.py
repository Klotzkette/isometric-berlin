"""Select official sheets for the V406 campus, hospital and civic survey."""

import hashlib
import json
import math
import re
import subprocess
import sys
import tempfile
import zipfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from shapely import Polygon, STRtree, make_valid, union_all

W = Path(sys.argv[2])
W.mkdir(exist_ok=True)
b = {o["id"]: o for s in json.load(open(sys.argv[1])) for o in s["buildings"]}
groups = defaultdict(list)
for key, o in b.items():
  p = make_valid(Polygon(o["ring"], o["holes"]))
  if p.is_empty or p.area < 22:
    continue
  x, y = p.centroid.coords[0]
  groups[math.floor((x + 389500) / 1000), math.floor((5820000 - y) / 1000)].append(
    (key, p)
  )


def get(pair):
  x, z = pair
  name = f"LoD2_{x}_{z}.zip"
  out = W / (name + ".json")
  signature = hashlib.sha256(
    json.dumps(sorted((k, p.wkb_hex) for k, p in groups[pair])).encode()
  ).hexdigest()
  if out.exists() and json.loads(out.read_bytes()).get("selection") == signature:
    return
  url = "https://gdi.berlin.de/data/a_lod2/atom/" + name
  temp = None
  path = W / name
  try:
    if (W.parent / "preexisting" / name).exists():
      path = W.parent / "preexisting" / name
    elif not path.exists():
      temp = tempfile.TemporaryDirectory(dir=W)
      path = Path(temp.name) / name
      subprocess.run(
        ["curl", "-sSfL", "--max-time", "42", "--retry", "1", "-o", str(path), url],
        check=True,
      )
    rec = {
      "selection": signature,
      "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
      "buildings": {},
    }
    with zipfile.ZipFile(path) as zi:
      t = zi.read(zi.namelist()[0])
    sources = groups[pair]
    tree = STRtree([p for k, p in sources])
    for part in t.split(b'<bldg:Building gml:id="')[1:]:
      owner = part[: part.index(b'"')].decode()
      body = part.split(b"</bldg:Building>", 1)[0]

      def faces(k):
        for sheet in body.split(b"<bldg:" + k)[1:]:
          for g in sheet.split(b"</bldg:" + k, 1)[0].split(b"<gml:Polygon ")[1:]:
            rings = []
            for a in re.findall(
              rb"<gml:posList[^>]*>([^<]+)", g.split(b"</gml:Polygon>", 1)[0]
            ):
              v = list(map(float, a.split()))
              if len(v) < 12:
                continue
              rings.append(
                [
                  (round(i - 389500, 3), round(5820000 - j, 3), h)
                  for i, j, h in zip(v[::3], v[1::3], v[2::3])
                ]
              )
            if rings:
              yield rings

      base = list(faces(b"GroundSurface"))
      if not base:
        continue
      parts = [make_valid(Polygon(g[0], g[1:])) for g in base]
      p = union_all(parts)
      if p.is_empty or p.area < 12:
        continue
      ids = {}
      for i in tree.query(p):
        key, old = sources[i]
        cross = p.intersection(old).area
        if cross / max(p.area, 1) < 0.84 or cross < min(0.5 * old.area, 85):
          continue
        ids[key] = round(cross, 3)
      if not ids:
        continue
      rec["buildings"][owner] = {
        "ids": ids,
        "base": base,
        "roof": list(faces(b"RoofSurface")),
        "walls": list(faces(b"WallSurface")),
      }
    out.write_text(json.dumps(rec, separators=(",", ":")))
    print(name, len(rec["buildings"]), flush=True)
  except Exception as e:
    print("error", name, str(e), flush=True)
  finally:
    if temp is not None:
      temp.cleanup()


print("tiles", len(groups), flush=True)
with ThreadPoolExecutor(max_workers=5) as pool:
  list(pool.map(get, sorted(groups, key=lambda p: -len(groups[p]))))
