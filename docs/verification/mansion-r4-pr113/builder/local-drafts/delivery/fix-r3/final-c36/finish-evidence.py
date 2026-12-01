from pathlib import Path
import datetime as dt
import hashlib
import json
import re
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
f=Path(__file__).parent
p=f.parent
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
load=lambda path:json.loads(path.read_text(encoding='utf-8-sig'))
sha=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
write=lambda path,obj:path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8').strip()
c=load(p/'checkpoint.json')
assert git('rev-parse','HEAD')==c['head'] and git('rev-parse','HEAD^{tree}')==c['tree']
assert git('log','-1','--format=%s')==c['subject'] and git('status','--porcelain')==''
assert load(f/'status.json')['stage']=='all-gates-and-smoke-passed'
assert 'keep-awake released' in (f/'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
scope=load(p/'scope-c36.json')
for x in scope['files']+scope['frozenPins']:
    assert sha(r/x['path'])==x['sha256'],x['path']
assert set(git('diff','--name-only',c['pushBase'],'HEAD').splitlines())=={x['path'] for x in scope['files']}
assert load(p/'mutation-result.json')['detected'] and load(p/'mutation-result.json')['sourceRestoredByteIdentically']
assert 'Tests  3 passed (3)' in (p/'green-c35.txt').read_text(encoding='utf-8')
for n in ['control-1.json','control-3.json']:
    assert (p/'red-c34-controls'/n).read_bytes()==(p/'green-c35-controls'/n).read_bytes()
commands=[('gate-1-diff','git diff --check origin/main...HEAD'),('gate-2-lint','npm run lint'),
          ('gate-3-typecheck','npm run typecheck'),('gate-4-architecture','npm run check:architecture'),
          ('gate-5-architecture-tests','npm run test:architecture'),('gate-6-unit','npm test'),
          ('gate-7-build','npm run build'),('full-smoke','set CI=1&& npm run test:smoke')]
logs={}
for name,cmd in commands:
    path=f/(name+'.txt');text=path.read_text(encoding='utf-8')
    assert '\nHEAD '+c['head']+'\nTREE '+c['tree']+'\nCOMMAND '+cmd+'\n' in text
    assert re.findall(r'^EXIT_CODE (\d+)$',text,re.M)==['0'],name
    logs[name]=dict(command=cmd,exit=0,sha256=sha(path),utcStart=re.search(r'^UTC (.+)$',text,re.M).group(1),utcEnd=re.search(r'^UTC_END (.+)$',text,re.M).group(1))
unit=(f/'gate-6-unit.txt').read_text(encoding='utf-8')
assert re.search(r'Tests\s+3701 passed \(3701\)',unit) and re.search(r'Test Files\s+177 passed \(177\)',unit)
smoke=(f/'full-smoke.txt').read_text(encoding='utf-8')
match=re.search(r'^\s*469 passed \(([^\n]+)\)',smoke,re.M);assert match
assert not re.search(r'^\s*\d+ (failed|skipped|did not run)\b',smoke,re.M)
bundle=load(f/'bundle-main-head.json');assert bundle['head']['sha']==c['head'] and bundle['head']['tree']==c['tree']
assert bundle['base']['jsGzipBytes']==190067 and bundle['base']['cssGzipBytes']==8365
remote=git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture').split()[0]
assert remote in [c['pushBase'],c['head']];pushed=remote==c['head']
if pushed:
    assert '\nEXIT_CODE 0\n' in (f/'push.txt').read_text(encoding='utf-8')
    write(f/'remote-verification.json',dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),expected=c['head'],actual=remote,force=False,pr=False,merge=False))
if not (f/'smoke-artifacts').exists():
    shutil.copytree(r/'test-results',f/'smoke-artifacts',ignore=shutil.ignore_patterns('.playwright-artifacts-*'))
summary=dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),**{key:value for key,value in c.items() if key!='utc'},gates=logs,
             unit=dict(passed=3701,total=3701,files=177),smoke=dict(passed=469,total=469,duration=match.group(1),firstRun=True),
             bundle=bundle,mutation=load(p/'mutation-result.json'),frozenPinsUnchanged=27,
             existingTestAssertionChanges=False,approvedExistingTestGuard=True,coreSimulationChanges=False,perfRerun=False,
             pushed=pushed,remote=remote,pr=False,merge=False,stage='DELIVERED' if pushed else 'checks-passed-awaiting-push')
for path in [p/'DELIVERY.json',p/'status.json',f/'gate-summary.json']:write(path,summary)
rows='\n'.join(f'|{i}|`{cmd}`|0|[{name}.txt](final-c36/{name}.txt)|' for i,(name,cmd) in enumerate(commands,1))
push=('Regular fast-forward push completed from `'+c['pushBase']+'` to `'+c['head']+'`; remote independently verified. [Push log](final-c36/push.txt), [remote verification](final-c36/remote-verification.json).') if pushed else 'Authorized regular push is pending; all checks below have passed.'
body=f'''# Mansion R4 — R3-1 final delivery under corrections 33–36

**Status: {'DELIVERED' if pushed else 'all checks passed; preparing push'}.** Tested HEAD `{c['head']}`, tree `{c['tree']}`, branch `feat/mansion-furniture`; full subject `{c['subject']}`. R3-1 fix commit `{c['r31Commit']}`; guard commit is this HEAD. Push base `{c['pushBase']}`. Builder: Codex gpt-6.1-sol xhigh. Logs use UTC; local date 2026-12-01 Asia/Bangkok. No PR or merge.

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**, **“Duyệt sửa test”**, **“Duyệt 1 dòng”**, **“Duyệt guard”**. Binding plan `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-884027e.md`, SHA-256 `da8b693c08d0eb95adc608af84a2bcb65606dfccd424ec32d20f8be9a0592e3c`. Corrections 33–36 are quoted verbatim below.

## Finding → RED → fix → GREEN

|Finding|RED|Fix|GREEN/proof|
|---|---|---|---|
|R3-1 payroll safe-arithmetic failure crashes WorkshopPanel on a valid portable import|[Qualified RED](red-c34.txt) at 3953943, exit 1: two controls pass, row 2 throws during actual panel render|workshopForecast returns undefined if payroll/allocator projection fails; WorkshopPanel shows unavailable separately from zero capacity, retaining queue and recipe controls. Numeric convenience wrapper propagates unavailable.|[GREEN](green-c35.txt), 3/3 exit 0; exact unavailable text, order, enabled buttons, full atomic EXECUTION_ERROR and unchanged imported state. [Re-throw mutation](mutation-rethrow.txt) fails row 2 while controls pass; source restored byte-identically, then full unit passes.|

Each row uses town(42), populate estate-2, Smithy spec-2, a 2,000-milli Hall servant wage and fresh real portable serialization/deserialization. The test compiles the actual WorkshopPanel and ItemCard in memory with the installed Svelte compiler; all game/view imports remain real. One Refine Silver order and remaining inputs/purse Money exercise the order list and enabled Place/Cancel controls.

|Row|Unpaid weeks|Opening Gold milli|Rendered capacity|Reason|
|---|---:|---:|---|---|
|Control 1|9007199254740990|1999|0 of 0 this week · 1 / 6 orders queued|Idle this week: no workers.|
|Row 2|9007199254740991|1999|Capacity unavailable this week. · 1 / 6 orders queued|Empty|
|Control 3|9007199254740991|2000|0 of 0 this week · 1 / 6 orders queued|Idle this week: no workers.|

Both complete control models remain byte-identical between qualified RED and final GREEN. Row 2's full command refusal is `{{success:false,error:{{code:'EXECUTION_ERROR',message:'The action failed validation; the original session was preserved.'}}}}`; the final JSON comparison proves original input unchanged. All three rows assert the exact Silver order and enabled Available recipes, Place Silver, Cancel order 1 buttons. [Recorded GREEN models](green-c35-controls/).

Correction 34 approved exactly three new-test setup substitutions (parser attributes, shipped queue cap 6, exact control capacity/reason); correction 35 approved exactly one expected message substitution. Their exact deltas remain in the two proposal JSON files. The test otherwise retains all stopped bytes. Correction 36 adds exactly one availability guard in the existing parity test; every existing assertion and expected value stays unchanged. No catalog, golden, fixture, tuning, threshold, timeout, skip or retry changed. [Scope audit](scope-c36.json) verifies all 27 frozen pins and only four approved UI paths. No core/simulation change. [R3-1 committed diff](committed.patch), [guard diff](guard-committed.patch), [checkpoint](checkpoint.json), [fix commit log](commit.txt), [guard commit log](guard-commit.txt).

Historical failed setup and first GREEN attempts are preserved in `red.txt`, `green.txt`, `HOLD-before-c34.md`, `HOLD.md` and before-c34/before-c35 archives. They were released by corrections 34 and 35. They are not relabeled as successful runs. The earlier exact-head gate-3 failure at e0271d9 remains intact in final/ and was released by correction 36. Current outcome is this README, DELIVERY.json and final-c36/.

## Exact-head checks

|Order|Command|Exit|Complete output|
|---:|---|---:|---|
{rows}

**Unit 3,701/3,701 in 177 files; full smoke 469/469, first run, {match.group(1)}.** The candidate full unit before commit also passed 3,701/3,701; its log names the earlier committed head and is not relabeled as an exact-head gate. Every final log records command, full output, UTC, HEAD/tree and exit code. The smoke shell sets CI=1 before the unchanged full script; no new timeout, skip, worker or retry setting. [Summary](final-c36/gate-summary.json).

[Gates readiness](final-c36/gates-environment.txt), [smoke readiness](final-c36/smoke-environment.txt), [CPU windows](final-c36/quiet-windows.ndjson), [keep-awake lifecycle](final-c36/keep-awake-r4-output.txt) retain CPU samples, top processes and ports 4173/4174 free. Keep-awake was enabled through execution and released afterward. No parallel build/test/perf workload was started. Retained Playwright artifacts are under final-c36/smoke-artifacts/; transient .playwright-artifacts-* files are excluded.

## Perf and bundle

No perf rerun: corrections 33–36 change UI only. The accepted measurements remain the correction 32 run at 3953943, not new measurements at this head: Normal paired −0.1725 ms / isolated 0.0577 ms; Easy paired +0.6165 ms / isolated 0.0732 ms. Thresholds unchanged; R-026 stays open. Original misses remain accepted R4 exceptions, not passing measurements.

|Bundle gzip bytes|Main 3c956f7|This head|Delta|
|---|---:|---:|---:|
|JS|{bundle['base']['jsGzipBytes']}|{bundle['head']['jsGzipBytes']}|{bundle['head']['jsGzipBytes']-bundle['base']['jsGzipBytes']:+d}|
|CSS|{bundle['base']['cssGzipBytes']}|{bundle['head']['cssGzipBytes']}|{bundle['head']['cssGzipBytes']-bundle['base']['cssGzipBytes']:+d}|
|Total|{bundle['base']['totalGzipBytes']}|{bundle['head']['totalGzipBytes']}|{bundle['deltaGzipBytes']:+d}|

[Bundle ledger](final-c36/bundle-main-head.json) records raw/gzip bytes, source hashes, Node/zlib and method (default gzipSync, same installed tools for base/head). The 200,000-byte budget remains; correction 25 accepts R4 overshoot only, R-033 stays open. No unrelated bundle work.

## Push and evidence

{push}

Root SHA256SUMS.txt covers the complete fix-r3 packet including final-c36/SHA256SUMS.txt, final/SHA256SUMS.txt and wip-c34/SHA256SUMS.txt. All current manifests are LF; historical archived manifests retain original bytes. Text evidence is strict UTF-8 with exact owner quotes. Assigned worktree and existing main checkout retained for review; no new worktree/clone/install/cleanup, zero bytes reclaimed. No PR or merge; independent Claude Tester and Astra round 4 remain next under correction 33. G5 docs-branch evidence publication remains the Orchestrator's later step under AGENTS.md §6. A queued message never releases HOLD.
'''
for n in [33,34,35,36]:
    body+=f'\n## Correction {n}, verbatim\n\n'
    body+='\n'.join('> '+line if line else '>' for line in (p/f'correction{n}-verbatim.md').read_text(encoding='utf-8').strip().splitlines())+'\n'
(p/'README.md').write_text(body,encoding='utf-8',newline='\n')
final_body=re.sub(r'\]\(([^)]+)\)',lambda m:']('+ (m.group(1)[10:] if m.group(1).startswith('final-c36/') else '../'+m.group(1)) +')',body)
final_body=final_body.replace('# Mansion R4 — R3-1 final delivery under corrections 33–36\n', '# Mansion R4 — R3-1 final delivery under corrections 33–36\n\nPre-final records and proposal filenames resolve against the [complete round-3 packet](../README.md). Final gate/smoke/bundle links resolve here.\n')
(f/'README.md').write_text(final_body,encoding='utf-8',newline='\n')
print(json.dumps(dict(head=c['head'],tree=c['tree'],gates='all exit 0',unit=3701,smoke=469,bundle=bundle['head']['totalGzipBytes'],pushed=pushed),indent=2))
