/** bun scripts/build-museums-v411.ts (from src/app).
 * The cold link can arrive before the full city. Keep a portable, architectural
 * subset of the actual display surfaces, including their portico cut-outs.
 * Do not derive another footprint from an extent. No external files required.
 */
import { Color, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3 } from "three";
import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import { createDomAltesMuseum } from "../src/DomAltesMuseum";
import { createMuseumTriadArchitecture } from "../src/MuseumTriadArchitecture";
import { nationalgalerieLocal } from "../src/museumTriadProfile";
import { createSpreeMuseumDetails } from "../src/SpreeMuseumDetails";

function packet(){
  return {bronzes:[] as number[][],faces:[] as number[][], domes:[] as number[][], boxes:[] as number[][], shafts:[] as number[][]};
}
const packs={altes:packet(),neues:packet(),national:packet(),pergamon:packet(),bode:packet()};
const mm=(v:number)=>Math.round(v*1000);
for (const [which,root] of [createDomAltesMuseum(),createMuseumTriadArchitecture(),
    createSpreeMuseumDetails().getObjectByName("Bode-Museum source-bound architecture")!].entries()){
  root.traverse(o=>{
    if (!(o instanceof Mesh)) return;
    const owner=(x:number,z:number)=>which===0 ? packs.altes : which===2 ? packs.bode :
      o.parent?.userData.pergamonExterior ? packs.pergamon :
      nationalgalerieLocal(x,z)[0] < -36 ? packs.neues : packs.national;
    if (o instanceof InstancedMesh) {
      // Structural members, steps, vestibule fields and broad glazing only.
      // Narrative sculpture, mouldings, lettering etc stay with the full city.
      const m=new Matrix4(), color=new Color();
      for (let i=0;i<o.count;i++){
        o.getMatrixAt(i,m);
        const e=m.elements, [x,y,z]=e.slice(12,15), part=owner(x,z);
        if(which===0 && o.name.endsWith(" bronze")){
          // A low-facet silhouette on each plinth for the opening frame.
          const q=new Quaternion(),size=new Vector3();
          m.decompose(new Vector3(),q,size);
          o.getColorAt(i,color);
          packs.altes.bronzes.push([...[x,y,z,...size.toArray(),...q.toArray()].map(mm),color.getHex()]);
          continue;
        }
        if (which===0 && x>1920 || e[1]||e[4]||e[6]||e[9]) continue;
        const w=Math.hypot(e[0],e[2]),h=e[5],d=Math.hypot(e[8],e[10]);
        o.getColorAt(i,color);
        const rgb=color.getHex(), yaw=Math.atan2(-e[2],e[0]);
        const shaft=o.name.endsWith(" column") || o.name.endsWith(" ionic");
        if (shaft ? (h<4 || w>5) : !o.name.endsWith(" box")) continue;
        if(!shaft && !(w*h>5 || d*h>5 || d*w>3.5 || Math.max(d,w)>6 ||
           (part===packs.national && (rgb===0x57796b || (z>-180 && w>1 && h>.35))) ||
           (part===packs.pergamon && h>2 && w>.15 && d>.9))) continue;
        (shaft?part.shafts:part.boxes).push([...[x,y,z,w,h,d].map(mm),Math.round(yaw*1e5),rgb]);
      }
    } else {
      if (which===0 && !o.name.startsWith("Altes Museum retained")) return;
      if (which===2 && !o.name.startsWith("Bode official")) {
        const profile=o.geometry.parameters.points as {x:number;y:number}[];
        packs.bode.domes.push([o.position.x,o.position.z,...profile.flatMap(({x,y})=>[x,y])].map(mm));
        return;
      }
      const {position,color}=o.geometry.attributes;
      for(let i=0;i<position.count;i+=3) {
        const p=[0,1,2].map(j=>new Vector3().fromBufferAttribute(position,i+j));
        const rgb=new Color().fromBufferAttribute(color,i).getHex();
        const part=owner(p[0].x,p[0].z);
        if(p.some(v=>owner(v.x,v.z)!==part))throw new Error("Mixed ownership");
        part.faces.push([rgb,...p.flatMap(v=>v.toArray().map(mm))]);
      }
    }
  });
}
// Shared control points for the permanent details. Hot entries can skip
// the larger structural packets entirely when the canonical city is ready.
const panes=packs.neues.boxes.filter(([,,,w,h,d,,rgb])=>w===2000 && h===3450 && d===150 && rgb===0x526b72)
  .map(([x,y,z,,,,yaw])=>[x,y,z,yaw]);
const windows=gzipSync(JSON.stringify(panes),{level:9}).toString("base64");
writeFileSync("src/data/museumsMembersV411.json",JSON.stringify({windows,domes:packs.bode.domes})+"\n");
for(const [id,p] of Object.entries(packs)){
  const compressed=gzipSync(JSON.stringify(p),{level:9}).toString("base64");
  writeFileSync("src/data/museums"+id[0].toUpperCase()+id.slice(1)+"V411.json",JSON.stringify({support:compressed})+"\n");
  console.log(id,p.faces.length,p.boxes.length,p.shafts.length,compressed.length);
}
