import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group,
  IcosahedronGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Uint8BufferAttribute,
} from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import park from "./data/schoolParkV411.json";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { drapeTerrainTriangle, terrainGroundAt } from "./weinbergTerrainV176";
import { nativeTerrainGroundRows } from "./weinbergLocalModelTerrainV176";

function ground(group:Group, native:boolean, boxes:number[][]) {
  const packed=native ? park.native : park.drawn;
  const rows:number[][]=JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(packed))));
  // Early support sits just below the retained v166 surfaces. Original
  // terraces, paths and separately mapped sand areas can arrive later.
  if(native) {
    const cells=rows.map(([x,y,z,w,h,d,c])=>[x+w/2,y-.016,z,w,h,d,c]);
    for (const [x,y,z,w,h,d,c] of nativeTerrainGroundRows(cells)) {
      boxes.push([x,y,z,w-.003,h,d-.003,c]);
    }
    return;
  }
  const pos:number[]=[],colors:number[]=[],color=new Color();
  for(const [hex,y,...xz] of rows) {
    const corners=[0,2,4].map(i=>[park.bounds[0]+xz[i]/1000,y/1000-.016,park.bounds[1]+xz[i+1]/1000]);
    color.setHex(hex);
    for(const tri of drapeTerrainTriangle(corners)) for(const p of tri) {
      pos.push(...p);
      colors.push(Math.round(255*color.r),Math.round(255*color.g),Math.round(255*color.b));
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new Float32BufferAttribute(pos,3));
  geo.setAttribute("color",new Uint8BufferAttribute(colors,3,true));
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  const dayMaterial=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const nightMaterial=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.96});
  const mesh=new Mesh(geo,dayMaterial);
  mesh.name="Weinbergspark · paths and sand";
  mesh.userData={textureFree:true,dayMaterial,nightMaterial};
  group.add(mesh);
}

export function appendSchoolParkV411(group:Group,native:boolean) {
  const boxes:number[][]=[], crowns:number[][]=[], tilt:[number,number][]=[];
  ground(group,native,boxes);
  const props=park.fittings as [string,string,number,number,number][];
  for(const [id,kind,x,z,deg] of props) {
    const y=terrainGroundAt(x,z,3,native), a=deg*Math.PI/180, s=Math.sin(a), c=Math.cos(a);
    function put(u:number,v:number,t:number,w:number,h:number,d:number,tint:number) {
      const px=x+c*u+s*t,pz=z-s*u+c*t;
      if(native) boxes.push([px,y+v,pz,Math.abs(s)>.707?d:w,h,Math.abs(s)>.707?w:d,tint]);
      else boxes.push([px,y+v,pz,w,h,d,a,tint]);
    }
    if(kind==="tree") {
      put(0,3.39,0,.356,6.37,.356,0x645039);
      for(let j=0;j<7;j++) {
        const angle=Number(id)%13+j*2.39, r=j===6 ? 0 : 1.77;
        const u=r*Math.cos(angle),v=r*Math.sin(angle);
        const h=j===6 ? 8.44 : 6.09+.78*Math.sin(angle*2.9);
        const tint=[0x658940,0x7d9a51,0x4c733f,0x74964d][j%4];
        if(native) put(u,h,v,2.1,2.22,2.1,tint);
        else crowns.push([x+u,y+h,z+v,1.64,1.83,1.58,angle,tint]);
      }
    } else if(kind==="bench") {
      for(const sign of [-1,1]) put(sign*.665,.305,0,.411,.536,.694,0xdbd6c6);
      for(let j=-2;j<=2;j++) put(0,.61,j*.121,1.81,.049,.105,j%2 ? 0x97643e : 0xb47c4c);
    } else if(kind==="swing") {
      for(const sign of [-1,1]) for(const dir of [-1,1]) {
        if(native) {
          for(let j=0;j<12;j++) put(sign*1.7,(j+.5)*2.5/12,dir*.9*(11.5-j)/12,.17,.22,.187,0xd64631);
        } else {
          tilt.push([boxes.length,-dir*Math.atan2(.9,2.5)]);
          put(sign*1.7,1.25,dir*.45,.156,Math.hypot(.9,2.5),.156,0xcf3c2b);
        }
      }
      put(0,2.51,0,3.74,.178,.169,0x9ca5a3);
      for(const u of [-.65,.65]) {
        put(u,.56,0,.525,.102,.331,0x48515a);
        for(const side of [-.19,.19]) put(u+side,1.533,0,.039,1.953,.039,0x5d6260);
      }
    } else if(kind==="slide") {
      put(0,1.708,0,1.172,.163,1.126,0xba7a38);
      for(const sign of [-1,1]) put(-.42,1.16,sign*.445,.083,2.32,.08,0xcb4935);
      for(let j=0;j<5;j++) put(-.42,.37+j*.313,0,.085,.081,.9,0x9ca5a3);
      if(native) {
        for(let j=0;j<13;j++) put(j*.2,1.99-j*1.6/12,0,.245,.173,.776,0xd9e1df);
      } else {
        const l=Math.hypot(2.4,1.6);
        for(const sign of [-1,0,1]) {
          tilt.push([boxes.length,Math.atan2(-1.6,2.4)]);
          put(1.34,1.258+Math.abs(sign)*.082,sign*.356,l,sign ? .204 : .077,sign ? .061 : .68,
            sign ? 0xa9b8bb : 0xd8dedb);
        }
      }
    }
  }
  const mesh=justicePalaceV183Boxes(boxes,native);
  const m=new Matrix4();
  for(const [i,angle] of tilt) {
    const [x,y,z,w,h,d]=boxes[i];
    if(h>w)m.makeRotationX(angle);
    else m.makeRotationZ(angle);
    m.multiply(new Matrix4().makeScale(w,h,d)).setPosition(x,y,z);
    mesh.setMatrixAt(i,m);
  }
  if(tilt.length) {
    mesh.computeBoundingBox();
    mesh.computeBoundingSphere();
  }
  mesh.name="Weinbergspark · equipment at mapped anchors";
  group.add(mesh);
  if(crowns.length) {
    const trees=justicePalaceV183Boxes(crowns);
    trees.geometry.dispose();
    trees.geometry=new IcosahedronGeometry(1,1);
    trees.geometry.deleteAttribute("uv");
    trees.computeBoundingBox();
    trees.computeBoundingSphere();
    trees.name="Weinbergspark · deciduous crowns";
    group.add(trees);
  }
}
