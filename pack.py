from pathlib import Path
import subprocess as sp,json,hashlib,zipfile
known={}
for a in sp.check_output(['git','-C','previous','ls-tree','-rz','FETCH_HEAD']).split(bytes([0])):
 if not a:continue
 meta,key=a.split(bytes([9]),1)
 known[key.decode()]=meta.split()[-1].decode()
root=Path('repo/src/app/dist')
assert (root/'index.html').is_file()
dst=Path('client')
dst.mkdir()
out=zipfile.ZipFile(dst/'differences.zip','w',zipfile.ZIP_DEFLATED,compresslevel=2)
manifest={}
for path in sorted(root.rglob('*')):
 if not path.is_file():continue
 key=path.relative_to(root).as_posix()
 assert key=='index.html' or key.startswith('assets/'),key
 b=path.read_bytes()
 manifest[key]=hashlib.sha256(b).hexdigest()
 blob=hashlib.sha1(b'blob '+str(len(b)).encode()+bytes([0])+b).hexdigest()
 if known.get(key)!=blob:out.writestr(key,b)
print(len(manifest),'client files,',len(out.namelist()),'changed')
out.close()
(dst/'release.json').write_text(json.dumps(manifest,sort_keys=True))
print('Difference archive', (dst/'differences.zip').stat().st_size)
import tarfile
with tarfile.open('client.tar','w') as t:
 for name in ['differences.zip','release.json']:t.add(dst/name,arcname=name)
i=0
with open('client.tar','rb') as f:
 while chunk:=f.read(25*1024*1024):
  (dst/('part'+str(i))).write_bytes(chunk)
  i+=1
assert i<=8
