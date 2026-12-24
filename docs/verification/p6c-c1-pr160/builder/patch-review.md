# Critical patch review

Authority: plan 7a1e25cf42f213a10a9d941887c88a49f94c5cf8 including Correction 1; original brief 5b1602c3ad61cd1860468018f331e34ee430d9de and R1 fc3e4534e4ba24f9209824497f9cc474b1909ae1.

All nonfixture lines in both patches were read. JSON fixtures were reconstructed in memory and parsed in full; Step 0 records their path differences and every changed existing line against origin/main. The graph for the retained checkout is stale or missing these paths, so patch/source reads are the evidence; no graph completeness claim is made.

- C1 catalog adds 33 definitions and opens six NPC slots. Everyday definitions and the old catalog hashes remain covered. New make-recipe rows are absent under Correction 1. Buildingless materials are excluded from current drops; intimate items are excluded from market, find and Legendary pools.
- returnItems checks total inventory and storage capacity before cloning and returning gear in ascending id order. The caller removes equipped gear only after success. Existing sale/release commands keep their refusal behavior when both destinations cannot fit the items.
- Fresh condition initializes seven fields and uses generated Lust. Condition validation requires exact nested keys and bounds. A pending condom is accepted only on Intimacy. C1 defines state but introduces no item-use commands or weekly intimate effects.
- The v19 upgrade captures plain data and clones it before changing version, shelf and condition. It refuses already-present new keys and validates the completed state. v18 freezes its previous condition shape, then chains through v19. Portable, detached-record and UI loaders use the same upgrade; v19 does not show the earlier outfit notice.
- The shelf uses a separate named random stream; End Week redraws it under Correction 1. Existing streams gain no draw. New NPC/body rules, shop, recipes and effects remain for later C2/C3/C4 tasks. This is an author inspection; independent Codex Cloud review remains G4.

The supplied branch exceeds about 1,500 changed lines excluding fixtures. The release explicitly defers the PR/split decision to the owner; no PR will be opened here.

R2 supersedes the size question above. Owner decision: “Giữ một PR C1”. Keep one C1 PR; the Builder still does not open it. R2 fix1 is reviewed in fix1-step-0.md and addresses repeated item-list validation while retaining first-bad-row errors.
