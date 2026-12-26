# Lipstick L3 — Step 0 local trial

LOCAL TRIAL ONLY. No push or release. The Orchestrator must run all cloud browser tests and obtain the owner's combined answer before a RED/GREEN release. Existing tests are untouched.

Base: f017c90aca4c2feecb12281ba915e36e31eb9482; verified tree dcb70ba5747ff58b506ff67d57416a405cb0e496. Plan: 279473fc, owner quotes “Duyệt kế hoạch son môi” and “Duyệt file và test L2”. Plan wins over spec v0.2.

Trial head: d8b3c69a6f45897135abbc4687f96ca1342c3ebd. Trial tree: a7cf6e7a34ea0a6fe4883300b8531907f9567a80. Branch: feat/lipstick-l3. Three local commits; no publication.

## Existing tests: changes beyond a new key, count or rename

| File | Test | Old expected value | New expected value / proposal | Plan rule |
|---|---|---|---|---|
| packages/core/src/lipstick/__tests__/catalog.test.ts | L1.1 keeps all approved TRIAL numbers in data and the scene switch off | scene.enabled false | true; every other tuning value identical | Difference 8; L3.2 |
| packages/simulation/src/__tests__/lipstick-scene-block.test.ts | L2.3 shipped switch stays false and no new scene opens | Shipped flag false, no scene | Shipped flag true; keep the disabled-switch no-scene check with an explicit false mock | Difference 8; L3.2; retain disabled-path coverage |

No existing test has been edited in the trial. Both changes above still require the owner's answer.

## Existing tests: new key only

| File | Test | Old expected value | New expected value | Plan rule |
|---|---|---|---|---|
| packages/ui/src/__tests__/npc-gift-view.test.ts | C4_V10 a shop shows its goods and the Drug Store also its shelf | For a non-shop: { goods: [], shelf: null } | { goods: [], lipsticks: [], shelf: null } | Decision 1; L3.1 separate fixed lipstick list |

## Every other observed existing failure, including resolved ones

| File | Test | Old / new expected value | Observation | Disposition |
|---|---|---|---|---|
| packages/ui/src/__tests__/npc-descriptions.test.ts | D5_T09 has no graphic and no youth words | Unchanged vocabulary guard | Exact approved Door Middle copy contains the adverb “little”; adding scene prose to the body-description catalog failed this guard | Scene prose moved intact to deferred scene-text.json; original test now PASS. No vocabulary exception |
| tests/e2e/first-download.spec.ts | the game screen requests no file beyond the first download until a panel opens | Initial requests equal the HTML's JS/CSS files | Hidden Characters initially loaded LordPrints | Fixed in product by passing visible from TileManagement; unchanged final spec now PASS |
| packages/persistence/src/__tests__/upgrade-v17.test.ts | U011 round trips 100 full NPC records within the unchanged 1 MiB cap | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/persistence/src/__tests__/upgrade-v18.test.ts | D306 round trips the exact U011 100-NPC workload with maximal condition and fourteen worn pieces below 1 MiB | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/guard-bot.test.ts | guard bot fixed set seed 3 normal completes without a guard failure and reloads in Planning | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/guard-bot.test.ts | guard bot fixed set seed 3 easy completes without a guard failure and reloads in Planning | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/guard-bot.test.ts | guard bot fixed set seed 1 normal has the same commands and step hashes in a second generated run | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/lipstick-guard.test.ts | L2 decision 7: prepared-start random play accepts all three new commands under guard checks | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/npc-acquisition.test.ts | P7-B weekly acquisition round trips a 100-NPC save with 12 offers, two lots and full histories under 1 MiB | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/npc-body-balance.test.ts | 10 percent harassment wear over 200 seeds and 104 real body steps (D2_B01) | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/npc-body-balance.test.ts | 50 percent harassment wear over 200 seeds and 104 real body steps (D2_B02) | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/npc-body-balance.test.ts | 20 posted NPCs in rags are at most 5 points more often exhausted than without harassment (D3_B01) | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/simulation/src/__tests__/replay-checkpoint.test.ts | R2-3 refuses a seed-correct extra departure that implies 101 opening residents | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |
| packages/ui/src/__tests__/inspector-build.test.ts | builds production itself and excludes every inspector module and marker | Unchanged assertions and original timeout | Initial full run timed out; final complete run PASS | No expected value or timeout change |
| packages/ui/src/__tests__/npc-descriptions.test.ts | D5_T12 never calls marked skin smooth or even, at any level, for any region and build | Unchanged assertions and original timeout | Initial full run timed out; unchanged sequential rerun PASS | No expected value or timeout change |

The initial complete unit run was 6,151 PASS / 17 FAIL out of 6,168. It ran with the default worker count alongside other checks. Twelve timeout cases passed unchanged in the sequential 109-test rerun. Full final results below supersede resource-related provisional failures, without hiding them.

## Files outside the L3 allowlist

| File | Reason in this local trial | Alternative without it |
|---|---|---|
| packages/ui/src/scene-text.json | Exact scene prose and scene labels are deferred with SceneCard; keeps the existing body-description vocabulary guard intact | Put all prose in npc-descriptions.json and ask for a context-sensitive change to its existing guard; would also load unused body prose with a scene |
| packages/ui/src/__tests__/lipstick-view.test.ts | Six new focused UI projection cases | Add cases to existing unit files, increasing the existing-test change list |
| packages/ui/src/__tests__/scene-view.test.ts | Eight new scene projection/copy/availability cases | Add cases to existing unit files; no new test isolation |

No dependency, persistence schema or simulation rule was changed. The only core change is scene.enabled=true. TileManagement is explicitly allowlisted. Unused allowlisted files were left untouched where existing generic rendering already works, including Letters' body rows.

## Fixtures, goldens, screenshots and pins

Existing fixtures: none. Existing golden files: none. Existing screenshot baselines: none. Hash pins to regenerate: none. Six new panel crops, captured in game viewports 1280 × 900 and 375 × 900, are in pictures/: scene-open-1280.png, scene-answered-1280.png, lord-1280.png, gift-1280.png, shop-1280.png, scene-open-375.png. Every frame is empty; there is no figure and no borrowed art.

## Size and lazy loading

227 changed product lines + 230 changed test lines = 457 lines (added + deleted, no fixtures). No split is needed at the approximately 1,500-line threshold. See changed-lines.json and trial.patch.

First download counts gzip(index.html) plus the production JS/CSS it loads, using node:zlib's default gzip. Verified TUF base: 239,066 B (409 HTML + 232,792 JS + 5,865 CSS). Cloud reference supplied in the brief: 238,603 B; the measured TUF difference is 463 B. We retain the raw TUF baseline rather than substituting the cloud number.

Normal full-production build at the final head is 239,811 B, an increase of 745 B and 10,189 B below 250,000 B. See final-download.json, panel-size-comparison.json and final-chunks.json.

| Part | Added first download (marginal build) | Deferred network cost |
|---|---:|---:|
| Scene integration | 148 B | Scene logic plus exact text: 2526 B JS; 392 B CSS |
| Lord list integration | 83 B | 786 B JS including list text; 285 B CSS |
| Other UI integration and compression interactions | 514 B residual | Gift/shop/sheet chunks remain deferred |

New scene text and both new style files add 0 B to the first download. The two marginal builds virtually remove only a panel's integration, without editing the checkout. Gzip differences are non-additive; the residual is not a new gameplay cost.

Yes, scene opening and result texts can stay out of the first download. The four pre-existing core npc-lipstick-text.json lines stay in the initial bundle unchanged; the new scene prose lives only in the UI's deferred scene-text.json. initial-markers.json records the initial-asset check.

## Acceptance results and practical limits

Final full suite uses --maxWorkers=2, with no timeout or expected-value changes. The earlier complete --maxWorkers=1 run at e4a298b2 had exactly the same three existing failures (6,165/6,168 PASS). Its full evidence is retained in prior-e4a/. The 232-case browser sweep was a provisional built trial before the visibility/refusal fixes; the unchanged first-download spec and all 17 new cases were rerun at the final head after the normal build.


| Check | Result / evidence |
|---|---|
| Base and tree precondition | Exact match; assigned clean auxiliary worktree reused |
| L3.1 RED | 5/5 new unit cases failed; first desktop browser case failed; other width stopped by max-failures=1 |
| L3.1 GREEN | 5 unit, 2 browser cases PASS |
| L3.2 RED | 7 failed / 1 already working Letters case; first scene browser case failed; other width not run |
| New unit coverage | 14/14 new cases PASS; final complete suite 6166 PASS / 3 FAIL / 6169 total |
| New browser coverage | 17 cases (1280/375 layout and one housing-refusal case); final run 28 PASS / 0 FAIL including the unchanged first-download spec |
| Existing targeted browsers | 232 cases: 231 PASS, one initial-download failure subsequently fixed in product. Covers character navigation, household, first download, NPC actions/body/items/NTR/sheet; full cloud smoke remains mandatory |
| Gates 1–5 at final head | Diff, lint, full typecheck, architecture check PASS; architecture tests 154/154 PASS |
| Gate 6 at final head | 6166 PASS, 3 FAIL, 6169 total; original existing tests unchanged |
| Gate 7 at final head | PASS, exit 0; final-7-build.txt |
| Guard traces | Six fixed baselines, 13 recorded runs, zero property violations; every command type tried. Unchanged coverage/reload/determinism assertions PASS. Prepared game accepted Apply 12, Bath 1, Answer 1 in 8 weeks / 116 steps |
| Fixed data baselines | Shelf/market/find and old-NPC generation baselines unchanged; no fixtures or pins refreshed |
| Sameness | 40 seeds × 30 weeks, six Mansion NPCs, flag off versus on: 2,400 complete states byte-identical by digest; no route or lipstick. Measured at f513dc09; core and simulation subtree hashes are identical at the final head (sameness-engine-trees.json). Only simulation delta from base is the flag |
| Exact Text | 24/24 mood cells match the approved plan; no new roll on rendering or reload |
| Contrast | Ink/parchment 9.76:1; disabled text 5.37:1; existing focus/parchment 3.19:1. palette-contrast.json and PNGs |

Button chances come from truthPercent and answerSceneAvailability, and colour application and Bath repeat their L2 availability functions. The follow reason is written under its disabled control for both refusal-open and no-action-point states. The Lord list reads the name stored on each print, including “Mira” after departure. All six colours and every print/smear are named in words.

Live Talk, Gift, Order rest and Date focus the new heading. Answering focuses the result. Import/reload retains the stored opening and answer without taking focus. Escape does not dismiss the scene. The later live-trigger and other-page regression cases expanded the initial browser coverage; the RED logs report what was actually executed, not an invented RED count for every later assertion.

On another character's page, the scene card is absent, the roster name/post is unchanged, and End Week remains available. End Week applies the already-approved silent answer and emits the existing unanswered-scene Letters line. No extra hint was built.

Known unresolved trial behaviour: after a smeared cherry scene is answered, applying peach leaves scene.colour=cherry but the body map says “Smeared peach lipstick”. replacement-smear.json and question-repro.txt record a real command sequence. The characterisation test is not an acceptance of that rule.

## Text missing from the plan: candidate copy, not a release decision

Numbers in these templates are filled from the existing catalog/rules. Ask's numeric label is already specified by L3.2; “On you now” and “Bath (1 action point)” are also exact plan copy. All narrative Text cells remain verbatim.

| Needed label or description | One plain English proposal |
|---|---|
| Shop section | Lipsticks |
| Application button | Apply {item} |
| Current lipstick | {Colour} lipstick · {weeks} week(s) left |
| Body print | {name}'s {colour} print, through week {week} |
| Smear | Smeared {colour} lipstick |
| Lord print | {Region}: {name}'s {colour} print · Through week {week} |
| Tsundere explanation | Tsundere: another woman’s print makes her scold you; her own makes her blush. |
| Scene region accessible name | Clue scene |
| Door heading | The man at her door |
| Away heading | While you were away |
| Silent button | Say nothing: +{live} Live |
| Follow button | Follow in secret: 1 action point · {percent} % she notices |
| lychee effect line | Closeness +{closeness} a week · Planned event Live +{live}, at most once a week · {weeks} weeks |
| cherry effect line | Date consent +{dateConsent} · Harassment chance +{harassmentPercent} points · {weeks} weeks |
| strawberry effect line | Talk and Gift affection +{affection} · {weeks} weeks |
| peach effect line | Stress −{stress} a week · Prints last {printWeeks} weeks · {weeks} weeks |
| grape effect line | Lust +{lust} a week · Light NPC Stress +{lightStress} a week · {weeks} weeks |
| blackberry effect line | Obedience +{obedience} a week · Talk and Date affection −{affection}, never below 0 · {weeks} weeks |
| Gift price suffix | {price} Money |

## Four points for the Orchestrator's combined owner question

1. **Phạm vi:** Tân có duyệt ba file ngoài allowlist và ba thay đổi test hiện hữu trong các bảng trên không? Đề nghị giữ nguyên mọi assertion còn lại, fixture, pin và thời hạn.
2. **Chữ UI:** Tân có duyệt các câu đề xuất trong bảng Text không? Đề nghị dùng đúng các template đó, với số lấy từ data; giữ nguyên tiêu đề gift panel hiện có.
3. **Scene ở trang người khác:** Tân có muốn thêm nhắc ở danh sách nhân vật và nút End Week không? Đề xuất: “A scene with {name} is unanswered. End Week counts as saying nothing.” Trial chưa thêm nhắc này.
4. **Đổi son sau scene:** Vệt lem trên body map có giữ màu gốc của scene đến End Week không? Đề xuất: “Keep the original scene colour on the body-map smear until End Week.” Chỉ cần sửa UI projection và thêm test nếu được duyệt; trial chưa tự chọn cách hiển thị này.

## Evidence, corrections and retained environment

The local trial is preserved in feat/lipstick-l3 and trial.patch is git diff --binary against the verified base. No existing test was edited, no test/threshold was skipped or relaxed, no push/merge occurred. No full smoke ran on TUF, by the explicit Step 0 brief; the cloud Tester must run it before the owner is asked.

The final item/housing refusal regression was observed RED, fixed once and observed GREEN without changing L2. Corrections are recorded in progress.md: explicit save/Continue before reload; removal of a runner-only 55-second timeout; safe staging via git file lists; external Vitest directory and Vite workspace paths; a Mansion sameness starting state because neglected Hall residents can stray onto the route. These are harness/starting-state corrections, not gameplay decisions.

The assigned auxiliary worktree is retained for the unpushed trial; no worktree or clone was created. Other branches/environments were left untouched. Storage reclaimed: 0 B. All packet text is UTF-8 and scrubbed of addresses, machine paths and secrets. No individual delivery file exceeds 5 MB. SHA256SUMS.txt covers the final artifacts.

Next action: Orchestrator applies trial.patch in the cloud and runs the complete browser suite before assembling the single Vietnamese owner question.
