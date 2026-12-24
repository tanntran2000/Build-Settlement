# SDD ledger — plan: docs/superpowers/plans/2026-12-24-p6c-adult-items.md

Environment: TanTran-TUFLaptop (922c2540-1fc9-4c9c-81c6-851f8b3b8b7d).
Base: e83a1512ce24fe08d85aaab5c0a4754d6d46a748.
Worktrees listed before exactly one creation; main checkout and feat-city-navigation-windows untouched.
Ruling: the explicit handoff governs execution: C1 only, two commits, no extra reviewer, no PR, no cleanup, no full smoke or guard bot on TUF. Cloud review remains G4.
Pre-flight: C1.1 defines item slots, item pools, returnItems and shelf; C1.2 consumes these for NPC conditions and save upgrade. Correction 1 defers recipe rows and refreshes the shelf each End Week.

install: npm ci; head e83a1512ce24fe08d85aaab5c0a4754d6d46a748; exit 0; 7.045s; log install.log.

R1 resumes after HOLD 1. Evidence-script repair used 1/1; test-fixture repair 0/1. Step 0: {"base":"e83a1512ce24fe08d85aaab5c0a4754d6d46a748","briefCommit":"fc3e4534e4ba24f9209824497f9cc474b1909ae1","existingFiles":60,"newFiles":13,"productFiles":26,"addedExcludingFixtures":1332,"removedExcludingFixtures":272,"unreleased":[]}

red-typecheck-r1: npm run typecheck; head e83a1512ce24fe08d85aaab5c0a4754d6d46a748; exit 2; 3.737s; log red-typecheck-r1.log.

red-r1: npm test; head e83a1512ce24fe08d85aaab5c0a4754d6d46a748; exit 1; 109.927s; log red-r1.log.

RED measured: 428 failed, 5049 passed (5477), 57 failing files; new files 17/18, 22/33, 11/11 failed. Typecheck exit 2, missing C1 API/types. Cloud reference differs; TUF totals retained.

Commit: {"stage":"test","head":"debbec7a3d80ed9732bb28023437d25f917d2999","tree":"89c71ce12f09879d6ffaff66852f76478ee155d7","parent":"e83a1512ce24fe08d85aaab5c0a4754d6d46a748","message":"test: P6-C C1 items, npc gear state and ruleset 20"}

green-targeted-r1: npx vitest run packages/core/src/trial/__tests__/adult-items.test.ts packages/core/src/condition/__tests__/npc-gear-state.test.ts packages/persistence/src/__tests__/upgrade-v19.test.ts; head debbec7a3d80ed9732bb28023437d25f917d2999; exit 0; 2.934s; log green-targeted-r1.log.

Commit: {"stage":"feat","head":"c6a9bdcc132d392311dd26d6cabece584087ce83","tree":"c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f","parent":"debbec7a3d80ed9732bb28023437d25f917d2999","message":"feat: ruleset 20 with adult items, npc gear state and drug shelf"}

gate-1-r1: git diff --check origin/main...HEAD; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 0.175s; log gate-1-r1.log.

gate-2-r1: npm run lint; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 9.195s; log gate-2-r1.log.

gate-3-r1: npm run typecheck; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 19.88s; log gate-3-r1.log.

gate-4-r1: npm run check:architecture; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 3.992s; log gate-4-r1.log.

gate-5-r1: npm run test:architecture; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 16.649s; log gate-5-r1.log.

gate-6-r1: npm test; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 1; 112.415s; log gate-6-r1.log.

R2 resumes after correct HOLD 2, not a failed attempt. Fix1 release 1a82eb94cc9b1ddea861d4673acfbaf621038f5c; owner “Giữ một PR C1”. Script repair 1/1 already used; test-fixture repair 0/1. No new worktree or install.

fix1-targeted-r2: npx vitest run packages/persistence/src/__tests__/item-records.test.ts packages/persistence/src/__tests__/upgrade-v18.test.ts --reporter=verbose; head c6a9bdcc132d392311dd26d6cabece584087ce83; exit 0; 3.83s; log fix1-targeted-r2.log.

Commit: {"stage":"fix","head":"dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75","tree":"bd664c60f6efc1bdd73b5175298b494fd3cde7e1","parent":"c6a9bdcc132d392311dd26d6cabece584087ce83","message":"fix(persistence): check the item list once when a game loads"}

gate-1-r2: git diff --check origin/main...HEAD; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 0.263s; log gate-1-r2.log.

gate-2-r2: npm run lint; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 8.838s; log gate-2-r2.log.

gate-3-r2: npm run typecheck; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 19.734s; log gate-3-r2.log.

gate-4-r2: npm run check:architecture; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 4.248s; log gate-4-r2.log.

gate-5-r2: npm run test:architecture; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 17.687s; log gate-5-r2.log.

gate-6-r2: npm test; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 114.751s; log gate-6-r2.log.

gate-7-r2: npm run build; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 14.435s; log gate-7-r2.log.

push-r2: git push -u origin HEAD:refs/heads/feat/p6c-c1; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 4.473s; log push-r2.log.

browser-r2: npm run test:smoke -- tests/e2e/items.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/character-life-navigation.spec.ts; head dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75; exit 0; 294.393s; log browser-r2.log.
