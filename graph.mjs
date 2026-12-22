import {readFileSync,readdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
const site=process.argv[2], dirs=readdirSync(path.join(site,'assets'));
const scanner=new Bun.Transpiler({loader:'js'});
const match=name=>{const hits=dirs.filter(s=>new RegExp('^'+name+'-[A-Za-z0-9_-]{8}\\.js$').test(s));if(hits.length!==1)throw Error(name+':'+hits);return 'assets/'+hits[0];};
const stat=new Map();
function one(file){if(!stat.has(file)){const bytes=readFileSync(path.join(site,file));const deps=scanner.scanImports(bytes).filter(i=>i.kind==='import-statement').map(i=>path.normalize(path.join(path.dirname(file),i.path)));stat.set(file,{bytes:bytes.length,gzip:gzipSync(bytes).length,deps});}return stat.get(file);}
const result={};
for(const [group,roots] of Object.entries({applicationShell:['index'],selected3dMode:['index','App','ThreeViewer'],regionalOutlines:['OuterThinOutlines']})){
 const seen=new Set(),pending=roots.map(match);let bytes=0,gzip=0;
 while(pending.length){const file=pending.pop();if(seen.has(file))continue;seen.add(file);const row=one(file);pending.push(...row.deps);bytes+=row.bytes;gzip+=row.gzip;}
 result[group]={modules:seen.size,bytes,gzip};
}
console.log(JSON.stringify(result));
