# E4a exact allowlist

Base f2f0227d15939bf5ff252e469b48282f17339d89. Correction 19, owner Tân: “Duyệt và dọn”. All 16 paths are a subset of the approved E4 21. Product rows are planned GREEN permissions, not RED edits.

| Exact path | Reason |
|---|---|
| packages/ui/src/npc-ntr-view.ts | Planned GREEN: NTR-only projection, optional report context and read-only control/disclosure contract. Product unchanged during RED. |
| packages/ui/src/NpcRelationshipTab.svelte | Planned GREEN: cards, choices, valid-context Peek, confrontation controls and LetGo dialog. Product unchanged during RED. |
| packages/ui/src/NpcBoundariesGrid.svelte | Planned GREEN: who-by-kind grid and unidentified a man rows. Product unchanged during RED. |
| packages/ui/src/NpcSheet.svelte | Planned GREEN: five intermediate tabs, Relationship integration; no Body history or History filtering in E4a. |
| packages/ui/src/TileManagement.svelte | Planned GREEN: forward retained read-only report context. No End Week dispatch or simulation change. |
| packages/ui/src/CharacterLifeCharacters.svelte | Planned GREEN: forward report context; reuse existing command/error callback. |
| packages/ui/src/CharacterProfile.svelte | Planned GREEN: type-only context prop to lazy sheet. |
| packages/ui/src/__tests__/npc-ntr-view.test.ts | New RED tests for the NTR contract, reasons, context, disclosure, cards/boundaries/LetGo, empty and aliased/frozen input. |
| packages/ui/src/__tests__/npc-sheet-view.test.ts | Existing baseline plus Relationship-to-existing-sheet integration control: Profile/Skills/18+/History output and historical counters remain byte-identical when the new projection reads shared NPC inputs. No E4b counter-filter assertion changes. |
| tests/e2e/npc-ntr.helpers.ts | Test-only codec-valid fixtures and shared keyboard audit/locators for the new e2e spec and existing E09; no product hook. |
| tests/e2e/npc-ntr.spec.ts | New E4a desktop keyboard/dispatch/export parity, real Peek chain, grid/dialog and two screenshots. |
| tests/e2e/npc-bonds.spec.ts | Five-tab literal and E09 Relationship/grid/dialog control visits only. Do not change report grouping or Una pin. |
| tests/e2e/npc-sheet.spec.ts | Intermediate five-tab list; hidden panels 3→4; five screenshot names; preserve all current semantics/thresholds. |
| tests/e2e/npc-actions.spec.ts | Intermediate five-tab literal only; no date selector or report expectation change. |
| tests/e2e/character-life-navigation.helpers.ts | Intermediate five-tab literal and total panels 5→6; outer character tab contracts unchanged. |
| packages/ui/src/npc-actions-view.ts | Planned GREEN: omit Date/Intimacy after the real E4a LetGo confirmation, as spec §9.3 requires. No venue-selector change; that remains E4b. No RED product edit. |

E4a tab order: Profile, Skills, 18+, Relationship, History. Existing unit baseline target: packages/ui/src/__tests__/npc-sheet-view.test.ts. The new cross-projection regression belongs to E4a and preserves every old History assertion. Body view/filtering, report NTR grouping/Una pin and date venue remain E4b.

Step 2 is CHECK-ONLY under the live relay override. No cleanup command is authorized this turn. No product edit, commit or push is authorized.