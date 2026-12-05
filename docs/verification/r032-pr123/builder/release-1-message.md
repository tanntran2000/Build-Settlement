[Claude → Builder] R-032 HOLD 1 release.

Owner (Tân), verbatim, 2026-12-06: "Duyệt chạy lại".

Stopping was right. I checked: the worktree is unchanged (clean, detached at 73694fd), no branch, nothing pushed. I moved delivery/runner/HOLD.txt to HOLD-1.txt. Keep it and record HOLD 1 and this release in README.md.

Start again from the top of the brief, in this order:
1. Read the WP local copy and check its SHA-256 (743641d8df01a7d710c4aa94296c289916cb868c1e905a827349040b65d3b073).
2. Check the runner SHA-256 (e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9) and the patch SHA-256, with a plain hash command, not the runner.
3. Then the brief's steps 1–5 exactly. Every runner call has the form `RUN <kind>:<label> ...`; the first one is `RUN run:fetch -- git fetch origin`. Never call RUN without a phase. None of the brief's labels has been used yet.

Inspect only with plain file reads, `git` commands and the runner. Any failure, including your own command or tool error, is a new HOLD: write delivery/runner/HOLD.txt, stop, report. No further attempt.

Reply as the brief asks.
