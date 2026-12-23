# Fix-1 critical patch review

Binding brief: 591fd49d72965eb179f66bbdd76fe15844a44329. Base: 05352b2b1365ad6ae1a0426a5416c96447a9879c. PR #157, TASK-29 P2 and two released P3 test changes.

| Finding | Evidence and fix scope |
|---|---|
| P2: common work set accepts secondaryStat | Two D3_I03 mutations cover new common-craft-set and old common-set-npc. Each first validates the unmodified catalog, then requires the mutated catalog to reject the item ID. Product adds one NPC-outfit/common/defined-secondaryStat refusal. Player items and other categories are untouched; casual/lewd already forbid skills. Valid shipped data has no such secondaryStat. |
| P3: historical rare pins too narrow | recipes-catalog.test.ts now strictly pins whole rare-top, rare-bottom, rare-shoes and rare-set records, including names, kinds, slots, style/group, exposure, comfort, beauty, price and applicable skill fields. No catalog record changes. |
| P3: balance cohort not a live town | One comment says the 20 separate workers share a post. Seeds, rates, default Corruption, assertions and <=5-point bound are unchanged. |
| Deferred P3: show missing-piece weekly costs | Explicitly assigned to D5 by the Orchestrator. No UI change in fix-1. |

The three test paths are exactly those released; validate.ts is on the D3 allowlist. No expected value or limit is loosened. No gameplay, save-key, ruleset, dependency or item/recipe data change. The existing full smoke (614/614), 100-NPC timing and targeted balance at the base have already completed and are carried forward as the fix brief permits. No full fix-1 smoke and no 500-seed guard run on TUF. All checksum verification for this fix uses Node through the shared runner; historical PowerShell source inside the preserved D3 packet is not executed.
