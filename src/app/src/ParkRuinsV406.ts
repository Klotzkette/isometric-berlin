type P=readonly [number,number];
type Put=(rows:number[][],x:number,y:number,z:number,w:number,h:number,d:number,yaw:number,paint:number)=>void;

// The exposed northern returns of core prism 26763667, in world metres.
// South-facing cuts lie in the landscaped rubble hill and stay unaltered.
const ledges:readonly (readonly P[])[]=[
  [[943.1,-3121.1],[934.8,-3141],[936.2,-3143.8],[956,-3152.1],[958.5,-3151],[961.1,-3146.2],[982.9,-3155.4]],
  [[982.9,-3155.4],[980.7,-3160.7],[981.8,-3163.4],[1001.3,-3171.8],[1004.7,-3170.7],[1014.8,-3148.3]],
];

// Actual 4 m terrain building runs [z,x,width]. Exposed voxel faces are
// derived by cancelling adjacent runs, never by rotating the drawn trim.
const blocks=[
  [-3172,996,8],[-3168,988,20],[-3164,980,28],[-3160,980,32],[-3156,980,32],
  [-3152,952,8],[-3152,972,44],[-3148,940,68],[-3144,936,64],[-3140,936,60],
  [-3136,936,56],[-3132,940,48],[-3128,940,20],[-3128,968,12],[-3124,944,4],[-3124,968,12],
];
function northernBlocks(){
  const cells=new Set<string>(),edges:P[][]=[];
  for(const [z,x,w] of blocks)for(let u=x;u<x+w;u+=4)cells.add(u+","+z);
  for(const [z,x,w] of blocks)for(let u=x;u<x+w;u+=4){
    if(!cells.has(u+","+(z-4)))edges.push([[u,z],[u+4,z]]);
    if(!cells.has(u-4+","+z))edges.push([[u,z+4],[u,z]]);
    if(!cells.has(u+4+","+z)&&z<=-3152)edges.push([[u+4,z],[u+4,z+4]]);
  }
  return edges;
}

export function addHumboldthainV406(rows:number[][],put:Put,native:boolean,ground:(x:number,z:number)=>number){
  const roof=native?57.4:55.4;
  let index=0;
  for(const points of native?northernBlocks():ledges)for(let k=1;k<points.length;k++){
    const [x,z]=points[k-1],dx=points[k][0]-x,dz=points[k][1]-z;
    const length=Math.hypot(dx,dz),yaw=-Math.atan2(dz,dx),count=Math.ceil(length/2.5);
    for(let i=0;i<count;i++,index++){
      const t=(i+.5)/count,cx=x+dx*t,cz=z+dz*t,w=length/count;
      const bottom=Math.max(ground(cx,cz)-.45,13.4);
      if(bottom>roof-.61)continue;
      const band=(y:number,h:number,d:number,paint:number,width=w)=>
        put(rows,cx,y,cz,width,h,d,yaw,paint);
      band((bottom+roof-.48)/2,roof-.48-bottom,.083,[0x948e80,0x928e81,0x989383,0x908b80][index%4],w-.019);
      band(roof-.37,.23,.26,0x696b62);
      band(roof-.13,.26,.38,0xb0a994);
      const streak=.43+((index*23)%14)*.139;
      if(bottom<roof-streak-.5)band(roof-.48-streak/2,streak,.107,0x7d7e71,w*.53);
      for(let y=roof-3.1;y>bottom+.25;y-=3.9){
        band(y,.091,.143,0x777468);
        band(y+.101,.089,.129,0xa6a08d);
      }
    }
  }
}

const summitWalls=new Set(["way/48398507","way/1012584734","way/1012584735","way/1012584736"]);
/** The towers in Friedrichshain are buried. Only articulate the extant
 * curved stone walls and steps, keeping the mapped openings untouched. */
export function addFriedrichshainV406(id:string,a:number[],b:number[],rows:number[][],put:Put,ground:(x:number,z:number)=>number){
  if(!summitWalls.has(id))return;
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz),yaw=-Math.atan2(dz,dx);
  const count=Math.ceil(length/.98);
  for(let i=0;i<count;i++){
    const t=(i+.5)/count,x=a[0]+t*dx,z=a[1]+t*dz,y=ground(x,z);
    for(let level=0;level<3;level++){
      put(rows,x,y+.135+.252*level,z,length/count-.016,.232,.287,yaw,
        [0x9f907c,0x938776,0x998e7c,0xa29680][(i+level)%4]);
    }
    put(rows,x,y+.919,z,length/count-.015,.046,.355,yaw,0xc0b39b);
  }
}
