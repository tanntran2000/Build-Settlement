# Correction 8 — complete UI source audit

Builder: gpt-6.1-sol, xhigh. Base c0061fe; current HEAD 428159d.
Owner: "Thêm file, mang bonds theo (Recommended)".
Binding plan 46433fc, SHA-256
1ebf45afcb74bbc9ff3bd4e7d23470bee3b9779ab6d45c7e441aef24f8d190c1.
Runner config has 94 paths; SHA-256
85c5cb2a1651f35b9ac5be5c53d5e69410e3f9cd7866d75706c93315f2572525.

Scope: every tracked non-test .svelte and .ts file under packages/ui/src,
including build-env.d.ts. Inventory: runner/green-c8-ui-inventory.txt.
64 files total: 37 Svelte + 27 TypeScript. TileManagement is the approved fix;
all other 63 files were read with separate literal Get-Content calls. Every
read returned exit 0. Test directories, CSS and assets are outside this audit.
No additional source hit was found for either prohibited reconstruction:
a Character Life/NPC-world session losing bonds, or a Player losing road.
No other source file was edited.

The codebase-memory skill was consulted first. The assigned worktree has no
.codegraph directory. Its memory graph is indexed at 2026-12-08T08:43:42Z and
reports metadata_changed for TileManagement and known scope gaps; it was used
for provisional discovery only. The exhaustive conclusion above comes from
the current file inventory and direct reads, not from graph absence.

## Checked files

All names below are relative to packages/ui/src.

| Svelte source | Result |
|---|---|
| AcquisitionPanel.svelte | read; no full-session/Player reconstruction |
| CharacterCreation.svelte | read; Player created by core factory; preview is CharacterView |
| CharacterLifeApp.svelte | read; publishes complete factory/loader sessions |
| CharacterLifeCharacters.svelte | read; dispatcher receives session; onapply receives complete next |
| CharacterLifeCity.svelte | read; passes complete session to child views |
| CharacterLifeShell.svelte | read; reads complete storageSession |
| CharacterProfile.svelte | read; forwards complete session |
| CityFallen.svelte | read; no reconstruction |
| CouncilPanel.svelte | read; no reconstruction |
| CrisisCard.svelte | read; no reconstruction |
| DataInspector.svelte | read; no reconstruction |
| EquipmentView.svelte | read; dispatcher receives session; complete next passed to onapply |
| ErrorLog.svelte | read; no reconstruction |
| FurnishPanel.svelte | read; typed view arguments only |
| HomeRobberyCard.svelte | read; purse-only view arguments |
| HouseholdNotice.svelte | read; complete session forwarded to guards |
| InsideCity.svelte | read; complete session passed to children |
| ItemCard.svelte | read; no reconstruction |
| LazyPanel.svelte | read; generic prop forwarding |
| LibraryPanel.svelte | read; city-only controls |
| MansionPanel.svelte | read; complete session forwarded to projection |
| MarketPanel.svelte | read; city/purse view arguments |
| NeedsPanel.svelte | read; read-only Player/NPC view |
| NpcActionsPanel.svelte | read; complete session passed to guards/view |
| NpcSheet.svelte | read; complete session forwarded |
| OptionsDialog.svelte | read; no reconstruction |
| OutsideCity.svelte | read; city/NPC view arguments |
| PotionPanel.svelte | read; complete session forwarded |
| PursePanel.svelte | read; purse-only view arguments |
| ReportLetter.svelte | read; no reconstruction |
| RolePicker.svelte | read; city/NPC view arguments |
| SocietyPopulation.svelte | read; city-only view |
| SocietyReport.svelte | read; report-only view |
| SoloWeekReport.svelte | read; report/NPC display; no session reconstruction |
| TileManagement.svelte | approved bonds fix; exact diff in green-c8-tile-diff.txt |
| TitleScreen.svelte | read; no reconstruction |
| WorkshopPanel.svelte | read; complete session forwarded to forecast |

## TypeScript files and legitimate partial views

Read in full: acquisition-view.ts, build-env.d.ts, character-life-navigation.ts,
character-life-session.ts, clearing-workers.ts, data-inspector.ts, error-log.ts,
indexeddb-store.ts, items-view.ts, lazy-panel.ts, life-calendar.ts, main.ts,
mansion-projection.ts, mansion-view.ts, milli-format.ts, npc-actions-view.ts,
npc-request-view.ts, npc-sheet-view.ts, options.ts, platform.ts, purse-view.ts,
report-labels.ts, report-letters.ts, society-view.ts, version.ts,
world-npc-session.ts, world-session.ts.

- character-life-session.ts:51–54 carries bonds in the NPC-world projection and
  spreads the complete prepared world before cloning the complete Player.
- world-npc-session.ts:15 intentionally projects to the plain World loader;
  :18 restores cloned npcs and bonds into the complete NPC-world result.
- world-session.ts:15 returns the plain World format city/outside only, as
  approved by Correction 1 item 5. It is not an NPC-world or Character Life state.
- mansion-view.ts:102 builds only the documented city/NPC input for mansionTerms
  and mansionPlanningEffects. It is a view projection, not a full-session write.
- society-view.ts:156 destructures city/player for reads; :159 clones and passes
  the original full session to NEXT_WEEK. Wage/projection paths retain the full
  payNpcWages result. items-view and mansion-projection do the same.
- CharacterCreation's preview has character/profile/role/postBuildingName and
  satisfies the display view contract; it never substitutes for PlayerCharacter.
- Other listed files contain UI metadata, formatters, read-only views, storage
  row adapters, generic props or command fields, with no full-session/Player rebuild.

## Approved change

TileManagement declares bonds from initialLife, includes it after npcs in all
session objects, publishes it alongside npcs on loads, and receives it from
complete dispatcher/child results. No copy, layout, focus or simulation rule changed.
CR bytes 386→387 because one declaration line was added; CRLF retained; no BOM.
After SHA-256: 3dda8c7798aa74639b88764e7cb72249d859ac1b243adf2ec96cecda07cc8272.
