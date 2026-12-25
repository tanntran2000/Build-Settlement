# P6-C C4.2 execution report

Base: c2611a75fe41a795b359fbc83963e7454a068d58. Part 1 was pushed at 6583db364652b08d4a851ba24da07dfc4f9381d7 before part 2 began.
Plan and Correction 10: 19585e11d2837c2c0eebe1a555486290bcc2b381. Owner authority: “Duyệt thêm 4 file”; “Duyệt sửa 9 file test”.

## Step 0 and review

| Existing test:base line | Change | Authority |
|---|---|---|
| packages/ui/src/__tests__/crafting-view.test.ts:110 | Smithy fixed group Brew → Make | Spec §9.3, Correction 10.4 |
| packages/ui/src/__tests__/npc-actions-view.test.ts:96–98 | inventory gift succeeds; empty inventory/storage retains original refusal | Spec §10, Correction 10.4 |
| tests/e2e/npc-actions.spec.ts:70,141–142 | Storage item → Gift item; inventory option added by identity | Spec §10, Correction 10.4 |
| tests/e2e/npc-ntr.spec.ts:236 | Storage item → Gift item | Spec §10, Correction 10.4 |
| tests/e2e/items.spec.ts:120 | page-wide Money text → exact action alert | Correction 10.4; new shop may repeat this refusal beside several buttons |
| tests/e2e/npc-sheet.spec.ts:165 | Lust 42 → 42, up 2 this week | Spec §10, Correction 10.4 |

The new npc-items.spec.ts C4_E07 uses an anchored whitespace-tolerant text assertion, as required by the release. No value, timeout or threshold is loosened. All other original assertions remain intact.

Product patch: 17 files, all within C4 plus the four approved additions. No simulation, state, dependency or save change is proposed. Report Letters already forwards all four body line types; C4_V13 covers it without a product edit.

Five review points:
1. Gift panel awaits tick before focusing its persistent heading; shelf heading persists and is focused after dispatch. C4_E05 and C4_E07 cover both.
2. Request derives the valid condom selection, falling back to No condom when the instance disappears; Actions resets on revision/NPC change. Add C4_V15 for a real sale and C4_E11 for consumption while a request stays open.
3. Both Mouth buttons call the game's part-specific availability. Add C4_E10 to verify the displayed gag refusal and unchanged save.
4. Body-map capture observes a visible tooltip before it is dismissed; C4_E08 checks one Escape per layer and retained focus.
5. Gap: Magic Book's skill prompt overrides a shared game refusal before a skill is chosen. Add C4_V14 and C4_E12, then use one pure giveReason selector in the actual panel to preserve a common refusal before asking for a skill. The draft's per-skill refusal remains authoritative once a skill is selected.

Ruling: the added named gap tests and the approved three browser fixes change the supplied trees. No other product file or existing assertion is changed. Expected final focused unit total becomes 350 and full unit total 5,729 in 239 files (draft adds seven; local review adds two).

## RED

Original nine-file RED: 2 failed / 339 passed (341), with npc-gift-view.test.ts unable to load. Exit 1. Exactly Smithy group name and inventory Gift, as the brief predicts. See red.txt.
Actual staged tree after just the draft tests: 687ef8bddb8a9efd437ba5959bdaac83f4b44a4d, differing from f3965966 only by the three approved NPC slot-count fixes in part 1.

Known Money failure confirmed from source: DrugStorePanel renders the same literal beside every unaffordable good; BUY_CARE dispatches its own failure into TileManagement's action alert. The revised selector requires that actual failure alert. The short browser run must confirm the behavior.

## Implementation and GREEN

Original supplied part-2 trees independently reproduced with an external alternate Git index, without touching the working tree: f39659662424b83788d0ce476f11f76f20429c66 after tests, 6fb00d11b1629eb32abc588155fda2f2c7f4f98b after product. See draft-trees.txt and verify-draft.cjs.

Tests commit: 1a6a81187dab0f9a8bb6dd379f5ec5bb5860a18f. Tests tree: 7196c284be4c44de3cb2e905133e432c06b0936e. It includes the three known browser corrections and the named gap tests described above.

After applying the draft product, C4_V14 was RED (giveReason missing), 1 failed / 8 passed in the gift-view file, exit 1 (draft-gap-red.txt). C4_V15 passed against the real SELL_ITEM command. Added giveReason in npc-gift-view.ts and connected NpcGiftPanel to it; no other draft product file changed.

GREEN: 350/350 in the prescribed nine files, exit 0 (green.txt), including C4_V14–V15. Final candidate tree: 04260c2161b7f070d75f8014af836bb58f700506. Relative to 6fb00d11 this contains the three part-1 slot-count fixes, the three authorized browser corrections, two named unit tests, three named browser tests at two widths, and the Magic Book refusal selector fix.

Whole branch candidate diff: 33 files, 592 additions / 73 removals (665 changed lines), below the plan's approximately 1,500-line split threshold.

Helper correction: an option-value assertion was initially drafted with the wrong Playwright matcher signature and corrected to an explicit value-array comparison before any run. Read-only guessed source-path mistakes were corrected using known source names; no product failure or fix loop occurred.

## Gates and download budget

All gates 1–7 ran in the required order, exit 0 each. Architecture tests: 154/154. Full unit: 5,729/5,729 in 239 files, exactly the adjusted total; normal build succeeded. Logs: gate-1.txt through gate-7.txt, plus gate-1-candidate.txt for the complete staged candidate.

First download: 232,523 B gzip < 250,000 B, exit 0. Method: normal production HTML plus static JavaScript import closure, modulepreloads and linked CSS, each response compressed using Node's default gzip settings; lazy chunks excluded. Breakdown: HTML 409 B, entry JavaScript 226,249 B, CSS 5,865 B. This is the application payload metric; external fonts are not counted. See first-download.json for raw per-file byte counts and SHA256 hashes, budget.cjs for the script, production-index.html for the raw artifact, first-download.txt for the command and exit.

The normal build retains the existing Vite large-chunk warning. No budget, timeout, threshold, lint or CI setting was changed.

The single authorized browser run uses CI=1 npm run test:smoke -- tests/e2e/npc-items.spec.ts tests/e2e/items.spec.ts tests/e2e/npc-sheet.spec.ts --trace off, with output directed to this part's browser-results directory. The script's standard pretest builds the regression harness after the normal production build; both servers use the project's unchanged Playwright configuration. No full smoke and no interactive browser run were added.

## HOLD packet — browser failure, no retry

Status: HOLD at step 5 of 5. The user release says “Anything else unexpected is a HOLD with one full packet; the same problem twice is a HOLD”. Stopped product work after this single browser run returned exit 1. No additional diagnostic run, test fix, product fix or browser retry was attempted.

Browser result: 61 passed, 2 failed (63 total), 4.2 minutes, trace off. Both failures are the locally added C4_E11 at 1280 and 1600 px, tests/e2e/npc-items.spec.ts:104. Expected request condom selector value `''`; received `'1'`. Raw failure snapshots still show `Condom (2)` selected and the request selector aria-disabled. See browser.txt and both error-context.md files under browser-results.

**Doubtful assumption:** the new test assumes pressing Continue completes Intimacy and consumes the chosen condom, but it does not assert the consent outcome before checking the request selection. Keeping two condoms and disabling the request is consistent with a pending refusal. This is an inference from the existing failure artifact, not an independently verified root cause. The failure does not establish that the product's missing-condom fallback is broken. I own this unverified test precondition; it must be resolved before any product fix is considered.

The three original known browser failures are settled in this run: C4_E07 passes at both widths; the care purchase alert in items.spec.ts passes; the Lust row in npc-sheet.spec.ts passes at both widths. C4_E05 (gift focus), C4_E07 (shelf focus), C4_E08 (one Escape per layer), C4_E10 (gag refusal), C4_E12 (Magic Book refusal) all pass. C4_V15 covers real sale removal from condom choices. Consumption while the request stays open remains unverified because C4_E11's precondition is doubtful.

| Check | Observed | Exit | Evidence |
|---|---|---|---|
| Draft RED | 2 failed / 339 passed; gift suite cannot load | 1 | red.txt |
| Named gap RED | C4_V14 failed, 8 passed | 1 | draft-gap-red.txt |
| Focused GREEN | 350/350 in 9 files | 0 | green.txt |
| Gates 1–7 | all completed in order | 0 each | gates-1-7.txt |
| Full unit | 5,729/5,729 in 239 files | 0 | gate-6.txt |
| First download | 232,523 B gzip < 250,000 | 0 | first-download.json |
| Short browser | 61 passed / 2 failed | 1 | browser.txt |

Preserved state: local HEAD 1a6a81187dab0f9a8bb6dd379f5ec5bb5860a18f (part-2 tests commit), HEAD tree 7196c284be4c44de3cb2e905133e432c06b0936e. Candidate/staged product tree 04260c2161b7f070d75f8014af836bb58f700506. Remote stays at the pushed part-1 head 6583db364652b08d4a851ba24da07dfc4f9381d7, tree 1282890c7b9dbfc3ac577b5742be6130c556109f. Seventeen product files remain staged; no unstaged product edits. hold-state.json records the exact paths and remote proof. candidate.patch preserves the full change from c2611a75; staged-product.patch preserves the uncommitted part separately.

Worktree retained at C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1 with its unpublished test commit, staged product and npm tooling. No new worktree, deletion, stash, reset, clean, amend, force push, PR or merge. Storage reclaimed: 0 bytes. No full smoke.

Resume proposal for Human/relay decision: verify a deterministic successful Intimacy precondition for C4_E11 before opening the browser, retain its original empty-selection assertion, then permit one new three-file browser run after the required checks. Do not change product behavior merely to satisfy the current fixture. No further work until the HOLD is released.
