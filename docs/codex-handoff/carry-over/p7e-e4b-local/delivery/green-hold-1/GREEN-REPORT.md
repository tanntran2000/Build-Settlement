# E4b GREEN — HOLD at full smoke

Release:2d2877dca1bdbe6d9c8cff19f1f15584fda76f2b. Model:gpt-6.1-sol; effort:xhigh.
Commit:842508078ba206e87de5aec9be54e92ac123bb75.
Tree:c606efe23869160dcf1daeeda490708337382f0e.
Base:a098d4d962e27c52c590fdae30a208ff6441e96b.
Branch:feat/p7e-e4b-ntr-body-history.

Status: HOLD. Full smoke exposed the missed household.spec.ts:37 History selector pin at1280/1600. The current run was stopped after observing the failures. No repair, first-download step or push. No PR opened. See HOLD.md and MISSED-PIN.md.

## Implementation and frozen RED

Seven approved product paths implement the read-only npcBodyView, data-driven Body grid/details and exact how counts, masked undiscovered partners, Earlier records, History counter filtering, NTR report grouping and Tavern/Brothel selection through the existing command callback. The final tab order is Profile, Skills,18+,Relationship,Body history,History. Body details reset when their NPC/view data changes; Back remembers the original card across Previous/Next navigation. No core, simulation, persistence, dependency or save change.

All eight accepted RED test hashes match the release. No test or assertion changed during GREEN. GREEN-PREFLIGHT.json in the parent and SIZE.json record verification; GREEN-EDIT.json preserves product EOL/BOM/hashes and the final opener refinement. One-time authors were not rerun. The accepted RED handoff remains in red-accepted/.

## Actual verification so far

| Check | Actual result | Evidence |
|---|---|---|
| Final focused typecheck | exit0;0 errors/0 warnings | runner/e4b-green-typecheck-final.txt |
| Final focused lint | exit0 | runner/e4b-green-lint-final.txt |
| Final focused unit |56/56,exit0 | runner/e4b-green-unit-final.txt;green/unit-final.json |
| Final focused browser |138/138,0 failed/skipped/flaky,exit0;5.7minutes | runner/e4b-green-e2e-final.txt;green/browser-final.json |
| Gates at committed HEAD/tree |7/7 commands exit0;full unit4843/4843 in213files;architecture154/154;clean before/after | runner/e4b-gates.txt;GATES-SUMMARY.json |
| Full smoke |STOPPED/HOLD;604registered,276completed rows:274pass/2fail;no final suite total | runner/e4b-smoke.txt;SMOKE-SUMMARY.json |
| First download |NOT RUN after HOLD | — |
| Push |NOT RUN after HOLD;remote ref not verified | — |

The initial GREEN also passed unit56/56 and browser138/138. After the small original-opener refinement, every required focused check ran again with final labels. No assertion, timeout, threshold, skip or retry change. No standalone timing run; the existing across60 case remains in npm test.

## Diff, placement and screenshots

15 files,+574/-25,599 changed lines; new NpcBodyHistory.svelte99lines. All paths are the accepted15-path subset. FINAL.patch/GREEN.patch and DIFF-STAT.txt are the exact committed diff. TESTED-HEAD.json is the runner's commit record. The new Body UI was found only in the lazy NpcSheet build chunk; report rows remain in the report projection/chunk.

Both required final1280 screenshots are preserved:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/npc-ntr-body-history-1280.png
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/npc-ntr-body-details-1280.png

Final browser artifacts are in green/final-browser-artifacts/ (61 non-trace files); initial pass artifacts are preserved separately. E09 recorded53 focus samples at each desktop width, including enabled/blocked Body/date controls; the final metrics remain in those artifacts. No passing Playwright trace.zip was copied.

## Delivery size and retained environments

The two oversized accepted-RED failure traces were preserved outside p7e-e4b, with bytes/SHA in ACCEPTED-RED.json:

- 6,257,403B: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/delivery/r1/browser-artifacts/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/trace.zip
- 6,058,520B: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/delivery/r1/browser-artifacts/npc-bonds-NPC-bonds-at-160-a165f-keyboard-contrast-at-1600px-chromium/trace.zip

Archive manifests were refreshed after relocation, with their former versions preserved as .before-green files. No repository file or trace was deleted. Bytes reclaimed:0; relocating traces is not space reclamation. E4a is retained for the separate owner cleanup decision; E4b is retained for validation and review. All final delivery files must remain below5MB.

Next action under two minutes: relay p7e-e4b/ for the owner release described in MISSED-PIN.md. No further runner command is permitted while runner/HOLD.txt remains active.

## Full-smoke HOLD details

Step0 missed tests/e2e/household.spec.ts:37:63. Its non-exact getByRole('tab',{name:'History'}) resolves to both Body history and History. Both renewal keyboard cases fail at the same strict-mode assertion. The actual History tab is selected; no product workaround or assertion change was made. The required additional test path is outside the15-path subset and21-path union, so the brief requires an owner release. A proposed exact:true selector narrowing is documented, not applied, in MISSED-PIN.md.

The smoke list recorded failures at cases180/181 and continued within the already-running batch until the failure was observed from trace artifacts. We then stopped only the owned Playwright CLI and its descendants, retaining the shared runner to record the HOLD. The final captured list contains276 completed cases (274passed,2failed), out of604 registered;328 have no completed result. There is no final full-suite summary. The stopping exit4294967295 is a cancellation result; the two real assertion failures are separately preserved verbatim in smoke-hold/EXACT-FAILURES.txt and FAILURES.json. The shared runner exit is1. UTC end2026-12-21T12:54:19.623Z.

Both failure traces are below5MB and are retained in smoke-hold/household-renewal-renders--9c848-ith-a-keyboard-path-at-1280-chromium/trace.zip (292723B) and smoke-hold/household-renewal-renders--b3e27-ith-a-keyboard-path-at-1600-chromium/trace.zip (321603B). Exact command/stdout/stderr/HOLD stack:runner/e4b-smoke.txt. Process-stop scope:SMOKE-STOP.json. Clean unchanged commit/tree:HOLD-GIT-METADATA.json. No retry, first-download run, push or additional commit followed.

Final delivery inventory: all inspected files are below5000000B; largest=4651370B. No passing GREEN traces retained. FILE-BUDGET.json records the inventory. All manifests refreshed after this HOLD packaging. Main/docs clone and the unrelated retained city-navigation environment were left alone; E4a and E4b remain for their stated owner/review reasons. No cleanup space was reclaimed.
