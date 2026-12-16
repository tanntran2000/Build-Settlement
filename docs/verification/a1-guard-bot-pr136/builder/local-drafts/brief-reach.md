A1 Builder: your bug-list HOLD is released. Claude checked: commits d1068e4 and ee22dcb, worktree clean, 7 files vs 2878e4d (only product change = the 2 core export lines), self-test still dbd0c6aa…. Owner (Tân), verbatim, 2026-12-15: "Dạy bot 5 cách, chạy lại (Recommended)". It is recorded as plan Correction 4.

Binding plan (new copy, read Correction 4): C:/Users/Admin/.t3/local-drafts/a1-guard-bot/binding-plan-962b323.md (SHA-256 49ca1aa1aa4e459cf2fab49d78a49906485e512637e51692e178e50f1f3f497b) = plan at 962b323 on docs/a1-guard-bot. Runner config unchanged (bd83e723…). guard-bot-self.test.ts stays byte-frozen.

Do, in order:
1. Implement G01–G05 exactly as your BUG-LIST.md proposed them and Correction 4 item 1 states, in guard-bot/commands.ts (run.ts only if needed). Bot only: pure reads + real commands; no product edit, no state construction or direct writes, no game RNG; keep malformed/invalid shares.
2. RUN run:reach-self -- npx vitest run packages/simulation/src/__tests__/guard-bot-self.test.ts (17/17)
   RUN run:reach-typecheck -- npm run typecheck
   RUN run:reach-lint -- npm run lint
3. RUN run:fixed-8 / run:fixed-9 / run:fixed-10 -- npx vitest run packages/simulation/src/__tests__/guard-bot.test.ts (median ≤ 30 s; if the timeouts no longer hold 4× the new max, update them and RUN run:fixed-11 once with the final file). Game property failure → red: labels and keep going (bug list).
4. Deep: GUARD_BOT_SEEDS=50 GUARD_BOT_WEEKS=104 GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50b, label run:deep-50b (red:deep-50b if failures are expected).
5. If steps 2–4 all passed: commit, label commit:a1-3, message `test(simulation): guard bot reaches laws, walls, shafts, crafting and Mansion roles` with Correction 4 and its owner quote in the body. Otherwise do not commit.
6. HOLD — update BUG-LIST.md (in parts): new top section with the deep-50b result; for each of the nine types, tried/accepted before vs after; any type still at zero with the refusal reason (capture refusal codes for those types, bot-side only); any game failure with replay, cause file:line, smallest root fix and whether it changes a rule, value or save format; timings; deep wall time. Update GREEN-REPORT.md.

Shared runner only; labels never reused; runner failure on a run: label = stop and HOLD; anti-loop 2 attempts per type; no sed or native text pipes; never edit a file while a run is going. Reply with model and effort, runner phases with exits, counts, timings and report paths.
