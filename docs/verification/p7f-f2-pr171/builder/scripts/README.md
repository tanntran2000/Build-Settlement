# Reproduce the evidence

Fix-2 negative control: copy old-product.config.mjs to the same scratch folder and run the two view files with `npm test -- --config SCRATCH/old-product.config.mjs`. It reads the reviewed product sources from Git without changing the checkout; eight failures are expected only for this control. With the default config, both current view files pass 44/44. The supplied fixture patch and the exact-tree proof are recorded in the packet.

After the eight fresh bot shards and aggregation finish, compare the recorded results with `node SCRATCH/compare-bots.cjs BASELINE-TABLES`, where BASELINE-TABLES is the original reviewed delivery's tables folder. These reference data do not count as fresh measurements.

Preserve the delivered packet and its checksums. Copy the eight runner/harness files (`run`, `bundle`, `towns`, `trials`, `ordinary-commands`, `guard-worker`, `aggregate-guards`, `measure-stage`, all `.cjs`) to a separate scratch folder. Run them from the existing checkout at the packet's final head, with its installed dependencies. No install is needed.

1. Run `node SCRATCH/bundle.cjs base`, then `node SCRATCH/bundle.cjs`. This builds the F1 and current engines from source, including the base through Git's object database.
2. Run `node SCRATCH/ordinary-commands.cjs` and `node SCRATCH/trials.cjs same`.
3. For each shard 0–3, set `GUARD_BOT_POSTS=0` and run `node SCRATCH/guard-worker.cjs ordinary SHARD 4`; separately use `GUARD_BOT_POSTS=1` and `posts` for the four prepared shards. Each worker writes its actual progress and exit. Run `aggregate-guards.cjs` only after all eight pass.
4. Stop all other test/build/bot/browser work before `node SCRATCH/trials.cjs timing`. It compares 100 alternating pairs after warmups, with cloning excluded.
5. Use `run.cjs LOG.txt node SCRIPT ...` or `run.cjs LOG.txt npm ...` to capture an exit and identity. It uses `spawnSync` with `shell:false`, and invokes npm through Node. The packet generation/curation scripts describe this delivery's layout; they are not needed to rerun the checks.
