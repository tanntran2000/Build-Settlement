# Resolved missed History selector pin — Correction 20

The owner approved the additional path, and the released byte-exact script added exact: true in commit fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee. Both Household cases passed in the final 604/604 smoke; gates, first-download measurement and regular push passed. See GREEN-REPORT.md. The original proposal below is historical; its unchanged copy is in green-hold-1/MISSED-PIN.md.

## Original diagnosis and proposal

Base:a098d4d962e27c52c590fdae30a208ff6441e96b.
Candidate:842508078ba206e87de5aec9be54e92ac123bb75;tree:c606efe23869160dcf1daeeda490708337382f0e.
Path:tests/e2e/household.spec.ts:37:63.

The Step0 protected-pin inventory missed this selector collision. The approved final tab name Body history also matches Playwright's existing non-exact name:'History' locator. The saved trace shows the actual History tab selected/focused, but the assertion's locator resolves to two elements before it can check focus. Both1280 and1600 renewal cases fail at the same assertion.

Current unchanged source:

```ts
await expect(sheet.getByRole('tab', { name: 'History' })).toBeFocused();
```

Proposed owner-released correction, **not applied**:

```ts
await expect(sheet.getByRole('tab', { name: 'History', exact: true })).toBeFocused();
```

The expected focus behavior and threshold remain identical. No product workaround is proposed.

The GREEN brief2d2877dc Step2 says: **"Any need for a path outside the 15 is a HOLD."** It also freezes the accepted RED files and requires a release for a test edit. household.spec.ts is outside both the accepted15-path subset and Correction19's21-path union. It was not edited. Owner authorization/new release is needed for this additional path and selector pin before any repair or retry.

Exact errors:smoke-hold/EXACT-FAILURES.txt and smoke-hold/FAILURES.json. Full interrupted command output:runner/e4b-smoke.txt; active stop marker:runner/HOLD.txt. The run was stopped after observing these failures; no first-download step or push followed.
