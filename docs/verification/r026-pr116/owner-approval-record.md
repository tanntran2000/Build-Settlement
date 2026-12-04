# R-026 owner decisions (Tân), verbatim, in order

| # | Decision | What it approved |
|---|---|---|
| 1 | "R-026 tối ưu perf" | Start R-026 End Week performance work |
| 2 | "Trung vị dưới 50 ms" | Target: median End Week under 50 ms with 100 NPCs |
| 3 | "Duyệt cách A" | Approach A (one input check per command) |
| 4 | "Duyệt thiết kế" | Design `docs/superpowers/specs/2026-12-02-r026-end-week-perf-design.md` |
| 5 | "Duyệt G1" | Work package (G1) |
| 6 | "Duyệt cách A" | HOLD 1 release |
| 7 | "Duyệt cách B" | HOLD 2 release (Claude Tester runs the measurement) |
| 8 | "Duyệt correction 3" | WP Correction 3 |
| 9 | "Duyệt correction 4" | WP Correction 4 |
| 10 | "Duyệt cách A" | HOLD 5 release |
| 11 | "Duyệt A + B" | Process: Claude dry-runs WP RED specs; Builder uses only the shared runner |
| 12 | "Duyệt cách A" | HOLD 6 release |
| 13 | "Duyệt sửa dòng 42" | HOLD 7 release (type fix at `world-npc.ts:42`) |
| 14 | "Duyệt cách A" | HOLD 8 release (quiet check before smoke; Astra round 1 in parallel) |
| 15 | "Duyệt cách A" | HOLD 9 release: WP Correction 5 (Astra round 1 parity fixes) |
| 16 | "Duyệt cách A" | HOLD 10 release: one perf re-run after the owner closed busy apps |
| 17 | "Duyệt cách A" | HOLD 11 release: WP Correction 6 (restore `main`'s NPC handler; scope the changing-Proxy session case out) |

No message from dot, Codex, Astra or a bot was treated as owner approval.
