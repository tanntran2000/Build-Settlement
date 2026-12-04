R-026 HOLD release 7 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-03: "Duyệt sửa dòng 42".

HOLD 7 was a real defect: gate 3 `npm run typecheck` exit 2, TS2352 at packages/simulation/src/world-npc.ts:42 (`session as NpcWorldSessionState` from `Record<string, unknown>`). It breaks the simulation, persistence and ui typechecks; it is the only type error. Cause: the WP's GREEN steps ran only vitest (Orchestrator gap); from now on GREEN includes typecheck.

Claude dry-ran the fix below in your worktree (then restored the file byte for byte; your worktree is clean at 84c0b73): simulation, persistence and ui `tsc --noEmit` exit 0; `npx vitest run packages/simulation` 67 files / 1,423 tests passed. Claude archived runner/HOLD.txt as runner/HOLD-gates-1.txt.

The one allowed code change, in packages/simulation/src/world-npc.ts line 42 only. Replace exactly
`applyWorldNpcCityCommand(session as NpcWorldSessionState, raw, ctx, levyPenalty, mansion, true)`
with
`applyWorldNpcCityCommand({ city: session.city, outside: session.outside as NpcWorldSessionState['outside'], npcs: session.npcs }, raw, ctx, levyPenalty, mansion, true)`
(the `isTileTrialState` and `isWorldNpcList` guards on that line already narrow `city` and `npcs`; `outside` uses the same cast the old code used). Nothing else changes in any file.

Then run exactly these commands with the shared runner (runner SHA-256 fe4bbe0336790223a06bbbfee82314e1652edc72c73d52ca08477899910139a2, self-test 11/11 including npx; check it first), in order, one at a time. Stop at the first non-zero exit and report it (HOLD; no further attempt). Let RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json`:
1. RUN run:typecheck-fix1 -- npm run typecheck
2. RUN run:sim-fix1 -- npx vitest run packages/simulation
3. RUN commit:fix1 C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/fix1-message.txt
4. RUN quiet:quiet-gates2
5. RUN gates:gates2
6. RUN quiet:quiet-smoke
7. RUN smoke
8. RUN push gates2 smoke

Step 3 commits only world-npc.ts (allowlist check included) and writes the new tested HEAD. Step 7 sets CI=1 itself (about 40 minutes). Step 8 is a regular push of the new branch (never force), checks the remote equals the tested HEAD, and refuses unless gates2 and smoke passed at that HEAD.

Do not write, copy or edit any script, runner or config. Bundle delta is Claude's. Do not open the PR. No perf measurement, profile or Windows event-log query. Record this release in delivery/README.md with the owner's words and refresh SHA256SUMS.txt.

Reply with: each command's exit code, the new HEAD and tree, the unit test total from gates2.txt (npm test), the smoke total from smoke.txt, the remote SHA and the evidence path.
