# Dependabot PR #122 HOLD 1 (2026-12-06, Astra round 1)

- Astra 6.2 high, thread mcp:f8cd8de8-4918-48a6-86c6-27f1e50674d8, verdict FAIL (file astra-review/astra-round1.md, SHA-256 64fd10089d7437ec0cbaf83e08673d4cb045dd7269548be8f173c6b7d2ca48eb).
- The only P1: the non-required `claude-review` check (run 47545018415) did not fail only for the missing secret, as DEPS-03 WP "Known, not fixed here" says. Its log (checked by Claude) shows `Secret source: Dependabot`, `claude_code_oauth_token: ""`, then at 16:57:58Z: `Action failed with error: Workflow initiated by non-human actor: dependabot (type: Bot). Add bot to allowed_bots list or use '*' to allow all bots.` exit 1. The bot refusal comes before authentication.
- No P2. The dependency diff passed scope (3 files, 6 direct bumps, all registry + SRI, no new install scripts) and compatibility review. Required quality-gate run 47545018362: audit 0, 3,719 unit, 473 smoke.
- Under D5 any failure is a HOLD for the owner. Nothing was changed; Tester not started (machine busy with R-032 Builder).

## Release (2026-12-06)

Owner (Tân), verbatim: "Ghi nhận, đi tiếp". Decision: record the corrected claude-review cause (bot refusal before the empty secret) in the evidence and continue #122 (Tester, evidence, G5). Fixing claude-review for Dependabot PRs is a separate later owner decision (needs a `.github/` edit).
