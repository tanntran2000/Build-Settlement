const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {dir,redo,delivery,head,tree,base,git,header,sha}=require('./run.cjs');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const clean=text=>text.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');
const exists=name=>fs.existsSync(path.join(dir,name));
function historical(at,file,map) {
  for(const line of fs.readFileSync(path.join(at,file),'utf8').trim().split('\n')) {
    const split=line.indexOf('  '), name=line.slice(split+2);
    assert.equal(sha(fs.readFileSync(path.join(at,map[name]||name))),line.slice(0,split),'Historical evidence changed: '+name);
  }
}
historical(delivery,'SHA256SUMS-HOLD-1.txt',{'README.md':'README-HOLD-1.md'});
historical(redo,'SHA256SUMS-HOLD-2.txt',{'README.md':'README-HOLD-2.md'});
historical(delivery,'SHA256SUMS-HOLD-2.txt',{'README.md':'README-HOLD-2.md','redo/README.md':'redo/README-HOLD-2.md','redo/SHA256SUMS.txt':'redo/SHA256SUMS-HOLD-2.txt'});
const smoke=clean(read('smoke.txt'));
const passed=smoke.match(/\b(\d+) passed \(/)?.[1]||String((smoke.match(/^\s*ok\s+\d+\s+\[chromium\]/gm)||[]).length);
const duration=smoke.match(/\b\d+ passed \(([^)]+)\)/)?.[1]||'incomplete';
const skipped=smoke.match(/\b(\d+) skipped\b/)?.[1]||'0';
const failed=(smoke.match(/^\s*[x✘×]\s+\d+\s+\[chromium\]/gm)||[]).length;
const smokeExit=smoke.match(/EXIT CODE: (\d+)/)?.[1]||'running';
const eventData=exists('sleep-resume-events.json')?JSON.parse(read('sleep-resume-events.json')):null;
const bundle=exists('bundle-comparison.json')?JSON.parse(read('bundle-comparison.json')):null;
const window=JSON.parse(read('smoke-window.json'));
const quiet=read('quiet-machine.ndjson').trim().split('\n').map(line=>JSON.parse(line));
const push=exists('push.txt')&&read('push.txt').includes('EXIT CODE: 0');
const hold=exists('HOLD.txt');
const done=exists('validation-passed.json');
const status=hold?'HOLD':push?'Smoke rerun and bundle comparison passed; branch pushed':done?'Validation passed; ready for authorized push':'Run incomplete';
const keeper=JSON.parse(read('keep-awake-ready.json'));
const keeperText=read('keep-awake.txt');
const keeperExit=keeperText.match(/EXIT CODE: (\d+)/)?.[1]||'active';
const content=`# DEPS-01 smoke rerun — ${status}

Owner (Tân), verbatim: "Mở PR deps riêng".
Owner (Tân), verbatim, HOLD 1 release: "Cho làm lại".
Owner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Verified local WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

Date: ${new Date().toISOString()}. Builder: Codex; no delegated tester/reviewer in this scope.

${header()}
Branch: chore/deps-01-cross-spawn. Working tree: ${git('status','--porcelain=v1')===''?'clean':'changed'}.
No new commit, code, lockfile, test, timeout, retry or repository configuration change. Gates 1–7 were retained from the prior exact-head redo, all exit 0; none were rerun. Unit result retained: 3618 tests in 169 files; architecture result retained: 154 tests. Audit retained: exit 0, found 0 vulnerabilities.

## Quiet-machine and owned keep-awake

${quiet.map(row=>`UTC ${row.utc}; five samples [${row.samples.map(sample=>sample.cpu_percent).join(', ')}]%; mean ${row.mean_cpu_percent}%; maximum ${row.max_cpu_percent}%; ports 4173/4174 ${row.listeners_4173_4174.length===0?'free':'occupied'}; ready=${row.ready}.`).join('\n')}

The availability rule is five samples, mean ≤10%, max ≤15%, both ports free. Unavailable windows are rechecked every five minutes, with HOLD after 60 minutes. The first check passed. keep-awake.ps1 holds an owned SetThreadExecutionState request (ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED), with PID ${keeper.pid}, readiness UTC ${keeper.utc}, and heartbeat every ten seconds. No Windows power configuration is changed. Keep-awake final exit: ${keeperExit}. keep-awake.txt preserves every heartbeat and release; keep-awake-ready.json identifies ownership.

## Full smoke rerun and sleep events

| Item | Result |
| --- | --- |
| Command | CI=1 npm run test:smoke |
| Exact head | ${head} |
| Exact tree | ${tree} |
| Start UTC | ${window.start} |
| End UTC | ${window.end||'running'} |
| Actual command exit | ${smokeExit} |
| Passed | ${passed} |
| Reported failures | ${failed} |
| Skipped | ${skipped} |
| Playwright duration | ${duration} |
| Windows sleep/resume events during smoke window | ${eventData?eventData.count:'not recorded'} |

smoke.txt contains the full command output, exact HEAD/tree, explicit CI=1 child environment, UTC start/end and exit code. The collector was intended to read Windows System events: Kernel-Power 42/107/506/507 and Power-Troubleshooter 1. sleep-resume-events.txt preserves the attempted query window and full failure output; no event JSON was produced. This is the one owner-authorized full smoke rerun. No configured test retry or timeout was changed. The failed previous run is preserved separately; its failure is not replaced or relabeled.

HOLD 3: the smoke rerun passed all 459 tests in 42.9 minutes, but the required post-run Windows event collector exited 1. Get-WinEvent reported: "The description string for parameter reference (%1) could not be found" while enumerating System records. sleep-resume-events.txt preserves the complete error and exact query window. No sleep-resume-events.json was produced; absence of sleep/resume events is UNVERIFIED. The runner's error cleanup reached the existing-record guard before any second query could start; sleep-events-error.txt preserves that guard output. No second Windows event query, smoke retry, baseline build, comparison or push was executed after this failure. HOLD.txt preserves the stop condition. keep-awake.txt shows the owned request remained active through the smoke run, then was released with exit 0.

## Bundle comparison

${bundle?bundle.verdict:'NOT RUN after HOLD 3. The main baseline and bundle-comparison scripts were prepared but not executed. No bundle equality verdict is claimed.'}

Prepared measurement (not executed): main reference ${base}, tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07; retained gate-7 production JS/CSS artifacts checked against SHA256SUMS-HOLD-2.txt before comparison; fresh main Git objects through existing checkout filters and the unchanged installed toolchain; output only in this external evidence directory. No checkout or source/config edit was made, and gate 7 was not rerun.

The unexecuted comparison would substitute exactly one build SHA literal per JavaScript file (base → head), and compare CSS/font bytes. build-baseline.mjs and compare-bundle.cjs are preserved as prepared scripts; no baseline output or comparison verdict was produced.

## Push and preservation

Push: ${push?'exit 0, regular explicit dependency-branch refspec; no force. remote-verification.txt confirms the remote head and absence of the local HOLD branch.':'not attempted after HOLD 3'}.
PR: not opened; orchestrator opens it.

HOLD-1 commit remains local on hold/deps-01-829e7ef at 829e7efd2e4663736738d94d6421e3179e60b978. feat/mansion-furniture remains 4f0c3935e365ab8d3f4ab607bb9719e170807fc7. Original HOLD-1 and HOLD-2 evidence was verified against the preserved manifests, with prior READMEs/manifests retained as *-HOLD-1 and *-HOLD-2 snapshots. The prior failed smoke remains at ../smoke.txt and ../smoke-failure-artifacts/.

The assigned worktree is retained for the orchestrator/tester handoff; no new worktree or clone. Storage reclaimed: 0 bytes. Local evidence must later be committed on the WP docs branch under docs/verification/deps-01-pr<N>/ before G5, with independent testing/review and exact-head CI. No G5 or merge action was performed here.

All text is UTF-8; SHA256SUMS.txt is LF-terminated and covers every file in this run except itself. Parent manifests cover the full preserved delivery recursively.
`;
fs.writeFileSync(path.join(dir,'README.md'),content,'utf8');
fs.writeFileSync(path.join(redo,'README.md'),`# DEPS-01 redo — ${status}\n\nOwner (Tân), verbatim: "Mở PR deps riêng"; "Cho làm lại"; "Chạy lại smoke".\n\n${header()}\nLatest authorized result: [smoke-rerun/README.md](smoke-rerun/README.md). Gates 1–7 and the original audit remain the exact-head results from this redo; they were not rerun.\n\nHOLD 2, including the sleep-interrupted smoke, remains in [README-HOLD-2.md](README-HOLD-2.md), HOLD-2.txt, smoke.txt and smoke-failure-artifacts/. SHA256SUMS-HOLD-2.txt preserves its original manifest; its README.md entry refers to README-HOLD-2.md. All its original hashes were checked.\n\nCurrent manifests include this preserved evidence and the smoke-rerun directory. No new commit or source/configuration edit was made.\n`,'utf8');
fs.writeFileSync(path.join(delivery,'README.md'),`# DEPS-01 delivery — ${status}\n\nOwner (Tân), verbatim: "Mở PR deps riêng".\n\nOwner (Tân), verbatim, HOLD 1 release: "Cho làm lại".\n\nOwner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".\n\n${header()}\nLatest result: [redo/smoke-rerun/README.md](redo/smoke-rerun/README.md).\n\nHOLD 1 remains in README-HOLD-1.md, HOLD.txt and its original command/diff records. HOLD 2 remains in README-HOLD-2.md and redo/README-HOLD-2.md, with the interrupted smoke and failure trace preserved. The snapshot manifests retain their original checksums; prior README and redo manifest entries resolve to the correspondingly named HOLD snapshot files. All original evidence was verified before this index was updated.\n\nNo PR opened; no new worktree/clone; storage reclaimed 0 bytes. Current SHA256SUMS.txt covers every delivery file recursively except itself, using UTF-8 and LF.\n`,'utf8');
for(const file of [path.join(dir,'README.md'),path.join(redo,'README.md'),path.join(delivery,'README.md')]) {
  const text=fs.readFileSync(file,'utf8');for(const quote of ['Mở PR deps riêng','Cho làm lại','Chạy lại smoke']) assert(text.includes(quote));
}
function entries(at,prefix='') {return fs.readdirSync(at,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(item=>item.isDirectory()?entries(path.join(at,item.name),prefix+item.name+'/'):[prefix+item.name]);}
const decoder=new TextDecoder('utf-8',{fatal:true});
for(const name of entries(delivery)) if(/\.(txt|json|ndjson|md|cjs|mjs|js|css|html|ps1)$/.test(name)) decoder.decode(fs.readFileSync(path.join(delivery,name)));
function manifest(at) {
  const names=entries(at).filter(name=>name!=='SHA256SUMS.txt');
  const text=names.map(name=>sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n').join('');
  fs.writeFileSync(path.join(at,'SHA256SUMS.txt'),text,'utf8');
  assert(!fs.readFileSync(path.join(at,'SHA256SUMS.txt')).includes(13));
  for(const name of names) assert(text.includes(sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n'));
  return names.length;
}
const counts=[manifest(dir),manifest(redo),manifest(delivery)];
console.log(JSON.stringify({status,head,tree,smokeExit,passed,failed,skipped,duration,sleepEvents:eventData?.count,bundle:bundle?.verdict,push,keepAwakeExit:keeperExit,historicalEvidenceVerified:true,utf8Verified:true,lfManifestsVerified:true,manifestFileCounts:counts},null,2));
