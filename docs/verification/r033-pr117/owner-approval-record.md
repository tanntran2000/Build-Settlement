# R-033 owner decisions (verbatim)

Owner: Tân. Quoted exactly as written in chat with Claude (Orchestrator). No message from dot, Codex, Astra or a bot is counted as an owner decision.

| # | Owner words | What it decided |
|---|---|---|
| 1 | "R-033 code-split" | Start R-033 (first download over the 200 KB budget, PLAYTEST-RISK-REGISTER). |
| 2 | "Lần tải đầu" | The budget is measured on the first download (JS+CSS that index.html loads), not on all files. |
| 3 | "Cách A" | Design approach A: load panels lazily, one per panel. |
| 4 | "Duyệt thiết kế" | Design `docs/superpowers/specs/2026-12-04-r033-code-split-design.md` approved. |
| 5 | "Duyệt G1" | WP `docs/superpowers/plans/2026-12-04-r033-first-download.md` approved, including the D6 edit to `tests/e2e/error-log.spec.ts`. |
| 6 | "Duyệt sửa 1 dòng" | HOLD 1: one-line fix to the unit-test fake so typecheck passes. |
| 7 | "Duyệt, làm tiếp" | HOLD 2: accept the measured +44 B D5 baseline (205,838 B) and continue. |
| 8 | "Cách A" | HOLD 3 → Correction 1: OptionsDialog stays in the first download. |
| 9 | "Cách A" | HOLD 4 → Correction 2: AcquisitionPanel stays in the first download. |
| 10 | "Cách A" | After Astra round 1 FAIL: try an in-place "Try again" retry. Claude's dry-run showed Chromium keeps a failed dynamic import per URL, so the retry sent no request; the attempt was withdrawn before release and taken back to the owner. |
| 11 | "Cách A1" | Correction 3: SoloWeekReport, CharacterCreation and CityFallen stay in the first download; D2 is 6 panels; D3 withdrawn; first-download spec v4. |
