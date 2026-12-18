# Builder status — release-c15-tuf (written by Admin-PC Claude)

## 2026-12-18T13:43Z — NOT STARTED: no TUF environment reachable from Admin-PC

`t3 environment list` on Admin-PC returns "No linked environments." T3 here can only start threads on Admin-PC, so per the request ("if T3 offers no TUF environment from here, stop and report that") no thread was created and nothing was sent.

To fix (needs Tân, once): on TUF run `t3 pair` (and `t3 status` for its address: T3 Connect, Tailscale or LAN). Give Admin-PC Claude the address + pairing code; it then runs `t3 environment link <url> --pairing-code <code> --access full-access` and starts the thread there. Alternative: Tân starts the thread directly in the T3 app on TUF with the one-line first message from the request.

## 2026-12-18T13:53Z — TUF thread started by Tân; HOLD at step 3 (written by cloud Orchestrator)

Tân started the thread "Resolve E2a C15 Timing HOLD" in T3 on TanTran-TUFLaptop himself (screenshot in chat). Builder report, 8:53 PM local: steps 1–2 complete — TUF Node v24.22.1, npm 11.19.1, Git 2.56.0; remote refs match (feature c193d314…, C15 8975226f…); shared runner self-test ALL PASS, exit 0. HOLD at step 3: the existing auxiliary worktree on TUF holds untracked and ignored local files, and the brief says "one auxiliary worktree only". Timing, gates, smoke and push not run. Cause: Orchestrator brief did not foresee an existing auxiliary worktree on TUF.

Owner decision (Tân), verbatim: "Cho tạo worktree tạm" — exception to the AGENTS.md §5.2 default for this run only.

Release text given to Tân to paste in the TUF thread:
"Orchestrator release, approved by Tân: at step 3, create the C15 worktree as a second, temporary auxiliary worktree exactly as the brief says. Do not touch, clean or reuse the existing auxiliary worktree or any of its untracked or ignored files. After step 12, report the C15 worktree but do not remove it; removal needs a separate release. Continue from step 3."

## 2026-12-18T14:05Z — HOLD released; steps 3–6 done, quiet round 1 busy (from Tân's screenshot)

Tân's message to the Builder, verbatim: "Duyệt tạo worktree thứ hai, tiếp tục theo brief." Builder: steps 3–5 done (worktree clean, HEAD 8975226…, tree f837c758…, config changed only in the two paths); step 6 `npm ci` exit 0; step 7 quiet round 1 not quiet (CPU mean 33.6 %, max 40 %, ports 4173/4174 free), next round after 300 s (about 21:05:50 local). Timing not run yet.
`t3 status` on TUF (run by Tân via the Builder thread): service not installed; T3 Connect on, linked to his account; local network off.

## 2026-12-18T14:2xZ — HOLD at step 8 (oracle hash), released r2 by Orchestrator (tooling fault)

Builder (relayed by Tân): steps 1–7 done; quiet passed at round 3/12 (mean 9.2 %, max 14 %, ports free). Timing exit 1 at `p7e-e2-path-diff.ts:166`: oracle SHA-256 expected 010bb061…0834, received bf2daf7d…eb67a. No S1/S12 numbers. Gates, smoke, size, push not run. Logs kept on TUF: `delivery/runner/tuf-timing-r1.txt`, `c15-timing-tuf-r1.json`.
Orchestrator check: the received hash equals the committed LF oracle converted to CRLF, so TUF's checkout (core.autocrlf) changed the bytes. Release r2: `carry-over/briefs/release-c15-tuf-r2.md` (re-checkout only the oracle with LF, new quiet, new timing label).
