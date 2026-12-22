# D1 line and storage estimate

Read-only estimate at base `2d9baa377966e9c58cd86803076b909b25f4686d`; no candidate diff exists. Counts estimate added plus removed lines, with fixture contents excluded from the 1,500-line decision. Do not reduce test coverage or split coherent functions to meet a line count.

| Task | Product lines | New test/support lines | Existing test/pin changes | Fixture/data evidence | Non-fixture total |
|---|---:|---:|---:|---|---:|
| D1.1 data/catalog/validator | 230 | 210 | 0 | npc-condition.json is product data and INCLUDED in 230 | 440 |
| D1.2 state/invariants/rules/appearance | 190 | 290 | 100 | 704 captured generator rows + manifest, estimated 2–3 MB compact; immutable after base capture | 580 |
| D1.3 upgrader/loaders/record routes | 220 | 420 | 220 | 10 v19 saves ~172 KB; one golden refresh ~60 KB; path-diff report + manifest | 860 |
| Total | 640 | 920 | 320 | Approximately 2.3–3.3 MB new/changed fixture payload; actual bytes recorded later | 1,880 |

Planning range: roughly 1,650–2,300 non-fixture changed lines, due mainly to strict validation and route coverage. Final estimate is intentionally above 1,500; owner decision2 is required. Existing test mechanical updates follow only the exact pins in BEFORE-AFTER.md.

Recommended split at the D1.1 boundary: D1a = D1.1 (about440 lines), D1b = D1.2 + D1.3 (about1,440 lines). The catalog alone can merge without changing saved shape or gameplay. State and upgrade must ship together: merging D1.2 alone would make v18 saves fail the live WorldNpc validator before their upgrade exists. Start D1b from the latest main after D1a merges, reread source pins and base, and refresh runner/allowlist. If its refined estimate exceeds about1,500, return that to the owner before product edits; this estimate is not permission for an exception. The requested single-PR runner config is still delivered exactly as requested and is not executable authority for either split branch.

## Save byte calculation

Existing evidence: design commit `db1086da6a9446aff92db232d40a4dd134e49d1f`, `docs/verification/p7e-e1-pr141/builder/e1-astra-r1-save-size.txt:19`: `P7E_E1_SAVE_SIZE_BYTES=531483`; log head `0b47ce4481e83d96a7af7a8eb988fb042a55e136`, tree `3a986f020969da8e5793260ae29d3a55758a3dbc`, exit0 at line68. A raw copy is in evidence/e1/. This is existing measured evidence, not a new run. U011 at current base still creates the same100-NPC/full-ntr/full-body payload at `upgrade-v17.test.ts:200–241`; the only file delta since that evidence is an unrelated later test assertion. The generator, its JSON, NPC helper and Character Life session factory paths compared against that head have no diff. Current U011 is therefore budgeted from the recorded531,483 B baseline; later D1 execution must record actual current and candidate bytes.

| Payload addition to existing full ntr/body | Per NPC | 100-NPC estimated total |
|---|---:|---:|
| Fresh condition JSON459 B + field syntax13 B + `,"strayed":false`16 B | 488 B | 580,283 B |
| Full condition JSON813 B + field syntax13 B + strayed16 B | 842 B | 615,683 B |

Full estimate uses wear100, worn3, permanent true, load MAX_SAFE_INTEGER, careWeek40 on all five parts; five armpit/scratch marks until44; fresh perfume until43; surgeryWeek40; basics true. It is a valid shape under Decision2, without inventing stricter worn/permanent coupling. Boolean false flags would add at most3 B/NPC; optional week values at MAX_SAFE_INTEGER and longer numeric marks add a small bounded amount. Even an additional10,000 B reserve gives625,683 B, below1,000,000 B and1,048,576 B. No size exception is requested.

`evidence/size-calculation.json` records the exact literal payload and arithmetic. `collect.mjs` performs JSON byte arithmetic only; it does not import or execute game code. The widened generated appearance can change byte lengths slightly for newly generated records; already owned v18 profiles are preserved. No performance or first-download result is inferred from the save calculation.

## Environments and storage

Retain the main checkout at `D:/Thong_Tin/Build-Settlement` (same checkout as the supplied Desktop path), unrelated `feat-city-navigation-windows`, and `p7e-e4b`. No worktree, branch, dependency directory or cache is created, removed or moved in Step0. Storage reclaimed: **0 B**. New artifacts live only in `C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/`; audit.json records their actual total and maximum file size.
