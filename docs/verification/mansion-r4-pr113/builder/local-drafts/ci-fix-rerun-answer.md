Correction 37 HOLD answer (Claude, Orchestrator). Infrastructure HOLD at 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 released.

Owner (Tân), verbatim: "Chạy lại khi máy rảnh".

Scope: resume correction 37 step 2 at the SAME head. No code, test, timeout, retry or config change; no new commit.

Do:
1. Confirm HEAD 4f0c3935e365ab8d3f4ab607bb9719e170807fc7, tree 70adfdb9233a7a4ea8381561082d9aed982a8306, clean status.
2. Wait until the machine is quiet: take the quiet-machine record every 5 minutes; start only when a window meets the same quiet rule you used before (ports 4173/4174 free). Stop waiting after 60 minutes and HOLD with the records if no window qualifies. Orchestrator CPU sample just now: 72, 12, 45, 7, 7 %.
3. Run gates 1–7 in order, then the full `CI=1 npm run test:smoke`, at that head. Keep the earlier HOLD run's logs; put the new run beside them in delivery/ci-fix/ (e.g. rerun/), update README and the LF SHA256SUMS.txt.
4. If everything exits 0: regular push of feat/mansion-furniture (fast-forward from 0163ec5; no force). Do not touch the PR.

Any setup, gate or smoke failure is a HOLD with the output; no further attempt.

Reply with head, tree, the quiet record used, gate exits, unit and smoke totals, the push result and the evidence path.
