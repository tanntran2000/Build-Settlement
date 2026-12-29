# TASK-72 · PR #171 · P7-F F2 fix-2 · Independent G4 re-review

| Field | Value |
|---|---|
| Inspected detached | 90eeca4987533ac10a1927a2631072fd5c8755bf |
| Tree | b663f270ddfc650578e0fbfafd20ab5d15965c59 |
| Base | c1b2e54464e4045b6ee85da7afe7b9322218353f |
| Mailbox read and rechecked | d5969021ef6c17d4e4e5fdf18f6670636c951417 |
| Binding design and plan | f46b6510ed9137ac42e2e645bd1f23110f2f4119 · fix-2 TUF brief |
| Run | 2026-12-29 UTC · Codex Cloud, GPT-6 · launched by T3 Claude on TUF · resumed TASK-70/71 · protocol v1.6 |

## Results

| Check | Independent result |
|---|---|
| Whole PR | 17 commits, 44 files against base. git diff --check exited 0. The feature branch head and tree matched. |
| Scope since TASK-71 | Direct parent d6562643c518f66f010cb8d40de1f963626997d0. Only packages/ui/src/__tests__/posts-view.test.ts changed. Excluding it gave an empty diff, exit 0. Stable patch ID matched brief blob 44f31bed2c1b5bc234d49311cb81a409dc202371. |
| Market fixture | Lines 90–105 set one Free resident, synchronize the cohort and assert the spec-1 upkeep refusal before the team and assignment views. Existing expectations are intact. For Negotiation 50 and 100, tax was 240 milli and both actual End Week reports recorded “spec-1: Market idle; upkeep unfunded.” Team bonuses were 0% and 10%, first offers 5000 and 4500 milli. Input JSON stayed unchanged. |
| Current view tests against 43dfb620 product files | 36 passed, exactly 8 failed. Four workshop conditions, unpaid Market, best Market, guard attendance and Barracks training failed. The unpaid Market reached the bonus assertion and returned 0 instead of 10. The staffed Smithy, fully staffed Hospital with Herbs and Drug Store passed as controls. |
| Current head | 44/44 posts and Barracks view cases and 18/18 garrison training cases passed. Both comparison and simulation probes exited 0. |
| Prior findings | All four TASK-70 product findings remain closed. The TASK-71 P2 is closed by the independently reproduced regression above. Product files are identical to the head reviewed in TASK-71, including the shared opening checked there across 32 End Week comparisons. |

## Findings

No open P1, P2 or P3 findings for PR #171 at this head. The verdict covers the whole PR, including the prior review rounds.

## Limits

Project dependencies were absent. I ran the test bodies with Node 24 TypeScript transformation, in-memory module resolution, Node assertions and a command-call counter in place of the Vitest spy. The comparison loaded prior product sources from Git and retained current tests. I did not run native Vitest, lint, typecheck, build or browser suites. TASK-70 checks still lacking independent browser execution include Escape, keyboard focus, pending-confirmation retry and dispatch count, narrow-screen layout and contrast. I did not repeat the long guard-bot and sameness runs, timing, save size or first-download measurement on this head. The fix-2 packet was pending. Earlier measurements do not certify this head. No full smoke or merge.

VERDICT: PASS
