P7-C C2 Builder: release of Step 0 HOLD 2 (command line too long). Still Task C2.0 Step 0 only: read-only, no product or test edit, no commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-09: "Ghi từng phần + 1 lần thử lại (Recommended)". The option he chose reads: the Builder writes the packet in small parts, each command under about 8 KB; new rule: a tool error of your own that changed no file may be retried once by a different method (smaller, or checked first); a second failure, or an error that changed a file, is still a HOLD.

1. Claude kept your HOLD 2 packet as STEP0-HOLD-2-record.md and the HOLD 1 packet as STEP0-HOLD-1-partial.md. Do not edit either copy.
2. Write rule: build each evidence file in parts (create, then append section by section), every command under about 8 KB. Check every path exists before reading it.
3. Retry rule (above): one retry by a different method only for an own error that changed no file; record each retry (command, error, retry) in the packet.
4. Finish every open item of brief-step0.md: §6 cross-step matrix (include the pairs you found: request expiry before the Mansion light-role 80 check and the Bedroom +1; lazy work Stress before the P7-A exhaustion and P7-B stress-hit/term gate), §13 byte inventory before → after, §14 files outside the PR C2 allowlist with reasons (mansion-command.ts, item-command.ts, character-life-observation.ts and any other), §15 exact RED tests with predicted failures on 95b4a54 (Correction 4 item 1 case included), and a re-check of §1–§12.
5. Then HOLD once: STEP0-HOLD.md as the complete packet (it may include the HOLD 1 and HOLD 2 findings; owner decisions in one numbered section at the top with options and your recommendation), STEP0-byte-inventory.json complete, README.md, SHA256SUMS.txt (LF; every file except itself and launcher-held builder-*-reply.txt files, listed as UNHASHED).
6. Reply with model and effort, a short summary and the path.
