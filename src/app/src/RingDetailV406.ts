import { BoxGeometry, Color, Group, InstancedMesh, Matrix4, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from "three";
import { letteringLayout, letteringStrokePaths } from "./drawnLettering";
import source from "./data/ringDetailV406.json";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";

type Point = [number, number, number];
type Record406 = (typeof source.stations)[number];
const steel = 0x53636b, zinc = 0x98a7ab, enamel = 0xe7ede8, glass = 0x25445c;
const green = 0x177253, red = 0xb33e38, oak = 0xad7241, ink = 0x232e32;

/** Each station has its own bounds and one draw call. No retained plan,
 * texture, clock update or distance-dependent substitution. */
function createDetail(native: boolean, graded: boolean): Group {
  const root = new Group();
  root.name = graded ? "Ringbahn v406 · Einschnitte" : "Ringbahn v406 · Bahnsteige";
  root.userData = { blockNative: native, keepInMinecraft: native, textureFree: true, fullStaticDetailOnTouch: true };
  const geometry = new BoxGeometry();
  geometry.deleteAttribute("uv");
  const day = new MeshBasicMaterial();
  const night = new MeshStandardMaterial({ roughness: .86 });
  const matrix = new Matrix4(), color = new Color();
  const right = new Vector3(), up = new Vector3(), forward = new Vector3();
  const rows: number[] = [];
  function emit(x: number, y: number, z: number, hex: number) {
    matrix.setPosition(x, y, z).toArray(rows, rows.length);
    rows.push(hex);
  }

  // Local x along the platform; native fittings face the closest cardinal
  // direction so shallow inset faces stay visible even on diagonal platforms.
  function fitting(x: number, ground: number, z: number, dx: number, dz: number) {
    if (native) {
      if (Math.abs(dx) >= Math.abs(dz)) { dx = Math.sign(dx); dz = 0; }
      else { dx = 0; dz = Math.sign(dz); }
    }
    return (u: number, h: number, v: number, w: number, height: number, depth: number, hex: number) => {
      if (native) matrix.makeScale(dx ? w : depth, height, dx ? depth : w);
      else matrix.makeRotationY(-Math.atan2(dz, dx)).scale(right.set(w, height, depth));
      emit(x + u * dx - v * dz, ground + h, z + u * dz + v * dx, hex);
    };
  }

  // Full 3D grade for drawn handrails. In native mode the run, crossfall
  // and rise each bound the spacing of the cardinal pieces.
  function rail(a: Point, b: Point, depth: number, h: number, hex: number) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const distance = Math.hypot(dx, dz);
    if (distance < .001) return;
    if (native) {
      const n = Math.max(1, Math.ceil(Math.abs(dy) / .22), Math.ceil(Math.min(Math.abs(dx), Math.abs(dz)) / .66));
      matrix.makeScale(Math.abs(dx) / n + depth, Math.abs(dy) / n + h, Math.abs(dz) / n + depth);
      for (let i=0; i<n; i++) {
        const t = (i+.5)/n;
        emit(a[0]+t*dx, a[1]+t*dy, a[2]+t*dz, hex);
      }
    } else {
      right.set(dx, dy, dz);
      forward.set(-dz, 0, dx).setLength(depth);
      up.crossVectors(forward, right).setLength(h);
      matrix.makeBasis(right, up, forward);
      emit(a[0]+dx/2, a[1]+dy/2, a[2]+dz/2, hex);
    }
  }

  function furniture(site: Record406) {
    for (const raw of site.furniture) {
      const [,kind,index,x,z,y,ny] = raw as [number,string,number,number,number,number,number];
      const [dx,dz] = site.axes[index];
      const box = fitting(x,native ? ny : y,z,dx,dz);
      if (kind === "bench" || kind === "seat") {
        for (const u of [-.77,.77]) box(u,.21,0,.105,.43,.45,steel);
        for (const v of [-.19,0,.19]) box(0,.465,v,2,.095,.16,oak);
        if (kind === "bench") {
          for (const u of [-.77,.77]) box(u,.65,-.24,.09,.46,.085,steel);
          for (const h of [.65,.83]) box(0,h,-.24,2,.14,.08,oak);
        }
      } else if (kind === "clock") {
        // Double-sided platform clock, with dark bezel, cardinal indices and
        // contrasting hands. Static like the display stock.
        box(0,1.22,0,.1,2.44,.1,steel);
        box(0,2.79,0,.22,.78,.78,ink);
        box(0,2.79,0,.24,.68,.68,enamel);
        for (const sign of [-1,1]) {
          box(0,2.79+.29*sign,0,.26,.08,.04,ink);
          box(0,2.79,.29*sign,.26,.04,.08,ink);
        }
        box(0,2.9,0,.26,.24,.032,ink);
        box(0,2.79,.087,.26,.042,.19,ink);
        box(0,2.79,0,.28,.072,.072,red);
      } else if (kind === "ticket") {
        box(0,.1,0,.82,.22,.56,steel);
        box(0,1,0,.82,1.6,.6,red);
        box(0,1.85,0,.88,.12,.65,zinc);
        for (const sign of [-1,1]) {
          box(0,1.17,.31*sign,.68,.92,.035,enamel);
          box(-.07,1.32,.34*sign,.43,.35,.035,glass);
          box(.23,1.15,.34*sign,.08,.1,.036,green);
          box(0,.87,.34*sign,.37,.075,.037,ink);
        }
      } else if (kind === "lamp") {
        box(0,1.98,0,.11,3.96,.11,steel);
        box(0,4,0,.22,.16,1.9,zinc);
        for (const side of [-.59,.59]) box(0,3.89,side,.21,.08,.65,0xffefc6);
      } else if (kind === "waste_basket") {
        box(0,.37,0,.39,.74,.39,steel);
        box(0,.75,0,.43,.065,.43,zinc);
        box(0,.785,0,.32,.022,.32,ink);
      }
    }
  }

  function stairs(site: Record406) {
    for (const flight of site.flights) {
      const [,drawn,block,width] = flight as [string,number[],number[],number];
      const run = native ? block : drawn;
      if (!run.length) continue;
      const [x,y,z,ex,ey,ez] = run;
      const dx = ex-x, dz = ez-z, distance = Math.hypot(dx,dz);
      if (distance < .1) continue;
      const n = Math.ceil(distance/2.5);
      for (const side of [-1,1]) {
        const r = (width/2-.075)*side/distance;
        const a = x-dz*r, b = z+dx*r;
        rail([a,y+.98,b],[a+dx,ey+.98,b+dz],.092,.096,zinc);
        rail([a,y+.51,b],[a+dx,ey+.51,b+dz],.058,.064,steel);
        for (let k=0;k<=n;k++)
          fitting(a+dx*k/n,y+(ey-y)*k/n,b+dz*k/n,1,0)(0,.42,0,.084,1.09,.084,steel);
      }
    }
  }

  function concourse() {
    // Measured DEBE00YYNf00003i plan, upper surface, and source-bound
    // reference bridge. The actual roof and deck remain owned by v307.
    const { ring, high, low } = source.roof;
    const top = native ? Math.ceil(high*8)/8 : high;
    const [a,,b,c,d] = ring;
    function pt(u: number, v: number, y: number): Point {
      return [(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v, y,
        (a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v];
    }
    for (let k=0;k<ring.length;k++) {
      const [x,z] = ring[k], [ex,ez] = ring[(k+1)%ring.length];
      rail([x,top-.05,z],[ex,top-.05,ez],.38,.29,enamel);
      rail([x,low-.14,z],[ex,low-.14,ez],.32,.23,steel);
    }
    // A slim standing seam rhythm and restrained eaves, not a second cap.
    for (let i=1;i<28;i++) {
      const v = i/28;
      rail(pt(.008,v,top+.035),pt(.992,v,top+.035),.108,.087,i%4===0 ? zinc : 0xb1baba);
    }
    for (const u of [.035,.34,.66,.965]) {
      rail(pt(u,.004,low-.17),pt(u,.996,low-.17),.44,.36,steel);
      for (const v of [.043,.27,.5,.73,.957]) {
        const [x,,z] = pt(u,v,20);
        const box = fitting(x,20,z,1,0);
        box(0,(low-20)/2,0,.48,low-20,.48,enamel);
        box(0,.23,0,.75,.46,.75,zinc);
        box(0,low-20-.49,0,.85,.26,.85,zinc);
        rail(pt(u,v,low-1.6),pt(u,v+.019,low-.29),.23,.23,enamel);
        rail(pt(u,v,low-1.6),pt(u,v-.019,low-.29),.23,.23,enamel);
      }
    }
    for (let i=0;i<9;i++) {
      const v = .018+.964*i/8;
      rail(pt(.004,v,low-.22),pt(.996,v,low-.22),.29,.44,zinc);
      for (const u of [.085,.39,.71]) rail(pt(u,v,low-.47),pt(u+.19,v,low-.47),.17,.08,0xfff0ce);
    }
    for (const portal of source.portals) {
      const corners = portal.corners;
      const y = native ? Math.ceil(portal.top*8)/8 : portal.top;
      for (let k=0;k<3;k++) {
        const [x,z] = corners[k], [ex,ez] = corners[k+1];
        rail([x,y-.095,z],[ex,y-.095,ez],.23,.23,enamel);
        rail([x,y-.35,z],[ex,y-.35,ez],.21,.26,glass);
        if (k === 1) rail([x,y-.52,z],[ex,y-.52,ez],.135,.09,0xffedb5);
      }
      for (let i=1;i<6;i++) {
        const point = (a: number[], b: number[]): Point =>
          [a[0]+(b[0]-a[0])*i/6,y+.031,a[1]+(b[1]-a[1])*i/6];
        rail(point(corners[0],corners[1]),point(corners[3],corners[2]),.11,.08,zinc);
      }
    }
    // A station-name panel on the east edge, above the five stair covers.
    const [x,,z] = pt(1,.4,low);
    const length = Math.hypot(b[0]-c[0],b[1]-c[1]);
    const box = fitting(x,low-2.37,z,(b[0]-c[0])/length,(b[1]-c[1])/length);
    const name = "BERLIN GESUNDBRUNNEN", cap = 1.05;
    const width = letteringLayout(name,cap).totalWidthM + 1.36;
    box(0,.83,0,width,1.76,.24,0x203f69);
    for (const u of [-.42,-.22,0,.22,.42]) box(u*width,2,0,.14,.95,.16,steel);
    for (const path of letteringStrokePaths(name,cap)) for (let i=1; i<path.length; i++) {
      const [u,h]=path[i-1],du=path[i][0]-u,dh=path[i][1]-h;
      const count = Math.ceil(Math.hypot(du,dh)/.115);
      for (let j=0; j<count;j++) {
        const t=(j+.5)/count;
        box(u+du*t,.3+h+dh*t,.156,.151,.151,.088,enamel);
      }
    }
  }

  for (const site of source.stations) {
    if (graded !== (site.name === "Gesundbrunnen" || site.name === "Landsberger Allee")) continue;
    rows.length = 0;
    furniture(site);
    stairs(site);
    if (site.name === "Gesundbrunnen") concourse();
    for (const raw of site.edges) {
      const [,x,z,ex,ez,y] = raw as [string,number,number,number,number,number];
      rail([x,y+.206,z],[ex,y+.206,ez],.195,.078,enamel);
      rail([x,y-.08,z],[ex,y-.08,ez],.17,.116,glass);
    }
    const mesh = new InstancedMesh(geometry, day, rows.length/17);
    for (let i=0;i<mesh.count;i++) {
      mesh.setMatrixAt(i, matrix.fromArray(rows, i*17));
      mesh.setColorAt(i, color.setHex(rows[i*17+16]));
    }
    mesh.name = "Ringbahn v406 · " + site.name;
    mesh.userData = { dayMaterial: day, nightMaterial: night, textureFree: true,
      stationName: site.name, blockNative: native, keepInMinecraft: native };
    mesh.computeBoundingBox();
    mesh.computeBoundingSphere();
    root.add(mesh);
  }
  return freezeStaticSceneTransforms(root);
}

export const createRingDetailV406 = (native = false) => createDetail(native,false);
export const createGradedRingDetailV406 = (native = false) => createDetail(native,true);
