# P7-H PR H1, Step 0 part 2: finish the trial

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-H H1"**.

Your packet at `e53e8320965304486a0370905363c2319118ae6e` is read. STOP-001 was right, and so were the other points. The answers are in the plan, section "Clarifications after Step 0, part 1", on `docs/p7-npc-design` at `67b3edf6ff474d51193755a9f3bce950c784efa5`.

**This is still Step 0:** a local throw-away trial. No commit, no feature branch, no PR. The owner confirms the clarifications, files and tests before product code is written.

## Do now

1. Apply your `trial.patch` on `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` and complete H1.1 to H1.4, with the bot commands and properties of H1.5, until typecheck is green and the new tests pass.
2. Adapt the existing tests in the trial, so that the list is exact. A ruleset line, an empty `wander` in a synthetic player and the catalog hashes may change. Any other changed expectation is an open point: leave that test red and list it.
3. Ten `society-v22` fixtures, as ruleset 21 did it; historical inputs stay as they are.

**Do not stop for a small gap.** Take the smallest reading that fits the plan, go on, and list it under "Choices I made" with one line each. Stop only when an approved rule or number cannot hold, or above 2,400 changed lines without fixtures and JSON.

## Deliver to `carry-over/p7h-h1-local/step-0-r2/`

- `packet.md`, short: the exact list of existing test files and fixtures that change (file, count of changed lines, kind: ruleset, synthetic player, hash, other); product files outside the allowlist; size per task; choices made; what is still red and why.
- `trial.patch` with its tree id; new tests are in the patch, no second copy.
- Unit totals, typecheck, architecture; End Week with 100 NPCs against `main`, alternating, on TUF; first download; the guard bot with 40 games of 104 weeks.
- 40 seeds × 30 weeks without an outing: the digest equals `main`, new fields removed.
- Logs and `SHA256SUMS.txt`. Leave out the raw market dumps and full JSON test reports; totals and failures are enough.

Run independent slow checks at the same time where the machine allows it, the End Week timing alone. The 500-seed run and the pace run belong to the real PR, not to this trial.
