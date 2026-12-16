import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { InstancedMesh } from 'three';
import { disposeStaticAudit, staticGeometryAudit } from './helpers/staticGeometryAudit';
import source from '../src/data/chariteCampusV265.json';
import receipt from '../../../geo_data/regierungsviertel/charite-campus-v265-preservation.json';
import { chariteCampusRecordsV265,createChariteCampusV265,CHARITE_CAMPUS_V265_PROFILE } from '../src/ChariteCampusV265';
import { historicChariteWindows,HISTORIC_CHARITE_IDS,chariteContainsRing } from '../src/HistoricChariteCampus';
const all=JSON.parse(readFileSync(new URL('../public/mesh/regierungsviertel/lod2-prisms.json',import.meta.url),'utf8')).buildings;
const parts=all.filter((p:{id:string})=>HISTORIC_CHARITE_IDS.has(p.id));

test('museum opt-in retires exactly the 19 photo-disproved groups, preserving source and every other window',()=>{
 const before=JSON.stringify(parts),old=parts.flatMap((p:any)=>historicChariteWindows(p,parts));
 const next=parts.flatMap((p:any)=>historicChariteWindows(p,parts,{includeLegacyMuseumFront:false}));
 const replaced=old.filter((w:any)=>w.sourceId==='gwXjAt32'&&[14,16].includes(w.wall.index));
 expect(replaced).toEqual(receipt.retiredWindowGroups);expect(replaced.length).toBe(19);
 expect(next).toEqual(old.filter((w:any)=>!replaced.includes(w)));expect(JSON.stringify(parts)).toBe(before);
 for(const p of source.parts)expect(p).toEqual(all.find((q:{id:string})=>q.id===p.id));
});

test('museum complete facade has seven vitrines and 63 triple upper panes in three storeys',()=>{
 const r=chariteCampusRecordsV265();
 expect(r.filter(r=>r.role==='museum-bronze-vitrine-sill').length).toBe(7);
 expect(r.filter(r=>r.role==='museum-triple-upper-sill').length).toBe(63);
 expect(r.filter(r=>r.role==='museum-triple-sill').length).toBe(21);
 expect(r.filter(r=>r.role==='museum-entry-door-leaf').length).toBe(2);
 expect(CHARITE_CAMPUS_V265_PROFILE.vitrineHeightM).toBe(6);
 expect(r.filter(r=>r.role==='ruska-basement-light-sill').length).toBeGreaterThan(8);
});

test('new glazing is outside retained exact source planes and within bounded facade extents',()=>{
 for(const native of [false,true])for(const r of chariteCampusRecordsV265(native)){
  expect([...r.position,...r.size,r.angle,r.tone].every(Number.isFinite)).toBe(true);
  expect(r.size.every(x=>x>0)).toBe(true);if(native)expect(r.angle).toBe(0);
  expect(r.position[1]-r.size[1]/2).toBeGreaterThan(3.5);
  expect(r.position[1]+r.size[1]/2).toBeLessThan(26.8);
  if(r.role.endsWith('-pane')){
   const p=source.parts.find(p=>p.id===r.owner)!;
   expect(chariteContainsRing(p.ring,r.position[0],r.position[2])).toBe(false);
  }
 }
});

test('drawn museum and Ruska arches share glass and frame endpoints from spring to crown',()=>{
 const rows=chariteCampusRecordsV265();
 const heads=rows.filter(r=>r.archHead);
 expect(heads.filter(r=>r.role==='museum-bronze-vitrine-head')).toHaveLength(7);
 expect(heads.filter(r=>r.role==='museum-triple-upper-head')).toHaveLength(63);
 expect(heads.filter(r=>r.role==='ruska-basement-light-head')).toHaveLength(9);
 for(const head of heads){
  const first=rows.indexOf(head)+1;
  const arch=rows.slice(first,first+16);
  let edge=0,lastY=head.position[1];
  for(const frame of arch){
   expect(frame.role).toBe(head.role.replace('-head','-arch'));
   const middle=frame.position[1]-frame.size[1]/2;
   expect(middle-frame.endRise!/2).toBeCloseTo(lastY,8);
   lastY=middle+frame.endRise!/2;
   edge+=frame.size[0];
   const expected=head.position[1]+head.size[1]*Math.sqrt(Math.max(0,1-(2*edge/head.size[0]-1)**2));
   expect(lastY).toBeCloseTo(expected,6);
  }
  expect(edge).toBeCloseTo(head.size[0],8);
 }
});

test('both families use bounded static full detail and share geometry between desktop and touch profiles',()=>{
 for(const native of [false,true]){
  const root=createChariteCampusV265(native),mobile=createChariteCampusV265(native,{mobileLike:true});
  try {
   expect(root.userData.records).toBeUndefined();expect(root.matrixAutoUpdate).toBe(false);
   expect(root.children).toHaveLength(native?1:2);
   const audit=staticGeometryAudit(root);
   expect(audit).toEqual(staticGeometryAudit(mobile));
   expect(audit.budget.instances).toBe(native?3031:2211);expect(audit.budget.bytes).toBeLessThan(native?232000:175000);
   for(const node of root.children){
    const mesh=node as InstancedMesh;
    expect(mesh.matrixAutoUpdate).toBe(false);expect(mesh.userData.textureFree).toBe(true);
    expect(mesh.geometry.hasAttribute('uv')).toBe(false);
   }
  }finally{disposeStaticAudit(root);disposeStaticAudit(mobile);}
 }
});
