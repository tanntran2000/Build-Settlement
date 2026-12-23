# TASK-34 · Independent G4 review of PR #159 · P7-DESC D5

| Field | Value |
|---|---|
| Inspected detached | `bce10e6dbb77e3893feb7c399ecb62361588b2f3` |
| Tree | `4795dfc9ebfd1419c7c0d7b9863bf9f67126c92d` |
| Parent | `89fe94f86ff8a074f2e4f21164c1aca559af3141` |
| Mailbox read | `86ccdf25ec2fa2785e1a687d7a7cad3986eafbb2`, refreshed to `b9ea3b9f8f7ea429155805a58f9ad068093f9aad` with unchanged task and protocol |
| Run | 2026-12-23 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · protocol v1.6 |
| Authority | Plan and spec at `e9cb1c7c`, Corrections 2.6, 6.4 and 7, release at `410a564f` |

| Check | Independent result |
|---|---|
| 1. Scope | One commit, 33 paths, +843/−140. All 16 product paths fit D5 including the three additions. No changes to simulation rules, balance, persistence format, dependencies, CI or limits. |
| 2. Copy | Read every template and catalog substitution. English, restrained, no acts or youth language. One or two sentences plus a mark sentence. Marked skin can contradict the base description below. |
| 3. Clothing | Exercised all 32 presence masks for set/top/bottom/shoes/rags, including synthetic overlaps. Set or top plus bottom hides rags, partial pieces keep rags visible, shoes alone still count as Naked. The literal wording loses basic pieces. Player and creation paths retain their existing text. |
| 4. Figure | Bust differences 17/18/24/25 and hip differences 24/25/31/32 each yield 0/1/1/2. Both absent values default to medium. |
| 5. Map | One article, pin wins, second press clears, Enter and tap use native buttons. Escape and Back restore the current dot, including after changing parts. Care restores focus after removal. Session-derived values refresh across weeks and the character key remounts on selection. Mixed input fails below. |
| 6. Care | Preview and dispatch use the same command, revision and fields. Verified pending refusal on all five actions, split Herbs and insufficient Money. Report phase is rejected at npc-care-command.ts:31. The last item drops out on recomputation. Cost below. |
| 7. Privacy | No new secret or partner identity read. History still uses discovery-filtered laneName. Figure exposes the approved size bands only, exact undisclosed measurements remain Unknown. |
| 8. Casual | Independently decoded v14–18 and v19, exercised stored rows and legacy readers. Old versions flagged, current clear, old rows byte-identical and legacy source retained. Current legacy migration still populates the store as before. Title and in-game import share the file check. Status duplication below. |
| 9. Shop and week | Probed 24/25/49/50/74/75 → Fresh/Normal/Normal/Faded/Faded/Worn. Maximum wear and npcScent(npc, false) match Correction 7. Weekly line formats nonzero outfitWeek entries. Existing report grouping routes body rows by NPC and harassment to household. |
| 10. Step 0 | #1 tab renames match §13. #2 E4B_E01 retains all five tiers, counts, named empty images and focus checks on details. The new map cards themselves lack equivalent image assertions except Cover in D5_E03. #3 shop lines added without dropping prices. #4 rags replaces job text. #5 retains original rows and adds three with supplied Hospital selected dynamically. Core describe, items-view and v18-load additions extend existing suites without replacing assertions. |
| 11. Accessibility and download | Named buttons, expanded state, linked reasons, focus outlines and 44 px minima present. Reviewed 320 px reflow and E10 assertions. Production entry HTML/JS/CSS gzip level 9 = 401 + 214,375 + 5,843 = 220,619 B below 250,000. Description prose found only in deferred NpcSheet-CXgcCoyB.js. |

| Local evidence at the inspected head | Exit |
|---|---|
| git diff --check HEAD~ HEAD | 0 |
| npm test -- npc-descriptions npc-body-map-view v18-load acquisition-view items-view npc-care-command character-life-observation describe.test | 0 · 125/125 |
| npm test -- v14-load v16-load v17-load npc-ntr-view report-letters | 0 · 232/232 |
| npm run build | 0 · Vite large-chunk warning |
| Node 24.22.3 in-memory Vite SSR probes of fixtures, care, descriptions, shop and saves | 0 · observations below |

## Findings

### P2 · Moving the mouse erases the keyboard preview

`packages/ui/src/NpcBodyMap.svelte:12-13,24,64-65`. Tab to Mouth with the pointer away. Hover Hand, then move the pointer off the map. Focus remains on Mouth, but pointerleave writes null to the only hint and no new focus event fires. Mouth now has aria-expanded=false and no card despite continuing focus. Conversely, blur can clear a continuing hover. This violates §13. Track focus and mouse targets separately, clear only the departing source and fall back to the remaining one. Preserve explicit dismissal on Escape, Back and second press. Add a mixed-input regression checking focus, card count and expanded state.

### P2 · Profile states that remaining basic clothes are absent

`packages/core/src/character/describe.ts:56-63`, `packages/ui/src/npc-descriptions.ts:41`, `packages/ui/src/npc-descriptions.json:47`. In town(42) populated with 30 Mansion, 50 estate-2 and 20 house-5 residents, reset resident index 31 to freshCondition and dispatch SET_BASIC for rags off. Success leaves bra and panties true. The rendered text was “She wears nothing. Nothing hides her from other eyes.” The long paragraph uses the same phrase. D3 explicitly classifies this state as Naked for rules and Correction 7 badges. That classification does not remove the two pieces. Keep the badge and mechanics, describe remaining basics when exposed and reserve literal “nothing” for an empty outfit. D5_T05 currently pins “nothing” after switching off only rags. Distinguish those fixtures and obtain owner approval before changing a pinned expectation.

### P2 · A bruise can appear on explicitly evenly coloured skin

`packages/ui/src/npc-descriptions.ts:44-48`, `packages/ui/src/npc-descriptions.json:66,73,96-97`. In the same valid 100-person fixture, index 0 with freshCondition and one breast bruise through week 103 produced “Her porcelain skin is smooth and evenly coloured here. A bruise is fading here.” Live validation passed. The appended sentence cannot correct the unqualified colour claim. Use mark-compatible base variants or neutral wording when a mark exists. Exercise both variant picks with a bruise at Fresh and on mark-only regions.

### P3 · Opening another window repeats the upgrade message

`packages/ui/src/TileManagement.svelte:39,228`, `packages/ui/src/CharacterLifeShell.svelte:123,199`. Open v18 and open Information, then Population before ending the week. The same retained status is rendered in the sidebar and again inside each dialog. D5_E08 examines only the sidebar. Present the opening notice in one location per load, separate from mirrored action status, and check subsequent dialogs. A shell edit would require a scope decision.

### P3 · Pinning a populated card can delay focus

`packages/ui/src/npc-body-map-view.ts:44-56`, `packages/ui/src/NpcBodyMap.svelte:16-17,28`. Valid 100-NPC fixture above, two staffed level-1 Hospitals, ample Herbs and Money, hand wear 90, all three ointments and both perfumes. All five hand actions enabled. After three warmups, 11 synchronous calls took 153–402 ms for a five-button list (median 183 ms), and 60–109 ms for two perfumes (median 64 ms). Session JSON stayed identical. This is noticeable on the path to focus, especially after care invalidates both lists. It is a UI risk, outside the End Week budget. Profile the production interaction and consider sharing command validation across previews while preserving exact refusal parity.

## Limits

No full smoke or 500-seed guard bot per task. No independent browser run, so mixed-input and dialog findings follow from event and render paths. Touch, focus clipping and 320 px layout were reviewed statically. Timing measures Node computation only. Gzip uses local level 9 and excludes deferred assets and external fonts. No merge or CI certification.

VERDICT: FAIL
