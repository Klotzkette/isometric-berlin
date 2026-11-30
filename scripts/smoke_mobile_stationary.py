"""Exercise a stationary iPhone-sized WebKit city, followed by two real zooms.

Run with uv run --with playwright python scripts/smoke_mobile_stationary.py URL.
"""

import argparse
import asyncio
import json
import sys
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from smoke_mode_continuity import PROBE

# These are the exact street packets intersecting the conservative terrain
# envelope at the authored iPhone gate camera, including both edge neighbours.
GATE_ROADS = [
  *(f"restored-{kind}-{cell}" for kind in ("asphalt", "paving")
    for cell in ("-2-0", "-1--1", "-1-0", "0-0", "1-0")),
  *(f"restored-kerbs-{cell}" for cell in ("-1--1", "-1-0", "1-0")),
]

ARM_ZOOM = """(button, direction) => {
  window.__stationaryZoom = null;
  button.addEventListener('pointerdown', event => {
    if (!event.isTrusted || event.pointerType !== 'touch') return;
    const r = window.__modeContinuityRuntime(), renderer = r.renderer, render = renderer.render;
    const eye = r.camera.position.clone(), distance = eye.distanceTo(r.controls.target);
    renderer.render = function (scene, camera, ...args) {
      const result = render.call(this, scene, camera, ...args);
      if (scene !== r.scene || camera !== r.camera) return result;
      const newDistance = camera.position.distanceTo(r.controls.target);
      const {frame, triangles} = this.info.render;
      if (direction * (distance - newDistance) <= 0.01 ||
          camera.position.distanceToSquared(eye) < 0.0001 || triangles < 1000) return result;
      this.render = render;
      const receipt = {eyeBefore: eye.toArray(), eye: camera.position.toArray(),
        distanceBefore: distance, distance: newDistance, frame, triangles,
        batches: r.progressiveWorldBatches.length};
      // The composer finishes its remaining passes before this microtask inserts the fence.
      queueMicrotask(() => {
        const gl = renderer.getContext(), fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!fence) { window.__stationaryZoom = {error: 'No GPU fence'}; return; }
        gl.flush();
        const poll = () => {
          const status = gl.clientWaitSync(fence, 0, 0);
          if (status === gl.TIMEOUT_EXPIRED && !gl.isContextLost()) { setTimeout(poll, 25); return; }
          gl.deleteSync(fence);
          window.__stationaryZoom = status === gl.CONDITION_SATISFIED || status === gl.ALREADY_SIGNALED
            ? receipt : {error: 'Lost graphics context or failed GPU fence'};
        };
        poll();
      });
      return result;
    };
  }, {once: true, capture: true});
}"""


async def exercise(page, url, seconds, minimum_batches):
  parts = urlsplit(url)
  query = dict(parse_qsl(parts.query), lang="de", theme="day")
  await page.goto(urlunsplit(parts._replace(query=urlencode(query), fragment="landmark=brandenburger-tor")),
                  wait_until="domcontentloaded")
  await page.wait_for_function("""() => {
    const p = window.__readModeContinuity(), r = window.__modeContinuityRuntime();
    const button = document.querySelector('button[aria-label="Vergrößern"]:not(:disabled)');
    if (!button || !p?.initialFocusApplied || p.mode !== 'day' || !p.ready || !p.presented ||
        !r.firstCityFrameRendered || document.querySelector('.app-shell')?.getAttribute('aria-busy') !== 'false' ||
        document.querySelector('.brand-mobile strong')?.textContent?.trim() !== 'Brandenburger Tor') return false;
    const b = button.getBoundingClientRect();
    return b.width > 0 && b.height > 0 &&
      document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('button') === button;
  }""", timeout=150_000)
  start = asyncio.get_running_loop().time()
  print(json.dumps({"ready": "Brandenburger Tor", "holdSeconds": seconds,
                    "minimumBatches": minimum_batches}), flush=True)
  await asyncio.sleep(seconds)
  await page.wait_for_function(
    """({minimum, roads}) => {
      const r = window.__modeContinuityRuntime();
      if (!r?.isoWorld || r.progressiveWorldBatches.length < minimum) return false;
      const live = new Set(r.isoWorld.children.filter(o => o.visible && o.userData.exactSourceRoad)
        .map(o => o.userData.progressiveWorldBatchId));
      return roads.every(id => live.has(id));
    }""", arg={"minimum": minimum_batches, "roads": GATE_ROADS}, timeout=75_000)
  for name, direction in (("Vergrößern", 1), ("Verkleinern", -1)):
    button = page.get_by_role("button", name=name, exact=True)
    await button.evaluate(ARM_ZOOM, direction)
    await button.tap(timeout=30_000)
    handle = await page.wait_for_function("() => window.__stationaryZoom", timeout=45_000)
    receipt = await handle.json_value()
    if "error" in receipt:
      raise RuntimeError(receipt["error"])
    print(json.dumps({"action": name, "secondsAfterReady": round(asyncio.get_running_loop().time() - start, 2),
                      **receipt}), flush=True)


async def close_with_deadline(close, label):
  failure = sys.exception()
  try:
    await asyncio.wait_for(close(), timeout=10)
  except Exception as error:
    if failure is None:
      raise
    failure.add_note(f"{label} cleanup failed: {error!r}")


async def main(url, seconds, minimum_batches):
  from playwright.async_api import async_playwright

  pw = await async_playwright().start()
  try:
    browser = await pw.webkit.launch()
    try:
      context = await browser.new_context(**pw.devices["iPhone 16"], locale="de-DE")
      await context.add_init_script(PROBE)
      page = await context.new_page()
      crash = asyncio.Event()
      page.on("crash", lambda: crash.set())
      run = asyncio.create_task(exercise(page, url, seconds, minimum_batches))
      crashed = asyncio.create_task(crash.wait())
      try:
        done, _ = await asyncio.wait((run, crashed), timeout=seconds + 420,
                                     return_when=asyncio.FIRST_COMPLETED)
        if crash.is_set():
          raise RuntimeError("WebKit tab crashed")
        if run not in done:
          raise TimeoutError("No response from the viewer within the host deadline")
        await run
      finally:
        for task in (run, crashed):
          task.cancel()
        await asyncio.wait((run, crashed), timeout=2)
    finally:
      await close_with_deadline(browser.close, 'WebKit browser')
  finally:
    await close_with_deadline(pw.stop, 'Playwright driver')


def nonnegative(value):
  number = int(value)
  if number < 0:
    raise argparse.ArgumentTypeError("expected a non-negative integer")
  return number


if __name__ == "__main__":
  parser = argparse.ArgumentParser(description=__doc__)
  parser.add_argument("url", help="Viewer URL, e.g. https://klotzkette.github.io/isometric-berlin/")
  parser.add_argument("--seconds", type=nonnegative, default=245,
                      help="Minimum stationary time after usable gate controls appear (default: 245)")
  parser.add_argument("--minimum-batches", type=nonnegative, default=40,
                      help="Minimum total streamed city batches (default: 40). All 13 gate road packets are also required.")
  args = parser.parse_args()
  asyncio.run(main(args.url, args.seconds, args.minimum_batches))
