import { InstancedMesh, Material, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector2 } from "three";
import type { VisualMode } from "./visualMode";

import { finishPaints, finishes, strengths, type Finish, type SurfaceFinish } from "./architecturalFinishTypes";
import { civicArchitecturalFinish } from "./civicArchitecturalFinish";
import { skylineArchitecturalFinish } from "./skylineFinishes";
import { registerGroundRangeShaderWrapperV383 } from "./groundRangeShaderProvenanceV383";

// These batches own the indicated surface. Other batches can combine trees,
// paving, buildings or signs into the same paint and deliberately stay outside.
const surfaces = new Map<string, Finish>([
  ["LoD2 prism buildings", "masonry"],
  ["LoD2 distant building shells", "masonry"],
  ["Berliner Dom retained LoD2 footprint", "masonry"],
  ["Altes Museum retained LoD2 wings and courts", "masonry"],
  ["Museum island details ionic", "masonry"],
  ["Moltkebrücke ornamental stone bodies", "masonry"],
  ["Berliner Dom copper main cupola", "patina"],
  ["Berliner Dom corner copper cupola", "patina"],
  ["Museum island details bronze", "patina"],
  ["Brandenburg Gate pavilion patinated gable roof", "patina"],
  ["Goldelse gilded Viktoria bodies", "patina"],
  ["bridge structure lamps", "glass"],
  ["Moltkebrücke ornamental stone lamps", "glass"],
  ["LoD2 glass prisms", "glass"],
  ["Kollhoff recessed window panes", "glass"],
  ["Charite aluminium facade window panes", "glass"],
  ["Hauptbahnhof 321 m east-west glass roof", "glass"],
  ["Hauptbahnhof 180 m north-south hall", "glass"],
  ["Hauptbahnhof entrance cantilevered glass canopy", "glass"],
  ["Hauptbahnhof v291 glazing", "glass"],
  ["24-sector glass envelope with 13 glazed rows", "glass"],
  ["Chancellery photo v287 clear louvre glazing", "glass"],
  ["Chancellery retained rounded glazed vestibule v289", "glass"],
]);

const vertexDeclaration = "varying vec3 vArchitecturalView;";
const fragmentDeclaration = vertexDeclaration + "\nuniform vec2 uArchitecturalSheen;";

// Fragment derivatives also give the right plane on the compact city prisms
// that carry no normals. mvPosition already includes batching and instancing.
// Grounded city prisms have two endpoint heights per wall. Interpolation
// supplies the local floor phase and distance to the eaves without a buffer.
// Upper-storey panels with both ends off the datum retain their own trim.
const cityElevation = `
float wallHeight = (modelMatrix * vec4(transformed, 1.0)).y - 3.0;
vWallElevation = abs(wallHeight) < .015 ? vec2(0.) :
  vec2(1., max(1., floor(wallHeight / 3.35 + .5)));
`;

// Treptow's glass lights use the local coordinates of the existing box.
// Derive pitch once per corner, so no additional instance data travels to the GPU.
const spreeVertex = `
vec2 panelSize = vec2(length(instanceMatrix[0].xz), instanceMatrix[1].y);
vec2 divisions = max(vec2(1.), floor(panelSize / vec2(1.63,1.30) + .5));
if (panelSize.y > 8. && panelSize.y < 9.) divisions.y = 6.;
if (panelSize.y < 2.) divisions = vec2(2.,2.);
vSpreePanel = vec4((position.xy+.5)*divisions,fract(float(gl_InstanceID)*.618034),position.y);
`;

const dayFinish = `
if (uArchitecturalSheen.x > 0.0 && surfaceStrength.x > 0.0) {
  vec3 across = dFdx(vArchitecturalView), down = dFdy(vArchitecturalView);
  #ifdef SPREE_GLAZING
    vec2 gridPixel = max(vec2(.001),fwidth(vSpreePanel.xy));
  #endif
  vec3 plane = cross(across, down);
  vec3 n = plane * inversesqrt(max(dot(plane, plane), 1e-20));
  vec3 sun = mat3(viewMatrix) * vec3(-0.530, 0.684, 0.502);
  float facing = dot(n, sun);
  vec3 base = clamp(outgoingLight, 0.0, 1.0);
  vec3 room = 1.0 - base;
  // Separate warm sunlit planes from sides receiving cooler skylight.
  outgoingLight += base * surfaceStrength.x * (
    room * max(0.0, facing) * vec3(1.54, 1.30, 1.05) +
    min(0.0, facing) * vec3(1.55, 1.18, .78));
  // Only previously identified wall paint can receive joints. Project in
  // metres so that adjacent panels keep their courses while the camera moves.
  float footprint = max(dot(across,across), dot(down,down));
  if (surfaceStrength.y == 0.0 && footprint < .16 && abs(dot(n,viewMatrix[1].xyz)) < .025) {
    vec3 wall = vArchitecturalView * mat3(viewMatrix) + cameraPosition;
    float pixel = sqrt(footprint);
    float y = wall.y - 3.0;
    float band = mod(y+.18,3.35);
    float trim = 0.0;
    #ifdef CITY_WALL_ELEVATION
      if (vWallElevation.x > .0001 && vWallElevation.x < .99995 && y > 0.) {
        float height = y / vWallElevation.x;
        if (height >= 4.0) {
          float below = height - y;
          float width = .5 * pixel;
          float lip = 1.0 - smoothstep(.10,.18+width,below);
          float soffit = 1.0 - smoothstep(.055,.24+width,abs(below-.27));
          float sill = 1.0 - smoothstep(.04,.11+width,abs(y-.67));
          trim = .20*lip - .28*soffit + .14*sill - .16*(1.0-smoothstep(.55,.69,y));
          // Centre the repetition on the wall's fitted storeys. Avoid a
          // second strip of trim across the foot of the building.
          float phase = fract(vWallElevation.y + .05);
          band = mix(.8, phase * 3.35, smoothstep(.7,1.1,y));
        }
      }
    #endif
    // The cornice projects beyond its shadow, with a second, narrower
    // drip moulding. Stop before either fine bead can alias.
    float cornice = clamp((.088-abs(band-.22))/(.055+pixel)+.5,0.,1.);
    float shadow = clamp((.108-abs(band-.104))/(.075+pixel)+.5,0.,1.);
    float bead = clamp((.027-abs(band-.363))/(.023+pixel)+.5,0.,1.);
    float relief = (trim + .23*cornice - .31*shadow + .13*bead) * (1.0-smoothstep(.10,.40,pixel));
    if (pixel < .095) {
      // Stagger the short joints. Blend the two axes at diagonal corners.
      vec2 axis = (n * mat3(viewMatrix)).zx;
      vec2 seam = abs(fract(wall.xz/1.26 + .5*floor(y/.56))-.5)*1.26;
      vec2 joints = 1.0-smoothstep(vec2(.005),vec2(.014+pixel*.5),seam);
      float bed = mod(y,.56);
      float joint = max(dot(joints,axis*axis),1.0-smoothstep(.004,.019+pixel*.5,min(bed,.56-bed)));
      float bevel = clamp((.021-abs(bed-.513))/(.02+pixel)+.5,0.,1.);
      float ashlar = 1.0-smoothstep(3.0,3.38,y);
      relief += ((.045+.135*ashlar)*bevel - (.13+.20*ashlar)*joint)
        *(1.0-smoothstep(.018,.095,pixel));
    }
    outgoingLight *= 1.0 + relief;
  }
  if (surfaceStrength.y > 0.0) {
    vec3 eye = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-vArchitecturalView);
    vec3 reflected = reflect(-eye, n);
    float sky = clamp(0.5 + 0.5 * dot(reflected, viewMatrix[1].xyz), 0.0, 1.0);
    float gleam = max(0.0, dot(reflected, sun));
    gleam *= gleam;
    gleam *= gleam;
    vec3 silver = vec3(0.68, 0.86, 1.0) * (0.10 + 0.46 * sky * sky);
    if (abs(surfaceStrength.y-.26)<.001) {
      // A cool horizon in vertical glazing, fading to the old distant tint.
      float angle = 1.0 - clamp(dot(eye,n),0.0,1.0);
      float horizon = smoothstep(.45,.57,sky);
      float rim = 1.0 - smoothstep(.0,.11,abs(sky-.52));
      vec3 tint = mix(vec3(.48,.69,.78), vec3(.31,.60,.94), horizon);
      silver += (tint * (.35*horizon + .66*angle*angle) + vec3(.24,.25,.23)*rim)
        * (1.0-smoothstep(.12,1.8,footprint));
    }
    #ifdef SPREE_GLAZING
      if (abs(surfaceStrength.y-.26)<.001) {
        // The narrow metal lines converge to their area average at distance.
        // Each light has a darker head and a lower reflective sill.
        vec2 cell = fract(vSpreePanel.xy);
        vec2 line = clamp((.029-min(cell,1.-cell))/gridPixel+.5,0.,1.);
        float sharp = 1.-smoothstep(.20,.80,max(gridPixel.x,gridPixel.y));
        float bars = mix(.102,max(line.x,line.y),sharp);
        float roomId = fract(vSpreePanel.z + floor(vSpreePanel.x)*.382);
        float blind = step(.87,roomId)*smoothstep(-.12,-.05,vSpreePanel.w);
        float glint = 1.-smoothstep(.0,.13+gridPixel.y,abs(cell.y-.64-.25*(cell.x-.5)));
        float shadow = smoothstep(.70,1.,cell.y);
        vec3 panel = outgoingLight * mix(vec3(.57,.78,.85),vec3(.97,1.11,.96),sky);
        panel *= .83+.17*roomId+sharp*(.22*vSpreePanel.w-.24*shadow);
        panel += sharp*blind*vec3(.107,.117,.102);
        panel += glint*sharp*step(.61,roomId)*vec3(.125,.120,.096);
        outgoingLight = mix(panel,vec3(.027,.051,.056),bars*.87);
        silver *= 1.-bars;
      }
    #endif
    vec3 gold = vec3(1.0, 0.92, 0.76) * (0.54 * gleam * gleam);
    outgoingLight += room * (0.16 + 0.72 * base) * surfaceStrength.y * (silver + gold);
  }
}
`;

type SurfaceMaterial = MeshBasicMaterial | MeshStandardMaterial;
type Uniform = { value: unknown };
type Selector = { key: string; declarations: string; choice: string; uniforms: Record<string, Uniform> };
const bindings = new WeakMap<Material, { gate: Vector2; profile: unknown }>();
const claims = new WeakMap<Material, unknown>();
const conflict = Symbol("shared with another surface");
const wholeSurface: Selector = { key: "", declarations: "", choice: "", uniforms: {} };

function bucket(count: number) {
  return 2 ** Math.ceil(Math.log2(Math.max(1, count)));
}

function selectPaint(mesh: Mesh, profile: Exclude<SurfaceFinish, string>, material: SurfaceMaterial): Selector {
  const paints = finishPaints(profile);
  const size = bucket(paints.length);
  const table = new Float32Array(size * 4);
  const instanceColor = mesh instanceof InstancedMesh ? mesh.instanceColor : null;
  const attribute = instanceColor ?? mesh.geometry.getAttribute("color");
  const byteColor = attribute?.normalized && attribute.array instanceof Uint8Array;
  for (const [i, { color, id }] of paints.entries()) {
    const offset = i * 4;
    color.toArray(table, offset);
    if (byteColor) {
      for (let c = offset; c < offset + 3; c++) table[c] = Math.round(table[c] * 255) / 255;
    }
    table[offset + 3] = id;
  }
  return {
    key: "paint" + size,
    uniforms: { uArchitecturalPaint: { value: table }, uBodyPaint: { value: material.color } },
    declarations: `uniform vec4 uArchitecturalPaint[${size}];
uniform vec3 uBodyPaint;
float architecturalRole() {
  #ifdef USE_INSTANCING_COLOR
    vec3 paint = instanceColor.rgb;
  #elif defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    vec3 paint = color.rgb;
  #else
    vec3 paint = uBodyPaint;
  #endif
  for (int i = 0; i < ${size}; i++) {
    vec4 swatch = uArchitecturalPaint[i];
    if (all(lessThanEqual(abs(swatch.rgb - paint), vec3(0.000016)))) return swatch.w;
  }
  return 0.0;
}`,
    choice: "architecturalRole()",
  };
}

function selectRuns(runs: number[]): Selector {
  const size = bucket(Math.ceil(runs.length / 4));
  const data = new Uint32Array(size * 4);
  data.set(runs);
  return {
    key: "runs" + size, choice: "architecturalRole()",
    uniforms: { uArchitecturalRuns: { value: data }, uArchitecturalRunCount: { value: runs.length } },
    declarations: `uniform highp uvec4 uArchitecturalRuns[${size}];
uniform int uArchitecturalRunCount;
float architecturalRole() {
  uint vertex = uint(gl_VertexID);
  int low = 0, high = uArchitecturalRunCount;
  for (int step = 0; step < ${Math.ceil(Math.log2(size * 4 + 1))}; step++) {
    if (low >= high) break;
    int mid = (low + high) / 2;
    uint code = uArchitecturalRuns[mid / 4][mid % 4];
    uint start = code >> 13u;
    uint end = start + ((code >> 2u) & 2047u);
    if (vertex < start) high = mid;
    else if (vertex > end) low = mid + 1;
    else return float((code & 3u) + 1u);
  }
  return 0.0;
}`,
  };
}

const taggedSurface: Selector = {
  key: "attribute", declarations: "attribute float architecturalFinishId;",
  choice: "architecturalFinishId", uniforms: {},
};
const chooseStrength = [
  "vec2 architecturalStrength(float role) {",
  ...finishes.map((finish, i) => `if (role == ${i + 1}.0) return vec2(${strengths[finish].join(", ")});`),
  "return vec2(0.0); }",
].join("\n");

function install(material: SurfaceMaterial, profile: unknown, selector: Selector, city: boolean, spree: boolean) {
  const gate = new Vector2();
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  const mixed = !!selector.choice;
  const varying = (mixed ? "varying vec2 vArchitecturalStrength;\n" : "") +
    (city ? "#define CITY_WALL_ELEVATION\nvarying vec2 vWallElevation;\n" : "") +
    (spree ? "#define SPREE_GLAZING\nvarying vec4 vSpreePanel;\n" : "");
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material, shader, renderer);
    Object.assign(shader.uniforms, selector.uniforms);
    shader.uniforms.uArchitecturalSheen = { value: gate };
    shader.vertexShader = [vertexDeclaration, varying, selector.declarations, mixed ? chooseStrength : "",
      shader.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvArchitecturalView = mvPosition.xyz;" +
        (mixed ? "\nvArchitecturalStrength = architecturalStrength(" + selector.choice + ");" : "") +
        (city ? cityElevation : "") + (spree ? spreeVertex : ""))].join("\n");
    shader.fragmentShader = fragmentDeclaration + "\n" + varying + shader.fragmentShader.replace(
      "#include <opaque_fragment>", "vec2 surfaceStrength = " + (mixed ? "vArchitecturalStrength" : "uArchitecturalSheen") +
        ";\n" + dayFinish + "\n#include <opaque_fragment>",
    );
  };
  registerGroundRangeShaderWrapperV383(previous, material.onBeforeCompile);
  material.customProgramCacheKey = () => key + "|architectural-sheen|" + selector.key + (city ? "|city" : "") + (spree ? "|spree" : "");
  material.needsUpdate = true;
  const binding = { gate, profile };
  bindings.set(material, binding);
  return binding;
}

/** Runs inside the presentation walk for both initial and subsequently added geometry. */
export function presentArchitecturalSheen(mesh: Mesh, mode: VisualMode): void {
  const material = mesh.userData.dayMaterial instanceof Material ? mesh.userData.dayMaterial : mesh.material;
  if (!(material instanceof MeshBasicMaterial || material instanceof MeshStandardMaterial)) return;
  let binding = bindings.get(material);
  if (mode !== "day") { binding?.gate.set(0, 0); return; }

  const legacy = surfaces.get(mesh.name);
  const runs: number[] | undefined = mesh.userData.architecturalRuns;
  const tagged = mesh.geometry.hasAttribute("architecturalFinishId");
  const authored = legacy ?? civicArchitecturalFinish(mesh) ?? skylineArchitecturalFinish(mesh);
  const profile = runs ?? (tagged ? taggedSurface : authored);
  // One material can also paint neighbouring lettering, trees or furniture.
  // An incompatible owner keeps the original shared paint throughout.
  if (!legacy) {
    if (claims.has(material) && claims.get(material) !== profile) {
      claims.set(material, conflict);
      binding?.gate.set(0, 0);
      return;
    }
    claims.set(material, profile);
  }
  if (!profile) return;
  if (!binding) {
    let selector = wholeSurface;
    if (runs) selector = selectRuns(runs);
    else if (tagged) selector = taggedSurface;
    else if (authored && typeof authored !== "string") selector = selectPaint(mesh, authored, material);
    binding = install(material, profile, selector,
      mesh.userData.surroundingCity === true && (!!runs || tagged),
      mesh instanceof InstancedMesh && mesh.userData.treptowGlazing === true);
  }
  if (binding.profile !== profile) return;
  if (!runs && !tagged && typeof authored === "string") binding.gate.set(...strengths[authored]);
  else binding.gate.set(1, 0);
}
