# HEADROOM-01 — RED report

Builder: **gpt-6.1-sol / xhigh**. Date: **2026-12-11**. Status: **HOLD for Claude's base dry-run; GREEN has not started.**

## Release and scope

The previous RED contract-read phase failed from nested PowerShell expansion, child/runner 1/1. Its log remains `runner/red-contract.txt`; its HOLD is preserved unchanged as `runner/HOLD-2-red-contract-released.txt`. There was no retry of that label. Owner Tân released it with “Mở HOLD, đọc file trực tiếp (Recommended)”, then authorized “Cho dùng Get-Content (Recommended)”. This continuation used literal read-only `Get-Content -LiteralPath ... -Encoding UTF8` calls, without a child shell, variables or read scripts. The dedicated file-read tool is unavailable in this session. `-Raw` was used for line-ending inspection; the returned text was counted in the tool orchestration, without writing a script.

Binding owner decisions, verbatim: “Sửa hợp đồng test trước”; “Focus chỉ ở 1280px (Recommended)”. WP Corrections 1–2 were read fully. H001–H005 are retained; H006–H009 run at 1280 × 900; H010–H013 are absent.

Base and final HEAD: `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`. Tree: `5ee600386e3f92b593e396980b17987d97cb63dc`. Branch created by the authorized runner phase: `feat/headroom-01-report-on-demand`. No commit, push, PR or merge. The only repository edit is `tests/e2e/first-download.spec.ts`; no product file changed.

Verified before the phases:

| Binding file | SHA-256 |
|---|---|
| Shared runner | `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` |
| Runner config, 11 paths | `d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45` |
| binding-wp-15b2e33.md | `ed3284d9cec449bc60b0b2ff8469a00f8585d336a02f8582b43f67d53b3f21e5` |
| STEP0-HOLD.md | `12b80cf5c3c01bd06332461553efe2d370fec0cb053e17ad67c262b65b569778` |

## Results and runner phases

**9 cases: 7 expected RED failures, 2 controls passed; 0 mismatches.** H001 has two soft assertion failures (the missing report chunk and the budget), so the seven failed cases contain eight assertion failures. No import/compile error or 60-second whole-test timeout occurred. H005 uses the existing 5-second locator assertion; H006–H009 use the existing 5-second `expect.poll` assertion, exactly as the contract predicts. No timeout, retry or threshold was added or loosened.

The fresh base first download is **200,123 B gzip**, confirmed by H001's budget failure: expected `< 200000`, received `200123`. Its asset calculation is unchanged. The RED run reports **2 passed (1.2m)**; runner wall duration is 74.507 s. Typecheck passes across core, simulation, persistence, content and UI; svelte-check reports **0 errors and 0 warnings**.

Every command below ran through the shared runner/config. Logs are `delivery/runner/<label>.txt`, with the full command, HEAD/tree, UTCs, output and exits. Runner exit 0 for the RED phase means its expected nonzero child exit was accepted, not that the tests passed.

| Phase | Child command | Child exit | Runner exit | UTC child start → end | Result |
|---|---|---:|---:|---|---|
| `run:red-fetch` | `git fetch origin` | 0 | 0 | 14:34:16.970 → 14:34:19.264 | Passed |
| `run:red-status0` | `git status --porcelain` | 0 | 0 | 14:34:25.030 → 14:34:25.161 | Empty at base |
| `run:red-switch` | `git switch -c feat/headroom-01-report-on-demand ca6afd9410df451b68a6904d62a14ff9e5c6b85d` | 0 | 0 | 14:34:30.684 → 14:34:30.844 | Branch created |
| `run:red-base-build` | `npm run build` | 0 | 0 | 14:34:38.071 → 14:35:14.783 | Passed, 36.712 s |
| `red:red-first-download` | `npx playwright test tests/e2e/first-download.spec.ts --reporter=line` | 1 | 0 | 14:39:41.153 → 14:40:55.656 | Expected RED: 7 failed / 2 passed |
| `run:red-typecheck` | `npm run typecheck` | 0 | 0 | 14:41:13.448 → 14:41:57.264 | Passed, 43.816 s |
| `run:red-status1` | `git status --porcelain` | 0 | 0 | 14:42:07.721 → 14:42:07.792 | Only the authorized test modified |
| `run:red-diff-stat` | `git diff --numstat -- tests/e2e/first-download.spec.ts` | 0 | 0 | 14:42:12.679 → 14:42:12.762 | Report-only diff-stat inspection: 168 / 9 |

The preserved historical `run:red-contract` failure was child/runner **1/1**, 10:19:11.978 → 10:19:12.302 UTC, before any repository edit. It was owner-released; there is no active `runner/HOLD.txt` at handoff.

## Per-case predicted versus observed result

All cases are in `tests/e2e/first-download.spec.ts`. Source lines below refer to the final RED file. Every prediction is from STEP0-HOLD.md §8 as amended by WP Correction 2.

| ID | Exact test name | Predicted first failure / control | Observed first failure line and source | Match |
|---|---|---|---|---|
| H001 | `the first download is under 200,000 B gzip` | Missing SoloWeekReport own file: true expected, false actual; budget also fails explicitly | `Error: SoloWeekReport has its own file`; `Expected: true`, `Received: false`, line **55:100**. Additional soft error at **59:21**: `Error: expect(received).toBeLessThan(expected)`, expected `< 200000`, received `200123`. | Yes — RED |
| H002 | `the game screen requests no file beyond the first download until a panel opens` | PASS control: the eager report is already inside the first download, so no separate startup request occurs | **PASS**, no failure. The complete sorted request list equals firstDownload.files; no member of the eight-name PANELS list is requested separately. | Yes — control; eager content makes no extra request |
| H003 | `opening a panel loads its own file` | After the existing Mansion assertions and exact report text, loaded(SoloWeekReport) is false rather than true | `Error: expect(received).toBe(expected) // Object.is equality`; `Expected: true`, `Received: false`, line **82:47**. | Yes — RED |
| H004 | `a panel that fails to load shows a message, logs once and the game keeps working` | PASS control: existing Mansion abort/log/End Week/next-week path remains valid with the eager report | **PASS**, no failure. Existing body and assertions retained byte-identically. | Yes — control; existing failure recovery is unchanged |
| H005 | `a report file that fails to load logs once and leaves next week saving and End Week usable` | Exact report failure alert is absent because no SoloWeekReport chunk is requested | `Error: expect(locator).toHaveText(expected) failed`; locator `locator('[data-life-view="reports"]').getByRole('alert')`, expected `"Could not load this panel."`, `Error: element(s) not found`, line **127:44**. | Yes — RED |
| H006 | `a held report load focuses its heading after loading at 1280px` | First assertion: reportRequests expected 1, actual 0 | `Error: expect(received).toBe(expected) // Object.is equality`; `Expected: 1`, `Received: 0`, at `expect.poll(() => reportRequests)`, line **215:47**. | Yes — RED |
| H007 | `a held report load keeps the next-week control focused at 1280px` | First assertion: reportRequests expected 1, actual 0 | `Error: expect(received).toBe(expected) // Object.is equality`; `Expected: 1`, `Received: 0`, at `expect.poll(() => reportRequests)`, line **215:47**. | Yes — RED |
| H008 | `a held report load keeps body focus after success at 1280px` | First assertion: reportRequests expected 1, actual 0 | `Error: expect(received).toBe(expected) // Object.is equality`; `Expected: 1`, `Received: 0`, at `expect.poll(() => reportRequests)`, line **215:47**. | Yes — RED |
| H009 | `a held report load keeps body focus after failure at 1280px` | First assertion: reportRequests expected 1, actual 0 | `Error: expect(received).toBe(expected) // Object.is equality`; `Expected: 1`, `Received: 0`, at `expect.poll(() => reportRequests)`, line **215:47**. | Yes — RED |

H005 reached its predicted boundary only after the real-codec import/export, Autosave-off assertion, successful engine End Week oracle, keyboard End Week and visible reports destination. No fixture error precedes it. The subsequent next-week/save/log-once/second-week assertions are written, but their success is not claimed: base stops at line 127.

H006–H009 each use a fresh context, 1280 × 900 viewport, real fixture, keyboard Report activation and a gate released in `finally`. Their post-load focus assertions are present but not reached at base. The expected 5-second polling failures report actual request count 0; they are assertion failures, not unbounded route waits or whole-test timeouts. No 1600px duplicate case is present.

Full raw failure details, error-context paths and retained Playwright traces are listed in [red-first-download.txt](C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/red-first-download.txt). Trace paths there are relative to the assigned worktree.

## Exact file and byte scope

| File | Before SHA-256 | After SHA-256 | Git diff stats |
|---|---|---|---|
| `tests/e2e/first-download.spec.ts` | `4006370e1daabd41a9200ee7631061d8c360ffb7beab6e54b6da853ea8467562` | `f7e3c04cd98f0a839f19e7bc7cd2ad863076af92a74effc442eaf7bda58ff984` | **168 insertions, 9 deletions; 1 file** |

Physical format: before **0 CR / 97 LF**, after **0 CR / 256 LF**; no BOM before or after. Git warned that autocrlf may replace LF on a future checkout; this turn retains the actual LF bytes. The 159-line net increase agrees with the LF count difference and the Git numstat.

Edits: exact budget/title restoration to 200,000; the §6 comments; PANELS adds SoloWeekReport as the eighth name; EAGER becomes exactly CharacterCreation and CityFallen; own-file and budget checks become the approved soft assertions; imports add the existing engine dispatcher and export helper; H003 adds the report-open check; H005 and the four generated 1280px held-load cases are added. H002 and H004 bodies remain unchanged. No other test file, assertion, helper, fixture, timeout, retry, runner or config is edited.

Final `run:red-status1` stdout is exactly:

```text
 M tests/e2e/first-download.spec.ts
```

This is the requested RED handoff HOLD. No result mismatch requires a fix. Claude must dry-run this exact test file at the base before a separate GREEN release. The earlier Step 0 checksum manifest remains its historical snapshot; this new report and the RED logs are not claimed to be part of that old manifest.
