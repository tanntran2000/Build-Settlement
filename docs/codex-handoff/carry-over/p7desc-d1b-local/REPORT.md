# P7-DESC D1b — HOLD before GREEN

Head and base: 118ab4ff6ac91b7fc6c10ddea3069debed41632e
Committed tree: 20de3b763215721c27fd126a8cc599f8f7492331
Local branch: feat/p7desc-d1b-condition-state
Requested remote ref: refs/heads/feat/p7desc-d1b-condition-state; not created (git ls-remote returned no matching ref).
Builder: gpt-6.1-sol, xhigh.
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1b/.

## Blocking pin inventory gap

The binding release d482f518066f279a0cf979f3cfee65a8a74d21de says: “a pin not in your BEFORE-AFTER.md is a HOLD”. The existing exact expected helper in packages/ui/src/__tests__/v16-load.test.ts still pins the old 13-key E1_NTR at lines10–12 and a final NPC with only ntr/body at line62. The expected v19 result must append strayed:false and a fresh condition. BEFORE-AFTER.md lines63–66 list only that file's four ruleset literals; its path inventory line275 also describes only ruleset/envelope assertions. It does not release these two shape pins. No GREEN was attempted against the incomplete expectation.

The analogous v17-load.test.ts ZERO tail and expected() additions are already present in the uncommitted draft (lines12 and34). I applied them while adapting current expected shapes; the exact inventory gap was identified during source review. Those draft changes are preserved for review, not committed or pushed. Its BEFORE-AFTER entries at67–71 likewise cover only version literals. unlisted-pins.txt records exact base source and current draft evidence.

## One release decision needed

1. Extend BEFORE-AFTER.md and release the exact final expected-shape additions in both UI tests: v16-load E1_NTR gains strayed:false and expected() appends independently allocated fresh condition after body; v17-load ZERO/expected() receives the same additions already drafted. Historical input constructors continue to strip condition, and frozen old fixture bytes remain untouched. Resume using the existing branch/worktree and immutable capture, with a new runner label/directory explicitly released for the HOLD. Do not recapture the snapshot or delete the HOLD automatically.

## Actual execution evidence

| Stage | Observed result | Evidence |
|---|---|---|
| Base generator and occupied v18 capture | exit0 at exact base/tree; 700 acquisition rows +4 sample keys; 2285088 B | runner/d1b-base-capture.txt; base-witness/ |
| Occupied base preconditions | Two adult owned NPCs, nonzero body/NTR; valid pending refusal, planned encounter and seeded raised open auction all passed base guards | capture-generator-v18.test.ts in RED.patch; immutable occupiedV18 section |
| State RED | 66/66 fail for absent exports, fields and wider looks; expected-RED runner exit0 | runner/d1b-state-red.txt |
| Upgrade/UI RED | 18/18 fail for missing upgradeV18Session/V18_RULESET; expected-RED runner exit0 | runner/d1b-upgrade-red.txt |
| Released pin RED | 45 files fail; 234 failed /885 passed of1119; expected-RED runner exit0; includes missing new v19 fixtures | runner/d1b-pins-red.txt |
| GREEN, typecheck, lint, build, gates and smoke | NOT RUN after the pin inventory gap was found | No PASS claim |
| First-download / D306 size | NOT RUN | null in RESULTS.json |
| Commit / push / PR | NOT RUN | HEAD remains the merged D1a base; new remote ref absent |

Snapshot SHA-256: 452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab. Occupied witnesses SHA-256: a990a71094486c837e05f2f75470057aae78e880f43a2cfec567184e6f65fc7a. The capture manifest was finalized with exit0 and the runner-log hash only after the capture command completed. The snapshot bytes were never modified. The occupied fixtures share the snapshot's occupiedV18 section to stay within the exact allowlist. All production files equalled the base during capture.

RED.patch preserves tests/pins/support before product edits. FINAL.patch preserves the current incomplete, untested working delta including three untracked product files; it is not a final implementation or ready to merge. RESULTS.json records all 77 paths and file hashes, formats and byte sizes. The current non-fixture change count is 1131 lines (added+removed, excluding fixture JSON/text). New condition/rules/invariants, wider appearance data, strict v18 upgrade, frozen v17 bridge and load routes have been drafted. The missing v16 expected pins are unchanged. society-v19 generation, the golden refresh/path-diff script/report and final validation remain undone. No claim that the draft compiles or passes is made.

No install, new worktree, cleanup, test timeout or cap change. Old branches and all retained environments remain for recovery; reclaimed0 B. No passing trace.zip was copied. Each delivery file is below5000000 B and SHA256SUMS.txt covers the packet. The HOLD is stored in runner/HOLD.txt and at the delivery root; no further runner attempt is authorized until release.