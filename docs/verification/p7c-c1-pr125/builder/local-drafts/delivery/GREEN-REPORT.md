# P7-C C1 GREEN report — C1.2d and C1.3c passed and pushed

**Current status: HOLD 11 release complete; C1.2d committed and C1.3c passed/pushed.** Targeted fulfillment test passed, all seven gates passed (3,765 unit tests / 185 files; 154 architecture tests), and full smoke passed 474/474. New HEAD and verified remote HEAD are 00e8edb0d5f0e84c6b043b4a942591ae782cd33f, tree 9b163c847ceaf14fd832550e6858b7b15d60b3ee. The worktree is clean. No PR content update or merge was performed.

Builder: **gpt-6.1-sol**, reasoning effort **xhigh**. Date: **2026-12-08**.

The HOLD 11 release, C1.2d and C1.3c section below records the latest completed result. All earlier HOLDs and results at f82ad74/d283e53 remain as historical evidence; they do not replace the exact-head checks at 00e8edb0.

## HOLD 11 release — C1.2d committed, C1.3c passed and pushed

Date: **2026-12-08**. Builder: **gpt-6.1-sol / xhigh**.

Owner Tân, verbatim:

> Tăng timeout test đó rồi chạy lại

The owner authorized a 180 s limit only for “fulfillment states match strip and report”, then a new commit and a complete new-head quiet/gates/smoke/push sequence. No setup or assertion change was authorized or made.

Claude's supplied diagnosis: the failed snapshot at d283e53 already contains a valid steward Needs row, **“Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active”**. The five-fixture test exhausted its total 60 s budget during the slower 51-minute run. This diagnosis is attributed to Claude; the Builder did not change product logic or run a separate performance investigation.

The old stop is preserved as delivery/runner/HOLD-11-smoke-c1-3b-released.txt. HOLD.txt was absent before this release and remains absent after it. All new phases passed on their first execution; no phase or label was retried or reused.

### Allowlist and runner verification

Runner SHA-256, verified first and unchanged: **e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9**.

Claude's updated config SHA-256: **78ff61b1c24b6cca0bf2c3b808ed9e49e0c44622385dca5efc2cdd79461a3816**. Its 90-entry allowlist was compared with the 89-entry backup at **C:/Users/Admin/.t3/local-drafts/p7c-prC1/runner-config-before-hold11.json**, SHA-256 **01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951**. The only added entry is **tests/e2e/character-life-navigation.spec.ts**; no entry was removed. The Builder did not edit the runner or config.

### Exact committed change

```diff
diff --git a/tests/e2e/character-life-navigation.spec.ts b/tests/e2e/character-life-navigation.spec.ts
index eb37f236..193c63ab 100644
--- a/tests/e2e/character-life-navigation.spec.ts
+++ b/tests/e2e/character-life-navigation.spec.ts
@@ -223,6 +223,7 @@ test('report calendar parser reconstructs absolute weeks independently', () => {
 });
 
 test('fulfillment states match strip and report', async ({ page }) => {
+  test.setTimeout(180000);
   await page.goto('/?mode=world-life');
   for (const kind of ['zero', 'shortage', 'precision', 'service', 'empty'] as const) {
     await importLife(page, reportFixture(kind));
```

The timeout is the first line inside the named test. Git records **one file changed, one insertion, zero deletions**. The starting working copy had CRLF (1493 lines); it was normalized to LF as explicitly required for this file, whose committed blob was LF. The final working file has **0 CR bytes and 1494 LF bytes**, SHA-256 **c7ae3eb2b05696d0c206a0e78945814e47fdb2befe5ad65436abf31aa1122565**, verified again after commit and the full gates/smoke/push. No setup, assertion, helper, import, other test or product code changed.

### New commit and exact-head identity

| Item | Exact value |
|---|---|
| C1.2d commit / final HEAD | **00e8edb0d5f0e84c6b043b4a942591ae782cd33f** |
| Final tree | **9b163c847ceaf14fd832550e6858b7b15d60b3ee** |
| Parent | d283e53854a8712476379f893fda5768615feb98 |
| Base | 4f31c51572b889b0630cf0df0eef57ce7ff08d65 |
| Branch | feat/p7c-c1-action-points |
| Message | test(e2e): allow fulfillment report test 180 s on slow runs |
| Remote ref | refs/heads/feat/p7c-c1-action-points on origin |
| Verified pushed remote HEAD | **00e8edb0d5f0e84c6b043b4a942591ae782cd33f** |

The commit body contains the exact owner quote, names the smoke timeout at d283e53854a8712476379f893fda5768615feb98, and states that setup/assertions are unchanged. It uses the usual Co-Authored-By: Codex <noreply@openai.com> trailer. UTF-8 owner text was checked before the commit.

The normal shared-runner commit phase refreshed tested-head.json to the new head/tree. The record was read and confirmed before C1.3c. All C1.3c phase headers name that same head/tree; gates, smoke and push enforce them with a clean worktree.

### Every executed runner phase

| Phase / full log | Child exit code(s) | Runner exit | Result |
|---|---|---:|---|
| [run:hold11-start-status](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/hold11-start-status.txt) | **0** | **0** | Empty porcelain at parent d283e53 before the edit |
| [run:fulfillment-target-1](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/fulfillment-target-1.txt) | **0** | **0** | CI=1, exactly **1 test passed**; named case **58.0 s**, Playwright total **1.3 min** |
| [run:green-typecheck-6](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-typecheck-6.txt) | **0** | **0** | All workspace packages passed; Svelte **0 errors, 0 warnings** |
| [commit:c1-2d](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/c1-2d.txt) | **0** (git add), **0** (git commit) | **0** | Exactly one allowlisted file committed; worktree clean |
| [quiet:quiet-c1-3c](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/quiet-c1-3c.txt) | **0 for all 3 sampling commands** | **0** | Passed round 3/12; mean **6.6%**, max **12%**, both ports free |
| [gates:gates-c1-3c](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/gates-c1-3c.txt) | **0,0,0,0,0,0,0** | **0** | All seven gates; **3,765 unit tests / 185 files**, **154 architecture tests** |
| [smoke:smoke-c1-3c](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/smoke-c1-3c.txt) | **0** | **0** | Full CI=1 smoke: **474 passed**, one worker; Playwright **46.3 min** |
| [push:push-c1-3c](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/push-c1-3c.txt) | **0** (push), **0** (ls-remote) | **0** | Fast-forward f82ad748 → 00e8edb0; remote equals tested HEAD |

The targeted run used the runner's run kind with CI=1 inherited from its invoking process. Its -g expression encoded spaces as **\x20** to preserve the exact selected name through the runner's Windows command handling:

```text
npx playwright test tests/e2e/character-life-navigation.spec.ts -g fulfillment\x20states\x20match\x20strip\x20and\x20report
```

The output confirms one selected test with exactly the requested title. The full smoke later selected all 474 tests independently of that target filter.

### UTC timestamps and durations

| Phase | UTC start → end on 2026-12-08 | Elapsed |
|---|---|---|
| hold11-start-status | 13:16:25.019Z → 13:16:25.294Z | 0.275 s |
| fulfillment-target-1 | 13:16:46.162Z → 13:18:03.894Z | **1 min 17.732 s** |
| green-typecheck-6 | 13:18:11.465Z → 13:18:56.206Z | **44.741 s** |
| c1-2d | 13:19:13.483Z → 13:19:14.533Z | 1.050 s |
| quiet-c1-3c | 13:19:25.484Z → 13:29:55.316Z | **10 min 29.832 s** |
| gates-c1-3c | 13:30:01.255Z → 13:34:36.829Z | **4 min 35.574 s** |
| smoke-c1-3c | 13:34:44.821Z → 14:21:15.584Z | **46 min 30.763 s** |
| push-c1-3c | 14:21:22.828Z → 14:21:28.770Z | **5.942 s** |

The first two quiet rounds missed the CPU maximum/mean limits within the same phase; this was the runner's authorized wait policy, not failed phase attempts. The final samples were 5,6,3,12,7%; all rounds had free ports.

### Seven gates and smoke totals at the new head

| Gate | Command | Exit | Result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | **0** | No diff errors |
| 2 | npm run lint | **0** | eslint --max-warnings=0 passed |
| 3 | npm run typecheck | **0** | All packages passed; Svelte 0 errors/warnings |
| 4 | npm run check:architecture | **0** | PASS; no violations, cycles or errors |
| 5 | npm run test:architecture | **0** | **154 passed, 0 failed**, 46814.7604 ms reported |
| 6 | npm test | **0** | **3,765 passed, 0 failed; 185/185 files**, Vitest **113.52 s** |
| 7 | npm run build | **0** | core/simulation TypeScript and UI production build passed |

Unit command UTC span: **13:32:13.107Z → 13:34:08.426Z** (115.319 s including command overhead). Vitest reported transform 20.85 s, import 125.00 s, aggregate tests 406.40 s and environment 98 ms; these parallel fields are not total wall time.

Full smoke command UTC span, including regression prebuild: **13:34:45.077Z → 14:21:15.263Z** (46 min 30.186 s). It discovered **474 tests**, ran one worker, and reported **474 passed (46.3m)**. The formerly timed-out case passed at row 37 in **59.1 s**. The same case had passed its separate CI=1 target run in 58.0 s. No assertions were weakened or skipped. Standard chunk-size and NO_COLOR/FORCE_COLOR warnings and slow-file notices remain in the full logs; each command exited 0.

### Push, PR tracking and handoff

The runner validated the seven zero exits in gates-c1-3c.txt and one zero exit in smoke-c1-3c.txt at the new tested head before running a regular **git push -u origin feat/p7c-c1-action-points**. No force option was used. The server reported **f82ad748..00e8edb0**, and git ls-remote returned:

```text
00e8edb0d5f0e84c6b043b4a942591ae782cd33f    refs/heads/feat/p7c-c1-action-points
```

Immediately after the push, existing [PR #125](https://github.com/tanntran2000/Build-Settlement/pull/125) was linked to this T3 thread for tracking, as required by the host. This did not create a PR, edit PR content, approve or merge it. No CI/review status was queried or claimed. Claude retains the PR/review and committed-evidence handoff.

### Log integrity

| Log | SHA-256 |
|---|---|
| hold11-start-status.txt | fd6b20d4479b2617ad13022bee2d0755553c93257cc409288b0c7630fcba40db |
| fulfillment-target-1.txt | 00d116c7bbc40aa98591f09f905555632e8534d7bb99ea2d7c368b7daa624a32 |
| green-typecheck-6.txt | 41c582897059a04d9dde519512c0c6ae2b7c5ba104f77c85e6633eb75928eda0 |
| c1-2d.txt | bed7145b4b705c6e912e159da7f369b10bbb111b39e75dc0460715082df94563 |
| quiet-c1-3c.txt | 7774eed3a3142abf02606da3cc20498daaae367daaba06f64ec46d9e7c32c3d9 |
| gates-c1-3c.txt | 1113ee69b7f41e0602bcc105520f9ff7f06881678ad527a807edd5ead33a3936 |
| smoke-c1-3c.txt | 38830bae3afa163beaf1388cf5908003f0bfa4115e74e2aff3bac71c6aab50c0 |
| push-c1-3c.txt | e533ddfcfe8cfd42bd02821347f40877f734b0b712526ec0d53868edda2f544c |

Final read-only status was empty and HEAD/tree were verified again after the push. No source edit followed the passing checks. The new commit and logs are retained in the assigned worktree/delivery environment. Recovery stash **810be7a6213e4716724164e514a40db0bb40b1aa** remains untouched; no git stash command, cleanup or merge occurred. No new worktree, runner, script or config was created. The requested report update is outside the checkout.

Current disposition: **all work authorized by HOLD 11 release is complete; hand back to Claude for PR review/evidence work.** No active runner HOLD exists.

## Historical HOLD 11 — C1.3b smoke timeout before owner-approved limit


## C1.3b — exact-head gates passed, full smoke failed, push not run

Builder: **gpt-6.1-sol / xhigh**. Date: **2026-12-08**. Claude accepted C1.2c and released quiet → gates → full CI=1 smoke → fast-forward push at the exact new head. PR #125 and merge remain Claude/owner work. The current brief requires **“Any failing phase is a HOLD; do not retry.”**

| Identity | Exact value |
|---|---|
| HEAD, all executed phase headers | **d283e53854a8712476379f893fda5768615feb98** |
| Tree, all executed phase headers | **532ed4e628d134ff066fcbecbb7f93cfa501f1a4** |
| Base | 4f31c51572b889b0630cf0df0eef57ce7ff08d65 |
| Branch | feat/p7c-c1-action-points |
| Pushed remote head in this release | **None — push was not run** |

The runner/config hashes were verified before execution and matched **e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9** / **01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951**. tested-head.json matched the required head/tree. HOLD.txt and all four new log labels were absent at start. Existing logs were preserved; no label was reused.

### Four phases

| Phase / full log | Child exit code(s) | Runner exit | Result | UTC start → end | Elapsed |
|---|---|---:|---|---|---|
| [quiet:quiet-c1-3b](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/quiet-c1-3b.txt) | **0 for all 10 sample commands** | **0** | Passed round 10/12; final CPU samples 12,4,6,7,3%; mean **6.4%**, max **12%**; ports 4173/4174 free | 09:06:14.610Z → 12:01:54.750Z | **2 h 55 min 40.140 s** wall time; see interruption note below |
| [gates:gates-c1-3b](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/gates-c1-3b.txt) | **0,0,0,0,0,0,0** | **0** | All seven §6 gates passed; **3,765 unit tests / 185 files**, **154 architecture tests** | 12:02:02.282Z → 12:07:21.010Z | **5 min 18.728 s** |
| [smoke:smoke-c1-3b](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/smoke-c1-3b.txt) | **1** | **1** | Full CI=1 smoke, 474 tests, one worker: **473 passed, 1 failed**; Playwright reported **51.3 min** | 12:07:29.013Z → runner HOLD 12:59:02.830Z | **51 min 33.817 s** |
| push:push-c1-3b | N/A | N/A | **Not run after HOLD**; no new remote-head verification | N/A | N/A |

All UTC times are on 2026-12-08. Gates and smoke were run only through the unchanged shared runner. The planned push would have used the fresh gates-c1-3b and smoke-c1-3b labels, rather than the older f82ad74 logs; it was never invoked.

### Quiet-phase transport interruption and wall-clock gap

While polling the already-running quiet phase, the tool transport reported **“gRPC code-mode host timed out waiting for execution outcome response”**, followed by **“The exec runtime was replaced. Stored values and running cells were lost. Prior external tool operations may have completed; inspect their results before retrying. You may continue with a fresh exec call.”**

The Builder read the existing quiet log and confirmed no HOLD file, then resumed waiting on the same existing process/session (75726). No quiet command was restarted or retried, no label changed, and no runner sample returned nonzero. The phase later completed successfully. The log has a gap from round 3 end **09:16:46.300Z** to round 4 start **11:30:50.618Z**; its cause is not established. The reported quiet wall duration includes that gap and is not a CPU/performance measurement. All 10 rounds had free ports; the first nine missed CPU thresholds within the same runner phase.

### Gates 1–7

| Gate | Command | Exit | Result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | **0** | No diff errors |
| 2 | npm run lint | **0** | eslint --max-warnings=0 passed |
| 3 | npm run typecheck | **0** | All workspace packages passed; Svelte **0 errors, 0 warnings** |
| 4 | npm run check:architecture | **0** | PASS, no violations/cycles/errors |
| 5 | npm run test:architecture | **0** | **154 passed, 0 failed**, reported 54987.7307 ms |
| 6 | npm test | **0** | **3,765 passed, 0 failed; 185/185 files**, Vitest **135.35 s** |
| 7 | npm run build | **0** | core/simulation TypeScript and UI production build passed |

The runner verified the exact head/tree and clean worktree before and after all seven gates. Unit command span: 12:04:25.571Z → 12:06:42.975Z (137.404 s including command overhead). Vitest reported transform 28.37 s, import 147.78 s, aggregate tests 470.77 s and environment 117 ms; those parallel fields are not total wall time.

### Sole smoke failure

```text
[chromium] tests/e2e/character-life-navigation.spec.ts:225:1
fulfillment states match strip and report
Test timeout of 60000ms exceeded.
Error: locator.textContent: Test timeout of 60000ms exceeded.
at expectReport (.../tests/e2e/character-life-navigation.helpers.ts:627:37)
at .../tests/e2e/character-life-navigation.spec.ts:240:5
```

The locator was waiting for:

```text
[data-life-view="reports"][data-life-window="report"] [aria-label="Weekly city report"]
  [data-letter="steward"] .letter-rows dt:text-is("Needs") + dd
```

The final smoke result was **1 failed, 473 passed (51.3m)** out of 474 discovered tests, using one worker. The failed row reported approximately 1.1 min. This is a test timeout while reading the report row, not a reported assertion-value mismatch; the root cause has not been established. The error context snapshot starts at Week 2 / Year 1 / Planning with the previous report retained. No conclusion about the missing/waited row or a load-related cause is made from this alone.

Smoke command span, including regression prebuild: **12:07:29.437Z → 12:59:02.815Z** (51 min 33.378 s). The regression build exited as part of the command before all 474 browser cases ran. The usual chunk-size and NO_COLOR/FORCE_COLOR warnings are preserved in the raw output; they are not substituted for the actual timeout failure.

The runner wrote **delivery/runner/HOLD.txt**, phase **smoke-c1-3b**, UTC **12:59:02.830Z**, with “No further attempt.” The Builder stopped: no rerun, source/test/config/timeout edit, push, PR action or merge followed. Only read-only evidence collection and this report update followed the failure.

### Failure artifacts and integrity

| Artifact | Location / SHA-256 |
|---|---|
| Quiet log | delivery/runner/quiet-c1-3b.txt — **ee821080d4e6e4c4b205d07e713d546e4b4969ffa36bef516d77c17547ba6ef3** |
| Gates log | delivery/runner/gates-c1-3b.txt — **5cdc69e5713d96e7bfc1a84fe4f6dcc237865e0a1eb852edc60b1dc41839bd2a** |
| Smoke log | delivery/runner/smoke-c1-3b.txt — **bc45ff90df039dc43456fe9f2273984ed86deab0ce1e1311eabbf167a9201e95** |
| [Error context](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/test-results/character-life-navigation--4dea7-ates-match-strip-and-report-chromium/error-context.md) | **9aca50c6bda0c0e576af1e355645c0f431232c451c281fa00dc76bad2c6a2a02** |
| [Playwright trace](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/test-results/character-life-navigation--4dea7-ates-match-strip-and-report-chromium/trace.zip) | **4856270674f65230aae4b7f728bf47c2f1c330bc1044df78e8180e93df3c4d1c** |

The error context and trace are retained at their generated test-results paths and were not overwritten or opened in an interactive trace viewer. This report records their hashes for Claude's inspection before a later authorized run.

### Current state and remote disposition

Read-only post-failure git status --porcelain returned empty. git rev-parse confirmed **d283e53854a8712476379f893fda5768615feb98**, tree **532ed4e628d134ff066fcbecbb7f93cfa501f1a4**. There were no code/test/config edits, new commits or stash commands in this release. The only requested manual file update is this local report outside the checkout.

**No new remote head was pushed or verified in C1.3b.** push-c1-3b.txt is absent. The old f82ad74 remote verification below is historical; it is not a claim about the current remote/PR head. No force-push, PR update or merge was attempted. Recovery stash **810be7a6213e4716724164e514a40db0bb40b1aa** remains retained.

Current disposition: **HOLD at smoke-c1-3b; explicit release required before any new phase or retry.** Claude retains PR #125 and the independent review/evidence handoff.

## Historical Correction 3 completion before C1.3b


## HOLD 10 release — 60000 ms import-test timeout, checks passed, C1.2c committed

Owner Tân, verbatim, 2026-12-08: **"Tăng timeout test đó (Recommended)"**.

The owner authorized only giving the existing test “round-trips 100 NPCs with full histories and interaction state within one MiB” a 60000 ms timeout, preserving its setup, assertions and line endings, then rerunning the full unit suite and typecheck and committing. The timeout adjustment is recorded for the later performance pass. This release adds no performance implementation or timing probe.

Claude preserved the prior failed phase as **delivery/runner/HOLD-10-unit-all-6-released.txt**. That file was checked present; HOLD.txt was absent before this released turn. The runner/config SHA-256 were checked first and remained **e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9** / **01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951**.

### Only new source edit in this released turn

File: packages/simulation/src/__tests__/npc-interaction-imports.test.ts. The existing test now ends:

```diff
@@ -211,4 +211,4 @@
     expect(exportText(persistence.recordsToSession(persistence.sessionToRecords('hundred', current)))).toBe(text);
     expect(current.npcs.map(npc => npc.life.history.recent.length)).toStrictEqual(Array<number>(100).fill(20));
   }
-});
+}, 60000);
```

No setup, assertion, helper, import or other test changed. LF was preserved: 0 CR bytes, 214 LF bytes before and after. SHA-256 changed **bda7aff9497240462a414816dbe75dee20141e34124fe4b3ff150efb20e0dd5c → a0b9b6d12c765aa7fff48abe1f90310350c9b5f55311cc2fa484bb99ad886e41**. The four prior Astra-fix file hashes remained unchanged throughout this turn.

### Results and runner phases

| Phase / log | Child exit code(s) | Runner exit | Result |
|---|---|---:|---|
| [red:red-astra-1](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/red-astra-1.txt), prior turn | 1, expected | 0 | Both predicted failures matched |
| [run:green-astra-1](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-astra-1.txt), HOLD 9 release | 0 | 0 | **19/19 interaction tests passed**, 48.84 s |
| [run:unit-all-7](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/unit-all-7.txt) | **0** | **0** | **3,765/3,765 passed; 185/185 files**, **106.10 s** Vitest duration |
| [run:green-typecheck-5](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-typecheck-5.txt) | **0** | **0** | core, simulation, persistence, content and UI passed; **Svelte 0 errors, 0 warnings** |
| [commit:c1-2c](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/c1-2c.txt) | **0** (git add), **0** (git commit) | **0** | All 5 paths allowlisted; committed and clean worktree verified |
| [run:green-status-3](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-status-3.txt) | **0** | **0** | Empty porcelain at new HEAD |
| [run:green-log-3](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-log-3.txt) | **0** | **0** | Expected four-commit history from base |

All new phases passed on their first execution. No label was reused, no failed run was retried in this release, and no new HOLD.txt exists.

| Phase | UTC start → end (2026-12-08) | Runner elapsed |
|---|---|---|
| unit-all-7 | 09:00:06.993Z → 09:01:54.515Z | **107.522 s** |
| green-typecheck-5 | 09:02:02.913Z → 09:02:46.227Z | **43.314 s** |
| c1-2c | 09:03:08.500Z → 09:03:09.181Z | 0.681 s |
| green-status-3 | 09:03:15.550Z → 09:03:15.652Z | 0.102 s |
| green-log-3 | 09:03:25.315Z → 09:03:25.412Z | 0.097 s |

Vitest's reported 106.10 s is suite wall duration; its parallel aggregate fields were transform 19.60 s, import 120.27 s, tests 374.29 s and environment 86 ms. No separate successful per-case timing is claimed. The old 5726 ms / 5000 ms timeout failure is preserved below and in the released HOLD evidence.

### Commit, HEAD, tree and files

| Item | Exact value |
|---|---|
| New commit / HEAD | **d283e53854a8712476379f893fda5768615feb98** |
| New tree | **532ed4e628d134ff066fcbecbb7f93cfa501f1a4** |
| Parent | f82ad7483d59710849432a8480372754212f4224 |
| Base | 4f31c51572b889b0630cf0df0eef57ce7ff08d65 |
| Branch | feat/p7c-c1-action-points |
| Message | fix(simulation): order rest recovery and integer action writes |
| Commit size | **5 files, 63 insertions, 15 deletions** |

The commit body mentions the 60000 ms import-test timeout, its unchanged setup/assertions and the later performance pass. Trailer: Co-Authored-By: Codex <noreply@openai.com>. The normal shared-runner commit phase refreshed tested-head.json to the new head/tree; the Builder did not manually edit that record.

The full unit suite and typecheck ran on parent f82ad74 plus exactly the five-file diff committed as d283e538. No source edit followed the passing checks. The later quiet/gates/smoke/push sequence at this new head has **not** been run or claimed in this turn.

| Committed file | Purpose | Current working-file SHA-256 | Line endings |
|---|---|---|---|
| packages/simulation/src/character-life-command.ts | Merge sorted unique recovered IDs into the frozen npcLife report | **573aefc27a926b5af14f99a9a1359835dd85ea4cfeb1bc8cfe3c0ae5ca3b88eb** | CRLF, 174 lines |
| packages/simulation/src/npc-interaction-command.ts | Truncate every affected C1 stat sum before clamping | **9487532745b8260e88e832f833eb0be2db1128b7151c7ee78eddbfe5c609d5d2** | LF, 72 lines |
| packages/simulation/src/npc-interaction-week.ts | Integer Order rest Stress and same-week recovery/history IDs | **a2509327a2368df4977679d793bf5497d1d6f5058c2913c6fc7efeab8b918e65** | LF, 31 lines |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | Two regression blocks; existing tests/assertions unchanged | **546697e2708bd7b60f9721cecc8afd1d9039e2212d7ef7d285f13622128199ca** | LF, 510 lines |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | Only the named test gets 60000 ms | **a0b9b6d12c765aa7fff48abe1f90310350c9b5f55311cc2fa484bb99ad886e41** | LF, 214 lines |

Post-commit working-file hashes were verified. All five paths are in the unchanged allowlist. No migration, validator, saved value, data, dependency, runner or config changed. Recovery stash **810be7a6213e4716724164e514a40db0bb40b1aa** remains retained; no git stash command was used.

### Full C1.2c commit diff

```diff
diff --git a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
index ade240ca..dff6148d 100644
--- a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
@@ -211,4 +211,4 @@ it('round-trips 100 NPCs with full histories and interaction state within one Mi
     expect(exportText(persistence.recordsToSession(persistence.sessionToRecords('hundred', current)))).toBe(text);
     expect(current.npcs.map(npc => npc.life.history.recent.length)).toStrictEqual(Array<number>(100).fill(20));
   }
-});
+}, 60000);
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index d6070f11..30b1af01 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -467,6 +467,41 @@ it('ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged
   }
 });
 
+it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
+  for (const [stress, expectedStress] of [[100, 80], [85, 65]]) {
+    let state = fixture();
+    const npcId = state.npcs[0].character.id;
+    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
+    Object.assign(state.npcs[0].life, { stress, working: false });
+    const opening = imported(state), closed = end(act(opening, 'orderRest'));
+    const npc = closed.next.npcs[0];
+    expect(npc.life.stress).toBe(expectedStress);
+    expect(npc.life.working).toBe(true);
+    expect(npc.life.history.counters.recovered).toBe(1);
+    expect(npc.life.history.recent.filter(event => event.kind === 'recovered'))
+      .toStrictEqual([{ week: closed.next.city.world.week, kind: 'recovered' }]);
+    expect(closed.report!.npcLife).toStrictEqual({ exhausted: [], recovered: [npcId], birthdays: [] });
+    expect(Object.isFrozen(closed.report!.npcLife)).toBe(true);
+    expect(Object.isFrozen(closed.report!.npcLife!.recovered)).toBe(true);
+    expect(npc.interaction.orderedRest).toBe(false);
+    expect(npc.postTileId).toBe('field-1');
+    expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(npc.character.skills);
+  }
+});
+
+it('AstraP2: Talk truncates imported fractional familiarity to an integer', () => {
+  const candidate = fixture();
+  candidate.npcs[0].character.relationshipToPlayer.familiarity = 50.5;
+  const state = imported(candidate), before = bytes(state), next = act(state, 'talk');
+  expect(next.npcs[0].character.relationshipToPlayer.familiarity).toBe(53);
+  expect(Number.isInteger(next.npcs[0].character.relationshipToPlayer.familiarity)).toBe(true);
+  expect(next).toStrictEqual(expectedDone(state, 'talk', expected => {
+    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
+    expected.npcs[0].character.relationshipToPlayer.trust = 52;
+  }));
+  expect(bytes(state)).toBe(before);
+});
+
 it('control: an empty week already omits the interactions property entirely', () => {
   const state = fixture(), before = bytes(state), result = end(state);
   expect(Object.hasOwn(result.report!, 'interactions')).toBe(false);
diff --git a/packages/simulation/src/character-life-command.ts b/packages/simulation/src/character-life-command.ts
index 3355eaf8..235f3019 100644
--- a/packages/simulation/src/character-life-command.ts
+++ b/packages/simulation/src/character-life-command.ts
@@ -131,6 +131,12 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha
         settleDepartingEquipment(next, householdWeek.leftIds);
       }
       const interactionWeek = runInteractionWeek(next, { week, seed: worldSeed });
+      if (interactionWeek.recovered.length) {
+        const npcLife = { ...(report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] }),
+          recovered: [...new Set([...(report.npcLife?.recovered ?? []), ...interactionWeek.recovered])].sort() };
+        Object.freeze(npcLife.exhausted); Object.freeze(npcLife.recovered); Object.freeze(npcLife.birthdays);
+        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
+      }
       if (interactionWeek.report) report = Object.freeze({ ...report, interactions: interactionWeek.report });
       const market = acquisitionWeekReport(worldSeed, session.city.society!.acquisition, report.week);
       const { left, notices } = householdWeek.report;
diff --git a/packages/simulation/src/npc-interaction-command.ts b/packages/simulation/src/npc-interaction-command.ts
index 76e2e155..33e1ea8a 100644
--- a/packages/simulation/src/npc-interaction-command.ts
+++ b/packages/simulation/src/npc-interaction-command.ts
@@ -42,24 +42,24 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r
     const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
     if (action === 'talk') {
       const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
-      relationship.familiarity = clamp(relationship.familiarity + scale(rules.actions.talk.familiarity, effects));
-      relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));
+      relationship.familiarity = clamp(Math.trunc(relationship.familiarity + scale(rules.actions.talk.familiarity, effects)));
+      relationship.trust = clamp(Math.trunc(relationship.trust + scale(rules.actions.talk.trust, effects)));
     } else if (action === 'gift') {
       const items = next.city.society!.items, rarity = ITEM_CATALOG[items.storage[storageIndex].item.defId].rarity;
       const affection = rules.actions.gift.affectionByRarity[rarity];
-      relationship.affection = clamp(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]]));
+      relationship.affection = clamp(Math.trunc(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]])));
       items.storage.splice(storageIndex, 1);
     } else if (action === 'praise') {
       const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
-      relationship.respect = clamp(relationship.respect + scale(rules.actions.praise.respect, effects));
-      npc.life.mind = clamp(npc.life.mind + scale(rules.actions.praise.mind, effects));
+      relationship.respect = clamp(Math.trunc(relationship.respect + scale(rules.actions.praise.respect, effects)));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + scale(rules.actions.praise.mind, effects)));
       npc.character.needs.recognition = 100;
     } else if (action === 'discipline') {
       const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
-      relationship.fear = clamp(relationship.fear + rules.actions.discipline.fear);
-      relationship.resentment = clamp(relationship.resentment + scale(rules.actions.discipline.resentment, effects));
-      npc.household.obedience = clamp(npc.household.obedience + rules.actions.discipline.obedience);
-      npc.life.mind = clamp(npc.life.mind + rules.actions.discipline.mind);
+      relationship.fear = clamp(Math.trunc(relationship.fear + rules.actions.discipline.fear));
+      relationship.resentment = clamp(Math.trunc(relationship.resentment + scale(rules.actions.discipline.resentment, effects)));
+      npc.household.obedience = clamp(Math.trunc(npc.household.obedience + rules.actions.discipline.obedience));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + rules.actions.discipline.mind));
     } else npc.interaction.orderedRest = true;
     const completed = action as SimpleAction;
     npc.interaction.lastActionWeek[completed] = next.city.world.week;
diff --git a/packages/simulation/src/npc-interaction-week.ts b/packages/simulation/src/npc-interaction-week.ts
index 631db2e2..6304cf5b 100644
--- a/packages/simulation/src/npc-interaction-week.ts
+++ b/packages/simulation/src/npc-interaction-week.ts
@@ -1,24 +1,31 @@
-import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { recordNpcLifeEvent } from './npc-life-week.js';
 
 // The dispatcher owns this detached closing session, just as runMansionWeek
 // owns its Player/NPC inputs. No extra full-session clone is needed here.
 export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): {
-  session: CharacterLifeSessionState; report: InteractionReport | undefined;
+  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
 } {
   const actions: InteractionReport['actions'] = [];
+  const recovered: string[] = [];
   for (const { npcId, action, outcome } of session.player.actions.entries) {
     if (npcId !== null && action !== 'training') actions.push({ npcId, action, outcome });
   }
   for (const npc of [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)) {
     if (!npc.interaction.orderedRest) continue;
     const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
-    npc.life.stress = Math.min(100, Math.max(0, npc.life.stress + delta));
+    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
+    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
+      npc.life.working = true;
+      recordNpcLifeEvent(npc.life, input.week, 'recovered');
+      recovered.push(npc.character.id);
+    }
     npc.interaction.orderedRest = false;
   }
   session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
-  if (!actions.length) return { session, report: undefined };
+  if (!actions.length) return { session, report: undefined, recovered };
   const report: InteractionReport = { actions, requests: [], expired: [] };
   for (const row of actions) Object.freeze(row);
   Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired); Object.freeze(report);
-  return { session, report };
+  return { session, report, recovered };
 }
```

Current disposition: **planned HOLD for Claude's review and the next C1.3 release**. The worktree is clean and the new commit is retained locally. No push, PR or merge occurred in this turn; the earlier remote f82ad74 result below is historical and does not claim this new commit was pushed.

## Historical HOLD 10 — full unit timeout before owner-approved adjustment


## HOLD 9 release — dispatcher patched, GREEN passed, new HOLD at unit-all-6

Owner Tân, verbatim, 2026-12-08: **"Làm tiếp theo luật patch (Recommended)"**. This release applies the earlier **"Làm tiếp + luật patch (Recommended)"** rule: fresh-read the CRLF dispatcher, retry once for that file only, then GREEN/unit/typecheck/commit; a second edit failure or any failing run is a HOLD.

The dispatcher was re-read in full before its single retry. The only new source edit in this released turn is six lines immediately after runInteractionWeek: if recovered IDs exist, construct npcLife from the existing report (or three empty arrays), union and sort the recovered IDs with Set + sort, freeze all three arrays and the npcLife object, then freeze the enclosing report. No End Week step was moved, no existing dispatcher code was deleted, and the other three files retained their prior hashes. The patch succeeded; CRLF was preserved (168 → 174 CRLF lines).

Runner and config SHA-256 were checked again and matched the unchanged approved values e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9 / 01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951. No runner HOLD existed at the start of the release.

### Results

| Phase / action | Child/tool exit | Runner exit | Result |
|---|---:|---:|---|
| red:red-astra-1 (prior turn) | 1, expected | 0 | Both predicted failures matched: working false at Stress 80; familiarity 53.5 instead of 53 |
| Single authorized dispatcher patch | **0** | N/A | Applied successfully; only this one file changed in the released turn |
| [run:green-astra-1](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/green-astra-1.txt) | **0** | **0** | **19/19 passed**, one file; 48.84 s Vitest duration (46.05 s test execution) |
| [run:unit-all-6](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/unit-all-6.txt) | **1** | **1** | **3,764 passed / 1 failed**, 3,765 total; 184 files passed / 1 failed, 185 total; **140.87 s** Vitest duration |
| run:green-typecheck-5 | N/A | N/A | Not run after HOLD |
| commit:c1-2c | N/A | N/A | **No new commit**; message file not created |
| New final runner status/log labels | N/A | N/A | Not run after HOLD; direct read-only Git evidence collected |

Label deviation: unit-all-5.txt already exists from the earlier HOLD 8 release. The runner's no-reuse rule therefore required the fresh **unit-all-6** label. This was announced before execution; the npm test command was unchanged.

GREEN UTC: 2026-12-08T08:52:38.975Z → 08:53:31.383Z (52.408 s runner phase). Unit UTC: 08:53:38.794Z → failed command end 08:56:01.490Z, runner HOLD at 08:56:01.497Z (142.703 s to HOLD). Both runner headers identify committed HEAD f82ad7483d59710849432a8480372754212f4224 and tree 63dcc87e11c1612b9fa13107ead00c1eb6d22f87, plus the four-file uncommitted diff below.

GREEN log SHA-256: **4b23d2b3c19f4a7ae067bf2878978e5d865e7aeb39b7352e6ada1bd7790284a9**. Unit log SHA-256: **b52a06ce95f5000db0abf82f30f8305dea17a283d32ad8b2d3c9dab619da91fc**.

### Sole failure and new HOLD

```text
FAIL packages/simulation/src/__tests__/npc-interaction-imports.test.ts
> round-trips 100 NPCs with full histories and interaction state within one MiB
Error: Test timed out in 5000ms.
packages/simulation/src/__tests__/npc-interaction-imports.test.ts:190:1
```

Vitest reported **5726 ms** for that failed case and 9487 ms for its five-test file. This test file is unchanged by the current fix; Git status lists only the four files below. The failure report contains a timeout, with no reported assertion-value mismatch. The earlier passing f82ad74 C1.3 unit suite included this test, but the current evidence alone does not establish whether the elapsed-time cause is machine load, timeout sensitivity, or a regression. No retry, timing probe or timeout edit was performed.

Both new Astra tests passed in GREEN, including the 100 → 80 recovery/history/report/next-opening scenario, the 85 → 65 normal-P7-A-recovery scenario with exactly one recovered event, and the imported 50.5 → 53 Talk scenario with integer and source-preservation checks. This targeted result does not turn the failed full suite into a pass.

The shared runner created **delivery/runner/HOLD.txt** for phase unit-all-6, UTC **2026-12-08T08:56:01.497Z**, with “No further attempt.” The Builder obeyed the release's “Any failing run is a HOLD”: no retry, typecheck, commit, source edit or runner phase followed. Only read-only evidence collection and this report update followed.

### Current uncommitted state and hashes

**New commit: none. HEAD remains f82ad7483d59710849432a8480372754212f4224; committed tree remains 63dcc87e11c1612b9fa13107ead00c1eb6d22f87.** The working-tree diff is not represented by that committed tree, and tested-head.json was not changed by the Builder.

| File | Starting SHA-256 before Correction 3 | Current SHA-256 | Line endings |
|---|---|---|---|
| packages/simulation/src/character-life-command.ts | 0f9b84fa52af037c1f467f6cffd0f04beed5527386a8373a7c17a540bc0575db | **573aefc27a926b5af14f99a9a1359835dd85ea4cfeb1bc8cfe3c0ae5ca3b88eb** | CRLF preserved, 168 → 174 lines |
| packages/simulation/src/npc-interaction-command.ts | d4604ab4b87929d05e7ae1fc0ff9d3ea451f83d067266cdc7be1ea21a9ebb763 | **9487532745b8260e88e832f833eb0be2db1128b7151c7ee78eddbfe5c609d5d2** | LF preserved, 72 lines; unchanged from HOLD 9 partial diff |
| packages/simulation/src/npc-interaction-week.ts | 684ff91536bb052243024da471c3b9fe5ce4110ccc7df5b48b676201d9490d2a | **a2509327a2368df4977679d793bf5497d1d6f5058c2913c6fc7efeab8b918e65** | LF preserved, 31 lines; unchanged from HOLD 9 partial diff |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | e63eaa05dea448b0c437eda6e9048dcd6e95cd5411ce0c6d213d7bb3cb2a0481 | **546697e2708bd7b60f9721cecc8afd1d9039e2212d7ef7d285f13622128199ca** | LF preserved, 510 lines; unchanged from HOLD 9 partial diff |

Exactly four modified files, no staged changes or new source files. Diff stat: **4 files, 62 insertions, 14 deletions**. No existing test or assertion was changed. No source save, migration, validator, data, performance code, stash, push, PR or merge changed in this release. Recovery stash 810be7a6213e4716724164e514a40db0bb40b1aa remains retained for Claude.

### Full current diff of all four files

```diff
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index d6070f11..30b1af01 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -467,6 +467,41 @@ it('ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged
   }
 });
 
+it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
+  for (const [stress, expectedStress] of [[100, 80], [85, 65]]) {
+    let state = fixture();
+    const npcId = state.npcs[0].character.id;
+    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
+    Object.assign(state.npcs[0].life, { stress, working: false });
+    const opening = imported(state), closed = end(act(opening, 'orderRest'));
+    const npc = closed.next.npcs[0];
+    expect(npc.life.stress).toBe(expectedStress);
+    expect(npc.life.working).toBe(true);
+    expect(npc.life.history.counters.recovered).toBe(1);
+    expect(npc.life.history.recent.filter(event => event.kind === 'recovered'))
+      .toStrictEqual([{ week: closed.next.city.world.week, kind: 'recovered' }]);
+    expect(closed.report!.npcLife).toStrictEqual({ exhausted: [], recovered: [npcId], birthdays: [] });
+    expect(Object.isFrozen(closed.report!.npcLife)).toBe(true);
+    expect(Object.isFrozen(closed.report!.npcLife!.recovered)).toBe(true);
+    expect(npc.interaction.orderedRest).toBe(false);
+    expect(npc.postTileId).toBe('field-1');
+    expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(npc.character.skills);
+  }
+});
+
+it('AstraP2: Talk truncates imported fractional familiarity to an integer', () => {
+  const candidate = fixture();
+  candidate.npcs[0].character.relationshipToPlayer.familiarity = 50.5;
+  const state = imported(candidate), before = bytes(state), next = act(state, 'talk');
+  expect(next.npcs[0].character.relationshipToPlayer.familiarity).toBe(53);
+  expect(Number.isInteger(next.npcs[0].character.relationshipToPlayer.familiarity)).toBe(true);
+  expect(next).toStrictEqual(expectedDone(state, 'talk', expected => {
+    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
+    expected.npcs[0].character.relationshipToPlayer.trust = 52;
+  }));
+  expect(bytes(state)).toBe(before);
+});
+
 it('control: an empty week already omits the interactions property entirely', () => {
   const state = fixture(), before = bytes(state), result = end(state);
   expect(Object.hasOwn(result.report!, 'interactions')).toBe(false);
diff --git a/packages/simulation/src/character-life-command.ts b/packages/simulation/src/character-life-command.ts
index 3355eaf8..235f3019 100644
--- a/packages/simulation/src/character-life-command.ts
+++ b/packages/simulation/src/character-life-command.ts
@@ -131,6 +131,12 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha
         settleDepartingEquipment(next, householdWeek.leftIds);
       }
       const interactionWeek = runInteractionWeek(next, { week, seed: worldSeed });
+      if (interactionWeek.recovered.length) {
+        const npcLife = { ...(report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] }),
+          recovered: [...new Set([...(report.npcLife?.recovered ?? []), ...interactionWeek.recovered])].sort() };
+        Object.freeze(npcLife.exhausted); Object.freeze(npcLife.recovered); Object.freeze(npcLife.birthdays);
+        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
+      }
       if (interactionWeek.report) report = Object.freeze({ ...report, interactions: interactionWeek.report });
       const market = acquisitionWeekReport(worldSeed, session.city.society!.acquisition, report.week);
       const { left, notices } = householdWeek.report;
diff --git a/packages/simulation/src/npc-interaction-command.ts b/packages/simulation/src/npc-interaction-command.ts
index 76e2e155..33e1ea8a 100644
--- a/packages/simulation/src/npc-interaction-command.ts
+++ b/packages/simulation/src/npc-interaction-command.ts
@@ -42,24 +42,24 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r
     const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
     if (action === 'talk') {
       const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
-      relationship.familiarity = clamp(relationship.familiarity + scale(rules.actions.talk.familiarity, effects));
-      relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));
+      relationship.familiarity = clamp(Math.trunc(relationship.familiarity + scale(rules.actions.talk.familiarity, effects)));
+      relationship.trust = clamp(Math.trunc(relationship.trust + scale(rules.actions.talk.trust, effects)));
     } else if (action === 'gift') {
       const items = next.city.society!.items, rarity = ITEM_CATALOG[items.storage[storageIndex].item.defId].rarity;
       const affection = rules.actions.gift.affectionByRarity[rarity];
-      relationship.affection = clamp(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]]));
+      relationship.affection = clamp(Math.trunc(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]])));
       items.storage.splice(storageIndex, 1);
     } else if (action === 'praise') {
       const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
-      relationship.respect = clamp(relationship.respect + scale(rules.actions.praise.respect, effects));
-      npc.life.mind = clamp(npc.life.mind + scale(rules.actions.praise.mind, effects));
+      relationship.respect = clamp(Math.trunc(relationship.respect + scale(rules.actions.praise.respect, effects)));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + scale(rules.actions.praise.mind, effects)));
       npc.character.needs.recognition = 100;
     } else if (action === 'discipline') {
       const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
-      relationship.fear = clamp(relationship.fear + rules.actions.discipline.fear);
-      relationship.resentment = clamp(relationship.resentment + scale(rules.actions.discipline.resentment, effects));
-      npc.household.obedience = clamp(npc.household.obedience + rules.actions.discipline.obedience);
-      npc.life.mind = clamp(npc.life.mind + rules.actions.discipline.mind);
+      relationship.fear = clamp(Math.trunc(relationship.fear + rules.actions.discipline.fear));
+      relationship.resentment = clamp(Math.trunc(relationship.resentment + scale(rules.actions.discipline.resentment, effects)));
+      npc.household.obedience = clamp(Math.trunc(npc.household.obedience + rules.actions.discipline.obedience));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + rules.actions.discipline.mind));
     } else npc.interaction.orderedRest = true;
     const completed = action as SimpleAction;
     npc.interaction.lastActionWeek[completed] = next.city.world.week;
diff --git a/packages/simulation/src/npc-interaction-week.ts b/packages/simulation/src/npc-interaction-week.ts
index 631db2e2..6304cf5b 100644
--- a/packages/simulation/src/npc-interaction-week.ts
+++ b/packages/simulation/src/npc-interaction-week.ts
@@ -1,24 +1,31 @@
-import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { recordNpcLifeEvent } from './npc-life-week.js';
 
 // The dispatcher owns this detached closing session, just as runMansionWeek
 // owns its Player/NPC inputs. No extra full-session clone is needed here.
 export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): {
-  session: CharacterLifeSessionState; report: InteractionReport | undefined;
+  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
 } {
   const actions: InteractionReport['actions'] = [];
+  const recovered: string[] = [];
   for (const { npcId, action, outcome } of session.player.actions.entries) {
     if (npcId !== null && action !== 'training') actions.push({ npcId, action, outcome });
   }
   for (const npc of [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)) {
     if (!npc.interaction.orderedRest) continue;
     const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
-    npc.life.stress = Math.min(100, Math.max(0, npc.life.stress + delta));
+    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
+    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
+      npc.life.working = true;
+      recordNpcLifeEvent(npc.life, input.week, 'recovered');
+      recovered.push(npc.character.id);
+    }
     npc.interaction.orderedRest = false;
   }
   session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
-  if (!actions.length) return { session, report: undefined };
+  if (!actions.length) return { session, report: undefined, recovered };
   const report: InteractionReport = { actions, requests: [], expired: [] };
   for (const row of actions) Object.freeze(row);
   Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired); Object.freeze(report);
-  return { session, report };
+  return { session, report, recovered };
 }
```

## Historical HOLD 9 — prior dispatcher context-guard failure


## Correction 3 — HOLD after dispatcher edit context guard

Owner Tân, verbatim, 2026-12-08: **"Builder sửa cả 2 (Recommended)"**.

Binding plan Correction 3: docs/p7-npc-design commit 00d0a4ad7224b45e59252f68613d5681b6f68cd1, local binding-plan-00d0a4a.md SHA-256 **7c226632ad837c8ef32627148a7201e68979af588463373a9e063c5752a03203**. The whole Correction 3 section was read. Astra's complete astra-review/astra-round1.md was read and hashed: **e7ffa2a4f75ec46f624726904e9fbb63241a8758f7be51a8c7dcd6eb44e4a8b1**.

Runner/config were verified first and unchanged: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9 / 01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951. Initial runner status was clean at HEAD **f82ad7483d59710849432a8480372754212f4224**, committed tree **63dcc87e11c1612b9fa13107ead00c1eb6d22f87**.

### RED result

Exactly two new it blocks were added; no existing test or assertion was changed. Both fixtures pass through the real v16 codec. The selected RED run used the runner's existing red kind so its expected nonzero child exit would be recorded correctly instead of creating an automatic runner HOLD:

```text
red:red-astra-1 -- npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts -t AstraP[12]:
```

| Test | Predicted first failure | Observed first failure | Match |
|---|---|---|---|
| AstraP1: Order rest recovers an exhausted posted NPC exactly once | Stress is 80, but working remains false | AssertionError: expected false to be true, npc-interaction-simple.test.ts:479:30; the preceding Stress=80 assertion passed | **yes** |
| AstraP2: Talk truncates imported fractional familiarity to an integer | Talk writes 53.5 instead of 53 | AssertionError: expected 53.5 to be 53, npc-interaction-simple.test.ts:496:67 | **yes** |

RED totals: **2 expected failures, 17 skipped by the deliberate name filter**, 19 tests total; Vitest duration **1.69 s**, test execution 99 ms. Child exit **1**, runner exit **0**. UTC 2026-12-08T08:46:07.863Z → 08:46:12.075Z. Log: delivery/runner/red-astra-1.txt, SHA-256 **c6e8127e13f2066db15f30331ef92c111072996c56f3b6a81217eb548ea567a4**.

The P1 block also contains an 85 → 65 scenario where P7-A already recovers at 80 before C1 relief, and exact history/report/frozen-report/next-opening assertions. This control scenario is unverified because the first scenario failed in RED and GREEN was not run. P2 also checks Number.isInteger, the complete expected next state, and unchanged imported source bytes; these later assertions are likewise not claimed as passing.

### Partial implementation and own-tool HOLD

Applied successfully before the stop:

- npc-interaction-command.ts: nine relationship/Mind/obedience sums now use clamp(Math.trunc(old + delta)). Recognition remains the existing integer 100.
- npc-interaction-week.ts: truncates the post-relief Stress sum, recovers only a non-working NPC at or below P7A_TRIAL.stressResume, records recovered through recordNpcLifeEvent using input.week, and returns recovered IDs in the existing ID-ordered traversal.

The next edit was intended to keep runNpcLifeWeek → runHouseholdWeek → runInteractionWeek in the same order, merge the returned IDs with lifeWeek.report.recovered using Set + sort, and freeze/attach the combined npcLife report after the merge. That dispatcher edit **was not applied**.

The CRLF-preserving inline edit failed its context guard before WriteAllText. Tool command exit was **1**, with this exact diagnostic:

```text
HOLD: expected dispatcher context differs; no write performed.
At line:20 char:96
+ ... raction)) { throw 'HOLD: expected dispatcher context differs; no writ ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : OperationStopped: (HOLD: expected ...rite performed.:String) [], RuntimeException
    + FullyQualifiedErrorId : HOLD: expected dispatcher context differs; no write performed.
```

This is an own-tool error, not the permitted expected RED. The binding rule requires HOLD; the Builder stopped without retrying the edit or starting any GREEN phase. character-life-command.ts remains byte-identical to the starting file. No conclusion is made yet about why the context guard did not match. No product edit, test run or commit followed the error; only read-only evidence collection and this report update followed.

The error happened outside a runner phase, so the runner did not create HOLD.txt; a read-only check confirms it is absent. The Builder's HOLD still applies and requires an explicit release. The earlier one-retry exception for a failed apply_patch does not apply to this failed inline edit.

### Phases and pending work

| Phase/action | Child/tool exit | Runner exit | Result |
|---|---:|---:|---|
| run:astra-start-status | 0 | 0 | Empty porcelain; starting head/tree verified in runner header |
| red:red-astra-1 | 1 (expected) | 0 | Both predicted failures observed |
| Dispatcher CRLF-preserving edit | **1** | N/A | Own-tool context-guard error; no file write; **HOLD** |
| run:green-astra-1 | N/A | N/A | Not run after HOLD |
| Full unit suite | N/A | N/A | Not run after HOLD |
| run:green-typecheck-5 | N/A | N/A | Not run after HOLD |
| commit:c1-2c | N/A | N/A | **No new commit**; no message file created |
| New final status/log phases | N/A | N/A | Not run after HOLD; direct read-only Git evidence only |

Label note: the brief names run:unit-all-5, but unit-all-5.txt already exists from HOLD 8. The no-reuse rule requires a new label; **unit-all-6** was checked absent and announced as the proposed replacement. It has not been run or consumed.

HEAD remains **f82ad7483d59710849432a8480372754212f4224**, committed tree **63dcc87e11c1612b9fa13107ead00c1eb6d22f87**. These identify the original commit, not the uncommitted working-tree contents. tested-head.json was not changed by the Builder. The partial fix is incomplete: the dispatcher does not yet merge the returned recovery IDs into npcLife.recovered, and no GREEN result exists.

### Current file hashes and line endings

| File | Before SHA-256 | Current SHA-256 | Line endings |
|---|---|---|---|
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | e63eaa05dea448b0c437eda6e9048dcd6e95cd5411ce0c6d213d7bb3cb2a0481 | **546697e2708bd7b60f9721cecc8afd1d9039e2212d7ef7d285f13622128199ca** | LF preserved, 475 → 510 lines |
| packages/simulation/src/npc-interaction-command.ts | d4604ab4b87929d05e7ae1fc0ff9d3ea451f83d067266cdc7be1ea21a9ebb763 | **9487532745b8260e88e832f833eb0be2db1128b7151c7ee78eddbfe5c609d5d2** | LF preserved, 72 lines |
| packages/simulation/src/npc-interaction-week.ts | 684ff91536bb052243024da471c3b9fe5ce4110ccc7df5b48b676201d9490d2a | **a2509327a2368df4977679d793bf5497d1d6f5058c2913c6fc7efeab8b918e65** | LF preserved, 24 → 31 lines |
| packages/simulation/src/character-life-command.ts | 0f9b84fa52af037c1f467f6cffd0f04beed5527386a8373a7c17a540bc0575db | **0f9b84fa52af037c1f467f6cffd0f04beed5527386a8373a7c17a540bc0575db** | **Byte-identical**, CRLF preserved, 168 lines |

Read-only Git status shows exactly the first three files modified, with no staged changes or new source files. Diff stat: **3 files, 56 insertions, 14 deletions**. The source save, validators, migrations, data and existing assertions remain unchanged. No stash, push, PR or merge was performed. Recovery stash 810be7a6213e4716724164e514a40db0bb40b1aa remains retained for Claude.

### Exact current partial diff

```diff
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index d6070f11..30b1af01 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -467,6 +467,41 @@ it('ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged
   }
 });
 
+it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
+  for (const [stress, expectedStress] of [[100, 80], [85, 65]]) {
+    let state = fixture();
+    const npcId = state.npcs[0].character.id;
+    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
+    Object.assign(state.npcs[0].life, { stress, working: false });
+    const opening = imported(state), closed = end(act(opening, 'orderRest'));
+    const npc = closed.next.npcs[0];
+    expect(npc.life.stress).toBe(expectedStress);
+    expect(npc.life.working).toBe(true);
+    expect(npc.life.history.counters.recovered).toBe(1);
+    expect(npc.life.history.recent.filter(event => event.kind === 'recovered'))
+      .toStrictEqual([{ week: closed.next.city.world.week, kind: 'recovered' }]);
+    expect(closed.report!.npcLife).toStrictEqual({ exhausted: [], recovered: [npcId], birthdays: [] });
+    expect(Object.isFrozen(closed.report!.npcLife)).toBe(true);
+    expect(Object.isFrozen(closed.report!.npcLife!.recovered)).toBe(true);
+    expect(npc.interaction.orderedRest).toBe(false);
+    expect(npc.postTileId).toBe('field-1');
+    expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(npc.character.skills);
+  }
+});
+
+it('AstraP2: Talk truncates imported fractional familiarity to an integer', () => {
+  const candidate = fixture();
+  candidate.npcs[0].character.relationshipToPlayer.familiarity = 50.5;
+  const state = imported(candidate), before = bytes(state), next = act(state, 'talk');
+  expect(next.npcs[0].character.relationshipToPlayer.familiarity).toBe(53);
+  expect(Number.isInteger(next.npcs[0].character.relationshipToPlayer.familiarity)).toBe(true);
+  expect(next).toStrictEqual(expectedDone(state, 'talk', expected => {
+    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
+    expected.npcs[0].character.relationshipToPlayer.trust = 52;
+  }));
+  expect(bytes(state)).toBe(before);
+});
+
 it('control: an empty week already omits the interactions property entirely', () => {
   const state = fixture(), before = bytes(state), result = end(state);
   expect(Object.hasOwn(result.report!, 'interactions')).toBe(false);
diff --git a/packages/simulation/src/npc-interaction-command.ts b/packages/simulation/src/npc-interaction-command.ts
index 76e2e155..33e1ea8a 100644
--- a/packages/simulation/src/npc-interaction-command.ts
+++ b/packages/simulation/src/npc-interaction-command.ts
@@ -42,24 +42,24 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r
     const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
     if (action === 'talk') {
       const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
-      relationship.familiarity = clamp(relationship.familiarity + scale(rules.actions.talk.familiarity, effects));
-      relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));
+      relationship.familiarity = clamp(Math.trunc(relationship.familiarity + scale(rules.actions.talk.familiarity, effects)));
+      relationship.trust = clamp(Math.trunc(relationship.trust + scale(rules.actions.talk.trust, effects)));
     } else if (action === 'gift') {
       const items = next.city.society!.items, rarity = ITEM_CATALOG[items.storage[storageIndex].item.defId].rarity;
       const affection = rules.actions.gift.affectionByRarity[rarity];
-      relationship.affection = clamp(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]]));
+      relationship.affection = clamp(Math.trunc(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]])));
       items.storage.splice(storageIndex, 1);
     } else if (action === 'praise') {
       const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
-      relationship.respect = clamp(relationship.respect + scale(rules.actions.praise.respect, effects));
-      npc.life.mind = clamp(npc.life.mind + scale(rules.actions.praise.mind, effects));
+      relationship.respect = clamp(Math.trunc(relationship.respect + scale(rules.actions.praise.respect, effects)));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + scale(rules.actions.praise.mind, effects)));
       npc.character.needs.recognition = 100;
     } else if (action === 'discipline') {
       const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
-      relationship.fear = clamp(relationship.fear + rules.actions.discipline.fear);
-      relationship.resentment = clamp(relationship.resentment + scale(rules.actions.discipline.resentment, effects));
-      npc.household.obedience = clamp(npc.household.obedience + rules.actions.discipline.obedience);
-      npc.life.mind = clamp(npc.life.mind + rules.actions.discipline.mind);
+      relationship.fear = clamp(Math.trunc(relationship.fear + rules.actions.discipline.fear));
+      relationship.resentment = clamp(Math.trunc(relationship.resentment + scale(rules.actions.discipline.resentment, effects)));
+      npc.household.obedience = clamp(Math.trunc(npc.household.obedience + rules.actions.discipline.obedience));
+      npc.life.mind = clamp(Math.trunc(npc.life.mind + rules.actions.discipline.mind));
     } else npc.interaction.orderedRest = true;
     const completed = action as SimpleAction;
     npc.interaction.lastActionWeek[completed] = next.city.world.week;
diff --git a/packages/simulation/src/npc-interaction-week.ts b/packages/simulation/src/npc-interaction-week.ts
index 631db2e2..6304cf5b 100644
--- a/packages/simulation/src/npc-interaction-week.ts
+++ b/packages/simulation/src/npc-interaction-week.ts
@@ -1,24 +1,31 @@
-import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
+import { recordNpcLifeEvent } from './npc-life-week.js';
 
 // The dispatcher owns this detached closing session, just as runMansionWeek
 // owns its Player/NPC inputs. No extra full-session clone is needed here.
 export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): {
-  session: CharacterLifeSessionState; report: InteractionReport | undefined;
+  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
 } {
   const actions: InteractionReport['actions'] = [];
+  const recovered: string[] = [];
   for (const { npcId, action, outcome } of session.player.actions.entries) {
     if (npcId !== null && action !== 'training') actions.push({ npcId, action, outcome });
   }
   for (const npc of [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)) {
     if (!npc.interaction.orderedRest) continue;
     const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
-    npc.life.stress = Math.min(100, Math.max(0, npc.life.stress + delta));
+    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
+    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
+      npc.life.working = true;
+      recordNpcLifeEvent(npc.life, input.week, 'recovered');
+      recovered.push(npc.character.id);
+    }
     npc.interaction.orderedRest = false;
   }
   session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
-  if (!actions.length) return { session, report: undefined };
+  if (!actions.length) return { session, report: undefined, recovered };
   const report: InteractionReport = { actions, requests: [], expired: [] };
   for (const row of actions) Object.freeze(row);
   Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired); Object.freeze(report);
-  return { session, report };
+  return { session, report, recovered };
 }
```

Structural inspection used the required codebase-memory skill at Tier 2: a fast non-persisted index of the assigned checkout, symbol source/one-hop call trace and exact-path coverage. Production evidence paths had no recorded coverage gaps at generation 2026-12-08T08:43:42Z; test files were excluded and were read directly. This best-effort graph evidence was not treated as exhaustive coverage. The index wrote no graph artifact into the checkout; initial status was clean.

## Historical C1.3 completion before Astra round 1


## C1.3 — exact-head gates, full smoke and push

Date: **2026-12-08**. Builder: **gpt-6.1-sol / xhigh**. Claude accepted C1.2b and released the four phases in order: quiet → gates → smoke → push. PR creation belongs to Claude; no PR or merge was performed by the Builder.

Owner Tân, verbatim, 2026-12-08, on the tick HOLD:

> Chấp nhận, ghi vào đợt hiệu năng (Recommended)

Tick evidence (Correction 1 item 7) is Claude's work, not the Builder's. Claude reports End Week medians below 50 ms, occasional over-50 ms ticks also at base main on this machine, and about 2 ms added by C1. This section records that supplied disposition; the Builder ran no tick probe and made no performance change.

### Tested and pushed identity

| Item | Exact value |
|---|---|
| Tested HEAD, all four phase headers | **f82ad7483d59710849432a8480372754212f4224** |
| Tested tree, all four phase headers | **63dcc87e11c1612b9fa13107ead00c1eb6d22f87** |
| Base | 4f31c51572b889b0630cf0df0eef57ce7ff08d65 |
| Branch | feat/p7c-c1-action-points |
| Verified remote ref | **refs/heads/feat/p7c-c1-action-points** on origin |
| Verified remote HEAD | **f82ad7483d59710849432a8480372754212f4224** |

The tested-head.json record was read before execution and matched the required head/tree. The unchanged runner and config hashes were checked first:

- Runner SHA-256: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9.
- Config SHA-256: 01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951.

Every phase used only the existing shared runner and unchanged config. No phase failed, no retry or reused label was needed, and HOLD.txt is absent. No tracked file was edited or new commit made in this release; the requested local GREEN-REPORT.md update is outside the checkout. Gates and smoke each verified the exact head/tree and a clean worktree before and after execution; push verified them again.

### Four phases

| Phase / full log | Child exit code(s) | Runner exit | UTC start → end | Elapsed | Result |
|---|---|---:|---|---|---|
| [quiet](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/quiet.txt) | 0 for each of 12 sample commands | **0** | 06:23:44.564Z → 07:20:36.372Z | **56 min 51.808 s** | Passed on round 12/12: samples 0, 2, 2, 6, 0%; mean 2.0%, max 6%; ports 4173/4174 free |
| [gates](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/gates.txt) | 0, 0, 0, 0, 0, 0, 0 | **0** | 07:20:42.631Z → 07:24:32.162Z | **3 min 49.531 s** | All §6 gates 1–7 passed at the exact head |
| [smoke](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/smoke.txt) | 0 | **0** | 07:24:39.480Z → 08:04:05.760Z | **39 min 26.280 s** | CI=1 npm run test:smoke; **474 passed**, 1 worker; Playwright reported 39.2 min |
| [push](C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/push.txt) | 0 (push), 0 (ls-remote) | **0** | 08:04:14.676Z → 08:04:20.104Z | **5.428 s** | Regular push created the remote branch and set upstream; remote head verified equal to the tested head |

All UTC times above are on 2026-12-08. The quiet phase's first 11 valid samples missed its CPU thresholds; these were the runner's scheduled rounds within one phase, not failed phase attempts. Required ports were free in every round. The runner waited without a threshold change and passed on the last allowed round.

### Gates 1–7 and totals

| Gate | Command | Exit | Evidence/result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | **0** | No diff errors |
| 2 | npm run lint | **0** | eslint --max-warnings=0 passed |
| 3 | npm run typecheck | **0** | core, simulation, persistence, content and UI passed; Svelte 0 errors and 0 warnings |
| 4 | npm run check:architecture | **0** | PASS; no violations, cycles or errors |
| 5 | npm run test:architecture | **0** | **154 passed, 0 failed**; reported duration 38593.8857 ms |
| 6 | npm test | **0** | **3,763 passed, 0 failed; 185/185 files**; Vitest duration **99.35 s** |
| 7 | npm run build | **0** | core/simulation TypeScript and UI production build passed |

Unit command UTC span: 07:22:24.521Z → 07:24:05.845Z (101.324 s including command overhead). The reported Vitest wall duration is 99.35 s; aggregate parallel timing fields are transform 17.95 s, imports 118.06 s, tests 340.91 s, environment 89 ms.

Full smoke command UTC span: 07:24:39.766Z → 08:04:05.421Z (39 min 25.655 s including the pretest regression build). Playwright discovered **474 tests** and reported **474 passed (39.2m)**; the observed total is 474, rather than the base-context count of 473. No reduced smoke selection or skip was used.

The UI build and smoke prebuild emitted the existing chunk-size advisory; smoke also emitted NO_COLOR/FORCE_COLOR environment warnings and slow-file notices. Both commands exited 0. No config, test, source or performance change was made in response.

### Remote verification and handoff

The runner checked that gates.txt contains seven zero exits and smoke.txt contains one zero exit at the tested head before pushing. It then ran git push -u origin feat/p7c-c1-action-points and git ls-remote --heads origin feat/p7c-c1-action-points. The returned remote record was:

```text
f82ad7483d59710849432a8480372754212f4224    refs/heads/feat/p7c-c1-action-points
```

C1.3 gates and the authorized push are complete. Claude owns the next PR action and tick-evidence publication. Recovery stash 810be7a6213e4716724164e514a40db0bb40b1aa remains retained; no git stash command, cleanup, PR or merge was performed.

## Historical C1.2b follow-up and earlier GREEN evidence


## HOLD 8 release and owner decision

Owner Tân, verbatim, 2026-12-08:

> mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi

Performance work is deferred until the information is gathered and can be addressed together. This release authorizes only changing this one determinism test's timeout from 120000 to 600000 ms, preserving the two observation edits, rerunning the full suite and typecheck, and making the third commit. No performance implementation, setup change or assertion change was made. Earlier statements about measuring a 50 ms tick budget in C1.3 are superseded by this owner deferral; this turn makes no tick-budget verdict.

Claude's supplied diagnosis: the determinism test takes about 55 s alone and 120–123 s under the full parallel suite, with about 28 ms per command across approximately 1,200 commands, a pre-existing per-command cost. It passed in unit-all-2 and timed out in unit-all-4. These are Claude's reported measurements; the Builder ran no timing probe.

HOLD 8 originated at run:unit-all-4: 3,762 passed / 1 failed, 184 files passed / 1 failed, 133.31 s suite duration; the determinism case timed out at 120000 ms and reported 123057 ms. The targeted observation file had already passed all 16 tests. Claude preserved that stop as delivery/runner/HOLD-8-unit-all-4-released.txt. The Builder made no retry until this explicit release. The new release says any failing run is a HOLD with no retry; all runs in this released turn passed on their first execution.

The original observation order was owner Tân's **"Builder sửa ngay (Recommended)"**, 2026-12-08. It implements STEP0-HOLD.md line 178: advertise NPC_ACTION in Planning only when an owned NPC exists, using the existing session.npcs.length guard pattern before ANSWER_NOTICE.

Runner and config SHA-256 were checked before this released turn and matched:

- Runner: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9.
- Config: 01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951, unchanged 89-entry allowlist.

All three changed files were already allowlisted. The Builder did not edit any runner, config or script, and used no patch retry in this release. The only edit to npc-interaction-simple.test.ts in this release is the timeout line.

## Third commit and final repository state

| Item | SHA / value |
|---|---|
| Base | 4f31c51572b889b0630cf0df0eef57ce7ff08d65 |
| C1.1 | 3648acd255959d10f5fbf73d00db5ccebc8d2b2e — feat(core): npc interaction data, state and ruleset 16 |
| C1.2 | cd41a38015528edac12d227c93491240ca706c7c — feat(simulation): action points and simple npc actions |
| C1.2b / final HEAD | **f82ad7483d59710849432a8480372754212f4224 — fix(simulation): advertise npc action only with npcs** |
| Final tree | **63dcc87e11c1612b9fa13107ead00c1eb6d22f87** |
| Branch | feat/p7c-c1-action-points |
| Assigned checkout | C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 |

The third commit contains exactly these three files (16 insertions, 2 deletions):

1. packages/simulation/src/character-life-observation.ts — one guarded command-list entry.
2. packages/simulation/src/__tests__/character-life-observation.test.ts — one new it block covering zero and one owned NPC; complete known command lists and live-state validation are asserted.
3. packages/simulation/src/__tests__/npc-interaction-simple.test.ts — 120000 → 600000 timeout only; the setup, 100 NPCs, first Talk, 60-week replay and every assertion are unchanged.

The commit body explicitly records the timeout increase and performance deferral. The original 32 interaction tests across five files retain their count; the observation regression adds one case to the pre-follow-up suite total (3,762 → 3,763). No existing observation test, assertion, helper or import changed.

### Exact third-commit diff

```diff
diff --git a/packages/simulation/src/__tests__/character-life-observation.test.ts b/packages/simulation/src/__tests__/character-life-observation.test.ts
index 6c8a0cbb..2a2e6a2b 100644
--- a/packages/simulation/src/__tests__/character-life-observation.test.ts
+++ b/packages/simulation/src/__tests__/character-life-observation.test.ts
@@ -302,6 +302,20 @@ function reportFixture(): TileTrialReport {
   };
 }
 
+it('advertises NPC_ACTION in Planning only when an owned NPC exists', () => {
+  const made = createCharacterLifeSession(0, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
+  expect(made.success).toBe(true);
+  if (!made.success) throw Error(made.error.message);
+  const none = made.value;
+  expect([none.city.phase, none.npcs.length]).toStrictEqual(['planning', 0]);
+  expect(isLiveCharacterLifeSessionState(none)).toBe(true);
+  expect(observeCharacterLife(none, null).actionTypes).toStrictEqual(planningActions.filter(type => type !== 'RELEASE_NPC' && type !== 'NPC_ACTION'));
+  const one = withNpcs(none, NPC_TEST_KEYS.slice(0, 1));
+  expect([one.city.phase, one.npcs.length]).toStrictEqual(['planning', 1]);
+  expect(isLiveCharacterLifeSessionState(one)).toBe(true);
+  expect(observeCharacterLife(one, null).actionTypes).toStrictEqual(planningActions);
+});
+
 it('advertises ANSWER_NOTICE only for pending notices in Planning', () => {
   const session = life();
   session.npcs[0].household.notice = 'lifelong';
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index e223c020..d6070f11 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -449,7 +449,7 @@ it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () =
   }
   const first = replay(), second = replay();
   expect(second).toStrictEqual(first);
-}, 120000);
+}, 600000);
 
 it('ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged', () => {
   for (const status of ['servant', 'slave', 'lifelong'] as const) {
diff --git a/packages/simulation/src/character-life-observation.ts b/packages/simulation/src/character-life-observation.ts
index b65a6f6c..4e9a045e 100644
--- a/packages/simulation/src/character-life-observation.ts
+++ b/packages/simulation/src/character-life-observation.ts
@@ -120,7 +120,7 @@ export function observeCharacterLife(session: CharacterLifeSessionState, lastRep
         ...(acquisitionEnabled(city, 'guild') || acquisitionEnabled(city, 'auction-house') || acquisitionEnabled(city, 'slave-market') ? ['BUY_NPC'] as const : []),
         ...(acquisitionEnabled(city, 'auction-house') || acquisitionEnabled(city, 'slave-market') ? ['BID_NPC', 'WITHDRAW_BID'] as const : []),
         ...(acquisitionEnabled(city, 'slave-market') && session.npcs.length ? ['SELL_NPC'] as const : []),
-        ...(session.npcs.length ? ['RELEASE_NPC'] as const : []), 'NPC_ACTION',
+        ...(session.npcs.length ? ['RELEASE_NPC'] as const : []), ...(session.npcs.length ? ['NPC_ACTION'] as const : []),
         ...(session.npcs.some(npc => npc.household.notice !== null) ? ['ANSWER_NOTICE'] as const : [])],
     disabledReasons,
     settlement: { stocks: numbers(settlement.inventory, WEEKLY_RESOURCE_KEYS),
```

### File hashes and line endings

| File | Before SHA-256 at cd41a38 | Current SHA-256 | Line endings |
|---|---|---|---|
| packages/simulation/src/character-life-observation.ts | 1ace9f04a08e9bc5f4f71f19586fd21864285872993ed28068121f4e4be29a68 | **6680b8d1d5eb451d85ef4bdbac0a0d7e39f17cfcd09c60908c7caef13b757d97** | CRLF preserved, 148 lines |
| packages/simulation/src/__tests__/character-life-observation.test.ts | c35bf2be31b03c851da39968ced769ed4ed4ab38776ba847513640c489af3536 | **828f274fbf2c00d7c75c8befcf57905a933ca6664edc42badda59c5c51b87386** | CRLF preserved, 383 → 397 lines |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | d571bd494585d9b42442aff958fdb5609fdd3ddc95dbeaaa03be15229378bb1d | **e63eaa05dea448b0c437eda6e9048dcd6e95cd5411ce0c6d213d7bb3cb2a0481** | LF preserved; checked again after commit |

The two observation-file hashes are unchanged from the stopped observation turn. Only the simple-file hash changes under HOLD 8. The runner's Git warning about future CRLF conversion did not modify the working file: a post-commit raw read confirmed no CR characters and the hash above.

## Executed runner phases and durations

| Phase | Command / result | Child exit | Runner exit |
|---|---|---:|---:|
| run:green-observation-1 (before HOLD 8) | npx vitest run packages/simulation/src/__tests__/character-life-observation.test.ts — 16/16 passed, 1 file; 7.68 s total, 3.43 s test execution | 0 | 0 |
| run:unit-all-4 (preserved HOLD 8) | npm test — 3,762 passed / 1 timeout; 185 files total; 133.31 s total | 1 | 1 |
| **run:unit-all-5** | **npm test — 3,763/3,763 passed; 185/185 files; 115.12 s total** | **0** | **0** |
| **run:green-typecheck-4** | **npm run typecheck — core, simulation, persistence, content and UI passed; Svelte 0 errors, 0 warnings** | **0** | **0** |
| **commit:c1-2b** | Commit message delivery/c1-2b-message.txt; all 3 paths allowlisted; git add and git commit passed; clean worktree verified | **0 / 0** | **0** |
| **run:green-status-2** | git status --porcelain — empty output at final HEAD | **0** | **0** |
| **run:green-log-2** | git log --oneline 4f31c51..HEAD — exactly the three commits listed above | **0** | **0** |

The suite and typecheck ran against cd41a38015528edac12d227c93491240ca706c7c (tree 0abe51ebdd8e4ad15733329317468cfaa592f6de) plus exactly the three-file diff committed as f82ad748. No source changes followed the passing checks. These are the requested functional checks; this report does not claim the later full C1.3 exact-head gates were run.

Raw logs: delivery/runner/unit-all-5.txt, green-typecheck-4.txt, c1-2b.txt, green-status-2.txt and green-log-2.txt. Historical observation/failed-suite logs remain alongside them.

| Measurement / UTC record | Observed value |
|---|---|
| unit-all-5 UTC start → end | 2026-12-08T05:44:48.018Z → 2026-12-08T05:46:44.697Z |
| Vitest full-suite duration | **115.12 s** (transform 23.32 s, import 127.89 s, aggregate tests 361.84 s, environment 94 ms; aggregate parallel timings are not wall time) |
| Interaction simple file, 17 tests, includes the 100-NPC/60-week determinism case | **112043.5144 ms = 112.04 s**, failed=false, from Vitest's existing results cache after this run |
| Observation file, 16 tests | 3838.9338 ms = 3.84 s, failed=false, from the same results cache |
| Successful determinism case alone | **Not separately emitted by the configured reporter/cache.** The measured 112.04 s is for its whole 17-test file, not an invented individual-case duration. No extra test run or timing probe was performed. |
| green-typecheck-4 UTC start → end | 2026-12-08T05:48:21.319Z → 2026-12-08T05:49:29.757Z (68.44 s elapsed) |
| commit:c1-2b UTC end | 2026-12-08T05:49:45.861Z |
| green-status-2 UTC end | 2026-12-08T05:49:51.958Z |
| green-log-2 UTC end | 2026-12-08T05:49:58.175Z |

Existing cache source (read only; no new script): node_modules/.vite/vitest/da39a3ee5e6b4b0d3255bfef95601890afd80709/results.json. The relevant raw records were:

```json
[[":packages/simulation/src/__tests__/npc-interaction-simple.test.ts",{"duration":112043.5144,"failed":false}],[":packages/simulation/src/__tests__/character-life-observation.test.ts",{"duration":3838.9338,"failed":false}]]
```

Final disposition: planned HOLD for Claude's diff review and the next authorized C1.3 brief. delivery/runner/HOLD.txt is absent; the released HOLD-8 file is present. Recovery stash **810be7a6213e4716724164e514a40db0bb40b1aa** remains retained for Claude; no Git stash command was used. The assigned worktree is retained with the committed result; no cleanup or storage reclamation was attempted (0 bytes reclaimed). No C1.3 gate, build, smoke, timing probe, push, PR or merge was run in this release.

## Historical committed C1.1/C1.2 report (before the observation follow-up)

| Item | SHA / value |
|---|---|
| Base | `4f31c51572b889b0630cf0df0eef57ce7ff08d65` |
| Base tree | `be983c000db1429967ddd187a25c2629ff3b284b` |
| C1.1 commit | **`3648acd255959d10f5fbf73d00db5ccebc8d2b2e`** |
| C1.1 tree | `0142db6895f36e3ffeeb7a74a9e5faa281902c73` |
| C1.2 / final HEAD | **`cd41a38015528edac12d227c93491240ca706c7c`** |
| Final tree | `0abe51ebdd8e4ad15733329317468cfaa592f6de` |
| Branch | `feat/p7c-c1-action-points` |
| Assigned checkout | `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` |

C1.1 message: `feat(core): npc interaction data, state and ruleset 16`.

C1.2 message: `feat(simulation): action points and simple npc actions`.

The shared runner checked70 allowlisted paths for C1.1 and20 for C1.2, and verified a clean checkout after each commit. A final read-only union check found **89 unique changed paths, all within the89-entry allowlist**; `core/src/interaction/rules.ts` occurs in both commits.

`run:green-status` returned empty porcelain output at final HEAD. `run:green-log` returned exactly:

```text
cd41a380 feat(simulation): action points and simple npc actions
3648acd2 feat(core): npc interaction data, state and ruleset 16
```

## Binding decisions and HOLD history

The latest release is **GREEN HOLD7 (`run:unit-all`)**, owner Tân, verbatim,2026-12-08: **"Bổ sung allowlist, sửa test (Recommended)"**. Claude added exactly the four supplied test paths to the allowlist, preserving the old stop as `HOLD-7-unit-all-released.txt`. The Builder made only the five requested changes, preserved each file's line endings, and passed the first full-suite rerun. No second unit rerun was needed.

The latest config SHA-256 was checked before editing and is **`01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951`**. It has89 entries. Runner SHA-256 remains **`e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`**. The Builder did not edit either file.

Relevant prior releases and corrections are retained as evidence:

| Decision / stop | Owner wording and resulting bounded change |
|---|---|
| Step0 / Correction1 | **"Duyệt cả 8 (Recommended)"** — approved the narrow scope additions, needs100=met, fail-closed request, validated history map, training report exclusion, preserved named generator/craft digests, determinism-only unit timing and Claude's RED dry-run order |
| Original patch HOLD | **"Làm tiếp + luật patch (Recommended)"** — permitted one retry after a failed patch proved no-change; each retry uses one file, fresh context and source-order hunks |
| Smithy RED fixture / GREEN release | **"Sửa fixture rồi GREEN (Recommended)"** — funded test20's pre-BUILD Gold/Wood/Iron; assertions unchanged |
| HOLD3 / trained migration fixture | **"Sửa test rồi làm tiếp (Recommended)"** — raised that fixture's Mansion building to level2 before adding Training Yard; assertions unchanged |
| HOLD4 / Correction2 | **"Chuyển test đúng package (Recommended)"** — moved cross-package integration tests to simulation and the forecast test to UI; only imports/helpers/type annotations changed |
| Forecast sequencing clarification | **"Defer forecast until C1.2 (Recommended)"** — C1.1 data/upgrade/imports/typecheck first; forecast after C1.2 behavior exists |
| HOLD5 / determinism setup | **"Builder viết lại setup (Recommended)"** — setup-only rewrite, enough Free/Makers workforce, catalog-bounded upgrades;100 NPCs, first Talk,60 weeks, replay body and every assertion retained |
| HOLD6 first answer | **"Cho đo thêm rồi quyết (Recommended)"** — Claude may run one more timing probe before deciding |
| HOLD6 second answer | **"Tăng timeout test (Recommended)"** — only this determinism test gets120000 ms; no setup/assertion change; tick budget judged later in C1.3 |
| HOLD7 | **"Bổ sung allowlist, sửa test (Recommended)"** — four allowlist additions and exactly the five diffs below |

Binding plan copies read during implementation:
- `binding-plan-98d268a.md`: `808cf8775a936c316b09e19784e334238e6217def166454da97a2de2c6edb1a2`;
- Correction2 copy `binding-plan-71af311.md`: `63233bca0fa9d1c8a5e6847a407b47e3610c59f1fe4b5103ac36e5c1e65b08ee`;
- unchanged spec `binding-spec-75bee8f.md`: `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`.

The Step0 inventory's lines265–270 incorrectly treated several current-byte pins as unchanged legacy-read coverage. HOLD7 corrects that inventory omission; the explicit owner release authorizes the new hash and references. Claude's read-only comparison established no Gold, stock, NPC-stat, report or event-order differences behind those seven failures. No historical fixture was changed to make them pass.

No patch retry was needed during HOLD7. Earlier patch history: the initial malformed multi-file patch caused a HOLD with no product change; a later `session-records.test.ts` patch needed its one permitted verified-no-change retry; a malformed report hunk during HOLD5 likewise used one verified-no-change retry. A post-HOLD read of a nonexistent `core/src/trial/buildings.ts` without Test-Path was recorded as an own-tool error at that stop and was not retried. These were not hidden test reruns.

## Latest five diffs — exact owner scope

`item-records.test.ts` needed only its name/path change. `law-fixture.test.ts` has one shared URL; all later reads use it, so changing that URL updates every read without another edit. Every assertion remains exact.

```diff
diff --git a/packages/core/src/__tests__/catalog-data.test.ts b/packages/core/src/__tests__/catalog-data.test.ts
index 0cc7e9ff..eac85097 100644
--- a/packages/core/src/__tests__/catalog-data.test.ts
+++ b/packages/core/src/__tests__/catalog-data.test.ts
@@ -140,5 +140,5 @@ const pinnedCatalogs = [
   { name: 'CRIME_TRIAL', value: CRIME_TRIAL, hash: 'f0870b86f87072a009bef7a53511704f6b0ddb5b2e5d9c1de6a7b6dbb44ce1d1' },
   { name: 'CRISIS_TRIAL', value: CRISIS_TRIAL, hash: 'e84e3064f8941cfbf4187fb6708577d62ada085696047d19dc52d62e16e528d6' },
-  { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: '9e5d2b7ffb25aa63e20dac7eac531a8ee1f72acc7b7110287b7504c077a2cb6a' },
+  { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: 'c66f3286d7e8b72f242028bf2d0bce990c52874ae3f137e8a3bc3faf2ef7d3a7' },
   { name: 'GOODS_STOCK_TRIAL', value: GOODS_STOCK_TRIAL, hash: '778e8fc5f1ae28e6235478a5102a71f1b082172b19a4c0d9ea4052a8979f7609' },
   { name: 'TILE_TRIAL_BALANCE', value: TILE_TRIAL_BALANCE, hash: 'fc58f55091b8c4f436192371dd8af078b95ecfbdd11ef59343267075ed5ecca0' },
diff --git a/packages/persistence/src/__tests__/item-records.test.ts b/packages/persistence/src/__tests__/item-records.test.ts
index 5b84a61a..74751e24 100644
--- a/packages/persistence/src/__tests__/item-records.test.ts
+++ b/packages/persistence/src/__tests__/item-records.test.ts
@@ -31,6 +31,6 @@ it('reads historical v7 records without changing bytes and refuses checkpoint im
  expect(readFileSync(new URL('./fixtures/society-v7/life-new-game.json',import.meta.url),'utf8')).toBe(bytes);
 });
-it('loads every v15 Character Life fixture as current and round-trips exact bytes',()=>{
- const root=new URL('./fixtures/society-v15/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-'));
+it('loads every v16 Character Life fixture as current and round-trips exact bytes',()=>{
+ const root=new URL('./fixtures/society-v16/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-'));
  expect(files).toHaveLength(9);
  for(const file of files){const bytes=readFileSync(new URL(file,root),'utf8'),loaded=deserializeCharacterLifeSave(bytes);expect(loaded.success).toBe(true);if(!loaded.success)throw Error(loaded.error.message);expect(serializeCharacterLifeSave(recordsToSession(sessionToRecords('main',loaded.state)))).toEqual({success:true,text:bytes});}
diff --git a/packages/simulation/src/__tests__/crisis-fixtures.test.ts b/packages/simulation/src/__tests__/crisis-fixtures.test.ts
index 26446ce8..610c8703 100644
--- a/packages/simulation/src/__tests__/crisis-fixtures.test.ts
+++ b/packages/simulation/src/__tests__/crisis-fixtures.test.ts
@@ -5,5 +5,5 @@ import { deserializeCharacterLifeSave } from '@haven/persistence';
 import { crisisFixture, crisisFixtureBytes, fixtureStep } from './crisis-fixture-helper.js';
 it.each(['life-5-weeks','life-demand-card','life-rebellion-last-week'] as const)('pins production-generated %s bytes',name=>{
- const url=new URL(`../../../persistence/src/__tests__/fixtures/society-v15/${name}.json`,import.meta.url);
+ const url=new URL(`../../../persistence/src/__tests__/fixtures/society-v16/${name}.json`,import.meta.url);
  const bytes=crisisFixtureBytes(name);
  if(process.env.GENERATE_CRISIS_FIXTURES==='1')writeFileSync(url,bytes,'utf8');
diff --git a/packages/simulation/src/__tests__/law-fixture.test.ts b/packages/simulation/src/__tests__/law-fixture.test.ts
index 4812b4f5..3d9fcb5c 100644
--- a/packages/simulation/src/__tests__/law-fixture.test.ts
+++ b/packages/simulation/src/__tests__/law-fixture.test.ts
@@ -25,5 +25,5 @@ function fixture(){
  return action(s,{type:'ENACT_LAW',lawId:'guild-charters',lobby:{free:'promise'}});
 }
-const url=new URL('../../../persistence/src/__tests__/fixtures/society-v15/life-laws.json',import.meta.url);
+const url=new URL('../../../persistence/src/__tests__/fixtures/society-v16/life-laws.json',import.meta.url);
 it('pins the production-command Week 4 laws checkpoint and round-trips it',()=>{
  const s=fixture();
diff --git a/packages/simulation/src/__tests__/npc-life-week.test.ts b/packages/simulation/src/__tests__/npc-life-week.test.ts
index 74fd1442..6be19639 100644
--- a/packages/simulation/src/__tests__/npc-life-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-life-week.test.ts
@@ -226,4 +226,5 @@ describe('item context and Character Life integration', () => {
     const player = structuredClone(s.player);
     player.character.emotions.stress = 19;
+    player.actions = { week: 2, entries: [], pending: null };
     const expected = { ...old, next: { ...old.next, player, profiles: [] },
       report: { ...old.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
```

### Line endings and file hashes for those five edits

All five files were CRLF before editing and remain CRLF. No line-ending normalization occurred in these files.

| File | CR/LF counts before → after | Before SHA-256 | After SHA-256 |
|---|---|---|---|
| `core/src/__tests__/catalog-data.test.ts` |174/174→174/174| `9880455e97fc61f5d71ca7228984c47cd1eb9d26f860de485276fe83476b73b1` | `e1b81114377ef1aebda7e1b8a61d42a5fb7d7511a142be875e4b937d1d822cc7` |
| `persistence/src/__tests__/item-records.test.ts` |50/50→50/50| `9a3fbac2efa5bf8c2903e9b55730064a6e918032c82388824869f447223927ad` | `2f123cada6c91e7bfb30820011884e468e964cc2777b15bf803d7b1a0909edab` |
| `simulation/src/__tests__/crisis-fixtures.test.ts` |22/22→22/22| `c849ca8cc91b2762f4cb04cda2f6a67ac3623cb92d348154ab8a578e02f6c01c` | `c96c88039d831549c03a47b933109e9a682d56adb84ff431269ec597dd356a2f` |
| `simulation/src/__tests__/law-fixture.test.ts` |50/50→50/50| `44884f38f10706fdba51d84ec0ff163ee0225171effde64f52bbc4bb94fa5f90` | `af2f08d164b18b4f519783daa910e8b3aecd50c50a86f95a7569a726025c83eb` |
| `simulation/src/__tests__/npc-life-week.test.ts` |247/247→248/248| `938c11f84d08ecf84734167665703f5c8f230b1fe9caeeb08f04ee878df0ea8c` | `e1af4760dd7559a9f2267d0b9f8cf1d390f9fb704dfd794f40697032edb647dc` |

Paths in this table are under `packages/`. The single new oracle line accounts for its additional CRLF.

## Original C1.2 passing checks and runner phases

The original C1.2 required sequence completed before the observation follow-up:

| Phase | Child exit | Runner exit | Result / UTC end |
|---|---:|---:|---|
| `run:unit-all-2` — `npm test` |0|0| **3,762 passed,185 files passed**,127.12 s;2026-12-08T03:34:49.235Z |
| `run:unit-all-3` |N/A|N/A| Not needed; no retry |
| `run:green-typecheck-3` — `npm run typecheck` |0|0| core/simulation/persistence/content/UI passed; Svelte0 errors/0 warnings;03:35:39.114Z |
| `commit:c1-2` |0,0|0| git add and git commit passed;20 allowlisted paths;03:36:05.284Z |
| `run:green-status` |0|0| Empty porcelain output at final HEAD;03:36:11.318Z |
| `run:green-log` |0|0| Exactly the two intended commits;03:36:17.885Z |

The unit/typecheck phases ran at C1.1 HEAD with the complete uncommitted C1.2 diff. No source changed between those checks and the C1.2 commit. The final status/log ran at C1.2 HEAD. **These are implementation checks; C1.3's quiet-machine exact-head gates, build, smoke and timing remain pending.** No final CI or performance acceptance is claimed.

Earlier successful implementation phases remain relevant and are fully logged:

| Phase | Child/runner exits | Tests / result |
|---|---|---|
| `green-runtime` |0/0| Node24.19.0 |
| `green-fixtures` |0/0| One-time v16/golden generation and allowed-path proof;123 historical fixture files unchanged |
| `green-data` |0/0| Original7 data tests passed |
| `green-upgrade-2`, `green-data-2` |0/0 each|7+7 passed after the approved Mansion-level fix |
| `green-data-3` |0/0|5 core-only tests passed |
| `green-upgrade-3` |0/0|4 persistence tests passed |
| `green-imports-1` |0/0|5 moved integration tests passed |
| `green-typecheck-2` |0/0| All workspaces passed; Svelte0 errors/0 warnings |
| `park-c1-2-tests`, `c1-1`, `restore-c1-2-tests` |0/0 each| Preserved C1.2 tests for their implementation commit; C1.1 committed |
| `green-forecast-1` |0/0|1 UI forecast test passed |
| `normalize-c1-2-lf` |0/0| Authorized LF normalization of simple/forecast |
| `green-simple-4` |0/0|17 passed;55.70 s test execution,58.12 s total |

Former failed phases are preserved rather than overwritten: `green-upgrade` (6 pass/1 invalid-fixture failure), `green-typecheck-1` (typing/package placement), `green-simple-1` (16 pass/1 staffing setup failure), `green-simple-2` (16 pass/1 default-timeout failure), `unit-all` (3,755 pass/7 stale expectations). Each stop was released explicitly before dependent work resumed. No runner label was reused.

## C1.1 committed paths —70

```text
packages/core/src/character/__tests__/validate.test.ts
packages/core/src/character/session.ts
packages/core/src/character/types.ts
packages/core/src/character/validate.ts
packages/core/src/data/npc-interaction.json
packages/core/src/data/tuning.json
packages/core/src/data/validate.ts
packages/core/src/index.ts
packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
packages/core/src/interaction/catalog.ts
packages/core/src/interaction/invariants.ts
packages/core/src/interaction/rules.ts
packages/core/src/interaction/types.ts
packages/core/src/mansion/__tests__/shape.test.ts
packages/core/src/trial/__tests__/crime.test.ts
packages/core/src/trial/__tests__/crisis.test.ts
packages/core/src/trial/__tests__/items.test.ts
packages/core/src/trial/__tests__/law.test.ts
packages/core/src/trial/__tests__/order.test.ts
packages/core/src/trial/__tests__/outside.test.ts
packages/core/src/trial/__tests__/society-p7b.test.ts
packages/core/src/trial/__tests__/society.test.ts
packages/core/src/trial/society.ts
packages/core/src/world/__tests__/npc-generator.test.ts
packages/core/src/world/__tests__/npc-life.test.ts
packages/core/src/world/__tests__/session.test.ts
packages/core/src/world/npc-generator.ts
packages/core/src/world/npc-household.ts
packages/core/src/world/npc.ts
packages/persistence/src/__tests__/character-life-save.test.ts
packages/persistence/src/__tests__/fixtures/society-v16/life-5-weeks.json
packages/persistence/src/__tests__/fixtures/society-v16/life-crime-death.json
packages/persistence/src/__tests__/fixtures/society-v16/life-crime-raid.json
packages/persistence/src/__tests__/fixtures/society-v16/life-crime-robbery.json
packages/persistence/src/__tests__/fixtures/society-v16/life-crime-wound.json
packages/persistence/src/__tests__/fixtures/society-v16/life-demand-card.json
packages/persistence/src/__tests__/fixtures/society-v16/life-laws.json
packages/persistence/src/__tests__/fixtures/society-v16/life-new-game.json
packages/persistence/src/__tests__/fixtures/society-v16/life-rebellion-last-week.json
packages/persistence/src/__tests__/fixtures/society-v16/new-game.json
packages/persistence/src/__tests__/items-rebuild-order.test.ts
packages/persistence/src/__tests__/npc-life-records.test.ts
packages/persistence/src/__tests__/session-records.test.ts
packages/persistence/src/__tests__/society-new-game-fixture.test.ts
packages/persistence/src/__tests__/society-v9-fixture.test.ts
packages/persistence/src/__tests__/upgrade-v14.test.ts
packages/persistence/src/__tests__/upgrade-v15.test.ts
packages/persistence/src/character-life-save.ts
packages/persistence/src/index.ts
packages/persistence/src/session-records.ts
packages/persistence/src/upgrade-v14.ts
packages/persistence/src/upgrade-v15.ts
packages/persistence/src/world-session-save.ts
packages/simulation/src/__tests__/craft-week.test.ts
packages/simulation/src/__tests__/fixtures/catalog-golden.json
packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts
packages/simulation/src/__tests__/fixtures/p7c-path-diff.txt
packages/simulation/src/__tests__/household-week.test.ts
packages/simulation/src/__tests__/npc-homes.test.ts
packages/simulation/src/__tests__/npc-interaction-imports.test.ts
packages/simulation/src/__tests__/smithy-data.test.ts
packages/ui/src/__tests__/v14-load.test.ts
packages/ui/src/__tests__/world-session.test.ts
packages/ui/src/character-life-session.ts
packages/ui/src/world-npc-session.ts
packages/ui/src/world-session.ts
tests/e2e/mansion-rooms.spec.ts
tests/e2e/society.spec.ts
tests/e2e/tile-save.spec.ts
tests/e2e/world-session.spec.ts
```

## C1.2 committed paths —20

C1.2 includes the owner-approved corrections of C1.1's stale pins; the C1.1 commit was not amended.

```text
packages/core/src/__tests__/catalog-data.test.ts
packages/core/src/interaction/rules.ts
packages/core/src/mansion/rules.ts
packages/core/src/trial/types.ts
packages/persistence/src/__tests__/item-records.test.ts
packages/simulation/src/__tests__/character-life-command.test.ts
packages/simulation/src/__tests__/character-life-observation.test.ts
packages/simulation/src/__tests__/crisis-fixtures.test.ts
packages/simulation/src/__tests__/law-fixture.test.ts
packages/simulation/src/__tests__/npc-interaction-simple.test.ts
packages/simulation/src/__tests__/npc-life-week.test.ts
packages/simulation/src/character-life-command.ts
packages/simulation/src/character-life-observation.ts
packages/simulation/src/household-week.ts
packages/simulation/src/mansion-command.ts
packages/simulation/src/npc-interaction-command.ts
packages/simulation/src/npc-interaction-week.ts
packages/ui/src/HouseholdNotice.svelte
packages/ui/src/__tests__/npc-interaction-forecast.test.ts
packages/ui/src/mansion-view.ts
```

## Inventory closeout: existing pins and expectations

References use the Step0 base file:line anchors. All rows below are committed and covered by the passing full suite.

| Base file:line(s) | Before → after | Disposition |
|---|---|---|
| `packages/core/src/mansion/__tests__/shape.test.ts:12,14,27,49,65` | v15 / tile-society-15 → v16 / tile-society-16; needs object at22 byte-identical | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/crime.test.ts:7` | partial object ruleset15/standing50/fallCause null → exact tuple ['tile-society-16',50,null] | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/crisis.test.ts:6` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/items.test.ts:9` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/law.test.ts:12` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/order.test.ts:33` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/outside.test.ts:21` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/society-p7b.test.ts:92` | ['tile-society-15','tile-society-15'] → ['tile-society-16','tile-society-16'] | C1.1; complete, full suite passes |
| `packages/core/src/trial/__tests__/society.test.ts:8` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/world/__tests__/session.test.ts:32` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/core/src/world/__tests__/npc-life.test.ts:86,94` | household last; five keys → interaction last; exact six-key array | C1.1; complete, full suite passes |
| `packages/core/src/world/__tests__/npc-generator.test.ts:23,24,25,26,27,66` | sha(generated) → assert exact interaction, then hash generated without npc.interaction; four digest literals byte-identical | C1.1; complete, full suite passes |
| `packages/core/src/character/__tests__/validate.test.ts:26` | fixture ends needs → append actions:{week:1,entries:[],pending:null} | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/character-life-save.test.ts:19,93` | tile-society-15 → tile-society-16; exact selected envelope fields | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/items-rebuild-order.test.ts:59` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/npc-life-records.test.ts:64,65,70,81` | current society-v15 and15 results, filenames compared to14 → current society-v16 and16 results, filenames compared to15 | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/session-records.test.ts:15,25,76,77,78,79,80` | upgrade14 only/current15; strip purse/needs and household room/role/training → upgrade14or15/current16; also strip player.actions and npc.interaction from synthesized12 | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/society-new-game-fixture.test.ts:8,9,12,25,26,30,31,37,38` | current paths society-v15, ids15, current titles v15 → current paths society-v16, ids16, current titles v16 | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/society-v9-fixture.test.ts:7` | uses ruleset15 / tile-society-15 → uses ruleset16 / tile-society-16 | C1.1; complete, full suite passes |
| `packages/persistence/src/__tests__/upgrade-v14.test.ts:13,18,29,36,45,49,72,80,103` | result15; synthetic old state lacks only Mansion fields; damaged current source15 → result16; strip actions/interaction to synthesize and restore v14; damaged current source16 | C1.1; complete, full suite passes |
| `packages/simulation/src/__tests__/household-week.test.ts:31` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/simulation/src/__tests__/npc-homes.test.ts:118,160` | pair15/15, current title v15 → pair16/16, current title v16 | C1.1; complete, full suite passes |
| `packages/simulation/src/__tests__/smithy-data.test.ts:22` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `packages/simulation/src/__tests__/character-life-command.test.ts:38` | oracle carries old actions week → END_WEEK oracle actions={week:next.city.world.week,entries:[],pending:null}; other next/report values unchanged | C1.2; complete, full suite passes |
| `packages/simulation/src/__tests__/character-life-observation.test.ts:114,239,308,353` | planningActions ends RELEASE_NPC → append NPC_ACTION; optional ANSWER_NOTICE stays after it | C1.2; complete, full suite passes |
| `packages/simulation/src/__tests__/craft-week.test.ts:41` | city:hash(city) → city:hash({...city,society:{...city.society,rulesetId:'tile-society-15'}}); separately assert current16; all digest literals identical | C1.1; complete, full suite passes |
| `packages/ui/src/__tests__/v14-load.test.ts:21,65,83,93,110,127` | current results15/backups15 → current results16/backups16; retain legacy15 race input and synthetic14 source15; add current16 race counterpart | C1.1; complete, full suite passes |
| `packages/ui/src/__tests__/world-session.test.ts:95` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `tests/e2e/mansion-rooms.spec.ts:74,77,80,169,191,310,347` | current result15/current damaged source15/current backup15 → current result16/current damaged source16/current backup16; retain legacy15 cases197,306,308; add16 counterpart | C1.1; complete, full suite passes |
| `tests/e2e/society.spec.ts:17` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |
| `tests/e2e/tile-save.spec.ts:12` | partial envelope with current id15 → exact selected {format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-16',phase:'planning',week:3} | C1.1; complete, full suite passes |
| `tests/e2e/world-session.spec.ts:23` | tile-society-15 → tile-society-16 | C1.1; complete, full suite passes |

The additional HOLD7 rows are the five exact diffs above. The new SOCIETY_TRIAL hash is explicitly approved; the named generator/craft hashes remain preserved.

### Ruleset literals

| Base file:line | Exact before → after |
|---|---|
| `packages/core/src/trial/society.ts:20` | `export const SOCIETY_RULESET = 'tile-society-15';` → `export const SOCIETY_RULESET = 'tile-society-16';` |
| `packages/core/src/data/tuning.json:204` | `"rulesetId": "tile-society-15"` → `"rulesetId": "tile-society-16"` |
| `packages/core/src/data/validate.ts:319` | `readonly rulesetId: "tile-society-15";` → `readonly rulesetId: "tile-society-16";` |
| `packages/core/src/data/validate.ts:694` | `literal("tile-society-15")` → `literal("tile-society-16")` |

### Historical regexes, state keys and migrations

- `session-records.ts:12–14`: old-checkpoint regexes remain byte-identical; explicit V15_RULESET handling was added.
- Detached-item selection includes current16, v15 and v14; the final chain is v14→v15→v16.
- WorldNpc keys: `character,traits,postTileId,life,household` → append `interaction` last, with `{weeksNeglected:0,consentLocked:false,forcedThisTerm:0,orderedRest:false,lastActionWeek:{}}`.
- Player keys: `character,profile,purse,needs` → append `actions` last. New-game/start-week and migration/saved-week logs are initialized correctly; current imports are validated without refill.
- Log entries are dense and contiguous from seq0, at most5, with exact key/enum validation; pending must match the last refused entry. Invalid6-entry/gapped/pending logs are rejected by the real codec without changing source bytes.
- Current slave/lifelong notice domain becomes null/request; servants retain renewal/lifelong and add request. Historical request remains invalid; slave renewal remains invalid.
- v15 adds only the approved defaults and optional training entry. Public v14 APIs retain placement behavior while composing through the v15-shaped intermediate. Detached storage and portable/UI loaders support both old versions without writing a local upgrade before explicit save.
- Historical refusal diagnostics and raw/store source bytes are preserved. The trained-v15 test's Mansion-level2 correction makes that source valid and produces the exact saved-week training log with4 points left.

### Approved scope additions, now committed

| Base file:line(s) | Approved reason | Disposition |
|---|---|---|
| `packages/core/src/character/session.ts:124` | required new Player actions construction | C1.1; committed |
| `packages/persistence/src/character-life-save.ts:4,35,40,41,44` | portable v15 migration and chained v14 upgrade | C1.1; committed |
| `packages/persistence/src/upgrade-v14.ts:44,85,89,93,107,111` | preserve existing upgrade APIs with validated intermediate15 and final16 | C1.1; committed |
| `packages/persistence/src/index.ts:9` | export v15 migration helpers/constants | C1.1; committed |
| `packages/persistence/src/world-session-save.ts:3,63,67,68` | existing lower-level portable World support across ruleset bump | C1.1; committed |
| `packages/ui/src/character-life-session.ts:2,46,67,71,95,105` | raw preparation and no-write-until-save local v15 upgrade | C1.1; committed |
| `packages/ui/src/world-session.ts:2,11` | raw v15 World preparation preserves existing format | C1.1; committed |
| `packages/ui/src/world-npc-session.ts:2,12` | raw v15 NPC-world preparation preserves existing format | C1.1; committed |
| `packages/simulation/src/character-life-observation.ts:113,124` | new supported NPC_ACTION discoverability | C1.2; committed |
| `packages/ui/src/mansion-view.ts:61` | replace false free-training copy | C1.2; committed |
| `packages/simulation/src/household-week.ts:109,110` | conditional decision3 imported request fail-closed guard only | C1.2; committed |
| `packages/ui/src/HouseholdNotice.svelte:12,27` | conditional decision3 no false lifelong promotion controls for imported request | C1.2; committed |

The two Correction2 test paths and four HOLD7 test paths are also allowlisted and committed. No changed path remains outside scope.

### C1.2 behavior and its exact validations

- Five simple NPC actions route through closed command keys, revision/phase checks, pending-refusal and budget guards. Refused commands preserve serialized bytes.
- Talk familiarity+3/trust+2; Gift consumes exactly the selected storage instance and grants the approved rarity affection; Praise respect+3/Mind−2 and recognition100; Discipline fear+5/resentment+4/obedience+3/Mind+2; Order rest reserves the post but suppresses its effect for this week.
- Greedy, tenderness, proud and lazy strength0/50/100, combined trait effects and clamps pass exact assertions. Multipliers use integer basis-point factors with one final truncation.
- History counters `player.<action>` increment safely; one recent prose line comes from the validated data map; recent stays capped at20; overflow leaves the original command state unchanged.
- Player training null→skill spends one log entry; replacement spends none, clearing refunds none, rejoining needs a remaining point, and next week's held training log reserves one. Noncanonical imported full logs cannot refill via clear/rejoin/load.
- `npcCityPostActive` shares the ordered-rest guard across End Week and UI/item contexts. The deferred forecast test proves the same paid-wage opening for item operation, Mansion projection, order and storage forecasts at the exact1999/2000/2001/1,000,000 Gold cases.
- `runInteractionWeek` follows household/departure handling, applies the extra−15 rest relief with lazy scaling, clears the flag and starts the next log. It uses the dispatcher's owned detached state, without another full-session clone.
- Report interactions contains NPC entries only, is deeply frozen and stays absent when empty or training-only. Training remains in `mansion.training`. Exact report key-set and unchanged-other-report assertions pass.
- Imported request response fails closed with exact WRONG_NOTICE / `Request notices are not available yet.`; neutral UI text avoids the old lifelong-service controls.
- Planning's supported-command list includes NPC_ACTION before optional ANSWER_NOTICE. The Player training copy now says `Trains until changed or cleared. Costs 1 action each week.`.
- The100-NPC/60-week scenario runs twice and compares complete final serialized bytes and reports. Its setup was separately approved; the replay body/assertions remain unchanged.

## Correction2 moved-test table and integrity

The original32 tests remain32: core5 + persistence4 + simulation simple17 + simulation imports5 + UI forecast1. Before writing the move table, the resulting five files were read and counted; original names and assertion lines were compared and matched. Setup/type/timeout changes were made only under the separate explicit owner releases.

| Old file | New file | Exact test name |
|---|---|---|
| Core `npc-interaction-data.test.ts` | Simulation `npc-interaction-imports.test.ts` | allows request for every current status but rejects slave renewal through real imports |
| Core `npc-interaction-data.test.ts` | Simulation `npc-interaction-imports.test.ts` | control: the real codec already rejects a slave renewal without changing stored bytes |
| Persistence `upgrade-v15.test.ts` | Simulation `npc-interaction-imports.test.ts` | chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves |
| Persistence `upgrade-v15.test.ts` | Simulation `npc-interaction-imports.test.ts` | refuses forged v15 fields and invalid current logs without repairing or refilling |
| Persistence `upgrade-v15.test.ts` | Simulation `npc-interaction-imports.test.ts` | round-trips 100 NPCs with full histories and interaction state within one MiB |
| Simulation `npc-interaction-simple.test.ts` | UI `npc-interaction-forecast.test.ts` | ordered rest forecasts use the same paid-wage opening as End Week |

Core removed its simulation/codec-only helpers/imports after the two moves; persistence moved the three acquisition-dependent cases and removed simulation imports; simulation simple moved test20 and removed its UI-only imports. New simulation integration imports use package names plus local acquisition helpers; UI imports its forecasts locally and simulation helpers relatively, as Correction2 permits. Entry/outcome/part and historical-ruleset type annotations repair compile errors without changing values or assertions. The production `checkInteractionData` typing fix added explicit returns on both error paths; diagnostics and schema rules stayed exact. All workspaces now typecheck.

## Setup and timeout corrections retained

The determinism setup changed only the pre-replay scenario:320 Free and100 common Makers (445 total cohort residents), synchronized through societyPopulation. Catalog-based staffing is32 basic workers (18 Watch House +10 Farm +4 Tavern) and10 Makers (two level-1 Processors). Housing caps growth at488; maximum Food demand19,520 milli/week is below20,000 production. Upgrades are bounded by catalog maxLevel, so Farm/Processor remain level1.100 NPCs, the first Talk and all60-week assertions are retained.

The later timeout change is exactly:

```diff
   const first = replay(), second = replay();
   expect(second).toStrictEqual(first);
-});
+}, 120000);
```

The prior raw simple-file hash `c75edb6a27f514f0b5728d721c597db03bf56bf1e7125becc41fdc568b370d66` became `d571bd494585d9b42442aff958fdb5609fdd3ddc95dbeaaa03be15229378bb1d`. Simple and forecast remain LF. No further setup/assertion change followed that authorization.

Claude's supplied, deleted-probe timing context: one replay17–25 s, about610 commands at26–34 ms each; BUILD median28.9 ms, UPGRADE29.2 ms; END_WEEK median32.9 ms, first55.5 ms, max104.1 ms. These were **not measured by the Builder** and are **not a passing timing gate**. The owner deferred judgment of ticks above50 ms to C1.3. The targeted reporter printed55.70 s aggregate test execution and58.12 s total; it did not print an individual determinism-case duration.

## Preserved exact setup correction diffs

The separately approved HOLD5 determinism setup diff is preserved here. It changes no replay-body statement or assertion:

```diff
     state.city.goodsStock!.amountMilli = 1000000;
-    state.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
-    state.city.society!.order = { security: 100, crime: 0, authority: 100 };
-    state.city.society!.corruption = 0; state.city.society!.desperation = 0; state.city.society!.tension = 0;
-    for (let index = 1; index <= 9; index++) {
-      const tileId = 'slum-' + index;
-      state = ok(state, 'BUILD', { tileId, typeId: 'watch-house' }).next;
-      state = ok(state, 'UPGRADE', { tileId }).next;
-      state = ok(state, 'SET_WORKERS', { tileId, workers: 2 }).next;
-    }
-    state = ok(state, 'BUILD', { tileId: 'field-2', typeId: 'farm' }).next;
-    state = ok(state, 'SET_WORKERS', { tileId: 'field-2', workers: 2 }).next;
-    state = ok(state, 'UPGRADE', { tileId: 'plain-1' }).next;
-    state = ok(state, 'SET_WORKERS', { tileId: 'plain-1', workers: core.buildingWorkerCap('processor', 2) }).next;
+    const society = state.city.society!;
+    society.classes.free = 320;
+    society.classes.makers.common = 100;
+    const settlement = state.city.world.settlements[state.city.world.activeSettlementId!];
+    settlement.cohorts[0].count = core.societyPopulation(society);
+    society.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
+    society.order = { security: 100, crime: 0, authority: 100 };
+    society.corruption = 0; society.desperation = 0; society.tension = 0;
+    function prepareBuilding(tileId: string, typeId: string) {
+      const building = () => state.city.tiles.find(tile => tile.id === tileId)!.building!;
+      if (!building()) state = ok(state, 'BUILD', { tileId, typeId }).next;
+      const limit = core.TRIAL_BUILDINGS[typeId].maxLevel;
+      while (building().level < limit) state = ok(state, 'UPGRADE', { tileId }).next;
+      const workers = core.buildingWorkerCap(typeId, building().level);
+      if (building().workers !== workers) state = ok(state, 'SET_WORKERS', { tileId, workers }).next;
+    }
+    // 32 basic workers: 18 Watch House + 10 Farm + 4 Tavern.
+    // 10 Makers staff two level-1 Processors; neither can be upgraded.
+    // Housing caps growth at 488 residents, below 20 Food/week production.
+    for (let index = 6; index <= 9; index++) prepareBuilding('house-' + index, 'common-housing');
+    for (const tileId of ['house-2', 'house-10', 'house-11']) prepareBuilding(tileId, 'makers-rowhouses');
+    for (let index = 1; index <= 9; index++) prepareBuilding('slum-' + index, 'watch-house');
+    for (const tileId of ['field-1', 'field-2']) prepareBuilding(tileId, 'farm');
+    for (const tileId of ['plain-1', 'plain-2']) prepareBuilding(tileId, 'processor');
+    prepareBuilding('service-1', 'tavern');
     state = yard(state);
```

The separately approved HOLD3 migration fixture correction remains:

```diff
 it('preserves a trained Player and reserves exactly one point when upgrading v15', () => {
   const upgrade = upgrader(), old = parse(source('life-5-weeks.json')).state;
+  old.city.tiles.find(tile => tile.building?.typeId === 'mansion')!.building!.level = 2;
   old.city.society!.mansion.rooms.push({ id: 'room-3', typeId: 'training-yard', level: 1, furniture: [] });
```

That correction changed the then-current upgrade-file hash from `b7dfc3e46f8ca06f43eb71575263aaad16e3bec8610ef890c20379c6cf5d6d83` to `9ce82e78cef6dbe61d9e1d825836e42534989b50ded6a8272f6166a0f8ba538c`; Correction2 subsequently moved the integration cases and produced its final hash below.

The earlier owner-approved Smithy setup correction is also retained before BUILD in the moved forecast test:

```diff
+  Object.assign(stock(template), { gold: 1000000, wood: 1000000, iron: 1000000 });
   template = ok(template, 'BUILD', { tileId: 'spec-2', typeId: 'smithy' }).next;
```


## Final five interaction test hashes

| File | SHA-256 |
|---|---|
| `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` | `0fa519c9143b2ed2b92e6367fa6468febfe55ed0e68f44336eef83f1370416a2` |
| `packages/persistence/src/__tests__/upgrade-v15.test.ts` | `c9adb9d63146ea23ec5a1f9adb92b20678a6af28541887917224a7edbecc7834` |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | `d571bd494585d9b42442aff958fdb5609fdd3ddc95dbeaaa03be15229378bb1d` |
| `packages/simulation/src/__tests__/npc-interaction-imports.test.ts` | `bda7aff9497240462a414816dbe75dee20141e34124fe4b3ff150efb20e0dd5c` |
| `packages/ui/src/__tests__/npc-interaction-forecast.test.ts` | `15dedd5897f623df6e12fedcb76e624c374920ef3db2420f3d4514e676450f39` |

## Golden and fixture byte proof

Golden path: `packages/simulation/src/__tests__/fixtures/catalog-golden.json`.

Before SHA-256: `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`.

After SHA-256: `49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d`.

It was generated **once**, by the approved deterministic JSON transformation. It was not regenerated after a failed test. Allowed differences are only ruleset id, Player actions and per-NPC interaction. The actual three golden rows contain no NPCs, so only the two version paths and `state.player.actions` changed. The live60-week golden replay now passes as part of the full suite.

The proof in `delivery/golden-path-diff.txt` and committed `packages/simulation/src/__tests__/fixtures/p7c-path-diff.txt` restores every allowed change and compares every remaining byte. The previous Mansion R1 tool remains unchanged. All123 historical fixture files remain byte-identical. Every new static life fixture adds49 bytes; city-only size is unchanged. Week61's two-digit log adds50 bytes to each golden inner session. Default interaction adds116 bytes/NPC (11,600 for100); full histories/interaction/log plus100 NPCs round-trip byte-identically within1 MiB.

Full path-diff output, including all ten v16 fixture hashes and byte lengths:

```text
Base: 4f31c51572b889b0630cf0df0eef57ce7ff08d65
packages/simulation/src/__tests__/fixtures/catalog-golden.json: 2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1 -> 49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d
Golden seed 0: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 1b479a3ff724392b5edf5153251aa34eb3bb32ed4458ac6ca0ff88ec496aba68 -> 4765a4777053974c0719805695f4aca9f3015de4b5a575b349ff9b84f48f7be9
UTF-8 bytes: 19187 -> 19237
Golden seed 42: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: abfe7cbc449a11128d87212925f492b95c2065f1d550c25976b3aa1f00fa07b7 -> 391a4fad57136573eefa240d9b9521563c115b1e91b1fab9171c4fc14a8e5dee
UTF-8 bytes: 19131 -> 19181
Golden seed 20261028: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 88d4ff5731cb26a35e715a176cf2f9d07e8631b9901cb7de53d09de22e0e5c53 -> 9aaefd6ccb81b22a9c8646403d792b7f4c13e0a4eaff00df6af901e83c23253a
UTF-8 bytes: 18851 -> 18901
life-5-weeks.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: cff71067c373f1629747110e9d62ca3d9c918f588977a486c7e46140acee4e55 -> 8f8074149eab841bf486e991f855baccf5c0b7a200ef1edf65452a9f5837cdd8
UTF-8 bytes: 17792 -> 17841
life-crime-death.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 71e08b2fb544240d55340526d978ae7bce8902f25e7738352536d90bf1766d50 -> f388d17f27da9847c9b6a2bd5aa36c4b6a8c7baf3093d4dfe54c4f4462c50ec6
UTF-8 bytes: 17756 -> 17805
life-crime-raid.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: d563e8b5473b90be9b51b91e27812603d2d982e651c46b66a773c9b429e0e76d -> fc230ef32994993a0b319a2e09f027f468ab7c914165ef4f93efceddbb661651
UTF-8 bytes: 17814 -> 17863
life-crime-robbery.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: d0c8ae045635e93df86bee6d8dfdb68656f532972a43ecfd98b637db84401118 -> b27752fa3830d66c6f2f018982a5c34feb6972168b747746ee6299d2d544ca0d
UTF-8 bytes: 17754 -> 17803
life-crime-wound.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 153aa449c52599a4341bc4ad518e097b139c26607b55b775c80cd62e8b6f93e0 -> ec721feab205ec3db29f0d110b09a5aff5106509416a8cd53941a5cea26b6833
UTF-8 bytes: 17755 -> 17804
life-demand-card.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 46aecac82e637192df65dd2596044e7ae0cc57835ffc6910877769da6641c62d -> 68a38a4c057abda7a9d989c1687ea7c82cb02cdf1bbf173b30db9255995c3a31
UTF-8 bytes: 17829 -> 17878
life-laws.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 7c5f2936e2fe3ae664620e8b19879a973dc53625e416c94cc1966ac7d20f806c -> ea85667230ad73f4fb27f5ab2c6d8952f3b8beb1714276948f801dd5f2cce9ce
UTF-8 bytes: 17972 -> 18021
life-new-game.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: b680de258594f395620d700c2f8d1a67c7ce680efbd7a367001f1067f1b413dc -> eadbceff6bbb6934346aaf9a0b0a49c0c59f8b703883a520425bc73893a59ff8
UTF-8 bytes: 17762 -> 17811
life-rebellion-last-week.json: cityRulesetId, state.city.society.rulesetId, state.player.actions
SHA-256: 9ab00825aef3f8496eb5c9e56eb87b1c5a24898e9b01a7ff9d0993ccfc794a21 -> 8f213c3789d989efc230ff64d1e12fd54f99a2ad91f7f6c420bc752aa3e033a8
UTF-8 bytes: 17772 -> 17821
new-game.json: rulesetId, state.society.rulesetId
SHA-256: 07ff7dc737f6fbaf482b556833a564850cbf2653b3b5f9638b50668c7b008d3b -> 16ed307cbea5262e12c6f4f4dfb2be974db60f792986f201792556b6830ff860
UTF-8 bytes: 10785 -> 10785
Historical fixture files byte-identical: 123
Only ruleset id, player.actions and npcs[*].interaction paths changed.
```

### Preserved digests and historical sources

The four generator digests remain byte-identical:
`62ef6ef9bdffe9bb28e7b6b3b127837eac0fb1e1e641f9451f72e5749592bd19`, `7def8e1daa7a494016aefaa7ebbda1a8678407290b68cde3de727ae61c306bd9`, `4a2b44b7d0f7030ff41789452254b09afe7ee618d493c0ec62130f6eb2b4f5bf`, `636e1d72e36626fe8052f33f45ff3e99209c4640431b4dd69b1f0c94852f1184`.

Craft city digests remain byte-identical for seeds0,42,20261028:
`e3b100fb8c08944508cf7b5c11370bb1633c0cb0bb4f046e7317475c64f547c4`, `d78cc71ec051368389518846e3ed4af72cce714217f55cc690df89f61b943762`, `37b386c5040d73d91181cfa9fd0e7725a8a7a53d2984b24a1c0593e2f05cb17a`.

The v12 fixture-set digest remains `f21b183ab20596596c19357e620213b295bebd539e0ae19fa1f96652c78b8255`. Other item/report/catalog/prior-city digests remain unchanged except the explicit owner-approved SOCIETY_TRIAL hash above. Existing clone/validation-count pins were not weakened; the full suite passes.

The Step0 “unchanged v15 references” list is corrected by HOLD7: item-records, crisis-fixtures and law-fixture now use current v16 sources as shown above. The remaining functional historical reads stay unchanged:

- `packages/persistence/src/__tests__/money-save.test.ts:28`
- `packages/persistence/src/__tests__/session-records.test.ts:45`
- `packages/simulation/src/__tests__/crime-fixtures.test.ts:9`
- `packages/simulation/src/__tests__/law-week.test.ts:88`
- `packages/simulation/src/__tests__/lord-health.test.ts:32`
- `packages/simulation/src/__tests__/mansion-intimate-roles.test.ts:201`
- `packages/simulation/src/__tests__/fixtures/mansion-r1-path-diff.ts:10,26,32`
- `packages/ui/src/__tests__/character-life-session.test.ts:14`
- `packages/ui/src/__tests__/v14-load.test.ts:37`
- `tests/e2e/crime.spec.ts:9`
- `tests/e2e/crisis.spec.ts:9`
- `tests/e2e/garrison.spec.ts:22`
- `tests/e2e/items.spec.ts:134`
- `tests/e2e/laws.spec.ts:24`
- `tests/e2e/ledger.spec.ts:11`
- `tests/e2e/storage.spec.ts:14`
- `tests/e2e/title.spec.ts:149,185`

## Preservation and handback

Recovery stash **`810be7a6213e4716724164e514a40db0bb40b1aa`** remains retained for Claude's decision. It was created earlier to keep C1.2 tests out of C1.1, then restored. Its shared-repository nature is acknowledged. **No Git stash command was used after the owner prohibited it.** Nothing was dropped or cleaned.

The assigned checkout is retained on final HEAD with no uncommitted changes. No worktree was created or removed; no storage was reclaimed. Delivery evidence and the two commits are preserved. No runner/config or other script was modified; the new approved path-diff tool is the only added evidence tool.

**The original C1.1/C1.2 implementation steps passed, but the owner-ordered observation follow-up remains incomplete under the current unit-all-4 HOLD.** Do not proceed without its release. Third-commit validation, C1.3 exact-head gates1–7, smoke, timing evidence, independent review, docs-branch evidence, push/PR/merge are not completed by this report.
