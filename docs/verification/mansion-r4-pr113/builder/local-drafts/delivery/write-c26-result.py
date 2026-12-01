from pathlib import Path
import json,subprocess,hashlib,datetime
out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery');d=out/'c26';p=out/'README.md';old=p.read_text(encoding='utf-8');(out/'README-before-c26-perf-result.md').write_text(old,encoding='utf-8',newline='\n');body=old[old.index('## Approved existing changes, with diffs'):]
header='''# MANSION R4 delivery ledger - correction26 performance HOLD

## 1. Required disposition

HOLD at checkpoint9112b09d17d9edc95e788fd7d14ed7afefa0a3b6, tree1a44a197a11eb2b9a7fc2c1745cfe40b655b6848. The one correction26 optimization round is exhausted; both paired and isolated criteria still miss. See c26/PERF-HOLD.md for full tables/raw paths. No further product/test edit, benchmark rerun, final gates, full smoke or push follows the result. No additional round or threshold change is proposed. Owner/Orchestrator disposition is pending; a queued message does not release this HOLD.

Owner T\u00e2n, verbatim: "Cho t\u1ed1i \u01b0u 1 v\u00f2ng". Binding correction26 plan binding-plan-30d047a.md SHA2564b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a. The Orchestrator later approved Option A checkpoint sequencing as a clarification, not a plan change or another optimization round. C26-CHECKPOINT-DECISION.md is historical and resolved. Commit message: perf(simulation): share mansion furniture sums per room. Approved candidate patch SHA25690e401edbfb929fd975b9ec5dc344db1494b110f33b11c7769e7d878aae2b0d2. Tree matches exactly, worktree clean, branchfeat/mansion-furniture.

## Current performance result

One unchanged pinned-runner acceptance experiment ran at9112b09against base3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9/tree2809ad0ecab5d01de194ce1ee618cc97c5558f07. Runner SHA256c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90, rule86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36 and both fixtures unchanged.16alternating blocks per difficulty,24samples per side/block,3072paired samples;20000isolated samples after16000warmups per difficulty. No outliers or samples removed, no rule/threshold change.

| Difficulty | Pooled median H-B / bound ms | Q87.5median block / control bound ms | Isolated median / limit ms | Result |
|---|---|---|---|---|
|Normal|+0.3874 /0.3222|1.6206 /1.1278|0.0637 /0.05|HOLD|
|Easy|+0.2086 /0.0121|0.7162 /0.4647|0.0656 /0.05|HOLD|

Both p95 comparisons pass. Isolated minima0.0600/0.0621also exceed0.05. The previous d258eb8isolated median0.1525ms is a separate historical measurement. New surrounding stage profile includes quote preparation as well as the item/training context, B1 receipt and report assembly; it is not a causal decomposition of H-B. R-026 stays open.

Raw samples/full precision: c26/perf/measurement/. Profile: c26/perf/instrumentation-quiet/. c26/R4.4-perf-paired-isolated.txt exits1. c26/R4.4-c26-raw-verification.txt exits0 and replays all3072paired,40000isolated and512retained profile rows; no benchmark rerun. Environment/quiet windows recorded at c26/: CPU before instrumentation mean2.6516percent/max5.0455; before paired mean2.3501/max3.1007. Ports4173/4174free; keep-awake enabled and released automatically on HOLD. Clean-worktree assertions passed at runner start/end.

## Correction26 behavior proof and tests

The dispatch-local plan shares room/recipient sums and capped final deltas by total hobby match count. Shared functional rows are deduplicated against the sleeping room. Integer/bps math retains one final floor after fit+hobby+cap. Live eligibility plus a precomputed no-training variant prevents stale Yard effects at expiry. Player furniture skill totals compile once. Exactly3approved product files and their new R4 test changed; no saved field/cache, random draw, value, rule or existing assertion change.

- Final frozen candidate full unit3680/3680in172files, exit0 (R4.4-c26-frozen-unit.txt). Focused78/78, lint/core/simulation typecheck exit0. These preceded the checkpoint and match its exact approved tree; final committed-head gates have not run.
- New prepared-plan RED on d258eb8; missing npcFurniture function. Live-eligibility mutation detected by full-NPC equality and source restored. Prior R4.1/R4.2/R4.3 diagnostic mutation proofs are retained.
-2162successful End Week state/report digest records, byte-identical to d258eb8on primary/pace/affordability routes and2real-codec perf fixtures. Baseline/final NDJSON SHA2568627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b. See c26-final-byte-proof.json and proof-c26.mjs.
- Fresh representative base/head reports and state hashes from the new perf experiment are byte-identical to the previous d258eb8experiment. c26/byte-proof-at-checkpoint.json records their full hashes.
- All27frozen pins remain byte-identical; approved-scope-audit.json verifies38total files in scope and reconstructs10existing tests/helpers. Since d258eb8exactly4correction26files changed. No conditional outside-allowlist file edited. No ruleset bump/save upgrade, tile-society-15 remains.

## Calibration and earlier task ledger

Calibration artifacts retain full bytes: primary81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739, pace5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e, affordabilitybe2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4. Primary18/18cells,720weeks; Good Normal+4.413476190476, Good Easy+9.864809523810Gold/week; Average/Bad inside ranges. Pace6/6, W12Normal/W6Easy. Report-only no-spend first2/10Money at PlanningW3/W9; purchase route17pieces/46Money atW40for each seed. No retune, all rows/skips/prices/room/slot ids retained in raw JSON and CALIBRATION-TABLES.md.

|Task|Commit|RED and GREEN|
|---|---|---|
|R4.1|4a02ab3a2a94f03db610ef287815c76b4c2dcf20|RED23fail/3codec controls plus later REDs;5mutations; full3648unit/170files|
|R4.2|7042a4f0ac1ed7abf2064b046204bd22b0acd758|RED16fail;19training/departure cases,8mutations; full3667unit/171files|
|R4.3|6991b2c1ae9324ffbc46dec17a47149fa71d11ca|UI/keyboard REDs; capacity1fix; regen boundaries;4mutations; full3673unit/172files; keyboard2/2at1280/1600|
|R4.4 scripts|d258eb88db2ac589423169f1ec18bf3f8b22cb66|scorer RED4fail/4pass(2baseline-green refusal controls), mutation detected; scorer8/8; calibration18/18pace6/6; first perf HOLD|
|R4.4 c26 checkpoint|9112b09d17d9edc95e788fd7d14ed7afefa0a3b6|new RED/mutation; full3680unit/172files; byte-equivalence2162records; perf HOLD, one round exhausted|

An early R4.3 law-fixture timeout was retried alone successfully without a test/timeout edit; both logs retained. Correction25 keyboard root cause and its exact preserved assertions are documented in C26-CHECKPOINT-DECISION.md references and R4.3-c25-native-select-diagnosis.json. Historical HOLDs/READMEs/status snapshots remain history, not current state.

## Remaining delivery

Final quiet gates1-7/full CI=1smoke, checkpoint bundle build and push have not run because perf missed. The last bundle observation belongs to d258eb8: main198432gzipbytes, head204592. It is not relabeled as9112b09. Correction25's R4-only bundle exception and R-033 remain; budget not raised and no unrelated shrink/code split. No PR/merge. Worktree retained for disposition, no new worktree/clone/install/cleanup,0bytes reclaimed. Final G5 evidence still must be committed on the WP docs branch by the Orchestrator before G5.

'''
p.write_text(header+body,encoding='utf-8',newline='\n')
head=subprocess.check_output(['git','rev-parse','HEAD']).decode().strip();tree=subprocess.check_output(['git','rev-parse','HEAD^{tree}']).decode().strip();assert head=='9112b09d17d9edc95e788fd7d14ed7afefa0a3b6';assert tree=='1a44a197a11eb2b9a7fc2c1745cfe40b655b6848';assert not subprocess.check_output(['git','status','--porcelain']).strip()
(out/'c26-checkpoint-committed.patch').write_bytes(subprocess.check_output(['git','show','--format=fuller','--binary','HEAD']))
proof=[]
for difficulty in ['normal','easy']:
 oldBytes=(out/f'perf/measurement/{difficulty}-paired-representative.json').read_bytes();newBytes=(d/f'perf/measurement/{difficulty}-paired-representative.json').read_bytes();assert oldBytes==newBytes
 proof.append({'difficulty':difficulty,'representativeBytesIdentical':True,'sha256':hashlib.sha256(newBytes).hexdigest()})
(d/'byte-proof-at-checkpoint.json').write_text(json.dumps({'head':head,'tree':tree,'endWeekRecords':2162,'digestFileSha256':'8627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b','perfRepresentatives':proof},indent=2)+'\n',encoding='utf-8',newline='\n')
(out/'c26-status-before-checkpoint.json').write_bytes((out/'c26-status.json').read_bytes())
status={'status':'HOLD','reason':'paired and isolated perf still miss after the one authorized optimization round','utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'head':head,'tree':tree,'worktreeClean':True,'optimizationRounds':1,'runnerUnchanged':True,'fullUnitCandidate':{'passed':3680,'files':172},'byteIdenticalEndWeekRecords':2162,'frozenPinsUnchanged':27,'pairedMet':False,'isolated':{'normalMedianMs':0.0637,'easyMedianMs':0.0656,'medianLimitMs':0.05,'met':False},'finalGates':'not run','fullSmoke':'not run','bundleAtCheckpoint':'not run','push':False,'pr':False,'merge':False,'furtherProductEdits':False,'benchmarkRerun':False}
(out/'c26-status.json').write_text(json.dumps(status,indent=2)+'\n',encoding='utf-8',newline='\n');print(json.dumps(status,indent=2))
