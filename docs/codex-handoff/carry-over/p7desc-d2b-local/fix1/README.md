# D2b Fix-1 delivery

Start with REPORT.md, then EVIDENCE-SUMMARY.json and runner/fix1-push-inner.txt. The report describes the pushed head and pending cloud guard campaign.

RED.patch is the tests-only delta from 0c57d0d6; FIX1.patch is the entire two-file Fix-1 delta from that base; FINAL.patch is the complete D2b delta from main base 3e628b3e. All patches omit author metadata. The released patches and briefs are saved byte-exact from their pinned git objects. Product differences from the released Fix-1 draft: none.

The unchanged shared haven-run.cjs and its config are included. Logs under runner/ retain commands, head/tree, UTC times, stdout/stderr and real exit codes. Outer run phases preserve the built-in gates, CI smoke and push verification. No local 500-seed guard campaign was started, per r2a. guard-bot/STATUS.json records the cloud handoff without a PASS claim.

SHA256SUMS.txt uses lowercase SHA256, two spaces, then plain forward-slash relative paths. fix1-package.cjs reads the manifest back and checks every listed file before successful exit. It excludes itself as a manifest target (SHA256SUMS.txt) and the still-active finalization transcript runner/fix1-package.txt. That transcript contains only runner metadata, package totals and exit status. Its exit 0 is the final verification record. All other files, including the packaging script, are covered. Every delivered file and the total delivery are below 5 MB. There is no trace.zip or email address. Earlier delivery folders stay unchanged.
