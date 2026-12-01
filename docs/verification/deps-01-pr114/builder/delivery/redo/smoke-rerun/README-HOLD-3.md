# DEPS-01 smoke rerun — HOLD

Owner (Tân), verbatim: "Mở PR deps riêng".
Owner (Tân), verbatim, HOLD 1 release: "Cho làm lại".
Owner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Verified local WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

Date: 2026-12-01T12:00:50.499Z. Builder: Codex; no delegated tester/reviewer in this scope.

HEAD: 34db76e2e20773d311e8976fbf29a429a62159d4
TREE: 2445212c0a56a456802535ad4970924eebe7891d
BASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9

Branch: chore/deps-01-cross-spawn. Working tree: clean.
No new commit, code, lockfile, test, timeout, retry or repository configuration change. Gates 1–7 were retained from the prior exact-head redo, all exit 0; none were rerun. Unit result retained: 3618 tests in 169 files; architecture result retained: 154 tests. Audit retained: exit 0, found 0 vulnerabilities.

## Quiet-machine and owned keep-awake

UTC 2026-12-01T11:16:22.1267630Z; five samples [4, 6, 1, 0, 0]%; mean 2.2%; maximum 6%; ports 4173/4174 free; ready=true.

The availability rule is five samples, mean ≤10%, max ≤15%, both ports free. Unavailable windows are rechecked every five minutes, with HOLD after 60 minutes. The first check passed. keep-awake.ps1 holds an owned SetThreadExecutionState request (ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED), with PID 48536, readiness UTC 2026-12-01T11:16:12.2142682Z, and heartbeat every ten seconds. No Windows power configuration is changed. Keep-awake final exit: 0. keep-awake.txt preserves every heartbeat and release; keep-awake-ready.json identifies ownership.

## Full smoke rerun and sleep events

| Item | Result |
| --- | --- |
| Command | CI=1 npm run test:smoke |
| Exact head | 34db76e2e20773d311e8976fbf29a429a62159d4 |
| Exact tree | 2445212c0a56a456802535ad4970924eebe7891d |
| Start UTC | 2026-12-01T11:16:22.441Z |
| End UTC | 2026-12-01T11:59:27.951Z |
| Actual command exit | 0 |
| Passed | 459 |
| Reported failures | 0 |
| Skipped | 0 |
| Playwright duration | 42.9m |
| Windows sleep/resume events during smoke window | not recorded |

smoke.txt contains the full command output, exact HEAD/tree, explicit CI=1 child environment, UTC start/end and exit code. The collector was intended to read Windows System events: Kernel-Power 42/107/506/507 and Power-Troubleshooter 1. sleep-resume-events.txt preserves the attempted query window and full failure output; no event JSON was produced. This is the one owner-authorized full smoke rerun. No configured test retry or timeout was changed. The failed previous run is preserved separately; its failure is not replaced or relabeled.

HOLD 3: the smoke rerun passed all 459 tests in 42.9 minutes, but the required post-run Windows event collector exited 1. Get-WinEvent reported: "The description string for parameter reference (%1) could not be found" while enumerating System records. sleep-resume-events.txt preserves the complete error and exact query window. No sleep-resume-events.json was produced; absence of sleep/resume events is UNVERIFIED. The runner's error cleanup reached the existing-record guard before any second query could start; sleep-events-error.txt preserves that guard output. No second Windows event query, smoke retry, baseline build, comparison or push was executed after this failure. HOLD.txt preserves the stop condition. keep-awake.txt shows the owned request remained active through the smoke run, then was released with exit 0.

## Bundle comparison

NOT RUN after HOLD 3. The main baseline and bundle-comparison scripts were prepared but not executed. No bundle equality verdict is claimed.

Prepared measurement (not executed): main reference 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9, tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07; retained gate-7 production JS/CSS artifacts checked against SHA256SUMS-HOLD-2.txt before comparison; fresh main Git objects through existing checkout filters and the unchanged installed toolchain; output only in this external evidence directory. No checkout or source/config edit was made, and gate 7 was not rerun.

The unexecuted comparison would substitute exactly one build SHA literal per JavaScript file (base → head), and compare CSS/font bytes. build-baseline.mjs and compare-bundle.cjs are preserved as prepared scripts; no baseline output or comparison verdict was produced.

## Push and preservation

Push: not attempted after HOLD 3.
PR: not opened; orchestrator opens it.

HOLD-1 commit remains local on hold/deps-01-829e7ef at 829e7efd2e4663736738d94d6421e3179e60b978. feat/mansion-furniture remains 4f0c3935e365ab8d3f4ab607bb9719e170807fc7. Original HOLD-1 and HOLD-2 evidence was verified against the preserved manifests, with prior READMEs/manifests retained as *-HOLD-1 and *-HOLD-2 snapshots. The prior failed smoke remains at ../smoke.txt and ../smoke-failure-artifacts/.

The assigned worktree is retained for the orchestrator/tester handoff; no new worktree or clone. Storage reclaimed: 0 bytes. Local evidence must later be committed on the WP docs branch under docs/verification/deps-01-pr<N>/ before G5, with independent testing/review and exact-head CI. No G5 or merge action was performed here.

All text is UTF-8; SHA256SUMS.txt is LF-terminated and covers every file in this run except itself. Parent manifests cover the full preserved delivery recursively.
