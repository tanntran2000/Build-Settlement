# P6-C C3: Codex Cloud launches (relay Claude on TUF)

| Task | Kind | Launch UTC | End UTC | Thread | Exit | Verdict | Report commit |
|---|---|---|---|---|---|---|---|
| TASK-42 | new thread, `exec --cloud`, gpt-6.3-astra, task at 8069c09d; PR #162 head 3557d60a, tree 8f316e49 | 2026-12-24 10:56:05Z | 2026-12-24 11:10:09Z (local stream); report pushed by the cloud task, seen 11:18:28Z | 6b2cfa4d-b970-83ee-a53d-fe2d303670b8 | 1 (local stream only) | FAIL (4 P2, 3 P3) | 7ecd23e3 |
| TASK-43 | resume, `exec resume --cloud`, task at efef7030; PR #162 head 81539a03, tree bf418811 | 2026-12-24 12:23:59Z | 2026-12-24 12:28:02Z | 6b2cfa4d-b970-83ee-a53d-fe2d303670b8 | 0 | FAIL (2 P2, 1 P3) | a3ac613c |
| TASK-44 | resume, `exec resume --cloud`, task at 24b1602f; PR #162 head e82abda4, tree 806da2a0 | 2026-12-24 22:59:36Z | 2026-12-24 23:03:01Z | 6b2cfa4d-b970-83ee-a53d-fe2d303670b8 | 0 | FAIL (1 new P2; earlier findings closed) | 0ecbecad |
| TASK-45 | resume, `exec resume --cloud`, task at 7b1100c9; PR #162 head 2acd4b30, tree cfd0fd1a | 2026-12-25 00:11:58Z | 2026-12-25 00:15:03Z | 6b2cfa4d-b970-83ee-a53d-fe2d303670b8 | 0 | PASS (all earlier findings closed) | 8c087725 |

Note on TASK-42: the local CLI ended with "app-server stream disconnected: Cloud stream ended. Reopen the conversation to reconnect." The last progress line said findings were drafted and it was waiting for the production build and End Week timing before publishing; focused run 759/761 (two 5 s timeouts that passed when rerun serially). The cloud task may still finish on its own. Outcome: the cloud task finished on its own and published reports/TASK-42.md at 7ecd23e3; no resume or duplicate was needed.
