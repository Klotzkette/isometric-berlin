import {expect,test} from "bun:test";
import {
  BufferAttribute, BufferGeometry, Frustum, Group, InterleavedBuffer, InterleavedBufferAttribute,
  Line, LineBasicMaterial, LineSegments, Matrix4, Mesh, MeshBasicMaterial,
  OrthographicCamera, PerspectiveCamera, Scene, Vector3, type GeometryGroup, type WebGLRenderer,
} from "three";
import {isParkedStaticStorageV321, parkStaticAttribute} from "../src/losslessStaticStorage";
import {installDistrictDrawCullingV383, prepareParkLawnDraws, registerPackedSurroundingDraws} from "../src/districtDrawCullingV383";
import {bindGroundFinishV348, markGroundFinishV348} from "../src/GroundFinishV348";
import {stabilizeInkLineMaterial} from "../src/ThreeViewer";

const positions = new Float32Array(24 * 400 * 9);
for (let tile=0,offset=0;tile<24;tile++) for (let i=0;i<400;i++) {
  const x=tile*130 + i%20*2, z=Math.floor(i/20)*2;
  positions.set([x,0,z, x+1.2,0,z+.6, x,1.3,z+1.1],offset); offset+=9;
}

function fixture(indexed:boolean) {
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(positions.slice(),3));
  if (indexed) geometry.setIndex(new BufferAttribute(Uint16Array.from({length:positions.length/3},(_,i)=>i),1));
  const material=new MeshBasicMaterial();
  const mesh=new Mesh(geometry, material);
  mesh.name="District raised kerbstones";
  const scene=new Scene(), parent=new Group();
  parent.position.set(10,7,-4);parent.rotation.y=.23;parent.add(mesh);scene.add(parent);
  scene.updateMatrixWorld(true);
  const calls: [number,number][]=[];
  const original: WebGLRenderer["renderBufferDirect"]=(cam,source,g,m,o,group)=>{
    expect(g).toBe(geometry);expect(o).toBe(mesh);expect(m).toBe(material);expect(source).toBe(scene);
    const start=Math.max(0,g.drawRange.start,group?.start??0);
    const end=Math.min(positions.length/3,g.drawRange.start+g.drawRange.count,group?group.start+group.count:Infinity);
    calls.push([start,end]);
  };
  const renderer={renderBufferDirect:original} as WebGLRenderer;
  const cleanup=installDistrictDrawCullingV383(renderer);
  expect(installDistrictDrawCullingV383(renderer)).toBe(cleanup);
  const draw=(cam: OrthographicCamera|PerspectiveCamera, group:GeometryGroup|null=null)=>{
    cam.updateMatrixWorld(true);
    calls.length=0;
    renderer.renderBufferDirect(cam,scene,geometry,material,mesh,group as GeometryGroup);
    return calls.slice();
  };
  return {geometry, material, mesh, renderer, original, draw, cleanup};
}

test("all potentially visible primitives remain in the original order under transformed perspective and orthographic cameras",()=>{
  for (const indexed of [true,false]) {
    const {geometry,mesh,draw,renderer,original,cleanup}=fixture(indexed);
    const perspective=new PerspectiveCamera(45,1.3,.1,2000);
    for (const camera of [perspective,new OrthographicCamera(-63,63,49,-49,.1,2000)]) {
      for (const x of [1170,1560]) {
        const target=new Vector3(x,0,20).applyMatrix4(mesh.matrixWorld);
        camera.position.copy(target).add(new Vector3(10,80,45));camera.lookAt(target);camera.updateMatrixWorld();
        geometry.setDrawRange(1536,26000-26000%3);
        const group={start:1995,count:24000,materialIndex:3};
        const draws=draw(camera,group);
        expect(draws.length).toBeGreaterThan(0);expect(draws.length).toBeLessThanOrEqual(8);
        expect(draws.reduce((n,[a,b])=>n+b-a,0)).toBeLessThan(15000);
        const clip=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld);
        const frustum=new Frustum().setFromProjectionMatrix(clip,camera.coordinateSystem,camera.reversedDepth);
        let missing=0, possiblyVisible=0, previous=group.start;
        for (const [a,b] of draws) {expect(a).toBeGreaterThanOrEqual(previous);expect(b%3).toBe(0);previous=b;}
        for (let j=group.start;j<group.start+group.count;j+=3) {
          const [a,b,c]=[j,j+1,j+2].map(i=>new Vector3().fromBufferAttribute(geometry.getAttribute("position"),i));
          if (frustum.planes.some(p=>p.distanceToPoint(a)<0&&p.distanceToPoint(b)<0&&p.distanceToPoint(c)<0))continue;
          possiblyVisible++;
          if (!draws.some(([lo,hi])=>j>=lo&&j+3<=hi))missing++;
        }
        expect(possiblyVisible).toBeGreaterThan(30);expect(missing).toBe(0);
        expect(geometry.drawRange).toEqual({start:1536,count:25998});
      }
    }
    cleanup();expect(renderer.renderBufferDirect).toBe(original);
  }
});

test("bounds are rebuilt for changed geometry and unsupported or prewarm draws remain intact",()=>{
  const {geometry,material,mesh,draw}=fixture(true);
  const camera=new OrthographicCamera(-35,35,35,-35,.1,130);
  camera.position.set(18,55,3);camera.lookAt(18,0,3);
  expect(draw(camera).reduce((n,[a,b])=>n+b-a,0)).toBeLessThan(5000);
  const attr=geometry.getAttribute("position") as BufferAttribute;
  for(let i=0;i<attr.count;i++)attr.setX(i,attr.getX(i)+10000);attr.needsUpdate=true;
  expect(draw(camera)).toEqual([]);
  material.wireframe=true;expect(draw(camera)).toEqual([[0,attr.count]]);
  material.wireframe=false;mesh.frustumCulled=false;expect(draw(camera)).toEqual([[0,attr.count]]);
  mesh.frustumCulled=true;geometry.setDrawRange(90,0);expect(draw(camera)).toEqual([[90,90]]);
  geometry.setDrawRange(0,Infinity);const atypical={start:2,count:24000,materialIndex:1};
  expect(draw(camera,atypical)).toEqual([[2,24002]]);
});

test("bridge, quay and monument batches preserve the street planner's original index order and bypass unknown shader hooks",()=>{
  const {material,mesh,draw,cleanup}=fixture(true);
  const camera=new OrthographicCamera(-50,50,50,-50,.1,300);
  const target=new Vector3(1300,0,20).applyMatrix4(mesh.matrixWorld);
  camera.position.copy(target).add(new Vector3(0,80,35));camera.lookAt(target);
  const group={start:192,count:27000,materialIndex:0};
  const standard=material.onBeforeCompile;
  try {
    const expected=draw(camera,group);
    expect(expected.length).toBeGreaterThan(0);
    expect(expected.reduce((sum,[start,end])=>sum+end-start,0)).toBeLessThan(group.count);
    for(const name of ["bridge structure bodies","smooth quay walls","monument bodies","riverside venue bodies","railway deck, piers and rails"]){
      mesh.name=name;
      expect(draw(camera,group)).toEqual(expected);
      material.onBeforeCompile=shader=>{shader.vertexShader += "/* unverified vertex transform */";};
      expect(draw(camera,group)).toEqual([[group.start,group.start+group.count]]);
      material.onBeforeCompile=standard;
      expect(draw(camera,group)).toEqual(expected);
    }
    // Even a previously eligible name must not opt a different primitive into a partial draw.
    mesh.name="unrelated body";
    expect(draw(camera,group)).toEqual([[group.start,group.start+group.count]]);
  } finally {cleanup();}
});

test("camera moves reuse street bounds without inflating parked position or index arrays",()=>{
  const {geometry,draw}=fixture(true);
  const index=new BufferAttribute(Uint32Array.from({length:positions.length/3},(_,i)=>i),1);
  geometry.setIndex(index);
  const p=geometry.getAttribute("position") as BufferAttribute;
  const camera=new OrthographicCamera(-50,50,50,-50,.1,170);
  camera.position.set(12,70,15);camera.lookAt(12,0,15);
  expect(draw(camera).length).toBeGreaterThan(0);
  for(const a of [p,index]) {
    const park=parkStaticAttribute(a,true);
    while (!park.next().done) {}
    a.onUploadCallback();
    expect(isParkedStaticStorageV321(a)).toBe(true);
  }
  camera.position.x+=2;
  expect(draw(camera).length).toBeGreaterThan(0);
  expect(isParkedStaticStorageV321(p)).toBe(true);
  expect(isParkedStaticStorageV321(index)).toBe(true);
});

test("authenticated packed tile ranges keep each potentially visible source triangle and leave parked bytes alone", () => {
  const xyz = new Uint16Array(positions.length * 2);
  const count = positions.length / 3;
  for (let i=0; i<count; i++) {
    for (let axis=0; axis<3; axis++) xyz[i*6+axis] = Math.round(10*positions[i*3+axis]);
  }
  const packed = new InterleavedBuffer(xyz, 6);
  const geometry = new BufferGeometry();
  const position = new InterleavedBufferAttribute(packed, 3, 0);
  geometry.setAttribute("position", position);
  const index = new BufferAttribute(Uint16Array.from({length:count},(_,i)=>i),1);
  geometry.setIndex(index);
  const source = new Mesh(geometry, new MeshBasicMaterial());
  source.position.set(-3072, 0, 512);
  source.scale.setScalar(.01);
  source.updateMatrixWorld();
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1.1, .25, 16000);
  camera.position.set(-2930, 80, 544);
  camera.lookAt(-2930, 2, 514);
  camera.updateMatrixWorld();
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4()
    .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(source.matrixWorld));
  let calls: [number,number][] = [];
  const renderer = {renderBufferDirect(_c,_s,_g,_m,_o,group) {
    calls.push(group ? [group.start, group.start + group.count] : [0,count]);
  }} as WebGLRenderer;
  const dispose = installDistrictDrawCullingV383(renderer);
  const draw = () => {
    calls = [];
    renderer.renderBufferDirect(camera, scene, geometry, source.material, source, null as unknown as GeometryGroup);
    return calls;
  };
  try {
    expect(draw()).toEqual([[0,count]]);
    const register = registerPackedSurroundingDraws(geometry, 3);
    for (;;) {
      const next = register.next();
      if (next.done) { expect(next.value).toBeGreaterThan(0); break; }
    }
    const emitted = draw();
    const draws = emitted.reduce((n,[a,b])=>n+b-a, 0);
    expect(draws).toBeGreaterThan(0);
    expect(draws).toBeLessThan(count/2);
    let potential = 0;
    for (let i=0; i<count; i+=3) {
      const vertices = [i,i+1,i+2].map(j=>new Vector3().fromBufferAttribute(position,j));
      if (frustum.planes.some(p=>vertices.every(v=>p.distanceToPoint(v)<0))) continue;
      potential++;
      expect(emitted.some(([a,b])=>i>=a&&i+3<=b)).toBeTrue();
    }
    expect(potential).toBeGreaterThan(500);
    const park = parkStaticAttribute(packed, true);
    for (const _ of park) {}
    packed.onUploadCallback();
    expect(isParkedStaticStorageV321(packed)).toBeTrue();
    expect(draw()).toEqual(emitted);
    expect(isParkedStaticStorageV321(packed)).toBeTrue();
    source.material.onBeforeCompile = shader=>{ shader.vertexShader += "/* unverified vertex hook */"; };
    expect(draw()).toEqual([[0,count]]);
    source.material = new MeshBasicMaterial();
    index.needsUpdate = true;
    expect(draw()).toEqual([[0,count]]);
  } finally { dispose(); }
});

test("kerb and marking lines retain complete original pairs, including ink lifted inside the far plane", () => {
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10);
  camera.updateMatrixWorld();
  const lineCount = 14_000, firstOutside = 3_600;
  const positions = new Float32Array(lineCount * 6);
  for (let i = 0; i < lineCount; i++) {
    const x = i < firstOutside ? 0 : 1_000_000;
    positions.set([x - 2_000, i % 20, 0, x + 2_000, i % 20, 0], i * 6);
  }
  for (const indexed of [true, false]) {
    const geometry = new BufferGeometry().setAttribute("position", new BufferAttribute(positions, 3));
    if (indexed) geometry.setIndex(new BufferAttribute(Uint16Array.from({length: lineCount * 2}, (_, i) => i), 1));
    const material = new LineBasicMaterial(), line = new LineSegments(geometry, material);
    line.name = indexed ? "District kerb ink" : "District lane markings";
    line.scale.setScalar(.001);
    line.position.z = -10.015;
    line.updateMatrixWorld();
    const calls: [number, number][] = [];
    const renderer = {renderBufferDirect(_camera, _scene, _geometry, _material, _object, group) {
      calls.push([group.start, group.count]);
    }} as WebGLRenderer;
    const dispose = installDistrictDrawCullingV383(renderer);
    const scene = new Scene(), group = {start: 4, count: 24_004, materialIndex: 1};
    const draw = (object: Line = line, start = group.start) => {
      calls.length = 0;
      renderer.renderBufferDirect(camera, scene, geometry, material, object, {...group, start});
      return calls.slice();
    };
    try {
      expect(draw()).toEqual([]);
      stabilizeInkLineMaterial(material);
      const ranges = draw();
      expect(ranges.length).toBe(1);
      const [[start, count]] = ranges;
      expect(start).toBe(group.start);
      expect((start + count) % 2).toBe(0);
      expect(start + count).toBeGreaterThanOrEqual(firstOutside * 2);
      expect(count).toBeLessThan(group.count / 2);
      expect(draw(line, 3)).toEqual([[3, group.count]]);
      const connected = new Line(geometry, material); connected.name = line.name;
      expect(draw(connected)).toEqual([[group.start, group.count]]);
      material.onBeforeCompile = shader => { shader.vertexShader += "/* custom vertex behaviour */"; };
      expect(draw()).toEqual([[group.start, group.count]]);
    } finally { dispose(); }
  }
});

test("a wide district material group retains visible blocks in a single trimmed draw", () => {
  const block = 576, blocks = 64;
  const geometry = new BufferGeometry(), material = new MeshBasicMaterial();
  const mesh = new Mesh(geometry, material); mesh.name = "District raised kerbstones";
  const xyz = new Float32Array(block * blocks * 3);
  for (let i = 0; i < block * blocks; i++) {
    const visible = i >= 3 * block && i < 60 * block && (i < 28 * block || i >= 32 * block);
    xyz.set([visible ? 0 : 1500, i % 2, i % 3], 3 * i);
  }
  geometry.setAttribute("position", new BufferAttribute(xyz, 3));
  const camera = new OrthographicCamera(-16, 16, 16, -16, .1, 200);
  const target = new Vector3().applyMatrix4(mesh.matrixWorld);
  camera.position.copy(target).add(new Vector3(0, 40, 10)); camera.lookAt(target);
  const group = {start: 3, count: block * 62, materialIndex: 4};
  const calls: number[][] = [];
  const renderer = {renderBufferDirect(_c, _s, _g, _m, _o, submitted) {
    calls.push([submitted.start, submitted.count, submitted.materialIndex]);
  }} as WebGLRenderer;
  const dispose = installDistrictDrawCullingV383(renderer);
  camera.updateMatrixWorld(true);
  try {
    renderer.renderBufferDirect(camera, new Scene(), geometry, mesh.material, mesh, group);
    expect(calls).toEqual([[3 * block, 57 * block, group.materialIndex]]);
  } finally { dispose(); }
});

for (const [batch, name] of [
  ["surface-parks-1", "smooth parkland lawns"], ["surface-sand", "smooth park paths"],
  ["surface-earth", "smooth earth desire paths"],
]) test(name + " publishes complete bounds, preserves shaders and falls back after edits", () => {
  const block = (batch.startsWith("surface-parks-") ? 768 : 192) * 3, blocks = 80, scene = new Scene(), owner = new Group();
  owner.name = "smooth OSM water and parkland";
  const geometry = new BufferGeometry(), material = new MeshBasicMaterial();
  const mesh = new Mesh(geometry, material); mesh.name = name;
  const points = new Float32Array(9 * blocks), indices = new Uint32Array(block * blocks);
  for (let b = 0; b < blocks; b++) {
    const x = (b % 4) * 100;
    points.set([x, 0, 0, x + 1, 0, 0, x, 0, 1], b * 9);
    for (let i = 0; i < block; i++) indices[b * block + i] = 3 * b + i % 3;
  }
  const position = new BufferAttribute(points, 3), index = new BufferAttribute(indices, 1);
  geometry.setAttribute("position", position); geometry.setIndex(index);
  scene.add(owner); owner.add(mesh); owner.rotation.y = .3; scene.updateMatrixWorld(true);
  markGroundFinishV348(mesh, "grass"); bindGroundFinishV348(scene);
  let calls: [number, number][] = [];
  const renderer = {renderBufferDirect(_c, _s, _g, _m, _o, group) {
    calls.push(group ? [group.start, group.count] : [0, indices.length]);
  }} as WebGLRenderer;
  const dispose = installDistrictDrawCullingV383(renderer);
  const camera = new PerspectiveCamera(35, 1.6, .25, 60000);
  const draw = () => {
    calls = [];
    renderer.renderBufferDirect(camera, scene, geometry, material, mesh, null!);
    return calls;
  };
  const full = [[0, indices.length]];
  try {
    const prepare = prepareParkLawnDraws(owner, batch);
    expect(prepare.next().done).toBeFalse();
    expect(draw()).toEqual(full);
    for (const _ of prepare) {}
    for (const x of [0, 100, 200]) {
      const centre = new Vector3(x, 0, 0).applyMatrix4(mesh.matrixWorld);
      camera.position.copy(centre).add(new Vector3(0, 12, 4)); camera.lookAt(centre); camera.updateMatrixWorld();
      const clipped = draw(), visible = Math.round(x / 100);
      expect(clipped.length).toBeLessThanOrEqual(8);
      expect(clipped.reduce((n, [, count]) => n + count, 0)).toBeLessThan(indices.length);
      for (let b = visible; b < blocks; b += 4)
        expect(clipped.some(([start, n]) => start <= b * block && start + n >= (b + 1) * block)).toBeTrue();
    }
    const original = material.onBeforeCompile;
    material.onBeforeCompile = shader => { shader.vertexShader += "/* displaced grass */"; };
    expect(draw()).toEqual(full);
    material.onBeforeCompile = original;
    index.needsUpdate = true;
    expect(draw()).toEqual(full);
    const interrupted = prepareParkLawnDraws(owner, batch);
    expect(interrupted.next().done).toBeFalse();
    position.needsUpdate = true;
    for (const _ of interrupted) {}
    expect(draw()).toEqual(full);
    for (const _ of prepareParkLawnDraws(owner, batch)) {}
    expect(draw()).not.toEqual(full);
    expect(geometry.index).toBe(index); expect(geometry.getAttribute("position")).toBe(position);
    expect(geometry.drawRange).toEqual({start: 0, count: Infinity});
  } finally { dispose(); }
});
