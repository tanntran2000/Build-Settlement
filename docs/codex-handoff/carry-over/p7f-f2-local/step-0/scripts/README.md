Run from the project root after applying trial.patch to the documented F1 base. Existing dependencies only.

1. node <packet>/scripts/bundle.cjs base; node <packet>/scripts/bundle.cjs
2. node <packet>/scripts/trials.cjs same (or random, security, timing); timing must run alone.
3. For balance set FREE=1500, MK=1000, FOOD=5000000, SEEDS=1,2,3,4,5, then run balance-f1.cjs / balance-fed-town.cjs.
4. node <packet>/scripts/bundle.cjs focused; set DIFFICULTIES=normal and BOT_TAG=delivery-focused, then run bot-trial.cjs focused. This is the separate proposal, never tracked bot changes.
5. The original logs were preserved privately; execution-inventory.csv gives their hashes. Shared logs are redacted excerpts with their exits and identities.

The compiled engines are reproducible outputs and are omitted. Scripts write outputs beside themselves. Browser audit expects the production preview at localhost:4173. No trace archive or full JSON test report is shipped.
