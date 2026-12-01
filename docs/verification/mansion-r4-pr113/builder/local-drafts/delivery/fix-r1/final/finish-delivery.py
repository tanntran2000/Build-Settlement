from pathlib import Path
import datetime as dt
import hashlib
import json
import re
import shutil
import subprocess
import sys
sys.stdout.reconfigure(encoding='utf-8')
p=Path(__file__).parent.parent
f=p/'final'
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
identity=json.loads((p/'reword-identity.json').read_text(encoding='utf-8'))
head=identity['after']['head'];tree=identity['after']['tree']
git=lambda *args:subprocess.check_output(['git',*args],cwd=r,text=True,encoding='utf-8').strip()
def write(path,value):path.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
assert head=='781cff895bc0b5aa82571a995e1e41963fc372bb'
assert tree==identity['before']['tree']=='ec67509af2477b8109bfdc4621877559249e2e76'
assert git('rev-parse','HEAD')==head and git('rev-parse','HEAD^{tree}')==tree and git('status','--porcelain')==''
assert git('show','-s','--format=%s','HEAD')=='fix(mansion): resolve R4 round-one review findings'
status=json.loads((f/'status.json').read_text(encoding='utf-8-sig'))
assert status['stage']=='all-gates-and-smoke-passed' and status['head']==head and status['tree']==tree
subprocess.run([sys.executable,str(p/'audit.py')],cwd=r,check=True)
commands=[('gate-1-diff','git diff --check origin/main...HEAD'),('gate-2-lint','npm run lint'),('gate-3-typecheck','npm run typecheck'),('gate-4-architecture','npm run check:architecture'),('gate-5-architecture-tests','npm run test:architecture'),('gate-6-unit','npm test'),('gate-7-build','npm run build'),('full-smoke','set CI=1&& npm run test:smoke')]
rows=[]
for name,command in commands:
 path=f/(name+'.txt');text=path.read_text(encoding='utf-8')
 assert 'HEAD '+head+'\n' in text and 'TREE '+tree+'\n' in text
 assert 'COMMAND '+command+'\n' in text and '\nEXIT_CODE 0\n' in text and 'UTC_END ' in text
 rows.append(dict(name=name,command=command,exitCode=0,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),log=str(path)))
clean=lambda text:re.sub(r'\x1b\[[0-9;]*m','',text)
unit=clean((f/'gate-6-unit.txt').read_text(encoding='utf-8'))
assert re.search(r'Test Files\s+174 passed \(174\)',unit)
assert re.search(r'Tests\s+3688 passed \(3688\)',unit)
smoke=clean((f/'full-smoke.txt').read_text(encoding='utf-8'))
smoke_total=int(re.search(r'^\s*(\d+) passed \(',smoke,re.M).group(1));assert smoke_total==469
write(f/'gate-summary.json',dict(head=head,tree=tree,unitTests=3688,unitFiles=174,smokeTests=smoke_total,gates=rows))
shutil.copytree(r/'test-results',f/'smoke-artifacts',dirs_exist_ok=True,ignore=shutil.ignore_patterns('.playwright-artifacts-*'))
bundle=json.loads((f/'bundle-main-head.json').read_text(encoding='utf-8'))
assert bundle['head']['sha']==head and bundle['head']['tree']==tree
assert bundle['base']['totalGzipBytes']==198432
windows=[json.loads(line) for line in (f/'quiet-windows.ndjson').read_text(encoding='utf-8').splitlines()]
quiet={s:next(x for x in windows if x['stage']==s and x['operationalQuietWindow']) for s in ['gates','smoke']}
remote=None
if '--pushed' in sys.argv:
 remote=git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture')
 assert remote.split()==[head,'refs/heads/feat/mansion-furniture']
 assert '\nEXIT_CODE 0\n' in (f/'push.txt').read_text(encoding='utf-8')
 write(f/'remote-verification.json',dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),head=head,remote=remote,matches=True))
stage='complete-pushed' if remote else 'gates-passed-awaiting-push'
write(p/'DELIVERY.json',dict(stage=stage,utc=dt.datetime.now(dt.timezone.utc).isoformat(),head=head,tree=tree,measuredHead=identity['before']['head'],treeUnchanged=True,branch='feat/mansion-furniture',remote=remote,unitTests=3688,unitFiles=174,smokeTests=smoke_total,gateExits=[0]*8,performanceDisposition='Correction29 accepts recorded 8f0e27e measurement; no threshold change, rerun or further optimization; R-026 open',noPR=True,noMerge=True))
write(p/'correction29-disposition.json',dict(bindingPlan='../../binding-plan-41b9267.md',sha256='9651fdcbf1b2b7fe97b3ce6d1ae08f7f26d5152e3cbb43309db38dbfe9a28819',owner='Tân',quote='Chấp nhận, đi tiếp',historicalHoldReleased=True,measuredHead=identity['before']['head'],testedHead=head,tree=tree,performanceRerun=False,thresholdChanged=False))
old=(p/'README-before-c29.md').read_text(encoding='utf-8-sig')
ledger=old[old.index('## Finding → RED → fix → GREEN'):old.index('## Performance HOLD')]
ledger=ledger.replace('The final committed patch is `review-fixes.patch`; the commit log is `commit.txt`, message `fix(mansion): resolve R4 round-one review findings`.', 'The final source patch is `review-fixes.patch`. The original `commit.txt` recorded the truncated subject `fix(mansion):`; `reword-c29.txt` and `reword-identity.json` record the correction29 reword to the complete subject with the same tree.')
b=bundle['head'];a=bundle['base']
push=('Pushed `feat/mansion-furniture` to origin; remote verified equal to the tested head. `final/push.txt` exits0.' if remote else 'All local final checks completed; authorized regular push remains.')
intro=f'''# Mansion R4 — Astra round1 fix delivery, correction29

Current status: **{stage}**. Tested HEAD `{head}`, tree `{tree}`, branch `feat/mansion-furniture`; clean worktree. {push} No PR or merge. Builder/tester: Codex, gpt-6.1-sol xhigh;2026-11-30 UTC.

Owner Tân, verbatim: correction28 **“Sửa cả 10”**; correction29 **“Chấp nhận, đi tiếp”**. Latest binding plan `../../binding-plan-41b9267.md`, SHA256 `9651fdcbf1b2b7fe97b3ce6d1ae08f7f26d5152e3cbb43309db38dbfe9a28819`. Prior plan `../../binding-plan-baef18a.md` SHA256 `b1624955737eef75e32ea67d506298e39d23847f3208bea2aa8dd2e4d31618eb`; Astra round1 review `../../astra-review/astra-round1.md` SHA256 `82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96`.

## Reword and performance disposition

The local unpushed commit `{identity['before']['head']}` had subject `fix(mansion):`. Correction29 reworded it via a UTF-8 message file to `{head}`, subject **`fix(mansion): resolve R4 round-one review findings`**. Both commits have exactly tree `{tree}`. `reword-identity.json` and `reword-c29.txt` record both identities, actual subject text and exit0. No product/test change accompanied the reword.

The performance HOLD in `HOLD.md` is historical and **released by correction29**. That original file and `perf-disposition.json` retain their bytes and original verdicts. The owner accepts the measured values at8f0e27e for R4; no threshold changes, no perf rerun, no further optimization. R-026 stays open. The same source tree is tested below at the reworded head.

| Difficulty | Paired median H−B ms | Isolated median ms | Disposition |
|---|---:|---:|---|
|Normal|+1.1536|0.0617|Recorded shift accepted by correction29|
|Easy|+0.4425|0.0655|Recorded shift accepted by correction29|

The unchanged original correction8 paired rule misses Normal and passes Easy; both p95 comparisons pass. Isolated medians remain above the original0.05ms limit. These measurements are not relabeled PASS. Original runner exit1 and correction28 comparison exit1 remain in `perf-run.txt`/`perf-comparison.txt`. `raw-verification.txt` exits0, replaying3072paired and40000isolated samples without running a benchmark. All raw values, full precision, fixtures, runner and rule are retained under `perf/` and `pinned/`; predeclared inputs are in `perf-predeclared.json`.

## Exact-head gates and full smoke

Gates1–7 ran in order at `{head}`/`{tree}`, followed by full smoke with CI=1 set in the same shell. Every log has command, full output, UTC start/end, tested HEAD/tree and exit0. No filter, retry, worker, timeout, threshold or assertion change was made for the final run.

| Gate | Command | Result | Full output |
|---|---|---|---|
|1|`git diff --check origin/main...HEAD`|PASS|[gate1](final/gate-1-diff.txt)|
|2|`npm run lint`|PASS|[gate2](final/gate-2-lint.txt)|
|3|`npm run typecheck`|PASS|[gate3](final/gate-3-typecheck.txt)|
|4|`npm run check:architecture`|PASS|[gate4](final/gate-4-architecture.txt)|
|5|`npm run test:architecture`|PASS|[gate5](final/gate-5-architecture-tests.txt)|
|6|`npm test`|3688/3688in174files|[gate6](final/gate-6-unit.txt)|
|7|`npm run build`|PASS|[gate7](final/gate-7-build.txt)|
|Smoke|`CI=1 npm run test:smoke`|{smoke_total}/{smoke_total}, one worker, no retries|[full smoke](final/full-smoke.txt)|

`final/gate-summary.json` records all eight exits/hashes. CPU mean/max before gates: {quiet['gates']['mean']:.6f}%/{quiet['gates']['max']:.6f}%; before smoke: {quiet['smoke']['mean']:.6f}%/{quiet['smoke']['max']:.6f}%. Full CPU samples/top processes,4173/4174free and keep-awake state/PID appear in `final/gates-environment.txt`, `final/smoke-environment.txt` and `final/quiet-windows.ndjson`. Keep-awake released after checks. The source was asserted clean before each stage and at completion. `final/smoke-artifacts/` retains raw test artifacts, including the1280/1600Mansion captures.

## Exact-head bundle

Gate7 produced the head artifacts. Base3c956f7assets were built earlier directly from Git sources using the same installed tools, without another checkout/clone/install. Compression: Nodev24.19.0, zlib1.3.2.1-motley-3246f1b, gzipSync default options, JS+CSS only. See `final/bundle-main-head.json` for all asset hashes/bytes and `final/bundle-comparison.txt` for command/output/exit0.

| Gzip bytes | main3c956f7 | tested head | Delta |
|---|---:|---:|---:|
|JS|{a['jsGzipBytes']}|{b['jsGzipBytes']}|{b['jsGzipBytes']-a['jsGzipBytes']:+}|
|CSS|{a['cssGzipBytes']}|{b['cssGzipBytes']}|{b['cssGzipBytes']-a['cssGzipBytes']:+}|
|Total|{a['totalGzipBytes']}|{b['totalGzipBytes']}|{bundle['deltaGzipBytes']:+}|

The unchanged budget is200000bytes. Correction25 accepts the R4-only overshoot; R-033 stays open. No unrelated bundle shrink or code split. The earlier `candidate-bundle-observation.json` stays labeled as a pre-commit candidate observation.

'''
ending='''
## Retained evidence and environments

All original REDs, setup corrections, mutation probes, candidate checks and the released performance HOLD remain as history. `README-before-c29.md`, `DELIVERY-before-c29.json`, original `status.json` and original `utf8-verification.json` describe that earlier checkpoint. The authoritative current state is this README, `DELIVERY.json`, `correction29-disposition.json` and `final/status.json`. No historical result is relabeled as a final-head run. The parent delivery packet describes9112b09; this nested packet independently records the review fix.

Source scope remains15paths under F1–F10; no existing assertion/catalog/golden/save fixture change and all27frozen pins retain raw hashes (`scope-audit.json`). No ruleset/save upgrade, saved cache/field or random draw. The previous calibration artifacts and row-level results remain unchanged in the parent delivery:18/18cells, Good Normal+4.413476190476Gold/week and Good Easy+9.864809523810, Average/Bad inside ranges. This message-only release did not rerun calibration or performance.

The assigned worktree and existing main checkout remain for Claude Tester/Astra round2 handoff; no new worktree/clone/install/cleanup;0bytes reclaimed. No PR/merge. Independent review and later G5 docs-branch evidence publication remain with the Orchestrator under AGENTS6. `SHA256SUMS.txt` covers every file in this fix packet except itself; `final/utf8-verification.json` records strict UTF-8 verification and exact Vietnamese owner quotes.
'''
(p/'README.md').write_text(intro+ledger+ending,encoding='utf-8',newline='\n')
print(stage)
