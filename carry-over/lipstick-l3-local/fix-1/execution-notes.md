# Execution notes

- The local docs/codex-handoff branch name was unavailable; the read was corrected once to the supplied mailbox commit af0d7678.
- An exploratory read used NpcBonds.svelte; rg located the actual NpcBondsPanel.svelte. No product change resulted.

- The new departure test initially used an incompatible Slave Market location and changed the generated source. Corrected once: use slum-1 and keep the valid generated NPC, which also checks scene-before-NOT_A_SLAVE precedence.

- Stopped the first GREEN browser diagnostic after Release export failures. The reused NTR fixture renames its generated NPC to Rhea; portable departure proof replays the original name. Corrected this new fixture once to retain its generated name and use dynamic selectors. No product rule or save validator changed.
- The same input correction sends actual keyboard/forced touch attempts to aria-disabled controls (native disabled controls remain unpressable), then asserts the save is unchanged. This verifies the no-op handler rather than skipping the attempted press.

- F02 initially expected Upgrade on a level-1 Farm; the catalog sets Farm maxLevel to 1. Corrected this new test once to assert the existing Assign workers control remains usable. Product code was unchanged.
