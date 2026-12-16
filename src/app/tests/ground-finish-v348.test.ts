import {expect,test} from 'bun:test';
import {BoxGeometry,Mesh,MeshBasicMaterial,MeshStandardMaterial,ShaderLib} from 'three';
import {bindGroundFinishV348,certifyPacketGroundFinishV348Steps,inheritGroundFinishV348,markGroundFinishV348,patchGroundFinishShaderV348} from '../src/GroundFinishV348';
import type { SurroundingCityChunk } from '../src/SurroundingCityGeometry';
import {retireSceneMaterialPrograms} from '../src/sceneMaterialPrograms';
const compile=(material:any)=>{const shader={vertexShader:ShaderLib.basic.vertexShader,fragmentShader:ShaderLib.basic.fragmentShader,uniforms:{} as any};material.onBeforeCompile(shader,{});return shader;};
test('semantic finish preserves source geometry, colours and earlier aperture hooks',()=>{
 const material=new MeshBasicMaterial({color:0xf0d6bb});material.onBeforeCompile=s=>{s.fragmentShader='// retained aperture\n'+s.fragmentShader;};
 const mesh=new Mesh(new BoxGeometry(),material),position=mesh.geometry.attributes.position.array.slice(),json=material.toJSON();
 markGroundFinishV348(mesh,'paving');expect(bindGroundFinishV348(mesh)).toBe(1);expect(bindGroundFinishV348(mesh)).toBe(0);
 const s=compile(material);expect(s.fragmentShader).toContain('// retained aperture');expect(s.fragmentShader).toContain('#include <color_fragment>');expect(s.fragmentShader).toContain('diffuseColor.rgb=groundFinishV348(diffuseColor.rgb)');expect(mesh.geometry.attributes.position.array).toEqual(position);expect(material.toJSON()).toEqual(json);expect(s.uniforms.uGroundKindV348.value).toBe(2);
 mesh.geometry.dispose();material.dispose();
});
test('native and unmarked landmarks retain exact callbacks; transport metadata survives serialization',()=>{
 const mesh=new Mesh(new BoxGeometry(),new MeshStandardMaterial());const before=mesh.material.onBeforeCompile;
 expect(bindGroundFinishV348(mesh)).toBe(0);markGroundFinishV348(mesh,'grass');expect(bindGroundFinishV348(mesh,true)).toBe(0);expect(mesh.material.onBeforeCompile).toBe(before);
 const restored=new Mesh(mesh.geometry,mesh.material);restored.userData=JSON.parse(JSON.stringify(mesh.userData));expect(bindGroundFinishV348(restored)).toBe(1);expect(compile(mesh.material).uniforms.uGroundKindV348.value).toBe(3);
 const native=new Mesh(mesh.geometry,new MeshBasicMaterial());markGroundFinishV348(native,'core-native');expect(bindGroundFinishV348(native)).toBe(0);native.material.dispose();mesh.geometry.dispose();mesh.material.dispose();
});
test('mode clones keep ground only and preserve retirement; actual disposal stops inheritance',()=>{
 const mesh=new Mesh(new BoxGeometry(),new MeshBasicMaterial());markGroundFinishV348(mesh,'asphalt');bindGroundFinishV348(mesh);
 const mode=new MeshBasicMaterial();expect(inheritGroundFinishV348(mesh.material,mode)).toBeTrue();expect(compile(mode).uniforms.uGroundKindV348.value).toBe(1);
 retireSceneMaterialPrograms(mesh);expect(compile(mesh.material).fragmentShader).toContain('groundFinishV348');
 mesh.material.dispose();expect(inheritGroundFinishV348(mesh.material,new MeshBasicMaterial())).toBeFalse();mode.dispose();mesh.geometry.dispose();
});
test('derivative-filtered finish composes standard/basic shaders and keeps instancing',()=>{
 for(const shader of [ShaderLib.basic,ShaderLib.standard]){const s=patchGroundFinishShaderV348(shader.vertexShader,shader.fragmentShader);expect(s.vertex).toContain('instanceMatrix*groundPositionV348');expect(s.vertex).toContain('batchingMatrix*groundPositionV348');expect(s.fragment).toContain('dFdx(vGroundWorldV348)');expect(patchGroundFinishShaderV348(s.vertex,s.fragment)).toEqual(s);}
});

test('one-pass semantic classification rejects every partial role and preserves retirement and holes', () => {
  const chunk = {
    meshes: [{kind:'city'}], origin: [0,0,0],
    nav: { groundY: 3, ground: [{
      ring: [[0,0],[10,0],[10,10],[0,10]],
      holes: [[[6,6],[9,6],[9,9],[6,9]]],
    }] },
  } as unknown as SurroundingCityChunk;
  const points = [[100,100],[400,100],[100,400]];
  const data = [[309,39,41,39],[301,51,90,36],[312,149,131,92]].flatMap(([y,r,g,b]) =>
    points.flatMap(([x,z]) => [x,y,z,257*r,257*g,257*b]));
  const certify = (extra: number[], vertices = data) => {
    const indices = new Uint16Array([0,1,2,3,4,5,6,7,8,...extra]);
    const iterator = certifyPacketGroundFinishV348Steps(chunk, new Uint16Array(vertices), indices,
      [{kind:'city', indexStart:0, indexCount:indices.length}]);
    let result = iterator.next();
    while (!result.done) result = iterator.next();
    return result.value;
  };
  expect(certify([0,0,3])?.triangles).toBe(3);
  expect(certify([0,1,3])?.selectors.map(s=>s.role)).toEqual([4]);
  expect(certify([0,3,6])).toBeNull();
  expect(certify([0,3,9])).toBeNull();
  const sloping = data.slice();
  sloping[1]++;
  expect(certify([],sloping)?.triangles).toBe(2);
  const hole = data.slice();
  for (const i of [0,2,6,8,12,14]) hole[i] += 500;
  expect(certify([],hole)?.selectors.map(s=>s.role)).toEqual([3,4]);
});
