# E2b.2 RED handback — HOLD
**Read RED-REPORT.md first.** Builder **gpt-6.1-sol / xhigh**.

Baseline:268/268 tests passed,6 files, exit0. RED preparation changed8 test/support paths and no product file.

Typecheck stopped at `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:598`: row596 lacks its fifth remove=false element. Command exit2, runner exit1. The brief requires HOLD immediately. No fix, lint, focused RED, timing, build, commit, push or PR followed.

| Artifact | Contents |
|---|---|
| RED-REPORT.md | Cause/proposed fix, actual gates, planned case inventory, static C16 fixture interaction, status and size |
| RED-RESULTS.json | Machine-readable results and each planned case's exact parameter/assertion source; all RED actuals are NOT_RUN |
| RED.patch | All8 test/support paths, including the new378-line behaviour test |
| runner/ | Install,268-case baseline, write provenance, failed typecheck and HOLD.txt |
| prepare-red.cjs / SHA256SUMS.txt | Exact editor source and checksums; editor was run only through the shared runner |

Base/HEAD `000cf9744f44da28df01acddae0e29151889d37e`, tree `3874891e8cffe9586fbbb1c42a69490280edc64f`, branch `feat/p7e-e2b2-ntr-behaviour`. Worktree `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` is retained with uncommitted edits and installed dependencies. Original checkout remains clean.

Actual RED range:555 changed lines including new file; estimated product305; indicative combined860. No split. The frozen oracle's blob/hash are unchanged.

Authority: RED brief85e5d43b, owner **"Duyệt gửi RED"**; C17 timing approval **"A đi"**. Timing base000cf974 is settled. T3 Claude on TUF relays the full p7e-e2b2 folder to docs/codex-handoff/carry-over/p7e-e2b2-local/. No evidence branch is required.

Next action (under two minutes): read RED-REPORT.md's proposed row596 fix and release a follow-up brief; do not remove runner/HOLD.txt without release.
