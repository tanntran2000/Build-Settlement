# Correction 6 — independent check

| Correction 6 requirement | Evidence |
|---|---|
| Hospitals share current Herbs in town order, 1000 milli/level | D4_S08 seven hand-specified rows: 999/1000/1999/2000 at first level 1, and 2000/2999/3000 at first level 2; source greedy filter uses town order and a local remainder. |
| Unsupplied Hospital returns NO_HERBS, exact message, nothing spent | D4_B03 out of Herbs; D4_S08 failed helper checks exact message and byte-identical original session; repeated refusal after capacity fill still NO_HERBS. |
| Capacity is one patient per supplied Hospital | D4_S08 fills every supplied slot then expects HOSPITAL_FULL; updated exact message is in the reviewed product patch. |
| Week report names same unsupplied Hospitals | All seven D4_S08 rows execute real End Week and compare hospitalsIdle with literal expected allocation. D5 rendering remains outside this fix. |
| Buying unchanged; no planning reservation or Herbs debit | Existing D4_B01/B02/B03 buying tests remain green; reviewed BUY_CARE predicate remains independent; all D4_S08 rows assert unchanged Herbs and exact successful-operation Money debit. |

Critical review: openShops still applies enabled/staff/upkeep eligibility. It now exposes required Herbs without deciding supply. BUY_CARE retains its independent comparison. SURGERY filters Hospitals in state.city.tiles order with a local remainder; a request does not choose supply order, consume or reserve Herbs. An unaffordable Hospital is passed over; supplied.length bounds capacity; rejection precedes mutation of the detached next state. Existing source uses the same tile-order Hospital loop in workshop-operation.ts:110–114. Current planning stock is used; unchanged End Week Gold/tax and production projection are outside the approved Herbs-only update.

Fresh review PASS: no Critical/Important issue. One deferred minor: explicit pass-over row (first level 2, second level 1, 1000–1999 Herbs) is absent; source handles it correctly. No patch deviation or new repair.