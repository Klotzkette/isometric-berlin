import { BufferAttribute, type BufferGeometry, type Material, type Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import type { PrismBuilding, PrismWall } from "./IsometricCityWorld";
import { buildingAttributes, mappedStoreyProfile } from "./buildingAttributes";
import { registerGroundRangeShaderWrapperV383 } from "./groundRangeShaderProvenanceV383";
import receipt from "./data/mitteWindowsV412.json";

// Each sorted record contains two 32-bit guards and the offset of a bitset
// of exposed edges, in facadeWallsOf order. Never attach by colour alone.
let source: DataView | undefined;
const recordBytes = 10;
const masks = recordBytes * receipt.parts;
export function mitteWallMaskV412(building: PrismBuilding): number {
  let a = 2166136261, c = 2246822519;
  const word = (x: number) => {
    a = Math.imul(a ^ x, 16777619) >>> 0;
    c = Math.imul(c ^ x, 3266489917) >>> 0;
  };
  for (let i = 0; i < building.id.length; i++) word(building.id.charCodeAt(i));
  word(-1); word(building.h_dm); word(building.y0_dm); word(building.class); word(building.roof ?? 0);
  const contour = (ring: PrismBuilding["ring"]) => {
    word(ring.length);
    for (const point of ring) { word(point[0]); word(point[1]); }
  };
  contour(building.ring);
  if (building.holes) for (const hole of building.holes) contour(hole);
  word(-1);
  if (building.tone) for (const channel of building.tone) word(channel);
  source ??= new DataView(Uint8Array.from(atob(receipt.data), ch => ch.charCodeAt(0)).buffer);
  let lo = 0, hi = receipt.parts;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1, offset = mid * recordBytes;
    const cmp = source.getUint32(offset, true) - a || source.getUint32(offset + 4, true) - c;
    if (cmp < 0) lo = mid + 1;
    else if (cmp > 0) hi = mid;
    else return masks + source.getUint16(offset + 8, true);
  }
  return 0;
}

export function exposedMitteWallV412(mask: number, index: number): boolean {
  return !!(mask && (source!.getUint8(mask + (index >>> 3)) & (1 << (index & 7))));
}

// Pack two unsigned corner coordinates in one byte. Interpolation is done
// AFTER decoding in the vertex shader. Code zero on a whole face is inert.
const bayCounts = [0,1,2,3,4,5,6,7,8,9,10,12,15,19,24,32];
function bayCode(count: number) {
  let code = 1;
  while (code < 15 && count * 2 > bayCounts[code] + bayCounts[code + 1]) code++;
  return code;
}

export function mitteWallPlanV412(building: PrismBuilding, height: number) {
  if (height < 3.8) return;
  const mask = mitteWallMaskV412(building);
  if (!mask) return;
  const mapped = mappedStoreyProfile(buildingAttributes(building.id), height);
  const floors = mapped?.count ?? Math.max(1, Math.round(height / 3.45));
  if (floors > 15) return;
  return { mask, floors, mapped: !!mapped };
}
type Plan = NonNullable<ReturnType<typeof mitteWallPlanV412>>;

export class MitteWindowBatchV412 {
  private shells: number[] = [];
  private details = new Map<BufferGeometry, Uint8Array>();
  private walls = 0;
  private openings = 0;

  private layout(plan: Plan, wall: PrismWall) {
    const bays = bayCode(Math.round(wall.length / 3.18));
    this.openings += bayCounts[bays] * plan.floors;
    this.walls++;
    return bays;
  }

  shell(plan: Plan, wall: PrismWall, vertex: number): void {
    if (!exposedMitteWallV412(plan.mask, wall.index)) return;
    this.shells.push(vertex, this.layout(plan,wall), plan.floors << 4);
  }

  // Match both endpoints and both heights on the final extrusion. A cut,
  // collinear simplification or partial upper storey fails closed. None of
  // the roof, cornice or foundation geometry joins this lookup.
  detail(plan: Plan, body: BufferGeometry, walls: PrismWall[], y0: number, height: number, urban: boolean): void {
    const pos = body.getAttribute("position");
    let codes: Uint8Array | undefined;
    for (const wall of walls) {
      // The v288 physical pane batch already owns these mapped-storey faces.
      if ((plan.mapped && urban && wall.length >= 6) || !exposedMitteWallV412(plan.mask, wall.index)) continue;
      const x1 = wall.x1 + wall.dirX * wall.length, z1 = wall.z1 + wall.dirZ * wall.length;
      for (let start = 0; start + 5 < pos.count; start += 6) {
        let corners = 0, order = 0;
        for (let k = 0; k < 6; k++) {
          const i = start + k, x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const right = Math.abs(x - x1) < .001 && Math.abs(z - z1) < .001;
          if (!right && (Math.abs(x - wall.x1) >= .001 || Math.abs(z - wall.z1) >= .001)) break;
          const high = Math.abs(y - y0 - height) < .001;
          if (!high && Math.abs(y - y0) >= .001) break;
          const corner = Number(right) + 2 * Number(high);
          corners |= 1 << corner;
          order |= corner << (2 * k);
          if (k === 5 && corners === 15) {
            codes ??= new Uint8Array(pos.count);
            const bays = this.layout(plan, wall);
            for (let j = 0; j < 6; j++, order >>>= 2) {
              codes[start + j] = ((order & 1) ? bays : 0) | ((order & 2) ? plan.floors << 4 : 0);
            }
          }
        }
      }
    }
    if (codes) this.details.set(body, codes);
  }

  attach(mesh: Mesh, bodies?: readonly BufferGeometry[]): void {
    if (!this.walls) return;
    const bytes = new Uint8Array(mesh.geometry.getAttribute("position").count);
    if (bodies) {
      let start = 0;
      for (const body of bodies) {
        const part = this.details.get(body);
        if (part) bytes.set(part, start);
        start += body.getAttribute("position").count;
      }
    } else {
      for (let i = 0; i < this.shells.length; i += 3) {
        const v = this.shells[i], x = this.shells[i+1], y = this.shells[i+2];
        bytes[v+1] = x; bytes[v+2] = x | y; bytes[v+3] = y;
      }
    }
    mesh.geometry.setAttribute("mitteBay", new BufferAttribute(bytes, 1));
    mesh.userData.mitteWindowsV412 = { walls: this.walls, openings: this.openings, estimated: true };
    bindMitteWindowsV412(mesh, mesh.userData.dayMaterial);
    bindMitteWindowsV412(mesh, mesh.userData.nightMaterial);
  }
}

// Integrate the periodic aperture over the local pixel footprint, including
// the two adjoining half-cells. Even subpixel bays keep their mean glazing.
const finish = `
vec2 pixelMitte = max(fwidth(vMitteBay), vec2(0.0001));
if (vMitteBay.x > 0.0 && vMitteBay.y > 0.0) {
  vec2 width = min(pixelMitte, vec2(1.0));
  vec2 q = fract(vMitteBay) - vec2(.5,.5);
  vec2 d = abs(q);
  vec2 fill = vec2(.416,.557);
  vec2 reach = .5 * (width + fill);
  vec2 area = clamp(reach - d, vec2(0.0), min(width, fill));
  area = min(vec2(1.0), (area + max(reach + d - 1.0, vec2(0.0))) / width);
  float sampleSpan = max(pixelMitte.x,pixelMitte.y);
  float nearBay = 1.0 - smoothstep(.08,.55,sampleSpan);
  vec2 aa = 1./(width+vec2(.007));
  vec2 inside = clamp((d-.5*fill+.033)*aa+.5,0.,1.);
  float jamb = max(inside.x,inside.y);
  float bar = clamp((.012-d.x)*aa.x+.5,0.,1.);
  float transom = clamp((.013-abs(q.y-.109))*aa.y+.5,0.,1.);
  vec3 glass = mix(vec3(.048,.089,.115),vec3(.245,.351,.398),q.y+.5);
  float detail = clamp((.12-sampleSpan)*10.64,0.,1.);
  if (detail > 0.) {
    // All cuts share the bay coordinates and pixel filter. Evaluate the
    // head and left jamb as a single shadow along the recessed sash.
    vec2 room = floor(vMitteBay);
    float key = fract(dot(room,vec2(.371,.743)));
    float headShadow = clamp(max(q.y-.126,-q.x-.087)*10.,0.,1.);
    float blind = step(.69,key)*clamp((q.y+.7*(key-.83)-.035)*43.,0.,1.);
    float slat = abs(fract(q.y*32.)-.5)*clamp(1.3-width.y*50.,0.,1.);
    glass *= 1.+detail*(.50*key-.36);
    glass = mix(glass,vec3(.49,.458,.39)*(.87+.36*slat),.82*blind*detail);
    glass *= 1.-detail*.52*headShadow;
    // Alternating lintels and broad projecting sills with a shadow below.
    float cap = .11+.62*fract(room.y*.5);
    float ledge = clamp((.039-abs(q.y+.292))*34.48,0.,1.);
    float shade = clamp((.069-abs(q.y+.343))*19.23,0.,1.);
    float head = clamp((.05-abs(q.y-.306))*27.,0.,1.);
    diffuseColor.rgb *= 1.+detail*clamp((.286-d.x)*19.,0.,1.)*(.54*ledge-.48*shade+cap*head);
  }
  vec3 trim = mix(vec3(.64,.595,.49),vec3(.064,.061,.059),clamp((q.y+.26)*14.,0.,1.));
  trim += vec3(.26,.235,.21)*step(d.y,q.x);
  vec3 pane = mix(glass,trim,jamb);
  pane = mix(pane,vec3(.53,.515,.46),.84*max(bar,transom)*(1.-jamb));
  vec3 bay = mix(vec3(.164,.215,.23),pane,nearBay);
  diffuseColor.rgb = mix(diffuseColor.rgb,bay,area.x*area.y);
}
`;

const installed = new WeakSet<Material>();
export function bindMitteWindowsV412(mesh: Mesh, material: Material | Material[]) {
  if (!mesh.geometry.hasAttribute("mitteBay") ||
      !(material instanceof MeshBasicMaterial || material instanceof MeshStandardMaterial) ||
      installed.has(material)) return;
  const previous = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.onBeforeCompile = function(shader, renderer) {
    previous.call(this,shader,renderer);
    shader.vertexShader = "attribute float mitteBay; varying vec2 vMitteBay;\n" + shader.vertexShader.replace(
      "#include <color_vertex>", `#include <color_vertex>
      const float widths[16] = float[16](${bayCounts.map(n=>n.toFixed(1)).join(",")});
      vMitteBay = vec2(widths[int(mod(mitteBay,16.0))],floor(mitteBay/16.0));`);
    shader.fragmentShader = "varying vec2 vMitteBay;\n" + shader.fragmentShader.replace(
      "#include <color_fragment>", "#include <color_fragment>\n" + finish);
  };
  registerGroundRangeShaderWrapperV383(previous,material.onBeforeCompile);
  material.customProgramCacheKey = () => key + "|mitte-windows-412-relief420";
  installed.add(material);
}
