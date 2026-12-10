P7-C C2 Builder: release of the C2.1 HOLD on C009 ("Date requires an enabled fully staffed Tavern").

Claude's finding: the first loop case `[enabled false, workers 2]` builds a city state the trial validator forbids (`packages/core/src/trial/state.ts:60`: a disabled building must have `workers === 0`), so `imported(a)` fails "Fixture exports through real codec" before the NO_TAVERN assertion. A test defect, not product.

Owner (Tân), verbatim, 2026-12-09: "Sửa ca đó thành tắt + 0 người (Recommended)". The option he chose reads: change exactly one value in the test, `[false, 2]` → `[false, 0]`; the disabled-Tavern case still checks NO_TAVERN with a state the game can produce; `[true, 1]` stays; no assertion is loosened; if `[true, 1]` also fails to import, HOLD again.

1. In packages/simulation/src/__tests__/npc-interaction-consent.test.ts, C009 only: change `[[false,2],[true,1]]` to `[[false,0],[true,1]]`. Nothing else; keep LF. Record the new file SHA-256 (replaces dcf270d3…4b72 as the accepted consent hash) and the one-line diff in GREEN-REPORT.md with this quote.
2. Continue the GREEN brief from where you stopped (C2.1 with the approved request/jealousy prerequisites, then C2.2), under new labels. Same rules: any other failure after two fix attempts, any other RED change, or any new timeout is a HOLD.
