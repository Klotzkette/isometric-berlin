import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Uint8BufferAttribute } from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { appendSchoolCourtV411, finishDirectorHouseV411, schoolWingV411 } from "./SchoolCourtV411";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import copper from "./data/mitteCopperV410.json";
import sources from "./data/mitteV410.json";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const brass = 0xcaa26d, timber = 0xad7751, shadow = 0x503d35, bronze = 0x665145;
const slate = 0x283e45, limestone = 0xe7d8b8, paint = 0xd8dacf, tin = 0x98a7a5;
const garnet = 0x783c31, brick = 0xb26549, fired = 0xd28a5a, buff = 0xc28b60;
const steel = 0x364346, glass = 0x557683, glint = 0x91aeb2;

// Source v274 lives in the later school package. Give the first district
// frame the same envelope as well. Positive depth bias leaves the original
// triangles in front once loaded. Native cells sit just inside their twins.
function supportUpperSchool(group: Group, boxes: number[][], native: boolean) {
  const packed = gunzipSync(decodeBase64Bytes(native ? copper.native : copper.drawn));
  if (native) {
    const [x,y,z] = copper.origin;
    for (let i=0; i<packed.length; i+=3) {
      boxes.push([x+packed[i]-128,y+packed[i+1]-128,z+packed[i+2]-128,1.98,1.98,1.98,copper.color]);
    }
    return;
  }
  const bytes = copper.vertices * 12;
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(packed.slice(0,bytes).buffer),3));
  geometry.setIndex(new BufferAttribute(new Uint16Array(packed.subarray(bytes)),1));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const options = { color: copper.color, side: DoubleSide, polygonOffset: true,
    polygonOffsetFactor: 2, polygonOffsetUnits: 3 } as const;
  const dayMaterial = new MeshBasicMaterial(options);
  const nightMaterial = new MeshStandardMaterial({...options, roughness: .84, flatShading: true});
  const roof = new Mesh(geometry,dayMaterial);
  roof.name = "Berlin Metropolitan School · copper upper walls and roof v410";
  roof.userData = {dayMaterial,nightMaterial,textureFree:true,sourceParent:"DEBE01YYK000047I"};
  group.add(roof);
}

export function buildMitteV410(entry: SurroundingChunkGeometry, id: string, native: boolean) {
  const packed = (sources as Record<string, string>)[id];
  if (!packed || entry.root.userData.mitteV410) return;
  const rows: number[][] = JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(packed))));
  const boxes: number[][] = [];
  const group = new Group();
  group.name = "Spandauer Vorstadt · " + id;
  group.userData = { mitteV410: true, sourceGeometryRetained: true, blockNative: native,
    keepInMinecraft: native, textureFree: true, fullStaticDetailOnTouch: true };
  const roles = Array<number>(16).fill(0);

  for (const [kind,X,Y,Z,angle,W,H,shift] of rows) {
    roles[kind]++;
    const x = X/1000, y = Y/1000, z = Z/1000, w = W/1000, h = H/1000;
    const a = angle/1e6, nx = Math.sin(a), nz = Math.cos(a);
    const seed = Math.abs(X+Z*5+Y*13);
    // Every local axis follows a retained wall, rail, aperture or kerb.
    // The Native reading follows the preceding register's actual offset
    // and steps over its width in cardinal cells, never a rotated box.
    function put(u: number, v: number, out: number, width: number, height: number, depth: number, c: number) {
      const px = x + nx*out + nz*u, pz = z + nz*out - nx*u;
      if (!native) {
        boxes.push([px, y+v, pz, width, height, depth, a, c]);
        return;
      }
      const n = Math.max(1, Math.ceil(width/.52)), span = width/n;
      for (let j=0;j<n;j++) {
        const du = (j+.5)*span-width/2, offset = shift*.001;
        boxes.push([px+nz*du+nx*offset, y+v, pz-nx*du+nz*offset,
          Math.max(.056, Math.abs(nz)*span + Math.abs(nx)*depth),
          height, Math.max(.056, Math.abs(nx)*span + Math.abs(nz)*depth), c]);
      }
    }

    if (kind===1) {
      // The five surviving copper roof components have different slopes.
      // Full-height sidelights fit strictly between their standing seams.
      put(0,0,.081,w+.086,h+.116,.105,bronze);
      put(0,0,.158,w,h,.064,seed%4===0 ? 0x44616d : glass);
      put(0,h*.27,.2,w-.05,h*.36,.024,seed%3===0 ? 0x829fa1 : glint);
      put(0,h*.078,.215,w,.054,.072,slate);
      put(0,-h/2-.049,.177,w+.075,.087,.24,seed%3 ? 0x976444 : 0xba805c);
      put(w*.22,0,.211,.045,h,.072,slate);
    } else if (kind===2) {
      // Clinker joints only on the narrow v205 piers. Keep its lower glass.
      put(0,0,-.061,w-.014,h-.02,.088,0xb67550);
      for (let j=0;j<20;j++) {
        put(0,(j-9.5)*h/20,.066,w-.03,.042,.044,j%4 ? 0x805646 : buff);
      }
    } else if (kind===3) {
      // Two different industrial wall heights at the Alte Seifenfabrik.
      // The three rows and silver rooftop keep all the original openings.
      const cols = w>8 ? 3 : 1, pitch=w/cols, width=Math.min(2.45,pitch-.9);
      const n = Math.floor(w/.42);
      for (let k=0;k<n;k++) {
        const u=(k+.5)*w/n-w/2;
        put(u,10.26,.444,w/n-.018,.395,.139,[brick,0x964e3e,garnet,0x9c4d39][k%4]);
        put(u,3.376,.423,w/n-.012,.299,.092,k%3 ? brick : 0xa65540);
      }
      // Recessed inner courses leave the original lettering clear.
      for (const v of [3.35,6.65,10.2]) put(0,v,.143,w-.15,.54,.06,0x963f45);
      for (let j=1;j<cols;j++) put(j*pitch-w/2,5.4,.125,.68,10.22,.065,0x963f45);
      const high = h-3.63;
      put(0,high+1.24,.115,w-.22,2.4,.062,0x6a8186);
      const mullions = Math.floor(w/.96);
      for (let j=1;j<mullions;j++) put((j/mullions-.5)*w,high+1.24,.17,.078,2.4,.048,paint);
      // The 6.42 m lettering course is deliberately left free.
      for (const v of [3.58,6.83,10.485]) put(0,v,.49,w-.13,.094,.237,fired);
      for (const side of [-1,1]) {
        put(side*(w*.5-.19),5.41,.421,.277,10.38,.13,brick);
        for (let i=0;i<16;i++) put(side*(w*.5-.19),.5+i*.63,.499,.275,.055,.036,garnet);
      }
      for (let i=0;i<cols;i++) {
        const mid=(i+.5)*pitch-w/2;
        for (let level=0;level<3;level++) {
          const v=1.9+level*3.3, ph=level ? 2 : 2.5;
          put(mid,v,.109,width-.04,ph-.044,.063,0x4a656d);
          put(mid,v,.195,.065,ph-.05,.042,steel);
          put(mid,v+ph*.2,.195,width-.044,.06,.042,steel);
          for (const sign of [-1,1]) {
            put(mid+sign*width*.25,v,.37,.036,ph-.11,.079,steel);
            put(mid+sign*width*.249,v-ph*.25,.321,width*.424,.049,.048,steel);
            put(mid+sign*width*.37,v+ph*.393,.292,width*.187,.149*ph,.024,glint);
          }
          put(mid,v+ph*.5+.068,.424,width+.19,.12,.17,garnet);
        }
      }
      // Fine silver cappings and rain screen around the retained roof strip.
      for (const v of [h-3.08,h-1.11,h-.445]) put(0,v,.414,w-.16,.07,.117,tin);
      for (let j=0;j<Math.floor(w/.4);j++) {
        put(-w/2+.24+j*.4,h-.09,.4,.35,.066,.128,j%3===1 ? paint : tin);
      }
    } else if (kind===4 || kind===5) {
      const front=kind===4, cols=front ? 4 : 3, pitch=w/cols;
      const width=front ? 1.45 : 1.52, ph=front ? 1.85 : 2.65;
      // The four-bay director's house retains the open gateway and closed
      // door in its two end bays. The rear building has four full storeys.
      for (let k=0;k<cols;k++) {
        const u=(k+.5)*pitch-w/2;
        for (let j=0;j<(front ? 3 : 4);j++) {
          if (front && !j && (k===0 || k===3)) {
            // The dark passage reveal follows the v205 recess in the existing wall.
            put(u,1.43,.105,k===0 ? 2.06 : 1.56,2.51,.091,k===0 ? 0x592f25 : slate);
            for (const side of [-1,1]) put(u+side*(k===0 ? 1.05 : .8),1.43,.177,.092,2.55,.087,garnet);
            put(u,2.733,.175,k===0 ? 2.21 : 1.77,.092,.086,brick);
            if (k===0) {
              for (const side of [-1,1]) for (const base of [.766,1.712])
                put(u+side*.479,base,.188,.817,.732,.053,0x7d4134);
            }
            continue;
          }
          const v=front ? 1.56+j*3 : 2.8+j*4.8;
          // The v252 main-school register and the v205 front-house lights
          // can arrive later. Thin inner panes sit behind their deeper glass.
          put(u,v,.109,width-.03,ph-.04,.081,0x59747b);
          put(u,v,.166,.064,ph-.03,.055,bronze);
          put(u,v+.37,.166,width-.034,.071,.055,bronze);
          put(u,v+ph/2+.047,.1,width-.275,.153,.079,glass);
          const top=v+ph/2+.06, radius=width/2+.14;
          // Individual terracotta voussoirs follow the existing segmental
          // head. The central keystone stands slightly proud of its neighbours.
          for (let t=-5;t<=5;t++) {
            const f=t/5, stone=t===0;
            const spring=top+Math.sqrt(1-f*f)*(front ? .2 : .25)+.060;
            put(u+f*radius,spring,stone ? .488 : .455,.154,stone ? .207 : .126,.094,
              stone ? limestone : (t%2 ? fired : brick));
          }
          for (const sign of [-1,1]) {
            put(u+sign*(width/2+.132),v,.405,.074,ph+.08,.111,buff);
            put(u+sign*width*.248,v-.16*ph,.301,.51,ph*.21,.031,j%2 ? glass : 0x56727b);
            put(u+sign*width*.248,v-.132*ph,.392,.604,.038,.061,bronze);
          }
          put(u,v-ph/2-.092,.453,width+.28,.091,.263,0xd39872);
          put(u,v-ph/2-.164,.409,width+.142,.062,.197,garnet);
        }
      }
      for (let i=0;i<=cols;i++) {
        const u=i===0 ? -w/2+.23 : i===cols ? w/2-.23 : i*pitch-w/2;
        const half=i === 0 || i === cols ? .126 : .244;
        for (const side of [-1,1]) put(u+side*half,h*.495,.385,.066,h-.864,.108,garnet);
        for (let j=0;j<(front ? 17 : 28);j++) {
          put(u,.67+j*(h-1.5)/(front ? 17 : 28),.397,2*half-.03,.186,.095,j%2 ? brick : 0x9a543b);
        }
      }
      for (let j=0;j<(front ? 2 : 3);j++) {
        const v=front ? 3+j*3 : 5+j*4.8;
        put(0,v,.445,w-.117,.063,.17,0xe6b880);
      }
      put(0,h-.238,.107,w-.145,.341,.174,0xb4784f);
      put(0,h-.44,.136,w-.086,.074,.183,0xd39872);
      // The panelled left leaf survives. Tiny lock, brass and drip mould.
      if (front) {
        finishDirectorHouseV411(put,pitch);
        put(-1.5*pitch+.556,1.103,.434,.108,.29,.06,bronze);
        put(-1.5*pitch+.476,1.11,.496,.188,.041,.09,brass);
        for (let i=0;i<34;i++) put((i-16.5)*.394,h-.286,.48,.203,.208,.214,i%2 ? brick : fired);
      }
    } else if (kind===6) {
      // Existing balcony guards: flush steel pickets or slim joints on glass.
      const glazed=h>.06, count=Math.max(2,Math.round(w/(glazed ? .72 : .29)));
      for (let i=1;i<count;i++) put(w*(i/count-.5),-.436,.057,.032,.8,.046,glazed ? tin : steel);
      put(0,.039,.036,w,.034,.077,glazed ? 0xdbdfda : 0x687475);
    } else if (kind===7 || kind===8) {
      // Per-opening transoms, edge beads and a small reflected sky band.
      const ribbon=kind===7;
      put(0,0,-.094,w-.025,h-.025,.154,ribbon ? 0x445d64 : 0x566e72);
      if (!ribbon && w<=1.3) {
        // Back the smaller light openings too, where railings would otherwise
        // arrive ahead of the white projecting frames of the late detail layer.
        put(0,h*.25,.097,w-.06,.06,.062,steel);
        continue;
      }
      put(0,h*.311,.1,w-.074,.058,.068,ribbon?0x493f3b:steel);
      put(-w*.254,h*.407,.072,w*.407,h*.103,.024,seed%3 ? 0x92a6ac : 0xb1bec0);
      if (ribbon) {
        const n=Math.max(2,Math.floor(w/1.26));
        for (let j=1;j<n;j++) put(w*(j/n-.5),0,.085,.038,h,.064,bronze);
        put(0,-h/2+.063,.11,w,.066,.14,tin);
      } else {
        put(w*.454,0,.085,.062,h-.08,.085,seed%3 ? 0xb4bbb5 : 0x8c877d);
      }
    } else if (kind===9) {
      // Aperture finish on the actual v239 pane. Nothing crosses its edges.
      const frame=[0xc0ad8e,0xcccec1,0x8da099,0xcac1ae][Math.floor(x/18)&3];
      put(0,0,-.046,w-.044,h-.047,.068,0x52636c);
      put(0,h*.026,.157,w-.11,.048,.077,frame);
      put(w*.439,0,.164,.065,h*.863,.102,frame);
      put(0,-h*.445,.168,w-.073,.091,.195,limestone);
      put(0,-h*.369,.144,w-.19,.071,.047,shadow);
    } else if (kind===10) {
      for (const sign of [-1,1]) {
        put(sign*.681,.219,0,.08,.438,.357,steel);
        put(sign*.681,.614,-.215,.06,.47,.074,steel);
      }
      for (let j=0;j<4;j++) put(0,.458,j*.121-.182,w,.068,.106,j%2?timber:buff);
      for (let j=0;j<3;j++) put(0,.589+j*.124,-.18,w,.108,.064,j%2?timber:buff);
    } else if (kind===11) {
      put(0,.34,0,.223,.68,.223,0x858377);
      put(0,.677,0,.243,.054,.243,0xa9a599);
    } else if (kind===12) {
      put(0,.493,0,.319,.728,.224,0xd96629);
      put(0,.858,0,.351,.059,.275,steel);
      put(0,.86,0,.221,.07,.155,0x222d2c);
    } else if (kind===13) {
      put(0,.253,0,w,.506,.214,0xa57e67);
      put(0,.536,0,w,.075,.284,0xc1bba7);
      put(0,.13,0,w,.06,.228,0x856958);
      const n=Math.ceil(w/.8);
      for (let j=0;j<n;j++) put((j+.5)*w/n-w/2,.586,0,w/n-.021,.042,.234,0xdbd1bd);
    } else if (kind===14) {
      for (const v of [.179,.931]) put(0,v,0,w,.066,.057,0x46635c);
      const n=Math.ceil(w/.213);
      for (let j=0;j<n;j++) put((j+.5)*w/n-w/2,.525,0,.041,1.05,.049,j%6 ? steel : 0x61716c);
    } else {
      for (let j=-1;j<=1;j++) put(j*.1,.057,-j*.061,.083,.086+(seed+j*5)%14*.009,.091,
        [0x81994d,0x537541,0x91a351][(seed+j)%3]);
    }
  }

  if (native && id==="mitte410-bms") supportUpperSchool(group,boxes,true);
  if (id==="mitte410-school") appendSchoolCourtV411(boxes,native);
  const mesh=justicePalaceV183Boxes(boxes,native);
  // A low-contrast three-tone cut in the unlit palette keeps the narrow
  // exposed sides distinct. Night uses the same tint and its own material.
  const normals=mesh.geometry.attributes.normal;
  const tones=new Uint8Array(normals.count*3);
  for (let i=0;i<normals.count;i++) {
    const n=.847+.13*normals.getY(i)-.084*normals.getX(i)+.074*normals.getZ(i);
    tones.fill(Math.round(255*n),i*3,i*3+3);
  }
  mesh.geometry.setAttribute("color",new Uint8BufferAttribute(tones,3,true));
  mesh.userData.dayMaterial.vertexColors=true;
  mesh.userData.nightMaterial.vertexColors=true;
  mesh.name=id+" · architectural details and mapped fittings";
  group.userData.roles=roles;
  group.add(mesh);
  if (!native && id==="mitte410-school") group.add(schoolWingV411());
  if (!native && id==="mitte410-bms") supportUpperSchool(group,boxes,false);
  attachWorldSpaceDetail(entry,group);
  entry.root.userData.mitteV410=true;
}
