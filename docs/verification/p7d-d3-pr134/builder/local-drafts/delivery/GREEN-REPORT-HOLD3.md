# P7-D D3 — GREEN HOLD 3 at the full unit run (C033 report oracle)

2026-12-14. Builder **gpt-6.1-sol / xhigh**. D3.1 is committed; D3.2 is implemented but uncommitted. `run:green-unit` returned **4,051 passed / 1 failed** over **197 files**. The runner wrote HOLD.txt. No retry, out-of-scope test edit, D3.2 commit, gate, smoke or push followed.

## Sole unit failure and proposed scope decision

File outside the 14-path allowlist: `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:249`.

```text
Date affection feeds the next P7-A halving decision (C033)
AssertionError: expected { actions: [ { …(3) } ], …(3) }
to strictly equal { actions: [ { …(3) } ], …(2) }
```

The only displayed difference is the newly correct D3 report field:

```diff
+ "arcs": [
+   { "npcId": "npc_w1_guild_0", "road": null, "stage": 1 }
+ ],
```

Actions, requests and expired entries match. C033's preceding Date affection/Stress `[70,40]`, closing Authority condition and final Stress/working `[42,true]` assertions passed. The NPC's familiarity meets the shipped stage-1 gate and its generation-stage clock has reached the two-week minimum, so reporting the stage-up is expected D3 behaviour. Step 0 missed this exact whole-report oracle; the earlier claim that no consent-file edit was needed was incomplete.

The full unit suite reported only this failure. The test file has not been edited, added to scope or rerun. No product change is proposed for it.

**Recommended owner release:** add this single file as path15, and in C033 only append the exact `arcs` row to its existing whole-report expectation. Preserve all other bytes, assertions, name, setup and timeout:

```diff
-expect(r.report!.interactions).toStrictEqual({actions:[{npcId:npc(s).character.id,action:'date',outcome:'done'}],requests:[npc(s).character.id],expired:[]});
+expect(r.report!.interactions).toStrictEqual({actions:[{npcId:npc(s).character.id,action:'date',outcome:'done'}],requests:[npc(s).character.id],expired:[],arcs:[{npcId:npc(s).character.id,stage:1,road:null}]});
```

This proposal keeps full equality and pins the correct stage report; it has **not** been applied. Full failure log: `delivery/runner/green-unit.txt`. Required runner HOLD release and scope/config update belong to Claude/the owner.

## Completed work and commit boundary

D3.1 commit: **`7a8ff3226772804aa609e97b89140d8046a35d8e`**, tree **`e9214f110c021e4890d7ff66ec3e92fd7e90fb47`**, message `feat(simulation): bond arcs and lord road trait`. Ten paths, all within the allowlist: the seven D3.1 production paths, arc tests and E01/E02.

The accepted secret test was temporarily moved to delivery for this first commit and restored immediately afterwards, with bytes unchanged. Its SHA-256 remains `7f139104df6b4159b2e0b5b508ee8c294ecf426a2aa91ec26d1cb9c0e568f146`, verified through `green-secret-test-hash`. This kept D3.2's RED test out of D3.1's commit without stash, test removal or assertion edits.

D3.2's current changes are `npc-secret-command.ts` (new), `character-life-command.ts`, `character-life-observation.ts` and the unchanged accepted `npc-secrets.test.ts` (new). ANSWER_SECRET captures checked fields once, respects phase/revision/target/refusal/secret/funds precedence, reserves robbery Money through canSpendMoney, clones the session and every NPC independently, applies data effects and safe history/revision increments, and validates before publication. No action point or week is spent. Observation advertises the command only for owned revealed/unanswered secrets in Planning.

No UI, persistence, data, fixture, golden, ruleset, generator digest, key list, stored-record count, clone pin or timeout was changed. The five R-038 clone statements remain untouched. New weekly writes operate on the independently detached End Week roster; harshness copies recipient character/relationship records; secret answers independently clone each roster NPC before any write.

## Approved test/setup changes retained

E01/E02 are exactly the approved fixture changes from the RED inventory: fresh stage-zero clock/current week and secret null in their two helpers; every existing assertion remains unchanged. Both owning files passed again in this turn.

A014's only correction, per Correction26, is the new setup line before its existing room level assignment:

```diff
+  s.city.society!.mansion.rooms.find(room => room.id === 'room-3')!.typeId = 'bedroom';
```

No other accepted test byte changed. A014 and the full arc file passed on the first post-release run, 32/32.

## Targeted checks, diagnostic proof and phases

The debtor diagnostic mutation temporarily changed only its refusal code from NO_MONEY to NO_SECRET. S025 failed at its complete error-object assertion with exactly that code diff; the message stayed `Not enough Money.`. The original line was restored immediately. Git blob before and after was identical: **`bc689809e2ac4f0d646d412bac2df65acb9405fc`**. No mutation remains.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green2-start-status | 0 | 0 | Confirmed preserved worktree/base |
| run:green-preserve-hold2 | 0 | 0 | Plain rename to GREEN-REPORT-HOLD2.md |
| run:green-arcs-2 | 0 | 0 | 32/32, 4.74 s |
| run:green-park-secret-test | 0 | 0 | Preserved unchanged D3.2 test outside worktree for first commit |
| commit:d3-1 | 0,0 (add, commit) | 0 | 7a8ff322; clean after commit |
| run:green-restore-secret-test | 0 | 0 | Restored accepted test |
| run:green-secret-test-hash | 0 | 0 | Accepted SHA-256 unchanged |
| run:green-arcs-3 | 0 | 0 | 32/32, 3.93 s |
| run:green-secrets | 0 | 0 | 25/25, 3.43 s |
| run:green-ex-simple | 0 | 0 | 19/19, 40.53 s; test execution 38.85 s |
| run:green-ex-week | 0 | 0 | 33/33, 4.60 s |
| run:green-secret-before-probe | 0 | 0 | Original Git blob measured |
| red:green-secret-diagnostic-probe | 1 | 0 | Expected diagnostic failure, only S025 selected |
| run:green-secret-after-probe | 0 | 0 | Restored blob matches original |
| run:green-typecheck | 0 | 0 | All packages; Svelte 0 errors / 0 warnings |
| run:green-unit | 1 | 1 | 4,051 passed / 1 failed; 196 files passed / 1 failed |
| commit:d3-2, quiet, gates, architecture, smoke, push | — | — | Not attempted after runner HOLD |

Targeted total: **109/109** across the four owning files. Full-unit duration **115.25 s**, aggregated test execution **420.86 s**. The unit output does not print individual passing-test durations; no per-tick measurement is claimed. The unchanged 100-NPC ×60-week test ran in the passing simple file (40.53 s file duration) and in the full suite; its final exact timing evidence remains pending. No new timeout or threshold was introduced.

## Bindings and evidence state

Correction26 plan SHA-256 `2f27586694385ef1c301679ada8134074c635e036d5507034fa0fd5ebac01e82`, runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`, config SHA-256 `a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea` all matched before execution.

The first commit body carries all five owner quotes: “Giao Step 0 D3 đi”; “Duyệt cả 6 theo A (Recommended)”; “Sửa 3 test, làm tiếp (Recommended)”; “Đưa bước lộ bí mật vào D3.1 (Recommended)”; “Sửa setup A014, làm tiếp (Recommended)”.

HOLD1 and HOLD2 reports remain preserved as `GREEN-REPORT-HOLD1.md` and `GREEN-REPORT-HOLD2.md`. This report was written after the unit failure; no smoke was running and no file was edited during smoke. No own tool error occurred in this release turn.

Current HEAD is the D3.1 commit above. There is no D3.2 commit, new architecture/smoke total or pushed remote head. The final exhaustive per-file diff/byte inventory remains pending until verification can complete.

**HOLD:** preserve the uncommitted D3.2 implementation; await the single-file scope/oracle release before any further edit or runner attempt.
