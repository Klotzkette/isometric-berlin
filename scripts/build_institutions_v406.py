"""Reproduce the v406 institution and named monument inputs from public sources.

Run with Python 3.12 and the packages pinned in docs/institutions-v406.md.
Only external footprints are captured. A mapped point alone creates no building.
"""

import argparse
import gzip
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

import pyproj
import shapely as s
from shapely.geometry import shape


def extract(path):
  """Read complete polygonal osmium areas and standalone points."""
  import osmium as o

  fac = o.geom.WKBFactory()
  fp = (
    o.FileProcessor(str(path))
    .with_areas()
    .with_filter(o.filter.EntityFilter(o.osm.NODE | o.osm.AREA))
    .with_filter(
      o.filter.KeyFilter(
        "building",
        "amenity",
        "healthcare",
        "historic",
        "school",
        "religion",
        "memorial",
        "office",
        "education",
        "disused:amenity",
        "was:amenity",
        "social_facility",
        "place_of_worship",
        "man_made",
        "tourism",
        "artwork_type",
        "club",
        "landuse",
        "denomination",
      )
    )
  )
  keep = set(
    "name name:de old_name alt_name official_name short_name building building:use building:levels building:colour roof:shape roof:colour roof:height height min_height building:min_level roof:levels addr:street addr:housenumber addr:postcode amenity healthcare historic school religion memorial office education disused:amenity was:amenity social_facility place_of_worship man_made tourism club landuse denomination wikidata wikipedia ref:bsn ref:BSN ref artwork_type material subject artist_name school:de school:type isced:level military".split()
  )
  for obs in fp:
    tags = dict(obs.tags)
    if obs.is_node():
      if not any(
        k in tags
        for k in (
          "amenity",
          "healthcare",
          "historic",
          "school",
          "religion",
          "memorial",
          "office",
          "education",
          "disused:amenity",
          "was:amenity",
          "social_facility",
          "place_of_worship",
          "tourism",
          "artwork_type",
          "club",
          "denomination",
        )
      ):
        continue
      if not obs.location.valid():
        continue
      key = "n" + str(obs.id)
      data = bytes.fromhex(fac.create_point(obs))
    else:
      key = ("w" if obs.from_way() else "r") + str(obs.orig_id())
      try:
        data = bytes.fromhex(fac.create_multipolygon(obs))
      except RuntimeError:
        continue
    yield key, {k: v for k, v in tags.items() if k in keep}, data


SCHOOL = {"gymnasium", "primary", "iss", "middle", "school"}
RELIGIOUS = {"mosque", "synagogue", "church", "buddhist", "faith"}
PLACES = {
  "mosque",
  "temple",
  "synagogue",
  "cathedral",
  "church",
  "chapel",
  "monastery",
  "shrine",
  "religious",
}
SKIP = {
  "guardhouse",
  "gatehouse",
  "water_tower",
  "gate",
  "shelter",
  "chimney",
  "storage",
  "tower",
  "kindergarten",
  "no",
  "construction",
  "ruins",
  "roof",
  "carport",
  "shed",
  "greenhouse",
  "garages",
  "garage",
  "kiosk",
  "container",
  "bunker",
  "toilets",
  "transformer_tower",
  "service",
  "cabin",
  "hut",
  "slurry_tank",
  "digester",
  "silo",
  "bridge",
  "collapsed",
  "abandoned",
  "retail",
  "supermarket",
  "parking",
  "barn",
  "ruin",
  "storage_tank",
  "stable",
  "farm_auxiliary",
  "hangar",
}
COURT_LABELS = {
  "w24649550": "Kollegienhaus · ehemaliges Kammergericht, heute Jüdisches Museum Berlin",
  "w45899322": "Ehemaliges Amtsgericht Köpenick · heute Bezirksamt Treptow-Köpenick",
  "w26929029": "Zollspeicher · Archiv des Amtsgerichts Lichtenberg",
  "n10866947388": "Amtsgericht Wedding · Zentrales Mahngericht",
  "r85531": "Kammergericht · Verfassungsgerichtshof des Landes Berlin · Anwaltsgerichtshof Berlin",
  "r1666054": "Landgericht Berlin II",
  "w274983227": "Landgericht Berlin II",
  "w1065285375": "Landgericht Berlin I · Dienststelle Moabit",
  "w35394678": "Arbeitsgericht Berlin und Landesarbeitsgericht Berlin-Brandenburg",
  "r447044": "Oberverwaltungsgericht Berlin-Brandenburg",
  "w55501069": "Amtsgericht Kreuzberg · Familiengericht",
  "r304171": "Zivilgerichtsgebäude Littenstraße",
}


def label(t):
  return (
    t.get("name:de")
    or t.get("name")
    or t.get("official_name")
    or t.get("short_name", "")
  )


def school_type(name):
  n = name.casefold()
  if "musikschule" in n:
    return "music"
  if "gymnasium" in n:
    return "gymnasium"
  if "grundschule" in n or "grund-schule" in n or "primary school" in n:
    return "primary"
  if "sekundarschule" in n or re.search(r"\biss\b", n):
    return "iss"
  if re.search(
    r"(oberschule|realschule|mittelschule|hauptschule|gemeinschaftsschule|secondary school)",
    n,
  ):
    return "middle"
  return "school"


def category(key, t):
  a = t.get("amenity")
  b = t.get("building")
  name = label(t).lower()
  # Physiotherapy and outpatient practices, a construction site and a park pavilion.
  if key in {"n14104810802", "w1109618842", "n6710135969", "w100594154"}:
    return
  # Explicitly named religious communities with less specific amenity tags.
  if key in {"w49753550", "n13775169001", "w428575787"}:
    return "buddhist"
  if key in {"r14255107", "w156581840", "n4486714441"}:
    return "faith"
  if key == "n3590110577":
    return "music"
  if (
    key in COURT_LABELS
    or a == "courthouse"
    or b
    and (
      re.search(
        r"^(ehemalige[rs]? )?(amts|land|kammer|verwaltungs|ob[ae]rverwaltungs|straf|kriminal|sozial|arbeits)gericht\b",
        name,
      )
      or "amtsgericht" in t.get("old_name", "").lower()
      or key == "r304171"
      or t.get("disused:amenity") == "courthouse"
    )
  ):
    return "court"
  if a == "prison":
    return "hospital" if "krankenhaus" in name else "prison"
  if (
    a == "music_school"
    or (b or a == "school")
    and ("musikschule" in name or t.get("school") == "music_school")
  ):
    return "music"
  if a == "school" and t.get("school") != "educational_garden":
    return school_type((t.get("school:de") or "") + " " + name)
  if (
    a == "hospital"
    or t.get("healthcare") == "hospital"
    or (a == "clinic" or t.get("healthcare") == "clinic")
    and ("klinik" in name or "krankenhaus" in name)
    or (b == "hospital" and ("krankenhaus" in name[:36] or name.startswith("klinikum")))
  ):
    return "hospital"
  if a in ("place_of_worship", "monastery") or b in PLACES:
    religion = t.get("religion")
    if religion == "jewish" or b == "synagogue":
      return "synagogue"
    if religion == "buddhist":
      return "buddhist"
    if religion == "muslim" or b == "mosque":
      return "mosque"
    if religion == "christian" or b in ("church", "cathedral", "chapel"):
      return "church"
    return "faith"
  if (
    name
    and t.get("tourism") == "artwork"
    and t.get("artwork_type") in {"statue", "bust", "obelisk", "stele"}
    and (t.get("wikidata") or "denkmal" in name)
  ):
    return "memorial"
  if (name and t.get("historic") == "monument") or (
    t.get("historic") == "memorial"
    and t.get("memorial")
    in {
      "sculpture",
      "war_memorial",
      "statue",
      "bust",
      "obelisk",
      "cenotaph",
      "memorial",
      "stele",
    }
    and name
  ):
    return "memorial"


tr = pyproj.Transformer.from_crs(4326, 25833, always_xy=True)


def tx(lon, lat):
  x, y = tr.transform(lon, lat)
  return x - 389500, 5820000 - y


def project(a):
  return s.transform(a, tx, interleaved=False)


def shift(x, y):
  return x - 389500, 5820000 - y


def num(t, k):
  m = re.fullmatch(r"\s*(\d+(?:[.,]\d+)?)\s*m?\s*", t.get(k, ""))
  return round(float(m[1].replace(",", ".")), 2) if m else 0


def coord(ring):
  return [[round(x, 3), round(z, 3)] for x, z in list(ring.coords)[:-1]]


def shell(key, t, poly):
  height = num(t, "height")
  levels = num(t, "building:levels")
  row = dict(
    id=key,
    ring=coord(poly.exterior),
    holes=[coord(h) for h in poly.interiors],
    height=height,
  )
  for k, v in [
    ("minHeight", num(t, "min_height")),
    ("roof", t.get("roof:shape")),
    ("roofHeight", num(t, "roof:height")),
    ("roofColor", t.get("roof:colour")),
    ("color", t.get("building:colour")),
    ("levels", levels),
    ("kind", t.get("building")),
  ]:
    if v and v != "yes":
      row[k] = v
  return row


def batch_geoms(rows):
  pending = []
  for item in rows:
    if item[0][0] == "n" or not item[1].get("building") or item[1]["building"] in SKIP:
      continue
    pending.append(item)
    if len(pending) >= 16000:
      yield pending
      pending = []
  if pending:
    yield pending


def parts(geom):
  if geom.geom_type == "Polygon":
    yield geom
  elif hasattr(geom, "geoms"):
    for part in geom.geoms:
      yield from parts(part)


def make(rows, boundary, inventory):
  sites = {}
  geos = {}
  state = s.transform(
    shape(boundary["state"]["features"][0]["geometry"]), shift, interleaved=False
  )
  s.prepare(state)
  school_areas = {}
  for k, t, wkb in rows():
    kind = category(k, t)
    if not kind:
      continue
    p = project(s.from_wkb(wkb))
    if not p.is_valid:
      p = s.make_valid(p)
    if p.is_empty or not state.covers(p.representative_point()):
      continue
    point = p.centroid if p.covers(p.centroid) else p.representative_point()
    title = COURT_LABELS.get(k, label(t))
    row = {
      "id": k,
      "name": title,
      "x": round(point.x, 3),
      "z": round(point.y, 3),
      "type": kind,
      "buildings": [],
    }
    for attr, tag in [
      ("street", "addr:street"),
      ("number", "addr:housenumber"),
      ("religion", "religion"),
      ("denomination", "denomination"),
      ("oldName", "old_name"),
      ("memorial", "memorial"),
    ]:
      if tag in t:
        row[attr] = t[tag]
    if k in COURT_LABELS:
      row["mappedName"] = label(t)
    if kind == "memorial" and num(t, "height"):
      row["height"] = num(t, "height")
    if kind == "memorial":
      row["memorial"] = t.get("memorial") or t.get("artwork_type") or "monument"
      if (
        row["memorial"] not in {"statue", "bust", "obelisk", "stele"}
        or t.get("building")
        or k
        in {
          "w172234733",
          "w41368167",
          "w28104405",
          "w442879072",
          "w28685779",
          "n956647501",
          "w106845803",
        }
      ):
        row["searchOnly"] = True
      for field in ("material", "wikidata"):
        if t.get(field):
          row[field] = t[field]
    if (
      kind != "memorial"
      and not t.get("building")
      and p.area > 0
      and (
        t.get("landuse") == "religious"
        or t.get("amenity")
        in {
          "school",
          "hospital",
          "prison",
          "music_school",
          "clinic",
          "place_of_worship",
          "courthouse",
          "monastery",
        }
      )
    ):
      parcels = [
        {"ring": coord(x.exterior), "holes": [coord(h) for h in x.interiors]}
        for x in sorted(parts(p), key=lambda x: -x.area)
      ]
      row["campus"] = parcels[0]
      if len(parcels) > 1:
        row["campusParts"] = parcels[1:]
    if a := t.get("amenity"):
      row["use"] = a
    if kind in SCHOOL and p.area > 0:
      school_areas[k] = p
    if t.get("building"):
      row["siteBuilding"] = t["building"]
    sites[k] = row
    geos[k] = p
  school_ids = list(school_areas)
  polygons = s.STRtree(list(school_areas.values()))
  # Main-site points are already metric viewer coordinates in the v326 receipt.
  for item in inventory["records"]:
    if not item.get("schoolType") or item["category"] != "school":
      continue
    code = item["id"].split("/")[-1]
    pos = s.Point(*item["geometry"]["coordinates"])
    if not state.covers(pos):
      continue
    candidates = [school_ids[j] for j in polygons.query(pos, predicate="covered_by")]
    if not candidates:
      k = "s" + code
      row = sites[k] = {
        "id": k,
        "x": round(pos.x, 3),
        "z": round(pos.y, 3),
        "buildings": [],
        "name": item["name"],
        "type": "school",
        "address": item["address"],
      }
      geos[k] = pos
    else:
      k = min(candidates, key=lambda i: (school_areas[i].area, i))
      row = sites[k]
    row.setdefault("schoolCodes", []).append(code)
    if row["name"] and row["name"] != item["name"] and len(row["schoolCodes"]) == 1:
      row["mappedName"] = row["name"]
    row.setdefault("officialTypes", []).append(item["schoolType"])
    if len(row["schoolCodes"]) == 1:
      row["name"] = item["name"]
      row["type"] = school_type(item["schoolType"])
    elif item["name"] not in row["name"].split(" / "):
      row["name"] += " / " + item["name"]
  # Build a spatial index once, then stream the building pass in batches.
  # Non-buildings never own a house merely because they are nearby.
  spatial_ids = [
    k for k in sites if sites[k]["type"] != "memorial" or "siteBuilding" in sites[k]
  ]
  spatial = s.STRtree([geos[k] for k in spatial_ids])
  for batch in batch_geoms(rows()):
    arr = project(s.from_wkb([b[2] for b in batch]))
    ai, qi = spatial.query(arr, predicate="intersects")
    options = defaultdict(set)
    for i, q in zip(ai, qi, strict=True):
      options[i].add(spatial_ids[q])
    for i, ids in options.items():
      key, t, _ = batch[i]
      geo = arr[i]
      if not geo.is_valid:
        geo = s.make_valid(geo)
      for no, p in enumerate(parts(geo)):
        if p.area < 10 or not state.covers(p.representative_point()):
          continue
        for candidate in sorted(ids):
          row = sites[candidate]
          site = geos[candidate]
          if key != candidate:
            if site.geom_type == "Point":
              if not p.covers(site):
                continue
            elif row.get("siteBuilding") or site.intersection(p).area < p.area * 0.95:
              continue
          body = shell(key if no == 0 else f"{key}/{no}", t, p)
          if (
            site.geom_type == "Point"
            and row["type"] in RELIGIOUS | {"music"}
            and t["building"] not in PLACES
          ):
            body["shared"] = True
          if site.geom_type == "Point" and t["building"] in {
            "apartments",
            "residential",
            "commercial",
            "office",
            "hotel",
            "house",
          }:
            body["shared"] = True
          row["buildings"].append(body)
  for row in sites.values():
    row["buildings"].sort(key=lambda b: b["id"])
  return merge_observations(sites)


def base(name):
  # Compare whole words and spellings; never merge based on proximity.
  return re.sub(r"[^a-z0-9äöü]+", "", name.lower().replace("ß", "ss"))


def merge_observations(sites):
  # Co-located teaching programmes and different names stay separate.
  # Collapse only a corroborated, identical location and identity.
  by_building = defaultdict(list)
  accepted = {}
  for k in sorted(
    sites,
    key=lambda key: (
      not bool(sites[key].get("schoolCodes")),
      not bool(sites[key].get("campus")),
      not bool(sites[key].get("siteBuilding")),
      key,
    ),
  ):
    row = sites[k]
    refs = {b["id"] for b in row["buildings"]}
    canonical = base(row["name"])
    related = {old for n in refs for old in by_building[n]}

    def same(a, b):
      return a == b or (a in SCHOOL and b in SCHOOL)

    for other in sorted(related):
      kept = accepted[other]
      if not same(kept["type"], row["type"]):
        continue
      if len(refs) > 1 or row.get("campus") or row.get("schoolCodes"):
        continue
      if not canonical and not kept["name"]:
        continue
      if (
        canonical
        and canonical != base(kept["name"])
        and canonical != base(kept.get("mappedName", ""))
      ):
        continue
      if (
        row.get("religion")
        and kept.get("religion")
        and kept["religion"] != row["religion"]
      ):
        continue
      kept.setdefault("corroboratingIds", []).append(k)
      for field in ("street", "number", "oldName", "denomination", "religion"):
        if row.get(field):
          kept.setdefault(field, row[field])
      break
    else:
      accepted[k] = row
      for ref in refs:
        by_building[ref].append(k)
  for row in accepted.values():
    row["name"] = " ".join(row["name"].split())
  return sorted(accepted.values(), key=lambda x: x["id"])


SOURCES = {
  "berlin-boundaries-v200-source.json.gz": "f1edef9a87c35b27991f4b521988852c5a810dcee185cc9c9136844ef3905a52",
  "public-institutions-v326-inventory.json.gz": "d54783e7d245ee6c280eba87157e19b09fff71e458e07f0fae84c12dc52eb362",
}
PBF_DIGEST = "057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1"
PACK_DIGEST = "e285a6e87ea4036841e69d901d911ac6b6bc00d622d0a238b29c4c2dbe112b58"


def check_source(path, expected):
  with path.open("rb") as src:
    digest = hashlib.file_digest(src, "sha256").hexdigest()
  if digest != expected:
    raise ValueError(
      f"Unexpected SHA-256 for {path} ({digest}). Review source changes before updating the snapshot."
    )


def main():
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("pbf", type=Path, help="Pinned Geofabrik Berlin PBF")
  parser.add_argument(
    "output", type=Path, help="Output JSON profile for the v406 packer"
  )
  parser.add_argument(
    "--sources",
    type=Path,
    default=Path(__file__).resolve().parents[1] / "geo_data" / "regierungsviertel",
  )
  parser.add_argument(
    "--archive", type=Path, help="Optional retained gzip copy of the exact JSON"
  )
  args = parser.parse_args()
  check_source(args.pbf, PBF_DIGEST)
  inputs = []
  for name, digest in SOURCES.items():
    path = args.sources / name
    check_source(path, digest)
    with gzip.open(path, "rt", encoding="utf-8") as src:
      inputs.append(json.load(src))
  result = make(lambda: extract(args.pbf), *inputs)
  data = json.dumps(result, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
  digest = hashlib.sha256(data).hexdigest()
  if digest != PACK_DIGEST:
    raise ValueError(
      f"Unexpected v406 output digest {digest}. Check the documented build environment."
    )
  args.output.write_bytes(data)
  if args.archive is not None:
    args.archive.write_bytes(gzip.compress(data, compresslevel=9, mtime=0))
  print(
    len(result),
    "records and",
    len({b["id"] for row in result for b in row["buildings"]}),
    "building outlines",
  )


if __name__ == "__main__":
  main()
