# Mansion R4 R3-1 — HOLD at first GREEN check under correction 34

## 1. Owner decision required

**Recommendation: A.** Approve only the exact one-line test-message substitution in R3-1-atomic-message-proposal.json:

```diff
-message:'The action failed validation or safe arithmetic; the original state was preserved.'
+message:'The action failed validation; the original session was preserved.'
```

Keep the full toStrictEqual structure, EXECUTION_ERROR code, fixture, renderer, all capacity/reason/order/button assertions and original-state comparison. Authorize one rerun, then, if successful, continue the already approved mutation, full unit, commit, quiet gates/full smoke, bundle, LF manifests and regular push. No product error message or simulation changes, no perf rerun.

**B.** Keep HOLD and have the Orchestrator/Reviewer reassess the expected command result.

Proposal is **not applied**. Correction 34 item 3 says: **“if the corrected test still fails for a setup reason, or any product, gate or smoke check fails, HOLD with the output; no further attempt.”** Builder stopped after the first GREEN check. A queued message never releases HOLD.

## Identity and authorization

Owner (Tân), verbatim: **“Sửa thêm 1 vòng”**, **“Duyệt sửa test”**. Binding plan SHA-256 3843b316f119cc98cbe9f7dbe5f0ca1df1dc8713653598187fdb6680ed2c089c; original setup proposal SHA-256 2e6b3930ce6c333c7652e576f207d0854be093b784a254543e5ed9575f8032e3, verified before editing.

HEAD 39539437c15fece178b8a20032e6c0cb56d0df97; tree f82129b478cffad56f2657a56937f4ca8ce68f07; branch feat/mansion-furniture. Exactly the three approved replacements were applied to the new test; every other test byte stays unchanged. No existing tracked test changed. The atomic assertion remains as approved.

## Qualified RED and stopped GREEN

red-c34.txt exits 1: **2 controls pass / 1 product row fails**. Row 2 throws exactly “Trial arithmetic exceeds safe nonnegative integer bounds.” from payNpcWages → workshopForecast → actual WorkshopPanel render. Both controls pass exact capacity/reason, full order/button and original-input assertions. Fresh models are in red-c34-controls/.

The UI candidate guards workshopForecast and returns undefined on projection failure. WorkshopPanel renders the unavailable text separately from a zero count and retains its recipe/order content. The numeric convenience wrapper propagates undefined. Only items-view.ts and WorkshopPanel.svelte changed; no core/simulation change. Candidate snapshots are in wip-c34/; c34-product.patch preserves the product diff.

green.txt exits 1: **2 controls pass / 1 row fails**. Row 2 now passes exact capacity and empty-reason assertions:
```text
Capacity unavailable this week. · 1 / 6 orders queued
```

Its recorded model has Silver in the queue and enabled Available recipes, Place Silver and Cancel order 1 buttons. However, the earlier atomic-error assertion fails, so row 2's later order/button and original-state assertions are **not reached**. No full GREEN or atomic preservation result is claimed.

The returned command result has success:false and error.code:EXECUTION_ERROR. Its sole mismatch with the exact expected value is:
```text
Expected: The action failed validation or safe arithmetic; the original state was preserved.
Received: The action failed validation; the original session was preserved.
```

Source inspection confirms the received message is shipped in packages/simulation/src/character-life-command.ts:156. Payroll fails in that outer Character Life catch. The expected message belongs to the inner city executor at packages/simulation/src/tile-trial.ts:193. The new test incorrectly copied the latter message. Initial RED rendering failed before this assertion could execute. This is a Builder test-expectation error; neither product message is changed.

## Stopped work and preserved evidence

No second GREEN attempt, mutation, full unit, gates, smoke, fresh bundle, perf run, commit or push. Worktree contains only two modified R3-1 UI files and the new untracked UI test. All 27 frozen pins remain byte-identical.

HOLD-before-c34.md, README-before-c34.md, status-before-c34.json, SHA256SUMS-before-c34.txt and the initial RED/control models preserve the released setup HOLD. The current result is this HOLD, README.md, status.json, red-c34.txt, green.txt, fresh model folders and unapplied one-line proposal. Corrected-red-test.ts.txt equals the current test bytes. Root and nested SHA256SUMS.txt use LF and include nested manifests; the historical archived manifest retains original bytes.

Assigned worktree retained. No new environment, install, server or cleanup; zero bytes reclaimed.
