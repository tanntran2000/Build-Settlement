# P7-H H1 fix-3

Pushed head: `c6873f5f63068acdc96d996d7b064c246614b292`; tree: `8c122288ebebd5047184c9a02a8cf867fea599d2`; branch `feat/wander-rules`, PR #168. Normal fast-forward push, exit 0. No PR edit, review or merge.

Start `73982a60892eda286e60483e9c0fd25d1ce3b97e`; main base `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`; plan `237b6ae0b84b0225d8ed9111b44bb537a5ae331c`, point 24. Owner approval “Duyệt sửa H1 lượt 3”, relay `d198cbd6`; TASK-62 deadline finding.

## Commits and checks

- 49e16bbc41d52dc0bd3d5eb113b307d7112634a9 test: deadlines at the end of the number range (H1 fix-3)
- c6873f5f63068acdc96d996d7b064c246614b292 fix: cap wander deadlines at the last safe week

| Check | Result |
|---|---|
| RED on starting product head | 66 tests, 60 PASS, 6 expected FAIL, exit 1 |
| Focused GREEN; typecheck before GREEN commit | 66/66; typecheck exit 0, Svelte 0 errors/warnings |
| Final unit suite, no worker cap | 6493/6493, 0 failed, 0 pending, 260 files |
| Gates 1–7 in order at pushed head | exits 0, 0, 0, 0, 0, 0, 0; architecture 154/154 |
| Fuzz-4 unchanged, once as zz-high.test.ts | C_FIRST=1, C_MS=30000; 761 trials, 257 accepted saves, 11040 commands; pool 662, preparatory successful actions 762; found = {} |
| First download, production eager JS/CSS gzip | main 240114 B → fix-3 248501 B; budget 250000 B |

The probability regression retains 10000 draws per chance, 2-point tolerance and 120 s timeout; passed in 80750 ms in the uncapped suite. Gate 7 production build supplies the measured download; main was freshly built separately, then feature output restored with matching asset hashes. No bot, timing or smoke run.

## Boundary evidence

M = Number.MAX_SAFE_INTEGER = 9007199254740991; both clocks agree in every new case. Catalog durations are pinned: Back off 4, Persuade retry 2, normal lipstick 4, strawberry 2, peach print 2. Every requested capped result equals M; no expected value differs from the catalog/point 24.

The 6 RED failures were ignored cards at M−3/M−2/M−1, clicked Back off at M−1, refused Persuade and peach gift at M−1. Already GREEN: ignored card at M−4, all no-card controls, clicked Back off at M−3 and M−2, strawberry gift and peach print at M−1. All now pass, with source bytes unchanged.

End Week returns Report, so its result is checked by the live core guard. The real NEXT_WEEK produces the checkpoint checked by the complete core guard, Export and Import. Planning-only portable saves are an existing main/current rule, also noted in TASK-62; no persistence/phase behavior changed. Other command results pass complete core guard and Import directly.

## Scope and handling

Exactly five Math.min(Number.MAX_SAFE_INTEGER, original expression) wrappers: four command deadlines and one weekly deadline, +5/−5 product lines. Added 16 tests in two PR-added test files; no existing test from main changed, no assertion removed, no outside-allowlist file. Fix-3 104 changed lines; full H1 branch 2164 excluding JSON/fixtures, below 2400.

| File | Changed lines from start |
|---|---:|
| packages/simulation/src/__tests__/wander-husband.test.ts | +41/−2 |
| packages/simulation/src/__tests__/wander-visits.test.ts | +51/−0 |
| packages/simulation/src/npc-wander-command.ts | +4/−4 |
| packages/simulation/src/npc-wander-week.ts | +1/−1 |

Two operational lookup/setup corrections are recorded in ledger.md: stale read-only filenames, and a packet setup clean-state check invoked after adding the two tests. The latter was corrected once to allow only those exact self-authored test edits. No gameplay/test-fix iteration was needed and no HOLD remains.

The byte-exact fuzz copy was removed by name after its single run; input hash/protocol retained. Old packets SHA-verified unchanged. Assigned worktree retained, clean at the pushed head for Tester continuation. Removed 1920644 B of full raw test reports; no additional worktree or branch was created.
