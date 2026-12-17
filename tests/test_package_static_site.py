from __future__ import annotations

import errno
import functools
import http.client
import importlib.util
import json
import os
import socket
import stat
import tarfile
import threading
import zipfile
from pathlib import Path
from types import ModuleType

import pytest


def load_script_module(name: str, relative_path: str) -> ModuleType:
  root = Path(__file__).resolve().parents[1]
  module_path = root / relative_path
  spec = importlib.util.spec_from_file_location(name, module_path)
  assert spec is not None
  assert spec.loader is not None
  module = importlib.util.module_from_spec(spec)
  spec.loader.exec_module(module)
  return module


def load_module_path(name: str, module_path: Path) -> ModuleType:
  spec = importlib.util.spec_from_file_location(name, module_path)
  assert spec is not None
  assert spec.loader is not None
  module = importlib.util.module_from_spec(spec)
  spec.loader.exec_module(module)
  return module


def test_write_launchers_use_shared_port_fallback_server(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )

  package_static_site.write_launchers(tmp_path)

  serve_script = tmp_path / "serve-local.py"
  assert serve_script.exists()
  if os.name == "nt":
    assert serve_script.stat().st_mode & stat.S_IWRITE
  else:
    assert serve_script.stat().st_mode & stat.S_IXUSR
  serve_text = serve_script.read_text(encoding="utf-8")
  assert "first_available_port(args.host, args.port)" in serve_text
  assert "--host" in serve_text
  assert "--port" in serve_text
  assert "--no-open" in serve_text
  assert "if not args.no_open" in serve_text
  assert 'START_PAGE = "index.html"' in serve_text
  assert "require_package_files(root)" in serve_text
  assert "verify_procedural_scene(root)" in serve_text
  assert 'scene.get("schema_version") != 3' in serve_text
  assert "scene_path.parent.iterdir()" in serve_text
  assert "cache_control_for_path(self.path)" in serve_text
  assert 'protocol_version = "HTTP/1.1"' in serve_text
  assert "daemon_threads = True" in serve_text
  assert "flush=True" in serve_text
  assert "/{START_PAGE}" in serve_text
  assert "BrokenPipeError" in serve_text
  assert "ConnectionResetError" in serve_text
  assert not (tmp_path / "start-mac.command").exists()
  assert (tmp_path / "OPEN-3D-MAC.command").stat().st_mode & stat.S_IXUSR
  assert "serve-local.py" in (tmp_path / "OPEN-3D-MAC.command").read_text()
  assert "serve-local.py" in (tmp_path / "OPEN-3D-WINDOWS.bat").read_text()

  mac_notes = (tmp_path / "start-mac-if-needed.txt").read_text(encoding="utf-8")
  linux = (tmp_path / "start-linux.sh").read_text(encoding="utf-8")
  windows = (tmp_path / "start-windows.bat").read_text(encoding="utf-8")
  assert "right-click" in mac_notes
  assert "python3 serve-local.py" in mac_notes
  assert "index.html address" in mac_notes
  assert "python3 serve-local.py" in linux
  assert "py -3 serve-local.py" in windows
  assert "-m http.server" not in mac_notes
  assert "-m http.server" not in linux
  assert "-m http.server" not in windows


def test_write_start_here_provides_file_safe_3d_help_and_http_redirect(
  tmp_path: Path,
) -> None:
  package = load_script_module("package_static_site", "scripts/package_static_site.py")
  checker = load_script_module(
    "release_start_guide", "scripts/check_release_readiness.py"
  )
  (tmp_path / "index.html").write_text(
    '<script type="module" src="./assets/index.js"></script>'
  )
  package.write_start_here(tmp_path)
  html = (tmp_path / "START-HERE.html").read_text()
  assert checker.package_start_here_failures(html, "fixture") == []
  assert "mapImage" not in html
  assert "overview.png" not in html
  assert "regierungsviertel.dzi" not in html
  assert len(html.encode()) < 8_000


def test_start_guide_does_not_require_legacy_map_assets(tmp_path: Path) -> None:
  package = load_script_module(
    "package_missing_build", "scripts/package_static_site.py"
  )
  with pytest.raises(SystemExit, match="Missing packaged 3D viewer"):
    package.write_start_here(tmp_path)
  (tmp_path / "index.html").write_text("3D app")
  package.write_start_here(tmp_path)
  assert (tmp_path / "START-HERE.html").is_file()


def test_generated_server_rejects_retired_webgl_asset(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site_server_integrity", "scripts/package_static_site.py"
  )
  package_static_site.write_launchers(tmp_path)
  mesh_root = tmp_path / "mesh" / "regierungsviertel"
  mesh_root.mkdir(parents=True)
  (mesh_root / "scene.json").write_text(
    json.dumps(
      {
        "schema_version": 3,
        "base_tiles": [],
        "surface_detail_tiles": [],
        "hero_details": [],
        "render_strategy": {
          "kind": "procedural-drawn",
          "exact_building_limits": {"desktop": 12000, "mobile": 5000},
          "legacy_photogrammetry_removed": True,
        },
      }
    ),
    encoding="utf-8",
  )
  server = load_module_path("generated_local_server", tmp_path / "serve-local.py")

  server.verify_procedural_scene(tmp_path)
  (mesh_root / "retired.glb").write_bytes(b"retired")

  with pytest.raises(SystemExit, match="Retired binary assets remain"):
    server.verify_procedural_scene(tmp_path)


def test_generated_server_cache_policy_covers_100_requests(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site_server_cache", "scripts/package_static_site.py"
  )
  package_static_site.write_launchers(tmp_path)
  server = load_module_path("generated_cache_server", tmp_path / "serve-local.py")

  for index in range(100):
    suffix = ".json" if index % 2 == 0 else ".html"
    policy = server.cache_control_for_path(f"/asset-{index}{suffix}?v=1")
    expected = (
      "public, max-age=31536000, immutable" if suffix == ".json" else "no-cache"
    )
    assert policy == expected
  assert ".glb" not in server.QuietHandler.extensions_map
  assert server.QuietHandler.protocol_version == "HTTP/1.1"
  assert server.ReusableTCPServer.daemon_threads is True


def test_generated_server_serves_exact_single_road_ranges(tmp_path: Path) -> None:
  package = load_script_module("package_road_ranges", "scripts/package_static_site.py")
  package.write_launchers(tmp_path)
  module = load_module_path("generated_road_ranges", tmp_path / "serve-local.py")
  assets = tmp_path / "assets"
  assets.mkdir()
  road = assets / "restoredRoadSurfaces-v376-ABxy_123.bin"
  content = bytes(range(256)) * 1024
  road.write_bytes(content)
  url = "/assets/" + road.name + "?v=1"
  handler = functools.partial(module.QuietHandler, directory=str(tmp_path))
  with module.ReusableTCPServer(("127.0.0.1", 0), handler) as server:
    worker = threading.Thread(target=server.serve_forever, args=(0.01,), daemon=True)
    worker.start()
    connection = http.client.HTTPConnection(*server.server_address, timeout=5)
    try:

      def get(headers, method="GET", path=url):
        connection.request(method, path, headers=headers)
        response = connection.getresponse()
        return response.status, response.headers, response.read()

      size = len(content)
      for name in (
        "orbital--5_-1-A0xy_123.bin",
        "orbital-1_2-B02xyAbc.bin",
        "potsdamBase-57-AD_e8GFk.bin",
      ):
        (assets / name).write_bytes(content)
        status, headers, body = get({"Range": "bytes=338-631"}, path="/assets/" + name)
        assert (status, body) == (206, content[338:632])
        assert headers["Content-Range"] == f"bytes 338-631/{size}"
      for request, start, end in (
        ("0-3", 0, 3),
        ("19-", 19, size - 1),
        ("-17", size - 17, size - 1),
        ("154-9999999999999999999999999", 154, size - 1),
        ("-999999", 0, size - 1),
      ):
        status, headers, body = get({"Range": "bytes=" + request})
        assert (status, body) == (206, content[start : end + 1])
        assert headers["Accept-Ranges"] == "bytes"
        assert headers["Content-Range"] == f"bytes {start}-{end}/{size}"
        assert int(headers["Content-Length"]) == end - start + 1
        assert headers["Content-Type"] == "application/octet-stream"

      for request in (f"{size}-", "2-1", "-0", "-", "0-1,4-5", "0-abc"):
        status, headers, body = get({"Range": "bytes=" + request})
        assert (status, headers["Content-Range"], body) == (416, f"bytes */{size}", b"")

      for fields in (
        {},
        {"Range": "frames=1-3"},
        {"Range": "bytes=1-2", "If-Range": '"stale"'},
      ):
        status, headers, body = get(fields)
        assert (status, headers["Accept-Ranges"], body) == (200, "bytes", content)
        assert "Content-Range" not in headers
      status, headers, body = get({"Range": "bytes=0-2"}, method="HEAD")
      assert (status, int(headers["Content-Length"]), body) == (200, size, b"")

      (assets / "restoredRoadSurfaces-v376-empty.bin").touch()
      status, headers, body = get(
        {"Range": "bytes=0-"}, path="/assets/restoredRoadSurfaces-v376-empty.bin"
      )
      assert (status, headers["Content-Range"], body) == (416, "bytes */0", b"")

      # Closing a partially read response must leave the threaded server usable.
      interrupted = http.client.HTTPConnection(*server.server_address, timeout=5)
      interrupted.request("GET", url, headers={"Range": "bytes=0-"})
      response = interrupted.getresponse()
      assert response.read(1) == content[:1]
      response.close()
      interrupted.close()
      assert get({"Range": "bytes=12-12"})[2] == content[12:13]
    finally:
      connection.close()
      server.shutdown()
      worker.join()


def test_repo_server_uses_static_asset_cache_without_stale_html() -> None:
  serve_local_viewer = load_script_module(
    "serve_local_viewer_cache", "scripts/serve_local_viewer.py"
  )

  assert (
    serve_local_viewer.cache_control_for_path("/mesh/lod2-prisms.json?hash=abc")
    == "public, max-age=0, must-revalidate"
  )
  assert serve_local_viewer.cache_control_for_path("/index.html") == "no-cache"
  assert serve_local_viewer.cache_control_for_path("/scene.json") == (
    "public, max-age=0, must-revalidate"
  )
  assert ".glb" not in serve_local_viewer.QuietHandler.extensions_map
  assert serve_local_viewer.ReusableTCPServer.daemon_threads is True


def test_package_readme_mentions_version_and_port_fallback(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  mesh_dir = tmp_path / "mesh" / "regierungsviertel"
  mesh_dir.mkdir(parents=True)
  (mesh_dir / "scene.json").write_text(
    json.dumps(
      {
        "render_strategy": {
          "exact_building_limits": {"desktop": 12000, "mobile": 5000},
          "source_building_count": 29818,
        },
      }
    ),
    encoding="utf-8",
  )

  package_static_site.write_readme(tmp_path)

  readme = (tmp_path / "README.txt").read_text(encoding="utf-8")
  assert package_static_site.PACKAGE_VERSION in readme
  assert "Versunken" in readme
  assert "Flooded Berlin" in readme
  assert "sechs Darstellungen" in readme
  assert "START-HERE.html" in readme
  assert "2D-Notansicht" not in readme
  assert "START-HERE.html is a file-safe launch guide" in readme
  assert "OPEN-3D-MAC.command" in readme
  assert "Rechtsklick" in readme
  assert "nächsten freien Port" in readme
  assert "next free port" in readme
  assert "German/English" in readme
  assert "Touchscreen" in readme
  assert "--no-open --port 8770" in readme
  assert "29,818" in readme
  assert "12,000" in readme
  assert "5,000" in readme
  assert "Kindertransport visual references: © Pauline Ahrens, 2021" in readme
  assert "visual_reference_attribution.json" in readme


def test_write_package_manifest_records_version_hashes_and_attribution(
  tmp_path: Path,
) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  dzi = tmp_path / "dzi" / "regierungsviertel"
  dzi.mkdir(parents=True)
  files = {
    "START-HERE.html": b"<html></html>",
    "dzi/regierungsviertel/pedestrian_map.png": b"minimap",
    "dzi/regierungsviertel/startup-map.jpg": b"backdrop",
    "dzi/regierungsviertel/landmarks.json": b"{}",
    "dzi/regierungsviertel/tiergartentunnel.json": b'{"routes":[]}',
    "dzi/regierungsviertel/visual_reference_attribution.json": b"{}",
    "dzi/regierungsviertel/wikimedia_attribution.json": b"{}",
    "mesh/regierungsviertel/scene.json": b'{"schema_version":3}',
    "mesh/regierungsviertel/ground-context.json": b'{"buildings":[],"trees":[]}',
    "mesh/regierungsviertel/lod2-prisms.json": b'{"buildings":[]}',
    "mesh/regierungsviertel/minecraft-voxels.json": b'{"buildings":[]}',
    "mesh/regierungsviertel/park-details.json": b"{}",
    "mesh/regierungsviertel/rail-lines.json": b"{}",
    "mesh/regierungsviertel/street-details.json": b"{}",
    "mesh/regierungsviertel/surface-polygons.json": b'{"roads":[]}',
    "mesh/surrounding-berlin-v159/manifest.json": b'{"schemaVersion":1}',
  }
  for relative, data in files.items():
    path = tmp_path / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)

  package_static_site.write_package_manifest(tmp_path)

  manifest = json.loads(
    (tmp_path / "package-manifest.json").read_text(encoding="utf-8")
  )
  assert manifest["package_version"] == package_static_site.PACKAGE_VERSION
  assert manifest["start_page_mode"] == "3d-launch-guide"
  assert manifest["full_3d_start_page"] == "index.html"
  assert "preferred_image" not in manifest
  assert "dzi_descriptor" not in manifest
  assert manifest["uses_google_content"] is False
  assert "OpenStreetMap contributors" in manifest["required_attribution"]
  assert "Pauline Ahrens, 2021" in manifest["required_attribution"]
  assert "manual-tiergartentunnel-entry-both-directions" in manifest["controls"]
  assert "guided-tiergartentunnel-flight-both-directions" not in manifest["controls"]
  assert manifest["assets"]["pedestrian_map"]["bytes"] == len(b"minimap")
  assert len(manifest["assets"]["pedestrian_map"]["sha256"]) == 64
  assert manifest["assets"]["ground_context"]["bytes"] > 0
  assert manifest["assets"]["visual_reference_attribution"]["bytes"] > 0
  assert manifest["assets"]["surface_source"]["bytes"] > 0
  assert manifest["assets"]["lod2_prisms"]["bytes"] > 0
  assert manifest["assets"]["minecraft_voxels"]["bytes"] > 0
  assert {entry["path"] for entry in manifest["assets"].values()} >= {
    "mesh/regierungsviertel/surface-polygons.json",
    "mesh/regierungsviertel/lod2-prisms.json",
    "mesh/regierungsviertel/park-details.json",
    "mesh/regierungsviertel/rail-lines.json",
  }
  assert all("\\" not in entry["path"] for entry in manifest["assets"].values())


def test_bundled_landmarks_match_public_viewer_landmarks() -> None:
  root = Path(__file__).resolve().parents[1]
  public_landmarks = (
    root / "src/app/public/dzi/regierungsviertel/landmarks.json"
  ).read_bytes()
  bundled_landmarks = (
    root / "src/app/src/data/regierungsviertel-landmarks.json"
  ).read_bytes()

  assert bundled_landmarks == public_landmarks


def test_copy_static_site_skips_duplicate_and_dev_files(
  tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )

  def fail_fast_copy(*_args: object, **_kwargs: object) -> None:
    raise AssertionError("copy_static_site must not use macOS fcopyfile fast paths")

  monkeypatch.setattr(package_static_site.shutil, "copy2", fail_fast_copy)
  monkeypatch.setattr(package_static_site.shutil, "copyfile", fail_fast_copy)

  source = tmp_path / "dist"
  source.mkdir()
  (source / "index.html").write_text("<html></html>", encoding="utf-8")
  (source / "index 2.html").write_text("duplicate", encoding="utf-8")
  (source / ".DS_Store").write_text("metadata", encoding="utf-8")
  duplicate_dir = source / "dzi 2"
  duplicate_dir.mkdir()
  (duplicate_dir / "tile.jpg").write_text("duplicate tile", encoding="utf-8")
  assets = source / "assets"
  assets.mkdir()
  (assets / "index.js").write_text("console.log('ok')", encoding="utf-8")
  (assets / "index.js.map").write_text("{}", encoding="utf-8")

  target = tmp_path / "package"
  package_static_site.copy_static_site(source, target)

  assert (target / "index.html").exists()
  assert (target / "assets" / "index.js").exists()
  assert not (target / "index 2.html").exists()
  assert not (target / ".DS_Store").exists()
  assert not (target / "dzi 2").exists()
  assert not (target / "assets" / "index.js.map").exists()


def test_copy_static_site_retries_finder_metadata_race(
  tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
  package_static_site = load_script_module(
    "package_static_site_finder_race", "scripts/package_static_site.py"
  )
  source = tmp_path / "dist"
  source.mkdir()
  (source / "index.html").write_text("<html></html>", encoding="utf-8")
  target = tmp_path / "package"
  target.mkdir()
  (target / "stale.html").write_text("old", encoding="utf-8")
  real_rmtree = package_static_site.shutil.rmtree
  calls = 0

  def finder_race(path: Path) -> None:
    nonlocal calls
    calls += 1
    if calls == 1:
      (Path(path) / ".DS_Store").write_text("metadata", encoding="utf-8")
      raise OSError(errno.ENOTEMPTY, "Directory not empty", path)
    real_rmtree(path)

  monkeypatch.setattr(package_static_site.shutil, "rmtree", finder_race)

  package_static_site.copy_static_site(source, target)

  assert calls == 2
  assert (target / "index.html").exists()
  assert not (target / "stale.html").exists()
  assert not (target / ".DS_Store").exists()


def test_copy_static_site_does_not_follow_symlinks(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site_symlink", "scripts/package_static_site.py"
  )
  source = tmp_path / "dist"
  source.mkdir()
  outside = tmp_path / "outside.txt"
  outside.write_text("must not be packaged", encoding="utf-8")
  (source / "linked.txt").symlink_to(outside)
  (source / "index.html").write_text("<html></html>", encoding="utf-8")

  target = tmp_path / "package"
  package_static_site.copy_static_site(source, target)

  assert (target / "index.html").exists()
  assert not (target / "linked.txt").exists()


def test_zip_package_skips_stale_duplicate_files(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  package_dir = tmp_path / package_static_site.PACKAGE_NAME
  package_dir.mkdir()
  (package_dir / "index.html").write_text("<html></html>", encoding="utf-8")
  (package_dir / "index 2.html").write_text("duplicate", encoding="utf-8")
  (package_dir / "README.txt").write_text("readme", encoding="utf-8")
  (package_dir / "README 2.txt").write_text("duplicate", encoding="utf-8")
  (package_dir / ".DS_Store").write_text("metadata", encoding="utf-8")
  duplicate_dir = package_dir / "dzi 2"
  duplicate_dir.mkdir()
  (duplicate_dir / "tile.jpg").write_text("duplicate tile", encoding="utf-8")

  zip_path = tmp_path / "package.zip"
  package_static_site.zip_package(package_dir, zip_path)

  with zipfile.ZipFile(zip_path) as archive:
    names = set(archive.namelist())

  assert f"{package_static_site.PACKAGE_NAME}/index.html" in names
  assert f"{package_static_site.PACKAGE_NAME}/README.txt" in names
  assert f"{package_static_site.PACKAGE_NAME}/index 2.html" not in names
  assert f"{package_static_site.PACKAGE_NAME}/README 2.txt" not in names
  assert f"{package_static_site.PACKAGE_NAME}/.DS_Store" not in names
  assert f"{package_static_site.PACKAGE_NAME}/dzi 2/tile.jpg" not in names


def test_remove_unwanted_package_paths_deletes_stale_duplicates(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  package_dir = tmp_path / package_static_site.PACKAGE_NAME
  package_dir.mkdir()
  (package_dir / "README.txt").write_text("readme", encoding="utf-8")
  (package_dir / "README 2.txt").write_text("duplicate", encoding="utf-8")
  duplicate_dir = package_dir / "assets 2"
  duplicate_dir.mkdir()
  (duplicate_dir / "index.js").write_text("duplicate asset", encoding="utf-8")
  hidden_dir = package_dir / ".metadata"
  hidden_dir.mkdir()
  (hidden_dir / "state").write_text("hidden", encoding="utf-8")

  package_static_site.remove_unwanted_package_paths(package_dir)

  assert (package_dir / "README.txt").exists()
  assert not (package_dir / "README 2.txt").exists()
  assert not duplicate_dir.exists()
  assert not hidden_dir.exists()


def test_zip_package_preserves_executable_launcher_modes(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  package_dir = tmp_path / package_static_site.PACKAGE_NAME
  package_dir.mkdir()
  package_static_site.write_launchers(package_dir)

  zip_path = tmp_path / "package.zip"
  package_static_site.zip_package(package_dir, zip_path)

  with zipfile.ZipFile(zip_path) as archive:
    modes = {
      info.filename: (info.external_attr >> 16) & 0o777 for info in archive.infolist()
    }
    timestamps = {info.filename: info.date_time for info in archive.infolist()}

  prefix = package_static_site.PACKAGE_NAME
  assert modes[f"{prefix}/serve-local.py"] & stat.S_IXUSR
  assert f"{prefix}/start-mac.command" not in modes
  assert not modes[f"{prefix}/start-mac-if-needed.txt"] & stat.S_IXUSR
  assert modes[f"{prefix}/start-linux.sh"] & stat.S_IXUSR
  assert not modes[f"{prefix}/start-windows.bat"] & stat.S_IXUSR
  assert set(timestamps.values()) == {package_static_site.ZIP_TIMESTAMP}


def test_zip_package_is_deterministic(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site", "scripts/package_static_site.py"
  )
  package_dir = tmp_path / package_static_site.PACKAGE_NAME
  package_dir.mkdir()
  readme = package_dir / "README.txt"
  readme.write_text("readme", encoding="utf-8")
  script = package_dir / "start-linux.sh"
  script.write_text("#!/bin/sh\n", encoding="utf-8")
  script.chmod(script.stat().st_mode | stat.S_IXUSR)

  zip_a = tmp_path / "a.zip"
  zip_b = tmp_path / "b.zip"

  package_static_site.zip_package(package_dir, zip_a)
  os.utime(readme, (1_700_000_000, 1_700_000_000))
  os.utime(script, (1_800_000_000, 1_800_000_000))
  package_static_site.zip_package(package_dir, zip_b)

  assert zip_a.read_bytes() == zip_b.read_bytes()


def test_static_tarball_is_deterministic_and_link_free(tmp_path: Path) -> None:
  package_static_site = load_script_module(
    "package_static_site_tar", "scripts/package_static_site.py"
  )
  source = tmp_path / "dist"
  source.mkdir()
  (source / "index.html").write_text("<html></html>", encoding="utf-8")
  assets = source / "assets"
  assets.mkdir()
  script = assets / "index.js"
  script.write_text("console.log('ok')", encoding="utf-8")
  (assets / "index.js.map").write_text("{}", encoding="utf-8")

  tar_a = tmp_path / "a.tar.gz"
  tar_b = tmp_path / "b.tar.gz"
  package_static_site.tar_static_site(source, tar_a)
  os.utime(script, (1_800_000_000, 1_800_000_000))
  package_static_site.tar_static_site(source, tar_b)

  assert tar_a.read_bytes() == tar_b.read_bytes()
  with tarfile.open(tar_a, "r:gz") as archive:
    members = archive.getmembers()
  assert {member.name for member in members} == {
    "assets/index.js",
    "index.html",
  }
  assert all(member.isfile() for member in members)
  assert {member.mtime for member in members} == {package_static_site.ARCHIVE_MTIME}


def test_local_viewer_server_skips_busy_port() -> None:
  serve_local_viewer = load_script_module(
    "serve_local_viewer", "scripts/serve_local_viewer.py"
  )

  with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as occupied:
    occupied.bind(("127.0.0.1", 0))
    occupied.listen()
    busy_port = occupied.getsockname()[1]

    port = serve_local_viewer.first_available_port("127.0.0.1", busy_port)

  assert port != busy_port
  assert port > busy_port


def test_repo_local_viewer_suppresses_aborted_browser_requests() -> None:
  root = Path(__file__).resolve().parents[1]
  server_script = (root / "scripts" / "serve_local_viewer.py").read_text(
    encoding="utf-8"
  )

  assert "BrokenPipeError" in server_script
  assert "ConnectionResetError" in server_script


def test_packaging_drops_flat_exports_and_keeps_every_3d_asset(tmp_path: Path) -> None:
  package = load_script_module(
    "package_isometric_only", "scripts/package_static_site.py"
  )
  source = tmp_path / "source"
  target = tmp_path / "package"
  retained = {
    "index.html": b"3d",
    "assets/viewer.js": b"three",
    "dzi/regierungsviertel/pedestrian_map.png": b"minimap",
    "dzi/regierungsviertel/startup-map.jpg": b"startup",
    "dzi/regierungsviertel/landmarks.json": b"landmarks",
    "dzi/regierungsviertel/tiergartentunnel.json": b"tunnel",
    "dzi/regierungsviertel/wikimedia_attribution.json": b"credits",
    "dzi/regierungsviertel/visual_reference_attribution.json": b"credits2",
    **{
      f"mesh/regierungsviertel/{name}.json": name.encode()
      for name in (
        "scene",
        "ground-context",
        "lod2-prisms",
        "minecraft-voxels",
        "park-details",
        "rail-lines",
        "street-details",
        "surface-polygons",
      )
    },
  }
  retired = (
    "regierungsviertel_files/0/0_0.jpg",
    "regierungsviertel_files/8/0_0.jpg",
    "overview.png",
    "overview_source.png",
    "reference_map.png",
    "regierungsviertel.dzi",
    "preview.html",
  )
  files = {
    **retained,
    **{f"dzi/regierungsviertel/{name}": b"retired" for name in retired},
  }
  for relative, body in files.items():
    path = source / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(body)
  package.copy_static_site(source, target)
  package.ensure_public_viewer_support_copied(source, target)
  assert {
    p.relative_to(target).as_posix(): p.read_bytes()
    for p in target.rglob("*")
    if p.is_file()
  } == retained
  # ZIP and tar filter an already staged legacy file too.
  stale = target / "dzi/regierungsviertel/overview.png"
  stale.write_bytes(b"retired")
  package.zip_package(target, tmp_path / "viewer.zip")
  package.tar_static_site(target, tmp_path / "viewer.tar.gz")
  with zipfile.ZipFile(tmp_path / "viewer.zip") as archive:
    assert set(archive.namelist()) == {f"package/{name}" for name in retained}
  with tarfile.open(tmp_path / "viewer.tar.gz") as archive:
    assert set(archive.getnames()) == set(retained)


def test_repo_server_requires_real_3d_build_instead_of_flat_preview(
  tmp_path: Path,
) -> None:
  server = load_script_module("server_isometric_only", "scripts/serve_local_viewer.py")
  preview = tmp_path / "src/app/public/dzi/regierungsviertel/preview.html"
  preview.parent.mkdir(parents=True)
  preview.write_text("obsolete")
  with pytest.raises(SystemExit, match="bun install && bun run build"):
    server.viewer_directory(tmp_path)
  dist = tmp_path / "src/app/dist"
  dist.mkdir(parents=True)
  (dist / "index.html").write_text("3D app")
  assert server.viewer_directory(tmp_path) == (dist, "/")
