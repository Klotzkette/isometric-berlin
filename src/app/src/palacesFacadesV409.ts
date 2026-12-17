import type { PalacePlanV409, stoneworkV409 } from "./palacesStoneworkV409";

type Work = ReturnType<typeof stoneworkV409>;
const gold=0xc89b45, sill=0xd6c49f, shade=0x9c8974, glass=0x45606a, ivory=0xeee1c4;

export function facadesV409({box,lathe,native,face}:Work) {
  function urn(x:number,h:number,z:number,r=.42,metal=ivory) {
    box(x,h+.22*r,z,r*1.7,r*.44,r*1.7,sill);
    lathe(x,z,[[h+.42*r,r*.43,r*.43,metal],[h+1.41*r,r,r,metal],
      [h+2.54*r,r*.64,r*.64,metal],[h+2.68*r,r*.91,r*.91,metal]],6);
  }

  function column(x:number,low:number,z:number,h:number,r:number,stone=ivory) {
    box(x,low+.27*r,z,r*2.7,.54*r,r*2.7,sill);
    lathe(x,z,[[low+.51*r,r*1.2,r*1.2,stone],[low+.93*r,r,r,stone],
      [low+h-r,r*.81,r*.81,stone],[low+h-.38*r,r*1.22,r*1.22,stone]],12);
    box(x,low+h-r*.18,z,r*2.63,r*.38,r*2.63,stone);
  }

  /** Arched sash. Every offset is measured towards the outer wall normal. */
  function sash(x:number,y:number,z:number,w:number,h:number,a:number,arched:boolean,trim=ivory) {
    const fit=(u:number,v:number,p:number,b:number,q:number,d:number,t:number)=>
      box(x+Math.cos(a)*u-Math.sin(a)*p,y+v,z+Math.sin(a)*u+Math.cos(a)*p,b,q,d,t,a);
    const rise=arched?w*.43:0;
    fit(0,-rise/2,.083,w+.36,h-rise+.29,.20,trim);
    fit(0,-rise/2,.212,w,h-rise,.12,glass);
    if(arched)for(let i=0;i<3;i++) {
      const span=w*Math.sqrt(1-(i+.5)**2/9), height=h/2-rise+rise*(i+.5)/3;
      fit(0,height+.06,.083,span+.38,rise/3+.21,.2,trim);
      fit(0,height,.212,span,rise/3+.017,.12,glass);
    }
    fit(0,0,.305,.078,h,.08,sill);
    fit(0,h*.134,.304,w,.085,.081,sill);
    fit(0,-h/2-.121,.151,w+.58,.206,.46,trim);
    if(!arched)fit(0,h/2+.24,.113,w+.52,.16,.34,sill);
  }

  /** Follow each original straight wall. A signed ring area handles inward
   * court elevations without moving a single corner of the source shell. */
  function bays(plan:PalacePlanV409, height:number, spacing:number, tiers:number[][],
    options:{pilasters?:boolean;vases?:boolean;trim?:number;timber?:boolean;min?:number;marketFront?:boolean}={}) {
    const trim=options.trim??ivory;
    for(const [k,path] of plan.rings.entries()) {
      const area=path.reduce((sum,[x,z],i)=>{
        const [u,v]=path[(i+1)%path.length];
        return sum+x*v-z*u;
      },0);
      for(let j=0;j<path.length;j++) {
        const [x,z]=path[j], [u,v]=path[(j+1)%path.length];
        const w=Math.hypot(u-x,v-z);
        if(w<.24)continue;
        const a=Math.atan2(v-z,u-x)+((area>0)===(k===0)?Math.PI:0);
        const midX=(x+u)/2, midZ=(z+v)/2;
        const fit=(p:number,y:number,d:number,b:number,h:number,f:number,t:number)=>
          box(midX+Math.cos(a)*p-Math.sin(a)*d,y,midZ+Math.sin(a)*p+Math.cos(a)*d,b,h,f,t,a);
        fit(0,height-.41,.043,w+.12,.29,.45,options.timber?trim:shade);
        fit(0,height-.141,.079,w+.22,.251,.58,trim);
        fit(0,.393,.061,w+.15,.74,.34,options.timber?0x925c45:0xb6ab99);
        if(options.marketFront && Math.min(z,v)>21.8) continue;
        if(w<(options.min??spacing*.81)) continue;
        const count=Math.max(1,Math.round(w/spacing)), pitch=w/count;
        for(const [level,h,width,arch] of tiers) {
          if(w<width+.36)continue;
          if(options.timber)fit(0,level-h*.63,.091,w,.22,.35,trim);
          for(let i=0;i<count;i++) {
            const p=(i+.5-count/2)*pitch;
            sash(midX+Math.cos(a)*p,level,midZ+Math.sin(a)*p,
              Math.min(width,pitch*.68),h,a,!!arch,options.timber?0xedd8b9:trim);
          }
        }
        if(options.pilasters || options.timber)for(let i=0;i<count;i++) {
          const p=(i-count/2)*pitch+.215, b=options.timber?.18:.47;
          fit(p,height/2,.095,b,height-.88,.396,trim);
          if(!options.timber){
            fit(p,height-.86,.17,.73,.38,.48,sill);
            fit(p,1.08,.17,.69,.65,.49,trim);
          }
          if(options.vases && i%2===0 && k===0)
            urn(midX+Math.cos(a)*p,height,midZ+Math.sin(a)*p,.345);
        }
      }
    }
  }

  /** Stepped ridge in native, four sloping planes in drawn styles. */
  function roof(x:number,y:number,z:number,w:number,d:number,h:number,hex:number,
    hip=0,a=0) {
    const c=Math.cos(a), s=Math.sin(a);
    if(native) {
      const n=Math.max(2,Math.ceil(h/.44));
      for(let i=0;i<n;i++)box(x,y+(i+.5)*h/n,z,w-hip*2*i/n,h/n,d*(1-i/n),hex,a);
      return;
    }
    const p=(u:number,v:number,e:number):[number,number,number]=>[x+u*c-v*s,y+e,z+u*s+v*c];
    const l=p(-w/2,-d/2,0), r=p(w/2,-d/2,0), b=p(w/2,d/2,0), f=p(-w/2,d/2,0);
    const left=p(-w/2+hip,0,h), right=p(w/2-hip,0,h);
    face(hex,.84,l,r,right,left);
    face(hex,1.06,f,left,right,b);
    face(hex,.97,l,left,f);
    face(hex,.71,r,b,right);
    box(x,y+h,z,w-2*hip+.08,.22,.32,hex,a);
  }

  function cross(x:number,base:number,z:number,h:number) {
    box(x,base+h/2,z,h*.074,h,h*.074,gold);
    box(x,base+h*.68,z,h*.56,h*.071,h*.071,gold);
    box(x,base+h*.68,z,h*.071,h*.071,h*.56,gold);
  }
  return {urn,column,sash,bays,roof,cross};
}

