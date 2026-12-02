const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { stripVTControlCharacters } = require('node:util');
const d = 'C:/Users/Admin/.t3/local-drafts/deps-02/delivery';
const tested = JSON.parse(fs.readFileSync(path.join(d, 'tested-head.json'), 'utf8'));
const read = name => fs.readFileSync(path.join(d, name), 'utf8');
const write = (name, data) => fs.writeFileSync(path.join(d, name), data, 'utf8');
const gates = stripVTControlCharacters(read('gates.txt'));
const smoke = stripVTControlCharacters(read('smoke.txt'));
const push = read('push.txt');
assert(!fs.existsSync(path.join(d, 'HOLD.txt')), 'Existing HOLD');
for (const [name, data] of [['gates', gates], ['smoke', smoke], ['push', push]]) {
  assert(data.startsWith(`HEAD: ${tested.head}\nTree: ${tested.tree}\n`), 'Exact head and tree: ' + name);
  assert(data.includes('Phase completed: ' + name), 'Phase complete: ' + name);
}
const expectedCommands = ['git diff --check origin/main...HEAD', 'npm run lint', 'npm run typecheck', 'npm run check:architecture', 'npm run test:architecture', 'npm test', 'npm run build'];
const commands = [...gates.matchAll(/^Command: (.+)$/gm)].map(m => m[1]);
assert.deepEqual(commands, expectedCommands, 'Seven gates in exact order');
assert.deepEqual([...gates.matchAll(/^Exit code: (.+)$/gm)].map(m => m[1]), ['0', '0', '0', '0', '0', '0', '0']);
assert(smoke.includes('Environment: CI=1') && /^Exit code: 0$/m.test(smoke));
const totals = smoke.split(/\r?\n/).filter(line => /^\s*\d+ (passed|failed|flaky|skipped|did not run|interrupted|timed out)\b/.test(line)).map(line => line.trim());
assert(totals.some(line => /^\d+ passed\b/.test(line)), 'Smoke pass total present');
assert(!totals.some(line => /^\d+ (failed|flaky|interrupted|timed out)\b/.test(line)), 'No smoke failures or flaky results');
const totalText = totals.join('; ');
let md = read('README.md');
md = md.replace('Status: verification in progress. This is the Builder handoff for WP steps 0–4.', 'Status: Builder WP steps 0–4 completed. The regular push was verified against the tested head.');
md = md.replace('raw API JSON confirmed explicit null values.', 'raw API JSON confirmed explicit null values. The raw responses in preflight.txt are projected to ghsa_id and withdrawn_at, omitting public contributor profile data and advisory descriptions under AGENTS.md §6.6. Full gate, audit and smoke output is preserved.');
md = md.replace('Gate results, unit/smoke totals, final push verification, and evidence hashes will be completed after the active verification finishes.', `Quiet-machine sample 2 before smoke (\`quiet-02.json\`, \`quiet-02.txt\`): CPU 5%, 0%, 11%, 0%, 0%; mean 3.2%, maximum 11%; ports 4173 and 4174 free. Both quiet records passed immediately, so the five-minute wait/recheck and 60-minute HOLD limit were not invoked.\n\n| Gate | Command | Exit |\n| --- | --- | --- |\n${expectedCommands.map((command, i) => `| ${i + 1} | \`${command}\` | 0 |`).join('\n')}\n| Full smoke | \`CI=1 npm run test:smoke\` | 0 |\n\nUnit: **177 files passed; 3,701 tests passed**, no failures. Architecture: **154 passed**, 0 failed, 0 skipped.\nFull smoke: **${totalText}**. The unabridged result is in \`smoke.txt\`; the smoke command includes the repository's normal regression prebuild.\nNo commands or tests were rerun.\n\nRegular push: \`git push -u origin chore/deps-02-minimatch\` exited 0. \`git ls-remote --heads origin chore/deps-02-minimatch\` exited 0 and confirmed \`${tested.head}\`. The original \`feat/mansion-furniture\` branch remains at \`11f68138d4a0985565c35b30d129e5c272d455c7\`; the worktree is clean. No PR was opened. See \`push.txt\`.\n\nAll delivery files are UTF-8. \`SHA256SUMS.txt\` uses LF and covers every delivery file except itself. It was verified against the delivered bytes. The runner and binding WP are included as \`builder-runner.cjs\` and \`binding-wp.md\`.`);
assert(md.includes('Owner (Tân), verbatim: "Duyệt cách A".'), 'Owner quote preserved');
write('README.md', md);
write('results-summary.txt', `HEAD: ${tested.head}\nTree: ${tested.tree}\nBase: ${tested.base}\nBuilder: Codex\nUTC: ${new Date().toISOString()}\nGates 1-7 exits: 0, 0, 0, 0, 0, 0, 0\nArchitecture: 154 passed, 0 failed, 0 skipped\nUnit: 177 files passed; 3701 tests passed\nFull CI=1 smoke: ${totalText}; exit 0\nAudit: found 0 vulnerabilities; exit 0\nPush and ls-remote: exit 0; remote head equals tested head\nReruns: none\nOwner (Tân), verbatim: "Duyệt cách A".\n`);
const files = fs.readdirSync(d).filter(name => name !== 'SHA256SUMS.txt').sort();
const decoder = new TextDecoder('utf-8', { fatal: true });
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
for (const name of files) {
  const bytes = fs.readFileSync(path.join(d, name));
  const text = decoder.decode(bytes);
  assert(!text.includes('\uFFFD'), 'No replacement character: ' + name);
}
write('SHA256SUMS.txt', files.map(name => hash(fs.readFileSync(path.join(d, name))) + '  ' + name + '\n').join(''));
const sums = read('SHA256SUMS.txt');
assert(!sums.includes('\r'), 'SHA256SUMS uses LF');
for (const line of sums.trimEnd().split('\n')) {
  const [digest, name] = line.split('  ');
  assert.equal(hash(fs.readFileSync(path.join(d, name))), digest, 'Hash verification: ' + name);
}
assert.equal(sums.trimEnd().split('\n').length, files.length, 'Manifest covers every file except itself');
console.log(JSON.stringify({ head: tested.head, tree: tested.tree, smoke: totalText, filesCovered: files.length, utf8: 'verified', sha256sums: 'all hashes verified; LF; complete coverage', evidence: d }, null, 2));
