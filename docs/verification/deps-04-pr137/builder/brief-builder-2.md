DEPS-04 Builder: your preflight HOLD is caused by an error in my brief (Claude, orchestrator), not by the advisory.

`gh api ... --jq .withdrawn_at` prints an empty line when the field is null (gh's jq writes nothing for null). The WP intent is "the advisory is not withdrawn". I checked it myself just now: `gh api advisories/GHSA-rfgr-cjwv-66j6 --jq '.withdrawn_at == null'` prints `true`.

Correction to step 1 of my brief (Claude's own brief fix, no scope change; the WP and the owner quote stay as they are):
- Release by renaming delivery/runner/HOLD.txt to delivery/runner/HOLD-1-preflight-advisory-released.txt.
- Run `run:d4-preflight-advisory-2 -- gh api advisories/GHSA-rfgr-cjwv-66j6 --jq ".withdrawn_at == null"`; it must print `true` (anything else = HOLD).
- Also confirm in a run: phase that no other smoke is active: ports 4173 and 4174 are free (the `quiet` phase checks this too). The Claude Tester run for A1 has finished.
- Then continue with brief steps 2–7 exactly as written (branch switch from 2878e4d, update, SHA/CR check, ci, audit, commit, quiet, gates, smoke, push, remote readback), new labels only, and update BUILDER-REPORT.md (new SHA-256). End your turn with HOLD and the report path. Do not open a PR.
