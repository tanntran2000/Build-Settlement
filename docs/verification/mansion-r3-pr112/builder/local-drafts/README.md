# Mansion R3 Step 0 evidence

**Status — HOLD.** Read [STEP0-HOLD.md](STEP0-HOLD.md) §0 for the seven owner decisions and recommendations, then §§1–14 for the source audit.

| Record | Contents |
|---|---|
| [STEP0-HOLD.md](STEP0-HOLD.md) | Source locations, R3 integration points, open decisions, calibration and performance protocols, and planned RED cases. |
| [STEP0-byte-inventory.json](STEP0-byte-inventory.json) | 10 exact source span substitutions, 2 exact trial fixture projections, 1 deferred 60-week golden, and unchanged assertions, digests and fixture hashes. |
| [SHA256SUMS.txt](SHA256SUMS.txt) | SHA-256 of every other file in this packet, including the supplied binding documents and brief. |

- Base commit `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`, detached. The checked `origin/main` ref matched. Ruleset `tile-society-15`.
- Binding [plan](binding-plan-25aadfe.md), SHA-256 `cf493dc60f242ce1424b95267c0a5acab300df82cb97fa89894c9193d9c0d5e9`. Binding [spec](binding-spec-150131e.md), SHA-256 `b9c9cdd81e018def94c03cbfc186398df5cb8c25c3e2dd663a0602469d86af76`. The plan path resolves to the same Git blob at 25aadfe and 43d8dd6.
- Source and committed-byte audit. Fixture projections each reverse to the exact committed bytes. Their runtime after-bytes and the 60-week golden still require calibrated R3 replay. Correction 3 applies because the early projections touch existing stress bytes. The 60-week golden awaits the exact calibrated replacement and owner approval.
- The read-only `git diff --check origin/main...HEAD` returned exit 0 at the detached base. Test execution, calibration, build, smoke and perf are outside this Step 0 evidence. Two attempted in-memory baseline loader probes yielded TypeScript loader errors. No runtime pass is claimed.
- Execution environment retained. `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` pins the R2 base. The existing main checkout at `D:/NghienCuuTiemNang/Build-Settlement` remains available on its user's branch. Storage reclaimed: 0 bytes.
- Local drafts only, dated 2026-11-29. “Giao R3 Step 0” is the owner authorization for this preflight.
