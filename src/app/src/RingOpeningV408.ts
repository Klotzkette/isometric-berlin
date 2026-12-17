import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide,
  Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector3,
} from "three";
import catalogue from "./data/ringOpeningV408.json";
import { ringOpeningNameV408 } from "./ringOpeningStateV408";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";

/**
 * The v307 station subset is present from the same first frame as the v406
 * handrails and cornices. The permanent fittings remain outside this group.
 * Its only successor is the complete, reversible northern transaction.
 */
export function createRingOpeningV408(native = false): Group {
  const group = new Group();
  group.name = ringOpeningNameV408(native);
  const flags = { fullStaticDetailOnTouch: true, blockNative: native, keepInMinecraft: native, textureFree: true };
  group.userData = { ...flags, nativeMinecraft: native };
  const cube = new BoxGeometry();
  cube.deleteAttribute("uv");
  const day = new MeshBasicMaterial();
  const night = new MeshStandardMaterial({ roughness: .88 });
  const matrix = new Matrix4(), scale = new Vector3(), color = new Color();
  const sites = native ? catalogue.native : catalogue.drawn;
  sites.forEach((site, index) => {
    const station = index === 0 ? "Gesundbrunnen" : "Landsberger Allee";
    const count = site.boxes.length + site.runs.reduce((n, run) => n + run[0], 0);
    const members = new InstancedMesh(cube, day, count);
    members.name = station + " · station piers and steps v408";
    members.userData = { ...flags, dayMaterial: day, nightMaterial: night };
    let slot = 0;
    function put(x: number,y: number,z: number,w: number,h: number,d: number,hex: number,yaw=0) {
      if (native || yaw === 0) matrix.makeScale(w,h,d);
      else matrix.makeRotationY(yaw).scale(scale.set(w,h,d));
      members.setMatrixAt(slot,matrix.setPosition(x,y,z));
      members.setColorAt(slot++,color.setHex(hex));
    }
    for (const [x,y,z,w,h,d,hex] of site.boxes) put(x,y,z,w,h,d,hex);
    for (const [n,x,y,z,ex,ey,ez,w,h,d,yaw] of site.runs) {
      for (let k=0;k<n;k++) {
        const t = k / Math.max(1,n-1);
        put(x+(ex-x)*t,y+(ey-y)*t,z+(ez-z)*t,w,h,d,0xa0a9a3,yaw);
      }
    }
    members.computeBoundingBox();
    members.computeBoundingSphere();
    group.add(members);
    if (!site.indices.length) return;
    const geometry = new BufferGeometry();
    const positions = new Float32Array(site.points.length*3);
    const colors = new Float32Array(site.points.length*3);
    site.points.forEach(([x,y,z,hex],i) => {
      positions[3*i]=x; positions[3*i+1]=y; positions[3*i+2]=z;
      color.setHex(hex).toArray(colors,3*i);
    });
    geometry.setAttribute("position",new BufferAttribute(positions,3));
    geometry.setAttribute("color",new BufferAttribute(colors,3));
    geometry.setIndex(new BufferAttribute(new Uint16Array(site.indices),1));
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const sheet = new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const dark = new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.9});
    const surface = new Mesh(geometry,sheet);
    surface.name = station + " · open roofs, concourse and graded platforms v408";
    surface.userData = { ...flags, dayMaterial: sheet, nightMaterial: dark };
    group.add(surface);
  });
  return freezeStaticSceneTransforms(group);
}
