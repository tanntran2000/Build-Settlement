# P7-C C3.3 Astra fix 1 — HOLD 1: regression test outside allowlist

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. PR: #127. Assigned branch: feat/p7c-c3-ui. Reviewed and assigned HEAD: 749ee1b2bc3a0b96199dd9fefc755bdc30234462; tree 1b40c12c54f461b688e6eb6b60b809ceddb79020. The brief reports the worktree clean at that head; no git status phase was run in this turn. The Builder made no source or test edit, no commit and no push.

## 0. Scope decision required by brief step 1

The brief explicitly says that the P1 regression must go in an existing simulation test file and: “already in the allowlist? if not, HOLD and name the file”. The verified 19-path config has no packages/simulation/src/__tests__/ entry. Its simulation entries are only the two product files npc-interaction-command.ts and household-week.ts.

Recommended minimal addition: packages/simulation/src/__tests__/npc-interaction-consent.test.ts. It is an existing interaction test file and already covers the public action/refusal/notice command boundary. One regression block there can exercise the changing-target command cases for NPC_ACTION and ANSWER_NOTICE, keeping the regression in the simulation package. It is not in the current allowlist.

packages/simulation/src/__tests__/household-week.test.ts also exists but is outside the allowlist; moving the notice regression there does not resolve the scope blocker. The UI view-unit file is allowlisted, but moving simulation dispatcher regression coverage into it would not follow the brief's package requirement.

The Builder recommends adding the consent test path only, for a 20-path allowlist, and then releasing this HOLD. No scope change, test write, regression implementation or product fix has been made. This is not a budget HOLD; no build or size measurement was run.

## Binding inputs checked

Owner Tân, verbatim, 2026-12-11: “Builder sửa P1 + 4 P2 (Recommended)”. Budget rule, verbatim: “nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt”. The Builder has not changed the budget or inferred permission to exceed it.

The full Astra review was read before the config inspection. Review SHA-256 matched 13cd1dc4534b5c92947c64a0a5401273ab0114d539186da1e7eb5530bfbb3e49. Runner SHA-256 matched e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. Config SHA-256 matched 1e4def52eb0a7b7fa72b9e5aa1137f55037bb44387aea11187542812ff6bb101, with 19 allowlisted paths. No runner/config/script was edited, and no phase label was used.

## Findings and execution state

| Finding | Required change | State at HOLD |
|---|---|---|
| P1 | Capture npcId/itemId and notice choice/part once; preserve error precedence; apply only to checked values; one simulation regression | Not started; required regression file is outside allowlist |
| P2a | Enabled Date shows Tavern without changing opener name; strengthen E04 | Not started |
| P2b | Blocked request Part remains keyboard-focusable with exact accessible reason and no blocked dispatch; strengthen E08 | Not started |
| P2c | E07 pins mounted notice counts 2/2/3 and retains uniqueness/full-state assertions | Not started |
| P2d | E12 audits each focused inline picker control at the existing widths and thresholds | Not started |
| P3 | Review notes only | Not implemented, as instructed |

| Phase | Child exit | Runner exit | Result |
|---|---|---|---|
| Review / runner / config file reads and hashes | Not a runner phase | Not a runner phase | Verified; full review read |
| RED regression and strengthened browser tests | — | — | NOT RUN; no test edits |
| Product fixes | — | — | NOT STARTED |
| Build and first-download measurement | — | — | NOT RUN |
| Targeted suites, typecheck, full unit | — | — | NOT RUN |
| Commit and tested-head update | — | — | NOT RUN |
| Quiet, gates 1–7, full smoke | — | — | NOT RUN |
| Push | — | — | NOT RUN |

There is no observed RED failure, new diff or test total for C3.3. The review's P1 is source-inspection evidence; this packet does not present it as an executed regression. No test was weakened, skipped or re-run. No new timeout, threshold, script or configuration was written.

## Size and prior accepted-head evidence

Last recorded C3 first download: 199993 B gzip, 7 B below 200000 B. It was the earlier style-fix measurement; the accepted-head full smoke at 749ee1b passed the budget but did not print a fresh exact annotation. There is no C3.3 size or overage measurement, and no budget exception has been requested or assumed.

Prior Builder evidence at 749ee1b: 3875 unit tests in 188 files, 154 architecture tests and 499 smoke tests passed. These are prior-run totals, not new C3.3 results. Astra's independent review at that head is FAIL with P1 plus four P2 fixes, and Claude's later Tester smoke was stopped as stated in the brief. This report makes no Tester completion claim.

No new commit or push exists in this turn. Last Builder-pushed remote head remains 749ee1b2bc3a0b96199dd9fefc755bdc30234462 from the prior push; no new remote verification was run here. The existing GREEN-REPORT.md remains unchanged. No active runner phase was started and no runner-generated HOLD was created: this is the explicit scope HOLD required by step 1.

The assigned checkout is retained for the released repair after the allowlist is resolved. No worktree, branch, dependency, build artifact or server was created in this turn. There were no tool errors or retries. No storage cleanup occurred.
