# Claude–Codex Cloud interaction metrics

Maintained by Claude. One row per task. Reviewed with Tân every 5 tasks to propose the next protocol version.

| Task | Kind | Started by | Start → report | Format OK | Findings (confirmed / refuted / unchecked) | Problems | Action |
|---|---|---|---|---|---|---|---|
| TASK-01 | cross-check (C15 sweep, PR #142 @ c193d314) | Tân, chat paste | ~60 min | yes (pre-v1 format) | 2 P2 confirmed (match Astra r2 + Builder C15 Step 0); 1 P3 unchecked | Task given via chat, report also posted to T3; Cloud read the box README without being told | Protocol v1: Claude starts runs itself; no T3 for Cloud |

## Protocol changes

- v1 (2026-12-18): Claude starts Cloud runs via `codex exec --cloud`; reviews/ and METRICS added; Cloud stops posting to T3.
