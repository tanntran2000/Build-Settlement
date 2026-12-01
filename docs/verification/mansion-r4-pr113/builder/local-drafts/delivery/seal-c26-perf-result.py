from pathlib import Path
import hashlib,json,subprocess,datetime
out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery');p=out/'README.md';s=p.read_text(encoding='utf-8').replace('documented in C26-CHECKPOINT-DECISION.md references and R4.3-c25-native-select-diagnosis.json','documented in R4.3-c25-keyboard-change.json, R4.3-c25-keyboard-round.txt and R4.3-c25-native-select-diagnosis.json');p.write_text(s,encoding='utf-8',newline='\n')
head=subprocess.check_output(['git','rev-parse','HEAD']).decode().strip();tree=subprocess.check_output(['git','rev-parse','HEAD^{tree}']).decode().strip();assert head=='9112b09d17d9edc95e788fd7d14ed7afefa0a3b6';assert tree=='1a44a197a11eb2b9a7fc2c1745cfe40b655b6848';assert not subprocess.check_output(['git','status','--porcelain']).strip()
assert hashlib.sha256((out/'perf/measure-mansion-week.mjs').read_bytes()).hexdigest()=='c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90'
assert hashlib.sha256((out.parent/'binding-plan-30d047a.md').read_bytes()).hexdigest()=='4b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a'
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
for r in inv['unchangedPins']:assert hashlib.sha256(Path(r['path']).read_bytes()).hexdigest()==r['beforeSha256'],r['path']
(out/'SHA256SUMS-before-c26-perf-result.txt').write_bytes((out/'SHA256SUMS.txt').read_bytes())
textSuffixes={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'};checked=[]
for q in sorted(out.rglob('*')):
 if q.is_file() and q.suffix in textSuffixes:
  raw=q.read_bytes();s=raw.decode('utf-8-sig');assert '\ufffd' not in s,q;assert '\x00' not in s,q;checked.append(str(q.relative_to(out)).replace('\\','/'))
for name in ['README.md','c26/PERF-HOLD.md']:
 text=(out/name).read_text(encoding='utf-8');assert 'T\u00e2n' in text,name;assert 'Cho t\u1ed1i \u01b0u 1 v\u00f2ng' in text,name
(out/'c26/utf8-verification.json').write_text(json.dumps({'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'head':head,'tree':tree,'strictUtf8':True,'textFilesChecked':len(checked),'replacementCharacters':0,'nulCharacters':0,'ownerQuotePreserved':True,'paths':checked},indent=2)+'\n',encoding='utf-8',newline='\n')
lines=[hashlib.sha256(q.read_bytes()).hexdigest()+'  '+str(q.relative_to(out)).replace('\\','/') for q in sorted(out.rglob('*')) if q.is_file() and q.name!='SHA256SUMS.txt']
(out/'SHA256SUMS.txt').write_text('\n'.join(lines)+'\n',encoding='utf-8',newline='\n')
for line in lines:
 h,n=line.split('  ',1);assert hashlib.sha256((out/n).read_bytes()).hexdigest()==h,n
print('Sealed',len(lines),'files; strict UTF8 checked',len(checked),'text files; manifest fully verified; source clean; all27 pins unchanged')
for name in ['c26/PERF-HOLD.md','c26/perf/measurement/measurement-summary.json','README.md','SHA256SUMS.txt']:print(hashlib.sha256((out/name).read_bytes()).hexdigest(),name)
