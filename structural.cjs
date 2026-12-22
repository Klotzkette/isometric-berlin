const fs=require('node:fs'),path=require('node:path');
const crypto=require('node:crypto'),cache=path.resolve(__dirname,'ts-shapes');
fs.mkdirSync(cache,{recursive:true});
const root=process.cwd(),ts=require(path.join(root,'node_modules/typescript'));
const original=ts.sys.readFile,patterns=new Map(),samples=[];
let modules=0,originalBytes=0,reducedBytes=0;
function intern(code,get){let id=patterns.get(code);if(id===undefined){id=samples.length;patterns.set(code,id);samples.push(get());}return id;}
const primitive={number:intern('num',()=>0),string:intern('str',()=>''),true:intern('t',()=>true),false:intern('f',()=>false),null:intern('n',()=>null)};
function shape(x){
 if(x===null)return primitive.null;
 switch(typeof x){case 'string':return primitive.string;case 'number':return primitive.number;case 'boolean':return x?primitive.true:primitive.false;}
 if(Array.isArray(x)){const ids=new Set();for(const t of x)ids.add(shape(t));const ks=[...ids].sort((a,b)=>a-b);return intern('a'+ks.join(','),()=>ks.map(k=>samples[k]));}
 const pairs=Object.keys(x).sort().map(k=>[k,shape(x[k])]);return intern('o'+JSON.stringify(pairs),()=>Object.fromEntries(pairs.map(([k,id])=>[k,samples[id]])));
}
const read=name=>{const data=original(name);if(!data||data.length<150000||!name.endsWith('.json')||!name.startsWith(root+'/')||name.includes('/node_modules/')||name.endsWith('/package.json')||name.endsWith('/tsconfig.json'))return data;
 const hash=crypto.createHash('sha256').update(data).digest('hex');
 const location=path.join(cache,hash+'.json');
 let body;
 if(fs.existsSync(location)) body=fs.readFileSync(location,'utf8');
 else {body=JSON.stringify(samples[shape(JSON.parse(data))]);fs.writeFileSync(location,body);}
modules++;originalBytes+=data.length;reducedBytes+=body.length;return body;};
const f=ts.readConfigFile('tsconfig.json',original),c=ts.parseJsonConfigFileContent(f.config,ts.sys,root,{},'tsconfig.json');
const opts={...c.options,noEmit:true,incremental:false,composite:false};delete opts.tsBuildInfoFile;
const host=ts.createCompilerHost(opts);host.readFile=read;
const prog=ts.createProgram(c.fileNames,opts,host);const ds=ts.getPreEmitDiagnostics(prog);
for(const d of ds){const pos=d.file&&d.start!==undefined?d.file.getLineAndCharacterOfPosition(d.start):null;console.log((d.file?path.relative(root,d.file.fileName):'')+(pos?':'+(pos.line+1)+':'+(pos.character+1):'')+' TS'+d.code+' '+ts.flattenDiagnosticMessageText(d.messageText,'\n'));}
console.log(JSON.stringify({version:ts.version,modules,originalBytes,reducedBytes,errors:ds.length}));process.exitCode=ds.length?1:0;
