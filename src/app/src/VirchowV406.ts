import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, SphereGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { memorialStoneworkV378 } from "./memorialsV378Markers";

/** Karlplatz, Klimsch / Messel, 1910. Relative proportions are a reading
 * of the Bildhauerei in Berlin catalogue photograph, not surveyed heights. */
export const virchowV406={id:"node/956647501",x:546.5,z:-412.3,name:"Rudolf-Virchow-Denkmal"} as const;

export function virchowGeometryV406(native:boolean) {
  const parts:BufferGeometry[]=[];
  const base=0x9a9280,stone=0xb9ac94,lit=0xd0c2a9,shadow=0x756e60,marble=0xeee2ca;
  const sculpt=0x938b77,light=0xa9a088,dark=0x6f695c;
  const paint=new Color();
  function append(g:BufferGeometry,color:number,x:number,y:number,z:number){
    g.deleteAttribute("uv");
    const normals=g.getAttribute("normal"),shade=new Float32Array(normals.count*3);
    for(let i=0;i<normals.count;i++){
      const dot=normals.getY(i)*.78+normals.getZ(i)*.39-normals.getX(i)*.46;
      paint.setHex(color).multiplyScalar(.79+.28*dot).toArray(shade,i*3);
    }
    g.setAttribute("color",new Float32BufferAttribute(shade,3));
    parts.push(g.translate(x,y,z));
  }
  function block(x:number,y:number,z:number,w:number,h:number,d:number,color:number){
    append(new BoxGeometry(w,h,d),color,x,y,z);
  }
  function oval(x:number,y:number,z:number,w:number,h:number,d:number,color:number,roll=0){
    if(!native){
      append(new SphereGeometry(1,9,6).scale(w/2,h/2,d/2).rotateZ(roll),color,x,y,z);
      return;
    }
    // Orthogonal slices follow the silhouette instead of tilting block faces.
    const c=Math.cos(roll),s=Math.sin(roll),n=h>.33?5:h>.17?3:1;
    for(let i=0;i<n;i++){
      const t=(i+.5)*2/n-1,r=Math.sqrt(1-t*t);
      block(x-s*t*h/2,y+c*t*h/2,z,
        r*w*Math.abs(c)+Math.abs(s)*h/n,Math.abs(c)*h/n+Math.abs(s)*r*w,d*r,color);
    }
  }
  function limb(x:number,y:number,a:number,b:number,z:number,w:number,color:number){
    oval((x+a)/2,(y+b)/2,z,w,Math.hypot(a-x,b-y)+w*.45,w,color,-Math.atan2(a-x,b-y));
  }

  for(const [w,y,h,tint] of [[4.64,.10,.2,base],[4.12,.29,.18,stone],[3.57,.465,.17,lit],
    [3.10,.99,.88,base],[3.16,1.485,.11,shadow],[3.11,1.59,.1,lit],[2.80,1.708,.136,stone],
    [2.67,1.817,.082,base],[2.56,1.90,.084,lit],[2.46,4.708,.15,shadow],[2.70,4.855,.15,lit],
    [2.52,5.035,.21,base],[2.44,5.183,.086,lit]]){
    block(0,y,0,w,h,w*.84,tint);
  }
  for(let i=0;i<7;i++)block(0,2.127+i*.385,0,2.16-i*.027,.385,1.67-i*.022,i%2?stone:0xb7aa92);
  for(const x of [-.978,.978])for(const z of [-.774,.774]){
    if(!native)append(new CylinderGeometry(.23,.303,2.56,14),lit,x,3.239,z);
    else for(let j=0;j<4;j++)block(x,2.279+j*.64,z,.6-j*.043,.64,.6-j*.043,lit);
    for(const [y,w,h,tint] of [[1.958,.64,.103,base],[2.023,.618,.069,lit],[4.467,.505,.071,base],
      [4.526,.57,.047,lit],[4.60,.629,.114,stone]])block(x,y,z,w,h,w,tint);
  }
  // Inset front portrait. The marble profile faces right on the south face.
  block(0,4.076,.797,1.35,.839,.105,shadow);
  block(0,4.07,.852,1.245,.759,.057,0xc3ac8c);
  oval(-.061,4.115,.907,.353,.506,.128,marble);
  oval(.097,4.073,.938,.102,.127,.072,0xe2d2b7,.42);
  oval(.036,3.979,.924,.157,.194,.095,marble);
  oval(-.144,3.879,.926,.225,.369,.109,marble,.33);
  oval(-.102,3.783,.937,.522,.142,.118,marble,-.21);
  for(const side of [-1,1])for(let i=0;i<6;i++){
    oval(side*(.359+.119*Math.sin(i*.62)),3.79+.111*i,.919,.077,.156,.064,lit,-side*(i%2?.63:-.54));
  }
  const m=memorialStoneworkV378(native);
  m.label("RUDOLF",0,3.292,.826,.105,1.03,0x714534);
  m.label("VIRCHOW",0,3.118,.826,.105,1.10,0x714534);
  const script=m.finish().geometry;
  script.setIndex(Array.from({length:script.getAttribute("position").count},(_,i)=>i));
  parts.push(script);
  // Virchow among his pupils in the lower relief on the reverse.
  block(0,4.068,-.793,1.35,.851,.104,base);
  for(let i=-2;i<=2;i++){
    const u=i*.241,v=i===0?.146:0;
    oval(u,3.868+v*.45,-.858,.245,.35+v,.111,lit);
    oval(u,4.093+v,-.876,.161,.192,.094,lit);
  }
  const back=memorialStoneworkV378(native);
  ["DEM GROSSEN FORSCHER","SEINE SCHÜLER UND FREUNDE","IHREM EHRENBÜRGER","DIE STADT BERLIN"]
    .forEach((line,i)=>back.label(line,0,3.367-i*.138,.828,.071,1.29,0x754937));
  const reverse=back.finish().geometry.rotateY(Math.PI);
  reverse.setIndex(Array.from({length:reverse.getAttribute("position").count},(_,i)=>i));
  parts.push(reverse);

  // Broad stone outcrop, the crouching Titan, then the raised sphinx.
  oval(-.39,5.41,-.04,1.58,.66,1.43,sculpt);
  oval(-.61,5.71,-.054,.912,.95,1.028,base,-.32);
  oval(.56,5.41,-.147,1.11,.621,.896,dark,.24);
  oval(.806,5.637,.01,.505,.672,.604,sculpt,.43);
  oval(.488,5.833,.006,.587,1.002,.572,sculpt,-.53);
  oval(.595,6.287,.039,.49,.568,.491,dark,-.24);
  oval(.47,6.264,.115,.347,.42,.394,light,-.28);
  oval(.296,6.25,.182,.123,.119,.197,light,-.48);
  for(let i=0;i<6;i++)oval(.417+.075*i,6.446+.057*Math.sin(i*.69),.22,.13,.14,.133,sculpt);
  oval(-.68,6.40,-.134,.744,.63,.694,sculpt);
  oval(-.337,6.998,-.106,.833,1.186,.891,sculpt,-.935);
  oval(-.133,7.184,-.095,.696,.623,.911,light,-.44);
  oval(.319,7.053,-.046,.506,.611,.537,sculpt,-.57);
  oval(.387,6.932,.018,.382,.445,.443,light,-.6);
  oval(.346,7.206,-.041,.542,.404,.521,dark,-.36);
  for(const side of [-1,1]){
    const s=side*.303;
    limb(-.775,6.386,-.218,6.011,s,.423,sculpt);
    limb(-.218,6.014,-.098,5.479,s,.261,light);
    oval(-.014,5.391,s,.409,.166,.23,sculpt);
    limb(-.285,7.098,-.251,6.569,s,.29,light);
    limb(-.251,6.55,.088,6.105,s,.228,sculpt);
    limb(.589,5.945,.046,5.857,s,.176,light);
    limb(.046,5.857,-.124,6.177,s,.161,light);
    oval(.037,6.096,s,.205,.226,.183,light);
  }
  const geometry=mergeGeometries(parts,false)!;
  for(const part of parts)part.dispose();
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  return geometry;
}
