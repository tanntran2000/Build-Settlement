# P7-D D4 — Astra round 1 fix: HOLD at RED setup

Builder: gpt-6.1-sol, xhigh. Date: 2026-12-14.

Base of this fix: `d54da92a8365956b3d503bea112a2023dca45bef`, tree `62e9f0bf1e5bbb2257b69e176879898f64d4ab09`, branch `feat/p7d-d4-ui`.

Binding: Correction 33 in `binding-plan-4ff1996.md`, SHA-256 `ff6e6ed23c7963621ff455b9bb80231afb323c6b2de3588eef7f2d4f4c8d7fe1`. Owner: "Fix it + add 1 test, C33 (Recommended)". The Orchestrator explicitly corrected the RED mode from `run:f1-red` to `red:f1-red`.

## 1. HOLD decision

Both new E08c viewport cases failed during fixture validation, before the required departed-name heading assertion. This is a mismatch with Correction 33's required RED failure. No product fix, further test run, commit, gates, smoke or push was attempted. The E08c addition is preserved for review; no existing assertion or accepted test line was changed.

Expected first failure: the two report headings contain `Unknown NPC` instead of the departed NPC names.

Observed first failure at both 1280 and 1600 px:

```text
Error: expect(received).toBe(expected) // Object.is equality
Expected: true
Received: false
at imported (.../tests/e2e/npc-bonds.spec.ts:27:71)
at .../tests/e2e/npc-bonds.spec.ts:210:32
```

The failing expression is `expect(core.isCharacterLifeSessionState(s)).toBe(true)` inside `imported`. The fixture was built with public commands: BUILD Slave Market, BUY_NPC, Talk, RELEASE_NPC, Talk, SELL_NPC. Those commands succeeded. The subsequent attempt to validate/import the resulting Planning state failed. The precise rejected invariant has not been established by a runtime probe, and no diagnosis is asserted here.

Proposed next step for Orchestrator review: import a valid pre-departure session first, then perform the Talk and departure commands in the live UI before End Week. This is a proposal only; it has not been implemented or run. Keep the exact heading, action-order, no-closing-intent and full NEXT_WEEK assertions.

## 2. Phases

| Phase | Child exit | Runner exit | Result |
| --- | ---: | ---: | --- |
| run:f1-status0 | 0 | 0 | Clean initial worktree at d54da92 |
| run:f1-test-diff | 0 | 0 | Only one E08c block added, inside the two-width loop |
| run:f1-byte-method | 0 | 0 | Binary-safe Git blob measurement verified |
| red:f1-red | 1 | 0 | 2 failed / 0 passed; unexpected setup failure, manual HOLD |
| f1-view through push | — | — | Not run because RED did not match |

RED command: `npx playwright test tests/e2e/npc-bonds.spec.ts -g departed --reporter=list`. The selector `departed` selects the same two E08c cases as `E08c|departed`; E08c is a source comment and both test titles contain `departed`. The simpler equivalent selector avoids an unquoted pipe in the runner's Windows npm command construction.

RED UTC: `2026-12-14T14:46:00.327Z` to `2026-12-14T14:46:15.607Z`. Full output: `runner/f1-red.txt`. Runner mode correctly accepted the nonzero child exit; the manual HOLD is for the failure-reason mismatch.

## 3. Preserved artifacts and source status

- Only changed source path: `tests/e2e/npc-bonds.spec.ts`, 21 inserted lines for E08c, no deletions. Recorded diff: `runner/f1-test-diff.txt`.
- Test checkout after the addition: 32,291 bytes, 0 CR bytes, no UTF-8 BOM, one final LF, no blank line at EOF. Recorded in `runner/f1-byte-method.txt`.
- 1280 trace: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/test-results/npc-bonds-NPC-bonds-at-128-f9132--Release-and-Sell-at-1280px-chromium/trace.zip`.
- 1600 trace: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/test-results/npc-bonds-NPC-bonds-at-160-fee1a--Release-and-Sell-at-1600px-chromium/trace.zip`.
- Product code remains at d54da92. No new commit or push.

## 4. Correction 33.3 evidence status

The previous GREEN-REPORT.md byte rows were computed from the CRLF checkout and incorrectly claimed zero CR bytes for CharacterLifeCity, CharacterProfile, report-letters, SoloWeekReport and TileManagement. That report is preserved as history.

The new binary-safe method reads `git cat-file blob <commit>:<path>` through the child process's raw stdout stream and counts CR bytes with an explicit byte loop. Verification against the existing d54da92 TileManagement blob gives:

| Path | Bytes | SHA-256 | CR | BOM | Final LF |
| --- | ---: | --- | ---: | --- | --- |
| packages/ui/src/TileManagement.svelte | 24,967 | 98369c3fa45a85e1765a8b447a7d4dc8125812e2a62e86b844dd45e3984816a7 | 0 | No | Yes |

The complete 13-path table, new test SHA-256, head-size measurement and final results remain pending because no new head has been produced. Prior accepted head-size, unit, architecture and smoke results are historical, not verification of E08c: 198,711 B gzip; 4,090 unit; 154 architecture; 552 smoke. No new totals are claimed.

Runner SHA-256 rechecked: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Config SHA-256 rechecked: `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`.
