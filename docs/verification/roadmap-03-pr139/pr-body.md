## ROADMAP-03: order after A1, revised dates, tracker G6 #128–#137 on `main`

This PR changes docs only: `docs/MASTER_ROADMAP.md` and `docs/INTERNAL_PROGRESS_TRACKER.md`. No code, test, data or CI file changes.

**Owner decision** (Tân, 2026-12-16, verbatim, after the A1 G6): "road-map -> gói dọn -> P7-E còn voice từ từ tính". The order is now:
1. ROADMAP-03 (this PR).
2. MAINT-01: R-038 and the D4 P3 notes.
3. P7-E.

NPC-VOICE goes back to the unordered queue.

**What changed in `MASTER_ROADMAP.md`:**
- **Done:** rows 13 and 15–17 are updated or added. They cover ROADMAP-02, HEADROOM-01 and R-037, P7-D D1–D4, and A1 with DEPS-04.
- **Next:** the new order above. P7-E → DESC → H → F → G → P6-C → ART + UI/UX is unchanged.
- **Target dates** move earlier from MAINT-01 on, because P7-D finished ahead of its target. They are still Claude's estimates, and the March playtest is still not confirmed.
- **Queue:**
  - NPC-VOICE is added, with the owner's quote.
  - P1 notes that A1 is done.
  - The performance pass is listed.
- **R0–R5 table:** the stale "save v15" text is replaced with "later save versions".

**What changed in `INTERNAL_PROGRESS_TRACKER.md`:** the nine G6 entries for #128, #129, #130, #131, #132, #134, #135, #137 and #136 are copied word for word from `docs/codex-orchestrator-handoff`. They are inserted newest first, above the #127 entry.

Evidence will be at `docs/verification/roadmap-03-pr<N>/` on `docs/roadmap-03-evidence`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
