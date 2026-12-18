// Bundled in a temporary directory under src/app by compare.py.
import * as T from "three";
import { createParkSitesV190 } from "../src/ParkSitesV190";
import { createDistrictTownhallsV227 } from "../src/DistrictTownhallsV227";
import { createMitteHeritageV166 } from "../src/MitteHeritageV166";
import { createBayerCampusV277 } from "../src/BayerCampusV277";
import { createNorthV185 } from "../src/NorthV185";
import { createEuropacityRailV313 } from "../src/EuropacityRailV313";
import ground from "../public/mesh/regierungsviertel/ground-context.json";
import { installGroundDrawCullingV383 as before } from "./before";
import { installGroundDrawCullingV383 as after } from "../src/groundDrawRangesV383";

const singleGroup = location.search === "?control";
const scene = new T.Scene();
if (singleGroup) {
  scene.add(createMitteHeritageV166());
} else {
  scene.add(createParkSitesV190(), createDistrictTownhallsV227(), createMitteHeritageV166(),
    createBayerCampusV277(), createNorthV185(), createEuropacityRailV313(ground));
}
scene.updateMatrixWorld(true);
scene.background = new T.Color(0xe5e6db);
const groups = [];
scene.traverse(o => {
  if (!o.isMesh && !o.isLine) return;
  o.visible = o.isInstancedMesh === true && o.geometry instanceof T.BoxGeometry &&
    (!singleGroup || o.count === 2557) && (
      o.name.endsWith(" mapped benches, stone basin edges and rails") ||
      o.name.includes("v185 kulturbrauerei:") || o.name.includes("v185 hagenauer:") ||
      o.parent?.name === "Mitte parks cemeteries and measured historical buildings" ||
      o.name === "Europacity rails, girders and bridge fittings v313"
    );
  if (o.visible) groups.push([o.name || o.parent.name, o.count]);
});
if (groups.length !== (singleGroup ? 1 : 7)) throw Error("Unexpected scene");

function camera(key, i) {
  const c = new T.PerspectiveCamera(47, 1.6, 0.1, 50000);
  const phase = Math.sin(i * Math.PI / 8);
  if (singleGroup) {
    const h = { near: 42, mid: 241, far: 969 }[key];
    const a = 0.67 + 0.025 * phase;
    c.position.set(2188 + h * Math.sin(a), 21 + h, -1515 + h * Math.cos(a));
    c.lookAt(2188, 21, -1515);
  } else {
    const [a, b, d, x, y, z] = {
      near: [2200, 28.5, -1500, 2188, 21.3, -1515],
      mid: [5457.9, 324.3, -2052.6, 5250, 3, -2250],
      far: [6240, 1533, -1310, 5250, 3, -2250]
    }[key];
    const t = phase * (key === "near" ? 0.045 : 0.025);
    c.position.set(x + (a - x) * Math.cos(t) - (d - z) * Math.sin(t), b,
      z + (a - x) * Math.sin(t) + (d - z) * Math.cos(t));
    c.lookAt(x, y, z);
  }
  c.updateMatrixWorld();
  return c;
}

const renderer = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
const gl = renderer.getContext();
const variants = [before, after].map(install => {
  const proxy = { renderBufferDirect: renderer.renderBufferDirect.bind(renderer) };
  install(proxy);
  return proxy.renderBufferDirect;
});

// Include the GPU wait in each elapsed time. Never use readback in the viewer.
const pixel = new Uint8Array(4);
function elapsed(c) {
  const start = performance.now();
  renderer.render(scene, c);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  return performance.now() - start;
}
async function capture(c) {
  elapsed(c);
  const rgba = new Uint8Array(gl.drawingBufferHeight * gl.drawingBufferWidth * 4);
  gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", rgba));
  let count = 0;
  for (let i = 4; i < rgba.length; i += 4) {
    if (rgba[i] !== rgba[0] || rgba[i + 1] !== rgba[1] || rgba[i + 2] !== rgba[2]) count++;
  }
  return Array.from(bytes, x => x.toString(16).padStart(2, "0")).join("") + ":" + count;
}

window.measure = async ([key, arm, n]) => {
  renderer.renderBufferDirect = variants[arm];
  const views = Array.from({ length: 16 }, (_, i) => camera(key, i));
  renderer.setSize(512, 320, false);
  const first = elapsed(views[0]);
  const hashes = [];
  for (const i of [0, 4, 8, 12, 0]) hashes.push(await capture(views[i]));
  if (hashes[0] !== hashes[4]) throw Error("Unstable pose");
  renderer.setSize(128, 80, false);
  for (let i = 0; i < 3; i++) elapsed(views[i]);
  const times = [], calls = [], triangles = [], heaps = [];
  for (let i = 0; i < n; i++) {
    if (i % 20 === 0) {
      heaps.push(performance.memory.usedJSHeapSize);
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    times.push(Math.round(1000 * elapsed(views[i % 16])) / 1000);
    calls.push(renderer.info.render.calls);
    triangles.push(renderer.info.render.triangles);
  }
  if (gl.getError() || gl.isContextLost()) throw Error("WebGL error");
  const mean = values => values.reduce((a, b) => a + b) / values.length;
  return { key, arm, first, hashes, groups, calls: mean(calls), triangles: mean(triangles),
    heap: Math.max(...heaps), avg: mean(times), times };
};
