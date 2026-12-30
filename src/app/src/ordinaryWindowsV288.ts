/** A bounded interpretation of already authored storey/bay axes. LoD2 does
 * not survey openings: these remain explicitly estimated facade fittings. */
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, InstancedBufferAttribute, InstancedMesh, MeshBasicMaterial, MeshStandardMaterial, Material, type Mesh } from "three";
import { registerGroundRangeShaderWrapperV383 } from "./groundRangeShaderProvenanceV383";

export type WindowSourceV288 = { id: string; ring: number[][]; holes?: number[][][]; y0_dm: number; h_dm: number };
export type OrdinaryPaneV288 = { x: number; y: number; z: number; dx: number; dz: number; nx: number; nz: number; width: number; height: number };
export const ORDINARY_WINDOWS_V288_LIMIT = 100000;
export const ORDINARY_WINDOW_BATCH_NAME = "Estimated ordinary windows on retained storey and bay axes v288";
const verifiedWindowGeometry = new WeakSet<BufferGeometry>();
const finishedWindowMaterials = new WeakSet<Material>();
let sourceTemplate: BufferGeometry | undefined;

function createWindowTemplate(): BufferGeometry {
  const positions: number[] = [], colors: number[] = [], tone = new Color();
  const quad = (x0: number, y0: number, x1: number, y1: number, z: number, hex: number) => {
    tone.setHex(hex);
    for (const [x, y] of [[x0,y0],[x1,y0],[x1,y1],[x0,y0],[x1,y1],[x0,y1]]) { positions.push(x,y,z); colors.push(tone.r,tone.g,tone.b); }
  };
  quad(-.59,-.55,.59,.55,0,0xb9b6a9);
  quad(-.52,-.5,.52,.5,.012,0x596666);
  quad(-.46,-.46,.46,.46,.024,0x8d9e9f);
  quad(-.02,-.46,.02,.46,.036,0xb5b8af);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute(positions,3)); geometry.setAttribute("color",new Float32BufferAttribute(colors,3)); geometry.computeVertexNormals();
  return geometry;
}

// The source-owner transactions compare every primitive word (including the
// original uniform glazing). Worker transfers restore materials independently,
// so verify their actual template before installing the presentation finish.
function isWindowTemplate(geometry: BufferGeometry): boolean {
  if (verifiedWindowGeometry.has(geometry)) return true;
  if (geometry.index !== null) return false;
  sourceTemplate ??= createWindowTemplate();
  for (const key of ["position", "color", "normal"]) {
    const actual = geometry.getAttribute(key), expected = sourceTemplate.getAttribute(key);
    if (!actual || actual.count !== expected.count || actual.itemSize !== 3) return false;
    for (let i = 0; i < expected.count; i++) {
      for (let c = 0; c < 3; c++) {
        if (actual.getComponent(i,c) !== expected.getComponent(i,c)) return false;
      }
    }
  }
  verifiedWindowGeometry.add(geometry);
  return true;
}

const glassDelta = new Color(0x8d9e9f).sub(new Color(0x798989)).toArray().join(", ");
export function bindOrdinaryWindowFinish(mesh: Mesh, material: Material | Material[]): void {
  if (mesh.name !== ORDINARY_WINDOW_BATCH_NAME || !(mesh instanceof InstancedMesh) ||
      !(material instanceof MeshBasicMaterial || material instanceof MeshStandardMaterial) ||
      finishedWindowMaterials.has(material) || !isWindowTemplate(mesh.geometry)) return;
  const previous = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.onBeforeCompile = function (shader, renderer) {
    previous.call(this,shader,renderer);
    const varying = "varying vec4 vPaneDetail;\n";
    shader.vertexShader = varying + shader.vertexShader.replace("#include <color_vertex>", `#include <color_vertex>
vPaneDetail = vec4(position, fract(float(gl_InstanceID) * .618034));
#ifdef USE_COLOR
 if (position.z == 0.024) {
   vColor.rgb += sign(position.y) * vec3(${glassDelta});
 } else if (position.z == 0.012) {
   // The existing reveal lies between the plaster surround and the glass.
   // Darken the recessed head while the lower return catches diffuse light.
   vColor.rgb *= 1.0 - 0.24 * sign(position.y);
 } else if (position.z == 0.036) {
   // A narrow light and shade return gives the centre bar two legible sides.
   vColor.rgb *= 1.0 - 0.08 * sign(position.x);
 }
#endif`);
    // Use the existing four layers of the stock window. At street scale
    // show the shadow cast by the reveal, a fanlight, blinds and a stone lip.
    shader.fragmentShader = varying + shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
vec2 panePixel = max(fwidth(vPaneDetail.xy), vec2(.001));
float paneClarity = 1.0 - smoothstep(.032, .17, max(panePixel.x, panePixel.y));
if (paneClarity > 0.0) {
  vec2 p = vPaneDetail.xy;
  if (abs(vPaneDetail.z - .024) < .001) {
    float recess = max(smoothstep(.316,.458,p.y), smoothstep(.34,.46,-p.x));
    float blind = step(.73,vPaneDetail.w) * smoothstep(.04,.087,p.y+.90*(vPaneDetail.w-.85));
    float slat = (abs(fract(p.y*18.)-.5)-.25)*(1.-smoothstep(.011,.047,panePixel.y));
    vec3 paneTint = mix(diffuseColor.rgb * vec3(.71,.86,.95)*(.67+.53*vPaneDetail.w),vec3(.50,.47,.39)*(1.+.44*slat),blind*.82);
    float fanlight = 1.0-smoothstep(.012,.019 + panePixel.y*.5,abs(p.y-.205));
    float sashShadow = 1.-smoothstep(.008,.045+panePixel.y,abs(p.y-.166));
    float edgeLight = smoothstep(.389,.43,p.x)*(1.-smoothstep(.43,.45,p.x));
    paneTint = mix(paneTint,vec3(.63,.62,.56),fanlight) *
      (1.0-.52*recess-.26*sashShadow+.46*edgeLight);
    diffuseColor.rgb = mix(diffuseColor.rgb,paneTint,paneClarity);
  } else if (vPaneDetail.z < .001) {
    float lip = smoothstep(.49,.51,-p.y) - 1.7*smoothstep(.522,.55,-p.y);
    diffuseColor.rgb *= 1.0 + paneClarity * (.38*lip - .18*smoothstep(.47,.55,p.y));
  }
}`);
  };
  registerGroundRangeShaderWrapperV383(previous, material.onBeforeCompile);
  material.customProgramCacheKey = () => key + "|ordinary-window-glass-v395-mullion-v420";
  material.needsUpdate = true;
  finishedWindowMaterials.add(material);
}

export function createOrdinaryWindowsV288(panes: readonly OrdinaryPaneV288[]): InstancedMesh {
  if (panes.length > ORDINARY_WINDOWS_V288_LIMIT) throw new Error("Ordinary facade fitting budget exceeded");
  const geometry = createWindowTemplate();
  verifiedWindowGeometry.add(geometry);
  const day = new MeshBasicMaterial({vertexColors:true,side:DoubleSide}), night = new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.95});
  // Three initializes every matrix to identity. These static panes already
  // have complete source transforms, so fill their final Float32 buffer once.
  const mesh = new InstancedMesh(geometry, day, 0);
  const transforms = new Float32Array(panes.length * 16);
  mesh.instanceMatrix = new InstancedBufferAttribute(transforms, 16);
  mesh.count = panes.length;
  for (let i = 0; i < panes.length; i++) {
    const pane = panes[i], offset = i * 16;
    transforms[offset] = pane.dx * pane.width;
    transforms[offset + 2] = pane.dz * pane.width;
    transforms[offset + 5] = pane.height;
    transforms[offset + 8] = pane.nx;
    transforms[offset + 10] = pane.nz;
    transforms[offset + 12] = pane.x;
    transforms[offset + 13] = pane.y;
    transforms[offset + 14] = pane.z;
    transforms[offset + 15] = 1;
  }
  mesh.instanceMatrix.needsUpdate=true; mesh.computeBoundingBox(); mesh.computeBoundingSphere();
  mesh.name=ORDINARY_WINDOW_BATCH_NAME;
  mesh.userData={dayMaterial:day,nightMaterial:night,textureFree:true,fullStaticDetailOnTouch:true,estimatedOpenings:true,sourceGeometryRetained:true,partyWallsExcluded:true};
  bindOrdinaryWindowFinish(mesh,day);
  bindOrdinaryWindowFinish(mesh,night);
  return mesh;
}
function inside(ring: number[][], x: number, z: number): boolean {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit;
  }
  return hit;
}
const bucketSizeDm = 320;

/** Reject covered party walls and internal part boundaries at each window.
 * A courtyard hole is open air. No source ring or building is modified. */
export function ordinaryWindowExposureV288(buildings: readonly WindowSourceV288[]) {
  type Footprint = { building: WindowSourceV288; minX: number; maxX: number; minZ: number; maxZ: number };
  const buckets = new Map<string, Footprint[]>();
  for (const b of buildings) {
    if (!b.ring.length) continue;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const [x,z] of b.ring) {
      minX = Math.min(minX,x); maxX = Math.max(maxX,x);
      minZ = Math.min(minZ,z); maxZ = Math.max(maxZ,z);
    }
    const footprint = { building: b, minX, maxX, minZ, maxZ };
    const lastX = Math.floor(maxX / bucketSizeDm), lastZ = Math.floor(maxZ / bucketSizeDm);
    for (let x = Math.floor(minX / bucketSizeDm); x <= lastX; x++)
      for (let z = Math.floor(minZ / bucketSizeDm); z <= lastZ; z++) {
        const key = `${x}:${z}`, list = buckets.get(key);
        if (list) list.push(footprint);
        else buckets.set(key,[footprint]);
      }
  }
  return (id: string, x: number, y: number, z: number): boolean => {
    const dx = x * 10, dz = z * 10;
    for (const {building: b, minX, maxX, minZ, maxZ} of buckets.get(`${Math.floor(dx / bucketSizeDm)}:${Math.floor(dz / bucketSizeDm)}`) ?? [])
      if (b.id !== id && dx >= minX && dx <= maxX && dz >= minZ && dz <= maxZ && y * 10 > b.y0_dm - .1 && y * 10 < b.y0_dm + b.h_dm + .1 &&
          inside(b.ring, dx, dz) && !(b.holes ?? []).some(h => inside(h, dx, dz))) return false;
    return true;
  };
}
