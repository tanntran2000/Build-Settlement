# HOLD 1 — Step 0 scope conflict

Date: 2026-12-24T02:19:57.848Z
Environment: TanTran-TUFLaptop (922c2540-1fc9-4c9c-81c6-851f8b3b8b7d).
Branch: feat/p6c-c1
Head: e83a1512ce24fe08d85aaab5c0a4754d6d46a748
Tree: f7d81886841cc2d31be973ce89f6d6540f5b6aeb
Base: e83a1512ce24fe08d85aaab5c0a4754d6d46a748

The brief at 5b1602c3ad61cd1860468018f331e34ee430d9de, Step 0, line 14 restricts changed existing tests to four reasons: ruleset 19 to 20; items.drugShelf and seven condition keys in full-state comparisons; storage 10 to 20; returned gear inventory before storage. It explicitly requires HOLD for any other reason.

The supplied tests patch also changes existing catalog assertions for the 33 new definitions, material building filters, CRAFT_TRIAL fees and slots, and NPC condition catalog data. These changes follow the approved C1 plan (Decisions 1–3 and Correction 1), but their reasons exceed the brief's narrower four-reason list. I cannot silently expand that list. No assertion is claimed to be a product defect.

Concrete examples (all verified against origin/main):
1. items-catalog.test.ts line 18: all consumable names -> first eight names only; line 19: all materials count 15 -> building-backed materials count 15. Reason: adding 33 catalog definitions.
2. recipes-catalog.test.ts lines 114–115: old CRAFT_TRIAL hash and equality -> old shape hash plus expanded slots, fixed fees and brew list. Reason: C1 catalog extensions under Correction 1.
3. catalog-data.test.ts line 162: old whole ITEM_CATALOG hash -> hash of filtered old entries plus new whole hash. Reason: 33 definitions.

Execution stopped before applying either patch. RED, GREEN, unit gates and browser tests: NOT RUN. No build. No push, PR, merge, fixture repair, stash, reset, clean, amend, force or deletion.
Expected tests tree: 89c71ce12f09879d6ffaff66852f76478ee155d7 (not reached).
Expected combined tree: c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f (not reached).

Completed setup: fetch exit 0; full brief, plan including Correction 1 and spec read; worktrees listed; origin/main verified; exactly one requested worktree created; npm ci exit 0 (181 packages, 0 vulnerabilities). Main checkout and feat-city-navigation-windows retained untouched. p6c-c1 retained for resumption. Storage reclaimed: 0 bytes.

Evidence-script repair 1/1: initial review.cjs tried JSON.parse on individual added lines of modified catalog-golden.json, which are fragments, and failed once. Repair reconstructs each full JSON fixture from its base plus hunks before parsing. No test or product file changed. No test-fixture repair used.

Next action (under 2 minutes): read the listed before/after changes and revise the Step 0 release to explicitly include the C1 catalog and validation-test adaptations, if intended.
