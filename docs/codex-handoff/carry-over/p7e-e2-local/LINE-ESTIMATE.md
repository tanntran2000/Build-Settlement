# E2 changed-line estimate and Decision 11

Engineering estimate from the required functions and regression matrices, not a measured diff. Counts are additions plus modified/deleted lines; no product or test file has been edited. Formatting the whole existing file is excluded.

| Task | Product | Tests / test support | New fixtures and path proof | Total |
|---|---:|---:|---:|---:|
| E2.1 gate / lanes / planning / outcomes / body, including C10 and gate-move prerequisite | 410 | 570 | 220 | 1200 |
| E2.2 behaviour / Peek / gossip / cards / absences / distracted cut / guard diagnostics | 360 | 830 | 30 | 1220 |
| Combined estimate | 770 | 1400 | 250 | **2420** |

Expected uncertainty: E2.1 about1000–1450, E2.2 about1050–1500; combined about2050–2950. New tests dominate: boundary matrices, reload / clock order / owned copies, all five views, approved / hidden / caught cases, full report equality, two post-context paths and guard self-tests. Existing golden changes: **zero**.

Plan binding-plan-c10.md:118 explicitly gives the owner a split decision above about1500 lines. Recommendation: **E2a (gate, lanes, regulars, planning, warnings, outcomes, body record)**, then **E2b (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut)**. These are the exact Decision11 divisions. C10 and the move-cancellation prerequisite go first in E2a. The union21-path proposal is in allowlist.json, with A/B allocation per file. Each PR independently needs gates1–7, full smoke, size and exact-head evidence.

E2a is the engine prefix of this approved split: E2b completes visibility, work effects and tier behaviour. The owner must approve the split before either partial delivery is treated as a complete P7-E End Week feature. The requested runner branch remains feat/p7e-e2-end-week in the unrun template; do not infer approval to create a second branch.
