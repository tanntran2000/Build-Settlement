from pathlib import Path
import datetime,json,re
p=Path(__file__).parent
print('UTC',datetime.datetime.now(datetime.timezone.utc).isoformat())
for n in ['status.json','runner-output.txt','runner-error.txt']:
 f=p/n
 if f.exists():print(n, f.read_text(encoding='utf-8-sig',errors='replace') if n=='status.json' else '\n'.join(f.read_text(encoding='utf-8-sig',errors='replace').splitlines()[-4:]))
f=p/'full-smoke.txt'
if f.exists():
 s=f.read_text(encoding='utf-8',errors='replace'); print('SMOKE TAIL','\n'.join(s.splitlines()[-3:]));print('SMOKE FAILURE MARKERS',re.findall(r'^\s*(?:[x\u2718\u00d7]\s+\d+|\d+\s+failed\b).*$',s,re.M)[-5:])
else:
 files=sorted(p.glob('gate-*.txt'),key=lambda f:f.stat().st_mtime)
 if files:print('GATE TAIL',files[-1].name,'\n'.join(files[-1].read_text(encoding='utf-8',errors='replace').splitlines()[-5:]))
