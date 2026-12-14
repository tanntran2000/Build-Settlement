# P7-D D3 — Correction 24 RED oracle fix, then HOLD

Date: 2026-12-14. Builder: **gpt-6.1-sol / xhigh**.

Owner (Tân), verbatim: **“Sửa 3 test, làm tiếp (Recommended)”**. Correction 24 read in full from `binding-plan-f2400a6.md`, SHA-256 `e82c585bf7a38ebb1f41f2663ed4deec64d7191e255b78a5fd540670324a20a5` (verified).

Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` and config SHA-256 `a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea` matched before phases. All four prescribed runner labels were new and ran once.

HEAD `5e9c7760ddf411750584b7699532cba99f72f7ea`; tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`; branch `feat/p7d-d3-arcs-secrets`. Only the seven approved expected-value expressions changed in `packages/simulation/src/__tests__/npc-arcs.test.ts` during this turn. No setup, test name, assertion kind, other test, product file, runner or config was changed. No commit, push, PR, merge or GREEN work.

## Exact correction diff

The hunks below are relative to the previous RED file, not to HEAD (the file is still untracked). The seven source lines retain their original line numbers and all surrounding bytes.

```diff
@@ A024, lines 309–311 @@
-    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 18 : 20);
-    s.player.actions.entries = []; expect(n(step(s).session).character.emotions.jealousy).toBe(10);
-    entry(s, 1); n(s).character.emotions.jealousy = 99; expect(n(step(s).session).character.emotions.jealousy).toBe(95);
+    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 23 : 25);
+    s.player.actions.entries = []; expect(n(step(s).session).character.emotions.jealousy).toBe(15);
+    entry(s, 1); n(s).character.emotions.jealousy = 99; expect(n(step(s).session).character.emotions.jealousy).toBe(100);
@@ A025, lines 318, 320, 322 @@
-    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 21 : 25);
+    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 26 : 30);
-    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 17 : 18);
+    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 22 : 23);
-    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 30 : 40);
+    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 35 : 45);
@@ A029, line 354 @@
-  const first = step(s); expect(n(first.session).household.obedience).toBe(50); expect(n(first.session).character.emotions.jealousy).toBe(17);
+  const first = step(s); expect(n(first.session).household.obedience).toBe(50); expect(n(first.session).character.emotions.jealousy).toBe(22);
```

These remove the erroneous −5 from jealousy oracles. Existing `runNpcDrives` eases Joy and Sadness only; no game rule, shipped data value or threshold changed.

## Per-block RED result

`npc-arcs.test.ts`: **30 failed / 2 passed (32)**, Vitest duration **2.83 s**, test execution 655 ms. The two passing controls remain A021 and A023. Every failure is an assertion at the expected missing-feature boundary; no setup, import, mock, compile or timeout failure. No test was retried.

| ID | Exact test name | Predicted first failure after Correction 24 | Observed first failure | Match |
|---|---|---|---|---|
| A024 | scales only positive jealousy gain with the Dark tier | base22 versus expected23 | `AssertionError: expected 22 to be 23 // Object.is equality` at `npc-arcs.test.ts:309:60` | yes |
| A025 | combines rival halving and jealous trait before one rounding | base24 versus expected26 | `AssertionError: expected 24 to be 26 // Object.is equality` at `npc-arcs.test.ts:318:60` | yes |
| A029 | does not apply a newly earned trait to earlier weekly hooks | missing runArcStep, as before | `AssertionError: Missing simulation export runArcStep: expected 'undefined' to be 'function' // Object.is equality` at helper `npc-arcs.test.ts:22:60`, call site `:353:3` | yes |

Full output and all 30 first failures are preserved in `runner/red-arcs-2.txt`. The earlier RED-REPORT.md is retained unchanged as historical evidence. The secret and two legacy files were not rerun in this narrow turn; their prior results are not presented as new runs.

## Hash and byte checks

Requested `git hash-object packages/simulation/src/__tests__/npc-arcs.test.ts` returned:

```text
23e1e7dbbd33ae280218caf95cbb8617e5a9ee02
```

This is the **Git blob object id (SHA-1)**, not a SHA-256 file digest. It was obtained without `-w`; no object or commit was written by that command.

Literal byte reads confirm **0 CR bytes**, first bytes **105,109,112** (`imp`, no BOM), and final bytes **59,10** (`;` then LF), so LF, one final newline and no EOF blank line are preserved.

## Runner phases

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| red:red-arcs-2 | 1 | 0 | Expected RED, 30 failed / 2 passed; A024/A025/A029 match |
| run:red2-typecheck | 0 | 0 | Full workspace typecheck; Svelte 0 errors and 0 warnings |
| run:red2-status | 0 | 0 | Exactly the two prior edited tests and two new tests |
| run:red2-hash-arcs | 0 | 0 | Git blob id above |

Logs: `C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/<label>.txt`. No runner failure or own tool error occurred in this turn.

Final porcelain:
```text
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-interaction-week.test.ts
?? packages/simulation/src/__tests__/npc-arcs.test.ts
?? packages/simulation/src/__tests__/npc-secrets.test.ts
```

**HOLD:** oracle-only work complete. Await Claude's review/release; do not start GREEN.
