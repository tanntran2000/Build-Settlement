# TASK-18 · Independent G4 review of PR #151 · P7-E E4b

| Review record | Value |
|---|---|
| Inspected commit | fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee |
| Tree | 715546e709b897d7c9be598cd03ceda5ccdf680b |
| Base | a098d4d962e27c52c590fdae30a208ff6441e96b |
| Mailbox head read | be68505bd315f1b325460be9642300e76d17b2e8 |
| UTC date / model / launch | 2026-12-22 · GPT-6 Codex · T3 Claude on TUF · protocol v1.6 |

| Check | Evidence and result |
|---|---|
| Scope | Compared the two commits with Corrections 4, 5, 19 and 20 at 6c8a5be5, spec v0.10 §13–13.1 and Step 0 at b792a3f1 plus the E4b re-pin. All 16 paths fit the 22 approved paths, +575/−26. The second commit adds only `exact: true` at household.spec.ts:37. No engine, persistence, data, dependency, CI, timeout or threshold edits. Git diff --check exited 0. |
| LAW-02 and Body | Node 24 in-memory probes of head source and catalog exited 0. Frozen aliased inputs yielded independent how objects, five parts, correct totals including Earlier, masked unknown regulars and ordered You/regular/Strangers labels. Missing records yield zero counts and only configured acts. Empty frames, textual tiers and three labeled counts match §13.1. |
| Transient UI | NpcSheet.svelte:29,151 keys details by NPC and displayed data. NpcBodyHistory.svelte:16–26 keeps the original opener across moves. Action reset is incomplete (P2 below). |
| History and reports | Only the three per-part key families are filtered. Outsider partners and recent events remain. report-letters.ts:313 adds emitted rows by NPC before intent. Node probes with and without NTR confirmed ordering and preservation. The Una test pins the emitted warning and its position. |
| Date | Default Tavern and the built-only Brothel guard match npc-interaction-command.ts:110–126. Missing Brothel has the exact linked reason. The existing NPC_ACTION path supplies expectedRevision at CharacterLifeCharacters.svelte:72. E07–E09 compare complete exports, including a pending Brothel refusal after import. |
| Accessibility | Six ordered tabs, clinical English labels and text tiers. E09 visits the tab, five openers, Back, both navigation buttons including blocked edges, picker and Date including blocked submission. Builder's runner/e4b-smoke-r1.txt records both desktop widths and 320/375 reflow passing. |
| Test integrity | The eight-file test diff at head excluding Household matches f2e7fcb9 delivery/RED.patch after line-ending normalization. RED recorded 14/56 unit and 40/138 browser failures, all expected. No weakened assertion found. The returned Relationship panel is visible before checking Plead absence. One new assertion can pass vacuously (P3 below). |
| Gates and size | Builder relay under carry-over/p7e-e4b-local/delivery reports focused 56/56 and 138/138, final gates 7/7, 4,843 units and 604 smoke cases, exit 0. Build log shows separate NpcSheet and SoloWeekReport chunks. FIRST-DOWNLOAD-SUMMARY.json at this head records 11/11 and 209,860 B gzip, +144 B over E4a and below 250,000 B. |

## Findings

### P2 · Action selections survive a revision change

`packages/ui/src/NpcActionsPanel.svelte:16–24`, also lines 35, 68 and 75. With multiple actions left, open Intimacy, choose Mouth, then use Talk on the same NPC without leaving the sheet. Reopen Intimacy. The previous choice is still bound. The same applies to a second gift item that remains in storage. Confirming uses that retained value. The panel key at NpcSheet.svelte:180 changes only on Let go for the same NPC.

I replayed the component's initialization and reactive reset statements in Node with two storage entries, a built Brothel and a revision increment. The result was `{mode:null, part:'mouth', itemId:'2', dateVenue:'tavern'}`. The reset closes the form but leaves both earlier choices available on reopening, contrary to TASK-18 check 4.

Reset part to Hand and itemId to the current first item or empty alongside mode and venue. Add a same-sheet regression that advances revision via Talk, verifies closure, then reopens and checks the defaults before navigating away.

### P3 · Empty-bar assertion cannot detect missing or filled segments

`tests/e2e/npc-ntr.spec.ts:204`. E04 searches all styled descendants and rejects only NaN or Infinity. With no styled descendants the joined string is empty and passes. Three widths of 100% also pass with the same zero text. E02 checks meters only on the populated fixture.

Within the visible empty details group, require exactly three meters by label, each with aria-valuenow zero and a finite computed width of zero. Keep the existing text and act assertions.

## Limits

Automatic approval review rejected a detached worktree under AGENTS.md §5. I inspected the exact fetched Git objects directly and left the pinned checkout unchanged. The isolated probes ran extracted TypeScript with Node type stripping and a stubbed action view for the reset. They do not exercise Svelte rendering. Dependencies were absent. I did not install them, run the full smoke, or independently rerun the Builder gates, browser or size measurements. Publication uses the GitHub create-only contents operation on the mailbox branch. No code changes or merge.

VERDICT: FAIL
