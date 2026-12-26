# Lipstick L2 fix-1

PR: https://github.com/tanntran2000/Build-Settlement/pull/166. Pushed branch: feat/lipstick-rules.
Starting head: 69040c5f698a060c97bb921d1b51b13f57aceda3. Final head: bfaeeb0358a9911fb5a748533f72b24ea6144e18. Final tree: dcb70ba5747ff58b506ff67d57416a405cb0e496.
Comparison base main: 7348716313c78b38fae2b462c83c3c0544944c2e, tree cb5e16ff1369cd556a11811a68cb3cf8c4dbe954.
Review: docs/codex-handoff/reports/TASK-56.md at 0d39172b, plus docs/codex-handoff/reviews/TASK-56.md on the mailbox branch; both P2/P3 confirmed.
Authority: “Duyệt file và test L2”; standing approval, verbatim: “Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy”.

## Changes and commits

| Commit | Purpose |
|---|---|
| b7842a942521958aaa4b56ead33cca26f711960b | test(lipstick): RED Lychee boundary and gag parity regressions |
| ad02178f9fe0bb34a3e4c0dfda52c1848431e62e | fix(simulation): add the Lychee bonus before clamping |
| bfaeeb0358a9911fb5a748533f72b24ea6144e18 | fix(core): keep the lipstick rules out of the import cycle |

Exactly one RED commit and two GREEN commits. Only three files change: packages/simulation/src/__tests__/lipstick-colours.test.ts, packages/simulation/src/npc-bonds-week.ts, packages/core/src/lipstick/rules.ts. Total +43/−6 lines. The original Lychee tests and all other existing tests remain unchanged. No dependency, fixture, golden file, pin or UI change. Shipped scene.enabled stays false.

Existing bonds add the weekly drift and the one Lychee bonus before a single clamp. New bonds keep the bonus alone. Rivalry, lovers and events are untouched. wornLipstick reads the NPC’s own equipped mouth slot after Object.hasOwn(equipped, id), removing its dependency on condition/gear.ts. isGagged and its other callers are unchanged.

## RED and final verification

RED at the starting product head: 45/47 passed, 2 failed, exit 1. Exactly the closeness-100 cases with one or both Lychee wearers failed (99 instead of 100). The nine literal dispatcher cases at closeness 98/99/100 use separated homes and different weekly hobbies; they reload before and after the week. Expected rows are 97/98/98, 98/99/99 and 99/100/100. All old 30 cases and the compatibility controls passed.

Eight parity cases check active, expired and absent lipstick for empty gear, gag, another toy, no equipment row, and constructor ids with missing/own/inherited rows. Each checks isGagged and the real wornLipstick result. These are characterization controls, not counted as RED failures.

Final focused file: 47/47 passed. Full unit suite: 6155/6155 passed, zero failures. See red-tests.txt/json, lychee-green.txt/json, core-green.txt/json and gate-6-unit.txt/json. TDD runs before a GREEN commit name the committed parent in their metadata while testing the uncommitted fix; all seven final gates run with a clean tree at the final head above.

| Ordered gate | Exit | Log |
|---|---:|---|
| 1. gate-1-diff | 0 | gate-1-diff.txt |
| 2. gate-2-lint | 0 | gate-2-lint.txt |
| 3. gate-3-typecheck | 0 | gate-3-typecheck.txt |
| 4. gate-4-architecture | 0 | gate-4-architecture.txt |
| 5. gate-5-architecture-tests | 0 | gate-5-architecture-tests.txt |
| 6. gate-6-unit | 0 | gate-6-unit.txt |
| 7. gate-7-build | 0 | gate-7-build.txt |

Architecture tests: 154/154. UI typecheck: zero errors/warnings. The build exits zero; any Vite bundle warning remains in its complete log. No smoke, browser, separate 20-seed or 500-seed bot run was performed in fix-1, as instructed; ordinary fixed guard unit tests are included in the full suite. No failed fix round or product/test starting-state correction was needed. Two read-only setup mistakes (shorthand mailbox path and shell quoting) were corrected once each and are recorded in progress.md.

## Runtime import walk

The brief’s script fallback is used rather than putting filesystem/TypeScript tooling and a full import/export resolver inside the gameplay test file. import-walk.mjs uses the installed TypeScript parser, omits type-only edges, resolves relative runtime imports/exports and literal dynamic imports, rejects unresolved/computed edges, and finds strongly connected components over every production TypeScript file under packages/core/src. It reads immutable git objects, not the working tree. Scripts and outputs stay outside the repository.

| Source | Production files | Runtime edges | lipstick/rules.ts cyclic | Exit |
|---|---:|---:|---|---:|
| main 7348716313c78b38fae2b462c83c3c0544944c2e | 85 | 312 | absent on main | 0 |
| Starting 69040c5f698a060c97bb921d1b51b13f57aceda3 | 86 | 320 | yes, group of 10 | 1 (RED) |
| Final bfaeeb0358a9911fb5a748533f72b24ea6144e18 | 86 | 319 | no | 0 (GREEN) |

The final cycle members equal the original nine-file main group exactly; none of those nine files changed. Evidence: base-imports.txt/import-main.json, red-imports.txt/import-before.json, green-imports.txt/import-after.json. The package architecture gate alone does not prove this file-level property; the explicit walk does.

## Sameness and End Week on TUF

40 seeds × 30 weeks without lipstick and without the route: 1200/1200 full result/report digests equal main with only new lipstick fields removed. Final measurement explicitly enables scenes in the test mock; shipped data stays false. Base and final run in turn in the same existing worktree, using a temporary detached base and restoring the unchanged release branch. PC otherwise free during timing.

| 100-NPC End Week | Base median ms | Final median ms | Base/final samples | Median <50 ms |
|---|---:|---:|---:|---|
| Nobody wears lipstick | 31.8110 | 31.2030 | 315/319 | met |
| All 100 wear lipstick, all six colours | 29.9090 | 30.2440 | 334/329 | met |

Ten warmups and at least ten seconds of raw samples per case, through the complete public END_WEEK on a valid immutable Planning state with two 50-bed halls. All-wear includes all six colours. Evidence and reproduction: measure.trial.ts, measure.config.mjs, final-measure.mjs, base-measure-final.txt, trial-measure-final.txt, base-sameness.json and both timing/measurement JSON files. No new cloud speed or 500-seed claim is made.

## Delivery and retained state

Delivery exists only at C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/, for the Orchestrator to relay to docs/codex-handoff/carry-over/lipstick-l2-local/delivery-fix-1/. facts.json and fix-1.patch record the three-file scope; push.txt and remote-head.txt establish publication. run.mjs uses spawnSync argument arrays, shell:false, and process.execPath/npm-cli.js. SHA256SUMS.txt and verify-delivery.mjs cover all evidence and check the 5 MB cap, email/secret exclusion and absence of trace.zip.

The existing main and feat-city-navigation-windows worktrees remain untouched. p6c-c1 stays on the clean pushed release branch; all protected older branches remain unchanged. No worktree/clone or dependency install was created, no cleanup performed, storage reclaimed 0 bytes. No amend, reset, stash, clean, force-push or merge. Fresh cloud Tester/review at this head remains with the Orchestrator (TASK-57).
