# Fresh-context review of D4 fix-1

Reviewer: gpt-6.1-sol, xhigh, fresh native agent fix1_review. Read-only review of base 1178bfef180ea08cff769d62b10ebd4f2aca35d5 to candidate tree 9b4c46b38304236a1f3019ef24b2f31ea28650c5. This review covers the complete two-file fix-1 change; original D4 already has TASK-32 PASS.

Verdict: PASS. No Critical or Important findings. Deterministic town-order allocation, atomic NO_HERBS refusal, unchanged planning Herbs stock, supplied-Hospital capacity and unchanged buying checks match Correction 6. Sale/release capacity continues to count only NPCs still present. No tests were rerun by the reviewer; parent executed RED 6/32 and GREEN 38/38.

Minor, deferred: npc-care-command.test.ts:216 does not explicitly exercise 1000–1999 milli Herbs with the first Hospital level 2 and second level 1. The source correctly passes over the first. Keep the owner-pinned tests/tree; risk is missing that particular future regression.

Declined to judge: unchanged weekly Gold/tax and Herb Garden projection; D5 rendering; unrelated original D4 behavior. Parent rulings: current-stock Herbs allocation is the fix-1 rule, End Week remains unchanged per the release; D5 owns rendering per Correction 6.4; established Cloud review remains the whole-PR gate. Costs of these scope choices are recorded in progress.md and REPORT.md.
