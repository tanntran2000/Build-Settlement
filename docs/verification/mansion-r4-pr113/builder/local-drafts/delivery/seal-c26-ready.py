from pathlib import Path
import json,hashlib,subprocess,datetime
out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery');p=out/'README.md';old=p.read_text(encoding='utf-8');(out/'README-before-c26-ready.md').write_text(old,encoding='utf-8',newline='\n');body=old[old.index('## Approved existing changes, with diffs'):]
header='''# MANSION R4 delivery ledger - correction26 candidate ready

## 1. Checkpoint sequencing clarification

Correction26 released the prior perf HOLD for one optimization round. The authorized implementation and proof are complete. No perf acceptance run or commit has occurred in this round. C26-CHECKPOINT-DECISION.md asks whether a local checkpoint may precede measurement: the pinned runner requires clean git status at lines62/247, while the latest instruction says to commit after perf passes. Recommended A is a local checkpoint of the exact candidate, retaining the unchanged runner; B awaits the Orchestrator WIP execution method. No runner/readiness shim or hidden dirty-state suppression was applied. This is not a new numerical perf miss.

Owner T\u00e2n, verbatim: "Cho t\u1ed1i \u01b0u 1 v\u00f2ng". Binding plan binding-plan-30d047a.md SHA2564b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a, verified. Base HEADd258eb88db2ac589423169f1ec18bf3f8b22cb66/tree3764cd9a418584a7c7665a405f79b854a69d98ad; branchfeat/mansion-furniture. Candidate tree1a44a197a11eb2b9a7fc2c1745cfe40b655b6848, no commit, branch switch, worktree, install or saved cache. Exactly3approved product files and their new R4 test changed; patch/snapshots/hashes in c26-candidate.patch,c26-candidate.json,c26-candidate/.

The dispatch-local plan shares room/recipient sums and final deltas by total hobby matches. Shared functional rows are deduplicated against the sleeping room. Integer/bps math retains one final floor after fit+hobby+cap. Live eligibility and the no-training closing variant prevent stale Yard effects at expiry. Player furniture skill totals compile once too. No behavior, value, random draw, saved field or existing assertion change.

## Correction26 verification

- New prepared-plan case RED on d258eb8; missing npcFurniture function. Final focused suite78/78; lint/core/simulation typecheck exit0. Live-eligibility mutation detected and bytes restored.
- Final frozen candidate full unit3680/3680in172files, exit0, R4.4-c26-frozen-unit.txt. This is candidate validation, not an exact committed-head gate. Candidate source hashes remained fixed during this run.
- Every successful End Week on primary/pace/affordability routes plus2perf fixtures:2162state/report digest records. Baseline and final NDJSON files are byte-identical, SHA2568627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b. c26-final-byte-proof.json records it. The evidence-only command wrapper hashes JSON.stringify(next) and JSON.stringify(report) separately with byte lengths; it does not enter product or benchmark code.
- Primary calibration81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739, pace5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e, affordabilitybe2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4 all keep their full bytes. Calibration18/18, pace6/6 remain green; affordability remains report-only.
- All27frozen pins unchanged. Same pinned runner SHA256c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90, rule/fixtures untouched. No candidate performance claim yet. The previous0.1525ms belongs to d258eb8, not this candidate.

## Prior committed tasks and measurements

R4.1 commit4a02ab3a2a94f03db610ef287815c76b4c2dcf20,3648unit/170files. R4.2 commit7042a4f0ac1ed7abf2064b046204bd22b0acd758,3667unit/171files. R4.3 commit6991b2c1ae9324ffbc46dec17a47149fa71d11ca,3673unit/172files, keyboard2/2at1280/1600 under correction25. R4.4 scripts commitd258eb88db2ac589423169f1ec18bf3f8b22cb66, scorer8/8 and baseline-green refusal controls mutation-proved. RED/GREEN/full command logs and task patches retained. One old law-fixture timeout was retried alone successfully without a test/timeout edit; both logs preserved.

Previous perf HOLD R4.4-PERF-HOLD.md is historical, released by correction26: Normal pooled median+0.4077ms exceeds0.0421bound; Easy blockmedian2.9253exceeds1.5136bound; isolated0.1525ms both vs0.05. Full raw3072paired/40000isolated samples and numerical replay retained. No post-miss benchmark rerun occurred before the correction26 release. R-026 open.

At d258eb8, bundle mainJS190067+CSS8365=198432bytes; headJS196079+CSS8513=204592,delta6160. Correction25 R4-only acceptance and R-033 remain; budget not raised, no unrelated shrink/code split. New candidate exact-head bundle/gates/smoke/push are pending. No PR or merge. v15 remains, no save upgrade.

Scope/evidence: previous approved-scope-audit.json verifies38files and reconstructs10existing tests/helpers; since d258eb8exactly4correction26files change. Full46correction20substitutions+c21/c22extras retained below. Historical HOLDs, raw output and prior README snapshots are preserved. Local evidence is not G5 docs-branch evidence; Orchestrator must commit final exact-head packet on the WP docs branch before G5. Assigned worktree retained, no cleanup,0bytes reclaimed.

'''
p.write_text(header+body,encoding='utf-8',newline='\n')
c=json.loads((out/'c26-candidate.json').read_text(encoding='utf-8'))
for r in c['files']:assert hashlib.sha256(Path(r['path']).read_bytes()).hexdigest()==r['sha256'],r['path']
status={'status':'awaiting-checkpoint-sequencing-clarification','baseHead':'d258eb88db2ac589423169f1ec18bf3f8b22cb66','candidateTree':c['candidateTree'],'fullUnitPassed':3680,'unitFiles':172,'focusedPassed':78,'endWeekDigestRecords':2162,'byteIdenticalToD258':True,'frozenPins':27,'optimizationRound':1,'commitCreated':False,'performanceRun':False,'finalGates':False,'fullSmoke':False,'pushed':False,'pr':False,'merge':False}
(out/'c26-status.json').write_text(json.dumps(status,indent=2)+'\n',encoding='utf-8',newline='\n')
shutil=None
(oldManifest:=out/'SHA256SUMS-before-c26.txt').write_bytes((out/'SHA256SUMS.txt').read_bytes())
textSuffixes={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'};count=0
for q in out.rglob('*'):
 if q.is_file() and q.suffix in textSuffixes:
  s=q.read_bytes().decode('utf-8-sig');assert '\ufffd' not in s,q;assert '\x00' not in s,q;count+=1
assert 'Cho t\u1ed1i \u01b0u 1 v\u00f2ng' in p.read_text(encoding='utf-8')
lines=[hashlib.sha256(q.read_bytes()).hexdigest()+'  '+str(q.relative_to(out)).replace('\\','/') for q in sorted(out.rglob('*')) if q.is_file() and q.name!='SHA256SUMS.txt']
(out/'SHA256SUMS.txt').write_text('\n'.join(lines)+'\n',encoding='utf-8',newline='\n')
for line in lines:
 h,n=line.split('  ',1);assert hashlib.sha256((out/n).read_bytes()).hexdigest()==h,n
print('Sealed',len(lines),'files; UTF8 checked',count,'text files; candidate hashes unchanged')
print('Checkpoint decision SHA256',hashlib.sha256((out/'C26-CHECKPOINT-DECISION.md').read_bytes()).hexdigest())
