const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = '7fb69833105a69a6965524c606439101d90bd6fd';
const dir = __dirname;
const git = args => {
  const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  if (r.status !== 0) throw Error(r.stderr || r.error?.message); return r.stdout.trim();
};
const write = (file, value) => fs.writeFileSync(path.join(dir, file), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', 'utf8');
const mode = process.argv[2];
if (mode === 'snapshot') {
  for (const [source, target] of [['report.md', 'fix1b-prior-report.md'], ['SHA256SUMS.txt', 'fix1b-prior-SHA256SUMS.txt']])
    fs.copyFileSync(path.join(dir, source), path.join(dir, target), fs.constants.COPYFILE_EXCL);
  write('fix1b-brief.md', git(['show', '70322adeb78ab6d899810778249141249c070849:docs/codex-handoff/carry-over/briefs/p6c-c4-fix1b-tuf.md']) + '\n');
  console.log('Preserved prior fix-1 report and checksums; saved pinned fix-1b brief.');
} else if (mode === 'audit') {
  const allowed = ['packages/ui/src/DrugStorePanel.svelte', 'tests/e2e/npc-items.spec.ts'];
  const changed = git(['diff', '--name-only', base]).split('\n').filter(Boolean);
  const diff = git(['diff', '--binary', base]);
  const product = git(['diff', '--numstat', base, '--', allowed[0]]);
  const testDiff = git(['diff', base, '--', allowed[1]]);
  const oldTestLinesRemoved = testDiff.split('\n').filter(line => line.startsWith('-') && !line.startsWith('---'));
  const patterns = [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g, /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{30,})\b/g, /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g];
  const patternHits = patterns.map(pattern => [...diff.matchAll(pattern)].length);
  const result = { utc: new Date().toISOString(), base, head: git(['rev-parse', 'HEAD']), candidateTree: git(['write-tree']), changed, productNumstat: product, oldTestLinesRemoved, mainTestEntry: git(['ls-tree', 'origin/main', '--', allowed[1]]), patternHits };
  result.passed = changed.length === 2 && changed.every(file => allowed.includes(file)) && product === '1\t1\t' + allowed[0] && !oldTestLinesRemoved.length && !result.mainTestEntry && patternHits.every(count => count === 0);
  write('fix1b-scope-secret-scan.json', result); write('fix1b-candidate.patch', diff + '\n'); console.log(JSON.stringify(result, null, 2)); process.exitCode = result.passed ? 0 : 1;
} else if (mode === 'hold') {
  const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']), status = git(['status', '--porcelain=v1']);
  const logs = ['fix1b-gate-1', 'fix1b-gate-1-candidate', ...Array.from({ length: 6 }, (_, i) => `fix1b-gate-${i + 2}`)];
  write('fix1b-gates-1-7.txt', logs.map(name => fs.readFileSync(path.join(dir, name + '.txt'), 'utf8')).join('\n'));
  const proof = { utc: new Date().toISOString(), status: 'HOLD', reason: 'Push failed with exit 128: Recv failure: Connection was reset', base, head, tree, clean: !status, localStatus: status, remoteStatus: 'Not verified after failed push; no retry or extra network diagnostic', testsCommit: git(['rev-parse', 'HEAD^']), testsTree: git(['rev-parse', 'HEAD~1^{tree}']), red: '2 failed at the exact expected Sold description, exit 1', gates: '1-7 passed, exit 0 each; architecture 154; unit 5734 in 239 files', green: 'npc-items only, --trace off, 31 passed, exit 0', nextAction: 'Relay release to retry only the same push command, then verify remote head and seal delivery' };
  write('fix1b-hold-state.json', proof);
  let report = fs.readFileSync(path.join(dir, 'report.md'), 'utf8');
  report = report.replace('# P6-C C4 fix-1 execution ledger', '# P6-C C4 fix-1 and fix-1b execution ledger');
  report = report.replace('Current status: BUILDER_COMPLETE.', `Current status: HOLD for fix-1b after push exit 128. Local product commit ${head}, tree ${tree}. Tests and gates passed; remote head not verified after the failed push. Earlier fix-1 completion follows.`);
  const budget = JSON.parse(fs.readFileSync(path.join(dir, 'fix1b-first-download.json'), 'utf8'));
  report += `\n## Fix-1b HOLD packet: push connection reset\n\nAuthority: Tân, “Duyệt sửa 6 lỗi C4”, Correction 11 at eed90b3bb5158751956c5600e83e644ca2ee27d3. Brief: 70322adeb78ab6d899810778249141249c070849, saved in fix1b-brief.md. Same initially clean p6c-c1 worktree and feat/p6c-c4 branch at ${base}, tree f4054953c706d1f3f121b53da93155c8246d33fa, equal to origin. No new worktree or dependency installation. The user's local delivery path takes precedence over the brief's relay destination.\n\nC4_E16 starts with 23 Money and 4 held. It buys seed-42 Maiden Pearl for 15, requires its accessible description to equal exactly “Sold”, requires the 40-Money shelf offer to retain exactly “Not enough Money. 4 Money is held until the robbery is answered.”, checks 8 Money remaining with 4 still held, and compares the entire exported state with one real BUY_SHELF dispatch. No existing assertion changed.\n\nRED: normal production build exit 0, then one browser run with -g C4_E16 and --trace off. Both desktop widths failed at the exact Sold description: received “Sold 4 Money is held until the robbery is answered.” Purchase/remaining-offer count passed first. Measured 2 failed / 0 passed, exit 1 (fix1b-red-browser.txt). No product edit preceded RED. Test commit ${proof.testsCommit}, tree ${proof.testsTree}. No test/helper correction needed.\n\nProduct change: exactly one line in DrugStorePanel.svelte, excluding good.reason === Sold from heldNote. Product commit ${head}, tree ${tree}. Scope audit passed: exactly two allowed files, one product line replaced, no removed old test lines, no main test entry and no secret/email-pattern hits. See fix1b-candidate.patch and fix1b-scope-secret-scan.json.\n\nGates 1–7 ran in order, exit 0 each; architecture 154/154; unit 5,734/5,734 in 239 files. Gate 7 built the normal UI. One GREEN run of npc-items.spec.ts only, --trace off: 31/31, exit 0, including C4_E16 at 1280 and 1600 px (fix1b-green-browser.txt). First download ${budget.gzipBytes.toLocaleString('en-US')} B gzip < 250,000 B, unchanged measurement method. Existing chunk-size and NO_COLOR warnings only. No product failure after the change. No full smoke.\n\nImmediately after the product commit, the authorized command “git push origin feat/p6c-c4” failed: “fatal: unable to access 'https://github.com/tanntran2000/Build-Settlement.git/': Recv failure: Connection was reset”, exit 128 (fix1b-push.txt). No retry or extra network diagnostic. Local worktree clean. Remote head is not claimed. The candidate tree recorded in all gates and the GREEN browser run is ${tree}, equal to the committed tree. Existing PR #163 registration in T3 metadata only returned alreadyLinked=true; no GitHub PR edit or merge.\n\nHOLD question to Tân: “Tân duyệt chạy lại đúng lệnh git push origin feat/p6c-c4, rồi xác minh remote và niêm phong packet, được không?” No code, test, value or threshold change is requested. Preserve both commits and all evidence. Prior fix-1 report/checksum snapshots and original HOLD artifacts remain intact; all new artifacts use fix1b names. Retained the assigned auxiliary worktree for the pending push/review. Storage reclaimed: 0 B.\n`;
  write('report.md', report);
  const files = [];
  function visit(relative = '') { for (const entry of fs.readdirSync(path.join(dir, relative), { withFileTypes: true })) { const next = path.join(relative, entry.name); if (entry.isDirectory()) visit(next); else if (next !== 'SHA256SUMS.txt') files.push(next.replaceAll('\\', '/')); } }
  visit(); files.sort();
  write('SHA256SUMS.txt', files.map(file => createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex') + '  ' + file).join('\n') + '\n');
  for (const line of fs.readFileSync(path.join(dir, 'SHA256SUMS.txt'), 'utf8').trim().split('\n')) if (createHash('sha256').update(fs.readFileSync(path.join(dir, line.slice(66)))).digest('hex') !== line.slice(0, 64)) throw Error('Checksum mismatch.');
  console.log(JSON.stringify({ ...proof, verifiedFiles: files.length }, null, 2));
} else if (mode === 'seal') {
  const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
  const gated = JSON.parse(fs.readFileSync(path.join(dir, 'fix1b-gate-2.txt'), 'utf8').split('\n}\n')[0] + '\n}').indexTree;
  const remoteHead = git(['ls-remote', 'origin', 'refs/heads/feat/p6c-c4']).split(/\s/)[0], clean = !git(['status', '--porcelain=v1']);
  if (!clean || head !== remoteHead || tree !== gated) throw Error('Post-push head, tree or clean-worktree check failed.');
  const logNames = ['fix1b-gate-1', 'fix1b-gate-1-candidate', ...Array.from({ length: 6 }, (_, i) => `fix1b-gate-${i + 2}`), 'fix1b-green-browser'];
  for (const name of logNames) if (!fs.readFileSync(path.join(dir, name + '.txt'), 'utf8').includes('"exitCode":0')) throw Error('Nonzero check: ' + name);
  const budget = JSON.parse(fs.readFileSync(path.join(dir, 'fix1b-first-download.json'), 'utf8')); if (!budget.passed) throw Error('Download budget failed.');
  write('fix1b-push-proof.json', { utc: new Date().toISOString(), base, head, tree, gatedCandidateTree: gated, remoteHead, clean });
  write('fix1b-gates-1-7.txt', logNames.filter(name => name !== 'fix1b-green-browser').map(name => fs.readFileSync(path.join(dir, name + '.txt'), 'utf8')).join('\n'));
  let report = fs.readFileSync(path.join(dir, 'report.md'), 'utf8');
  report = report.replace('# P6-C C4 fix-1 execution ledger', '# P6-C C4 fix-1 and fix-1b execution ledger');
  report = report.replace('Current status: BUILDER_COMPLETE.', `Current status: BUILDER_COMPLETE for fix-1b at ${head}, tree ${tree}, pushed to feat/p6c-c4. Earlier fix-1 result follows.`);
  report += `\n## Fix-1b: sold offer description\n\nAuthority: Tân, “Duyệt sửa 6 lỗi C4”, Correction 11 at eed90b3bb5158751956c5600e83e644ca2ee27d3; fix-1b brief at 70322adeb78ab6d899810778249141249c070849. Reused the same clean worktree on ${base}, tree f4054953c706d1f3f121b53da93155c8246d33fa, equal to origin. The user's local delivery path takes precedence over the brief's relay destination. No worktree or dependency installation.\n\nC4_E16 starts with 23 Money and 4 held, buys the seed-42 Maiden Pearl offer for 15, asserts 8 remaining and 4 still held, and compares the complete exported state with one real BUY_SHELF dispatch. It requires the bought button's accessible description to equal exactly “Sold”, while a 40-Money shelf offer keeps exactly “Not enough Money. 4 Money is held until the robbery is answered.” All pre-existing assertions remain unchanged.\n\nRED on the normal production build: 2 failed / 0 passed, one C4_E16 run at both desktop widths, exit 1 (fix1b-red-browser.txt). Both failed at the exact Sold description: received “Sold 4 Money is held until the robbery is answered.” Purchase and remaining-offer count passed first. No product edit preceded RED. No test/helper correction was needed.\n\nTests commit: ${git(['rev-parse', 'HEAD^'])}; tree ${git(['rev-parse', 'HEAD~1^{tree}'])}. Product changes exactly one line in DrugStorePanel.svelte: heldNote suppresses the held-Money note when good.reason is Sold. No new product file, no main assertion, and no other product change. Product commit: ${head}; tree ${tree}.\n\nGates 1–7 ran in order, all exit 0; architecture 154/154; full unit 5,734/5,734 in 239 files. Gate 7 made the normal UI production build. GREEN ran npc-items.spec.ts only with --trace off: 31/31, exit 0; C4_E16 passed at 1280 and 1600 px. No full smoke. Existing normal-build chunk-size warning remained; no threshold was changed. First application download: ${budget.gzipBytes.toLocaleString('en-US')} B gzip < 250,000 B, same measurement method and raw artifacts as fix-1.\n\nScope/secret audit passed: exactly the two authorized paths, one product line replaced, no removed existing test lines, no main test entry, no secret/email-pattern hits. The gated candidate tree equals the committed tree; origin head equals local head; worktree clean. Push immediately followed the product commit. Existing PR #163 was registered in T3 metadata only; no GitHub PR action, merge, force, amend, stash, reset, clean or deletion. Old fix-1/HOLD artifacts remain intact, with all fix-1b run artifacts under new names. Retained the one assigned auxiliary worktree for review; storage reclaimed: 0 B. Exact-head independent review, Tester/full-smoke and evidence publication remain with the relay before G5.\n`;
  write('report.md', report);
  const files = [];
  function visit(relative = '') { for (const entry of fs.readdirSync(path.join(dir, relative), { withFileTypes: true })) { const next = path.join(relative, entry.name); if (entry.isDirectory()) visit(next); else if (next !== 'SHA256SUMS.txt') files.push(next.replaceAll('\\', '/')); } }
  visit(); files.sort();
  const sums = files.map(file => createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex') + '  ' + file);
  write('SHA256SUMS.txt', sums.join('\n') + '\n');
  for (const line of fs.readFileSync(path.join(dir, 'SHA256SUMS.txt'), 'utf8').trim().split('\n')) { const expected = line.slice(0, 64), file = line.slice(66); if (createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex') !== expected) throw Error('Checksum mismatch: ' + file); }
  console.log(JSON.stringify({ head, tree, remoteHead, clean, verifiedFiles: files.length }, null, 2));
} else throw Error('Unknown delivery action.');
