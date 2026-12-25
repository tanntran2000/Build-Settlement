# P6-C C4 fix-2 HOLD packet

Status: HOLD at step 4 of 5. Tests commit 93968921149956c91da7480d4b6c014c8256ac8e, tree f0122acfb6121f0d1389bcf1a3d705ea19c01791. Staged candidate 5e9fe3c3f85dda4c16f73297af6d6eb100b901a3. No product commit or push. The one permitted correction to a new test has been consumed; no further product/test edit, test run or diagnostic was made after the second browser failure.

## Authority and starting state

Tân, verbatim: “Duyệt sửa lượt 2 C4”, Correction 12 at 4dc5d170d28516fc7023619469a6f443410e615f. Brief at 2ac029bd661e3b3554dc68d641fb7faa81539c1d; review TASK-47 at df699462. Correction 12 wins over the review's proposed refactor. Reused the same p6c-c1 worktree on feat/p6c-c4, initially clean at 0af216d54d085cdbd114dfedc3a895fd422be8cc, tree 81c1c26251317edb4ceb01d0a7105c86363f14a0, equal to origin. start-state.json preserves the initial helper output. No new worktree or dependency installation. The user's assigned local delivery path overrides the relay destination in the brief.

## Scope and implementation

Only two product files changed: items-view.ts and npc-gift-view.ts. The singleton and combined chance phrases add “about”; takeOffPercent and all rules remain unchanged. DrugShelfRows records worldSeed from session.city.world.worldMetadata and requires the same seed, week, tile and remaining offers before retaining Sold rows. No component-key or save-schema change.

Only C4's own npc-gear-view.test.ts, npc-gift-view.test.ts and npc-items.spec.ts changed. None exists in origin/main. Existing expectation updates are only the approved about-25% phrases in V01, V17 and E01. V02 has no chance phrase at this base and is unchanged. No timeout, matcher, threshold or main assertion was loosened. No new test helper file.

## Tests first

RED unit: 3 failed / 18 passed (21), exit 1. V01 and V17 received 25% instead of about 25%; V21 received four seed-42 Sold rows in the empty seed-109 shelf. V21 uses two week-one town games, buys all four offers in each through real commands and verifies same-world Sold history as well as cross-world emptiness.

A normal production build passed, then one RED browser run with -g C4_E17 and --trace off failed at both desktop widths: the empty-shelf message was missing after loading the second save. The first shop's four real purchases and four Sold rows passed beforehand. RED: 2 failed / 0 passed, exit 1. E17 uses existing importLife to load another save inside the same page; no new helper file was necessary.

Tests commit: 93968921149956c91da7480d4b6c014c8256ac8e, tree f0122acfb6121f0d1389bcf1a3d705ea19c01791, message “test: P6-C C4 fix-2 two review findings”. No product edit preceded RED or this commit.

## Initial product candidate and first verification

Candidate e115327ed470dbf69a5ddf7a16966e5e70f034d9. Two-file GREEN 21/21; nine focused 356/356; gates 1–7 in order, exit 0 each; architecture 154/154; full unit 5,735/5,735 in 239 files. Normal UI build passed. First download 232,892 B gzip < 250,000 B using the existing C4 static-import/preload/linked-CSS response measure, excluding lazy chunks and fonts. Existing chunk-size and NO_COLOR warnings only.

First two-file browser run (npc-items and items only, --trace off): 53 passed / 2 failed, exit 1. Both E17 instances passed all requested display assertions: the second save loaded, the shop showed “The shelf is empty. Return after End Week.”, and there were no Sold text or list rows. The extra whole-state assertion failed only at city.revision, expected 4 from the save and received 5 from the normal load transition.

## One permitted correction and repeated failure

The Builder's new-test oracle had compared a loaded game to an unprocessed save. Under the brief's one-correction allowance, only E17 was changed: export the live state, call existing prepareCharacterLifeLoad with that state, the second save and its live revision, assert success and compare the complete export to loaded.next using the same toStrictEqual matcher. All requested display assertions remain unchanged. Read-only source inspection followed prepareCharacterLifeLoad, prepareNpcWorldSessionLoad and prepareWorldSessionLoad to the existing LOAD_TRIAL transition; no file on that path was edited. See correction-1.md.

Corrected candidate 5e9fe3c3f85dda4c16f73297af6d6eb100b901a3. correction-1-scope-secret-scan.json proves an empty product diff from the initial candidate. Gates 1–7 were repeated in order, exit 0 each, including full unit 5,735/5,735, architecture 154/154, normal UI build and the same 232,892 B gzip measurement.

One verification run of the same two browser files with --trace off again measured 53 passed / 2 failed, exit 1. Both E17 instances again passed every shelf display assertion and the prepared-load success precondition. The final toStrictEqual(loaded.next) failed with “Received: serializes to the same string”. The precise structural cause has not been established. No further diagnostic or attempted fix followed. This exhausts the one permitted correction, so work stops under AGENTS §4. It is not claimed as a product defect or as GREEN.

## Preserved evidence and request

All logs include command argv, UTC times, head, committed tree, staged candidate tree, full stdout/stderr and exit code. Initial and correction-1 artifacts have separate names. candidate.patch, correction-1-candidate.patch and staged.patch preserve the changes. Browser result folders stay outside this flat delivery directory at ../fix-2-browser-red-results, ../fix-2-browser-green-results and ../fix-2-browser-correction-1-results; none is included. Scope/secret scans passed: five allowed files, no main test assertion, no unexpected old test removal, no secret/email-pattern hits.

Local HEAD is still the tests commit, with two product files and the E17 correction staged. The initial remote equality is recorded; no push, PR action, merge, force, amend, stash, reset, clean or deletion. Retained the assigned auxiliary worktree for the HOLD; storage reclaimed: 0 B.

Question to Tân: “Tân cho phép kiểm tra nguyên nhân và sửa tiếp riêng oracle so sánh toàn state của C4_E17, giữ nguyên mã sản phẩm và các assertion hiển thị, được không?” This requests only an explicit release to inspect and correct the new oracle after its allowed correction failed. No additional product scope, main assertion or threshold change is requested.
