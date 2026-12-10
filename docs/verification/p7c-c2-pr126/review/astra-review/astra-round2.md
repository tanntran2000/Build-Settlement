VERDICT: FAIL

# Haven PR #126 · P7-C C2 · Astra independent review, round 2

Four of the five round-1 findings are fixed. One P2 remains open. Correction 8 requires the lazy-load continuation to respect a focus change on both success and failure.

Reviewed `feat/p7c-c2-consent` at `0fd54aba6f2207f05886a711e9b6ee0d8b056c22` (tree `3e519cd27cebcc2de6562502f25a1744274208be`) against `main` at `95b4a544a229e2608cf0c3ddf414f57d860bd068`. The fetched commit has the round-1 head `0db894d508b38342282880ccd1ef43f26ca2de0f` as its sole parent. A read-only PR GET confirmed the base and head. Authority is Correction 8, lines 257–265 of `docs/superpowers/plans/2026-12-07-p7c-npc-player.md` at `8421a64695c9d473b31f78e55b16a88fb7b133b8`. Owner decision (Tân, 2026-12-10): "Builder sửa cả 2 P1 + 3 P2 (Recommended)". Source locations below refer to the reviewed head.

## P1 · Both fixed

1. **Pending refusal and acquisition — fixed.** `packages/simulation/src/npc-acquisition.ts:147` rejects a matching offer before the debit, roster admission and offer change at lines 151–153. For auctions, line 116 deep-clones the session. The acquisition state at line 139 and the lot selected at line 156 both belong to that clone. The raise history, bidders still in the auction, leader and price change at lines 165–168. On a player win, the generated ID check at line 171 returns `REFUSAL_OPEN` before the debit and admission at lines 172–173. That return also precedes publication at line 180. The source lot, gold, roster, profiles and revision are untouched. A rival-led round skips the ID guard at line 169 and follows the existing success path.

   The tests import the production codec at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:3`, round-trip it at lines 47–48 and check the exact error object and unchanged serialization at line 51. The purchase case checks the missing ID, matching offer, source save text, gold, full market, roster and profiles at lines 176–184. Lines 185–186 compare an unrelated purchase to a successful control. The auction case at lines 188–204 runs at least one non-winning bid against a successful control, reimports that result, then checks a predicted player win is refused and verifies the same source-state assertions, including the whole lot.
2. **Stock-integrity byte scope — fixed.** `packages/simulation/src/__tests__/society-stock-integrity.test.ts:1` begins with U+FEFF immediately before the first import in both Git blobs (UTF-8 bytes `EF BB BF`). The zero-context diff against base has exactly one hunk, the `weeksNeglected` expectation at line 138. Numstat is `1 0`.

## P2 · One open, two fixed

1. **Focus after a slow first load — partly fixed, still open.** `packages/ui/src/CharacterLifeCity.svelte:74` captures the focused element. Moving from the Guild button to another tile button now suppresses the old request on both continuations. A move to the document body still permits it. With the Guild button focused and the chunk pending, click non-focusable page text, such as the wall summary at `packages/ui/src/InsideCity.svelte:25`, so that `document.activeElement` becomes `document.body`. The original button remains in the tile grid at line 43. On rejection, the explicit body exception at `packages/ui/src/CharacterLifeCity.svelte:77` focuses the management heading. On success the body exception at line 80 bypasses the early return and line 83 focuses a heading. The next Tab therefore starts from a position selected by the stale request. This violates Correction 8 line 264 even though the original button-to-button case is fixed. This is a static control-flow finding. Use the captured-element equality check on both paths. When the body was already focused at capture and remains focused, equality already covers it. A regression case can start with a focused tile, move focus to the body during the pending load and check the resulting focus on both resolve and reject.
2. **Orphan pending ID `player` and equipment — fixed.** The guard at `packages/simulation/src/item-command.ts:29` requires both an ID match and actual NPC roster membership before returning `REFUSAL_OPEN`. C031 at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:240`–243 exercises Player equip and unequip with a real-codec orphan and checks successful control results with the pending action preserved. C030 at line 230 retains both denials for the actual pending NPC.
3. **Step 0 assertions — fixed.** C020 at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:162`–167 covers release, both lifelong choices on the pending target, and successful renewal of the other NPC with a full expected state. C030 at lines 231–233 equips and unequips the other NPC, compares the full result after two revision increments, and checks the pending action. W015 at `packages/simulation/src/__tests__/npc-interaction-week.test.ts:81`–83 buys a recruit from a newly built Guild and verifies all interaction defaults after reimport. W019 at lines 97–100 distinguishes opening and closing comfort demand (2 and 1), checks the opening Mansion upkeep and its paid flag, and reconciles total paid household upkeep with the other homes. It also checks wages and opening gold.

## P3

No findings in the C2.6 delta.

## Scope and verification

The base-to-head name/status lists for rounds 1 and 2 are identical across all 21 paths. C2.6 changes six of those files, with 61 insertions and four deletions. The two interaction test files gain 42 and seven lines respectively, with zero deletions. The only replaced test line restores the BOM on the existing import. Inspection of the complete delta found no weakened or removed assertion and no additional defect beyond the residual focus issue. The base-to-head whitespace check exited 0.

This was a read-only source review. The supplied Builder evidence for this head reports gates 1–7 exiting 0, 3,843/3,843 unit tests across 187 files, 154/154 architecture tests, 474/474 smoke tests and a 198,166-byte gzip first download. The independent Tester's exact-head rerun was reported in progress at handoff. The Reviewer did not execute tests, builds, scripts or a browser reproduction.

## Commands run

Commands are listed in invocation order within their inspection batches. Exit 0 unless marked otherwise. The first BOM query was rejected by Git because an option appeared after the pattern. The later query with options first matched line 1 in both blobs.

```text
git fetch origin
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/astra-review/astra-round1.md'
git show --no-patch --format="%H %T %P %s" 0fd54ab 95b4a54 0db894d 8421a646
git diff --name-status 95b4a54 0fd54ab
git diff --name-status 95b4a54 0db894d
git diff --stat 0db894d 0fd54ab
git diff --numstat 95b4a54 0fd54ab -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
git grep -n -i -A 13 -B 2 'correction 8' 8421a646 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git diff 0db894d 0fd54ab
git show 0fd54ab:packages/ui/src/CharacterLifeCity.svelte
git show 0fd54ab:packages/simulation/src/npc-acquisition.ts
git show 0fd54ab:packages/simulation/src/item-command.ts
[exit 1] git grep -n -P '^\xEF\xBB\xBF' --no-textconv 0fd54ab -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
git diff --check 95b4a54 0fd54ab
git grep -n -A 25 -B 12 'export async function focusManage' 0fd54ab -- packages/ui/src/CharacterLifeCity.svelte
git grep -n -C 4 -E 'focusManage|onfocusmanage|onselect|onmanage' 0fd54ab -- packages/ui/src/InsideCity.svelte packages/ui/src/TileManagement.svelte
git grep -n --no-textconv -P '^\x{FEFF}import' 95b4a54 0fd54ab -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
git diff --unified=0 95b4a54 0fd54ab -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
git grep -n -E 'function (bytes|imported|deny)|const (bytes|imported)|encode|decode' 0fd54ab -- packages/simulation/src/__tests__/npc-interaction-consent.test.ts
git grep -n -E 'C020|C030|W019|W015' 8421a646 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
gh api --method GET repos/tanntran2000/Build-Settlement/pulls/126 --jq '[.number,.state,.head.ref,.head.sha,.base.ref,.base.sha]'
git grep -n -E 'h[1-4]|<p>|InsideCity|managementHeading' 0fd54ab -- packages/ui/src/InsideCity.svelte packages/ui/src/CharacterLifeCity.svelte
git grep -n -E 'serializeCharacterLifeSave|C020|C022|C030|C031|orphan refusal|const expected=structuredClone\(renewal\)|nonWinning|expect\(bytes\(input\)\)|deny\(p,.BID_NPC|for\(const input of \[gear,worn\]|const unequipped' 0fd54ab -- packages/simulation/src/__tests__/npc-interaction-consent.test.ts
git grep -n -E 'W015|W019|market=ok\(town|imported\(recruited\)|opening\.comfortNeed|householdUpkeep' 0fd54ab -- packages/simulation/src/__tests__/npc-interaction-week.test.ts
git grep -n -E 'structuredClone\(session\)|const source = raw|const lot:|lot\.raises|lot\.priceMilli = round|if \(round.leader|next.player.actions.pending|admit\(next|gold.gold -=|isLiveCharacterLifeSessionState\(next\)' 0fd54ab -- packages/simulation/src/npc-acquisition.ts
git diff --numstat 0db894d 0fd54ab -- ':(glob)**/*.test.ts' ':(glob)**/*.spec.ts'
```

The only output file is this requested external report. Its SHA-256 is computed over the finished file and returned separately.
