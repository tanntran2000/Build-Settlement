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

## 2026-12-18T14:33:49Z — Builder turn (relayed by T3 Claude on TUF)

T3 thread "Resolve E2a C15 Timing HOLD" (`14376e81-6f27-458e-85c1-09244c745991`), run 4, status completed. Final message, verbatim:

**HOLD tại bước 10/13; bước 1–9 đã xong.** Smoke thiếu Chromium headless shell `1255`: **2 passed, 552 failed**, exit `1`.

Oracle đã khôi phục đúng LF/hash. Quiet r2 đạt vòng **2/12**: CPU trung bình **9,8%**, tối đa **13%**, hai cổng trống.

[Timing r2](C:/Users/ADMIN/.t3/local-drafts/p7e-e2-tuf/delivery/runner/c15-timing-tuf-r2.json) đạt, exit `0`; đơn vị ms:

| Checkpoint | Median | p95 | Max | Cold |
|---|---:|---:|---:|---:|
| S1 | 22,674 | 25,512 | 27,543 | 48,583 |
| S12 | 29,208 | 31,684 | 34,601 | 34,670 |

`resultSha256`:

```text
S1:  3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e
S12: a4e10bbbfec6238687e0f295a13e903793a651738bf48458bdc1b61a232592e3
```

**7/7 gates exit `0`**, gồm **4.532 unit tests** và **154 architecture tests**. HEAD vẫn là `8975226fd3f960b596375a576acec263fcd46045`; worktree sạch.

[Log smoke đầy đủ](C:/Users/ADMIN/.t3/local-drafts/p7e-e2-tuf/delivery/runner/tuf-smoke.txt) và HOLD đã giữ lại. Size, push và evidence branch chưa chạy. Giữ nguyên các worktree; thu hồi `0 B`.

**Tiếp theo (<2 phút):** chuyển log smoke cho Orchestrator để release việc cài browser và rerun. [Release r2, mục 6](C:/Users/ADMIN/.t3/local-drafts/p7e-e2-tuf/delivery/runner/release-c15-tuf-r2.md) yêu cầu: “Any further failure, for any reason: HOLD and stop. No second repair.”
