# End Week speed execution ledger

Plan: 47946f8edb51cc29dba0f7caaefae5e60c0323a5:docs/superpowers/plans/2026-12-25-end-week-speed.md
Base: 49a294090c3bef92bfc2778b3f812ea4ab4c9601
Tree: 1d913236875ef593be7821d8c810b280a533e94a
Authority: Tân approved variant A, “Duyệt tăng tốc End Week”.

Ruling: use the authorized local-drafts folder for the execution ledger; preserve all delivery evidence. Orchestrator assigns independent review to Tester after this Builder pass; no extra delegate.
Pre-flight: Task 1 keeps hasWeeklyKeys signature; Task 2 exports copyData directly from canonical-state, consumed by exactly three simulation files. S_C01 may use simulation fixture as the plan permits. No save schema or command validation edits.
Helper correction (one): unquoted ^{tree} was split by PowerShell in an initial read command; corrected using spawnSync argument arrays, shell:false. No repository file was edited by that failed read.
Step 1 complete: reused clean C4 worktree, base tree verified, feat/end-week-speed created, npm ci exit 0.
baseline timing 1: exit 0, medians 30.927, 31.626, 43.825 ms; hashes preserved in JSON.
baseline timing 2: exit 0, medians 31.533, 32.217, 43.605 ms; hashes preserved in JSON.
Helper path correction (one): rg was given literal Windows wildcard path arguments; corrected once with rg --files -g. Distinct from the earlier PowerShell tree argument correction; neither touched repository content.
RED Tasks 1 and 2: isolated C3_F02 failed with 2/3 key reads; C3_F09 failed on the late symbol; clone counts were 18 and 52 for 3 and 20 NPCs. New copy tests fail because copyData is missing. C3_K01/C3_K02 unchanged. S_C01 uses simulation fixture as allowed by the plan.
RED Tasks 1 and 2: isolated C3_F02 failed with 2/3 key reads; C3_F09 failed on the late symbol; clone counts were 18 and 52 for 3 and 20 NPCs. New copy tests fail because copyData is missing. C3_K01/C3_K02 unchanged. S_C01 uses simulation fixture as allowed by the plan.
RED committed: d6413e50dacad2979102b841b9ccbf90ff12ddab, tree 3445dea1fec11ee80d20cf25d9c296478238469f.
green-focused: exit 0. See full test counts in green-focused.txt.
green-core-simulation: exit 0. See full test counts in green-core-simulation.txt.
Gate 1: exit 0, log gate-1.txt.
Gate 2: exit 0, log gate-2.txt.
Gate 3: exit 0, log gate-3.txt.
Gate 4: exit 0, log gate-4.txt.
Gate 5: exit 0, log gate-5.txt.
Gate 6: exit 0, log gate-6.txt.
Gate 7: exit 0, log gate-7.txt.
Product committed and pushed immediately after gates: 9bdf30d2d7facc684d7d331793ac87e53e635bd9, tree a02bd4b8c48edbc163d4d28e0dd2c0f358639885. Remote head verified; worktree clean.
head timing 1: exit 0, medians 19.242, 20.104, 26.538 ms; hashes preserved in JSON.
head timing 2: exit 0, medians 19.396, 19.854, 26.200 ms; hashes preserved in JSON.
Step 5 complete: two pushed-head timings below 50 ms; all three hashes equal both baselines. Builder delivery complete; independent Tester and Cloud review pending.
