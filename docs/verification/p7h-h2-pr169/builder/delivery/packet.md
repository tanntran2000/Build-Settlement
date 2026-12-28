# P7-H H2 delivery

Pushed head: `0e803b4bf4689addf07eb7630ad0877834f38835` on `feat/wander-screens`.
Tree: `1c0a87c270b50c7fa1ba36839e99352ca4282186`. Remote branch verified equal to HEAD. Worktree clean.

Authority: Tân, 2026-12-28, verbatim: “Duyệt file và test H2”. Plan `aecce60979948a2158c1bfa7b77f8e09b88cdfa6`, clarifications 25–34. Base `c6873f5f63068acdc96d996d7b064c246614b292`; H1 PR #168 remained open with two passing checks at the final status read. No PR opened, review requested, merge or rebase performed.

## Commits

```text
5df1cf2b4cfb9d1433f5eee644656a056a4e09f7 refactor(core): check the shipped data at build
ddbe767a9d1f13836cd6ac2dd778a860d7da9175 feat(ui): go out
7dc959d7250850e407c96efac1f3170b1059cf17 feat(ui): acquaintances and the husband
9416e334d01b393f91fe3158fd679732501cb58f fix(ui): keep shared outing refusals on repeated answers
9433b0429cd9cba7080213cba26e62b14691e4d8 test(ui): exhaust the catalog action points in outing fixtures
3240b528ffbe1881c79820aa81ca2099e6ff5f84 test(ui): cover approved wandering screen corrections
0e803b4bf4689addf07eb7630ad0877834f38835 feat(ui): apply approved wandering screen corrections
```

The five inherited commits are unchanged. Trial remains at `9433b0429cd9cba7080213cba26e62b14691e4d8`; rules remains at the base. RED commit `3240b528`; GREEN commit `0e803b4b`.

## RED and GREEN

RED unit: 14 failed, 15 passed; browser: 11 failed, 1 passed. Failures were observed before product changes. The unchanged household-only reminder and different-outcome visit rows already passed and remain covered.

| Point | RED evidence | GREEN behavior / tests |
|---|---|---|
| 28 | P28 meeting looks repeated name and age | Name and age occur in heading; looks begins with trade. Core describe.ts unchanged. |
| 29 | Three P29 projection tests and two browser selectors had no selected home | Free home after full home, every home full, explicit full-home selection; reason and dispatched home match shown selection. |
| 30 | P30 answer labels lacked “falls to” | Pay and Threaten say “Suspicion falls to 50/20”. |
| 31 | Five class labels and lipstick colour failed | Approved five labels; Cherry starts with a capital. |
| 32 | Five reminder variants showed zeros and the old summary | Meeting, one husband, two husbands, two matters, all three kinds, and household alone pass. Ordered actual sentences; End Week usable. |
| 33 | Four outings and equal visits repeated separate lines; both browser report cases failed | Equal lines grouped with count; outings omit outcome; two different visit outcomes remain separate. |
| 34 | Both gift cases had no checked placeholder after consumption | Choose an item selected with one item left and none left; Gift disabled; result focused. |

Evidence: logs/red-unit.txt, red-browser.txt, final-outing.txt, gate-6.txt. Focus, save/load, stale commands, 375 px fit and shared refusal cases are retained.

## Gates and browser

| Check on pushed head | Result | Log |
|---|---|---|
| 1 Diff check | exit 0 | gate-1.txt |
| 2 Lint | exit 0 | gate-2.txt |
| 3 Typecheck | exit 0; 0 errors / 0 warnings | gate-3.txt |
| 4 Architecture policy | exit 0; no violations, cycles or errors | gate-4.txt |
| 5 Architecture tests | 154 / 154, exit 0 | gate-5.txt |
| 6 Unit | 6527 / 6527, exit 0 | gate-6.txt |
| 7 Normal build | exit 0 | gate-7.txt |
| outing.spec.ts | 25 / 25, exit 0 | final-outing.txt |
| Existing touched-screen specs | 182 / 182, exit 0 | final-browser.txt |

Required browser specs total 207 / 207. A separate capture check passed 1 / 1 to show the entire acquaintance panel at 1280×1400; it adds no repository file. Existing specs: character-life-navigation, character-life-navigation-accessibility, first-download, ledger, lipstick, society, character-life. Normal UI build preceded the final browser runs; all runs used --trace off. No full smoke was run; the cloud Tester owns it.

meetCap 900 demonstration: build exit 1 with `[check-shipped-data] npc-wander.json#meetCap: expected integer in [0, 100]`. Restored with `git restore -- packages/core/src/data/npc-wander.json`; clean worktree verified. Final normal build then passed. See invalid-build.txt and invalid-restored.txt.

## First download and size

| Stage | Gzip bytes |
|---|---:|
| After H2.0 | 234075 |
| After H2.1 | 234367 |
| End of H2.2 trial | 235216 |
| Approved H2 release | 235224 |

Release is 1149 B above H2.0; 351 B remains under the +1500 B ceiling and 14776 B under 250000 B. Same HTML eager JS/CSS gzip method as first-download.spec.ts. Cards and outing-text remain lazy. The 20 deferred narrative lines are byte-equivalent as parsed data; only approved display copy changed. H1 npc-wander-text still serves command refusals/week events/history; its UI-only City/log labels remain candidates for a separate loading change, as documented in Step 0.

The three trial-stage measurements above are preserved from the reviewed Step 0 packet at mailbox commit `3c059e32`, `carry-over/p7h-h2-local/step-0/`. The release measurement is fresh on this pushed head; per-file bytes are in logs/first-download.txt.

Changed lines are additions plus deletions, excluding JSON:

| Task | Product | Tests | Total |
|---|---:|---:|---:|
| H2.0 | 209 | 43 | 252 |
| H2.1 | 93 | 84 | 177 |
| H2.2 trial | 239 | 259 | 498 |
| Approved corrections | 45 | 199 | 244 |

No further split needed: all stages combined remain below about 1500 changed lines. The preserved commits already split build checks, outings, then acquaintance/report screens; each stage remains playable.

## Scope and corrections

Only the approved H2 file list is changed. The only test that existed on the base and changes is tests/e2e/character-life-navigation.spec.ts, “reference layout keeps navigation persistent at 1600px”: City Requirements first at y75–85 → Go out first at the same y75–85, Requirements below, approved by point 26. No test threshold, timeout, budget or historical fixture changed. All other changed test files are new H2 files. Fixtures, golden files and screenshot baselines to regenerate: none.

Corrections recorded: the new P28 test used an unsupported toStartWith matcher, corrected once to startsWith plus toBe(true) before recording the corrected RED. The new full-home browser fixture initially filled six of the Hall’s 25 beds; corrected once using homeBeds and verified recruitmentSpace.free = 0, then its two cases passed. One read-only helper path was corrected to the actual core test helper. The first GREEN build exposed Svelte’s cityLines → cityText reactive cycle; moving the asynchronous text assignment into the loader function fixed it on the first correction. See build-cycle-corrected.txt and green-browser-fixture-corrected.txt. The 1280×900 acquaintance capture was clipped by the content scroll region, so it was recaptured at 1280×1400 without changing CSS. That external capture script initially lacked ES-module context; one local type-module declaration corrected it, and the capture check passed. No two failed fixes of one case occurred. HOLD: none.

Open points and missing texts: none under points 25–34. Choices: first valid explicit home selection persists; otherwise projection picks the first free home or first home. Equal action-log text groups in first-seen order; week-event narratives remain separate once each. The household-only sentence and core description generator remain unchanged.

## Pictures

Six fresh captures from the running normal build, only game panels/text and empty frames:

| View | File |
|---|---|
| Meeting, 1280 px | pictures/01-meeting-1280.png |
| Acquaintance, 1280 px | pictures/02-acquaintance-1280.png |
| Husband, 1280 px | pictures/03-husband-1280.png |
| End Week with two matters, 1280 px | pictures/04-end-week-two-matters-1280.png |
| Counted report lines, 1280 px | pictures/05-report-counted-1280.png |
| Acquaintance, 375 px | pictures/06-acquaintance-375.png |

The existing auxiliary p6c-c1 worktree is retained on feat/wander-screens for Tester reruns; feat/wander-screens-trial and feat/wander-rules remain unchanged. Other existing worktrees were untouched. No new worktree/clone/dependency installation; storage reclaimed 0 B. No amend, reset, stash, clean, force-push or merge. Delivery files are local for relay; only feat/wander-screens was pushed.
