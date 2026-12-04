R-026 HOLD release 11 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-04: "Duyệt cách A".

HOLD 11 was Astra round 2 FAIL at 82baa78 (T3 mcp:69c94d5b-053d-4733-a82e-8bf3c45497cf). The round-1 findings are closed. Finding 1 is real and is fixed here: the exported executeWorldNpcCommand reads the command revision three times instead of main's two. Finding 2 is resolved by owner scope (WP Correction 6), with no code change. Binding WP: docs/superpowers/plans/2026-12-02-r026-end-week-perf.md at 4a894cbba253f53d79e0bc0dc5d677303bae76db (branch docs/r026-perf), Correction 6.

Claude dry-ran the patch below in your worktree, then restored it (clean at 82baa78; `git apply --check` passes). The new test fails at 82baa78 (STALE_COMMAND) and passes with main's handler. With the patch: typecheck exit 0, eslint on the 3 files exit 0, `npx vitest run packages/simulation` 67 files / 1,428 tests passed.

The one allowed change is the patch P = C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c6-red/c6-dryrun.patch (SHA-256 d27d43a035628895d710d18cdf8c751330f08c3e963e8ed0efdab8ea594b030e; 3 files: world-npc.ts, world-npc-apply.ts, __tests__/end-week-checks.test.ts). Check its SHA-256 first. Apply it as is: no hand edits.

Then run exactly these commands with the shared runner (runner SHA-256 fe4bbe0336790223a06bbbfee82314e1652edc72c73d52ca08477899910139a2; check it first), in order, one at a time. Stop at the first non-zero exit and report it (HOLD; no further attempt). Let RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json`:
1. RUN run:c6-check -- git apply --check P
2. RUN run:c6-apply -- git apply P
3. RUN run:c6-typecheck -- npm run typecheck
4. RUN run:c6-sim -- npx vitest run packages/simulation   (expect 1,428 passed)
5. RUN commit:c6 C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/c6-message.txt
6. RUN quiet:quiet-gates4
7. RUN gates:gates4
8. RUN quiet:quiet-smoke4
9. RUN smoke:smoke4
10. RUN push:push4 gates4 smoke4

(P = the full patch path above.) Step 5 commits only the 3 files (allowlist check included) and writes the new tested HEAD. Step 9 sets CI=1 itself (about 40 minutes). Step 10 is a regular push (never force), checks the remote equals the tested HEAD, and refuses unless gates4 and smoke4 passed at that HEAD.

Do not write, copy or edit any script, runner or config. Bundle delta and perf are Claude's. Do not open the PR. No perf measurement, profile or Windows event-log query. Record this release in delivery/README.md with the owner's words and refresh SHA256SUMS.txt.

Reply with: each command's exit code, the new HEAD and tree, the unit test total from gates4.txt (npm test), the smoke total from smoke4.txt, the remote SHA and the evidence path.
