"""Reproduce the v413 isolated draw tests. See ../performance-v413.md."""
import argparse
import json
import math
import shutil
import statistics
import subprocess
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
APP = ROOT / "src/app"
OLD = "2dcd36b493824acfaf204aa8f004673844598113"


def bundle():
    original = subprocess.check_output(
        ["git", "show", OLD + ":src/app/src/groundDrawRangesV383.ts"], cwd=ROOT, encoding="utf-8"
    )
    with tempfile.TemporaryDirectory(dir=APP) as directory:
        path = Path(directory)
        (path / "before.ts").write_text(original.replace('from "./', 'from "../src/'), encoding="utf-8")
        shutil.copyfile(HERE / "compare.js", path / "compare.js")
        subprocess.run(["bun", "build", "compare.js", "--target=browser", "--outfile=test.js"],
                       cwd=path, check=True)
        return (path / "test.js").read_bytes()


def measure(browser, script, mode, pairs, n):
    results = []
    hashes = {}
    for pair in range(pairs):
        page = browser.new_page(viewport={"width": 1024, "height": 768}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        # Fulfil the document in memory. All shaders and geometry live in the bundle.
        page.route("**/*", lambda route: route.fulfill(content_type="text/html", body="<body></body>"))
        page.goto("https://localhost/?" + mode)
        page.add_script_tag(content=script.decode("utf-8"))
        run = []
        for key in ["near", "mid", "far"]:
            for arm in ([0, 1] if pair % 2 == 0 else [1, 0]):
                result = page.evaluate("args => window.measure(args)", [key, arm, n])
                if errors or hashes.setdefault(key, result["hashes"]) != result["hashes"]:
                    raise ValueError(f"{mode}/{key} pair {pair}, arm {arm}: image mismatch or {errors}")
                run.append(result)
                print(mode, key, pair, arm, round(result["avg"], 2), "ms", flush=True)
        page.close()
        results.append(run)
    return results


def summary(pairs):
    mean = statistics.mean
    for key in ["near", "mid", "far"]:
        for arm in [0, 1]:
            rows = [r for pair in pairs for r in pair if r["key"] == key and r["arm"] == arm]
            ms = sorted((t for r in rows for t in r["times"]), reverse=True)
            lows = [1000 / mean(ms[:math.ceil(len(ms) * q)]) for q in (0.01, 0.001)]
            print(key, arm, "ms / 1% / 0.1% / first ms / draws / triangles / heap MB",
                  *(round(v, 2) for v in [mean(ms), *lows, mean(r["first"] for r in rows),
                    mean(r["calls"] for r in rows), mean(r["triangles"] for r in rows),
                    max(r["heap"] for r in rows) / 1e6]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["groups", "control"])
    parser.add_argument("output", type=Path, help="new JSON file")
    parser.add_argument("--chromium", default=shutil.which("chromium"))
    parser.add_argument("--smoke", action="store_true", help="one short pair for verification only")
    args = parser.parse_args()
    if args.output.exists():
        parser.error("Choose a new output file.")
    pairs, frames = (2, 16) if args.mode == "groups" else (8, 125)
    if args.smoke:
        pairs, frames = 1, 2
    script = bundle()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=[
            "--enable-precise-memory-info", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
            "--ignore-gpu-blocklist", "--disable-dev-shm-usage",
        ])
        result = measure(browser, script, args.mode, pairs, frames)
        browser.close()
    with args.output.open("x", encoding="utf-8") as out:
        json.dump(result, out)
    summary(result)


if __name__ == "__main__":
    main()
