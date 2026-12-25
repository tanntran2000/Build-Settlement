const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const dir = __dirname;
const held = '5e9fe3c3f85dda4c16f73297af6d6eb100b901a3';
const testsHead = '93968921149956c91da7480d4b6c014c8256ac8e';
const git = args => {
  const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  if (r.status !== 0) throw Error(r.stderr || r.error?.message); return r.stdout.trim();
};
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const write = (file, value) => fs.writeFileSync(path.join(dir, file), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', 'utf8');
const meta = file => JSON.parse(read(file).split('\n}\n')[0] + '\n}');
function hashPacket() {
  const files = fs.readdirSync(dir, { withFileTypes: true }).map(entry => { if (!entry.isFile()) throw Error('Result folder in delivery: ' + entry.name); return entry.name; }).filter(file => file !== 'SHA256SUMS.txt').sort();
  write('SHA256SUMS.txt', files.map(file => createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex') + '  ' + file).join('\n') + '\n');
  for (const line of read('SHA256SUMS.txt').trim().split('\n')) if (createHash('sha256').update(fs.readFileSync(path.join(dir, line.slice(66)))).digest('hex') !== line.slice(0, 64)) throw Error('Checksum mismatch: ' + line.slice(66));
  return files.length;
}
const mode = process.argv[2];
if (mode === 'init') {
  const state = { utc: new Date().toISOString(), head: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), candidateTree: git(['write-tree']), status: git(['status', '--porcelain=v1', '--branch']) };
  write('resume-1-start-state.json', state);
  if (state.head !== testsHead || state.candidateTree !== held) throw Error('Resume starting head/tree differs from release.');
  fs.copyFileSync(path.join(dir, 'report.md'), path.join(dir, 'resume-1-prior-report.md'), fs.constants.COPYFILE_EXCL);
  fs.copyFileSync(path.join(dir, 'SHA256SUMS.txt'), path.join(dir, 'resume-1-prior-SHA256SUMS.txt'), fs.constants.COPYFILE_EXCL);
  const brief = git(['show', '0c810683219fa8d90465799191f8f5532d11faa4:docs/codex-handoff/carry-over/briefs/p6c-c4-fix2-resume-tuf.md']);
  const plan = git(['show', '9b089a4cdf8b30560e19b7a396ee3db7cb678e0a:docs/superpowers/plans/2026-12-24-p6c-adult-items.md']);
  write('resume-1-brief.md', brief + '\n'); write('resume-1-plan.md', plan + '\n');
  console.log(JSON.stringify(state, null, 2)); console.log(brief); console.log(plan.slice(plan.indexOf('### Correction 12')));
} else if (mode === 'audit') {
  const file = 'tests/e2e/npc-items.spec.ts', products = ['packages/ui/src/items-view.ts', 'packages/ui/src/npc-gift-view.ts'];
  const delta = git(['diff', '--binary', held]), changed = git(['diff', '--name-only', held]).split('\n').filter(Boolean);
  const removed = delta.split('\n').filter(line => line.startsWith('-') && !line.startsWith('---'));
  const added = delta.split('\n').filter(line => line.startsWith('+') && !line.startsWith('+++'));
  const oldLine = '-    expect(await exportLife(page)).toStrictEqual(loaded.next);';
  const newLine = '+    expect(await exportLife(page)).toStrictEqual(JSON.parse(JSON.stringify(loaded.next)));';
  const productDelta = git(['diff', held, '--', ...products]);
  const result = { utc: new Date().toISOString(), heldTree: held, candidateTree: git(['write-tree']), changed, removed, added, productDelta, passed: changed.length === 1 && changed[0] === file && removed.length === 1 && removed[0] === oldLine && added.length === 1 && added[0] === newLine && !productDelta };
  write('resume-1-scope.json', result); write('resume-1-delta.patch', delta + '\n'); console.log(JSON.stringify(result, null, 2)); process.exitCode = result.passed ? 0 : 1;
} else if (mode === 'seal') {
  const gates = ['resume-1-gate-1', 'resume-1-gate-1-candidate', ...Array.from({ length: 6 }, (_, i) => 'resume-1-gate-' + (i + 2))];
  for (const name of [...gates, 'resume-1-browser', 'resume-1-first-download', 'resume-1-scope', 'resume-1-scope-secret-scan']) if (!read(name + '.txt').includes('"exitCode":0')) throw Error('Nonzero check: ' + name);
  const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
  const gatedTree = meta('resume-1-gate-2.txt').indexTree, browserTree = meta('resume-1-browser.txt').indexTree;
  const remoteHead = git(['ls-remote', 'origin', 'refs/heads/feat/p6c-c4']).split(/\s/)[0], clean = !git(['status', '--porcelain=v1']);
  if (!clean || head !== remoteHead || tree !== gatedTree || tree !== browserTree || git(['rev-parse', 'HEAD^']) !== testsHead) throw Error('Committed, remote or tested state mismatch.');
  const unit = read('resume-1-gate-6.txt').match(/Tests\s+(\d+) passed/), browser = read('resume-1-browser.txt').match(/\n\s+(\d+) passed \(/), budget = JSON.parse(read('resume-1-first-download.json'));
  if (!unit || !browser || !budget.passed) throw Error('Result or measurement missing.');
  const proof = { utc: new Date().toISOString(), head, tree, gatedTree, browserTree, remoteHead, clean, testsHead, heldTree: held };
  write('resume-1-push-proof.json', proof); write('resume-1-gates-1-7.txt', gates.map(name => read(name + '.txt')).join('\n'));
  const history = read('resume-1-prior-report.md');
  write('report.md', `# P6-C C4 fix-2 execution ledger\n\nStatus: BUILDER_COMPLETE after the authorized resume. Product commit ${head}, tree ${tree}, pushed to feat/p6c-c4; remote head verified equal and worktree clean. Tests commit ${testsHead} was retained without amendment.\n\n## Resume authority and exact change\n\nTân, verbatim: “Duyệt sửa test C4_E17”, Correction 12.4 at 9b089a4cdf8b30560e19b7a396ee3db7cb678e0a, verified by the relay. Resume brief at 0c810683219fa8d90465799191f8f5532d11faa4. The relay's A/B question was withdrawn and was not used. Initial round-2 authority remains “Duyệt sửa lượt 2 C4”, Correction 12.\n\nResume began at the tests commit and staged tree ${held}. The relay measured the prior strict-equality failure: the prepared load's outside map contains objects without a prototype, while the exported state comes from JSON. The only repository edit in this resume is the approved C4_E17 line:\n\nexpect(await exportLife(page)).toStrictEqual(JSON.parse(JSON.stringify(loaded.next)));\n\nThe matcher and complete serialized state comparison remain strict. All shelf display assertions are unchanged. No product file or other assertion changed in the resume. resume-1-scope.json and resume-1-delta.patch prove this exact one-line delta; product files equal the held candidate and first product candidate. Original RED, both failed browser attempts and the HOLD packet remain intact below and under their original artifact names.\n\n## Final verification and delivery\n\nGates 1–7 ran in order on candidate tree ${tree}, all exit 0; architecture 154/154; full unit ${unit[1]}/${unit[1]} in 239 files. Gate 7 produced the normal production UI build. One authorized browser run of npc-items.spec.ts and items.spec.ts only, --trace off: ${browser[1]}/${browser[1]}, exit 0. C4_E17 passed at 1280 and 1600 px, including the whole JSON state comparison, empty-shelf message and absence of Sold rows. No full smoke. Existing chunk-size and NO_COLOR warnings only.\n\nFirst download ${budget.gzipBytes.toLocaleString('en-US')} B gzip < 250,000 B, using the unchanged C4 HTML/static-import/preload/linked-CSS response measurement. Raw HTML and per-response hashes are included. Initial two-file unit 21/21 and nine-file focused 356/356 are preserved from the identical product implementation; final full-unit run includes them.\n\nThe commit “fix(ui): two findings of TASK-47” includes the two approved product files and the accumulated E17 test-oracle correction. Tests commit and earlier history were not amended. Push followed immediately; see resume-1-push*.txt and resume-1-push-proof.json. Scope/secret scan passed: five authorized paths from the round-2 base, no main test assertion or unexpected old assertion removal, zero secret/email-pattern hits. The committed tree equals the final gated and browser-tested tree. Existing PR #163 registration was T3 metadata only; no GitHub PR edit, review, merge, force, amend, stash, reset, clean or deletion.\n\nAll new run artifacts use resume-1 names. This delivery is flat and contains no browser result folder; the final browser output is outside it at ../fix-2-browser-resume-1-results. Prior HOLD report and checksums were preserved before the resume. SHA256SUMS.txt covers every delivery file except itself. Retained the assigned p6c-c1 auxiliary worktree for relay review; storage reclaimed: 0 B. Exact-head independent review, Tester/full smoke and evidence publication remain with the relay before G5.\n\n## Original HOLD packet (preserved history)\n\n${history}`);
  console.log(JSON.stringify({ ...proof, unitTests: unit[1], browserTests: browser[1], verifiedFiles: hashPacket() }, null, 2));
} else throw Error('Unknown resume action.');
