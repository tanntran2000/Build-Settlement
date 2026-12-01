from pathlib import Path
import hashlib,json,subprocess,datetime,shutil
root=Path.cwd();out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery')
def git(*a):return subprocess.check_output(['git',*a],cwd=root)
files=[*git('diff','--name-only').decode().splitlines(),*git('ls-files','--others','--exclude-standard').decode().splitlines()]
rows=[]
for name in files:
 p=root/name;target=out/'R4.3-c24-wip'/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,target)
 try:before=git('show','HEAD:'+name)
 except subprocess.CalledProcessError:before=None
 raw=p.read_bytes();rows.append({'path':name,'beforeBytes':None if before is None else len(before),'beforeSha256':None if before is None else hashlib.sha256(before).hexdigest(),'afterBytes':len(raw),'afterSha256':hashlib.sha256(raw).hexdigest(),'new':before is None})
(out/'R4.3-c24-wip.patch').write_bytes(git('diff','--binary'))
(out/'R4.3-c24-wip-inventory.json').write_text(json.dumps({'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'head':git('rev-parse','HEAD').decode().strip(),'tree':git('rev-parse','HEAD^{tree}').decode().strip(),'files':rows},indent=2)+'\n',encoding='utf-8',newline='\n')
script="""import {readFileSync,readdirSync} from 'node:fs';import {gzipSync} from 'node:zlib';const root='packages/ui/dist/assets/';const files=readdirSync(root).filter(n=>/\\.(js|css)$/.test(n)).map(name=>({path:root+name,bytes:readFileSync(root+name).length,gzipBytes:gzipSync(readFileSync(root+name)).length}));console.log(JSON.stringify({node:process.version,zlib:process.versions.zlib,method:'node:zlib gzipSync default options, matching build tool',files,gzipBytes:files.reduce((n,r)=>n+r.gzipBytes,0),status:'observation only; no budget PASS claimed'},null,2));"""
bundle=subprocess.check_output(['node','--input-type=module','-e',script],cwd=root).decode();(out/'R4.3-c24-bundle-observation.json').write_text(bundle,encoding='utf-8',newline='\n');print(bundle)
p=out/'README.md';s=p.read_text(encoding='utf-8');s=s.replace('# MANSION R4 delivery ledger','# MANSION R4 delivery ledger - current keyboard HOLD',1);s=s.replace('R4.3 UI implementation is in progress.','R4.3 is on a new anti-loop HOLD after two failed keyboard runs. See R4.3-C24-KEYBOARD-HOLD.md. No further product/test edit or run follows that HOLD.');s=s.replace('browser pending|','browser-green-1/2 both exit1; keyboard HOLD|');s=s.replace('R4.4 calibration/performance/final quiet gates/push have not run.','R4.4 calibration/performance/final quiet gates/push have not run. R4.3 four mutation probes detected and restored; both browser widths fail the final Move-focus assertion after the helper correction.');p.write_text(s,encoding='utf-8',newline='\n')
utf=[]
for p in sorted(out.rglob('*')):
 if p.is_file() and p.suffix in ['.md','.txt','.json','.py','.mjs','.ts','.svelte'] and p.name!='SHA256SUMS.txt':
  text=p.read_bytes().decode('utf-8-sig');assert '\ufffd' not in text,p;utf.append(str(p.relative_to(out)))
assert '\u2014' in (out/'R4.3-C24-KEYBOARD-HOLD.md').read_text(encoding='utf-8')
assert '\u00e2' in (out/'R4.3-C24-KEYBOARD-HOLD.md').read_text(encoding='utf-8')
(out/'R4.3-c24-status.json').write_text(json.dumps({'status':'HOLD','reason':'two failed keyboard implementation/fix runs; Move focus inactive at both widths','head':git('rev-parse','HEAD').decode().strip(),'tree':git('rev-parse','HEAD^{tree}').decode().strip(),'r43Unit':{'passed':6,'exit':0},'mutationProbes':{'detected':4,'restored':True},'browser':{'passed':0,'failed':2,'exit':1},'frozenPins':27,'calibration':'not run','performance':'not run','finalGates':'not run','fullSmoke':'not run','push':False,'pr':False,'merge':False,'utf8CheckedFiles':len(utf)},indent=2)+'\n',encoding='utf-8',newline='\n')
manifest=[]
for p in sorted(out.rglob('*')):
 if p.is_file() and p.name!='SHA256SUMS.txt':manifest.append(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+str(p.relative_to(out)).replace('\\','/'))
(out/'SHA256SUMS.txt').write_text('\n'.join(manifest)+'\n',encoding='utf-8',newline='\n')
print('SEALED',len(manifest),'files; UTF8 checked',len(utf),'text files; WIP files',len(rows))
