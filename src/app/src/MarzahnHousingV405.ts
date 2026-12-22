import {
  BufferAttribute, BufferGeometry, Color, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingChunkGeometry, SurroundingNavigation } from "./SurroundingCityGeometry";

import { estateFinishV416 } from "./estateFinishV416";

function housingMaterial(native: boolean) {
  const material = native ? new MeshStandardMaterial({ vertexColors: true, roughness: .91 })
    : new MeshBasicMaterial({ vertexColors: true });
  material.name = "Großsiedlungen · Fenster, Loggien und Treppenhäuser";
  material.onBeforeCompile = shader => {
    const varying = "varying vec4 vPanel;\n";
    shader.vertexShader = varying + "attribute vec4 panel;\n" +
      shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPanel = panel;");
    shader.fragmentShader = varying +
      shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + estateFinishV416);
  };
  material.customProgramCacheKey = () => "estate-panel-v416";
  rememberSurveyedFacadeMask(material);
  return material;
}

const plaster = [0xe3d3bf,0xe3dfcd,0xd4cab8,0xe9d9b8,0xd4ddda,0xe7d2c1].map(hex => new Color(hex));
const west = [0xe3decf,0xe6e1d9,0xcacdd2,0xdfd5c3,0xe4ddca,0xd7d8d1].map(hex => new Color(hex));
const roofs = [0x899496,0x829092,0x899393,0x7d8988].map(hex => new Color(hex));
const apron = new Color(0xa6ae82);
const groundY = 3;

export async function attachMarzahnHousingV405(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  signal.throwIfAborted();
  const additional = id.startsWith("estates416-");
  const [tx,tz] = id.slice(id.indexOf("-")+1).split("_").map(Number);
  // Load at most one 3 km sector for the requested family, never the other mode.
  const sector = (native ? "native-" : "drawn-") + Math.floor(tx/5) + "_" + Math.floor(tz/5);
  const bank: Record<string,string> = additional
    ? (await import(`./data/estatesV416/${sector}.json`)).default
    : native
    ? (await import("./data/marzahnHousingV405Native.json")).default
    : (await import("./data/marzahnHousingV405Drawn.json")).default;
  signal.throwIfAborted();
  if (!Object.hasOwn(bank,id)) return;
  const ox = tx*600, oz = tz*600;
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
    // Keep every original bay on the existing Marzahn–Hellersdorf shells.
    // Neighbourhood accents are illustrative, not construction series IDs.
    const northernOrWest = additional && (ox < 4200 || (ox < 7800 && oz >= 7800));
    const family = !additional ? 0 : northernOrWest ? 1 : height >= 38 ? 3 : 2;
    const paint = (northernOrWest ? west : plaster)[seed % plaster.length];
    const phase = (seed >>> 6) % 6 + 6*family;
    const roof = roofs[family];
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
    // A six-metre precast panel can be its own footprint edge. Continue
    // counting across these offsets instead of restarting the stair pattern
    // on every panel. The phase stays constant on each of the four vertices.
    const bottom = additional ? 2.84 : groundY;
    for (const ring of rings) {
      let column = 0;
      for (let i=0;i<ring.length;i++) {
        const a = ring[i], b = ring[(i+1)%ring.length], length = a.distanceTo(b);
        if (!length) continue;
        const bays = length < 1.86 ? 0 : Math.max(1, Math.round(length/3.15));
        const floors = bays ? rows : 0, start = positions.length/3;
        const shade = .86 + .11 * (a.y-b.y + .5*(b.x-a.x))/length;
        vertex(a,bottom,paint,shade,column,0,floors,phase);
        vertex(b,bottom,paint,shade,column+bays,0,floors,phase);
        vertex(b,top,paint,shade,column+bays,rows,floors,phase);
        vertex(a,top,paint,shade,column,rows,floors,phase);
        column += bays;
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
  mesh.name = additional ? "Berliner Großsiedlungen · Wohnhäuser" : "Marzahn und Hellersdorf · Wohnblöcke bis Hönow";
  entry.nav = nav;
  attachWorldSpaceDetail(entry,mesh);
}
