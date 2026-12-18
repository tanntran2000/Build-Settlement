# Orchestrator release — C14 targeted GREEN 212/213 (fixture-only)

Released: Recommendation A. In npc-ntr-week.test.ts add 'skip' to the existing mock helper's key type and prefix array (lines 49 and 51 only), keeping the [0.999999] fallback. No assertion, product, timeout or other test change. This is a test-double gap caused by the new C14 draw that C14 itself required; the C14 tests already cover the skip thresholds.

Then continue: targeted suite once (must be 213/213, oracle SHA unchanged), timing under 50 ms, commit(s), quiet, gates 1-7, full CI=1 smoke, size (cap 250,000 B), push to origin feat/p7e-e2a-ntr-week (no force), confirm the remote ref, update GREEN-REPORT.md. Standing tooling rule from release-c14-green.md still applies. Any other test/gate failure: HOLD with the exact output.
