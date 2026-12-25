# Step 0 ledger — plan: docs/superpowers/plans/2026-12-25-lipstick.md at 69455339

Base: 5d60c358b847333ffe2fbc00851ba5b1e6974f41; tree bd36d552a4ab4ccf2e0977bda6fe51d5f605638c.
Scope: local L1 trial only, no push, no browser, no full smoke. Existing tests remain unchanged for the measured first suite run.
Execution skill: superpowers:executing-plans; user delivery location overrides skill workspace scripts. The orchestrator owns later independent review; no delegation in this trial.
Authority: plan wins over spec, and unresolved rules/numbers are proposals in step-0.md rather than unilateral decisions.
Pre-flight: L1.1 produces the six colour IDs and NPC_LIPSTICK consumed by state validators and the v20 upgrade in L1.2; no interface conflict found yet.
Graph: p6c-c4 generation 2026-12-25T06:43:34Z. Product evidence paths have no recorded coverage issues; test directories are excluded and will be read directly.
Environment: reused p6c-c1, clean at start. No worktree created, dependencies installed, or storage cleanup requested.
Script correction: snapshot fixture initially passed seed as createSocietyState's difficulty. Corrected to normal difficulty and explicit worldSeed/items seed before product edits; this is a test starting-state error, not a product fix/HOLD iteration.
Path correction: PowerShell does not expand the rg item*.ts argument; replaced it with rg -g 'item*.ts'.
Green first run: 26/33 passed; rule21 factory failed because tuning.json still emitted rule20. Product fix 1: update its ruleset and matching validate.ts pins. Outside-allowlist reason will be reported.
Green second run: 31/33 passed. The v14 chain still used current validators for historical player/interaction shapes. Product fix 2 for that case: keep historical validation closed through isV20PlayerCharacter and a validation-only interaction copy; upgrade-v17's historical type excludes the new keys.
Test starting-state correction: 100 synthetic residents exceeded one 25-bed Retainers' Hall; supplied two valid 50-bed halls. No product capacity changed.
The second hall is in ring 2; raised the synthetic size fixture's wall ring before validating it. This was also a test starting-state correction.
Read-path correction: society invariants live in trial/society.ts, not a separate society-invariants.ts file. Narrowed subsequent searches to avoid fixture output.
New cross-record regression: stored records accepted an open scene naming an absent NPC. red-record-references.txt proves RED; fixed by the complete-roster scene check in session-records.ts, green-record-references.txt proves GREEN.
PowerShell correction: the unquoted HEAD^{tree} argument was interpreted as a script block; quoted it on re-read. No repository changes resulted.
Runner metadata correction: parallel test launch raced two unnecessary git write-tree calls; one staged-tree field is empty. Both logs correctly record the actual HEAD/tree. Removed this index-writing metadata command; subsequent metadata uses read-only status.
Local trial commit: 565df14f7002d2c62e9a393f1ce2d3e39f232f63; tree 284b991e9b04f8f990c0284d3f387eb17dad27a2. No push.
Exact-head focused run: 34/34 tests passed, exit 0 (final-focused.txt/.json), including 200 seeds x 10 weeks sameness and 500 generated keys. Full existing-suite inventory remains red and is being retained rather than repaired.
Exact-head full unit run: 5,289 passed, 510 failed, 0 pending, total 5,799; exit 1 (final-unit.txt/.json). All 510 failures existed in the baseline, distributed over 56 existing files; none of those files was edited.
Inventory categories: 37 full fixture/golden/hash cases, 404 schema/setup cases, and 69 plain rename cases. All 510 named cases are in step-0.md; pure renames are grouped per file. Browser read audit: 7 ruleset occurrences across 4 spec files, plus current-fixture pointers and the historical player/condition projection.
Catalog report correction: the failing item pin is first a historical filtered hash, not the full catalog hash. The proposal retains that old hash and its C1 count=33, excludes the six L1 lipsticks separately, and updates only the full catalog pin. catalog-delta.json proves all 132 old definitions/order remain unchanged; new total 138.
Measured changed lines excluding fixtures: product 381 added + 67 deleted = 448; tests 274 added; combined 722. New frozen witnesses: 4,910 lines, excluded. Old test/fixture adaptation size is not included or guessed.
Final diff check and reverse patch check: exit 0, logs final-diff.txt and patch-check.txt. Worktree remained clean. No push, browser, build, full smoke, standalone guard campaign, dependency installation, other checkout write or cleanup.
