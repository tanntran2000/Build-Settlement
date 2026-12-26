# Execution notes

- The local docs/codex-handoff branch name was unavailable; the read was corrected once to the supplied mailbox commit af0d7678.
- An exploratory read used NpcBonds.svelte; rg located the actual NpcBondsPanel.svelte. No product change resulted.

- The new departure test initially used an incompatible Slave Market location and changed the generated source. Corrected once: use slum-1 and keep the valid generated NPC, which also checks scene-before-NOT_A_SLAVE precedence.

- Stopped the first GREEN browser diagnostic after Release export failures. The reused NTR fixture renames its generated NPC to Rhea; portable departure proof replays the original name. Corrected this new fixture once to retain its generated name and use dynamic selectors. No product rule or save validator changed.
- The same input correction sends actual keyboard/forced touch attempts to aria-disabled controls (native disabled controls remain unpressable), then asserts the save is unchanged. This verifies the no-op handler rather than skipping the attempted press.

- F02 initially expected Upgrade on a level-1 Farm; the catalog sets Farm maxLevel to 1. Corrected this new test once to assert the existing Assign workers control remains usable. Product code was unchanged.

## Resume authorized on 2026-12-26

Owner: "Ok làm đi". Only F02 was corrected: plain-1 with an enabled level-1 Food Processor, replaced by workshop after Silent. All other F02 assertions and controlFixture remain unchanged from the preserved working patch. The accepted product patch was compared against the HOLD packet before editing and hashed; all 14 product files remain unchanged. Both F02 widths passed on the first resumed run.

The browser preview tab opened for a shared check reached ERR_CONNECTION_REFUSED because the short F02 run had already shut down its preview server. The automated F02 run itself passed 2/2. The temporary tab was closed. One orchestration metadata store call rejected an undefined tab id; the tab id was read from preview_status instead. Neither issue changed source or test state.

Large JSON measurements remain compact during path redaction to preserve the 5 MB per-file limit; their data are unchanged apart from path/email redaction. No additional source edit or test rerun was required.
