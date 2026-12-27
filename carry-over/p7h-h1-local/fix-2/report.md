# P7-H H1 fix-2

Pushed head: `73982a60892eda286e60483e9c0fd25d1ce3b97e`; tree: `23e6a1f28282d691c0b1e08c12449aa8de81b343`; branch `feat/wander-rules`, PR #168. Normal fast-forward push, exit 0.

Start `3ffe95ff7a89430a49a8ae37afc4b997b6af9800`; main base `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`; plan `97983bdae51294f2e5d08f4abb90ff40c61f86d1`, corrected point 23. Tân approved “Ok làm đi”, relay `420a2a8b`; TASK-61 findings 1 and 2.

## Commits

- b8b41ce82584bf95704c36b432d60a244598f343 test: logs of another week (H1 fix-2)
- 73982a60892eda286e60483e9c0fd25d1ce3b97e fix: wandering needs this week's log

## Validation at the pushed head

| Check | Result |
|---|---|
| RED on starting product head | 115 tests, 92 PASS, 23 expected FAIL, exit 1 |
| Focused GREEN; typecheck before GREEN commit | 115/115; typecheck exit 0, Svelte 0 errors/warnings |
| Final unit suite, no worker cap | 6477/6477, 0 failed, 0 pending, 260 files |
| Gates 1–7 in order | exits 0, 0, 0, 0, 0, 0, 0; architecture 154/154 |
| Supplied fuzz-2, once unchanged | seed 1, 60000 ms; 4340 edited states tried, 1121 valid, 13124 commands; found = {}; unexpected = {} |
| Bot after push | 20 seeds (1000–1019), target 104 weeks, 2 processes; 1989 actual weeks, 2 fallen, 0 violations |
| First download production, eager JS/CSS gzip | main 240114 B → fix-2 248474 B; budget 250000 B |

Probability regression retained 10000 draws per chance, 2-point limit and 120 s timeout; passed in 85936 ms with the unbounded suite. Gate 7 built production UI; main was freshly built separately for the download comparison, then feature output restored and its asset hashes matched. No timing run, smoke, new 500-seed run, PR edit or review.

## Scope and coverage

Exactly two product files (+7/−4) and two PR-added test files (+128) changed; no existing test of main changed. Added 43 cases. No outside-allowlist file, new text/refusal or npc-wander-week.ts change. Fix-2 changed 139 lines; complete H1 branch 2074 lines excluding JSON/fixtures, below 2400.

| File | Changed lines from start |
|---|---:|
| packages/core/src/wander/invariants.ts | +6/−4 |
| packages/persistence/src/__tests__/upgrade-v21.test.ts | +61/−0 |
| packages/simulation/src/__tests__/wander-visits.test.ts | +67/−0 |
| packages/simulation/src/npc-wander-command.ts | +1/−0 |

Reader tests cover stale/future log with known, meeting or goOut/visit/persuade alone, all core guards, Import and detached rows. Empty/talk legacy logs still load from v21/v22 without mutating source. Five commands return the exact existing STALE_COMMAND and preserve the complete input, including outing seeds 0 and 9; precedence over pending refusal and exhausted points is pinned. Wrong-revision answers are retained. End Week/Next Week synchronize the log and enable GO_OUT. Finding 2 future card, stale visit and stale visit with outing are refused at load.

No correction round or new HOLD. One supplied fuzz .test.ts copy was removed by exact name after its single run; protocol/hash are retained. Old packets, including fix-1's historical HOLD files, were SHA-verified unchanged.

Assigned worktree retained, clean on feat/wander-rules at the pushed head, for Tester/Orchestrator continuation. No additional worktree or branch, no merge.
