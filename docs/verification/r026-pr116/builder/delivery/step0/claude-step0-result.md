# R-026 Step 0 result (Claude Tester, WP correction 2)

- Owner (Tân), verbatim: "Duyệt cách B".
- Commit measured: `main` `e2f4b781cde09950458cf92067aad5e317656b64`, sources read from git (`step0.mjs`, SHA-256 `5e3d7d14e3ed5f2eedeef6ca1462f2b1a3279d29542e94eb6bfd6cc944317db2`); Node v24.19.0.
- Run: 2026-12-02 14:07:01–14:07:51Z after a quiet record (round 3: mean CPU 3 %, ports free; `quiet-before-step0.txt`). Log `step0-run.txt`, exit 0. Raw: `step0-out/` (`seed42-counts.json`, `summary.json`, two `.cpuprofile`).
- Script tested before the recorded run with `--smoke` (`smoke-run.txt`, `smoke-run2.txt`); the second smoke fixed the profile matching of check functions.

## 0.2 Counts (seed 42 session, set up as the Builder's Step 0.2 test)

| Command | isLive / isTileTrialState / isWorldNpcList / isWorldSessionState | structuredClone calls |
|---|---|---|
| END_WEEK | 3 / 3 / 1 / 1 (matches WP) | 16 |
| BUILD | 3 / 3 / 1 / 1 (matches WP) | 13 |

The seed 42 session has no NPCs, so it has no `npc-life-week` copies. Missing `city.goodsStock` on END_WEEK: `{ "success": false, "error": { "code": "INVALID_STATE", "message": "World session is invalid; nothing was changed." } }`.

## 0.3 Where End Week time goes (100 NPCs, full Mansion fixtures)

| | Normal | Easy |
|---|---:|---:|
| Plain End Week median (100 runs) | 38.72 ms | 42.94 ms |
| Profile share in checks + copies (100 µs sampling, 200 runs) | 96.7 % | 97.2 % |
| Instrumented share (60 runs) | 85.1 % | 84.7 % |
| `isLiveCharacterLifeSessionState`, 3 calls | 23.20 ms | 23.30 ms |
| `isWorldNpcList`, 1 call | 4.41 ms | 4.49 ms |
| `isTileTrialState`, 3 calls | 1.29 ms | 1.28 ms |
| `isWorldSessionState`, 1 call | 1.05 ms | 1.04 ms |

Copy sites (median ms per End Week, Normal; Easy within 0.1 ms):

| Site | Calls | ms | Duplicate of an earlier copy in the same command? |
|---|---:|---:|---|
| `world-npc.ts:75` `structuredClone(session.npcs)` | 1 | 4.16 | No: first copy of the NPC list |
| `npc-life-week.ts:17` `structuredClone(npc.life)` in `runNpcLifeWeek` | 100 | 3.46 | **Yes**: `next.npcs` already comes from the `world-npc.ts:75` copy (the dispatcher even writes `recordNpcLifeEvent` into it first) |
| `character-life-command.ts:80` player and profiles | 2 | 0.93 | No: first copies |
| `core/src/trial/society.ts:61` `createSocietyState` | 8 | 0.62 | Not a session copy: a fresh template built inside the checks; falls with D1 |
| `tile-trial.ts:27`, `world-npc.ts:77`, `society-week.ts:121/133/183` | 1 each | 0.10–0.22 | Below 0.5 ms |

## 0.4 Gate and Task 2 list

- Checks plus copies are 96.7 % (Normal) and 97.2 % (Easy) of the End Week profile samples, above the 50 % rule: **continue**.
- **Task 2 list (D6):** one site, `npc-life-week.ts:17` (the per-NPC `life` copy in `runNpcLifeWeek`, about 3.4 ms).
- Expected scale (not a gate): Task 1 removes one `isLive` call (about 7.7 ms), the input `isWorldNpcList` (4.4 ms), `isWorldSessionState` (1.0 ms) and the End Week `isTileTrialState` calls (1.3 ms); Task 2 about 3.4 ms.
