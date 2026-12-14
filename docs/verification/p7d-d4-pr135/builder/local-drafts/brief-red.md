P7-D D4 Builder: base first-download measurement, then RED tests only (Task D4.1, Steps 1–2). No product edit, no commit, push, PR or merge in this turn.

Your D4 Step 0 HOLD is released. Owner (Tân), verbatim, 2026-12-14: "Duyệt cả 5 theo A (Recommended)". It is recorded as plan Correction 29.

Binding plan (new copy, read Correction 29 fully): C:/Users/Admin/.t3/local-drafts/p7d-prD4/binding-plan-cf06984.md (SHA-256 8c6086b9137fb62240328b0cca136b587678f75baa920664670ca6d76dff471c) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at cf06984 on docs/p7-npc-design. Spec copy and SHA-256 unchanged. Your Step 0 files STEP0-HOLD.md and STEP0-byte-inventory.json (hashes in Correction 29 and your SHA256SUMS.txt) are the RED contract; every §0 option A is approved.

Claude's pre-RED checks at f38a75e (done): the pins I sampled hold (TileManagement.svelte:111 `reportNpcs = report.npcLife || report.interactions ? npcs ?? [] : [];`; npc-actions.spec.ts E11 arrays at :133–134; core/bonds/types.ts:4 `NpcIntent { id; week; hobby; factors }`; CharacterLifeCity.svelte:51 `residents = npcs.filter(...)`; first-download.spec.ts:8 `BUDGET = 200_000` and :13 `EAGER`). Keep first-download.spec.ts, lazy-panel.ts and npc-sheet-view.ts byte-identical.

Shared runner, mandatory. Run every command through it; do not write, copy or edit any script, runner or config.
- RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/runner/p7d-d4-run.json`.
- Runner SHA-256 e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9; config SHA-256 c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd (base f38a75e, branch feat/p7d-d4-ui, 14 allowlist paths = your §11 P01–P11, T01–T02, E01). Check both first.
- Any runner failure writes HOLD.txt in that runner folder. Stop at once and report; no further attempt. Labels are never reused. The one exception: a `red:` phase whose failure is the predicted RED failure.
- Own tool errors: one retry by a different method only if no file changed; otherwise HOLD. Write large files in parts, each command under about 8 KB.
- Inspect only with plain file reads, `git` and the runner. Do not keep REPL or script state across calls. No sed or native text pipes (HOLD 1).

Do, in order, one command at a time:
1. RUN run:fetch -- git fetch origin
   RUN run:status -- git status --porcelain   (must be empty; HEAD detached at f38a75e)
   RUN run:switch -- git switch -c feat/p7d-d4-ui f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c
   RUN run:ci -- npm ci
2. Base size (Correction 29 item 5), before any write:
   RUN run:base-build -- npm run build
   RUN run:base-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=list
   Record the first-download gzip bytes and its JSON annotation from the output. Run it with CI=1 set in the runner environment if the runner supports it; otherwise note that it reused no existing server (no preview server may be running before this step).
3. Write, and nothing else:
   - packages/ui/src/__tests__/npc-bonds-view.test.ts (§13.2)
   - tests/e2e/npc-bonds.spec.ts (§§13.3–13.4)
   - the E01 edit to tests/e2e/npc-actions.spec.ts: only the three E11 arrays, exactly as §10 lists them (LF, no BOM, no EOF blank line).
   Exact assertions only. Missing APIs fail through the explicit `import.meta.glob` + typeof assertions of §13.0, not through an import or compile error; typecheck must pass at base.
4. Run each owning file on its own, `red:` where §13 predicts a failure, `run:` where it predicts a pass:
   RUN red:red-view -- npx vitest run packages/ui/src/__tests__/npc-bonds-view.test.ts
   RUN run:red-typecheck -- npm run typecheck
   RUN run:red-build -- npm run build
   RUN red:red-e2e -- npx playwright test tests/e2e/npc-bonds.spec.ts --reporter=list
   RUN red:red-e11 -- npx playwright test tests/e2e/npc-actions.spec.ts --reporter=list
5. RUN run:red-status -- git status --porcelain   (only the two new files untracked and npc-actions.spec.ts modified)

Then HOLD with C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/RED-REPORT.md (UTF-8, written in parts): the base first-download bytes and annotation; one row per block and per browser case (file, id, test name, predicted failure from §13, observed first failure line, match yes/no); every block or case passing on base marked as a control with its reason; for E01 the diff, after-hash and observed result (only E11 may fail; every other npc-actions test must pass); the SHA-256 of every written file; and the runner phases with exit codes. Do not start GREEN: Claude runs these tests at base f38a75e first. Any mismatch between predicted and observed failure is reported, not fixed. Make sure no preview server you started is left running. Anti-loop: 2 failed attempts on anything is a HOLD; a queued message never overrides a HOLD.

Reply with the model and effort used, the runner phases with exit codes, the base first-download bytes, the pass/fail counts per file and the report path.
