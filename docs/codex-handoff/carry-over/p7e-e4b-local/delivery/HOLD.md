# Resolved HOLD — Correction 20

Owner release 1129fe6061e3178d5f8486d7470a327bc66df6eb approved household.spec.ts. The exact selector correction is committed as fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee. Final gates passed 7/7, full smoke 604/604 (Household 2/2), first-download 11/11 at 209,860 B gzip, and regular push verified the remote head. Current results: GREEN-REPORT.md and GREEN-RESULTS.json. The old marker is archived at runner/released/HOLD-e4b-household-pin.txt; no active HOLD remains.

The original diagnosis below is historical. An unchanged copy is in green-hold-1/HOLD.md.

## Original HOLD

Commit842508078ba206e87de5aec9be54e92ac123bb75;treec606efe23869160dcf1daeeda490708337382f0e. Worktree clean. No push.

Location:tests/e2e/household.spec.ts:37:63, renewal keyboard case at1280/1600.
Cause:non-exact History name matches Body history and History; strict mode rejects the locator. Step0 missed this pin. The file is outside the current allowlist; no assertion or product edit was made after the failure.

```text
Error: expect(locator).toBeFocused() failed

Locator: getByTestId('npc-sheet').getByRole('tab', { name: 'History' })
Expected: focused
Error: strict mode violation: getByTestId('npc-sheet').getByRole('tab', { name: 'History' }) resolved to 2 elements:
    1) Body history, c1-tab-4, aria-selected="false", tabindex="-1"
    2) History, c1-tab-5, aria-selected="true", tabindex="0"
```

Unabridged raw diagnostics and stack are preserved in smoke-hold/EXACT-FAILURES.txt, smoke-hold/FAILURES.json and both copied trace.zip files. The excerpt above condenses only the long DOM element attributes; it is not the byte-exact source. runner/e4b-smoke.txt preserves exact stdout/stderr and the runner HOLD stack.

Completed before this HOLD:typecheck0,lint0,focused unit56/56,focused browser138/138,gates7/7 (full unit4843/4843,architecture154/154). Diff15files,+574/-25;new component99lines.

Smoke registered604 cases. Its captured list contains276 completed results:274pass,2fail. It was stopped after the failures were observed;328 registered cases have no completed result, including any in-flight case. There is no final full-suite total or PASS. Stopping the owned CLI produced child exit4294967295; the shared runner exited1 and wrote HOLD.txt. SMOKE-STOP.json records the process identities and scoped cleanup. This cancellation exit is distinct from the two independently recorded test failures.

First-download measurement:NOT RUN. Push:NOT RUN. No PR. Both required1280 Body screenshots remain in delivery/. Every draft file must stay below5MB; oversized accepted-RED failure traces remain outside the draft at the paths in ACCEPTED-RED.json. No passing traces retained, no repository files deleted, no test or product repair/retry after HOLD.

Next action under two minutes:relay p7e-e4b/ for an owner release of the household.spec.ts selector pin and additional path; see MISSED-PIN.md. Do not remove runner/HOLD.txt or retry without that release.
