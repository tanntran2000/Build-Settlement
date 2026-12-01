# DEPS-01 redo — HOLD

Owner (Tân), verbatim: "Mở PR deps riêng".
Owner (Tân), verbatim, releasing HOLD 1 for one redo: "Cho làm lại".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Local copy SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

Date: 2026-12-01T10:41:13.055Z. Builder: Codex. No delegated tester/reviewer was started in this Builder scope. PR creation belongs to the orchestrator; no PR was opened.

HEAD: 34db76e2e20773d311e8976fbf29a429a62159d4
TREE: 2445212c0a56a456802535ad4970924eebe7891d
BASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9

Branch: chore/deps-01-cross-spawn.
Commit subject: chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m.
HOLD-1 commit retained on local-only hold/deps-01-829e7ef: 829e7efd2e4663736738d94d6421e3179e60b978.
Feature branch feat/mansion-furniture retained unchanged: 4f0c3935e365ab8d3f4ab607bb9719e170807fc7.

## Four committed-result checks

| Check | Observed result | Evidence |
| --- | --- | --- |
| git diff --stat origin/main HEAD | 1 file changed, 3 insertions(+), 3 deletions(-) | 11-committed-stat.txt |
| git diff origin/main HEAD | Only node_modules/cross-spawn version, resolved, integrity change 7.0.6 → 7.1.2; package.json and every other lock entry unchanged | 12-committed-diff.txt; run.cjs semantic/dependency assertions |
| Committed blob line endings | Raw git show Buffer begins 7b 0a ({ followed by LF); zero CR bytes throughout | 13-committed-lf.txt |
| git log -1 --format=%s | Exact required subject | 14-committed-subject.txt |

These four checks ran immediately after commit, before quiet-machine sampling or any gate. The redo used git commit -F commit-message.txt and did not modify or override core.autocrlf or another line-ending setting.

## Setup and audit

The failed commit was preserved locally, the unpushed dependency branch was reset to the exact approved base, and a clean tree was confirmed. The live advisory check returned withdrawn_at null. npm update cross-spawn --package-lock-only --ignore-scripts, npm ci, and npm audit --audit-level=moderate each exited 0. The audit reported "found 0 vulnerabilities". Full outputs: 00–10 .txt records. npm ci emitted the existing esbuild install-script approval warning and exited 0; no approvals or settings were changed.

## Quiet machine, gates and smoke

Quiet records: 2026-12-01T09:15:57.0465716Z: samples [0, 5, 2, 0, 5]%; mean 2.4%; max 5%; ports 4173/4174 free.

Thresholds: five samples, mean ≤10%, maximum ≤15%, both ports free. Unavailable windows are rechecked every five minutes, with HOLD after 60 minutes; the first window was available. A new record is required before smoke if more than five minutes have elapsed. During smoke, Playwright owns both preview ports. Raw records and the exact sampling script are preserved.

| Order | Command | Exit | Full output |
| --- | --- | --- | --- |
| 1 | git diff --check origin/main...HEAD | 0 | gate-1-diff.txt |
| 2 | npm run lint | 0 | gate-2-lint.txt |
| 3 | npm run typecheck | 0 | gate-3-typecheck.txt |
| 4 | npm run check:architecture | 0 | gate-4-architecture.txt |
| 5 | npm run test:architecture | 0 | gate-5-architecture-tests.txt |
| 6 | npm test | 0 | gate-6-unit.txt |
| 7 | npm run build | 0 | gate-7-build.txt |
| smoke | CI=1 npm run test:smoke | 1 | smoke.txt |

Unit total: 3618 passed across 169 files. Architecture test total: 154 passed. Smoke observed progress: 22 passed; 1 reported failure; 0 skipped; 436 not completed out of 459. Full smoke was launched with CI=1 set by the runner's explicit child environment. No test was retried; Playwright's configured retries remain zero. Individual logs begin with exact HEAD/tree and contain full output, UTC start/end and actual exit code. gate-summary.json and gates-and-smoke.txt summarize execution order.

HOLD 2: the Windows System power log records host sleep from 2026-12-01T09:31:50.594393600Z to 2026-12-01T10:38:17.934097100Z, with reason Button or Lid. After resume, test 21 (375px life shell accessibility baseline) reported failure after 1.1 hours. Its raw error-context.md reports "Test timeout of 300000ms exceeded" at locator.evaluate while examining visible life-shell controls. The owned smoke process tree was stopped on detecting that failure. Smoke wrapper exit 1 reflects that stop; the suite did not finish with a natural aggregate summary. host-interruption.txt, HOLD-2.txt, stop-smoke.txt, smoke.txt, and smoke-failure-artifacts/ preserve the evidence, including error-context.md and trace.zip. No retry, baseline build, comparison or push followed the failure.

## Bundle comparison

NOT RUN after HOLD 2. Gate 7 passed and its build output is preserved; no claim that the bundle is unchanged apart from the build SHA literal is made.

The prepared build-baseline.mjs script was not executed. Historical R4 baseline artifacts had different JS/CSS bytes, so they were not used to assert a bundle equivalence verdict. A fresh baseline comparison was planned after smoke to avoid competing with the test workload; HOLD 2 prevented that work.

The gate 7 JS/CSS assets were retained as raw artifacts. compare-bundle.cjs is preserved as prepared, unexecuted measurement code. No extra checkout was created. No validation gate or test was rerun.

| Asset | Base bytes | Head bytes | Base gzip bytes | Head gzip bytes |
| --- | --- | --- | --- | --- |
| Unavailable | — | — | — | — |

## Push and handoff

Push: not yet performed.
The working tree is clean. The assigned worktree is retained for the orchestrator/tester handoff. No new worktree or clone was created. Storage reclaimed: 0 bytes.

Original HOLD-1 files are preserved beside redo/; README-HOLD-1.md and SHA256SUMS-HOLD-1.txt preserve their original index and manifest. All original file hashes were checked before updating this delivery index. The local evidence is prepared for the orchestrator; independent review and committed docs/verification/deps-01-pr<N>/ evidence remain WP step 5 and are required before G5.
