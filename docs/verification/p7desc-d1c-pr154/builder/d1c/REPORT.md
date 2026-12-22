# P7-DESC D1c Builder report

Status: PUSHED. Date: 2026-12-22T09:16:28.610Z.

Head: 3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c
Tree: 962f514d7053b42a1df6272576f696ac79c6447b
Base: 3bd5b84cf37014a1f41f80f71c6d64d154655430 (origin/main at fetch; unchanged from the brief).
Remote: origin refs/heads/feat/p7desc-d1c-figure, verified by the shared runner at the same head.
One commit: feat(core): npc figure follows her build.
Builder: Codex in T3 Code, gpt-6.1-sol, xhigh reasoning effort, on TUF.
Brief and released patches: 6751e34674c550830462f67bbd3882964d479270.
Approval: plan Correction 2 at b5529139, owner: "Thêm PR vóc dáng" and "Duyệt số vóc dáng".

## Executed results

| Step | Result | Evidence |
| --- | --- | --- |
| RED, before product edit | 74 passed, 29 expected failures; underlying test exit 1, runner exit 0 | runner/d1c-red.txt; red-results.json; RED.patch |
| D1C04 before product edit | 3/3 passed across 2,800 NPCs | red-results.json |
| Focused GREEN | 103/103; 28/28 figure cases, including D1C04 3/3 | runner/d1c-green.txt; green-results.json |
| Committed gates 1-7 | All seven commands exit 0; 5014/5014 unit cases in 219 files; 154/154 architecture tests | runner/d1c-gates.txt |
| Full smoke at committed head | 610/610 passed (28.5m), CI=1, exit 0 | runner/d1c-smoke.txt |
| First-download file at committed head | 11 passed, 0 unexpected; 213,344 B gzip < 250,000 B; exit 0 | runner/d1c-size.txt; first-download.json |
| Push | Regular push, remote head equals tested head, exit 0 | runner/d1c-push.txt |

First-download raw annotation: 213344 B gzip: assets/index-DoJjWli4.css, assets/index-XKkkzU7X.js.
D1b reference: 212,760 B; difference: 584 B; headroom: 36656 B.

## Acceptance and review

Height, weight and waist now follow the approved build table. Bust and hips use independent weighted draws on npcLifeRandom(seed, id + ':figure'). Every generated NPC has unknown-disclosure measurements. The three main-stream figure draws retain their old positions around the unchanged outfit draw (height, BMI, outfit, waist), preserving all other generated values; all three released D1C04 hashes pass before and after the product edit.

The validator uses the existing closed object rule: own enumerable keys are inspected with Object.keys and required fields use Object.hasOwn. Nested figure shapes reject missing, extra, invalid and reversed fields; all released D1C06 exact error assertions pass. Range-derived minimum and maximum weights and chest/hip totals stay within CharacterProfile limits.

Production source inspection used rg over packages/**/*.ts excluding __tests__. No product reader outside world/npc-generator.ts uses the removed catalog appearance fields. Character profile measurements remain available. The current worktree has no codebase-memory index; source inspection was used after listing indexed projects.

Only the six released paths changed. FINAL.patch contains the complete committed delta, including the new test file. No change against the released product patch or released test assertions. Existing worktree files retained CRLF; the new test uses LF. No save key, migration, ruleset, UI, description, dependency or timeout/cap change.

## One permitted packaging correction

git show --output=<file> commit:path returned blob content on stdout but left the three output files empty. prepare.cjs recovered the original stdout from the shared runner logs into d1c-tests.patch, d1c-product.patch and binding-plan.md before either patch was applied. This was the one allowed evidence/packaging correction. Product, assertions, fixtures, timeouts and caps were unchanged. No test/build retry or HOLD occurred.

## Retained environment and handoff

Reused C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on feat/p7desc-d1c-figure. Worktree is clean. All old branches and other environments were retained; no new worktree or dependency installation; storage reclaimed: 0 B. No PR opened. Relay this delivery under carry-over/p7desc-d1c-local/ using add/overwrite only.
