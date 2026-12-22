# P7-DESC D2b r2 / r2a — pushed

Head: 0c57d0d6a260e349d98b7c181cab8458d9656001
Tree: 25dd764686b98c92cd3a2d01c8c05d6de9868425
Base: 3e628b3e88464cf55ec9478abfb1e091379ca79b
Feature commit: c0b555a01ad77221df47ece14d504819c9c5d43a
Remote ref: refs/heads/feat/p7desc-d2b-horny-rule
Verified remote head: 0c57d0d6a260e349d98b7c181cab8458d9656001
Delivery folder: C:/Users/ADMIN/.t3/local-drafts/p7desc-d2b/delivery-r2/
Runtime: T3 Code / Codex harness; model gpt-6.1-sol; effort xhigh.

## Result

The branch is pushed without force. No PR was opened. All local requirements retained by r2a passed at this committed head. The full deep guard campaign is pending in the cloud under the Orchestrator's r2a release; no local guard PASS is claimed.

The r2 commit is a new commit above c0b555a0, not an amend. Its tree exactly matches25dd764686b98c92cd3a2d01c8c05d6de9868425. Product draft differences:none. The only change above the accepted r1 source is the approved preparation optimization in D2_Y11: validate the same two starting sessions once each.500 seeds, both grid settings, assertions and the5000ms limit are unchanged. There are17 changed source/test paths from the main base; all are allowlisted. SOURCE-CHECKS.json records current blobs, format checks and the clear source address/secret scan. No schema, data, save key, ruleset, command or screen change was made.

## Verification

| Requirement | Observed result | Evidence |
|---|---|---|
| Accepted RED at main base |27 failed /183 passed; child exit1, shared RED exit0; no r2 RED rerun required |RED-results.json, accepted-r1-red.txt, RED-AUDIT.md |
| Focused six-file GREEN |210/210, exit0; D2_Y11 483.95690000000013ms |GREEN-results.json, FOCUSED-SUMMARY.json, runner/d2b-r2-focused.txt |
| Gates1–7 at head |all7 exit0; unit5148/5148 in222 files; architecture154/154; build pass |runner/d2b-r2-gates-inner.txt |
| Full CI=1 smoke |613/613 using1 worker, exit0;29.5minutes |runner/d2b-r2-smoke-inner.txt |
| Real D2b browser case at1280px |exact stray History entry, no stray Letters row and no overflow passed |SMOKE-SUMMARY.json, screenshots/npc-ntr-silent-stray-1280.png |
| First download |215300B gzip <250000B; D2a baseline214663B, delta637B |first-download.json, r2-size.cjs |
| Wear balance, seeds0–199 ×104 weeks |10% mean1.0475 (<10);50% mean45.265 (30–55) |runner/d2b-r2-balance.txt |
| End Week,100 NPCs ordinary |median28.479550000000245ms <50;32 warmups,200 samples |end-week-timing.json |
| End Week,100 horny/neglected NPCs |median28.520700000000033ms <50;32 warmups,200 samples;68 strayed |end-week-timing.json |
| Push |normal push exit0; ls-remote equals tested head |runner/d2b-r2-push-inner.txt |

Gates, full smoke, size, local guard attempt, timing and verbose balance were run one after another. No other test or benchmark was run alongside them. Raw timing samples, cold values, p95/max, deterministic result hashes and machine data are in end-week-timing.json; the supplied esbuild timing script is unchanged and pinned in SOURCE-PINS.json. Both medians passed on the first timing run. The first-download measurement uses the same eager module/modulepreload/stylesheet inclusion and gzip defaults as the independent first-download tests that passed in full smoke.

## Guard bot moved to the cloud

Release r2a at f2f701ef94d6a411550443bce97df509e8c97b32 supersedes the local500-seed step. The local command had started seeds1000–1499,104 weeks,both normal/easy. Only its verified worker PID2672 was stopped; owning CLI6400 and shared runner6744 were identified before stopping. Local elapsed runtime was1095.12s. The expected worker-exit error gives child exit1 after the explicit stop; no P1–P6 failure or replay was observed. This is recorded as **stopped, moved to the cloud**, not PASS. guard-bot/STOPPED.json and the full raw guard log are retained. The Orchestrator runs four125-seed parts at the pushed tree. The test file's3600000ms time limit remains unchanged.

Two stop-record launcher attempts failed before touching the worker: Windows blocked the -File script under its existing execution policy; the sole -Command retry then lost quoting at the JSON newline expression. Those failed scripts were not retried again. The original requested atomic Stop-Process action was executed directly against the verified PID2672 and succeeded. Logs for both launcher errors are retained; no execution policy, product, fixture, assertion, timeout or cap changed. The runner's intentional-stop marker was archived under guard-bot/STOPPED-RUNNER-HOLD.txt in accordance with r2a so the authorized remaining steps could continue. The startup marker is also retained.

## Review and retained environments

The fresh-context read-only source review at the accepted product commit c0b555a0 reported no verified Critical/Important/Minor finding. It used exact source fallback because the available graph index was stale and belonged to another checkout. It covered Mansion exclusions, planned Encounter RNG, request ranking, four stray draws, shared Corruption, actual-attention clearing and final route cleanup. r2 changes only the explicitly reviewed/approved test preparation hunk. No new product edit was made after that review.

The reviewer declined to judge runtime gates, smoke, size, guard and timing. Executor ruling: these are mandatory evidence; this delivery supplies the passing local results above and explicitly leaves deep guard pending under r2a. The source verdict is not a claim that the cloud campaign passed. There are no deferred code findings or waived product issues.

The same p7e-e4b worktree is retained with a clean committed head for review/follow-up. All old branches and both earlier delivery folders are retained. Existing unrelated worktrees were not changed. No worktree, repository clone or dependency installation was created; no source cache or output cleanup was performed. Storage reclaimed:0B.

SHA256SUMS.txt is generated and read back with Node inside the shared runner; its verification result is recorded in runner/d2b-r2-package.txt. README.md names the manifest exclusions. No trace.zip is included, and delivery files are checked for email addresses and the5MB limit during packaging.

Next action: relay this folder and pushed head to the Orchestrator for the cloud guard campaign. No merge or PR action is authorized in this turn.
