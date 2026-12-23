# Smoke history

The initial smoke had no completed result after the first machine-offline cut-off. smoke-r1 later resumed and ended 613 passed / 1 timeout at tile-local-checkpoint.spec.ts:23, plus two errors outside tests, over 2.3 hours. That offline-interrupted run is retained and is not the certified clean smoke. The Orchestrator explicitly ruled offline cut-offs are not failed attempts, consume no repair and do not cause HOLD. Fresh whole CI=1 smoke-r2 is the certified run. No test, timeout, retry, worker count or threshold changed; only its output directory changed to preserve prior artifacts.

The original test-results and complete copies at smoke-interrupted-artifacts and smoke-r1-artifacts-preserved remain outside these packets. No trace archive is copied into the delivery packets. The prepare log reports zero owned processes stopped because smoke-r1 had already ended before preparation completed.
