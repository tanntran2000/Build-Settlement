# P7-E E2a C15 — candidate timing HOLD

Builder **gpt-6.1-sol / xhigh**. Current local head **8975226fd3f960b596375a576acec263fcd46045**, tree **f837c758c9c4b284ebe63e7e1d438ab4d3a4336f**. Branch `feat/p7e-e2a-ntr-week`; remote remains `c193d314f9c03c854d1d1f10d9296b952f863578`. No C15 push was attempted.

Authoritative handback: [GREEN-REPORT.md](delivery/GREEN-REPORT.md), mirrored in [C15-TIMING-HOLD.md](delivery/C15-TIMING-HOLD.md). The exact-head candidate timing failed its unchanged budget: S12 warmed median **60.10515 ms ≥50 ms**; S1 **32.63450 ms** passed. Quiet had qualified on round 3, mean CPU **5.2%**, maximum **15%**, ports 4173/4174 free. The cause of the later slowdown is unproven. No retry or optimisation followed.

Owner Tân, verbatim: **"Sửa cả 2, Astra lần 3 (Recommended)"**. Binding [Correction 15 plan](binding-plan-c15.md), commit `d9960503d697a8cd6059e6f0e590a5681f0afd61`, SHA-256 `c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2`. The binding failure rule requires HOLD and exact output; an explicit release is needed before further execution.

Completed: accepted [C15.3 sweep](delivery/C15-STEP0.md); RED **two intended failures / 181 passing controls**, no setup failure, unexpected pass, skip or timeout; targeted GREEN **369/369**. The targeted run used the uncommitted C15 candidate at C193; all 21 tested source pins match the subsequent commit `8975226`. Commit: `fix(core): cover remaining NTR gate and save paths`, seven files, +127/−26. Cumulative E2a diff is 21 files, +1314/−20, within the 21-path allowlist.

The two fixes share the route-cleanup helper and the narrow v18 recovery helper. Stored-slot recovery uses detached data, preserves source save rows and still rejects other malformed data. The frozen no-route oracle is unchanged: `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`. Both RED test files and the out-of-scope read-only fixture helper are unchanged after GREEN. All 21 filesystem pins and committed blob hashes were reverified; Git status and both diffs are empty.

Evidence: [RED/GREEN details](delivery/C15-RED-GREEN-REPORT.md), [raw timing samples](delivery/c15-candidate-timing-r1.json), [failed assertion and stack](delivery/c15-candidate-timing-test-r1.json), [full runner timing log](delivery/runner/e2a-c15-candidate-timing-r1.txt), [main comparison](delivery/C15-TIMING-COMPARISON.json), [final audit](delivery/FINAL-AUDIT-C15-TIMING-HOLD.json), [STATUS.json](STATUS.json). The [runner HOLD](delivery/runner/HOLD.txt) is retained. No command is active.

Gates 1–7, full CI=1 smoke, exact-head size (<250,000 B gzip), push and Astra round 3 remain pending for `8975226`. Prior C193 results are preserved in [GREEN-REPORT-C14-PUSHED.md](delivery/GREEN-REPORT-C14-PUSHED.md) and are not claimed for C15. Earlier tooling HOLDs and releases remain in the evidence history. No PR edit or merge occurred.

[SHA256SUMS.txt](SHA256SUMS.txt) covers every file recursively except itself. Text written for this handback is UTF-8 with LF and one final newline. Worktree retained at `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`; storage reclaimed **0 B**.
