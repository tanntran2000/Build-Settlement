from pathlib import Path
import hashlib,json,datetime,subprocess
out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery');textSuffixes={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'};checked=[]
for p in sorted(out.rglob('*')):
 if p.is_file() and p.name!='SHA256SUMS.txt' and p.suffix in textSuffixes:
  s=p.read_bytes().decode('utf-8-sig');assert '\ufffd' not in s,p;assert '\x00' not in s,p;checked.append(str(p.relative_to(out)).replace('\\','/'))
for n in ['README.md','R4.4-PERF-HOLD.md']:
 s=(out/n).read_text(encoding='utf-8');assert 'T\u00e2n' in s,n;assert 'Duy\u1ec7t c\u1ea3 hai' in s,n
assert hashlib.sha256((out.parent/'STEP0-byte-inventory.json').read_bytes()).hexdigest()=='f692c76ca88d13c8c75f9beac5c716fe7363a9102f4ef31a0d04def65f23fcd4'
assert hashlib.sha256((out.parent/'binding-plan-3d3ab67.md').read_bytes()).hexdigest()=='0f9689ed7c8a1e3268e3571131c3018cc82e025baf423423cc8cf6338daaaddc'
(out/'R4.4-utf8-verification.json').write_text(json.dumps({'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'filesChecked':len(checked),'strictUtf8':True,'replacementCharacters':0,'nulCharacters':0,'ownerQuotesPreserved':True,'paths':checked},indent=2)+'\n',encoding='utf-8',newline='\n')
manifest=[]
for p in sorted(out.rglob('*')):
 if p.is_file() and p.name!='SHA256SUMS.txt':manifest.append(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+str(p.relative_to(out)).replace('\\','/'))
(out/'SHA256SUMS.txt').write_text('\n'.join(manifest)+'\n',encoding='utf-8',newline='\n')
for line in manifest:
 h,n=line.split('  ',1);assert hashlib.sha256((out/n).read_bytes()).hexdigest()==h,n
print('SEALED',len(manifest),'files; checked strict UTF8:',len(checked),'text files; all manifest entries verified')
for n in ['R4.4-PERF-HOLD.md','README.md','SHA256SUMS.txt','calibration-r4.json','perf/measurement/measurement-summary.json']:print(hashlib.sha256((out/n).read_bytes()).hexdigest(),n)
assert not subprocess.check_output(['git','status','--porcelain']).strip();print('WORKTREE CLEAN')
