import {expect, test} from "bun:test";
import {Box3, BoxGeometry, Frustum, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh,
  MeshBasicMaterial, PerspectiveCamera, Scene, WebGLRenderer, WebGLRenderTarget, InterleavedBuffer, InterleavedBufferAttribute} from "three";
import {queueOpeningShaderProgramsV383,queueOpeningSmaaProgramsV383} from "../src/openingShaderProgramsV383";
import {hasParkedStaticStorageBackingV323, parkOpeningWorldBuffers} from "../src/losslessStaticStorage";
import {installGroundDrawCullingV383, prepareGroundDrawRangesV383} from "../src/groundDrawRangesV383";

import {createJusticePalaceV183} from "../src/JusticePalaceV183";

function terrain() {
  const mesh = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 4096);
  mesh.name = "Drawn ground slabs";
  const m = new Matrix4(), color = new Color();
  for(let i=0;i<mesh.count;i++){
    m.makeTranslation(i-2048,0,-10);
    mesh.setMatrixAt(i,m);
    mesh.setColorAt(i,color.setHex(i));
  }
  return mesh;
}

test("architectural columns keep original source instances through a moving camera, including a rotated edge", () => {
  const camera = new PerspectiveCamera(45, 1, .1, 100);
  const geometry = new CylinderGeometry(1, 1, 4, 32), material = new MeshBasicMaterial();
  const mesh = new InstancedMesh(geometry, material, 320), scene = new Scene();
  mesh.name = "Open paired fluted stone columns";
  const transform = new Matrix4().makeRotationZ(Math.PI / 2);
  for (let i = 0; i < mesh.count; i++) {
    mesh.setMatrixAt(i, transform.setPosition(i - 160, 0, -10));
  }
  scene.add(mesh);
  const indices: number[] = [];
  const renderer = {renderBufferDirect() {
    const view = geometry.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined;
    const first = view ? view.offset / 16 : 0;
    for (let i = first; i < first + mesh.count; i++) indices.push(i);
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  const draw = () => {
    indices.length = 0;
    camera.updateMatrixWorld();
    renderer.renderBufferDirect(camera, scene, geometry, material, mesh, null);
  };
  for (const x of [0, 87]) {
    camera.position.x = x;
    draw();
    // At z=-10 the view extends 4.14m to either side. A horizontal
    // column can reach the view from a further 2m beyond its centre.
    for (let i = 154 + x; i <= 166 + x; i++) expect(indices).toContain(i);
    expect(indices.length).toBeLessThan(48);
    expect(indices).toEqual([...new Set(indices)].sort((a, b) => a - b));
  }
  camera.position.x = 1000;
  draw();
  expect(indices).toHaveLength(0);
  material.onBeforeCompile = shader => { shader.vertexShader += "\n// custom transform"; };
  draw();
  expect(indices).toHaveLength(320);
  expect(geometry.hasAttribute("instanceMatrix")).toBe(false);
});

test("draw ranges address the original instance and color buffers at ordered offsets, including after movement", () => {
  const scene = new Scene(), mesh = terrain(), camera = new PerspectiveCamera(40,1,.1,40);
  scene.add(mesh);
  prepareGroundDrawRangesV383(mesh);
  const ranges: number[][] = [];
  const geometry = mesh.geometry, matrix = mesh.instanceMatrix, color = mesh.instanceColor!;
  const renderer = {renderBufferDirect(){
    const m = geometry.getAttribute("instanceMatrix") as unknown as InterleavedBufferAttribute;
    const c = geometry.getAttribute("instanceColor") as unknown as InterleavedBufferAttribute;
    expect(m.data as unknown).toBe(matrix); expect(c.data as unknown).toBe(color);
    expect(m.offset/16).toBe(c.offset/3);
    ranges.push([m.offset/16, mesh.count]);
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer); installGroundDrawCullingV383(renderer);
  const draw = () => renderer.renderBufferDirect(camera,scene,geometry,mesh.material as MeshBasicMaterial,mesh,geometry.groups[0]);
  draw();
  expect(ranges.flatMap(([start,count])=>Array.from({length:count},(_,i)=>i+start))).toContain(2048);
  expect(ranges.reduce((v,r)=>v+r[1],0)).toBeLessThan(256);
  expect(geometry.getAttribute("instanceColor")).toBeUndefined();
  expect(mesh.count).toBe(4096);
  mesh.setMatrixAt(10,new Matrix4().makeTranslation(0,1,-8)); mesh.instanceMatrix.needsUpdate=true;
  ranges.length=0; draw(); expect(ranges[0][0]).toBe(0);
  expect(mesh.instanceMatrix).toBe(matrix); expect(mesh.instanceColor).toBe(color);
});

test("a view through many block-city rows retains every visible column in at most sixteen ordered draws", () => {
  const count = 32 * 32 * 64;
  const mesh = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), count);
  mesh.name = "Voxel building columns";
  const inside = new Matrix4().makeTranslation(0, 0, -10);
  const outside = new Matrix4().makeTranslation(500, 0, -10);
  const expected = [];
  for (let first = 0; first < count; first += 64) {
    const block = (first / 64) % 32;
    const visible = block === 0 || block === 5;
    if (visible) expected.push(first);
    for (let i = first; i < first + 64; i++) mesh.setMatrixAt(i, visible ? inside : outside);
  }
  const submitted: {start: number; end: number}[] = [];
  const renderer = { renderBufferDirect() {
    const binding = mesh.geometry.getAttribute("instanceMatrix") as unknown as InterleavedBufferAttribute;
    const start = binding ? binding.offset / 16 : 0;
    submitted.push({start, end: start + mesh.count});
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  renderer.renderBufferDirect(new PerspectiveCamera(40, 1, .1, 40), new Scene(), mesh.geometry,
    mesh.material as MeshBasicMaterial, mesh, mesh.geometry.groups[0]);
  expect(submitted.length).toBe(16);
  expect(expected.every(i => submitted.some(r => r.start <= i && r.end >= i + 64))).toBe(true);
  expect(submitted.every((r, i) => i === 0 || r.start > submitted[i - 1].end)).toBe(true);
  expect(submitted.reduce((n, r) => n + r.end - r.start, 0)).toBeLessThan(count * .75);
  expect(mesh.count).toBe(count);
  expect(mesh.geometry.getAttribute("instanceMatrix")).toBeUndefined();
});

test("facade batches respect the offset and stride in the original interleaved vertex buffer", () => {
  const mesh = terrain(), scene = new Scene(), camera = new PerspectiveCamera(40, 1, .1, 40);
  mesh.name = "Source-bound ministry reveals, unlit glazing and seven public colonnade arches";
  const geometry = mesh.geometry, original = geometry.getAttribute("position");
  const values = new Float32Array(original.count * 6);
  for (let i = 0; i < original.count; i++) {
    values.set([9999, 9999, 9999, original.getX(i), original.getY(i), original.getZ(i)], i * 6);
  }
  const shared = new InterleavedBuffer(values, 6);
  const positions = new InterleavedBufferAttribute(shared, 3, 3);
  geometry.setAttribute("position", positions);
  const ranges: number[][] = [];
  const renderer = {renderBufferDirect() {
    const binding = geometry.getAttribute("instanceMatrix") as unknown as InterleavedBufferAttribute;
    ranges.push([binding.offset / 16, mesh.count]);
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  renderer.renderBufferDirect(camera, scene, geometry, mesh.material as MeshBasicMaterial, mesh, geometry.groups[0]);
  expect(ranges.some(([start, count]) => start <= 2048 && start + count > 2048)).toBe(true);
  expect(ranges.reduce((total, [, count]) => total + count, 0)).toBeLessThan(256);
  expect(geometry.getAttribute("position")).toBe(positions);
  expect(positions.data.array).toBe(values);
});

test("failed drawing restores canonical geometry and count for navigation and the next render", () => {
  const mesh = terrain();
  const renderer = {renderBufferDirect(){throw Error("GPU unavailable");}} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  expect(()=>renderer.renderBufferDirect(new PerspectiveCamera(50,1,.1,100),new Scene(),mesh.geometry,
    mesh.material as MeshBasicMaterial,mesh,mesh.geometry.groups[0])).toThrow("GPU unavailable");
  expect(mesh.count).toBe(4096);expect(mesh.geometry.attributes.instanceMatrix).toBeUndefined();
});

for(const fallback of [false,true]) test("opening storage restores all 32-bit words, including NaN payloads / fallback="+fallback,async()=>{
  const ctor = globalThis.CompressionStream;
  if(fallback) globalThis.CompressionStream=undefined as unknown as typeof CompressionStream;
  try {
    const world=new Group(), addons=new Group(), mesh=terrain();
    const matrix=mesh.instanceMatrix, source=new Uint32Array(matrix.array.buffer);
    source[0]=0x80000000;source[1]=0x7fc01001;
    const expected=source.slice();
    const other=new Float32Array(36000); other.fill(1.125);
    const shared=new BufferAttribute(other,3);
    const geometry=new BufferGeometry().setAttribute("position",shared);
    geometry.userData.losslessStaticBacking=true;
    world.add(mesh,new Mesh(geometry)); addons.add(new Mesh(geometry));
    await parkOpeningWorldBuffers(world,addons,undefined,()=>false,async()=>{});
    expect(hasParkedStaticStorageBackingV323(matrix)).toBe(true);
    expect(Buffer.from(matrix.array.buffer)).toEqual(Buffer.from(expected.buffer));
    expect(shared.array).toBe(other); expect(other.byteLength).toBe(144000);
    matrix.needsUpdate=true;
    expect(hasParkedStaticStorageBackingV323(matrix)).toBe(false);
  } finally {globalThis.CompressionStream=ctor;}
});

test("cancelling both codec lanes leaves a source owned by the builder",async()=>{
  const world=new Group(), a=terrain(), b=terrain(); world.add(a,b);
  let cancelled=false;
  const done=parkOpeningWorldBuffers(world,new Group(),undefined,()=>cancelled,async()=>{});
  cancelled=true;
  await expect(done).rejects.toThrow("cancelled");
  expect(hasParkedStaticStorageBackingV323(a.instanceMatrix)).toBe(false);
  expect(hasParkedStaticStorageBackingV323(b.instanceMatrix)).toBe(false);
  expect(a.instanceMatrix.array.length).toBe(4096*16);
});

test("an instance matrix shared with a geometry subview never detaches the borrowed bytes",async()=>{
  const world=new Group(), mesh=terrain(), addons=new Group();
  const original=mesh.instanceMatrix.array as Float32Array;
  const view=new BufferAttribute(original.subarray(0,4095),3);
  const g=new BufferGeometry().setAttribute("position",view);
  world.add(mesh);addons.add(new Mesh(g));
  await parkOpeningWorldBuffers(world,addons,undefined,()=>false,async()=>{});
  expect(hasParkedStaticStorageBackingV323(mesh.instanceMatrix)).toBe(true);
  expect(original.byteLength).toBe(4096*64);
  mesh.instanceMatrix.onUploadCallback();
  expect(view.array.byteLength).toBe(4095*4);
});

test("optional shader submission restores the target, original material and actual parent on driver failure",()=>{
  const root=new Group(), scene=new Scene(), camera=new PerspectiveCamera();
  const mesh=new Mesh(new BoxGeometry(),new MeshBasicMaterial());
  root.add(mesh);
  const original=new WebGLRenderTarget(1,1), output=new WebGLRenderTarget(1,1);
  let active=original, called=false;
  const renderer={
    extensions:{has:()=>true}, getContext:()=>({isContextLost:()=>false}),
    getRenderTarget:()=>active, getActiveCubeFace:()=>0, getActiveMipmapLevel:()=>0,
    setRenderTarget:(target:WebGLRenderTarget)=>{active=target;},
    compile:(objects:Group,eye:PerspectiveCamera,environment:Scene)=>{
      called=true;expect(active).toBe(output);expect(objects.children).toContain(mesh);
      expect(mesh.parent).toBe(root);expect(eye).toBe(camera);expect(environment).toBe(scene);
      throw Error("Driver not ready");
    }
  } as unknown as WebGLRenderer;
  queueOpeningShaderProgramsV383(renderer,camera,scene,root,output);
  expect(called).toBe(true);expect(active).toBe(original);expect(mesh.parent).toBe(root);
});

test("all three existing fullscreen programs are queued for their own targets without drawing or changing the quad",()=>{
  const original=new WebGLRenderTarget(1,1), edges=original.clone(), weights=original.clone();
  const quad=new Mesh(new BoxGeometry(),new MeshBasicMaterial());
  const materials=[new MeshBasicMaterial(),new MeshBasicMaterial(),new MeshBasicMaterial()];
  const observed: unknown[][]=[];let active:WebGLRenderTarget|null=original;
  const renderer={
    extensions:{has:()=>true},getContext:()=>({isContextLost:()=>false}),
    getRenderTarget:()=>active,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,
    setRenderTarget:(target:WebGLRenderTarget|null)=>{active=target;},
    compile:(scene:Scene)=>{observed.push([active,(scene.children[0] as Mesh).material]);},
  } as unknown as WebGLRenderer;
  queueOpeningSmaaProgramsV383(renderer,new PerspectiveCamera(),{_fsQuad:{_mesh:quad},_edgesRT:edges,
    _weightsRT:weights,_materialEdges:materials[0],_materialWeights:materials[1],_materialBlend:materials[2]});
  expect(observed).toEqual([[edges,materials[0]],[weights,materials[1]],[null,materials[2]]]);
  expect(quad.parent).toBe(null);expect(active).toBe(original);expect(materials.includes(quad.material)).toBe(false);
});

test("first-frame shader links use only visible supported leaves and never compute unprepared bounds", () => {
  const scene = new Scene(), camera = new PerspectiveCamera(60, 1, 0.1, 100);
  const geometry = new BoxGeometry(), material = new MeshBasicMaterial();
  geometry.computeBoundingSphere();
  const outside = new Mesh(geometry, material);
  outside.position.set(1000, 0, -5);
  const unprepared = new Mesh(new BoxGeometry(), material);
  unprepared.position.z = -5;
  unprepared.geometry.computeBoundingSphere = () => { throw Error("unexpected array access"); };
  const hiddenLayer = new Mesh(geometry, material);
  hiddenLayer.position.z = -5;
  hiddenLayer.layers.set(2);
  const group = new Group();
  group.position.z = -5;
  const visible = new Mesh(geometry, material);
  group.add(visible);
  scene.add(outside, unprepared, hiddenLayer, group);
  const linked: unknown[] = [];
  const renderer = {
    extensions: {has: () => true}, getContext: () => ({isContextLost: () => false}),
    getRenderTarget: () => null, getActiveCubeFace: () => 0, getActiveMipmapLevel: () => 0,
    setRenderTarget() {}, compile(samples: Group) { linked.push(...samples.children); },
  } as unknown as WebGLRenderer;
  queueOpeningShaderProgramsV383(renderer, camera, scene, scene, new WebGLRenderTarget(1, 1), true);
  expect(linked).toEqual([visible]);
  expect(visible.parent).toBe(group);
});

test("the unpublished opening roots submit both visible shader variants before storage work without a draw", () => {
  const scene = new Scene(), camera = new PerspectiveCamera(60, 1, .1, 100);
  const city = new Group(), details = new Group(), geometry = new BoxGeometry();
  geometry.computeBoundingSphere();
  const wall = new Mesh(geometry, new MeshBasicMaterial());
  const windows = new Mesh(geometry, new MeshBasicMaterial({ vertexColors: true }));
  wall.position.z = windows.position.z = -5;
  city.add(wall); details.add(windows);
  const calls: string[] = [];
  const renderer = {
    extensions: { has: () => true },
    getContext: () => ({ isContextLost: () => false, flush() { calls.push("flush"); } }),
    getRenderTarget: () => null, getActiveCubeFace: () => 0, getActiveMipmapLevel: () => 0,
    setRenderTarget() {}, compile(samples: Group) {
      expect(samples.children).toEqual([wall, windows]); calls.push("compile");
    },
  } as unknown as WebGLRenderer;
  queueOpeningShaderProgramsV383(renderer, camera, scene, city, new WebGLRenderTarget(1, 1), true, details);
  expect(calls).toEqual(["compile", "flush"]);
  expect(wall.parent).toBe(city); expect(windows.parent).toBe(details);
  expect(scene.children).toHaveLength(0);
});

test("mapped signal and tree ranges retain every visible original instance, animated colour and buffer binding", () => {
  const count = 1600, mesh = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), count);
  mesh.name = "traffic signal lamps";
  const owner = new Group();
  owner.name = "OSM traffic signals";
  owner.add(mesh);
  const m = new Matrix4(), color = new Color();
  for (let i = 0; i < count; i++) {
    const x = (i < 32 || (i >= 1056 && i < 1072)) ? 0 : 150;
    mesh.setMatrixAt(i, m.makeTranslation(x, 0, -12));
    mesh.setColorAt(i, color.setHex(i));
  }
  mesh.instanceMatrix.needsUpdate = true;
  const matrix = mesh.instanceMatrix, colours = mesh.instanceColor!;
  const camera = new PerspectiveCamera(45, 1, .1, 200);
  const submissions: [number,number][] = [];
  const renderer = { renderBufferDirect() {
    const m = mesh.geometry.getAttribute("instanceMatrix") as unknown as InterleavedBufferAttribute | undefined;
    const c = mesh.geometry.getAttribute("instanceColor") as unknown as InterleavedBufferAttribute | undefined;
    const start = m ? m.offset / 16 : 0;
    if (m) {
      expect(m.data).toBe(matrix);
      expect(c?.data).toBe(colours);
      expect(c?.offset).toBe(start * 3);
    }
    submissions.push([start, start + mesh.count]);
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  const draw = (material = mesh.material as MeshBasicMaterial) => {
    submissions.length = 0;
    renderer.renderBufferDirect(camera, new Scene(), mesh.geometry, material, mesh, null!);
    expect(mesh.count).toBe(count);
    expect(mesh.instanceMatrix).toBe(matrix);
    expect(mesh.instanceColor).toBe(colours);
    expect(mesh.geometry.getAttribute("instanceMatrix")).toBeUndefined();
    expect(mesh.geometry.getAttribute("instanceColor")).toBeUndefined();
  };
  draw();
  expect(submissions).toEqual([[0,32],[1056,1072]]);
  mesh.setColorAt(1061, color.setHex(0xef2719));
  colours.needsUpdate = true;
  draw();
  expect(submissions).toEqual([[0,32],[1056,1072]]);
  mesh.getColorAt(1061,color);
  expect(color.getHex()).toBe(0xef2719);
  camera.position.x = 480; camera.updateMatrixWorld();
  draw();
  expect(submissions).toEqual([]);
  // A displaced or draw-ID-sensitive unregistered shader retains every instance.
  const wind = new MeshBasicMaterial();
  wind.onBeforeCompile = shader => { shader.vertexShader = "/* wind */" + shader.vertexShader; };
  draw(wind);
  expect(submissions).toEqual([[0,count]]);
  mesh.setMatrixAt(300, m.makeTranslation(480,0,-12));
  matrix.needsUpdate = true; draw();
  expect(submissions).toEqual([[288,304]]);
});

test("the Siegessäule panorama keeps every visible original courthouse window in source order", () => {
  const scene = new Scene(), palace = createJusticePalaceV183();
  scene.add(palace);
  scene.updateMatrixWorld(true);
  const camera = new PerspectiveCamera(31, 1100 / 760, .25, 60000);
  camera.position.set(-1508.9724952335098, 74.47700159401424, 474.1885007970071);
  camera.lookAt(-1459, 65.1, 456);
  camera.updateMatrixWorld(true);
  const mesh = palace.getObjectByName("Thin facade windows, pale frames and open tower members") as InstancedMesh;
  const geometry = mesh.geometry, material = mesh.material;
  if (Array.isArray(material)) throw Error("Unexpected material array for courthouse windows");
  const submitted = new Uint8Array(mesh.count);
  let draws = 0, lastEnd = 0;
  const renderer = {renderBufferDirect() {
    const view = geometry.getAttribute("instanceMatrix") as InterleavedBufferAttribute;
    const start = view.offset / 16;
    expect(start).toBeGreaterThanOrEqual(lastEnd);
    lastEnd = start + mesh.count;
    submitted.fill(1, start, lastEnd);
    draws++;
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  renderer.renderBufferDirect(camera, scene, geometry, material, mesh, null);
  expect(draws).toBeLessThanOrEqual(3);
  const retained = submitted.reduce((sum, selected) => sum + selected, 0);
  expect(retained).toBeLessThan(mesh.count * .61);
  const clip = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const frustum = new Frustum().setFromProjectionMatrix(clip), transform = new Matrix4(), box = new Box3();
  geometry.computeBoundingBox();
  let visible = 0, missing = 0;
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, transform);
    transform.premultiply(mesh.matrixWorld);
    box.copy(geometry.boundingBox!).applyMatrix4(transform).expandByScalar(.05);
    if (!frustum.intersectsBox(box)) continue;
    visible++;
    if (!submitted[i]) missing++;
  }
  expect(visible).toBeGreaterThan(15000);
  expect(missing).toBe(0);
});
