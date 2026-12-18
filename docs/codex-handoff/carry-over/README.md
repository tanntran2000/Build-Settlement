# Carried-over context for a new Claude session (2026-12-18)

Internal only: never publish, never merge into `main`. Some notes name reference games from private research; public text must not (see `claude-memory/public-docs-no-game-references.md`).

- `claude-memory/` — the outgoing Claude's full memory for this project (52 notes). Start with `claude-memory/MEMORY.md` (index, one line per note). Every owner decision is quoted verbatim inside the notes. Treat them as standing rules and decisions; check named files/commits still exist before relying on them.
- `p7e-e2-local/` — Claude's E2a Builder briefs, release notes, review briefs/outputs and the Builder's key reports (copied from the owner PC `C:/Users/Admin/.t3/local-drafts/p7e-e2/`). The full raw evidence (≈2,400 files) stays on the owner PC.
- Read first: `../CLAUDE-HANDOFF-2026-12-18.md`.

Process reminders that live only in practice (not in AGENTS.md):
- Status updates to Tân: Vietnamese, ADHD style, grouped Builder (T3) / Codex Cloud (hộp thư, reviewer) / Claude / Chờ anh quyết.
- Every Builder turn is watched in the background and acted on at once (never wait to be prompted).
- WP dry-run: Claude dry-runs RED specs and greps spied routes before releasing a WP.
- Before rerunning a failed Playwright spec, copy `test-results/` (a rerun clears it).
- Git Bash here has `core.autocrlf=true`; count CR with `tr`, pin committed blob ids.
