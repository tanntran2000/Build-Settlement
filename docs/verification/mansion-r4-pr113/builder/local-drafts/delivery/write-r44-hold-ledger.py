from pathlib import Path
import subprocess,json,hashlib,datetime
root=Path.cwd();out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery');p=out/'README.md';old=p.read_text(encoding='utf-8');(out/'README-before-r44-perf-hold.md').write_text(old,encoding='utf-8',newline='\n');body=old[old.index('## Approved existing changes, with diffs'):];body=body.replace('current anti-loop HOLD','current performance HOLD')
header='''# MANSION R4 delivery ledger - performance HOLD

## 1. Owner decision

Current HOLD: correction8 paired rule and isolated runMansionWeek limit miss at exact head. See R4.4-PERF-HOLD.md for full numbers and options. Recommended A is one bounded optimization round in the existing furniture effect path with all behavior, catalog values, assertions, fixture bytes and acceptance rules preserved. B retains HOLD for Orchestrator/Reviewer diagnosis. No post-miss product edit, benchmark rerun, final gates, full smoke or push. A queued message does not release this HOLD.

## Exact head and accepted decisions

Branch feat/mansion-furniture. HEAD d258eb88db2ac589423169f1ec18bf3f8b22cb66, tree3764cd9a418584a7c7665a405f79b854a69d98ad. Base3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9, tree2809ad0ecab5d01de194ce1ee618cc97c5558f07. Assigned worktree remains C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 and is clean.

Binding correction25: binding-plan-3d3ab67.md SHA2560f9689ed7c8a1e3268e3571131c3018cc82e025baf423423cc8cf6338daaaddc, verified before work. Owner T\u00e2n, verbatim: "Duy\u1ec7t c\u1ea3 hai". The keyboard HOLD is CLOSED by its one approved round,2/2at1280/1600. Bundle overshoot is ACCEPTED for R4 only; the 200KB budget is unchanged, no unrelated shrinking/code splitting, R-033 open. R-026 stays open. Historical HOLD files/status snapshots are immutable history, not the current state.

## Task ledger

| Task | RED / diagnostic controls | Commit / tree | GREEN / current result |
|---|---|---|---|
|R4.1|R4.1-red.txt:23failed/3codec controls; Pen/zero-growth REDs;5mutations detected/restored|4a02ab3a2a94f03db610ef287815c76b4c2dcf20 / f996f9d0328d6d2c3b22118979c90697001433b3|3648/3648in170files; lint/core+simulation types exit0|
|R4.2|R4.2-red.txt:16failed;19training/departure cases;8mutations|7042a4f0ac1ed7abf2064b046204bd22b0acd758 / a308b7e206130d0bae0ec5373076b6e7d6f09629|3667/3667in171files; lint/core+simulation types exit0|
|R4.3|unit/browser REDs; c23capacity3vs1; c24regen boundary REDs;4mutations|6991b2c1ae9324ffbc46dec17a47149fa71d11ca / 26e6c5a69cc6673d1137e8b4520e9422dc3fd92c|full unit3673/3673in172files; c25keyboard2/2; lint/UI check exit0|
|R4.4|calibration-red.txt4failed/4pass(2new refusal controls); guard-removal mutation detected2fail|d258eb88db2ac589423169f1ec18bf3f8b22cb66 / 3764cd9a418584a7c7665a405f79b854a69d98ad|scorer8/8; calibration18/18; pace6/6; affordability report-only; paired/isolated HOLD; final gates/smoke/push not run|

R4.4 commit records scorer/diagnostic scripts, not gate completion. No PR or merge. No ruleset bump or save upgrade: tile-society-15 remains, portable codec accepts/round-trips the same fixture bytes. Real-codec damaged-state cases and pending-renewal controls are covered in the R4.1/R4.2 tests.

## Calibration, bundle and perf

CALIBRATION-TABLES.md has all18cells and hashes. Good Normal net+4.413476190476 Gold/week vs floor2; Easy+9.864809523810 vs floor6. Average/Bad keep their ranges and prior checks.720raw weekly rows, no retune. The approved R4 output is3,968,316bytes, SHA25681d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739. Its economic/legacy projection equals R3's accepted40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0 exactly; approved new paths and full before/after hashes are in calibration-r3-r4-byte-diff.json.

Money pace6/6passes, W12Normal/W6Easy, byte-identical to accepted R3 SHA2565cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e. Affordability has two Good Normal5percent levy routes for3seeds40weeks: no-spend first2/10Money Planning weeks3/9; purchase route17pieces/46000milli byW40, all skips/reasons/prices/room/slot ids preserved. The 0percent economic routes and room-upgrade policy are unchanged. No conditional outside-allowlist file edited.

bundle-main-head.json: main JS190067+CSS8365=198432gzipbytes; head JS196079+CSS8513=204592; delta6160. Same installed build tools; base source loaded immutably from Git with no checkout/clone/source mutation. Correction25 accepts this R4-only overshoot; no budget reinterpretation.

Perf: one uninstrumented paired/isolated acceptance experiment,3072paired samples and40000isolated samples, against base3c956f7. Normal pooled median H-B+0.4077ms >0.0421bound; Easy Q87.5median block shift2.9253ms >1.5136bound. p95comparisons pass. Isolated median0.1525ms both difficulties >0.05limit. R4.4-perf-paired-isolated.txt exit1. No samples/outliers removed and no threshold changes. Raw replay R4.4-perf-raw-verification.txt exits0 and reproduces every statistic; it does not rerun the benchmark.

Quiet windows before accepted instrumentation and paired execution mean5.6114percent/max12.4570 and mean4.4671/max6.2200. Ports4173/4174free; CPU/top processes, keep-awake and pre-run SHA256s recorded. Earlier nonquiet exploratory profile is retained and explicitly excluded from acceptance. Keep-awake released automatically at HOLD. Fixture bytes match R3, both base/head use real portable codec; isolated resets prove all R4-mutated fields restored. Surrounding profile/raw rows retained separately; no inner-loop percentage attribution is claimed.

## R4.3 keyboard root cause and rerun

On Windows Chromium, arrows on a closed select commit the choice; trailing Enter opened its native popup, so the next Tab dismissed it while keeping select focus. Minimal real-key reproduction distinguishes that sequence from opening Enter/Home/ArrowDown/Enter/Tab, which focuses Move. Researcher independently verified trace/screenshot/reproduction and the existing keyPost helper. The new chooseFirstOption helper is used for destination and Player skill. Every assertion line is unchanged (R4.3-c25-keyboard-change.json); no programmatic focus/selectOption/timeout change. R4.3-c25-keyboard-round.txt records2pass,exit0, screenshots/traces retained.

The c24npcCityPostActive forecast fix remains exact, capacity1unchanged. c23workshop setup is closed, unchanged. Health quote tests cover shipped furniture regen at upkeep due-1/exact/+1 using the same wages, weekly inputs and B1 receipt as End Week. Four UI mutation probes detected/restored.

First R4.3 full unit run had3672pass/1old law-fixture timeout at5371ms vs unchanged5000ms under load. Full-suite retry alone passed3673/3673without a test or timeout edit; both logs retained. This is not a final exact-head unit gate for d258eb8. R4.4 targeted scorer8/8is separately recorded. Final gates1-7and full CI=1smoke at d258eb8are not run due the perf HOLD.

Scope: approved-scope-audit.json reconstructs10existing test/helper files from exact approved replacements, verifies38changed files in scope and all27frozen pins byte-identical. Full existing-test diff: approved-existing-test-diff.patch. All46correction20substitutions plus c21/c22extras remain listed below. R4.4 only appends6new scorer cases; existing assertions untouched.

Owner release decisions, verbatim: "Duy\u1ec7t c\u1ea3 7"(c20), "Duy\u1ec7t s\u1eeda 1 d\u00f2ng"(c21), "Duy\u1ec7t s\u1eeda 2 fixture"(c22), "Cho s\u1eeda th\u00eam 1 v\u00f2ng"(c23), "Cho l\u00e0m ti\u1ebfp"(c24), "Duy\u1ec7t c\u1ea3 hai"(c25).

'''
p.write_text(header+body,encoding='utf-8',newline='\n')
for sha,name in [('6991b2c','R4.3-committed.patch'),('d258eb8','R4.4-scripts-committed.patch')]:
 (out/name).write_bytes(subprocess.check_output(['git','show','--format=fuller','--binary',sha],cwd=root))
head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root).decode().strip();tree=subprocess.check_output(['git','rev-parse','HEAD^{tree}'],cwd=root).decode().strip();assert not subprocess.check_output(['git','status','--porcelain'],cwd=root).strip()
result={'status':'HOLD','reason':'paired and isolated performance miss','utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'head':head,'tree':tree,'base':'3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9','worktreeClean':True,'r43':{'commit':'6991b2c1ae9324ffbc46dec17a47149fa71d11ca','fullUnitPassed':3673,'files':172,'keyboardPassed':2,'uiMutationProbes':4},'r44':{'scorerPassed':8,'primaryCellsPassed':18,'primaryWeeks':720,'moneyPaceCellsPassed':6,'paired':'HOLD','isolatedMedianMs':{'normal':0.1525,'easy':0.1525},'isolatedLimitMs':0.05,'fullUnitAtExactHead':'not run','finalGates':'not run','fullSmoke':'not run'},'bundle':{'mainGzipBytes':198432,'headGzipBytes':204592,'acceptedR4Only':True},'frozenPins':27,'conditionalFilesEdited':False,'rulesetId':'tile-society-15','rulesetBump':False,'saveUpgrade':False,'push':False,'pr':False,'merge':False}
(out/'R4.4-status.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(result,indent=2))
