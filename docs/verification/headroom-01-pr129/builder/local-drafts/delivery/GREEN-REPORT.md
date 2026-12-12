# HEADROOM-01 — GREEN report

Builder: **gpt-6.1-sol / xhigh**. Runs: **2026-12-11–12 UTC**. **Current status: Correction 7 / PR #129 follow-up verified locally and pushed.**

Latest pushed/tested head: **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**; tree **fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69**; branch **feat/headroom-01-report-on-demand**. Separate commit: `test(e2e): wait for the lazy report before reading it`. Exactly **2 test files / 3 additions / 0 deletions**, on retained parent **637e91d8433e29313df9f696353fa4f7f7f8ccea**. Owner: “Thêm file 12, chờ báo cáo hiện (Recommended)”. No product, existing assertion, timeout or threshold change.

Latest results: **153/153 targeted browser cases**, typecheck **0 errors / 0 warnings**, **3876/3876 unit tests in 188 files** in both precommit and exact-head runs, **154/154 architecture tests**, gates **1–7 all exit 0**, full CI smoke **504/504 passed (47.7 m)**. Normal push and live remote equality check passed; post-push measurement verified a clean worktree. First download at the pushed head: **189023 B gzip**, saving **11100 B** from base **200123 B**, headroom **10977 B** under **200000 B**.

[PR #129](https://github.com/tanntran2000/Build-Settlement/pull/129) is open at this new head. One post-push PR-state read reports **quality-gate pending**, **claude-review success**, no failed checks and zero unresolved threads. Required CI success and Claude Tester/Astra round 2 are not claimed. No new PR, merge, force push, amendment, rebase, reset, stash or test rerun. The complete Correction 7 addendum is at the end; all Correction 6 summaries below are historical.

Final pushed/tested head: **637e91d8433e29313df9f696353fa4f7f7f8ccea**; tree **02249d80bf3a28c91fc25aeaf55378b56f9d09d9**; base **ca6afd9410df451b68a6904d62a14ff9e5c6b85d**; branch **feat/headroom-01-report-on-demand**. Parent implementation **380834ddfa930a41d5e0c0cd98a13a03daa2b3ea** is retained. The follow-up has exactly one deletion in TileManagement.svelte, with the restored body verified byte for byte against base. Owner decision: “A2: focusLifeReport về đúng code cũ (Recommended)”.

Final results: **168/168 targeted browser cases**, typecheck **0 errors / 0 warnings**, **3876/3876 unit tests in 188 files** in both precommit and exact-head runs, **154/154 architecture tests**, gates **1–7 all exit 0**, full CI smoke **504/504 passed (47.2 m)**. Normal push and live remote-head equality check both passed. Worktree was clean at the post-push measurement. No PR or merge was performed.

First download measured again through the runner after push at that same head: **189032 B gzip**, saving **11091 B** from base **200123 B**, with **10968 B** headroom under **200000 B**. Raw data: [first-download-green4-pushed-head.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-green4-pushed-head.json). See the final Correction 6 table below for every phase and UTC duration. Earlier stopped/pending statements and prior measurements are preserved as historical records, superseded by this summary and Correction 6.

Owner Tân released HOLD 3 with “Đếm 'không tải lại' (Recommended)”. The retained HOLD is now `runner/HOLD-3-green-h005-count-released.txt`. Binding WP c6435e6 SHA-256: `b5761ba8efb4337a6514337dc2fa6f37e0fc0346abcf19e11ccd10c5ad781c79`.

The following original sections preserve earlier HOLD findings as history. The Correction 4–5 continuations below supersede their stopped/pending status, old test hash and old measurements.

## Binding and owner release

WP: binding-wp-a17d396.md, SHA-256 `35fdb0ff5774d090d58708ecd7e1747f7a1ca4195c2821ff4d8fd7a8ba320be7`; §4 and Corrections 1–3 read fully. Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; unchanged 11-path config SHA-256 `d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45`.

Owner Tân, verbatim, Corrections 1–3 and this release:

- “Cho làm tiếp, sửa nháp gọn hơn (Recommended)”
- “Chuyển luôn signedMilli (Recommended)”
- “Giữ locked, chỉ bỏ onnextweek (Recommended)”
- “Thêm 3 file, chỉ đổi chỗ tìm nút (Recommended)”
- “Sửa hợp đồng test trước”
- “Focus chỉ ở 1280px (Recommended)”
- “Mở HOLD, đọc file trực tiếp (Recommended)”
- “Cho dùng Get-Content (Recommended)”
- “Cho làm GREEN (Recommended)”

Base and unchanged HEAD: `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`. Committed tree remains `5ee600386e3f92b593e396980b17987d97cb63dc`; the implementation is uncommitted. Branch: `feat/headroom-01-report-on-demand`. The accepted RED SHA remains `f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984`.

## Failing phase and exact result

`run:green-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line` ran 9 tests: **8 passed, 1 failed (35.2 s)**. Child exit **1**, runner exit **1**. The runner wrote `delivery/runner/HOLD.txt`; it is retained without renaming. No retry, assertion edit, timeout change or further runner command followed.

Only H005 failed, at the first request-count assertion after the exact failure alert was found:

```text
a report file that fails to load logs once and leaves next week saving and End Week usable
Error: expect(received).toBe(expected) // Object.is equality
Expected: 1
Received: 2
first-download.spec.ts:128:26
expect(reportRequests).toBe(1);
```

The real-codec fixture, Autosave-off step, engine End Week oracle, UI End Week, visible reports destination and exact `Could not load this panel.` alert all got past their assertions. H005's later focus, next-week, save, one-log-entry and second-End-Week assertions were not reached and are not claimed as passing. Two report JS requests were observed; the layer issuing the second request has not been established. No investigation or mutation probe was run after the HOLD.

Passing cases: H001 budget/chunk lists; H002 startup control; H003 first-open report load; H004 Mansion-failure control; H006–H009 all four 1280 × 900 held-load focus cases. The success and rejected-load body-focus tests both passed without a body exception in product code.

Raw log: [green-first-download.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/green-first-download.txt). Runner HOLD: [HOLD.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/HOLD.txt). The failure log names the retained error context and trace under the assigned worktree's `test-results/first-download-a-report-fi-0abfd--saving-and-End-Week-usable-chromium/` directory.

## First-download measurement status

Base: **200,123 B gzip**, independently recorded in RED and Claude's dry-run. Step 0 draft: 188,892 B; that is a historical draft measurement, not a claimed current result.

The current H001 **passed** its exact default-gzip `< 200000` assertion, eight lazy own-file checks, absence-from-first-download checks and two eager-screen checks. The current exact gzip annotation was not emitted by the prescribed line reporter. No JSON rerun or separate size measurement was made after the failing phase. Therefore the precise current size and delta from 200,123 B remain **not captured**, rather than inferred from rounded Vite output.

The successful build emits separate `SoloWeekReport-DV6Lg-ux.js` and `SoloWeekReport-WaDJP6zV.css` assets. The cap remains `200_000`; no threshold was changed.

## Runner phases completed

All listed phases use the shared runner/config. Every bounded write phase completed before testing; no script, runner or config file was created or modified. Product writes used source from the authorized literal reads, preserving actual CRLF bytes. New report-labels.ts was created with the file-edit tool.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| `run:green-start-status` | 0 | 0 | Only the accepted RED test was modified at entry |
| `run:green-write-lazy-panel` | 0 | 0 | Added the report loader |
| `run:green-write-letters-1` through `-7` | 0 each | 0 each | Moved definitions; imported them back |
| `run:green-write-solo-1` through `-7` | 0 each | 0 each | Removed callback/button and two dead selectors |
| `run:green-write-shell-1` through `-8` | 0 each | 0 each | Import path only |
| `run:green-write-npc-panel-1` through `-3` | 0 each | 0 each | Import path only |
| `run:green-write-tile-1` through `-8` | 0 each | 0 each | Lazy mount, eager control, cached result and focus guards |
| `run:green-write-ledger-1` through `-4` | 0 each | 0 each | Four receiver-only replacements |
| `run:green-write-items-1` through `-7` | 0 each | 0 each | One receiver-only replacement |
| `run:green-write-mansion-needs-1` through `-2` | 0 each | 0 each | One receiver-only replacement |
| `run:green-prebuild-diff` | 0 | 0 | Captured product and locator diffs |
| `run:green-build` | 0 | 0 | Passed; 15:02:03.830–15:02:40.212 UTC, 36.382 s |
| `run:green-first-download` | 1 | 1 | HOLD; 15:03:03.650–15:03:42.459 UTC, 38.809 s child wall time |

The nine remaining targeted suites, GREEN typecheck, whole unit suite, commit, tested-head update, quiet, gates, full smoke and push are **not run**. Unit total: N/A. Smoke total: N/A. Pushed remote head: **none**. No commit, push, PR or merge; no stash.

## File scope, diff counts and byte audit

All 11 paths are in the approved allowlist. The counts below are derived from the retained prebuild diff, the accepted RED numstat and the new file's 16 lines; a further Git numstat command was not issued after the HOLD. Net line changes agree with the actual before/after LF counts.

| Path | Added / removed | Change | CR / LF before → after |
|---|---:|---|---|
| packages/ui/src/lazy-panel.ts | 1 / 0 | One SoloWeekReport lazy export | 39 / 39 → 40 / 40 |
| packages/ui/src/TileManagement.svelte | 29 / 7 | Report mount/focus/load and eager footer | 364 / 364 → 386 / 386 |
| packages/ui/src/SoloWeekReport.svelte | 0 / 4 | Callback, button and two unused CSS lines removed; locked retained | 201 / 201 → 197 / 197 |
| packages/ui/src/report-letters.ts | 1 / 15 | Move definitions and import shared ones | 303 / 303 → 289 / 289 |
| packages/ui/src/report-labels.ts | 16 / 0 | New exact approved module | absent → 0 / 16 |
| packages/ui/src/CharacterLifeShell.svelte | 1 / 1 | Import path only | 302 / 302 → 302 / 302 |
| packages/ui/src/NpcActionsPanel.svelte | 1 / 1 | Import path only | 79 / 79 → 79 / 79 |
| tests/e2e/first-download.spec.ts | 168 / 9 | Accepted RED; unchanged in GREEN | 0 / 97 → 0 / 256 in RED; unchanged in GREEN |
| tests/e2e/ledger.spec.ts | 4 / 4 | Plan next week and last-child locator receivers only | 164 / 164 → 164 / 164 |
| tests/e2e/items.spec.ts | 1 / 1 | Plan next week locator receiver only | 248 / 248 → 248 / 248 |
| tests/e2e/mansion-needs.spec.ts | 1 / 1 | Plan next week locator receiver only | 0 / 82 → 0 / 82 |
| Total | **223 / 43** | 11 paths including accepted RED | No line-ending conversion |

Actual post-write literal raw reads verified all 11 files: no BOM, no Unicode replacement character, and the CR/LF counts above. Read-only hash checks before the build verified these exact after-images:

| File | SHA-256 |
|---|---|
| report-labels.ts | `fb5ebd4c483c056a85fa6603186ab559680c6e25f6dbf08fde58eeec0c0ef933` |
| ledger.spec.ts | `37e02cfbd76e95aa8ddacd9666e646ec15ac299cd287fd9c3626ec3d37e406be` |
| items.spec.ts | `6535b04b03ba49e53af361d3bcfd0ac36553763b1ed11d6f9843e5f719ad574a` |
| mansion-needs.spec.ts | `770c872106f172e0128444493011b83ef595c7138709b68ca0afe40d480f1431` |
| first-download.spec.ts | `f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984` |

All three locator-file hashes and the labels-module hash match the Step 0 approved after-images. The RED hash matches Claude's acceptance. No post-HOLD product or test edit was made.

## Moved-code evidence

`report-letters.ts` loses its private signedMilli body, HomeRobberyReport type import, private robberyOutcomeText, homeRobberyReportText body and the two interaction maps. Its renderers retain their existing code. The one added import is:

```ts
import { homeRobberyReportText, INTERACTION_LABELS, INTERACTION_OUTCOMES, signedMilli } from './report-labels.js';
```

`report-labels.ts` contains the exact preserved Step 0 module (hash above):

```ts
import type { HomeRobberyReport } from '@haven/core';
import { formatMilli } from './milli-format.js';

export function signedMilli(amount: number): string {
  return amount === 0 ? '0' : `${amount > 0 ? '+' : '−'}${formatMilli(Math.abs(amount))}`;
}

const robberyOutcomeText = { pay: 'Paid', 'chase-success': 'Chase succeeded', 'chase-failure': 'Chase failed', 'let-go': 'Let go' } as const;
export function homeRobberyReportText(robbery: Readonly<HomeRobberyReport>): string {
  if (robbery.outcome === 'pending') return 'Awaiting answer · ' + formatMilli(robbery.excessMilli) + ' Money at risk';
  return robberyOutcomeText[robbery.outcome] + ' · ' + signedMilli(-robbery.lossMilli) + ' Money · ' +
    formatMilli(robbery.excessMilli) + ' Money at risk';
}

export const INTERACTION_LABELS = { talk: 'Talk', gift: 'Gift', date: 'Date', intimacy: 'Intimacy', praise: 'Praise', discipline: 'Discipline', orderRest: 'Order rest', request: 'Request', training: 'Training' } as const;
export const INTERACTION_OUTCOMES = { done: 'Done', refused: 'Refused', refusalAccepted: 'Refusal accepted', forced: 'Forced', forceFailed: 'Force failed' } as const;
```

The eager Shell/NpcActionsPanel import paths change to report-labels; no other line changes there. TileManagement imports homeRobberyReportText from the same small module. Its report-specific loader facade returns one retained promise, including rejection, and shares it with LazyPanel. The generic lazyPanel implementation is unchanged except for the new export. The observed two requests in H005 still need investigation; a retained JavaScript promise is not claimed as proof of one network request.

The eager footer retains `ledger-wax`, `aria-disabled={!locked}`, the exact label and `event.detail < 2`. The retained lazy report keeps locked for its previous-report display. Focus waits for the shared load and tick, then checks exact saved-element equality plus destination, revision, report and active-window state; the Information heading branch remains eager. All four new focus cases passed, but the remaining navigation, report-order and accessibility regressions remain unrun because of the HOLD.

## Correction 4 — resumed GREEN

Owner Tân, verbatim: “Đếm 'không tải lại' (Recommended)”. Claude established from the H005 trace that the two aborted requests are one load attempt: Vite's modulepreload and subsequent import hit the aborted route 27 ms apart. This is the WP Correction 4 diagnosis, not a second independently executed probe by the Builder.

Only H005 changed in the accepted RED file:

```diff
-  expect(reportRequests).toBe(1);
+  const firstLoadRequests = reportRequests;
+  expect(firstLoadRequests).toBeGreaterThan(0);
   // ... unchanged next-week, full-state, explicit-save and log assertions ...
-  expect(reportRequests).toBe(1);
+  expect(reportRequests).toBe(firstLoadRequests);
```

H006–H009 keep their exact `toBe(1)` request checks. No product edit accompanies this release. The test has 0 CR / 257 LF, no BOM; before SHA-256 `f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984`, after SHA-256 **`23b9a2f689ba57a70b42845885d470d3e45604b665803e3b9fcd6fce91ef03e3`**.

| New phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| `run:green2-first-download` | 0 | 0 | **9 passed (34.0 s)**; 15:14:46.616–15:15:24.179 UTC child wall time |
| `run:green2-measure` | 0 | 0 | Exact built first download **189,013 B gzip**; 15:15:46.584–15:15:46.742 UTC |
| `run:green2-ledger` | 0 | 0 | **8/8 passed (1.2 m)**; 15:16:05.148–15:17:18.644 UTC |
| `run:green2-items` | 0 | 0 | **20/20 passed (1.6 m)**; 15:17:29.509–15:19:05.598 UTC |
| `run:green2-mansion-needs` | 0 | 0 | **7/7 passed (21.6 s)**; 15:19:15.719–15:19:39.670 UTC |
| `run:green2-home-robbery` | 1 | 1 | **6 passed / 2 failed (1.1 m)**; 15:20:06.852–15:21:15.219 UTC; HOLD |

Measurement method exactly follows first-download.spec.ts: linked module scripts, modulepreloads and stylesheets from built index.html; default gzipSync separately per asset; sum the resulting lengths. The runner phase records the inline measurement code and full raw output. Raw JSON is [first-download-green2.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-green2.json).

| Linked asset | Raw bytes | Gzip bytes | SHA-256 |
|---|---:|---:|---|
| assets/index-7sx7q9xL.js | 567858 | 183148 | `9408d66607ef085f23b508a948a85bb5f638fc5480a8b61356138c6de5a81fa0` |
| assets/index-DoJjWli4.css | 28059 | 5865 | `c8543e24310ecc21a4598969ef4c64614b12c1a594262fd93c8f1bff94b94f5f` |
| Total | 595917 | **189013** | Saving **11110 B** from base 200123; headroom **10987 B** under 200000 |

The current implementation is 121 B gzip larger than the Step 0 structural draft (188892) because the final load/focus plumbing is included. This is a new direct built-file measurement; the old HOLD statement that the exact size was uncaptured is superseded.

## Historical HOLD 4 — home-robbery focus regression

The runner failed at `run:green2-home-robbery`, child **1**, runner **1**, and wrote a new `runner/HOLD.txt`. The Builder stopped immediately: no retry, no further runner command, no product/test edit and no test timeout or assertion change. Only this evidence report was updated after the failure.

Two existing, unchanged cases fail:

- `renders and answers the normal home robbery at 1280`
- `renders and answers the easy home robbery at 1600`

Both reach the same exact assertion at `tests/e2e/home-robbery.spec.ts:63:57` after the exact paid-row and Money-balance assertions passed:

```text
Error: expect(locator).toBeFocused() failed
Locator: locator('#life-reports-heading')
Expected: focused
Received: inactive
Timeout: 5000ms
await expect(page.locator('#life-reports-heading')).toBeFocused();
```

The other six home-robbery cases pass. This is a default focus assertion failure, not a whole-test timeout. The full log and trace/error-context paths are in [green2-home-robbery.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/green2-home-robbery.txt). The active HOLD is [HOLD.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/HOLD.txt).

Code-based hypothesis for Claude to check: the existing ANSWER_ROBBERY path calls focusLifeReport; its non-Information branch now calls the guarded focusLoadedReport even after the report is already loaded. A successful robbery answer removes the card control that held focus, so exact saved-element equality may cancel the existing eager recovery focus. Step 0 required preserving that eager path. No post-HOLD trace inspection, probe or fix was performed, so this remains a hypothesis rather than a verified cause.

Current completed browser totals for this continuation: **50 passed / 2 failed in 52 cases**, across first-download (9/9), ledger (8/8), items (20/20), Mansion Needs (7/7) and home robbery (6/8). The remaining targeted suites — household, navigation, navigation accessibility, autosave and error log — are **not run**. GREEN typecheck and whole unit suite: **not run**. Quiet, gates, full smoke, commit and push: **not run**. Unit and smoke totals: N/A. Pushed remote head: **none**.

HEAD remains `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`; the approved implementation and test correction remain uncommitted on `feat/headroom-01-report-on-demand`. The commit message is prepared in `delivery/commit-green-message.txt` with all owner quotes, but was not used. No tested-head update was made. The corrected test hash remains `23b9a2f689ba57a70b42845885d470d3e45604b665803e3b9fcd6fce91ef03e3` (0 CR / 257 LF, no BOM).

Correction 4 adds one line to the historical diff-count table: the first-download test now has 169 insertions / 9 deletions against base, and the derived overall count is 224 / 43 across the same 11 paths. These are derived from the previously captured diff plus the exact authorized one-line net change; no new numstat command was run after this HOLD. The exact current first-download measurement remains **189013 B**, saving **11110 B**, with **10987 B** of headroom.

## Correction 5 — robbery focus release

Owner Tân, verbatim: “Dừng, xem lại toàn bộ”; then “A đi”. Binding WP 17e0fcb SHA-256 `2ee4d975447faee7b3ff50f87e5f7cfc6f71c10bf21d65556f84334777a09488`, read fully; runner/config hashes unchanged. HOLD 4 is preserved as `runner/HOLD-4-green-robbery-focus-released.txt`.

Claude confirmed the cause in the code: Pay removes its focused control, so routing the existing robbery-answer focus through saved-element equality prevents recovery focus. The Builder made only the authorized function replacement in TileManagement.svelte; no test edit. The final three body lines below are the base behavior byte for byte:

```ts
  async function focusLifeReport(): Promise<void> {
    if (activeWindow !== 'information' && !reportOpened) { await focusLoadedReport(); return; }
    await tick();
    const id = activeWindow === 'information' ? 'life-window-heading' : 'life-reports-heading';
    document.getElementById(id)?.focus();
  }
```

The held-load focus helper and its exact saved-element/destination/revision/report checks are unchanged. Actual TileManagement bytes remain CRLF: 386 CR / 386 LF before this correction, 387 CR / 387 LF after, no BOM. The accepted test hash remains `23b9a2f689ba57a70b42845885d470d3e45604b665803e3b9fcd6fce91ef03e3`. All eight `run:green3-write-focus-1` through `-8` bounded write phases exited child/runner 0/0. The commit message now includes both new owner quotes.

| Correction 5 phase | Child exit | Runner exit | Result / UTC child start–end |
|---|---:|---:|---|
| `run:green3-build` | 0 | 0 | Passed; 15:28:42.438–15:29:27.221 UTC |
| `run:green3-home-robbery` | 0 | 0 | **8/8 passed (1.0 m)**; 15:29:33.639–15:30:37.665 UTC |
| `run:green3-first-download` | 0 | 0 | **9/9 passed (32.1 s)**; 15:30:43.460–15:31:19.587 UTC |
| `run:green3-measure` | 0 | 0 | **189045 B gzip**; 15:31:49.372–15:31:49.489 UTC |
| `run:green3-household` | 0 | 0 | **2/2 passed (27.7 s)**; 15:32:00.455–15:32:31.868 UTC |
| `run:green3-navigation` | 0 | 0 | **67/67 passed (7.2 m)**; 15:32:47.770–15:40:00.652 UTC |
| `run:green3-accessibility` | 0 | 0 | **16/16 passed (12.3 m)**; 15:40:17.460–15:52:37.891 UTC |
| `run:green3-autosave` | 0 | 0 | **4/4 passed (19.5 s)**; 15:52:47.624–15:53:09.988 UTC |
| `run:green3-error-log` | 0 | 0 | **11/11 passed (37.2 s)**; 15:53:21.071–15:54:00.569 UTC |
| `run:green3-ledger` | 0 | 0 | **8/8 passed (1.1 m)**; 15:54:18.763–15:55:29.046 UTC |
| `run:green3-items` | 0 | 0 | **20/20 passed (1.3 m)**; 15:55:35.252–15:56:57.422 UTC |
| `run:green3-mansion-needs` | 0 | 0 | **7/7 passed (24.4 s)**; 15:57:06.255–15:57:33.195 UTC |
| `run:green3-typecheck` | 0 | 0 | Passed; svelte-check **0 errors / 0 warnings**; 15:58:14.500–15:58:59.457 UTC |
| `run:green3-unit-all` | 0 | 0 | **3876 tests / 188 files passed**, Vitest duration **119.03 s**; 16:00:42.980–16:02:43.854 UTC |
| `commit:green` | 0 each | 0 | Commit created and clean worktree verified; 16:03:05.713–16:03:09.960 UTC phase |
| `run:green3-diff-stat` | 0 | 0 | Exact committed numstat captured; 16:03:25.947–16:03:26.053 UTC |

Both former robbery focus failures now pass with the existing tests unchanged. The first-download suite also passes all four held-load focus cases, log-once/recovery and chunk/budget checks after the focus correction.

TileManagement.svelte after Correction 5 SHA-256: `6cba1e451c812eeeb92dba5c7c4a6d926d5af0a58271b2bb81a397c0b5ed075c`.

Current measurement supersedes green2's 189013 B: **189045 B gzip** = JS **183180** + CSS **5865**. Saving from base **200123** is **11078 B**; headroom under **200000** is **10955 B**. Raw output/code is in `runner/green3-measure.txt`, with JSON in [first-download-green3.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-green3.json).

| Linked asset | Raw bytes | Gzip bytes | SHA-256 |
|---|---:|---:|---|
| assets/index-Dnv4ykBR.js | 567921 | 183180 | `da432b1fb9d058cfc7c4af69922619e1e728240bbee78e0c5fbc06f1a91a1ba6` |
| assets/index-DoJjWli4.css | 28059 | 5865 | `c8543e24310ecc21a4598969ef4c64614b12c1a594262fd93c8f1bff94b94f5f` |

## Committed implementation and exact-head gates

Precommit checks at the final implementation: **152/152 targeted browser cases**, typecheck with **0 errors / 0 warnings**, and **3876/3876 unit tests in 188 files**. The runner committed all and only the 11 allowlisted paths, then verified the worktree clean. It automatically wrote `delivery/runner/tested-head.json`, which was read back:

```json
{
  "head": "380834ddfa930a41d5e0c0cd98a13a03daa2b3ea",
  "tree": "f9e6a5deef837b033763e0dc09e670b52bc8946f",
  "base": "ca6afd9410df451b68a6904d62a14ff9e5c6b85d",
  "branch": "feat/headroom-01-report-on-demand"
}
```

Commit subject: `feat(ui): load the week report on first open`. The message is `delivery/commit-green-message.txt`, with the complete owner-quote list including Correction 5's “Dừng, xem lại toàn bộ” and “A đi”. Its literal UTF-8 readback was checked; no BOM, CR or replacement character.

Exact `git diff --numstat ca6afd9410df451b68a6904d62a14ff9e5c6b85d HEAD` (this supersedes the historical derived counts):

| Path | Added | Removed |
|---|---:|---:|
| packages/ui/src/CharacterLifeShell.svelte | 1 | 1 |
| packages/ui/src/NpcActionsPanel.svelte | 1 | 1 |
| packages/ui/src/SoloWeekReport.svelte | 0 | 4 |
| packages/ui/src/TileManagement.svelte | 28 | 5 |
| packages/ui/src/lazy-panel.ts | 1 | 0 |
| packages/ui/src/report-labels.ts | 16 | 0 |
| packages/ui/src/report-letters.ts | 1 | 15 |
| tests/e2e/first-download.spec.ts | 169 | 9 |
| tests/e2e/items.spec.ts | 1 | 1 |
| tests/e2e/ledger.spec.ts | 4 | 4 |
| tests/e2e/mansion-needs.spec.ts | 1 | 1 |
| Total, 11 files | **223** | **41** |

Exact-head quiet passed on round 3. Round 1 samples 4,33,38,33,12 (mean 24.0%, max 38%) and round 2 samples 2,63,0,10,32 (mean 21.4%, max 63%) were busy; both ports were free throughout. The unchanged runner waited its standard five-minute intervals. Round 3 samples **8,5,0,0,4**, mean **3.4%**, max **8%**, ports 4173/4174 free: **PASS**, child samples all 0 / runner 0. Phase UTC **16:03:37.451–16:14:01.446**. This is one quiet phase with scheduled rounds, not a failing phase or a retry.

Gates 1–7 **all passed** at the tested head, child exits **0,0,0,0,0,0,0**, runner **0**. Phase UTC **16:14:12.902–16:18:34.604**; exact head and clean worktree were checked before and after. Full raw output: `runner/green3-gates.txt`.

| Gate | Command | Child exit | Result / UTC child start–end |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | Clean; 16:14:13.086–16:14:13.148 |
| 2 | npm run lint | 0 | eslint --max-warnings=0; 16:14:13.148–16:14:35.837 |
| 3 | npm run typecheck | 0 | 0 Svelte errors/warnings; 16:14:35.843–16:15:16.964 |
| 4 | npm run check:architecture | 0 | No violations/cycles/errors; 16:15:16.965–16:15:25.564 |
| 5 | npm run test:architecture | 0 | **154/154**; 16:15:25.565–16:16:08.485 |
| 6 | npm test | 0 | **3876/3876 in 188 files**, 114.88 s Vitest; 16:16:08.486–16:18:05.050 |
| 7 | npm run build | 0 | Passed; 16:18:05.051–16:18:34.376 |

The new gate build was measured directly through `run:green3-measure-head`, child/runner **0/0**, UTC **16:18:58.446–16:18:58.619**. This supersedes precommit build numbers: **189048 B gzip**, saving **11075 B** from base 200123 and leaving **10952 B** under 200000. It is tied to head `380834ddfa930a41d5e0c0cd98a13a03daa2b3ea` / tree `f9e6a5deef837b033763e0dc09e670b52bc8946f`. Raw JSON: [first-download-tested-head.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-tested-head.json).

| Exact-head linked asset | Raw bytes | Default gzip bytes | SHA-256 |
|---|---:|---:|---|
| assets/index-DoJjWli4.css | 28059 | 5865 | `c8543e24310ecc21a4598969ef4c64614b12c1a594262fd93c8f1bff94b94f5f` |
| assets/index-DpSbPXco.js | 567921 | 183183 | `be6f7c071a382c5e0c5776e4991cbab6ce50b6d2d517dd53434d0f0d1435eaa3` |

Full `CI=1 npm run test:smoke` finished under `smoke:green3-smoke` with **503 passed / 1 failed (50.8 m)**, child **1**, runner **1**. The runner wrote a new `runner/HOLD.txt`. The Builder stopped immediately, without a retry, test/source edit or further runner command. Push was **not run**.

## Historical HOLD 5 — Mansion first-open Report focus

The one failing existing case is:

```text
[chromium] tests/e2e/mansion-rooms.spec.ts:63:1
imports a real v14 file at the title and opens the existing Report from the Throne Room

Error: expect(locator).toBeFocused() failed
Locator: locator('#life-reports-heading')
Expected: focused
Received: inactive
Timeout: 5000ms

tests/e2e/mansion-rooms.spec.ts:73:55
await expect(page.locator('#life-reports-heading')).toBeFocused();
```

The keyboard activation of the Throne Room's Open Report control and the immediately preceding assertion that `#life-nav-report` has `aria-current="page"` passed. The later exported ruleset assertion at line 74 was not reached. This is a default 5-second focus assertion failure, not a whole-test timeout. The existing test was not edited and is outside the 11-path allowlist.

Hypothesis for Claude to verify from the retained trace: unlike the Report navigation control, the Mansion Open Report opener is inside the City destination. Switching destinations may hide that focused opener before the guarded first-load continuation checks exact equality. No post-HOLD trace inspection or probe was run, so the active-element transition is not claimed as independently verified. No body exception or other fix was added.

Raw full log: [green3-smoke.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/green3-smoke.txt). Active runner HOLD: [HOLD.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/HOLD.txt). The log names the retained error context and trace under `test-results/mansion-rooms-imports-a-re-7fd6a-Report-from-the-Throne-Room-chromium/` in the assigned worktree.

Smoke phase UTC start **2026-12-11T16:19:32.991Z**, child start **16:19:33.169**, child end **17:10:34.109**, HOLD recorded **17:10:34.128**. Phase wall duration **3061.137 s**; Playwright reports **50.8 m**. The command includes the existing pretest regression build; the exact-head production measurement above was taken from the gate-built production files. The runner verified tested head/tree and clean worktree at smoke startup. Its post-smoke head/clean check is not reached when the child fails. No source/test edit was made during or after smoke.

## Historical Correction 5 handoff table

| Phase | Child exit | Runner exit | Observed result |
|---|---:|---:|---|
| green3-build | 0 | 0 | Passed |
| green3-home-robbery | 0 | 0 | 8/8 passed |
| green3-first-download | 0 | 0 | 9/9 passed |
| green3-measure | 0 | 0 | Precommit measurement 189045 B |
| green3-household | 0 | 0 | 2/2 passed |
| green3-navigation | 0 | 0 | 67/67 passed |
| green3-accessibility | 0 | 0 | 16/16 passed |
| green3-autosave | 0 | 0 | 4/4 passed |
| green3-error-log | 0 | 0 | 11/11 passed |
| green3-ledger | 0 | 0 | 8/8 passed |
| green3-items | 0 | 0 | 20/20 passed |
| green3-mansion-needs | 0 | 0 | 7/7 passed |
| green3-typecheck | 0 | 0 | 0 errors / 0 warnings |
| green3-unit-all | 0 | 0 | 3876 tests / 188 files passed |
| commit:green | 0 each | 0 | 380834ddfa930a41d5e0c0cd98a13a03daa2b3ea; clean after commit |
| green3-diff-stat | 0 | 0 | 11 files, 223 insertions / 41 deletions |
| quiet:green3-quiet | 0 each | 0 | Passed round 3; 3.4% mean / 8% max; ports free |
| gates:green3-gates | 0 × 7 | 0 | All seven passed; 3876 units / 188 files; 154 architecture tests |
| green3-measure-head | 0 | 0 | Exact-head **189048 B gzip** |
| smoke:green3-smoke | 1 | 1 | **503 passed / 1 failed — HOLD** |
| push | — | — | Not run |

Final measured saving: **11075 B** from base 200123; remaining headroom **10952 B** below 200000. Targeted browser total **152/152**; exact-head unit total **3876/3876 in 188 files**; architecture tests **154/154**; full smoke **503/504**. No skip, retry or timeout change. Committed tested head is **380834ddfa930a41d5e0c0cd98a13a03daa2b3ea**, tree **f9e6a5deef837b033763e0dc09e670b52bc8946f**, branch **feat/headroom-01-report-on-demand**. Pushed remote head: **none**. No PR or merge. A new owner release is required before any further attempt.

## Correction 6 — exact base focus restoration

Owner Tân, verbatim, 2026-12-12: “A2: focusLifeReport về đúng code cũ (Recommended)”. Binding WP b7e9701 SHA-256 `c7b15eeddf9d5302d36dcf76b4dba539e79ee0d67ed9a5832d2f96b7ce12f27a`, read fully; runner/config hashes remain unchanged. HOLD 5 is retained as `runner/HOLD-5-green-open-report-focus-released.txt`. Original commit `380834ddfa930a41d5e0c0cd98a13a03daa2b3ea` is retained; no amend, reset or rebase.

Only this line was deleted from TileManagement.svelte inside focusLifeReport; no other source or test edit:

```diff
-    if (activeWindow !== 'information' && !reportOpened) { await focusLoadedReport(); return; }
```

The function is now the original base body:

```ts
  async function focusLifeReport(): Promise<void> {
    await tick();
    const id = activeWindow === 'information' ? 'life-window-heading' : 'life-reports-heading';
    document.getElementById(id)?.focus();
  }
```

`run:green4-focus-base` independently compared the supplied current body from a literal raw read to `git show ca6afd9:packages/ui/src/TileManagement.svelte`. Both Git-normalized bytes and original CRLF checkout bytes matched exactly. Base body: **156 bytes**, raw current body with original CRLF: **159 bytes**, canonical SHA-256 **`967380983edb5fa7fc405c90459816e6554f7929d87f1f4ec9e969a285f2c05e`**. It also asserted HEAD remains the original commit, exact numstat `0 / 1` for TileManagement.svelte, and no other changed path. Raw data: [focus-base-equality-green4.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/focus-base-equality-green4.json).

Physical file format remains CRLF: **387 CR / 387 LF → 386 CR / 386 LF**, no BOM. All eight `green4-write-focus-1` through `-8` bounded write phases exited child/runner 0/0. `run:green4-status0` was empty at the original commit before the edit. `run:green4-focus-base` exited child/runner **0/0**, UTC **2026-12-12T00:48:11.677–00:48:13.170**. `run:green4-build` passed, child/runner **0/0**, UTC **00:48:45.920–00:49:24.942**.

Read-only recovery after the context handoff: polling the old build session returned `Unknown process id 2662`, with no file change. Under the approved one-retry rule, the Builder checked the saved log path with Test-Path and read green4-build.txt literally. It records exit 0 and phase completion. The build command was not rerun and its label was not reused. This is the only own-tool recovery in this continuation.

| Correction 6 phase | Child exit | Runner exit | Result / UTC child start–end |
|---|---:|---:|---|
| green4-build | 0 | 0 | Passed; 00:48:45.920–00:49:24.942 |
| green4-mansion-rooms | 0 | 0 | **16/16 passed (56.7 s)**; 00:51:22.432–00:52:22.734 |
| green4-home-robbery | 0 | 0 | **8/8 passed (49.4 s)**; 00:52:28.685–00:53:21.256 |
| green4-first-download | 0 | 0 | **9/9 passed (32.2 s)**; 00:53:26.788–00:54:02.588 |
| green4-navigation | 0 | 0 | **67/67 passed (7.6 m)**; 00:54:08.736–01:01:46.240 |
| green4-accessibility | 0 | 0 | **16/16 passed (13.5 m)**; 01:01:52.931–01:15:29.499 |
| green4-household | 0 | 0 | **2/2 passed (30.2 s)**; 01:15:36.515–01:16:10.594 |
| green4-ledger | 0 | 0 | **8/8 passed (1.1 m)**; 01:16:16.074–01:17:25.846 |
| green4-items | 0 | 0 | **20/20 passed (1.5 m)**; 01:17:32.846–01:19:09.456 |
| green4-mansion-needs | 0 | 0 | **7/7 passed (23.3 s)**; 01:19:15.264–01:19:41.917 |
| green4-autosave | 0 | 0 | **4/4 passed (19.9 s)**; 01:19:47.292–01:20:10.659 |
| green4-error-log | 0 | 0 | **11/11 passed (41.7 s)**; 01:20:16.861–01:21:01.835 |
| green4-typecheck | 0 | 0 | Passed; **0 Svelte errors / 0 warnings**; 01:21:07.585–01:21:52.034 |
| green4-unit-all | 0 | 0 | **3876/3876 tests in 188 files**, 128.20 s Vitest; 01:21:59.480–01:24:10.426 |
| commit:green4-focus | 0 each | 0 | **637e91d8433e29313df9f696353fa4f7f7f8ccea**, one file / one deletion; 01:24:17.288–01:24:22.250 phase |

The exact former Mansion Open Report failure now passes, as do both former robbery-answer focus failures. All four held-load focus cases still pass. No test was edited for Correction 6.

Current targeted browser total: **168/168 passed** across all eleven prescribed files. These are new runs after the one-line deletion, not carried-forward totals from commit 380834d.

The runner retained parent commit 380834ddfa930a41d5e0c0cd98a13a03daa2b3ea and created the required separate follow-up. Clean worktree verified after commit. `tested-head.json` was automatically updated and read back literally:

```json
{
  "head": "637e91d8433e29313df9f696353fa4f7f7f8ccea",
  "tree": "02249d80bf3a28c91fc25aeaf55378b56f9d09d9",
  "base": "ca6afd9410df451b68a6904d62a14ff9e5c6b85d",
  "branch": "feat/headroom-01-report-on-demand"
}
```

The new commit subject is `fix(ui): keep base focus when the report opens from the city`; delivery/commit-green4-message.txt quotes the owner A2 decision verbatim and preserves the prior decisions. Its UTF-8 literal readback retains the Vietnamese text. No amendment, rebase, reset, stash, test edit or timeout change.

`quiet:green4-quiet` passed on its third scheduled round, UTC **01:24:35.353–01:34:59.451** (624.098 s). Round 1 samples 13,6,14,0,20: mean 10.6%, peak 20%; round 2 samples 0,32,40,3,0: mean 15.0%, peak 40%. Both were busy. Round 3 samples **7,0,4,0,8**, mean **3.8%**, peak **8%**, both ports free: PASS. Every sampling child exited 0, runner exited 0. The unchanged runner used its standard five-minute intervals; no process was killed and no limit was changed.

## Correction 6 — exact-head gates and measurement

All seven gates passed at **637e91d8433e29313df9f696353fa4f7f7f8ccea**, tree **02249d80bf3a28c91fc25aeaf55378b56f9d09d9**, with clean status checked before and after. Phase `gates:green4-gates`: UTC **01:35:04.749–01:39:29.981**, runner **0**. Full log: [green4-gates.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/green4-gates.txt).

| Gate | Command | Child exit | Result / UTC child start–end |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | Clean; 01:35:04.948–01:35:05.021 |
| 2 | npm run lint | 0 | Passed; 01:35:05.021–01:35:27.346 |
| 3 | npm run typecheck | 0 | 0 Svelte errors/warnings; 01:35:27.352–01:36:07.479 |
| 4 | npm run check:architecture | 0 | No violations/cycles/errors; 01:36:07.480–01:36:15.381 |
| 5 | npm run test:architecture | 0 | **154/154**, 44.190 s; 01:36:15.382–01:37:00.372 |
| 6 | npm test | 0 | **3876/3876 in 188 files**, 119.64 s Vitest; 01:37:00.373–01:39:01.763 |
| 7 | npm run build | 0 | Passed; 01:39:01.764–01:39:29.751 |

`run:green4-measure-head` exited child/runner **0/0**, UTC **01:39:54.273–01:39:54.596**. It verified the exact head/tree and clean worktree, then read the newly gate-built index and linked files using the test's default gzip method. Exact first download: **189032 B**, base **200123 B**, saving **11091 B**, headroom **10968 B** under the restored **200000 B** cap. Raw code/output is in runner/green4-measure-head.txt; raw JSON: [first-download-green4-tested-head.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-green4-tested-head.json).

| Asset | Raw bytes | Default gzip bytes | SHA-256 |
|---|---:|---:|---|
| assets/index-CZGK7uYB.js | 567871 | 183167 | `fe1904a12cc638869233dcd2adecb1c1a9512f50d13a220f45b00ae148291f0c` |
| assets/index-DoJjWli4.css | 28059 | 5865 | `c8543e24310ecc21a4598969ef4c64614b12c1a594262fd93c8f1bff94b94f5f` |
| Lazy SoloWeekReport-Bh_PYYWq.js | 38187 | 11561 | `52c93b32712d83fdfb6168d72c443f257614c5e99fc4a3303534bbf5a8953830` |
| Lazy SoloWeekReport-WaDJP6zV.css | 4261 | 1198 | `728fbe3ef2b25d177c96916340330187ac021b0dc2568dc2619869797320be14` |

The last two files are outside the first download. Exact committed numstat from the same phase is **11 files / 222 insertions / 41 deletions** against base; only TileManagement's row changes from the parent table, to **27 / 5**. The follow-up diff itself is exactly **0 / 1** in that file. The JSON retains the complete per-file numstat and full follow-up diff.

`smoke:green4-smoke` passed **504/504 (47.2 m)**, child **0**, runner **0**. Phase UTC **01:39:59.991–02:27:24.602**, child **01:40:00.318–02:27:24.156**, phase wall **2844.611 s**. The existing pretest regression build is included. Exact head/tree and clean worktree were verified both before and after. Full log: [green4-smoke.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/green4-smoke.txt). No failing case, skipped case, rerun or timeout change.

`push:green4-push green4-gates green4-smoke` passed, child exits **0 / 0**, runner **0**, UTC phase **02:27:33.059–02:27:39.394**. The runner verified all seven gate exits and full smoke at this exact head, then ran a normal `git push -u origin feat/headroom-01-report-on-demand`. `git ls-remote --heads` returned **637e91d8433e29313df9f696353fa4f7f7f8ccea** for that branch. No force push, PR or merge.

`run:green4-measure-pushed` passed child/runner **0/0**, UTC **02:28:05.453–02:28:05.850**. It rechecked current head/tree, the remote-tracking head and a clean worktree, then remeasured the production index-linked assets after smoke and push: **189032 B** again, with the identical asset hashes above. The live remote verification is in green4-push.txt. This is a direct measurement at the pushed head, not a carried-forward Step 0 value.

## Final Correction 6 handoff table

All log names below are in delivery/runner/ with the .txt suffix. All phases use the unchanged shared runner and approved 11-path config; their hashes are recorded above.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green4-status0 | 0 | 0 | Empty at retained parent 380834d |
| run:green4-write-focus-1 through -8 | 0 each | 0 each | Authorized one-line deletion; CRLF preserved |
| run:green4-focus-base | 0 | 0 | Exact base-body byte equality and one-path diff |
| run:green4-build | 0 | 0 | Passed |
| run:green4-mansion-rooms | 0 | 0 | 16/16 passed |
| run:green4-home-robbery | 0 | 0 | 8/8 passed |
| run:green4-first-download | 0 | 0 | 9/9 passed |
| run:green4-navigation | 0 | 0 | 67/67 passed |
| run:green4-accessibility | 0 | 0 | 16/16 passed |
| run:green4-household | 0 | 0 | 2/2 passed |
| run:green4-ledger | 0 | 0 | 8/8 passed |
| run:green4-items | 0 | 0 | 20/20 passed |
| run:green4-mansion-needs | 0 | 0 | 7/7 passed |
| run:green4-autosave | 0 | 0 | 4/4 passed |
| run:green4-error-log | 0 | 0 | 11/11 passed |
| run:green4-typecheck | 0 | 0 | 0 Svelte errors / 0 warnings |
| run:green4-unit-all | 0 | 0 | 3876/3876 tests, 188 files; 128.20 s |
| commit:green4-focus | 0 each | 0 | Separate follow-up 637e91d; one deletion; clean |
| quiet:green4-quiet | 0 each | 0 | Round 3 passed; 3.8% mean / 8% peak; 624.098 s |
| gates:green4-gates | 0 × 7 | 0 | All seven passed; 3876 units / 188 files; 154 architecture; 265.232 s |
| run:green4-measure-head | 0 | 0 | 189032 B at tested head |
| smoke:green4-smoke | 0 | 0 | 504/504; 47.2 m; 2844.611 s phase wall |
| push:green4-push | 0 × 2 | 0 | Normal push; live remote equals tested head; 6.335 s |
| run:green4-measure-pushed | 0 | 0 | 189032 B at pushed head; clean |

Final committed per-file scope against base (11 allowlisted paths, **222 additions / 41 deletions**):

| Path | Added | Removed |
|---|---:|---:|
| packages/ui/src/CharacterLifeShell.svelte | 1 | 1 |
| packages/ui/src/NpcActionsPanel.svelte | 1 | 1 |
| packages/ui/src/SoloWeekReport.svelte | 0 | 4 |
| packages/ui/src/TileManagement.svelte | 27 | 5 |
| packages/ui/src/lazy-panel.ts | 1 | 0 |
| packages/ui/src/report-labels.ts | 16 | 0 |
| packages/ui/src/report-letters.ts | 1 | 15 |
| tests/e2e/first-download.spec.ts | 169 | 9 |
| tests/e2e/items.spec.ts | 1 | 1 |
| tests/e2e/ledger.spec.ts | 4 | 4 |
| tests/e2e/mansion-needs.spec.ts | 1 | 1 |

The exact moved-code module and import diff are preserved in the moved-code section. Correction 6 changes no report content, simulation, persistence, dependencies or test. Existing regression coverage now includes the formerly failing City/Mansion opener, robbery answers, all held-load focus cases, report order/parity, blocked-load recovery, saving and another End Week.

Final pushed head **637e91d8433e29313df9f696353fa4f7f7f8ccea**, tree **02249d80bf3a28c91fc25aeaf55378b56f9d09d9**. Commits retained in order: **380834ddfa930a41d5e0c0cd98a13a03daa2b3ea** then **637e91d8433e29313df9f696353fa4f7f7f8ccea**. Assigned worktree remains available for Claude's review at the pushed head, clean. No storage cleanup was requested or performed (0 B reclaimed). No PR or merge was performed; this packet is ready for Claude's independent review and docs-branch evidence publication under AGENTS.md §6.

## Correction 7 — CI report-mount waits

Owner Tân, verbatim, 2026-12-12: “Thêm file 12, chờ báo cáo hiện (Recommended)”. Binding WP 4a40db9, SHA-256 **c0e895e9b550c27f7894f997d338c1913178538e8d3a42cd91abd587461b332b**, read fully. The runner hash remains **e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9**. Updated 12-path config hash verified before phases: **d6064b64a55ee2b99c2e4571325716edd64dda1ada8a8127c9d137c72c003a91**. The only newly allowlisted path is tests/e2e/character-life-navigation.helpers.ts.

PR: [#129](https://github.com/tanntran2000/Build-Settlement/pull/129). Claude's supplied diagnosis and WP Correction 7 record required CI run **48919582911** at 637e91d as **502/504**, with both household viewport cases failing at the shared helper's Needs and services heading. The helper sampled closed letters before the lazy report mounted. Astra round 1 passed, with the related ledger sampling P2. These CI/review findings are supplied by Claude and the binding WP; the Builder does not claim an independent reproduction of that CI run.

Fresh reads confirmed SoloWeekReport's exact empty-state text `No resolved week yet` and its existing Week … report heading. The helper already used the approved heading locator after the closed-letter loop. Exactly three additions were made; no existing assertion or line was changed:

```diff
@@ expectReport(), before collecting closed letters
   const panel = reportRegion(page), u = reportUnits;
+  await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
@@ ledger empty report, before zero-count checks
+  await expect(reportRegion(page).getByText('No resolved week yet', { exact: true })).toBeVisible();
   await expect(reportRegion(page).locator('[data-letter]')).toHaveCount(0);
@@ ledger after End Week, before evaluateAll/allTextContents
     const panel = reportRegion(page), projected = reportLetters(result.report);
+    await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
```

`run:ci1-diff` records the full diff: helper **1 addition / 0 deletions**, ledger **2 additions / 0 deletions**. Literal raw readback verified actual bytes: helper **761 CR / 761 LF → 762 / 762**, ledger **164 CR / 164 LF → 166 / 166**; no BOM or replacement character in either. No product file, timeout, threshold or existing assertion was changed. All bounded write commands stayed below 8 KB; helper phases ci1-write-helper-1 through -18 and ledger ci1-write-ledger-1 through -5 exited child/runner 0/0. No own-tool error or retry in this continuation.

| Correction 7 phase | Child exit | Runner exit | Result / UTC child start–end |
|---|---:|---:|---|
| ci1-status | 0 | 0 | Clean at 637e91d; 03:01:03.067–03:01:03.216 |
| ci1-paths | 0 | 0 | All three inspection paths tracked; 03:01:10.766–03:01:10.841 |
| ci1-diff | 0 | 0 | Exactly three added waits; 03:03:47.172–03:03:47.305 |
| ci1-build | 0 | 0 | Passed; 03:04:07.494–03:04:44.166 |
| ci1-household | 0 | 0 | **2/2 passed (32.4 s)**; 03:04:55.372–03:05:31.149 |
| ci1-ledger | 0 | 0 | **8/8 passed (1.4 m)**; 03:05:37.804–03:07:07.054 |
| ci1-first-download | 0 | 0 | **9/9 passed (36.9 s)**; 03:07:17.664–03:07:57.772 |
| ci1-home-robbery | 0 | 0 | **8/8 passed (55.2 s)**; 03:08:04.798–03:09:03.639 |
| ci1-mansion-rooms | 0 | 0 | **16/16 passed (1.0 m)**; 03:09:10.829–03:10:15.848 |
| ci1-navigation | 0 | 0 | **67/67 passed (7.2 m)**; 03:10:24.013–03:17:38.439 |
| ci1-accessibility | 0 | 0 | **16/16 passed (12.3 m)**; 03:17:45.399–03:30:07.252 |
| ci1-items | 0 | 0 | **20/20 passed (1.4 m)**; 03:30:14.013–03:31:39.253 |
| ci1-mansion-needs | 0 | 0 | **7/7 passed (22.2 s)**; 03:31:44.721–03:32:10.315 |
| ci1-typecheck | 0 | 0 | **0 Svelte errors / 0 warnings**; 03:32:16.688–03:33:02.704 |
| ci1-unit-all | 0 | 0 | **3876/3876 tests in 188 files**, 120.76 s Vitest; 03:33:08.235–03:35:11.556 |
| commit:ci1-tests | 0 each | 0 | **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**, 2 files / 3 additions; 03:35:17.706–03:35:20.906 phase |
| quiet:ci1-quiet | 0 | 0 | Round 1 passed, samples 0,4,0,3,0; mean **1.4%**, peak **4%**, ports free; 03:35:32.608–03:35:42.214 phase |
| gates:ci1-gates | 0 × 7 | 0 | All seven passed; **3876 units / 188 files**, **154 architecture**; 03:35:54.548–03:39:48.494 phase |
| smoke:ci1-smoke | 0 | 0 | **504/504 passed (47.7 m)**; 03:39:58.046–04:27:49.571 phase |
| push:ci1-push | 0 × 2 | 0 | Fast-forward push; live remote equals tested head; 04:27:58.770–04:28:04.454 phase |
| ci1-measure-pushed | 0 | 0 | **189023 B gzip** at pushed head; clean; 04:28:30.662–04:28:31.080 child |

All **153/153 targeted browser cases** passed across the nine prescribed files. Typecheck and units passed. Previous commits are retained without amendment, reset, rebase or stash. No own-tool error, retry, skipped test, weakened assertion or timeout change.

The runner created a separate commit with subject `test(e2e): wait for the lazy report before reading it`, quoting “Thêm file 12, chờ báo cáo hiện (Recommended)” verbatim. Clean worktree verified. The automatically updated tested-head.json was read back:

```json
{
  "head": "83b409a0aec21b1e4501a2ff71b5e33678da5e3a",
  "tree": "fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69",
  "base": "ca6afd9410df451b68a6904d62a14ff9e5c6b85d",
  "branch": "feat/headroom-01-report-on-demand"
}
```

Exact-head gates **1–7 all passed** at **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**, tree **fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69**. Runner **0**, all seven children **0**; phase UTC **03:35:54.548–03:39:48.494**, wall **233.946 s**. Clean worktree and tested head verified before and after. Full raw log: [ci1-gates.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/ci1-gates.txt).

| Gate | Command | Child exit | Result / UTC child start–end |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | Clean; 03:35:54.725–03:35:54.788 |
| 2 | npm run lint | 0 | Passed; 03:35:54.789–03:36:08.417 |
| 3 | npm run typecheck | 0 | 0 Svelte errors / warnings; 03:36:08.418–03:36:48.463 |
| 4 | npm run check:architecture | 0 | No violations/cycles/errors; 03:36:48.464–03:36:57.083 |
| 5 | npm run test:architecture | 0 | **154/154**, 38.648 s; 03:36:57.084–03:37:36.612 |
| 6 | npm test | 0 | **3876/3876 in 188 files**, 103.24 s Vitest; 03:37:36.613–03:39:21.466 |
| 7 | npm run build | 0 | Passed; 03:39:21.467–03:39:48.269 |

`smoke:ci1-smoke` passed **504/504 (47.7 m)**, child **0**, runner **0**. Phase UTC **03:39:58.046–04:27:49.571**, wall **2871.525 s**; child **03:39:58.260–04:27:49.250**. This includes the standard pretest regression build. Exact tested head/tree and clean worktree were verified before and after. Raw full log: [ci1-smoke.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/ci1-smoke.txt).

`push:ci1-push ci1-gates ci1-smoke` passed, child exits **0 / 0**, runner **0**, phase UTC **04:27:58.770–04:28:04.454**, wall **5.684 s**. The runner checked all seven gate exits and smoke at this exact head, then made a normal fast-forward push. Live `git ls-remote` returned **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**. PR #129 was linked again as the next tool action (alreadyLinked=true).

`run:ci1-measure-pushed` passed child/runner **0/0**, UTC **04:28:30.662–04:28:31.080**. It verified current head/tree, remote-tracking equality and clean status, then read the production index-linked module scripts, modulepreloads and stylesheets, compressing each with default gzipSync and summing lengths. Raw JSON: [first-download-ci1-pushed-head.json](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/first-download-ci1-pushed-head.json). That JSON also retains the exact committed follow-up diff and numstat.

| Pushed-head linked asset | Raw bytes | Default gzip bytes | SHA-256 |
|---|---:|---:|---|
| assets/index-D3qHRHVO.js | 567871 | 183158 | `ece890f0c0c0b7c302d1610580987338b872e48d69f6ff14b88d404f3736b246` |
| assets/index-DoJjWli4.css | 28059 | 5865 | `c8543e24310ecc21a4598969ef4c64614b12c1a594262fd93c8f1bff94b94f5f` |
| Total | 595930 | **189023** | Saving **11100 B**; headroom **10977 B** under 200000 |

One post-push T3 pull_request_read snapshot confirms PR #129 open at **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**, mergeable, behindBy=0, auto-merge disabled, zero unresolved threads. Check counts: **1 passed / 1 pending / 0 failed**. `claude-review` success: run **48930873518**; `quality-gate` pending: run **48930873517**. This is a single handoff snapshot, not monitoring or a claim that required CI passed. Claude Tester and Astra round 2 remain the Orchestrator's next steps.

Correction 7 is complete within the 12-path allowlist: the new commit changes only **tests/e2e/character-life-navigation.helpers.ts (1 / 0)** and **tests/e2e/ledger.spec.ts (2 / 0)**. Every other tracked byte is unchanged from retained parent 637e91d. New commit **83b409a0aec21b1e4501a2ff71b5e33678da5e3a**, tested tree **fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69**, pushed remote head identical. No own-tool error, failed phase, retry, skip, re-timing, new script/runner/config, reset, rebase, amendment or stash in this continuation. The assigned worktree is retained clean at this head for Claude; storage reclaimed 0 B. No new PR or merge was performed. Exact-head evidence is ready for Claude's docs-branch publication under AGENTS.md §6 before G5.
