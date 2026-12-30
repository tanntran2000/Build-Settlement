# Measurement helper source

These are the measurement helpers used for the final-head bot matrix, including the single Windows checkpoint correction. They call the repository's `runGuard` and command dispatcher unchanged.

They require the generated `trial-engine.cjs` and `camp-engine.cjs` beside them, built with the Step 0 bundler at the named head. Run from the repository root. They are review source, not an additional repository entry point; do not rerun the existing recovery directory.

The original stopped run and the resumed run remain separate. The final collector verifies one complete row for every seed/difficulty pair, all shard exits and source footers. See `../helper-recovery.txt` for the interruption and `../bots/method.txt` for counting rules.
