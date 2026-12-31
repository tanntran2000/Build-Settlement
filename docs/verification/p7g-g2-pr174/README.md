# P7-G G2, PR #174: evidence (IN PROGRESS, not complete for G5)

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/174
- **Tested head:** `9f586f7822dd9c072bb8a71cc5049f85b0ae5fbc`, tree `f10fa6615d8049177f2557f829bcdad7573be1ce`
- **Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`
- **Tester:** cloud orchestrator session, 2026-12-31

Saved early because the owner paused the work until 2027-01-01 08:00 (Vietnam time). Owner (Tân), 2026-12-31, verbatim: "Tạm Hold các việc đang làm để mai 8h sáng làm tiếp".

| Check at this head | Result | File |
|---|---|---|
| Gates 1–7 | exit 0; unit 7,024 / 7,024 in 297 files | `tester/gates-1-7-9f586f78.txt` |
| Full smoke, first run | 782 / 783; `import-alert.spec.ts:75` read the report while its panel was still loading | `tester/cloud-smoke-9f586f78-try1.txt` |
| Full smoke, full rerun | 783 / 783, exit 0 | `tester/cloud-smoke-9f586f78.txt` |
| Required CI, run 52923036077 | success; unit 7,024, smoke 783 | `ci-quality-gate-52923036077.txt` |
| First download | 248,818 B gzip (limit 250,000 B) | `tester/first-download-9f586f78.txt` |
| Sameness with `main`, camp off | 4 × 140 weeks, 0 differences | `tester/random/results/par-*.txt` |
| End Week in the cloud, try 1 | does not count: `main` and its own copy differ by up to 4.6 % (limit 1.5 %) | `tester/timing/results/run1.txt` |
| End Week in the cloud, try 2 | median does not count (copy up to 2.7 %); 10th percentile counts: 0.5 to 1.3 % slower than `main` | `tester/timing/results/run2.txt` |
| Independent review, Codex Cloud | TASK-80 PASS; report `docs/codex-handoff` at `f6f8dbf2485f64b6f95a1b204437ea6fd7d05f52` | |

**Still open:** the Builder's long runs on TUF (ordinary and camp bot, sameness 40 × 30, recoveries, End Week on TUF), the Builder folder, the gate list, earlier heads and the owner decisions.
