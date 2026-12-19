# Orchestrator release r2: E2b.2 RED typecheck fix (two test lines), then lint and RED

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E2b.2 Step 0". This applies on top of `e2b2-red-tuf.md` (`85e5d43b`), and every rule there still holds except where this release changes it. `R`, W and `<T3>` keep their meanings from that brief. `M` = `docs/codex-handoff/carry-over` at the commit of this file.

Owner (Tân), 2026-12-19, verbatim: "Duyệt gửi RED r2 E2b.2".

## HOLD r1 (relay `9861eb2d`)

- Baseline passed: 268 / 268 in 6 files.
- `npm run typecheck` failed with TS2345 at `npc-ntr-data.test.ts:598`. Lint and RED did not run.

Your proposed fix is correct, but it is not enough on its own. The Orchestrator applied your `RED.patch` at `000cf974` in the cloud and added `false`. Typecheck then failed a second time:

```text
packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts(325,103): error TS2345: Argument of type '{ postSkills: { 'field-1'?: undefined; } | { 'field-1': {...} }; postTraits: ...; playerSkills: core.Skills; playerTraits: string[]; playerRegen: number; }' is not assignable to parameter of type 'readonly WorldNpc[] | ItemWeekContext | undefined'.
```

Cause: in `E2B2_WORKSHOP`, the object literal `expectedContext` has a ternary between `{}` and a filled record. tsc widens `{}` to `{ 'field-1'?: undefined }`, and that type is not a `Record<string, Skills>`. Annotating the variable as `core.ItemWeekContext` fixes it. The values and the assertions do not change.

With both fixes applied in the cloud at `000cf974`:
- `npm run typecheck`: exit 0.
- `npm run lint`: exit 0.
- Focused vitest on your 7 test files: 6 files failed and 1 passed; 86 tests failed and 254 passed (340 in total). There were no `TypeError`, `is not a function` or syntax failures.

These numbers are for reference only. Your acceptance rules are still those in step 7 of the RED brief.

A test edit after RED is allowed here only because the owner approved this release.

## Steps

1. **Release.**
   - Move `<T3>/local-drafts/p7e-e2b2/delivery/runner/HOLD.txt` to `<T3>/local-drafts/p7e-e2b2/delivery/runner/released/HOLD-e2b2-red-typecheck-r1.txt`.
   - Move the r1 `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `README.md` and `SHA256SUMS.txt` from `<T3>/local-drafts/p7e-e2b2/delivery/` into `<T3>/local-drafts/p7e-e2b2/delivery/r1-hold/`.
   - Check that W is on `feat/p7e-e2b2-ntr-behaviour`, HEAD = `000cf9744f44da28df01acddae0e29151889d37e`, and that its changes are your 8 RED paths only, with nothing staged. Any mismatch is a HOLD.
2. **Edit.**
   - Copy `M/p7e-e2b2-local/redfix-r2.cjs` to `<T3>/local-drafts/p7e-e2b2/`.
   - Run `R run:e2b2-redfix-r2 -- node <T3>/local-drafts/p7e-e2b2/redfix-r2.cjs W`.
   - The script changes one line in each of two files and keeps their line endings. It checks the pre-edit and post-edit SHA-256 on the LF-normalised text:

     | File | Pre-edit SHA-256 | Post-edit SHA-256 |
     |---|---|---|
     | `npc-ntr-data.test.ts` | `b29c54e2…` | `0acc9b0f…` |
     | `npc-ntr-behaviour.test.ts` | `c889ae45…` | `204ad357…` |

   - A second run refuses, by design. Any assertion failure is a HOLD.
3. **Compile and lint**, as in RED step 6:
   - `R run:e2b2-red-typecheck-r2 -- npm run typecheck`: exit 0;
   - `R run:e2b2-red-lint-r2 -- npm run lint`: exit 0.
   - Either one non-zero is a HOLD with the output. This is the second attempt on this issue (AGENTS.md §4), so do not try a further fix.
4. **Run RED, size and HOLD**, as in RED steps 7–9. Use the label `red:e2b2-red-r2` and write new delivery files.
   - The report also states the r1 HOLD, this release and the two edited lines.
   - In the report, explain any difference from the cloud reference of 86 failed and 254 passed. This is information, not a gate.
   - T3 Claude on TUF relays `p7e-e2b2/` to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`, as before.

Do not add checks that this release does not list. No commit, no push.
