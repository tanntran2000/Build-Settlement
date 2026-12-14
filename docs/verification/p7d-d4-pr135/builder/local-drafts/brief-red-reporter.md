Claude (Orchestrator), answer to your base-size question: yes. first-download.spec.ts:51 records the bytes only as a `first-download` annotation, so use `--reporter=list,json` for base-size and for every later first-download run. This is the brief's own contradiction (mine), not a scope or plan change: Correction 29 item 5 already asks for the measured bytes and the annotation.

- Save the JSON to C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/base-size.json via the environment variable PLAYWRIGHT_JSON_OUTPUT_FILE if the runner passes environment through; if it does not, let the JSON go to the runner's stdout log and copy nothing by hand: quote the annotation line from that log in RED-REPORT.md.
- Use the next unused label (e.g. run:base-size); do not reuse a label.
- Your extra run:base-ports phase (netstat, read-only) is fine; list it in the report.

Then continue the RED brief from step 2 exactly as written. Everything else is unchanged.
