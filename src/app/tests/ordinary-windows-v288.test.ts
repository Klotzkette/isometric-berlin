import { expect,test } from "bun:test";
import { createHash } from "node:crypto";
import { Box3, Frustum, Group, InstancedMesh, Material, Matrix4, MeshBasicMaterial, PerspectiveCamera, Scene, ShaderLib, type InterleavedBufferAttribute, type WebGLRenderer } from "three";
import { serializeObject3DForTransfer, deserializeTransferredObject3D } from "../src/transferableObject3D";
import { installGroundDrawCullingV383 } from "../src/groundDrawRangesV383";
import { groundRangeShaderSafeV383 } from "../src/groundRangeShaderProvenanceV383";
import { compactStaticGeometry } from "../src/compactStaticGeometry";
import { interleaveStaticGeometry } from "../src/interleaveStaticGeometry";
import { bindOrdinaryWindowFinish, ordinaryWindowExposureV288, createOrdinaryWindowsV288, ORDINARY_WINDOWS_V288_LIMIT } from "../src/ordinaryWindowsV288";
import prisms from "../public/mesh/regierungsviertel/lod2-prisms.json";
import { buildingAttributes,mappedStoreyProfile } from "../src/buildingAttributes";
import { urbanFacadeScope } from "../src/urbanFacadePresentation";
import { setIsoNightPresentation, createIsometricCityCore,WINDOWS_SUPPRESSED_IDS,HERO_WINDOW_FORMATS } from "../src/IsometricCityWorld";
test("covered party faces and courtyard holes are distinguished by height",()=>{
  const exposed=ordinaryWindowExposureV288([{id:'a',ring:[[0,0],[100,0],[100,100],[0,100]],y0_dm:30,h_dm:120},{id:'b',ring:[[100,0],[200,0],[200,100],[100,100]],holes:[[[130,30],[170,30],[170,70],[130,70]]],y0_dm:30,h_dm:90}]);
  expect(exposed('a',10.45,8,5)).toBe(false);expect(exposed('a',10.45,13,5)).toBe(true);expect(exposed('a',15,8,5)).toBe(true);expect(exposed('a',5,8,-.45)).toBe(true);
});
test("one shared full-detail window batch has a strict construction allowance",()=>{
  const mesh=createOrdinaryWindowsV288([{x:10,y:8,z:20,dx:1,dz:0,nx:0,nz:-1,width:1.2,height:1.8}]);
  expect(mesh.count).toBe(1);expect(mesh.userData.estimatedOpenings).toBe(true);expect(mesh.userData.fullStaticDetailOnTouch).toBe(true);
  expect(mesh.geometry.getAttribute("position").count).toBe(24);
  expect(mesh.geometry.index).toBeNull();
  for (const [name,hash] of Object.entries({
    position:"0bd1e3bf1c1cbbdbebe9ef729623da39e78b55f2526b27f89654f3d2178499cf",
    color:"228bedbe7a274de68b9a5b97fe37434d3b71a76fdc4590502aa68a10cfd19dcb",
    normal:"1c2946ffada9552be08779050d9d6d8fb867f0f6e865091c9d81a956981f684c",
  })) {
    expect(createHash("sha256").update(new Uint8Array(mesh.geometry.getAttribute(name).array.buffer)).digest("hex")).toBe(hash);
  }
  expect(()=>createOrdinaryWindowsV288(Array(ORDINARY_WINDOWS_V288_LIMIT+1).fill({}))).toThrow();mesh.geometry.dispose();
});
test("worker-restored original panes receive the glazing finish in every drawn material",()=>{
  const mesh=createOrdinaryWindowsV288([{x:10,y:8,z:20,dx:1,dz:0,nx:0,nz:-1,width:1.2,height:1.8}]);
  const root=new Group().add(mesh);
  root.traverse(compactStaticGeometry);
  const packet=serializeObject3DForTransfer(root);
  const copy=deserializeTransferredObject3D(structuredClone(packet.object,{transfer:packet.transfers})) as Group;
  copy.traverse(compactStaticGeometry);
  interleaveStaticGeometry(copy);
  const restored=copy.children[0] as InstancedMesh;
  expect(restored.geometry.getAttribute("color").normalized).toBe(false);
  expect(restored.geometry.getAttribute("position").count).toBe(24);
  expect(restored.geometry.index).toBeNull();
  for(const mode of ["day","night","schwellenraum","snowstorm","flood","day"] as const){
    setIsoNightPresentation(copy,mode==="night",true,mode);
    const material=restored.material as Material;
    const base=mode==="night"?ShaderLib.standard:ShaderLib.basic;
    const shader={...base} as Parameters<Material["onBeforeCompile"]>[0];
    material.onBeforeCompile(shader,{} as WebGLRenderer);
    expect(material.customProgramCacheKey()).toContain("|ordinary-window-glass-v395");
    expect(shader.vertexShader.match(/position\.z == 0\.024/g)).toHaveLength(1);
    expect(shader.vertexShader).toContain("vColor.rgb += sign(position.y)");
    expect(shader.vertexShader.match(/position.z == 0.036/g)).toHaveLength(1);
    expect(shader.fragmentShader.match(/float paneClarity/g)).toHaveLength(1);
    expect(groundRangeShaderSafeV383(material)).toBeTrue();
    if(mode==="schwellenraum") expect(shader.fragmentShader).toContain("schwellenraumLuma");
  }
  // A copied name and metadata do not grant a changed primitive the finish.
  restored.geometry=restored.geometry.clone();
  restored.geometry.getAttribute("color").setX(12,0);
  const unrecognized=new MeshBasicMaterial({vertexColors:true});
  const initial=unrecognized.onBeforeCompile;
  bindOrdinaryWindowFinish(restored,unrecognized);
  expect(unrecognized.onBeforeCompile).toBe(initial);
});
test("actual complete source windows are independent of progressive batch partition",()=>{
  const parts=prisms.buildings.filter(b=>urbanFacadeScope(b)&&!WINDOWS_SUPPRESSED_IDS.has(b.id)&&!HERO_WINDOW_FORMATS[b.id]&&mappedStoreyProfile(buildingAttributes(b.id),b.h_dm/10));
  const windows=(buildings:typeof parts)=>{
    const root=createIsometricCityCore(prisms,null,null,null,{buildings,includeContext:false,smoothSurfaces:null});
    const mesh=root.getObjectByName("Estimated ordinary windows on retained storey and bay axes v288");
    if (!(mesh instanceof InstancedMesh)) throw Error("Missing ordinary window batch");
    return mesh;
  };
  // The Ebertstraße office fronts DHOPRr9T and IXQGNVGI gained dedicated windows
  // in v385. Pin the complete placement matrices of the published v1.0.274 batch.
  const whole=windows(parts),split=windows(parts.slice(0,700)).count+windows(parts.slice(700)).count;
  expect(parts).toHaveLength(1561);expect(whole.count).toBe(56060);expect(split).toBe(whole.count);
  expect(whole.count).toBeLessThan(ORDINARY_WINDOWS_V288_LIMIT);
  // Walk the original source transforms at three actual facade locations. The
  // conservative renderer must keep every intersecting window in source order.
  const scene = new Scene(), calls: [number, number][] = [];
  const renderer = { renderBufferDirect() {
    const view = whole.geometry.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined;
    const start = (view?.offset ?? 0) / 16;
    calls.push([start, start + whole.count]);
  } } as unknown as WebGLRenderer;
  scene.add(whole);
  installGroundDrawCullingV383(renderer);
  const camera = new PerspectiveCamera(38, 1.5, .25, 1500);
  const local = new Box3().setFromBufferAttribute(whole.geometry.getAttribute("position"));
  const matrix = new Matrix4(), bounds = new Box3(), frustum = new Frustum();
  let leastSubmitted = whole.count;
  for (const fraction of [.1, .5, .9]) {
    whole.getMatrixAt(Math.floor(whole.count * fraction), matrix);
    const [x,y,z] = matrix.elements.slice(12);
    camera.position.set(x+38, y+20, z+38);
    camera.lookAt(x,y,z);
    camera.updateMatrixWorld(true);
    calls.length = 0;
    renderer.renderBufferDirect(camera, scene, whole.geometry, whole.material, whole, null);
    expect(calls.length).toBeLessThanOrEqual(2);
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    let missing = 0, visible = 0;
    for (let i=0; i<whole.count; i++) {
      whole.getMatrixAt(i, matrix);
      if (frustum.intersectsBox(bounds.copy(local).applyMatrix4(matrix))) {
        visible++;
        if (!calls.some(([first,end]) => first <= i && i < end)) missing++;
      }
    }
    expect(visible).toBeGreaterThan(0);
    expect(missing).toBe(0);
    leastSubmitted = Math.min(leastSubmitted, calls.reduce((sum,[first,end])=>sum+end-first,0));
  }
  expect(leastSubmitted).toBeLessThan(whole.count);
  expect(createHash("sha256").update(new Uint8Array(whole.instanceMatrix.array.buffer,
    whole.instanceMatrix.array.byteOffset,whole.instanceMatrix.array.byteLength)).digest("hex"))
    .toBe("5d40edf3673125a741edf7022976e11541b08d625850fe5690c9d8cab24cfb4f");
});
