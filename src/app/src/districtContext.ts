import {
  BufferAttribute, BufferGeometry, Group, LinearFilter, LinearSRGBColorSpace,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, NearestFilter, ShaderChunk, Texture, type Material,
} from "three";
import owners from "./data/districtContext/owners.json";
import { districtContextImageUrl } from "./districtContextImage";
import type { VisualMode } from "./visualMode";
import { schwellenraumMaterialFor } from "./visual-modes/schwellenraum/materialGrade";

// Packed in manifest order by scripts/build_district_context.py. Each picture is
// independently clipped against its original ground, even for coincident tiles.
const tiles = owners as [string, number, number][];
const columns = 48;
const rows = Math.ceil(tiles.length / columns);
const corners = [0, 1, 2, 0, 2, 3];

// Adjacent atlas slots rarely touch on the map. A linear sample just inside a
// tile used to mix in another district's colour or fail the .999 alpha test.
// Clamp only the outer half texel, preserving the original 16 m registration
// and all interior clip masks. Resident eviction changes indices, never IDs.
const bounded = new WeakSet<Material>();
function isolateAtlasSlots(material: Material) {
  if (bounded.has(material)) return;
  bounded.add(material);
  const previous = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.onBeforeCompile = function(shader, renderer) {
    previous.call(this, shader, renderer);
    const varying = "flat varying vec2 vDistrictOrigin;\n";
    shader.vertexShader = varying + shader.vertexShader.replace("#include <uv_vertex>", `
#include <uv_vertex>
int districtSlot = gl_VertexID / 4;
vDistrictOrigin = vec2(districtSlot % ${columns}, ${rows - 1} - districtSlot / ${columns}) * 32.0;`);
    shader.fragmentShader = varying + shader.fragmentShader.replace("#include <map_fragment>", `
vec2 districtStep = 1.0 / vec2(textureSize(map, 0));
vec2 districtUv = clamp(vMapUv, (vDistrictOrigin + 0.5) * districtStep, (vDistrictOrigin + 31.5) * districtStep);
${ShaderChunk.map_fragment.replace("vMapUv", "districtUv")}`);
  };
  material.customProgramCacheKey = () => key + "|district-slot-clamp";
  material.needsUpdate = true;
}

export function createDistrictContext(invalidate: () => void) {
  const indices = new Uint16Array(tiles.length * 6);
  const positions = new Float32Array(tiles.length * 12);
  const normals = new Float32Array(positions.length);
  const uv = new Float32Array(tiles.length * 8);
  const slots = new Map<string, number>();
  for (let i = 0; i < tiles.length; i++) {
    const [id, west, north] = tiles[i];
    slots.set(id, i);
    const u = i % columns, v = Math.floor(i / columns);
    // Slightly below the published three-metre base. No geometry is added
    // to navigation or picking. Real mountains and roofs keep their heights.
    const y = 2.8;
    positions.set([west,y,north, west,y,north+512, west+512,y,north+512, west+512,y,north], i * 12);
    normals.set([0,1,0, 0,1,0, 0,1,0, 0,1,0], i * 12);
    uv.set([u/columns,1-v/rows, u/columns,1-(v+1)/rows,
      (u+1)/columns,1-(v+1)/rows, (u+1)/columns,1-v/rows], i * 8);
    for (let c = 0; c < corners.length; c++) indices[i * 6 + c] = i * 4 + corners[c];
  }
  const index = new BufferAttribute(indices, 1);
  const geometry = new BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new BufferAttribute(uv, 2));
  const map = new Texture();
  map.colorSpace = LinearSRGBColorSpace;
  map.generateMipmaps = false;
  map.minFilter = NearestFilter;
  // Clipped borders are transparent. Linear magnification softens the native
  // 16 m samples. A conservative alpha test keeps every footprint edge inside.
  map.magFilter = LinearFilter;
  const parameters = { map, alphaTest: .999, depthWrite: false };
  const day = new MeshBasicMaterial(parameters);
  const lit = new MeshStandardMaterial({ ...parameters, roughness: 1, metalness: 0 });
  const mesh = new Mesh(geometry, day as MeshBasicMaterial | MeshStandardMaterial);
  mesh.name = "District ground overview";
  mesh.visible = false;
  mesh.renderOrder = -1;
  mesh.raycast = () => {}; // Pedestrian teleport traverses the complete scene.
  const root = new Group();
  root.name = "Mapped district context";
  root.add(mesh);
  let requested: string | undefined;
  let pending: HTMLImageElement | undefined;
  let retry: ReturnType<typeof setTimeout> | undefined;
  let attempts = 0;
  let disposed = false;

  function cancelPending() {
    clearTimeout(retry);
    retry = undefined;
    if (!pending) return;
    pending.onload = pending.onerror = null;
    pending.removeAttribute("src");
    pending = undefined;
  }
  function requestImage() {
    if (!requested || pending || disposed) return;
    attempts++;
    const image = new Image();
    pending = image;
    image.decoding = "async";
    image.onload = () => {
      if (image !== pending) return;
      pending = undefined;
      image.onload = image.onerror = null;
      map.image = image;
      map.needsUpdate = true;
      mesh.visible = true;
      invalidate();
    };
    image.onerror = () => {
      if (pending !== image) return;
      image.onload = image.onerror = null;
      pending = undefined;
      if (attempts < 3) retry = setTimeout(requestImage, 500 * attempts);
    };
    image.src = requested;
  }
  function resumeOnline() {
    if (mesh.visible || pending || disposed) return;
    clearTimeout(retry);
    attempts = 0;
    requestImage();
  }
  window.addEventListener("online", resumeOnline);
  return {
    root,
    get textureBytes() {
      const image = map.image as HTMLImageElement | null;
      return image ? image.naturalWidth * image.naturalHeight * 4 : 0;
    },
    setResident(id: string, resident: boolean) {
      const slot = slots.get(id);
      if (slot === undefined) return;
      const base = slot * 4, offset = slot * 6;
      if ((indices[offset + 1] === base) === resident) return;
      // Same frame as publication/eviction, with one small shared index buffer.
      for (let i = 0; i < 6; i++) indices[offset + i] = base + (resident ? 0 : corners[i]);
      index.needsUpdate = true;
      invalidate();
    },
    setMode(mode: VisualMode) {
      const native = mode === "minecraft";
      mesh.material = native || mode === "night" ? lit : mode === "schwellenraum"
        ? schwellenraumMaterialFor(mesh, day) as MeshBasicMaterial : day;
      isolateAtlasSlots(mesh.material);
      const url = districtContextImageUrl(mode);
      if (requested === url) return;
      requested = url;
      cancelPending();
      mesh.visible = false;
      map.dispose();
      map.image = null;
      attempts = 0;
      requestImage();
    },
    dispose() {
      disposed = true;
      window.removeEventListener("online", resumeOnline);
      cancelPending();
      root.removeFromParent();
      geometry.dispose();
      day.dispose(); lit.dispose();
      mesh.userData.schwellenraumMaterial?.dispose();
      map.dispose(); map.image = null;
    },
  };
}
