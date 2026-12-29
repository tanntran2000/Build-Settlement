# Reproduction

Use the assigned clean checkout at the pushed head in report.md, Node v24.22.1 and its existing locked dependencies. No install or additional checkout is needed. Copy the reproduction scripts to a fresh output folder: run.mjs deliberately refuses to overwrite an evidence log. Set F1_RUN_PREFIX=fix1-r2-final- for the gate and browser launchers.

1. From the repository working directory, run gates.mjs with Node. It runs the seven mandatory gates in order, stopping at the first nonzero exit. Each gate log includes HEAD, command, exit and UTC.
2. Run engine-build.mjs. It bundles main from git show at 73ec00aa and F1 from the clean current source; no branch switch or extracted checkout. Engine hashes, head and tree are in the two engine metadata files.
3. Run schema-proof.mjs, scan-diff.mjs and download.mjs. The download measurement needs the gate-7 UI build and uses the eager JS/CSS URLs in its HTML, matching first-download.spec.ts.
4. Run measure.cjs in sameness, sameness-all and balance modes. For guard mode, run eight independent processes with first/count pairs 0/63, 63/63, 126/63, 189/63, 252/62, 314/62, 376/62 and 438/62. Each shard runs both normal and easy for target 104 weeks and preserves normal terminal-fall behavior. Run browser.mjs for the full CI=1 smoke suite. Its first failure stops the run.
5. After all of those processes finish, run measure.cjs timing, alone. It takes 32 warmups per variant, 200 alone samples per variant and 200 AB/BA pairs for each town. Clone is outside the timer. Full-team main comparison keeps the same women/buildings/bonds and unposts helpers because main permits one NPC per building. The two P7-H towns preserve their prior fixture protocol; the third has 100 posted women, 250 bonds and imported labels in three Barracks. No TRIAL value is tuned.

Example invocation from the repository, replacing the script path with its location in the fresh packet folder:

```text
node run.mjs sameness-run node measure.cjs sameness
node run.mjs guard-run-0 node measure.cjs guard 0 63
node run.mjs timing-run node measure.cjs timing
```

All script-created subprocesses use spawnSync with an argument array and shell:false. Npm is run through process.execPath and npm-cli.js. Guard workers use below-normal process priority; timing retains normal priority and starts alone. finalize-fix1.mjs validates every final log/head, aggregates the guards, checks the approved five-file fix scope and emits the report and recursive SHA256SUMS. Earlier-head outputs remain under their STOPPED folder and are excluded from final counts.
