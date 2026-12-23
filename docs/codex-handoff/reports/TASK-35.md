# TASK-35 · Independent G4 re-review of PR #159 · P7-DESC D5 fix-1

| Field | Value |
|---|---|
| Inspected detached | `dc11363fbbfd994d4691e1bed2bd714276c48a5b` |
| Tree | `7e6b294bd633d5d71adf9edc7d974d0ebefd22d1` |
| Parent / base | `bce10e6dbb77e3893feb7c399ecb62361588b2f3` / `89fe94f86ff8a074f2e4f21164c1aca559af3141` |
| Mailbox read | `753eb29697635cfd3f10db5b704d71504640e2ae`, refreshed to `506b831c2cc7dd04ef0dc1db38ab191412556fd2` with task and protocol unchanged |
| Run | 2026-12-23 UTC · GPT-6 Codex Cloud · TASK-34 thread resumed by T3 Claude on TUF · protocol v1.6 |
| Basis | TASK-34 documents, reviews/TASK-34.md, Correction 8 at `c838e6736ee5d46cd1d70576ebc202c4eeb5db50`, release at `16e1560e` |

| Check | Result |
|---|---|
| Scope | Exact release tree. Fix alone changes seven expected paths, +91/−25. No gameplay, persistence, dependency, CI or threshold change. |
| 1. Preview | Original fallback repaired. Newest input wins and leaving restores the other. One article and aria-expanded share the same selection. Pin, Escape inside the map, second click and Back clear both hints. Touch uses click and the character key remounts the map. Escape outside the section still fails with a live preview. |
| 2. Clothes | All 128 masks passed independent expected-phrase, Outfit prefix and Naked checks, including synthetic slot overlaps. All 72 masks without set conflicts also passed the observation long-text check. Uncovered basics fill the corresponding gap, rags hide them, shoes remain named, and only the empty list gives “nothing”. Both partial endings read grammatically. Player path unchanged. |
| 3. Marks | 12,096 rendered checks across six builds, seven permitted regions, two mark kinds, 16 IDs and nine wear/permanence cases. No smooth, evenly coloured or unhurt skin claim. “Lost its smoothness” describes the opposite. “Even” modifies waist or legs. Wear and a temporary mark remain separate. Prior unmarked regional templates compare equal. |
| 4. Notice | v18 title import → Player, in-game file → Population, and legacy Continue → Information each showed the notice before opening and left zero copies after opening. Stored rows use the same openingNotice/upgrade paths. TileManagement.svelte:39–42,231 clears only matching text when a LifeWindow opens. Options has a separate dialog with no status mirror. Report, planning, robbery and autosave strings differ. |
| 5. Assertions | T03 adds the marked key while keeping variant counts. T05 corrects the disputed unmerged expectation under §12 and checks exposed basics. E02 now checks all eight named empty images. T12, E11 and E12 extend coverage. T07 loses specificity below. |
| 6. Care cost | Existing P3 remains nonblocking under Correction 8. TASK-34 measured 183 ms median for five buttons at 100 NPCs. No incorrect result or state mutation was found. This delay is separate from the End Week budget. Keep the planned command-side follow-up with refusal parity checks. |

| Independent checks at this head | Exit and output |
|---|---|
| git diff --check HEAD~2 HEAD | 0 |
| npm test -- npc-descriptions npc-body-map-view describe.test character-life-observation v14-load v16-load v17-load v18-load | 0 · 88/88 in eight files |
| npm run typecheck:ui | 0 · zero errors and warnings |
| Node/Vite in-memory matrix | 0 · 128 masks, 72 observations, 12,096 mark checks. Refined a substring check after it matched “lost its smoothness”. |
| Offline production build and targeted event diagnostics at 1280 px | 0 · logged the Escape mismatch twice. Second click and Back left zero expanded dots. |
| Isolated v18 notice diagnostics | 0 · all three routes cleared. Initially seeding legacy storage after migration left Continue disabled. Seeding before first launch exercised the legacy reader. |

## Findings

### P2 · Escape misses the card when focus is on the Body tab

`packages/ui/src/NpcBodyMap.svelte:35–36,60,68–70`, `packages/ui/src/NpcSheet.svelte:54–78`, `tests/e2e/npc-body.spec.ts:134–141`.

Use openBody from tests/e2e/npc-ntr.helpers.ts:164–170. It leaves focus on the Body tab. Hover Hand without clicking, leave the mouse there and press Escape. The Hand article stays visible and Hand remains expanded. A second route is to focus Mouth with no perfume buttons, hover Hand, Shift+Tab back to Body, then press Escape. The restored hover survives Escape again.

The tablist is a sibling of the panel. Its keydown cannot bubble through the map section, the sole listener for release(). E11 presses Escape while a dot has focus, where dismissal works. This leaves Correction 8.3 incomplete.

Handle Escape for a shown card at a scope that receives both routes, with guards for inactive sheets, hidden views and other dialogs. Keep one dismissal path and the existing quiet focus restoration. Extend E11 with both sequences, asserting zero articles, no expanded dot and no reopening on pointer leave.

### P3 · Marked-leg assertion accepts a different build

`packages/ui/src/__tests__/npc-descriptions.test.ts:78–82,127–138`. T07 used to require the exact selected base text plus the mark sentence. The base must now come from the marked family, but flattening all three build groups accepts any of them. For example, selecting the full-build leg variant for every marked slim NPC still satisfies this membership check and T12’s wording filter. The current renderer selects the correct group.

Derive the expected group from the fixture's build and assert the exact seeded marked variant plus each suffix. Include slim and heavy-set fixtures so substituting a different group fails.

## Limits

No full smoke or 500-seed guard bot per task. The Escape finding follows from DOM event scope and the focused-tab helper. Offline headless probes were diagnostic only, with no cloud smoke or CI certification claimed. Touch and NPC switching were traced through handlers and existing tests. Care latency was carried forward from TASK-34. No merge.

VERDICT: FAIL
