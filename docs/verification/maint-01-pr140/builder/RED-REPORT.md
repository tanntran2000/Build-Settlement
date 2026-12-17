# MAINT-01 RED — HOLD

## 1. Owner decision and authorized stop

Owner (Tân), 2026-12-16, verbatim: "A: NPC thường giữ nguyên; NPC dùng chung thì tách ra (Recommended)".

The previous Step 0 HOLD was explicitly released for Correction 1 and this RED-only turn. **This packet now HOLDS after RED for review; it authorizes no GREEN implementation or commit.** No setup failures, retries or repair iterations occurred. All expected isolation failures were obtained on attempt 1; E09 passed on attempt 1.

## Revision and source identity

- Builder: **gpt-6.1-sol**, effort **xhigh**.
- Binding WP: `docs/superpowers/plans/2026-12-16-maint-01.md` at `5d46cf5` on `docs/maint-01`; local `../binding-wp-c1.md`, SHA-256 `ff7b2af742b1856b48a167804238fcc0a47f82a7bd08880dfdf951cc545cd09a`, byte-equal to the Git blob.
- HEAD/base: `1cdf323b44b96e466fe0a67c073a6b791a46f0b1`; tree `04e68e3ad1d91b64b61806fbf0f93da8b506e590`.
- Branch: `feat/maint-01`, created from confirmed clean `origin/main` through existing shared runner `run:red-branch-01`; see `runner/red-branch-01.txt`.
- Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
- HEAD remains the unchanged base. The two RED test files are **uncommitted**. Their exact tested bytes, SHA-256 and prospective Git blob IDs are in `RED-SOURCE-INVENTORY.json`; copies in `red-sources/` match byte for byte. Do not mistake these source hashes for committed RED blobs.
- No product file, core/persistence/data/package/CI file, UI component or runner was edited. No staging, commit, push, PR or merge. Existing worktrees retained; 0 B reclaimed.

## Commands and exit codes

All test/build/branch runs used the existing `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` and `../maint-01-run.json`. No other runner or wrapper was written.

| Runner phase | Child command / result | Child exit | Runner exit |
|---|---|---:|---:|
| `run:red-branch-01` | `git switch -c feat/maint-01 origin/main` | 0 | 0 |
| `red:red-simulation-01` | `npm test -- packages/simulation/src/__tests__/npc-record-isolation.test.ts --reporter=verbose --reporter=json --outputFile=C:/Users/Admin/.t3/local-drafts/maint-01/delivery/red-simulation-01.json`; **40 expected failures, 11 passes, 51 total** | 1 | 0 |
| `run:red-ui-build-01` | `npm run build --workspace=@haven/ui`; build the unchanged base product for browser testing | 0 | 0 |
| `run:red-e09-01` | `CI=1 npm run test:smoke -- tests/e2e/npc-bonds.spec.ts --grep=keeps.every.secret.choice.visible.with.measured.keyboard.contrast --project=chromium --reporter=list,json --output=.../delivery/e09-results`; **2 passed, 0 skipped/retries** | 0 | 0 |
| `run:red-status-01` | `git status --short --untracked-files=all` | 0 | 0 |
| `run:red-diffstat-01` | `git diff --stat` | 0 | 0 |
| `run:red-whitespace-01` | `git diff --check` | 0 | 0 |

The runner’s `red:` kind requires a nonzero child exit. E09 is expected to pass under Correction 1, so its RED-phase label uses `run:red-e09-01`; forcing it through `red:` would falsely latch HOLD on the required successful result. No exit was inverted or suppressed.

The full commands, UTC start/end, stdout/stderr and exit codes are preserved in `runner/*.txt`. The browser command ran the existing `pretest:smoke` regression build and started/stopped the existing Playwright preview servers. No file was edited while this command was running. Build warnings about chunk size and NO_COLOR/FORCE_COLOR are preserved, with no configuration changes to silence them.

## Simulation test outcomes

The file covers 19 command-family fixtures across sites 1–9, with site 8 called directly and site 3 also called directly. Every family has separate identity and write-probe tests, so an identity failure does not prevent its write diagnostic from running. All shared objects are injected after real market purchase and codec validation; two subjects survive acquisition removal tests. The accepted result, entire frozen input, original alias references, output structure and acquisition proof are checked before each deliberately failing isolation assertion.

Five protected families provide ten passing controls: END_WEEK; request Accept; request Decline; ordinary renewal; ANSWER_SECRET. The refused SET_LEVY case is the eleventh pass and asserts the entire exact error result and untouched frozen input/alias.

Failure line references below are in `packages/simulation/src/__tests__/npc-record-isolation.test.ts`. Each failure’s first source frame was checked against the actual JSON reporter output; **zero failures occurred in setup, acceptance, validation or input-preservation assertions**.

| Exact test name | Expected | Actual | Failing assertion line | Measured ms |
|---|---|---|---|---:|
| site 1 ANSWER_REFUSAL accept owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 83.4518 |
| site 1 ANSWER_REFUSAL accept isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 49.1123 |
| site 1 ANSWER_REFUSAL force owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 45.3178 |
| site 1 ANSWER_REFUSAL force isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 41.9217 |
| site 2 NPC_ACTION talk owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 39.3835 |
| site 2 NPC_ACTION talk isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 39.4110 |
| site 3 direct ASSIGN_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 34.5630 |
| site 3 direct ASSIGN_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 35.2336 |
| site 3 UNASSIGN_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 45.5624 |
| site 3 UNASSIGN_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 59.1131 |
| site 3 MOVE_NPC_HOME room owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 56.5923 |
| site 3 MOVE_NPC_HOME room isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 52.1579 |
| site 4 UPGRADE_ROOM owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 55.8478 |
| site 4 UPGRADE_ROOM isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 36.5240 |
| site 4 SET_TRAINING owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 48.7873 |
| site 4 SET_TRAINING isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 43.4540 |
| site 5 BUY_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 38.6804 |
| site 5 BUY_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 39.1125 |
| site 5 SELL_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 62.1776 |
| site 5 SELL_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 42.8272 |
| site 5 RELEASE_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 44.9421 |
| site 5 RELEASE_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 53.7885 |
| site 6 DESTROY_ITEM owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 40.5149 |
| site 6 DESTROY_ITEM isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 52.0063 |
| site 6 EQUIP_ITEM owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 56.1391 |
| site 6 EQUIP_ITEM isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 38.5817 |
| site 6 UNEQUIP_ITEM owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 47.0305 |
| site 6 UNEQUIP_ITEM isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 46.7078 |
| site 7 SET_LEVY owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 35.7225 |
| site 7 SET_LEVY isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 33.8549 |
| site 8 direct world-city SET_ENABLED owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 33.0440 |
| site 8 direct world-city SET_ENABLED isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 39.2071 |
| site 9 Character Life SET_ENABLED owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 33.2534 |
| site 9 Character Life SET_ENABLED isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 34.7891 |
| site 9 Character Life ASSIGN_NPC owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 39.2577 |
| site 9 Character Life ASSIGN_NPC isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 35.7937 |
| site 9 Character Life NEXT_WEEK owns distinct nested objects | FAIL: ownership/value assertion | FAILED | `:149:56` | 54.1249 |
| site 9 Character Life NEXT_WEEK isolates a write and preserves the frozen input | FAIL: ownership/value assertion | FAILED | `:160:33` | 42.9193 |
| protected END_WEEK owns distinct nested objects | PASS | PASSED | — | 35.9551 |
| protected END_WEEK isolates a write and preserves the frozen input | PASS | PASSED | — | 35.9896 |
| protected ANSWER_NOTICE request accept owns distinct nested objects | PASS | PASSED | — | 34.5224 |
| protected ANSWER_NOTICE request accept isolates a write and preserves the frozen input | PASS | PASSED | — | 41.1509 |
| protected ANSWER_NOTICE request decline owns distinct nested objects | PASS | PASSED | — | 34.4626 |
| protected ANSWER_NOTICE request decline isolates a write and preserves the frozen input | PASS | PASSED | — | 41.3162 |
| protected ANSWER_NOTICE renewal owns distinct nested objects | PASS | PASSED | — | 33.5214 |
| protected ANSWER_NOTICE renewal isolates a write and preserves the frozen input | PASS | PASSED | — | 35.3014 |
| protected ANSWER_SECRET owns distinct nested objects | PASS | PASSED | — | 33.1402 |
| protected ANSWER_SECRET isolates a write and preserves the frozen input | PASS | PASSED | — | 37.5694 |
| option A Praise changes only the target Mind with a shared life | FAIL: ownership/value assertion | FAILED | `:167:47` | 44.7930 |
| option A post assignment records history only for the target with a shared life | FAIL: ownership/value assertion | FAILED | `:173:53` | 50.1270 |
| refused SET_LEVY leaves the entire frozen input and its original alias untouched | PASS | PASSED | — | 38.6065 |

The exact failure assertions are:

```ts
// :149 — 19 identity cases
expect(first.life.hobbies !== second.life.hobbies).toBe(true);
// :160 — 19 independent write probes
expect(second.life.hobbies).toStrictEqual(secondBefore);
// :167 — option A Mind value
expect([first.life.mind, second.life.mind]).toStrictEqual([48, 50]);
// :173 — option A history value
expect([first.life.history, second.life.history]).toStrictEqual([
  { counters: { 'post-assigned': 1 }, recent: [{ week, kind: 'post-assigned' }] },
  { counters: {}, recent: [] },
]);
```

Actual identity result: false. Actual second hobbies after the first write: `["maint-01-write-probe", "cooking"]`, expected `["reading", "cooking"]`. Praise actual Mind: `[48, 48]`. Post assignment actual: both NPCs have `{ counters: { "post-assigned": 1 }, recent: [{ week: 1, kind: "post-assigned" }] }`; only the target should have it. These match the source-derived Step 0 predictions.

## M3 E09 measured outcomes and raw values

Both required widths passed with keyboard Tab navigation and no compensating scroll operation. The measurement now uses computed outline width **and offset**, grows the button rectangle, checks all four viewport edges and every scrolling/clipping ancestor’s client rectangle by axis. It includes ancestors outside the supplied NPC-sheet root and does not apply a pixel tolerance. E09 retains contrast, target-size, overflow, no-state-change and screenshot assertions. Raw JSON is written in a finally block so a future assertion failure still preserves measurements obtained before it.

| Exact test name | Expected | Actual | Measured ms |
|---|---|---|---:|
| keeps every secret choice visible with measured keyboard contrast at 1280px | PASS | PASS | 6854 |
| keeps every secret choice visible with measured keyboard contrast at 1600px | PASS | PASS | 2343 |

All six choices had outline width **3 px**, outline offset **3 px**, grown extent **6 px**, hidden=false, insideViewport=true and insideAncestors=true. Focus contrast was **3.1935518827914526:1** for every choice.

Rectangle coordinates below are exact CSS pixels in `[left, top, right, bottom]` order:

| Viewport | Focus | Button rectangle | Grown rectangle |
|---|---|---|---|
| 1280 × 900 | Accept | `[344, 427.546875, 426.4375, 471.546875]` | `[338, 421.546875, 432.4375, 477.546875]` |
| 1280 × 900 | Punish | `[638.65625, 427.546875, 714.78125, 471.546875]` | `[632.65625, 421.546875, 720.78125, 477.546875]` |
| 1280 × 900 | Use | `[933.328125, 427.546875, 987.140625, 471.546875]` | `[927.328125, 421.546875, 993.140625, 477.546875]` |
| 1600 × 1000 | Accept | `[384, 477.78125, 477.015625, 522.375]` | `[378, 471.78125, 483.015625, 528.375]` |
| 1600 × 1000 | Punish | `[769.328125, 477.78125, 854.84375, 522.375]` | `[763.328125, 471.78125, 860.84375, 528.375]` |
| 1600 × 1000 | Use | `[1154.671875, 477.78125, 1213.703125, 522.375]` | `[1148.671875, 471.78125, 1219.703125, 528.375]` |

Every focus sample recorded two scrolling/clipping ancestors. Their raw client rectangles and scroll state were identical for all three choices at a given width:

| Width | Ancestor | Computed overflow X / Y | Client rectangle | Client W × H | Scroll W × H | Scroll left / top |
|---:|---|---|---|---|---|---|
| 1280 | DIV | auto / auto | `[296, 0, 1264, 900]` | 968 × 900 | 968 × 2929 | 0 / 1153 |
| 1280 | BODY | hidden / auto | `[0, 0, 1280, 900]` | 1280 × 900 | 1280 × 900 | 0 / 0 |
| 1600 | DIV | auto / auto | `[336, 0, 1576, 1000]` | 1240 × 1000 | 1240 × 3225 | 0 / 1230 |
| 1600 | BODY | hidden / auto | `[0, 0, 1600, 1000]` | 1600 × 1000 | 1600 × 1000 | 0 / 0 |

`M3-FOCUS-RAW.json` contains all six full focus records. The original per-test raw JSON also retains text/control contrast and dimensions:

- `e09-results/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/npc-bonds-accessibility-1280.json`
- `e09-results/npc-bonds-NPC-bonds-at-160-a165f-keyboard-contrast-at-1600px-chromium/npc-bonds-accessibility-1600.json`
- Screenshot: `e09-results/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/attachments/secret-a550ef43564bedf659f51624149464b755babece.png`
- Screenshot: `e09-results/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/attachments/sheet-7c52fdabe78669db409eb4c573c26b5f7a4534dc.png`
- Screenshot: `e09-results/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/npc-bonds-secret-1280.png`
- Screenshot: `e09-results/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/npc-bonds-sheet-1280.png`

## Timing and timeout rule

- Simulation: **2207.3644 ms** sum of individual tests; slowest **83.4518 ms**. The runner’s command wall interval was 5.109 s. The simulation process exited 1 solely for the 40 expected isolation failures.
- New simulation per-test timeout: **10,000 ms**, equal to `ceil((4 × 83.4518) / 10,000) × 10,000` with a minimum of 10,000 ms.
- E09 1280: **6,854 ms**; four times = 27,416 ms; rounded up to 10 s = **30,000 ms**.
- E09 1600: **2,343 ms**; four times = 9,372 ms; rounded up = **10,000 ms**.
- Existing E09 per-test timeout is the unchanged Playwright default **60,000 ms**, which already exceeds both measured four-times floors. No timeout was lowered. Full-suite load has not been measured in this RED-only turn; reevaluate with that measurement before final gates.
- Playwright reported **18,936.259 ms** total; runner command interval including its pretest regression build/server startup was **28.604 s**. Product UI preparation build was 7.014 s command wall time (Vite reported 4.27 s); regression Vite build reported 5.65 s.
- Attempts: one simulation run, one E09 run, no retry or repair iteration. No setup failure or M3 failure required a defect HOLD.

## Final git status and diff stat

`git status --short --untracked-files=all` (exit 0):

```text
 M tests/e2e/npc-bonds.spec.ts
?? packages/simulation/src/__tests__/npc-record-isolation.test.ts
```

`git diff --stat` (exit 0):

```text
 tests/e2e/npc-bonds.spec.ts | 36 +++++++++++++++++++++++++++++++-----
 1 file changed, 31 insertions(+), 5 deletions(-)
```

Git’s ordinary diff stat excludes untracked files: the new simulation test is **188 lines, 12890 bytes**, and is preserved separately under `red-sources/`. The total proposed test delta is +219/−5 over two paths when that new file is counted. Nothing is staged. The tracked patch is `red-tracked.patch`.

The existing e2e file and the new simulation file both have UTF-8, no BOM, LF, one final LF, and no blank line at EOF. Git warns that autocrlf would convert the tracked file if Git later rewrites it; the actual source bytes and archived bytes have zero CR. No line-ending/BOM conversion was performed. Base hashes are over committed Git blob bytes; RED hashes are explicitly identified as uncommitted test bytes.

## Stop state

**HOLD after RED, as requested.** No product implementation, M2 changes, gates 1–7, full smoke, A1 fixed-set rerun, package-size measurement, independent review, commit/push/PR/merge has been performed in this turn. The targeted preparation builds and E09 run are recorded above; they are not a claim that the full acceptance gates passed. README and the recursive SHA-256 manifest are refreshed. Await explicit authorization for the next phase; a queued message alone does not supersede this stop.
