from pathlib import Path
import datetime as dt
import hashlib
import json
import re
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
f = Path(__file__).parent
p = f.parent
r = Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
head = '39539437c15fece178b8a20032e6c0cb56d0df97'
tree = 'f82129b478cffad56f2657a56937f4ca8ce68f07'
parent = '781cff895bc0b5aa82571a995e1e41963fc372bb'
subject = 'fix(mansion): resolve R4 round-two review findings'
git = lambda *args: subprocess.check_output(['git', *args], cwd=r, text=True, encoding='utf-8').strip()
sha = lambda path: hashlib.sha256(path.read_bytes()).hexdigest()
load = lambda path: json.loads(path.read_text(encoding='utf-8-sig'))
write = lambda path, value: path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

assert git('rev-parse', 'HEAD') == head
assert git('rev-parse', 'HEAD^{tree}') == tree
assert git('status', '--porcelain') == ''
assert git('log', '-1', '--format=%s') == subject
assert load(f / 'status.json')['stage'] == 'all-gates-and-smoke-passed'
assert 'keep-awake released' in (f / 'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert sha(p / 'HOLD.md') == '8ece4585aa79df7f2238104907e9af1534760f5741866efc127a6da70d80112e'
assert sha(p / 'PERF-HOLD.md') == '4d97792ed14af492acfc78bd441a3babb2c9d0bb6131241b88ca66606cad73b7'
assert (p / 'proof-baseline.json').read_bytes() == (p / 'proof-working.json').read_bytes()
subprocess.run([sys.executable, str(p / 'audit.py')], cwd=r, check=True)

commands = [
    ('gate-1-diff', 'git diff --check origin/main...HEAD'),
    ('gate-2-lint', 'npm run lint'),
    ('gate-3-typecheck', 'npm run typecheck'),
    ('gate-4-architecture', 'npm run check:architecture'),
    ('gate-5-architecture-tests', 'npm run test:architecture'),
    ('gate-6-unit', 'npm test'),
    ('gate-7-build', 'npm run build'),
    ('full-smoke', 'set CI=1&& npm run test:smoke'),
]
logs = {}
for name, command in commands:
    path = f / (name + '.txt')
    text = path.read_text(encoding='utf-8')
    assert text.startswith('UTC ')
    assert '\nHEAD ' + head + '\nTREE ' + tree + '\nCOMMAND ' + command + '\n' in text
    exits = re.findall(r'^EXIT_CODE (\d+)$', text, re.M)
    assert exits == ['0'], (name, exits)
    logs[name] = dict(command=command, exit=0, sha256=sha(path),
                      utcStart=re.search(r'^UTC (.+)$', text, re.M).group(1),
                      utcEnd=re.search(r'^UTC_END (.+)$', text, re.M).group(1))
unit_text = (f / 'gate-6-unit.txt').read_text(encoding='utf-8')
unit = re.search(r'Tests\s+(\d+) passed \((\d+)\)', unit_text)
files = re.search(r'Test Files\s+(\d+) passed \((\d+)\)', unit_text)
assert unit and files
assert unit.groups() == ('3698', '3698') and files.groups() == ('176', '176')
smoke_text = (f / 'full-smoke.txt').read_text(encoding='utf-8')
smoke = re.search(r'^\s*(\d+) passed \(([^\n]+)\)', smoke_text, re.M)
assert smoke and smoke.group(1) == '469', smoke
assert not re.search(r'^\s*\d+ (failed|skipped|did not run)\b', smoke_text, re.M)
bundle = load(f / 'bundle-main-head.json')
assert bundle['head']['sha'] == head and bundle['head']['tree'] == tree
assert bundle['base']['sha'] == '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'
assert bundle['base']['jsGzipBytes'] == 190067 and bundle['base']['cssGzipBytes'] == 8365
remote = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/mansion-furniture').split()
assert remote[0] in (parent, head)
pushed = remote[0] == head
if pushed:
    assert '\nEXIT_CODE 0\n' in (f / 'push.txt').read_text(encoding='utf-8')
    write(f / 'remote-verification.json', dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),
          branch='feat/mansion-furniture', expected=head, actual=remote[0],
          push='regular fast-forward', force=False, prCreated=False, merged=False))

if not (f / 'smoke-artifacts').exists():
    shutil.copytree(r / 'test-results', f / 'smoke-artifacts',
                    ignore=shutil.ignore_patterns('.playwright-artifacts-*'))
summary = dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(), head=head, tree=tree,
               sourceAndTestsEditedThisTurn=False, gates=logs,
               unit=dict(passed=3698, total=3698, files=176),
               smoke=dict(passed=469, total=469, duration=smoke.group(2), firstRun=True,
                          newRetries=False, newTimeouts=False, newSkips=False),
               bundle=bundle, pushed=pushed)
write(f / 'gate-summary.json', summary)
old_delivery = load(p / 'DELIVERY-before-c32.json')
perf = old_delivery['perf']
perf['disposition'] = 'Owner accepted measured values for R4 under correction32; thresholds unchanged; R-026 open'
perf['rerunAfterCorrection32'] = False
delivery = dict(utc=summary['utc'], stage='DELIVERED' if pushed else 'all-gates-and-smoke-passed-awaiting-push',
                head=head, tree=tree, subject=subject, remote=remote[0], checkpointPushed=pushed,
                finalGates=logs, fullSmoke=summary['smoke'], unit=summary['unit'],
                perf=perf, bundle=bundle, behaviorRecordsEqual=24,
                existingExpectationReplacements=False, frozenPinsUnchanged=27,
                noPR=True, noMerge=True, noFurtherBenchmark=True, sourceOrTestEditThisTurn=False)
write(p / 'DELIVERY.json', delivery)
write(f / 'DELIVERY.json', delivery)

old_readme = (p / 'README-before-c32.md').read_text(encoding='utf-8')
finding_start = old_readme.index('## Finding → RED → fix → GREEN')
finding_end = old_readme.index('## Performance — current HOLD')
findings = old_readme[finding_start:finding_end]
correction = (f / 'correction32-verbatim.md').read_text(encoding='utf-8').strip()
assert 'Owner (Tân), verbatim: "Chấp nhận, đi tiếp".' in correction
gate_rows = '\n'.join(f'|{i}|`{command}`|0|[{name}.txt](final/{name}.txt)|'
                      for i, (name, command) in enumerate(commands, 1))
push_result = ('Regular fast-forward push completed from `' + parent + '` to `' + head +
               '`. The remote branch was independently verified with `git ls-remote`. See '
               '[push log](final/push.txt) and [remote verification](final/remote-verification.json).') if pushed else 'All required checks passed; the authorized regular push is pending.'
body = f'''# Mansion R4 — review fix round 2, final delivery

**Status: {'DELIVERED — required checks passed and regular push verified' if pushed else 'required checks passed; preparing regular push'}.** Tested HEAD `{head}`, tree `{tree}`, branch `feat/mansion-furniture`; full subject `{subject}`. Parent `{parent}`. All final checks below ran at this exact clean head. This turn changed only local evidence; no source or test edit and no performance rerun. No PR or merge.

Owner Tân, verbatim: **“Sửa cả 4”** (correction 30), **“Cho sửa thêm”** (correction 31), **“Chấp nhận, đi tiếp”** (correction 32). Binding plan: `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-fbeadc2.md`, SHA-256 `8d8ae69096392246e8201c7e5c23d29e0a0183f019ee62988643ecabd0e21023`. Builder: Codex, gpt-6.1-sol xhigh; 2026-11-30 UTC.

Historical setup and perf HOLD records retain their original bytes in `HOLD.md` and `PERF-HOLD.md`. Their releases are corrections 31 and 32 respectively. `README-before-c32.md`, `DELIVERY-before-c32.json` and `SHA256SUMS-before-c32.txt` preserve the immediately preceding packet. The current result is this README, `DELIVERY.json`, and `final/`.

## Final exact-head gates

|Order|Command|Exit|Full log|
|---:|---|---:|---|
{gate_rows}

Unit: **3,698/3,698 in 176 files**. Full smoke: **469/469**, first run, duration **{smoke.group(2)}**. The smoke shell set `CI=1` before invoking the unmodified full script. No new skip, timeout or retry setting. Every log records command, complete output, UTC start/end, HEAD, tree and exit. [Machine-readable summary](final/gate-summary.json).

Machine readiness is recorded separately before gates and smoke: [gates environment](final/gates-environment.txt), [smoke environment](final/smoke-environment.txt), [accepted CPU windows](final/quiet-windows.ndjson), [keep-awake lifecycle](final/keep-awake-r4-output.txt). Both ports 4173/4174 were free before execution. CPU samples and top processes are retained. Gates ran in order; no parallel build/test/perf workload was started. Keep-awake released after the full suite. Retained Playwright artifacts are copied under `final/smoke-artifacts/` without transient `.playwright-artifacts-*` files.

'''
body += findings
body += f'''## Performance — owner acceptance under correction 32

No new measurement was run after the release. The original raw samples, failed runner exits, pinned rule and fixtures remain unchanged in `perf/`, `pinned/`, `perf-run.txt`, `perf-comparison.txt` and `PERF-HOLD.md`.

|Difficulty|Paired median H−B, ms|Isolated median, ms|Disposition|
|---|---:|---:|---|
|Normal|−0.1725|0.0577|Accepted for R4 by owner|
|Easy|+0.6165|0.0732|Accepted for R4 by owner|

Original thresholds retain their bytes. Normal meets the original paired rule; Easy misses its original median and p95 comparisons; both isolated medians exceed 0.05 ms. These misses are recorded as an accepted R4 exception, not a passing measurement or a new threshold. R-026 stays open. Raw numeric replay previously verified 3,072 paired and 40,000 isolated samples without running the benchmark again; representative End Week artifacts remain byte-identical to round 1.

Binding correction 32, verbatim:

'''
body += '\n'.join('> ' + line if line else '>' for line in correction.splitlines()) + '\n\n'
body += f'''## Bundle against main 3c956f7

Fresh exact-head gate 7 build; default `node:zlib gzipSync` with the same installed build tools for both sources. Source/base asset hashes, Node/zlib versions, raw bytes and gzip bytes are in [bundle comparison](final/bundle-main-head.json) and its [full output](final/bundle-comparison.txt).

|Build|JS gzip bytes|CSS gzip bytes|Total gzip bytes|
|---|---:|---:|---:|
|Main `3c956f7`|{bundle['base']['jsGzipBytes']}|{bundle['base']['cssGzipBytes']}|{bundle['base']['totalGzipBytes']}|
|HEAD `3953943`|{bundle['head']['jsGzipBytes']}|{bundle['head']['cssGzipBytes']}|{bundle['head']['totalGzipBytes']}|
|Delta|{bundle['head']['jsGzipBytes']-bundle['base']['jsGzipBytes']:+d}|{bundle['head']['cssGzipBytes']-bundle['base']['cssGzipBytes']:+d}|{bundle['deltaGzipBytes']:+d}|

The 200,000-byte budget is unchanged. Correction 25 accepts R4's overshoot only; R-033 remains open. No unrelated panel shrinking or code splitting was done.

## Push and handoff

{push_result}

No PR was opened and nothing was merged. Claude Tester and Astra round 3 are the next independent checks under correction 32. Any gate/smoke failure would have caused immediate HOLD; none occurred. Fix rounds under AGENTS.md §4 are exhausted; a later Astra FAIL requires the owner.

Both manifests are current: `final/SHA256SUMS.txt` covers final evidence and raw artifacts; parent `SHA256SUMS.txt` covers the complete fix-r2 packet including that nested manifest. Text evidence is strict UTF-8, with exact Vietnamese quotes verified. [UTF-8 audit](final/utf8-audit.json). No source/catalog/golden/fixture/approved expectation changed in this final turn; the four fixes' scope audit preserves all 27 frozen pins. Later G5 evidence publication on the Orchestrator's docs branch remains governed by AGENTS.md §6; no PR or G5 request is made here.

Assigned worktree and existing main checkout retained for review and owner disposition. No new environment, clone, dependency install or cleanup; 0 bytes reclaimed. A queued message never releases a HOLD.
'''
(p / 'README.md').write_text(body, encoding='utf-8')
# The final directory is self-contained for the current outcome; the finding ledger links to parent raw records.
final_body = body.replace('(final/', '(').replace('`final/', '`').replace('](PERF-HOLD.md)', '](../PERF-HOLD.md)')
title_end = final_body.index('\n')
final_body = (final_body[:title_end] + '\n\nPre-final RED, mutation, behavior and perf records are in the '
              '[complete round-2 packet](../README.md); filenames from those phases below resolve against that parent folder. '
              'Final gate, smoke and bundle links resolve within this folder.\n' + final_body[title_end:])
(f / 'README.md').write_text(final_body, encoding='utf-8')
print(json.dumps(dict(head=head, tree=tree, unit=3698, unitFiles=176, smoke=469,
                      bundle=bundle['head'], pushed=pushed), ensure_ascii=False, indent=2))
