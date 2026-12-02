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
change=load(p/'one-line-change.json');path=Path(change['path']).as_posix()
assert git('diff','--numstat',c['parent'],'HEAD').split()==['1','0',path]
before=(p/'before-spec.ts.txt').read_bytes();after=(r/path).read_bytes();newline=b'\r\n' if b'\r\n' in before else b'\n'
assert after.replace(change['insertedLine'].encode('utf-8')+newline,b'',1)==before
assert sha(r/path)==change['afterSha256']
single=(p/'single-spec.txt').read_text(encoding='utf-8');assert '\nEXIT_CODE 0\n' in single
assert re.search(r'^\s*10 passed \(([^\n]+)\)',single,re.M)
commands=[('gate-1-diff','git diff --check origin/main...HEAD'),('gate-2-lint','npm run lint'),
          ('gate-3-typecheck','npm run typecheck'),('gate-4-architecture','npm run check:architecture'),
          ('gate-5-architecture-tests','npm run test:architecture'),('gate-6-unit','npm test'),
          ('gate-7-build','npm run build'),('full-smoke','set CI=1&& npm run test:smoke')]
logs={}
for name,cmd in commands:
    file=f/(name+'.txt');text=file.read_text(encoding='utf-8')
    assert '\nHEAD '+c['head']+'\nTREE '+c['tree']+'\nCOMMAND '+cmd+'\n' in text
    assert re.findall(r'^EXIT_CODE (\d+)$',text,re.M)==['0'],name
    logs[name]=dict(command=cmd,exit=0,sha256=sha(file),utcStart=re.search(r'^UTC (.+)$',text,re.M).group(1),utcEnd=re.search(r'^UTC_END (.+)$',text,re.M).group(1))
unit=(f/'gate-6-unit.txt').read_text(encoding='utf-8')
assert re.search(r'Tests\s+3701 passed \(3701\)',unit) and re.search(r'Test Files\s+177 passed \(177\)',unit)
smoke=(f/'full-smoke.txt').read_text(encoding='utf-8');match=re.search(r'^\s*469 passed \(([^\n]+)\)',smoke,re.M);assert match
assert not re.search(r'^\s*\d+ (failed|skipped|did not run)\b',smoke,re.M)
bundle=load(f/'bundle-main-head.json');prior=load(p.parent/'fix-r3/final-c36/bundle-main-head.json')
assert bundle['head']['sha']==c['head'] and bundle['head']['tree']==c['tree'] and prior['head']['sha']==c['parent']
oldJs=next(x for x in prior['head']['files'] if x['name'].endswith('.js'))
newJs=next(x for x in bundle['head']['files'] if x['name'].endswith('.js'))
body=(r/'packages/ui/dist/assets'/newJs['name']).read_bytes()
shortSha=git('rev-parse','--short','HEAD');oldShort=c['parent'][:7]
normalized=body.replace(shortSha.encode('utf-8'),oldShort.encode('utf-8'))
attribution=dict(oldHead=c['parent'],head=c['head'],oldEmbeddedSha=oldShort,newEmbeddedSha=shortSha,occurrences=body.count(shortSha.encode('utf-8')),normalizedBytesEqualPriorHash=hashlib.sha256(normalized).hexdigest()==oldJs['sha256'],normalizedSha256=hashlib.sha256(normalized).hexdigest(),priorJsSha256=oldJs['sha256'],cssIdentical=next(x for x in bundle['head']['files'] if x['name'].endswith('.css'))==next(x for x in prior['head']['files'] if x['name'].endswith('.css')),jsRawByteDelta=newJs['bytes']-oldJs['bytes'],jsGzipByteDelta=newJs['gzipBytes']-oldJs['gzipBytes'],oldJs=oldJs,newJs=newJs,method='Read-only build-SHA normalization; no extra build or perf run')
write(f/'bundle-sha-attribution.json',attribution)
assert attribution['normalizedBytesEqualPriorHash'] and attribution['cssIdentical']
write(f/'bundle-unchanged.json',dict(head=c['head'],parent=c['parent'],testOnly=True,applicationPayloadUnchangedExceptEmbeddedBuildSha=True,rawJsByteDelta=attribution['jsRawByteDelta'],gzipJsByteDelta=attribution['jsGzipByteDelta'],attribution=attribution))
remote=git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture').split()[0]
assert remote in [c['parent'],c['head']];pushed=remote==c['head']
if pushed:
    assert '\nEXIT_CODE 0\n' in (f/'push.txt').read_text(encoding='utf-8')
    write(f/'remote-verification.json',dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),expected=c['head'],actual=remote,force=False,prEdited=False,merged=False))
if not (f/'smoke-artifacts').exists():
    shutil.copytree(r/'test-results',f/'smoke-artifacts',ignore=shutil.ignore_patterns('.playwright-artifacts-*'))
quietWindows=[json.loads(line) for line in (f/'quiet-windows.ndjson').read_text(encoding='utf-8').splitlines()]
acceptedQuietRecords=[x for x in quietWindows if x['operationalQuietWindow']]
assert {x['stage'] for x in acceptedQuietRecords}=={'gates','smoke'}
quietRows='\n'.join(f"|{x['stage']}|{x['recordStartUtc']}|{x['mean']:.6f}%|{x['max']:.6f}%|Free|[{x['record']}](rerun/{x['record']})|" for x in acceptedQuietRecords)
summary=dict(acceptedQuietRecords=acceptedQuietRecords,utc=dt.datetime.now(dt.timezone.utc).isoformat(),**{k:v for k,v in c.items() if k!='utc'},
             gates=logs,singleSpec=dict(passed=10,total=10,exit=0,bothWidths=[1280,1600],beforeCommit=True),
             unit=dict(passed=3701,total=3701,files=177),smoke=dict(passed=469,total=469,duration=match.group(1),firstRun=True),
             bundle=bundle,applicationPayloadUnchangedExceptEmbeddedBuildSha=True,perfRerun=False,pushed=pushed,remote=remote,prEdited=False,merged=False,
             stage='DELIVERED' if pushed else 'checks-passed-awaiting-push')
for file in [p/'DELIVERY.json',p/'status.json',f/'gate-summary.json']:write(file,summary)
rows='\n'.join(f'|{i}|`{cmd}`|0|[{name}.txt](rerun/{name}.txt)|' for i,(name,cmd) in enumerate(commands,1))
push=('Regular fast-forward push completed from `'+c['parent']+'` to `'+c['head']+'`. Remote independently verified. [Push output](rerun/push.txt), [remote verification](rerun/remote-verification.json).') if pushed else 'All local checks passed; authorized regular push pending.'
body=f'''# Mansion R4 — PR #113 CI smoke race, correction 37

**Status: {'DELIVERED' if pushed else 'local checks passed; preparing push'}.** Tested HEAD `{c['head']}`, tree `{c['tree']}`, parent `{c['parent']}`, branch `feat/mansion-furniture`; subject `{c['subject']}`. Builder Codex gpt-6.1-sol xhigh. UTC logs, 2026-12-01. Worktree clean. PR [#113]({c['prUrl']}) is not edited or merged.

Owner (Tân), verbatim: **“Tải artifact trước”**, then **“Duyệt sửa 1 dòng”**. Infrastructure release: **“Chạy lại khi máy rảnh”**. [Release scope and unchanged quiet rule](rerun/release.json). Binding plan `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-7ac90cf.md`, SHA-256 `ce63b7ce882b3160d52f220f4f12b8385ff2d41cc3cf47909cea327c99956d48`.

## Artifact → cause → one-line change

Required quality-gate run 46563989393 at 0163ec5 reported 467/469 smoke. The two furniture cases (1280/1600) timed out at Continue after reload. Builder inspected the Orchestrator's downloaded playwright-failure artifact before editing and copied both raw error contexts and trace.zip files under ci-artifact/. The contexts show Continue disabled and No local checkpoint. [Source/copy hashes](ci-artifact-inventory.json), [trace action attribution](trace-attribution.json).

The 1280 trace reload starts **2.707 ms** after the Save click returns; 1600 starts **2.288 ms** later. saveLocally awaits saveLocalCharacterLife before setting the completion status (TileManagement.svelte:229–236); character-life.spec.ts:281 already waits for the same exact status. The test raced asynchronous persistence. No product change is required.

Exactly one line was inserted after Save locally and before reload:

```ts
{change['insertedLine'].strip()}
```

[Exact committed diff](one-line.patch), [byte-preservation ledger](one-line-change.json), [commit output](commit.txt), [checkpoint](checkpoint.json). Removing this inserted line restores the original file bytes. No other test, product, timeout, retry, skip, catalog, fixture, ruleset or save change.

## Single-spec and exact-head gates

[Single-spec log](single-spec.txt): `CI=1 npm run test:smoke -- tests/e2e/mansion-furniture.spec.ts`, project-equivalent full spec with the standard regression prebuild, **10/10 pass**, exit 0, including real keyboard paths and reload/Continue at both 1280/1600. It ran before commit at parent HEAD with this one candidate line; its header is retained and is not relabeled exact-head. [Retained artifacts](single-spec-artifacts/).

|Order|Command|Exit|Full output|
|---:|---|---:|---|
{rows}

**Exact-head unit: 3,701/3,701 in 177 files. Full CI=1 smoke: 469/469, first run, {match.group(1)}.** No new timeout, skip, worker or retry setting. Every gate/smoke log records command, complete output, UTC start/end, HEAD/tree and exit. [Summary](rerun/gate-summary.json).

[Gates readiness](rerun/gates-environment.txt), [smoke readiness](rerun/smoke-environment.txt), [CPU windows](rerun/quiet-windows.ndjson) and [keep-awake lifecycle](rerun/keep-awake-r4-output.txt) retain CPU samples, top processes and ports 4173/4174 free before execution. Keep-awake released after completion. Readiness records were taken at five-minute intervals under the same mean <=10% / max <=15% five-sample rule, with both ports free. The cumulative waiting budget was 60 minutes across gate/smoke readiness; validation runtime is not waiting time. No parallel build/test/perf workload was started. Retained full-suite artifacts are under rerun/smoke-artifacts/; transient .playwright-artifacts-* files are excluded.

## Unchanged bundle and push

The exact quiet records used to start validation were:

|Phase|Record start UTC|CPU mean|CPU max|Ports 4173/4174|Full record|
|---|---|---:|---:|---|---|
{quietRows}

Gate 7's fresh production build differs from the prior 0163ec5 ledger only in the embedded short Git SHA (7 to 8 characters): JS **{bundle['head']['jsGzipBytes']}** gzip bytes, CSS **{bundle['head']['cssGzipBytes']}**, total **{bundle['head']['totalGzipBytes']}**. CSS is byte-identical. Normalizing the single current JS build-SHA literal to the old literal reproduces the retained prior JS SHA-256 exactly; raw JS grows 1 byte and gzip grows 2 bytes. No application payload or product source changed. [Fresh ledger](rerun/bundle-main-head.json), [unchanged comparison](rerun/bundle-unchanged.json). R-033 and the unchanged 200,000-byte budget retain the prior R4 acceptance; no bundle work. No perf rerun; R-026 unchanged.

{push}

The push triggers PR #113's required CI. This packet records completed local results; it does not claim the new required CI or independent review has passed. PR title/body/settings/reviews and merge are untouched. Claude Tester and Astra round 5 remain the next independent checks under correction 37.

The metadata helper initially compared Windows backslashes with Git POSIX paths after the successful commit; it stopped before generating the gate helpers. Direct git show/numstat independently confirmed exactly one added line. Only evidence path handling was normalized; no spec, commit or gate was retried. [Bookkeeping record](metadata-path-normalization.json). All accepted test/gate runs above have their actual outputs and exits.

Root SHA256SUMS.txt covers this full packet including nested rerun/SHA256SUMS.txt and prior final/SHA256SUMS.txt. Current manifests use LF; text evidence is UTF-8 with exact owner quotes. Source CI zip/context hashes are preserved. The earlier infrastructure HOLD run remains unchanged under final/; before-rerun archives preserve its README/status/manifests. This rerun uses the same head, with no source, test, config, timeout, retry or commit change. Assigned worktree and existing main checkout retained for review; no new environment, install or cleanup, zero bytes reclaimed. Any new CI/review failure requires owner HOLD; a queued message never releases it.

## Correction 37, verbatim

'''
body+='\n'.join('> '+line if line else '>' for line in (p/'correction37-verbatim.md').read_text(encoding='utf-8').strip().splitlines())+'\n'
(p/'README.md').write_text(body,encoding='utf-8',newline='\n')
final_body=re.sub(r'\]\(([^)]+)\)',lambda m:']('+ (m.group(1) if m.group(1).startswith('https://') else (m.group(1)[6:] if m.group(1).startswith('rerun/') else '../'+m.group(1))) +')',body)
(f/'README.md').write_text(final_body,encoding='utf-8',newline='\n')
print(json.dumps(dict(head=c['head'],tree=c['tree'],singleSpec=10,unit=3701,smoke=469,applicationPayloadUnchangedExceptEmbeddedBuildSha=True,pushed=pushed),indent=2))
