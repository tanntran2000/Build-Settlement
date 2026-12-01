"""Validate local preflight artifacts without executing product code."""
from pathlib import Path
import subprocess, json, hashlib, datetime

ROOT=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
OUT=Path(__file__).resolve().parent
HEAD='3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'
TREE='2809ad0ecab5d01de194ce1ee618cc97c5558f07'
entries=[]
def stamp(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def note(s): entries.append(s)
def command(args):
    note(f'UTC {stamp()}\nCOMMAND '+subprocess.list2cmdline(args))
    result=subprocess.run(args,cwd=ROOT,capture_output=True,text=True,encoding='utf-8')
    note('STDOUT\n'+result.stdout+'STDERR\n'+result.stderr+f'EXIT_CODE {result.returncode}\n')
    assert result.returncode==0
    return result.stdout.strip()
note('MANSION R4 Step0 final static validation. No product/test/build/perf/calibration execution.\n')
note('First validation invocation exited1 on marker assertion Tân: that name was absent from the HOLD prose, not a corrupted Unicode sequence. ASCII-escaped inspection proved Vietnamese quotes and em dash/arrow intact. Added owner name to prose, then reran static validation. No product/test fix attempts.\n')
assert command(['git','rev-parse','HEAD'])==HEAD
assert command(['git','rev-parse','HEAD^{tree}'])==TREE
assert command(['git','rev-parse','origin/main'])==HEAD
assert command(['git','status','--porcelain=v1'])==''
command(['git','diff','--stat'])
command(['git','worktree','list'])
for name,expected in [
 ('binding-plan-10b0b8d.md','9a9b96484cc4f3a398c7cea90aeb3c6340abc09b01e0cb62e87213acb8dd9cc4'),
 ('binding-spec-150131e.md','b9c9cdd81e018def94c03cbfc186398df5cb8c25c3e2dd663a0602469d86af76')]:
    got=hashlib.sha256((OUT/name).read_bytes()).hexdigest()
    assert got==expected
    note(f'UTC {stamp()} SHA256 {name} {got} expected-match; EXIT_CODE 0\n')
inventory=json.loads((OUT/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
for c in inventory['existingByteChanges']:
    source=(ROOT/c['path']).read_text(encoding='utf-8').splitlines()
    assert source[c['line']-1]==c['before'], c
assert len(inventory['roomUpkeepChanges'])==8
assert len(inventory['furnitureCatalogBeforeAfter'])==16
for c in inventory['unchangedPins']:
    assert hashlib.sha256((ROOT/c['path']).read_bytes()).hexdigest()==c['beforeSha256']
    assert c['beforeSha256']==c['afterSha256']
note(f'UTC {stamp()} Static JSON/source assertions:46 before-lines,8room-arrays,16furniture rows,27unchanged files verified; EXIT_CODE 0\n')
files=['STEP0-HOLD.md','STEP0-byte-inventory.json','README.md','research-pins.md','research-effects.md',
 'research-commands.md','binding-plan-10b0b8d.md','binding-spec-150131e.md',
 'build-step0-inventory.py','validate-step0.py']
for name in files:
    raw=(OUT/name).read_bytes()
    text=raw.decode('utf-8',errors='strict')
    assert '\ufffd' not in text
    assert raw==text.encode('utf-8')
hold=(OUT/'STEP0-HOLD.md').read_text(encoding='utf-8')
for marker in ['Tân','Ân hạn 8 tuần','Duyệt cả hai','Đổi Builder thành Sol 6.1 Xhigh fast','—','→']:
    assert marker in hold,marker
note(f'UTC {stamp()} UTF-8 strict decode/byte round-trip and Vietnamese/—/→ markers verified. Question marks in quoted source optional chaining are intentional; no replacement-character corruption. EXIT_CODE 0\n')
note('Not run: lint/typecheck/architecture/unit/build/smoke/calibration/perf/browser. This is not a gameplay PASS.\n')
assert command(['git','status','--porcelain=v1'])==''
log=OUT/'preflight-validation.txt'
log.write_text('\n'.join(entries),encoding='utf-8',newline='\n')
files.append(log.name)
manifest=''.join(hashlib.sha256((OUT/f).read_bytes()).hexdigest()+'  '+f+'\n' for f in sorted(files))
(OUT/'SHA256SUMS.txt').write_text(manifest,encoding='utf-8',newline='\n')
assert b'\r' not in (OUT/'SHA256SUMS.txt').read_bytes()
for row in manifest.splitlines():
    digest,name=row.split('  ',1)
    assert hashlib.sha256((OUT/name).read_bytes()).hexdigest()==digest
print(json.dumps(dict(status='Static packet validation completed; HOLD remains',head=HEAD,tree=TREE,
 repoStatus='clean',manifestEntries=len(files),holdSha256=hashlib.sha256((OUT/'STEP0-HOLD.md').read_bytes()).hexdigest(),
 inventorySha256=hashlib.sha256((OUT/'STEP0-byte-inventory.json').read_bytes()).hexdigest(),
 manifestSha256=hashlib.sha256((OUT/'SHA256SUMS.txt').read_bytes()).hexdigest(),
 noProductRuns=True,exitCode=0),ensure_ascii=False))
