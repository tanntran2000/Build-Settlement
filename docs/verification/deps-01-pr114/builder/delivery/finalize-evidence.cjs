const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const dir = __dirname;
const advisoryFile = path.join(dir, 'advisory.json.txt');
const advisoryText = fs.readFileSync(advisoryFile, 'utf8');
const advisory = JSON.parse(advisoryText.split('\n').find(line => line.startsWith('{')));
const selected = Object.fromEntries(['ghsa_id', 'html_url', 'summary', 'severity', 'published_at', 'updated_at', 'withdrawn_at', 'vulnerabilities'].map(key => [key, advisory[key]]));
fs.writeFileSync(advisoryFile, advisoryText.slice(0, advisoryText.indexOf('\n{')) + '\n\nExtracted advisory fields; unrelated credits and profile metadata omitted.\n' + JSON.stringify(selected, null, 2) + '\n\nEXIT CODE: 0 (original gh api retrieval)\n', 'utf8');
const readme = `# DEPS-01 Builder delivery — HOLD

Owner (Tân), verbatim: "Mở PR deps riêng".

Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32.
Verified local WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

- Builder: Codex; no delegated review or tester started.
- Date: 2026-12-01 UTC.
- Base: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9.
- Base tree: 2809ad0ecab5d01de194ce1ee618cc97c5558f07.
- Branch: chore/deps-01-cross-spawn.
- Current local HEAD: 829e7efd2e4663736738d94d6421e3179e60b978.
- Current local tree: 26e1b321bdf2def417a3ea5a06abbbde59965eff.
- Actual commit subject: chore(deps):
- PR: none opened. Branch push: not attempted.

The commit step failed the scope and commit-message requirements. The Windows command wrapper received a truncated commit command (see commit.txt). The Builder's explicit core.autocrlf=false override recorded CRLF line endings across package-lock.json. Git reports 4,137 additions and 4,137 deletions, rather than the permitted three replacements. The dependency update's pre-commit diff was correct. With end-of-line whitespace ignored, the committed diff is still three additions and three deletions, but the actual committed diff is outside the binding scope. This is HOLD, not a passing delivery.

The WP says: "If the advisory was withdrawn, or the produced diff is not exactly the three lines above, stop and HOLD." It also says: "Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt." No amend, repair, retry, gates, smoke, build or push followed the detected failure. Only read-only failure inspection and local evidence recording followed.

| Step | Result | Exit / evidence |
| --- | --- | --- |
| WP identity / initial clean tree | Verified | initial-state.txt |
| Advisory withdrawal check | Active, withdrawn_at null | 0; advisory-withdrawn.txt, advisory.json.txt |
| Fetch / exact origin/main / new branch | Verified | 0; fetch.txt, switch-branch.txt |
| npm update cross-spawn --package-lock-only --ignore-scripts | Succeeded | 0; lockfile-update.txt |
| Pre-commit scope validation | Exactly three replacements; all package.json files unchanged | 0; diff.txt, post-ci-diff.txt |
| npm ci | Succeeded; 190 packages added, 196 audited | 0; npm-ci.txt |
| npm audit --audit-level=moderate | found 0 vulnerabilities | 0; audit.txt |
| Commit | Git exited 0, but wrong subject and 4,137-line replacement violate WP | HOLD; commit.txt, HOLD.txt |
| Quiet-machine record | Not run after HOLD | No samples or port assertion |
| Gate 1: git diff --check origin/main...HEAD | Not run | No exit code |
| Gate 2: npm run lint | Not run | No exit code |
| Gate 3: npm run typecheck | Not run | No exit code |
| Gate 4: npm run check:architecture | Not run | No exit code |
| Gate 5: npm run test:architecture | Not run | No exit code |
| Gate 6: npm test | Not run | No exit code; unit total unavailable |
| Gate 7: npm run build | Not run | No exit code; bundle comparison unavailable |
| Full CI=1 npm run test:smoke | Not run | No exit code; smoke total unavailable |
| Push | Not attempted | No exit code |

No tests were run or re-run. No claim that the bundle is unchanged can be made from a build output, because the build was not reached. npm ci emitted an esbuild install-script approval warning while exiting 0; full output is preserved without changing approvals.

Scope evidence:

- diff.txt: pre-commit complete allowed three-line diff, with HEAD and tree at the top.
- committed-diff.txt: complete actual committed diff, including the line-ending change, with current HEAD and tree at the top.
- committed-diff-ignore-eol.txt: diagnostic view showing the three semantic replacements; this does not override the actual diff or HOLD.
- HOLD.txt: observed commit statistics, branch status and unchanged feat/mansion-furniture ref.
- gates-and-smoke.txt: explicit unexecuted status for every remaining validation command.

The feature branch remains at 4f0c3935e365ab8d3f4ab607bb9719e170807fc7. The assigned worktree is retained on the dependency branch with its failed local commit and a clean working tree for owner review. No new worktree or clone was created. Storage reclaimed: 0 bytes.

These are local failure records, not G5 evidence. The orchestrator's later independent testing, review and evidence-in-git steps were not started. SHA256SUMS.txt contains LF-terminated SHA-256 entries for every delivery file except itself.
`;
fs.writeFileSync(path.join(dir, 'README.md'), readme, 'utf8');
const decoded = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
for (const text of ['Tân', 'Mở PR deps riêng', '—', '→']) {
  if (text === '→') continue;
  if (!decoded.includes(text)) throw new Error('UTF-8 verification failed for ' + text);
}
const files = fs.readdirSync(dir).filter(name => name !== 'SHA256SUMS.txt').sort();
let sums = '';
for (const name of files) {
  const data = fs.readFileSync(path.join(dir, name));
  if (!data.equals(Buffer.from(data.toString('utf8'), 'utf8'))) throw new Error('Invalid UTF-8: ' + name);
  sums += crypto.createHash('sha256').update(data).digest('hex') + '  ' + name + '\n';
}
fs.writeFileSync(path.join(dir, 'SHA256SUMS.txt'), sums, 'utf8');
if (fs.readFileSync(path.join(dir, 'SHA256SUMS.txt')).includes(13)) throw new Error('SHA256SUMS must use LF');
for (const line of sums.trim().split('\n')) {
  const [expected, name] = line.split('  ');
  const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex');
  if (actual !== expected) throw new Error('Checksum mismatch: ' + name);
}
console.log('Recorded HOLD README; UTF-8 owner quote verified; LF SHA256SUMS.txt verified for ' + files.length + ' files.');
