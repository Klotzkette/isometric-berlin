import type { MemorialPlotSolidV378 } from "./memorialsV378Plots";

type P=[number,number,number];
type Triangle=(a:P,b:P,c:P,color:number)=>void;

/** The original four volumes on node/2274670443 and the 33.5 m obelisk
 * stay in their V198 batches. Fold the mantle around those exact volumes. */
export function addSchoenholzV406(native:boolean,ground:(x:number,z:number)=>number,triangle:Triangle,runs:number[][],solids:MemorialPlotSolidV378[]){
  const mx=258.46,mz=-6943.286,base=ground(mx,mz);
  const ox=233.497,oz=-6968.39,foot=ground(ox,oz);
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,tint:number)=>{
    if(native){runs.push([x,y,z,w,h,d,tint]);return;}
    const points:P[]=[];
    for(const dy of [-h/2,h/2])for(const [dx,dz] of [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]])
      points.push([x+dx,y+dy,z+dz]);
    for(const [a,b,c,d] of [[4,7,6,5],[0,1,2,3],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){
      triangle(points[a],points[b],points[c],tint);
      triangle(points[a],points[c],points[d],tint);
    }
  };
  // Each cross section gives height, centre, radii and patina.
  const fold=(sections:number[][],ribs=0)=>{
    let last:P[]=[];
    for(let i=0;i<sections.length;i++){
      const [y,x,z,w,d,color]=sections[i];
      if(native){
        if(!i)continue;
        const [prevY,prevX,prevZ,prevW,prevD]=sections[i-1];
        const high=y-prevY;
        box(mx+(x+prevX)/2,base+y-high/2,mz+(z+prevZ)/2,w+prevW,high,d+prevD,color);
        if(ribs)for(let k=1;k<ribs;k++){
          const u=(k/ribs-.5)*(w+prevW);
          box(mx+(x+prevX)/2+u,base+y-high/2,mz+(z+prevZ-d-prevD)/2,
            .071,high,.074,0x718880);
        }
        continue;
      }
      const ring:P[]=[],n=ribs?ribs*4:14;
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n;
        const r=1+(ribs?.078*Math.cos(a*ribs+i*.12):0);
        ring.push([mx+x+w*r*Math.cos(a),base+y,mz+z+d*r*Math.sin(a)]);
      }
      if(last.length)for(let j=0;j<n;j++){
        const k=(j+1)%n;
        triangle(last[j],ring[j],ring[k],color);
        triangle(last[j],ring[k],last[k],color);
      }
      last=ring;
    }
  };
  const bronze=0x6e8178,shade=0x506660,glint=0x899992;
  box(mx,base+.729,mz,5.095,.128,4.075,0x8b8b80);
  box(mx,base+.576,mz,5.038,.096,4.038,0x676963);
  fold([[.78,0,0,1.34,.957,shade],[1.39,0,0,1.279,1.006,bronze],
    [2.78,0,0,1.231,.989,bronze],[3.72,0,0,1.207,1.058,shade],
    [4.23,0,0,1.264,1.061,bronze],[4.43,0,0,1.172,1.009,glint],
    [4.62,0,-.08,.718,.712,bronze],[4.69,0,-.1,0,0,shade]],10);
  // Hood framing a bowed head, the crossed sleeve folds and the shroud.
  fold([[4.27,0,0,.776,.79,shade],[4.79,0,-.087,.676,.79,bronze],
    [5.15,0,-.092,.676,.733,bronze],[5.304,0,-.138,.513,.53,glint],
    [5.429,0,-.17,.029,.03,bronze]],6);
  fold([[4.178,0,-.933,0,0,shade],[4.31,0,-.913,.182,.139,shade],
    [4.597,0,-.846,.36,.25,bronze],[4.789,0,-.814,.36,.248,glint],
    [4.925,0,-.746,.11,.08,shade]]);
  for(const sign of [-1,1]){
    fold([[2.25,sign*.275,-1.052,.188,.169,bronze],[2.558,sign*.605,-.979,.329,.297,glint],
      [3.119,sign*1.028,-.627,.322,.41,bronze],[3.882,sign*1.025,-.27,.31,.422,bronze],
      [4.197,sign*.836,-.239,.184,.128,shade]]);
  }
  fold([[.811,0,-1.126,2.095,.774,shade],[1.073,0,-1.116,2.228,.877,bronze],
    [1.731,0,-1.104,2.341,.922,bronze],[1.944,-.053,-1.141,2.209,.882,glint],
    [2.126,-.28,-1.092,1.46,.661,bronze],[2.232,-.37,-1.046,.06,.12,shade]],10);
  for(const [low,high,w,d,z] of [[0,.82,5.1,4.08,0],[.82,2.22,4.7,1.89,-1.1],[.82,4.48,2.62,2.1,0],[4.48,5.41,1.42,1.73,-.112]])
    solids.push({x:mx,y:base,z:mz+z,width:w,depth:d,low,high,cos:1,sin:0});

  for(const [y,w,h,color] of [[.93,10.06,.107,0xa8a79a],[1.1,8.13,.176,0x797d78],
    [2.094,7.88,.127,0x9b9e93],[2.28,5.88,.175,0x797d78],[4.51,5.645,.135,0x72786f],
    [4.703,5.759,.183,0xa5a597],[4.87,4.15,.135,0x929689],[5.053,3.892,.22,0x797c71]]){
    box(ox,foot+y,oz,w,h,w,color);
  }
  for(let i=1;i<=13;i++){
    const y=4.8+i*26.6/13;
    const w=3.65-i*1.75/13+(native?.059:.026);
    box(ox,foot+y,oz,w,.043,w,0x787c72);
  }
}
