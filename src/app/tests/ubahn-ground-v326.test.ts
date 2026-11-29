import {createUbahnNavigationSupportV326} from '../src/UbahnNavigationSupportV326';
import {test,expect} from 'bun:test';
import {BoxGeometry,Group,InstancedMesh,InterleavedBufferAttribute,Matrix4,Mesh,PlaneGeometry,MeshBasicMaterial,PerspectiveCamera,Scene,ShaderLib,type WebGLRenderer} from 'three';
import {installGroundDrawCullingV383} from '../src/groundDrawRangesV383';
import {groundRangeShaderSafeV383} from '../src/groundRangeShaderProvenanceV383';
import raw from '../src/data/ubahnAccessV326.json';
import {createUbahnGroundRuntimeV326Steps, ubahnGroundMaskBytesV326} from '../src/UbahnGroundRuntimeV326';
import {patchUbahnGroundShaderV326,mergeUbahnNativeCellsV326} from '../src/UbahnGroundAtlasV326';
function drain<T>(g:Generator<void,T>):T{for(;;){const n=g.next();if(n.done)return n.value;}}
const entry=raw.entries.find(e=>e.stair)!;
function fixture(){const root=new Group(),geometry=new PlaneGeometry(160,160).rotateX(-Math.PI/2),m=new Mesh(geometry,new MeshBasicMaterial());m.position.set(entry.point[0],3,entry.point[1]);root.add(m);root.updateMatrixWorld(true);return{root,m,geometry};}
test('actual original ground stays exact; mouths, shadows, navigation and restoration agree',()=>{for(const native of[false,true]){const f=fixture(),p=f.geometry.getAttribute('position'),words=[...p.array],idx=f.geometry.index!,indices=[...idx.array],hook=f.m.material.onBeforeCompile;const q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],native,()=>3,true));expect(q).not.toBeNull();if(!q)continue;expect(q.complete()).toBe(true);expect(q.openingIds).toEqual([entry.id]);expect([...p.array]).toEqual(words);expect([...idx.array]).toEqual(indices);expect(f.m.customDepthMaterial).toBeDefined();const shader={...ShaderLib.basic,uniforms:{...ShaderLib.basic.uniforms},vertexShader:ShaderLib.basic.vertexShader,fragmentShader:ShaderLib.basic.fragmentShader};f.m.material.onBeforeCompile(shader as never,{} as never);expect(shader.fragmentShader).toContain('if(ubahnCutV326');expect(shader.fragmentShader).not.toContain('vUbahnEligibleV326');expect(f.geometry.getAttribute('ubahnGroundEligibleV326')).toBeUndefined();const s=entry.stair!,a=s.points[0],b=s.points[1],x=a[0]*.9+b[0]*.1,z=a[1]*.9+b[1]*.1;expect(q.groundAt(x,z,3)).not.toBeNull();f.m.position.y+=1;f.root.updateMatrixWorld(true);expect(q.complete()).toBe(false);expect((shader.uniforms as any).uUbahnApertureEnabledV326.value).toBe(0);q.dispose();expect(f.m.material.onBeforeCompile).toBe(hook);expect(f.m.customDepthMaterial).toBeUndefined();expect(f.geometry.getAttribute('ubahnGroundEligibleV326')).toBeUndefined();expect([...p.array]).toEqual(words);expect([...idx.array]).toEqual(indices);expect(f.root.children).toEqual([f.m]);}});
test('false material sharing and interrupted preparation close without edits',()=>{const f=fixture(),extra=new Mesh(new PlaneGeometry(2,2),f.m.material);f.root.add(extra);expect(drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))).toBeNull();expect(f.geometry.getAttribute('ubahnGroundEligibleV326')).toBeUndefined();expect(f.root.children.length).toBe(2);const g=createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true);g.next();g.return(null);expect(f.root.children.length).toBe(2);expect(f.geometry.getAttribute('ubahnGroundEligibleV326')).toBeUndefined();});
test('unsupported physical coverage keeps the name sign without a fictitious floor',()=>{const f=fixture(),axis=entry.axis,nx=-axis[1],nz=axis[0],side=(entry.stair?.width??2.3)/2+.26;f.m.position.x+=nx*side;f.m.position.z+=nz*side;f.m.scale.set(.002,1,.002);f.root.updateMatrixWorld(true);const q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true));expect(q).not.toBeNull();expect(q!.openingIds.length).toBe(0);expect(q!.groundAt(...entry.point)).toBeNull();q!.dispose();});
test('exact Native union and real colour/depth shader masks stay independently bounded',()=>{expect(mergeUbahnNativeCellsV326([[0,0],[.25,0],[0,.25],[.25,.25]])).toEqual([[0,0,.5,.5]]);for(const kind of['basic','standard','depth','distance']as const){const s=ShaderLib[kind],q=patchUbahnGroundShaderV326(s.vertexShader,s.fragmentShader);expect(q.fragment).toContain('k<16');expect(q.fragment).toContain('n<128');expect(q.vertex).toContain('vUbahnApertureWorldV326');}expect(()=>patchUbahnGroundShaderV326('unrelated','unrelated')).toThrow();});

test('the visible raised overlay wins over a lower retained supporting slab',()=>{const f=fixture(),upper=new Mesh(new PlaneGeometry(100,100).rotateX(-Math.PI/2),new MeshBasicMaterial());upper.position.copy(f.m.position);upper.position.y=3.2;f.root.add(upper);f.root.updateMatrixWorld(true);const q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m,upper],[entry.id],false,()=>3,true));expect(q).not.toBeNull();expect(q!.openings[0].surfaceY).toBeCloseTo(3.2,5);q!.dispose();});

test('retained material program uniforms rebind across real disposal/recreation without an accumulating shader key',()=>{const f=fixture(),a=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))!,shader={...ShaderLib.basic,uniforms:{...ShaderLib.basic.uniforms}};f.m.material.onBeforeCompile(shader as never,{}as never);const data=(shader.uniforms as any).uUbahnApertureDataV326,enabled=(shader.uniforms as any).uUbahnApertureEnabledV326,old=data.value,key=f.m.material.customProgramCacheKey();a.dispose();expect(enabled.value).toBe(0);expect(data.value).toBeNull();const b=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))!;expect(b.complete()).toBe(true);expect(f.m.material.customProgramCacheKey()).toBe(key);expect(data.value).not.toBe(old);expect(data.value).not.toBeNull();expect(enabled.value).toBe(1);b.dispose();expect(enabled.value).toBe(0);});

test('whole mouths reject a changed nav source or an edge-only water/building/ground-hole intrusion',()=>{const f=fixture(),q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))!,o=q.openings[0],xs=o.ring.map(p=>p[0]),zs=o.ring.map(p=>p[1]),x=xs.reduce((a,b)=>a+b,0)/xs.length,z=zs.reduce((a,b)=>a+b,0)/zs.length,ground={ring:[[Math.min(...xs)-1,Math.min(...zs)-1],[Math.max(...xs)+1,Math.min(...zs)-1],[Math.max(...xs)+1,Math.max(...zs)+1],[Math.min(...xs)-1,Math.max(...zs)+1]],holes:[]as number[][][]};const nav={ground:[ground],water:[]as any[],buildings:[]as any[],groundY:3},proof=createUbahnNavigationSupportV326(nav,[0,0,0]);expect(proof(o)).toBe(true);nav.groundY=4;expect(proof(o)).toBe(false);nav.groundY=3;for(const kind of['water','building','hole']){const cut={ring:[[x-.01,z-.01],[x+.01,z-.01],[x+.01,z+.01],[x-.01,z+.01]],holes:[]};if(kind==='water')nav.water=[cut];if(kind==='building')nav.buildings=[{...cut,height:1,minHeight:0,sourceId:'real-owner'}];if(kind==='hole')ground.holes=[cut.ring];expect(createUbahnNavigationSupportV326(nav,[0,0,0])(o)).toBe(false);nav.water=[];nav.buildings=[];ground.holes=[];}q.dispose();});

test('every eligibility IEEE754 word and shadow callback stays in the private admission proof',()=>{const f=fixture(),q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,false))!,a=f.geometry.getAttribute('ubahnGroundEligibleV326'),word=a.getX(0);a.setX(0,.9991);expect(q.complete()).toBe(false);a.setX(0,word);expect(q.complete()).toBe(true);a.normalized=true;expect(q.complete()).toBe(false);a.normalized=false;expect(q.complete()).toBe(true);const shadow=f.m.onBeforeShadow;f.m.onBeforeShadow=()=>{};expect(q.complete()).toBe(false);f.m.onBeforeShadow=shadow;expect(q.complete()).toBe(true);f.m.position.y+=1;f.root.updateMatrixWorld(true);f.m.onBeforeShadow(undefined as never,undefined as never,undefined as never,undefined as never,undefined as never,undefined as never);expect(q.root.visible).toBe(false);q.dispose();});

test('numeric GPU aperture source is immutable and any foreign sampler/uniform change closes admission',()=>{const f=fixture(),q=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))!,shader={...ShaderLib.basic,uniforms:{...ShaderLib.basic.uniforms}};f.m.material.onBeforeCompile(shader as never,{}as never);const u=shader.uniforms as any,t=u.uUbahnApertureDataV326.value,first=t.image.data[0],borrow=t.image.data;borrow[0]+=64;expect(t.image.data[0]).toBe(first);expect(q.complete()).toBe(true);expect(()=>{u.uUbahnApertureGridV326.value.x+=64;}).toThrow();const old=t.wrapS;t.wrapS=1000;expect(q.complete()).toBe(false);expect(u.uUbahnApertureEnabledV326.value).toBe(0);t.wrapS=old;expect(q.complete()).toBe(true);u.uUbahnApertureEnabledV326.value=0;expect(q.complete()).toBe(false);expect(u.uUbahnApertureEnabledV326.value).toBe(0);q.dispose();expect(q.complete()).toBe(false);});

test('pure terrain and mixed packet shaders have independent stable program cache keys',()=>{const f=fixture(),pure=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,true))!,key=f.m.material.customProgramCacheKey();pure.dispose();const mixed=drain(createUbahnGroundRuntimeV326Steps(f.root,[f.m],[entry.id],false,()=>3,false))!;expect(f.m.material.customProgramCacheKey()).not.toBe(key);const shader={...ShaderLib.basic,uniforms:{...ShaderLib.basic.uniforms}};f.m.material.onBeforeCompile(shader as never,{}as never);expect(shader.vertexShader).toContain('attribute float ubahnGroundEligibleV326');expect(shader.fragmentShader).toContain('vUbahnEligibleV326>.999&&ubahnCutV326');mixed.dispose();});


test('real aperture masks keep their original slab and shadow bindings when a draw starts mid-buffer', () => {
  const scene = new Scene(), owner = new Group(), geometry = new BoxGeometry(100, 1, 100);
  const material = new MeshBasicMaterial(), mesh = new InstancedMesh(geometry, material, 2048);
  mesh.name = 'Drawn ground slabs';
  const center = mesh.count / 2, transform = new Matrix4();
  mesh.position.set(entry.point[0], 2.5, entry.point[1]);
  for (let i = 0; i < mesh.count; i++)
    mesh.setMatrixAt(i, transform.makeTranslation((i - center) * 160, 0, 0));
  owner.add(mesh);
  scene.add(owner);
  const aperture = drain(createUbahnGroundRuntimeV326Steps(owner, [mesh], [entry.id], false, () => 3, true))!;
  expect(aperture.openingIds).toEqual([entry.id]);
  const camera = new PerspectiveCamera(60, 1, 1, 180);
  camera.position.copy(mesh.position);
  camera.position.y += 30;
  camera.position.z += 40;
  camera.lookAt(mesh.position);
  camera.updateMatrixWorld();
  const ranges: Array<[number, number]> = [];
  const renderer = {renderBufferDirect() {
    const binding = geometry.getAttribute('instanceMatrix') as InterleavedBufferAttribute;
    expect(binding.data as unknown).toBe(mesh.instanceMatrix);
    ranges.push([binding.offset / 16, mesh.count]);
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  for (const pass of [material, mesh.customDepthMaterial!, mesh.customDistanceMaterial!]) {
    ranges.length = 0;
    expect(groundRangeShaderSafeV383(pass)).toBe(true);
    renderer.renderBufferDirect(camera, scene, geometry, pass, mesh, geometry.groups[0]);
    expect(ranges.some(([start, count]) => start > 0 && start <= center && center < start + count)).toBe(true);
    expect(mesh.count).toBe(2048);
    expect(aperture.complete()).toBe(true);
  }
  aperture.dispose();

  const foreign = material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ntransformed.x += float(gl_InstanceID);');
  };
  const mixed = drain(createUbahnGroundRuntimeV326Steps(owner, [mesh], [entry.id], false, () => 3, false))!;
  expect(mixed.complete()).toBe(true);
  expect(groundRangeShaderSafeV383(material)).toBe(false);
  mixed.dispose();
  expect(material.onBeforeCompile).toBe(foreign);
  expect(groundRangeShaderSafeV383(material)).toBe(false);
});

test('published access reports its private mask allocation until disposal', () => {
  for (const native of [false, true]) {
    const { root, m } = fixture();
    const access = drain(createUbahnGroundRuntimeV326Steps(root, [m], [entry.id], native, () => 3, true));
    expect(access).not.toBeNull();
    if (!access) continue;
    expect(access.residentMaskBytes).toBeGreaterThan(0);
    expect(access.residentMaskBytes).toBe(ubahnGroundMaskBytesV326(access));
    expect(ubahnGroundMaskBytesV326({ residentMaskBytes: access.residentMaskBytes })).toBe(0);
    access.dispose();
    expect(access.residentMaskBytes).toBe(0);
    expect(ubahnGroundMaskBytesV326(access)).toBe(0);
  }
});
