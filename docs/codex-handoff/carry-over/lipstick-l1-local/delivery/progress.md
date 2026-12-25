# L1 RED/GREEN ledger — plan 576ca86d

Base 49a294090c3bef92bfc2778b3f812ea4ab4c9601; tree 1d913236875ef593be7821d8c810b280a533e94a.
Approval: “Duyệt kế hoạch son môi”; “Duyệt file và test L1”.
Reused p6c-c1; prior branches retained. No browser, full smoke, PR, new worktree, dependency install or other checkout write.
Plan conditions 1–6 bind this run. Inline implementation; Orchestrator owns Tester/review.
Graph p6c-c4 is stale for character/validate.ts and upgrade-v19.ts; source fallback used. Tests excluded from index; read directly.
RED commit a364f393344a4ac0f9122dea436121c5b71d8975: 34 total, 33 failed, 1 passed; baseline is the sole passing case. No product code existed in that commit. Recaptured base-v20.json equals the trial witness byte-for-byte.
L1.1 GREEN: data-green.txt/.json, 128/128, exit 0. Commit 6a4ee84a7c1bd5cabad2af76d41f873f9de38a03.
L1.2 core GREEN: state-green.txt/.json, 15/15, exit 0. Commit 37129b7cee48ac96ecd80268718e1749364902d9.
L1.2 core GREEN: state-green.txt/.json, 15/15, exit 0. Commit 37129b7cee48ac96ecd80268718e1749364902d9.
Script correction: preserve existing BOM status in edit.mjs rather than rejecting an unchanged historical BOM in session-records.ts. No new BOM or EOF delta is permitted. Path glob in a read command was corrected using rg -g.
All existing edits are restricted to the approved 56 unit files, 3 helpers, and 4 browser specs. Existing fixture-generation commands now write v21 only; no archive rewrite. New regression cases will verify every v20 twin byte-for-byte.
Fixture script starting-state correction: the initial six-writer invocation omitted the three GENERATE_* flags; generate-six-corrected ran with them and passed 47/47. No assertion or product fix. Crime replay uses the same existing legacy-outfit catalog adapter as historical replay pins: v20 crime twins came from the older pool; the unmocked main snapshot remains independently checked.
First full GREEN run: 31 failures. No existing failure is outside the approved list; failures.mjs initially mislabelled the newly moved baseline as an existing file. Sources: version dispatch in the all-archives loop, historical player projection, current condition default, old-field byte-count projections, current envelope 20, scoped legacy catalog, and the 5s aggregate baseline timeout. Baseline is now 200 seed cases plus one 500-NPC case; witness count/values and the default timeout are unchanged. Crime fixtures themselves already compare equal; their legacy catalog is now scoped to that one test.
Script typing correction: addImport appended withoutV21 twice in npc-interaction-imports.test.ts. Removed the duplicate name; no expectation or runtime behavior changed. Preflight lint passed; typecheck rerun follows.
Preflight typecheck found an out-of-root test helper import in the new upgrade-v20 test. Copied the exact existing historic outfit-pool projection into that new test and kept it scoped to the generator; production catalogs and all assertions are unchanged.
GREEN complete. All 5,986 tests passed (243 files); preflight lint and full typecheck passed. Final fixture and architecture-safe helper changes verified in 21/21 focused tests. Persistence commit 66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7.
