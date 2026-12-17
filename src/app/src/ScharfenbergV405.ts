import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { attachTegelCanopyV378 } from "./tegelLandscapeV378";
import campus from "./data/scharfenbergV405.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type SchoolPart = (typeof campus.buildings)[number];
const [ox,oz] = campus.origin;
const ground = 3.01; // Existing v194 Tegeler See island surface
const pathColors = [0xb9a990,0xcbbb98,0xb8976a];

function finish(part: SchoolPart) {
  switch (part.name) {
    case "Altes Schulhaus": return [0xdac6a0,0x646b63];
    case "Neues Schulhaus": return [0xe3deca,0x75796e];
    case "Sporthalle": return [0xb58165,0x915e4e];
    case "Haus der Künste": return [0xd9cdae,0x995d48];
    case "Schultrakt": return [0xd5c09f,0x965c44];
    case "Schultrakt West": return [0xc4bda9,0x85857b];
    default: return [0xc0ad8e,0x707975];
  }
}

/** Estimated rhythm only, local to the actual uninterrupted façade sections. */
function windowRows(rows: number[][], part: SchoolPart) {
  const ring = part.rings[0];
  const sign = Math.sign(ring.reduce((area,[x,z],i) => {
    const next = ring[(i+1)%ring.length];
    return area + x*next[1]-z*next[0];
  },0));
  const gym = part.name === "Sporthalle";
  const historic = part.name === "Altes Schulhaus" || part.name === "Haus der Künste";
  const eaves = Math.min(...part.roof.map(i=>part.vertices[i][1])) / 1000;
  const levels = gym ? 1 : Math.max(1,Math.floor(eaves/2.95));
  for (let i=0; i<ring.length; i++) {
    const [x,z]=ring[i], [u,v]=ring[(i+1)%ring.length];
    const length=Math.hypot(u-x,v-z)/1000;
    if (length<3.4) continue;
    const dx=(u-x)/1000/length, dz=(v-z)/1000/length;
    const yaw=Math.atan2(-dz,dx), nx=sign*dz, nz=-sign*dx;
    const count=Math.floor(length/(gym?2.45:3.1));
    const width=gym?1.86:1.55, height=gym?1.72:1.42;
    const centerX=(x+u)/2000+nx*.07, centerZ=(z+v)/2000+nz*.07;
    rows.push([centerX,.23,centerZ,length,.46,.18,yaw,historic?0x967964:0x858579]);
    rows.push([centerX,eaves-.115,centerZ,length,.16,.29,yaw,historic?0xe9dabc:0x636e6c]);
    for (let j=0; j<count; j++) {
      const t=(j+.5)/count;
      const px=(x+t*(u-x))/1000+nx*.063, pz=(z+t*(v-z))/1000+nz*.063;
      for (let level=0; level<levels; level++) {
        const y=gym ? eaves-1.6 : (level+.54)*eaves/levels;
        rows.push([px,y,pz,width,height,.15,yaw,level?0x607579:0x495b5f]);
        rows.push([px+nx*.09,y,pz,.064,height,.05,yaw,0xdedbc8]);
        rows.push([px+nx*.102,y+(gym?.03:.24)*height,pz+nz*.102,width,.061,.061,yaw,historic?0xeee7d3:0xb6c1bc]);
        if (historic) {
          for (const k of [-1,1]) {
            const offset=k*(width+.1)/2;
            rows.push([px+dx*offset,y,pz+dz*offset,.09,height+.11,.23,yaw,0xeee4cc]);
          }
          rows.push([px,y+height/2+.078,pz,width+.25,.105,.28,yaw,0xdac6a0]);
        }
        rows.push([px,y-height/2,pz,width+.18,.115,.37,yaw,0xe6dfc9]);
      }
    }
  }
}

function schoolBlocks(rows: number[][], occupied: Set<number>, part: SchoolPart) {
  const [stone,roof] = finish(part);
  for (const [x,z,width,h] of part.runs) {
    rows.push([x+width/2,(h-1)/2,z+.5,width,h-1,1,stone]);
    rows.push([x+width/2,h-.5,z+.5,width,1,1,roof]);
    // Only exposed faces of the independent, cardinal metre cells.
    for (let u=x; u<x+width; u++) {
      for (const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        if (occupied.has((u+dx)*2048+z+dz) || (dx?z:u)%3===0) continue;
        for (let level=1.5; level<h-1; level+=3) {
          if (part.name==="Sporthalle" && level<h-4) continue;
          rows.push([u+.5+dx*.5,level,z+.5+dz*.5,dx?.13:.94,1,dz?.13:.94,0x556b71]);
          rows.push([u+.5+dx*.5,level-.49,z+.5+dz*.5,dx?.24:1,.12,dz?.24:1,0xe7dcc3]);
        }
      }
    }
  }
}

/** The island and shore never change owner. Only this local detail entry
 * imports the school packet. Geometry, collision and roof caps share one base. */
export function attachScharfenbergV405(entry: SurroundingChunkGeometry, native: boolean) {
  const group = new Group();
  group.name="Schulfarm Insel Scharfenberg · Gymnasium";
  group.position.set(ox,ground,oz);
  group.userData = {blockNative:native,keepInMinecraft:true,estimatedFacadeDetails:true};
  const rows:number[][]=[], points:number[]=[], colors:number[]=[], indices:number[]=[];
  const tint = new Color();
  const ex=ox-entry.origin[0], ez=oz-entry.origin[2];
  const localRing = (ring:number[][])=>ring.map(([x,z])=>[x/1000+ex,z/1000+ez]);
  entry.nav.groundY=ground;
  entry.nav.ground.push({ring:localRing(campus.dry),holes:[]});
  const occupied = new Set<number>();
  if (native) {
    for (const part of campus.buildings) for (const [x,z,width] of part.runs) {
      for (let u=x; u<x+width; u++) occupied.add(u*2048+z);
    }
  }
  for (const [i,layer] of campus.paths.entries()) {
    const base=points.length/3;
    tint.setHex(pathColors[i]);
    for (const [x,z] of layer.vertices) {
      points.push(x/1000,.065,z/1000);
      colors.push(tint.r,tint.g,tint.b);
    }
    for (const index of layer.indices) indices.push(base+index);
  }

  for (const part of campus.buildings) {
    const rings=part.rings.map(localRing);
    const building = {sourceId:part.id,ring:rings[0],holes:rings.slice(1),minHeight:0,groundOffset:ground-entry.nav.groundY};
    if (native) {
      schoolBlocks(rows,occupied,part);
      const nativeRoofCaps=part.runs.map(([x,z,width,h])=>[x+ex,z+ez,x+ex+width,z+ez+1,h]);
      entry.nav.buildings.push({...building,height:Math.max(...part.runs.map(r=>r[3])),nativeRoofCaps});
      continue;
    }

    const roofTriangles:number[][][]=[];
    const [wall,roof]=finish(part);
    for (const faces of [part.walls,part.roof]) {
      const upper=faces===part.roof;
      const base=points.length/3;
      tint.setHex(upper?roof:wall);
      for (const [x,y,z] of part.vertices) {
        points.push(x/1000,y/1000,z/1000);
        const shade=upper?1:y<100?.76:1;
        colors.push(tint.r*shade,tint.g*shade,tint.b*shade);
      }
      for (const index of faces) indices.push(base+index);
    }
    for (let i=0;i<part.roof.length;i+=3) {
      roofTriangles.push(part.roof.slice(i,i+3).map(index=>{
        const [x,y,z]=part.vertices[index];
        return [x/1000+ex,y/1000,z/1000+ez];
      }));
    }
    entry.nav.buildings.push({...building,height:Math.max(...part.vertices.map(p=>p[1]))/1000,roofTriangles});
    windowRows(rows,part);
  }

  const geometry=new BufferGeometry();
  geometry.setIndex(new BufferAttribute(new Uint16Array(indices),1));
  geometry.setAttribute("position",new BufferAttribute(new Float32Array(points),3));
  geometry.setAttribute("color",new BufferAttribute(new Float32Array(colors),3));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  geometry.computeBoundingBox();
  const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.93});
  const day=native?night:new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const mesh=new Mesh(geometry,day);
  mesh.name=native?"Inselwege und Sportflächen":"Schulhäuser, Inselwege und Sportflächen";
  mesh.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true};
  const detail=justicePalaceV183Boxes(rows,native);
  detail.name=native?"Schulhäuser · Blockfassaden":"Schulhäuser · Fenster";
  group.add(mesh,detail);
  attachWorldSpaceDetail(entry,group);
  attachTegelCanopyV378(campus,native,entry,"Schulfarm Scharfenberg");
}
