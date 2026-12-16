import {
  BufferAttribute, BufferGeometry, Color, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingChunkGeometry, SurroundingNavigation } from "./SurroundingCityGeometry";

// The ground rings and measured heights come from Geoportal Berlin LoD2.
// Storeys, loggias, panel joints, reveals and renovation colours are estimates.
// Use one opaque surface per face: no intersecting window sheets or z fighting.
const finish = `
  vec2 pitch = max(fwidth(vPanel.xy), vec2(0.001));
  if (vPanel.z > 0.0) {
    vec2 local = fract(vPanel.xy);
    float row = floor(vPanel.y);
    float bay = floor(vPanel.x);
    vec2 edge = abs(local - vec2(.5));
    vec2 aa = pitch * .5;
    float stair = 1.0 - step(.5, mod(bay + vPanel.w, 6.0));
    float loggia = (1.0 - step(1.5, mod(bay + vPanel.w + 3.0, 6.0))) * step(1.0, row);
    vec3 stucco = diffuseColor.rgb;
    vec3 enamel = mix(vec3(.26,.41,.42), vec3(.64,.35,.19), step(2.5,vPanel.w));
    vec3 plaster = mix(stucco, enamel, stair * .46);
    vec2 joint = smoothstep(vec2(.493) - aa, vec2(.493) + aa, edge);
    plaster *= 1.0 - .20 * max(joint.x, joint.y);
    vec2 size = mix(vec2(.31,.28), vec2(.44,.38), loggia);
    size.x -= stair * .12;
    vec2 reveal = 1.0 - smoothstep(size - aa, size + aa, edge);
    vec2 pane = 1.0 - smoothstep(size - .037 - aa, size - .037 + aa, edge);
    float mullion = smoothstep(.017-aa.x,.017+aa.x,abs(local.x-.47));
    float lintel = smoothstep(.015-aa.y,.015+aa.y,abs(local.y-.64));
    vec3 sky = mix(vec3(.062,.103,.139), vec3(.33,.48,.55), local.y);
    sky *= .87 + .22 * fract(bay * .389 + row * .657 + vPanel.w * .17);
    vec3 frame = mix(stucco * 1.16, vec3(.082,.104,.128), loggia);
    vec3 window = mix(frame, sky, pane.x * pane.y * mullion * lintel);
    float rail = loggia * (1.0 - smoothstep(.35-aa.y,.35+aa.y,local.y));
    window = mix(window, mix(enamel, stucco, .32), rail);
    vec3 detail = mix(plaster, window, reveal.x * reveal.y);
    // Recover integrated glass coverage where a pixel spans much of a bay.
    float subpixel = smoothstep(.16,.73,max(pitch.x,pitch.y));
    vec3 paint = mix(detail, mix(stucco, vec3(.18,.26,.30), .36), subpixel);
    float cap = 1.0 - smoothstep(.052-aa.y,.052+aa.y,vPanel.z-vPanel.y);
    float plinth = 1.0 - smoothstep(.18-aa.y,.18+aa.y,vPanel.y);
    diffuseColor.rgb = mix(paint, stucco * .58, max(cap,plinth));
  }
`;

function housingMaterial(native: boolean) {
  const material = native ? new MeshStandardMaterial({ vertexColors: true, roughness: .91 })
    : new MeshBasicMaterial({ vertexColors: true });
  material.name = "Marzahn · Fassaden aus Fertigteilen";
  material.onBeforeCompile = shader => {
    const varying = "varying vec4 vPanel;\n";
    shader.vertexShader = varying + "attribute vec4 panel;\n" +
      shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPanel = panel;");
    shader.fragmentShader = varying +
      shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + finish);
  };
  material.customProgramCacheKey = () => "marzahn-panel-v405";
  rememberSurveyedFacadeMask(material);
  return material;
}

const plaster = [0xe3d3bf,0xe3dfcd,0xd4cab8,0xe9d9b8,0xd4ddda,0xe7d2c1].map(hex => new Color(hex));
const roof = new Color(0x899496), apron = new Color(0xa6ae82);
const groundY = 3;

export async function attachMarzahnHousingV405(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  signal.throwIfAborted();
  const bank: Record<string,string> = native
    ? (await import("./data/marzahnHousingV405Native.json")).default
    : (await import("./data/marzahnHousingV405Drawn.json")).default;
  signal.throwIfAborted();
  if (!Object.hasOwn(bank,id)) return;
  const [ox,oz] = id.slice("marzahn405-".length).split("_").map(n => Number(n)*600);
  const bytes = decodeBase64Bytes(bank[id]), view = new DataView(bytes.buffer);
  const normals: number[] = [];
  const positions: number[] = [], colors: number[] = [], panels: number[] = [], indices: number[] = [];
  const nav: SurroundingNavigation = {groundY, ground: [], buildings: [], water: []};
  let pos = 0, deadline = performance.now() + 5;
  function vertex(point: Vector2, y: number, colour: Color, shade: number,
    u = 0, v = 0, rows = 0, phase = 0) {
    positions.push(point.x,y,point.y);
    colors.push(Math.round(255*colour.r*shade),Math.round(255*colour.g*shade),Math.round(255*colour.b*shade));
    panels.push(u,v,rows,phase);
  }
  while (pos < bytes.length) {
    if (performance.now() > deadline) {
      await yieldSurroundingTask();
      signal.throwIfAborted();
      deadline = performance.now()+5;
    }
    const sourceId = String.fromCharCode(...bytes.subarray(pos,pos+16));
    const height = view.getUint16(pos+16,true)/100, count = bytes[pos+18];
    const rings: Vector2[][] = [];
    let seed = 0;
    for (let i=0;i<16;i++) seed = (seed*31 + bytes[pos+i]) >>> 0;
    pos += 19;
    for (let i=0;i<count;i++) {
      const n = view.getUint16(pos,true), ring: Vector2[] = [];
      let x = view.getInt32(pos+2,true), z = view.getInt32(pos+6,true);
      pos += 10;
      ring.push(new Vector2(Math.fround(ox+x/100),Math.fround(oz+z/100)));
      for (let j=1;j<n;j++, pos+=4) {
        x += view.getInt16(pos,true); z += view.getInt16(pos+2,true);
        ring.push(new Vector2(Math.fround(ox+x/100),Math.fround(oz+z/100)));
      }
      if (ShapeUtils.isClockWise(ring) !== (i===0)) ring.reverse();
      rings.push(ring);
    }
    const base = positions.length/3, top = groundY + height;
    for (const [a,b,c] of ShapeUtils.triangulateShape(rings[0],rings.slice(1))) {
      indices.push(base+c,base+b,base+a);
    }
    const outlines = rings.map(points => {
      const ring: number[][] = [];
      for (const point of points) {
        vertex(point,top,height ? roof : apron,1);
        normals.push(0,127,0);
        ring.push([point.x-entry.origin[0],point.y-entry.origin[2]]);
      }
      ring.push(ring[0]);
      return ring;
    });
    const polygon = {ring:outlines[0],holes:outlines.slice(1)};
    if (!height) { nav.ground.push(polygon); continue; }
    nav.buildings.push({...polygon,height,minHeight:0,sourceId});
    const rows = Math.max(1,Math.round((height-1.1)/2.8));
    for (const ring of rings) {
      for (let i=0;i<ring.length;i++) {
        const a = ring[i], b = ring[(i+1)%ring.length], length = a.distanceTo(b);
        if (!length) continue;
        const bays = length < 1.86 ? 0 : Math.max(1, Math.round(length/3.15));
        const floors = bays ? rows : 0, start = positions.length/3;
        const shade = .86 + .11 * (a.y-b.y + .5*(b.x-a.x))/length;
        const paint = plaster[seed % plaster.length], phase = (seed >>> 6) % 6;
        vertex(a,groundY,paint,shade,0,0,floors,phase);
        vertex(b,groundY,paint,shade,bays,0,floors,phase);
        vertex(b,top,paint,shade,bays,rows,floors,phase);
        vertex(a,top,paint,shade,0,rows,floors,phase);
        const nx = Math.round(127*(a.y-b.y)/length), nz = Math.round(127*(b.x-a.x)/length);
        for (let side=0;side<4;side++) normals.push(nx,0,nz);
        indices.push(start,start+1,start+2,start,start+2,start+3);
      }
    }
  }
  signal.throwIfAborted();
  const geometry = new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(new Float32Array(positions),3));
  geometry.setAttribute("color",new BufferAttribute(new Uint8Array(colors),3,true));
  geometry.setAttribute("panel",new BufferAttribute(new Uint16Array(panels),4));
  geometry.setIndex(indices);
  geometry.setAttribute("normal",new BufferAttribute(new Int8Array(normals),3,true));
  const day = housingMaterial(native), night = native ? day : housingMaterial(true);
  const mesh = new Mesh(geometry,day);
  mesh.userData.dayMaterial = day;
  mesh.userData.nightMaterial = night;
  mesh.name = "Marzahn und Hellersdorf · Wohnblöcke bis Hönow";
  entry.nav = nav;
  attachWorldSpaceDetail(entry,mesh);
}
