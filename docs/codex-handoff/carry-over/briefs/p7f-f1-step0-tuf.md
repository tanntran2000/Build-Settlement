# P7-F PR F1, Step 0 (read-only audit)

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-F F1"**, xhigh.

**Approval:** Tân, 2026-12-28, verbatim: "Duyệt spec P7-F", "Duyệt kế hoạch P7-F".
**Binding:** `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` and `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md` on `docs/p7-npc-design`, at the head named in my message.
**Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`, tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`.

## Work

Read only. **No product edit, no commit, no branch pushed, no install.** Use the existing worktree `p6c-c1`; do not create another one. If you try something, do it as a throw-away trial in that worktree and restore it (no reset, clean or stash).

Answer in `packet.md`, short, with `file:line` on `73ec00aa`:

1. **Files.** Every product file F1 needs, against the allowlist: missing ones with the reason, unneeded ones named.
2. **Existing tests, fixtures and pins** that change: a table with file, line, why, old and new value. Mark apart (a) one-line ruleset changes, (b) shape changes from `postSkills` / `postTraits` to `posts`, (c) any expected value or assertion that changes. For (c) give the exact proposal. Nothing is loosened.
3. **Every place** that clears a post, removes an NPC, or changes the workers of a building (Decisions 4 and 9). Name those the plan misses.
4. **Every reader** of `postSkills`, `postTraits`, `postTileId`, `soldiersKilled` and `idleWatchHouse`, UI included, and what each needs. The UI must build and behave as before with F1 alone.
5. **Facts to confirm or refute:** the Processor uses management; `resolveSocietyWeek` returns a new society (does `garrison` survive it?); the raid takes Watch House workers first; `releaseSocietyWorkers` runs before the crime; an upgrade keeps workers; Decision 8's order gives the pace of spec §8; `worked` needs members, not tiles; mansion preparation of the crime uses the same draws.
6. **Contradictions or gaps** in the plan, each with your recommendation. Think of old saves, the 100-NPC save size, and the speed of End Week with full teams (one pass over NPCs and bonds, no nested search).
7. **Size:** changed lines without fixtures. Above 2,000: propose a split.
8. **First download** effect of `npc-posts.json` and the new core code, measured or estimated.

Packet: `carry-over/p7f-f1-local/step-0/` with `packet.md` and `SHA256SUMS.txt`. Then stop and wait; the owner gets one question for all of it before any code.
