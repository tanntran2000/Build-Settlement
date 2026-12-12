HEADROOM-01 Builder: answer to your file-read question.

Owner (Tân), verbatim, 2026-12-11: "Cho dùng Get-Content (Recommended)".

1. You may read files with single, literal, read-only calls: `Get-Content -LiteralPath <absolute path> -Encoding UTF8`, one file per call, no script, no variables, no child shell, no pipes that write anything.
2. Then do brief-red.md steps 1–5 exactly, one command at a time, and HOLD with delivery/RED-REPORT.md as it says. Everything in brief-red.md and the HOLD 2 release still binds.

Anti-loop: another runner failure from command quoting is the second failure of the same kind and is a HOLD for the owner; do not retry it.
