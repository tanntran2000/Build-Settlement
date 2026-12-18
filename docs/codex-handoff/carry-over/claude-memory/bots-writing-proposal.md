---
name: bots-writing-proposal
description: "Tân 2026-12-14 approved PROPOSAL-BOTS-WRITING-01 (guard bot after P7-D, letter text to data, sender voices)"
metadata:
  node_type: memory
  type: project
  originSessionId: f9ccac61-cd05-4788-99ba-a55055c5cb09
  modified: 2026-12-14T01:09:28.313Z
---

docs/proposals/PROPOSAL-BOTS-WRITING-01.md (local, uncommitted, G0). Tân 2026-12-14 verbatim: "Duyệt cả 4 theo đề xuất, làm bot sau P7-D".
- A1 guard bot (seeded random commands; checks validity, deep-freeze of input (R-038 family), refusal = no change, determinism, save/load mid-run, no throw) goes right after P7-D, before P7-E.
- A2 strategy bots (5 personas) + A3 reading log later; A2 findings = report only, no balance fixes in that WP.
- B1 approved: move report-letter text into data (report-letters.json + validator). B2 variants + sender voices (dry steward, blunt captain, nervous quartermaster, cold census clerk, formal council, gossiping streets); B1/B2/B4 ship with NPC-VOICE, sharing its line-pool format.
- No new dependency (reuse createSeededRandom, deepFreeze, executeCharacterLifeCommand, observeCharacterLife).

**Why:** roadmap queue item P1 (AI playtesting) was the owner's "most important problem"; Haven is text-led so letter writing must be polished.
**How to apply:** after P7-D G6, spec A1 at G1 before P7-E; MASTER_ROADMAP.md (on main) still lists P1 as unordered — update it in a docs PR. Related: [[p7c-npc-player-status]], [[npc-voice-proposal]], [[roadmap-2026-12]].
- 2026-12-15: Tân "Viết spec A1 đi" → draft docs/superpowers/specs/2026-12-15-a1-guard-bot-design.md (untracked, main checkout); open Q §7 bug handling A/B/C.
- 2026-12-15: A1 spec G1 APPROVED, commit 242f3d3 on branch docs/a1-guard-bot (from main 2878e4d). Tân verbatim: "Duyệt spec A1 (Recommended)"; bug handling "C: Sửa hết lỗi trong A1" (bot first, each bug shown as plan correction, root fix + replay regression, no rule/value change, anti-loop). Next: A1 plan (writing-plans, Step 0 HOLD pattern).
- 2026-12-15: Tân "Viết plan A1 đi" → plan draft d62e0c8 on docs/a1-guard-bot (docs/superpowers/plans/2026-12-15-a1-guard-bot.md): one PR A1, tasks A1.0 Step0 HOLD, A1.1 bot+self-tests S01–S11, A1.2 fixed set+deep run+bug-list HOLD, A1.3 fixes per correction, A1.4 gates. Awaiting G1.
- 2026-12-15: plan G1 approved ("Duyệt plan, giao Step 0 (Recommended)") at 2e56275 on docs/a1-guard-bot. Old Builder thread mcp:98133222 has 2 pending questions (unanswered, left for Tân). New A1 Builder thread mcp:7a9c9925-c811-403d-a79e-726f373755a3 (Sol 6.1 xhigh) got Step 0 brief; drafts folder C:/Users/Admin/.t3/local-drafts/a1-guard-bot/. Claude self-correction: plan A1.0 item 4 (timing) skipped (Step 0 read-only) → record in plan Correction 1.
- 2026-12-15: Step 0 HOLD D01–D06 → Tân "Duyệt cả 6 theo đề xuất (Recommended)" → Correction 1 853fe0c (draft Guard Keeper; JSON hash all phases, codec only Planning, no Report reload; alias S06; unfrozen re-run of refusals = P2 S12; forced End Week clears card/robbery/refusal; toReplay failure-only). Runner config a1-run.json sha 835a2ee9 (6 paths, branch feat/a1-guard-bot from 2878e4d). RED brief sent to mcp:7a9c9925.
- 2026-12-15: RED HOLD 1 (my brief pointed at import.meta.glob pattern without path; released by me). RED 17/17 matched but typecheck TS6059 (relative core imports) → Tân "Mở 2 hàm ra, làm tiếp (Recommended)" → Correction 2 c19cc9e: export deepFreeze + createSeededRandom from core index (allowlist 7, config sha bd83e723); RED test reads them via Reflect.get. RED round 3 running.
- 2026-12-15: RED accepted (self-test sha dbd0c6aa, 17/17 fail at runGuard export; Claude dry-run matched). GREEN + A1.2 bug-list brief sent (brief-green.md): commit a1-1, guard-bot.test.ts, 3 timings, deep 50 seeds → BUG-LIST.md HOLD.
- 2026-12-15: GREEN commit a1-1 d1068e4 (self 17/17). Fixed set 8x26 = 121.9 s median (budget 30), 8,578 cmds, NO bugs, 34/48 types accepted. Tân "Thu nhỏ bộ cố định (Recommended)" → Correction 3 cd002a4: 4 runs (seeds 1-2 x normal/easy) x 12 weeks, P4 seed1 normal, P5 1 reload/run + 1 checkpoint; deep 50 now, 500 before PR. brief-green2 sent.
- 2026-12-15: fixed set 17.4 s median; commit a1-2 ee22dcb; deep-50 (100 runs, 124,596 cmds) NO game bugs, 39/48 accepted. Tân "Dạy bot 5 cách, chạy lại (Recommended)" → Correction 4 962b323: G01-G05 generator reach (laws, walls/clear, deep shaft, crafting, Mansion admit+roles), bot-only; deep-50b rerun; 500 seeds = 10 chunks of 50 (first seed 1000..1450). brief-reach sent.
- 2026-12-15: a1-3 77b51d9: deep-50b no bugs, 45/48 accepted (laws, wall, clear, Mansion room/role now reached). Shaft + craft place/cancel still 0 → attempt 2 sent by me (C4 item 3 allows; last try, then Tân).
- 2026-12-15: a1-4 9482eab (tree d3ce0b9): attempt 2 still 45/48 (shaft: Deep Mining never done; craft: inputs never held). Tân "Chấp nhận 45/48, đi tiếp (Recommended)" → Correction 5 764f4c7 (+ playtest risk register entry in evidence). A1.4 brief sent: 10x50 seed chunks, quiet/gates/smoke, push; no PR (Claude opens). Gotcha: unset GIT_INDEX_FILE after plumbing before git in other worktrees.

- 2026-12-16: A1 COMPLETE. #136 merged d154400 (tree de93e43 = tested 32472f7), main CI 49792627288 green, G6 af83dc2 on docs/codex-orchestrator-handoff, evidence 25431d9. DEPS-04 #137 merged 0669f74 first (G6 912f49d). Laptop sleep caused 3 smoke failures: before long smoke runs ask Tân to keep lid open; request_keep_awake only blocks idle sleep.
