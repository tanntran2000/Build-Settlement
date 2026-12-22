# TASK-23 · review · PR #153 · P7-DESC D1b condition state, wider looks, ruleset 19 upgrade (core, persistence, UI load)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/153, branch `feat/p7desc-d1b-condition-state`.
- **Commit to inspect:** `3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691`, tree `455fef910370de68e9612f73026b12c4bc672b6a`. This is the PR head: two commits on `main`, 91 paths, +1,560 / −201.
- **Base:** `main` `118ab4ff6ac91b7fc6c10ddea3069debed41632e`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `17de581a` on `docs/p7-npc-design`: Global Constraints, Decisions 1 and 2, Tasks D1.2 and D1.3, Review Focus 4, Correction 1. (Correction 2 on the branch tip is the next PR, not this one.)
  - spec v0.2 in the same tree;
  - the contract: `carry-over/p7desc-d1-local/CONTRACTS.md`, `TEST-PLAN.md` (D201–D208, D301–D310), `BEFORE-AFTER.md`;
  - the releases `carry-over/briefs/p7desc-d1b-tuf.md`, `-r1-tuf.md`, `-r2-tuf.md`, `-r3-tuf.md`, which list every test edit made after RED and why. Allowlist: `carry-over/p7desc-d1b-local/allowlist.json`.
- **Thread:** a new Codex Cloud thread for PR #153 (one thread per PR).
- **Time budget:** 60 min.
- **Output:** `docs/codex-handoff/reports/TASK-23.md`.

## Context

D1b adds the saved body condition of each NPC, widens the generated looks, and moves saves from ruleset 18 to 19. Nothing uses the condition yet: D2 to D5 do. All NPCs are adult women (18+). Mechanics only.

Claude's Tester run at this head: gates 1–7 exit 0, unit 4,986, architecture 154; the full cloud smoke is running (the Builder's full smoke: 610 / 610).

Owner decisions (Tân), verbatim: "Duyệt plan, giao D1"; "Duyệt cả 4 theo A" (Correction 1).

## Checks

1. **Scope.** The 91 paths equal the allowlist. No weekly wear, command, price, clothing effect, screen, dependency, CI, timeout or threshold change.
2. **`isNpcCondition`.** Refuses every malformed value of the contract, at every level, without throwing or running a getter. Accepts every legal state D2 to D5 will write. Try your own mutations.
3. **Generator.** Only looks, `condition` and `strayed` differ from `main`. The random stream is unchanged for everything else. Wear from the past follows min(60, 4 × count).
4. **Upgrade.** v18 → v19 is all-or-nothing and touches only the approved paths. `upgrade-v17.ts` still builds exact v18 data (13-key `ntr`, no `condition`) before it chains. v14 to v17 reach v19. Owned NPCs keep their looks and get a fresh condition. A v18 save that already has `condition` or `strayed` is refused.
5. **Every load route.** Portable life, world and NPC-world saves, IndexedDB rows, the legacy local text and the UI version lists all know v18. A refused or conflicting load leaves the live state, the text and the stored rows unchanged. Look for a list that still stops at v17.
6. **Midweek saves.** A pending refusal, a planned encounter and an open raised auction survive the upgrade and replay the same way.
7. **Test integrity.** Edits made after RED follow the approved rules and are not loosened; D206, D301, D302 and the golden path diff are not vacuous; the snapshot was captured on the base.
8. **Size.** 100-NPC save 615,157 B (cap 1 MiB); first download below 250,000 B gzip.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
