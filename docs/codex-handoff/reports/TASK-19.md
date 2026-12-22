# TASK-19 · PR #151 · Independent G4 re-review of E4b fix-1

| Review record | Value |
|---|---|
| Head | cf39bd46bfe8eb26fa11356bffcd24ade3039390 |
| Tree | 9ec781f99f85c5a2285fad27e0edabee6a35af90 |
| Parent reviewed in TASK-18 | fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee |
| Base | a098d4d962e27c52c590fdae30a208ff6441e96b |
| Mailbox head read | 438066653f987512d73243c9325cc7bb6cad5b4a |
| UTC date / model / launch | 2026-12-22 · GPT-6 Codex · T3 Claude on TUF, resumed PR #151 thread under v1.6 |

| Check | Result and evidence |
|---|---|
| Scope | GitHub head and base match. One commit, +69/−3 across NpcActionsPanel.svelte, NpcBodyHistory.svelte and npc-ntr.spec.ts only. Full PR remains 16 paths. Git diff --check exited 0. The test diff matches fix1/RED.patch after newline normalization. No weakened checks. |
| TASK-18 P2 | Closed. Replayed the extracted reactive statements with two items and a built Brothel. At the parent a revision increment retained Mouth and item 2. At head both a revision increment and an NPC change at constant revision returned Hand, item 1, Tavern and a closed form. Empty storage returned an empty ID. Unchanged inputs preserved the draft. Node assertions exited 0. |
| Visible reset coverage | npc-ntr.spec.ts:213–253 checks the same sheet through two Talk commands, verifies revisions and form closure, reopens each visible form and checks exact values before export. Decoded RED and GREEN browser attachments confirm mouth/2 → hand/1 at both widths. Both soft assertions count toward test failure. |
| TASK-18 P3 | Closed. Lines 204–210 require a visible group, three meters and each exact name. A missing meter fails cardinality or lookup. Nonzero aria-valuenow, nonfinite computed width or nonzero width fails. Text, act rows and export checks remain. |
| Orchestrator P3 | Header fixed. Lines 254–277 compare text ranges and cell widths. At 1280 and 1600, GREEN Count and Act heights match at 19 and 22 px respectively. Count scroll/client widths match at 64/64 and 73/73 px. Builder smoke rows 378–379 pass at 320/375 with the original fixture. A separate data-cell regression remains below. |
| Other TASK-18 checks | Projection purity, disclosure, Earlier, how counts, tab order, navigation, History filtering, report ordering including Una, venue guards, dispatcher and refusal handling are unchanged. The only product changes are the local reset and a CSS rule. Builder logs retain separate NPC sheet and report chunks. First download at head is 209,871 B gzip (+11 B from parent, +155 B from E4a), under 250,000 B. |
| Builder evidence | Under carry-over/p7e-e4b-local/delivery, fix1/{red,green}/browser.json shows the targeted changes. RED had four intended failures, E04 already passed. GREEN passed 142/142 browser and 56/56 focused units. The relay records 7/7 gates, 4,843 units and 608/608 smoke cases, exit 0. See runner/e4b-fix1-{gates,smoke}.txt and fix1/FIRST-DOWNLOAD-SUMMARY.json. |

## Findings

### P3 · Long counts overlap partner text

`packages/ui/src/NpcBodyHistory.svelte:97` applies `white-space: nowrap` to the numeric data cells at line 63 as well as the Count heading. In this fixed-layout table the number can now paint over the next cell. The sheet-level reflow assertions can pass because the overflow stays inside the table.

Reproduce with a Mouth record containing `acts: { earlier: { player: 1000000000 } }` and `how: { together: 1000000000, cheating: 0, shared: 0 }`. The head's extracted isNpcBody validator accepted this record. Open Mouth details and compare the Earlier count with You. In an isolated Chromium table using the component CSS, border-box sizing and bundled Pixelify Sans at 16 px, the following measurements held at 320, 375 and 1280 px. The probe exited 0.

| Revision | Count client / scroll width | Text bounds |
|---|---|---|
| fd2034bb | 48 / 48 px | Wrapped within the cell |
| cf39bd46 | 64 / 99 px | Count ended 26.625 px past the start of You |

Keep the new width and restrict nowrap to the column header. Allow numeric cells to wrap using the existing overflow-wrap rule. Add a long-count check for cell overflow or intersecting text bounds while retaining the single-line header check.

## Limits

The repository's read-only review rule and the prior automatic denial of a detached worktree kept inspection on exact fetched Git objects. The pinned checkout stayed unchanged. The reset probe used Node type stripping and a stubbed action view. The layout reproduction used an isolated table, not the complete app. Dependencies were absent. I did not rerun the Builder gates or full smoke. Publication uses GitHub's create-only operation on the mailbox branch. No merge or product edit.

VERDICT: FAIL
