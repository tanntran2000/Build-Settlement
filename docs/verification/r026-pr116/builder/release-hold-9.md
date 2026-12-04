R-026 HOLD 9 release, Correction 5 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-03: "Duyệt cách A".

Astra round 1 failed bcb602c with three P1 parity breaks (T3 mcp:88a71a4f-437e-486b-b954-d4a51c21b58c). All three come from the WP design (Orchestrator error), not from your work. WP correction 5 is on docs/r026-perf at 1fcf2fdd62d901b45f63a417cc5de0d83d563325 (docs/superpowers/plans/2026-12-02-r026-end-week-perf.md, section "Correction 5"). Read it first.

Claude dry-ran the exact change in your worktree at bcb602c and restored it (worktree clean at bcb602c): the three new tests fail at bcb602c and pass on main's code; with the patch, `npm run typecheck` exit 0, `npx vitest run packages/simulation` 68 files / 1,426 tests passed, eslint exit 0. Evidence: C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c5-red/.

The one allowed change is this patch, applied as is:
C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c5-red/c5-dryrun.patch (SHA-256 b20cbd6787b681ae9139bd5bdb2a2ccd59aa58a685378b2f4733db40bf063523; 8 allowlisted files). Check its SHA-256 first. Do not edit any file by hand.

Then run exactly these commands with the shared runner (runner SHA-256 fe4bbe0336790223a06bbbfee82314e1652edc72c73d52ca08477899910139a2; check it first), in order, one at a time. Stop at the first non-zero exit and report it (HOLD; no further attempt). Let RUN = `node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/r026-run.json` and P = the patch path above:
1. RUN run:c5-check -- git apply --check P
2. RUN run:c5-apply -- git apply P
3. RUN run:c5-typecheck -- npm run typecheck
4. RUN run:c5-sim -- npx vitest run packages/simulation
5. RUN commit:c5 C:/Users/Admin/.t3/local-drafts/r026/delivery/runner/c5-message.txt
6. RUN quiet:quiet-gates3
7. RUN gates:gates3
8. RUN quiet:quiet-smoke3
9. RUN smoke:smoke3
10. RUN push:push3 gates3 smoke3

Step 4 expects 1,426 passed. Step 5 commits only the 8 patched files (allowlist check included) on top of bcb602c. Step 10 is a regular push (fast-forward, never force) and refuses unless gates3 and smoke3 passed at the new HEAD.

Do not write, copy or edit any script, runner or config. No perf measurement, profile, bundle or Windows event-log query (Claude does these). Do not open the PR. Record this release in delivery/README.md with the owner's words and refresh SHA256SUMS.txt.

Reply with: each command's exit code, the new HEAD and tree, the unit test total from gates3.txt, the smoke total from smoke3.txt, the remote SHA and the evidence path.
