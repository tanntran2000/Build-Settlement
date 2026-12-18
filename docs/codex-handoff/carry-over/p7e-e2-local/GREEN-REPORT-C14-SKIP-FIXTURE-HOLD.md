# P7-E E2a Correction 14 — HOLD: existing kind test leaves the skip stream live

## 1. Decision: isolate the newly implemented skip stream in the old fixture

**A — Recommended:** release exactly two fixture-helper edits in `packages/simulation/src/__tests__/npc-ntr-week.test.ts`, lines **49** and **51**: add `'skip'` to the allowed stream-key type and the recognized prefix array. Keep the existing non-extra fallback `[0.999999]`, all five plan draws, and every exact assertion unchanged. This makes the old kind-edge test explicitly non-skipping. The separate 27-case C14 file already pins skip=true/false boundaries, plan mirroring and event-free skip independently.

**B:** retain HOLD without changing the fixture. The original kind-edge test will continue consuming the real seeded skip and expecting `absent: false`; that conflicts with the now-required Corrupted skip for this fixed seed.

The path is already inside the **18 approved paths**; no scope addition, expectation relaxation, timeout, fixture/golden regeneration or product change is proposed. The standing release explicitly states **"any test, gate, scope or assertion failure, is still a HOLD"**, so the proposal has **not** been applied and no test was rerun. Owner Tân's C14 approval remains **"Sửa cả 5, Astra lần 2 (Recommended)"**. Earlier shell/tooling releases do not authorize this assertion failure retry.

```ts
// line 49 before
function rolls(values: Partial<Record<'plan' | 'regular' | 'extra', number[]>>) {
// after
function rolls(values: Partial<Record<'plan' | 'regular' | 'extra' | 'skip', number[]>>) {
// line 51 before
const key = (['plan', 'regular', 'extra'] as const).find(prefix => salt.startsWith('ntr-' + prefix + ':'));
// after
const key = (['plan', 'regular', 'extra', 'skip'] as const).find(prefix => salt.startsWith('ntr-' + prefix + ':'));
```

## Current result: 212 pass /1 fail, all 27 new C14 cases pass

At head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, on **feat/p7e-e2a-ntr-week**, the uncommitted five-product-file candidate and new C14 test ran through the shared runner. `run:e2a-c14-green-r1` executed the six E2a files UTC **2026-12-18T07:22:05.184Z–07:27:00.582Z**, **295.398 s**, test exit **1**, runner exit **1**. **213 total /212 passed /1 failed /0 pending or timeouts**. All **27/27 new C14 cases pass**. No assertion was edited after RED.

The one failure is **"E2A_PLAN Live 75 kind edge 0.85 is harassment"**, `packages/simulation/src/__tests__/npc-ntr-week.test.ts:139:44`, **54.9139 ms**. The helper recognizes only plan/regular/extra, so `ntr-skip:3:npc_w1_guild_0` uses the actual seeded stream. Its first value, calculated from the already-captured committed-main random declarations, is **0.011539664817973971**. Corrupted skip is **25%**, so absence is **true**. The assertion expects absence false from `kind === 'encounter'`.

Expected → candidate result for the pinned plan:

```json
{"week":3,"kind":"harassment","laneId":"strangers","venue":"post","part":"mouth","absent":false}
{"week":3,"kind":"harassment","laneId":"strangers","venue":"post","part":"mouth","absent":true}
```

The Vitest JSON preserves the exact assertion stack with abbreviated objects; the full plan values above follow from the fixed input, unchanged planner and recorded skip draw. No dispatcher/step/test rerun was used to produce the diagnostic. [Raw Vitest JSON](c14-green-r1.json), [full runner output](runner/e2a-c14-green-r1.txt), [exact failure](C14-GREEN-FAILURE.txt), [before/after and proposed helper lines](C14-MISSED-PIN.json), [active HOLD](runner/HOLD.txt).

## Implemented candidate and source identity

The candidate remains uncommitted and preserved:

- `core/src/ntr/rules.ts`: shared pure `ntrPostAbsent`, using the scheduled work-week ntr-skip stream and existing 25%/35% values; encounter absence retained.
- `simulation/src/npc-ntr-week.ts`: sorted outcome/settling pass before the sorted planning pass; real-plan absence mirrors the predicate; incompatible event parts are defensively dropped.
- `simulation/src/household-week.ts`: clear plan/choice on an owned NPC after a request response closes the route gate, before final validation.
- `core/src/ntr/invariants.ts`: shared event-kind-specific part check and strict rejection of incompatible plans.
- `persistence/src/character-life-save.ts`: narrowly recover the decoded JSON copy. Probe only the incompatible known part, validate the complete remaining shape, then drop plan/choice. Every unrelated malformed shape remains rejected, and no body act/source-save write is created.

Tracked diff is **five files, 46 insertions, 9 deletions**, plus the untracked `npc-ntr-c14.test.ts` file (**194 lines**). No other tracked content or staged change. Every changed/new path is in the 18-path allowlist. [All 18 before/after-targeted-run byte hashes](SOURCE-SNAPSHOT-C14-CANDIDATE.json), [six raw candidate files](c14-candidate-source/). All 18 bytes stayed identical throughout the targeted run. Original BOMs and line endings were preserved: three changed LF files, two changed CRLF files, no BOM; new test LF/no BOM. RED test SHA-256 remains **50c17f305f407da3b7edef0b6fa0d9e3c3ef80abcc06b7f92606a600016b0c03**.

The request handler already owns each NPC through its per-record clone before the new write. The NTR step continues to receive the dispatcher's owned closing records and introduces no extra full-session clone. The decoder owns its fresh JSON.parse result. No nested source record is shared by a new write.

All four complete no-route oracle comparisons passed: zero **411.6861 ms**, Mansion **307.6065 ms**, Hall39 **277.9313 ms**, mixed **256.6354 ms**. The frozen oracle SHA-256 is still **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. The original 100-NPC/60-week deterministic replay also passed, **275319.3774 ms**, below its unchanged **600000 ms** timeout. That duration is not the separate 50 ms candidate timing measurement.

## RED and tooling history

Accepted C14 RED remains **13 intended failures /14 passing controls**, with normal legacy pin pass and mutation-only expected failure. The mutation setting is removed; test bytes are unchanged. [Accepted RED report](C14-RED-REPORT.md), [classification](C14-RED-CLASSIFICATION.json), [independent main samples](c14-legacy-main-samples.json).

The prior inline Python quoting failure was explicitly released and changed no product file. Product changes were then made with apply_patch; CRLF was preserved on the two existing CRLF files using the file API. The released edit HOLD was preserved in runner/c14-green-edit-attempt-1/ before its marker was removed.

Under the new standing tooling rule, the first read-only formatting/inventory command failed in PowerShell parsing (`EmptyPipeElement`) before execution. Its one corrected command materialized the foreach result into an array before formatting and exited 0; all14 original byte guards still matched before the patch. Two optional read probes also produced missing-log/literal-wildcard diagnostics, then returned the actual log and corrected directory/--glob results. They made no source changes and triggered no test rerun. Both tooling-read attempts and those diagnostics are recorded in [C14-GREEN-PROGRESS.json](C14-GREEN-PROGRESS.json). No new wrapper, inline Python edit, sed, native text-pipe edit, refresh, checkout, reset, stash or clean was used in this continuation.

A read-only post-test environment snapshot at **07:27:11.232Z** found **CPU49% /8 Game processes**. This is one observation, not a quiet sample or proof of causation. The value assertion fails independently of load; there was no timeout. No quiet/timing attempt was made, and no threshold was altered.

## New C14 cases

| New C14 test | Result | Duration ms |
|---|---|---:|
| C14_F1 decline closes the route gate before final validation and preserves the input | passed | 182.0509 |
| C14_F2 all outcomes precede planning with reversed storage false | passed | 71.4896 |
| C14_F2 all outcomes precede planning with reversed storage true | passed | 73.8126 |
| C14_F3 letGo false skip draw 0.249999 yields true at the exact catalog boundary | passed | 44.1924 |
| C14_F3 letGo false skip draw 0.25 yields false at the exact catalog boundary | passed | 52.2762 |
| C14_F3 letGo true skip draw 0.349999 yields true at the exact catalog boundary | passed | 45.9367 |
| C14_F3 letGo true skip draw 0.35 yields false at the exact catalog boundary | passed | 45.8371 |
| C14_F3 harassment mirrors the scheduled skip for letGo false | passed | 53.0820 |
| C14_F3 harassment mirrors the scheduled skip for letGo true | passed | 33.8710 |
| C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll | passed | 49.8310 |
| C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream | passed | 30.7129 |
| C14_F4 invariant rejects a known body part incompatible with the planned event kind | passed | 29.3468 |
| C14_F4 load recovers an otherwise valid accepted v18 plan then END_WEEK advances without a body act | passed | 168.2465 |
| C14_F4_CONTROL recovery still rejects extra plan key | passed | 40.0415 |
| C14_F4_CONTROL recovery still rejects wrong week | passed | 50.8037 |
| C14_F4_CONTROL recovery still rejects unknown kind | passed | 42.4183 |
| C14_F4_CONTROL recovery still rejects unknown part | passed | 50.2880 |
| C14_F4_CONTROL recovery still rejects unknown lane | passed | 50.6296 |
| C14_F4_CONTROL recovery still rejects unknown venue | passed | 62.4923 |
| C14_F4_CONTROL recovery still rejects invalid absent | passed | 30.8313 |
| C14_F4_CONTROL recovery still rejects invalid choice | passed | 47.9411 |
| C14_F4_CONTROL recovery still rejects letGo with choice | passed | 100.3441 |
| C14_F4_CONTROL recovery still rejects invalid meter | passed | 50.3843 |
| C14_F4_CONTROL recovery still rejects missing NTR key | passed | 39.0900 |
| C14_F4_CONTROL recovery still rejects closed route gate | passed | 37.3997 |
| C14_F4_CONTROL compatible plans round-trip without recovery | passed | 56.9791 |
| C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation | passed | 111.8981 |

## Remaining work and retained environment

Candidate timing, commit(s), quiet, gates 1–7, full CI=1 smoke, size comparison and push for C14 are **UNRUN**. No full C14 GREEN pass is claimed. No file was edited after the test failure; only delivery evidence is refreshed. No active command remains. PR #142 remains at the Orchestrator-pushed 1018fdf; no PR edit or merge.

Previous exact-head validation remains historical: **4501 unit /208 files**, **154 architecture**, A1 fixed set pass, **554 smoke**, size **205963 B head /203470 B base /+2493 B**, cap250000 B. These old results do not validate this uncommitted candidate. Worktree retained; storage reclaimed **0 B**. README, audit, STATUS and recursive SHA256SUMS are refreshed. Builder **gpt-6.1-sol /xhigh**.
