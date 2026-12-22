'use strict';
const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'p7desc-d2a-r1-run.json'), 'utf8'));
const delivery = path.dirname(cfg.delivery), release = '7051af8c54aa1382ec7a925962e543c8c0cb190d';
function git(...args) {
  const r = cp.spawnSync('git', args, { cwd: cfg.worktree, windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  assert.equal(r.status, 0, r.stderr.toString('utf8')); return r.stdout;
}
function changed() {
  const rows = git('status', '--porcelain=v1', '-z', '--untracked-files=all').toString('utf8').split('\0').filter(Boolean);
  const paths = rows.map(row => row.slice(3)); assert(paths.every(file => cfg.allowlist.includes(file)), 'Outside allowlist: ' + paths.join(', '));
  return paths;
}
function snapshot(name) {
  assert(['RED', 'FINAL'].includes(name)); changed();
  const chunks = [git('diff', '--binary', cfg.base)];
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z').toString('utf8').split('\0').filter(Boolean);
  for (const file of untracked) {
    const r = cp.spawnSync('git', ['diff', '--no-index', '--binary', '--', '/dev/null', file], { cwd: cfg.worktree, windowsHide: true });
    assert.equal(r.status, 1, r.stderr.toString('utf8')); chunks.push(r.stdout);
  }
  fs.writeFileSync(path.join(delivery, name + '.patch'), Buffer.concat(chunks));
  console.log(name + '.patch saved; includes ' + untracked.length + ' untracked file(s).');
}
const mode = process.argv[2];
if (mode === 'fixture' || mode === 'product') {
  changed();
  assert.equal(git('rev-parse', 'HEAD').toString('utf8').trim(), cfg.base);
  assert.equal(git('branch', '--show-current').toString('utf8').trim(), cfg.branch);
  const filename = mode === 'fixture' ? 'd2a-tests-fixtures-r1.patch' : 'd2a-product-r1.patch';
  const patch = git('show', release + ':docs/codex-handoff/carry-over/p7desc-d2a-local/r1/' + filename);
  const files = [...patch.toString('utf8').matchAll(/^diff --git a\/(.*?) b\/.*$/gm)].map(row => row[1]);
  assert(files.length > 0 && files.every(file => cfg.allowlist.includes(file)), 'Patch outside allowlist');
  if (mode === 'fixture') assert.deepEqual(files, ['packages/simulation/src/__tests__/npc-body-week.test.ts']);
  else assert(files.every(file => !file.includes('__tests__') && !file.startsWith('tests/')));
  const formats = new Map(files.filter(file => fs.existsSync(path.join(cfg.worktree, file))).map(file => {
    const bytes = fs.readFileSync(path.join(cfg.worktree, file));
    return [file, { crlf: bytes.includes(Buffer.from('\r\n')), bom: bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191])) }];
  }));
  const patchPath = path.join(delivery, filename); fs.writeFileSync(patchPath, patch);
  git('apply', '--ignore-space-change', patchPath);
  for (const [file, format] of formats) {
    const filePath = path.join(cfg.worktree, file), raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
    const normalized = raw.replaceAll('\r\n', '\n');
    fs.writeFileSync(filePath, (format.bom ? '\uFEFF' : '') + (format.crlf ? normalized.replaceAll('\n', '\r\n') : normalized), 'utf8');
  }
  changed(); console.log('Applied ' + filename + ' to ' + files.length + ' allowlisted path(s), preserving existing BOM and EOL.');
} else if (mode === 'snapshot') snapshot(process.argv[3]);
else if (mode === 'red-check') {
  const text = fs.readFileSync(path.join(cfg.delivery, 'd2a-r1-red.txt'), 'utf8');
  assert(/Tests\s+50 failed\s*\|\s*275 passed\s*\(325\)/.test(text), 'RED totals differ from release');
  assert(text.includes('Phase completed: d2a-r1-red'), 'RED runner did not complete');
  console.log('Exactly 50 failed / 275 passed (325), matching release r1.'); snapshot('RED');
} else if (mode === 'review') {
  changed();
  const paths = git('diff', '--name-only', cfg.base).toString('utf8').trim().split('\n').filter(Boolean);
  const newFiles = git('ls-files', '--others', '--exclude-standard', '-z').toString('utf8').split('\0').filter(Boolean);
  const all = [...paths, ...newFiles]; assert(all.every(file => cfg.allowlist.includes(file)));
  const formats = all.map(file => {
    const bytes = fs.readFileSync(path.join(cfg.worktree, file)), text = bytes.toString('utf8');
    const result = { file, bytes: bytes.length, bom: bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191])),
      crlf: (text.match(/\r\n/g) || []).length, bareLf: (text.match(/(?<!\r)\n/g) || []).length, blankEof: /(?:\r?\n){2}$/.test(text) };
    assert(!result.blankEof, file + ': blank EOF');
    assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text), file + ': address');
    assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9]{32,}/.test(text), file + ': secret pattern');
    assert(!(result.crlf > 0 && result.bareLf > 0), file + ': mixed EOL');
    if (!newFiles.includes(file)) {
      const base = git('show', cfg.base + ':' + file);
      assert.equal(result.bom, base.subarray(0, 3).equals(Buffer.from([239, 187, 191])), file + ': BOM changed');
    }
    return result;
  });
  const draft = fs.readFileSync(path.join(delivery, 'd2a-product-r1.patch'), 'utf8');
  for (const section of draft.split('diff --git ').slice(1)) {
    const file = /^a\/(.*?) b\//.exec(section)[1], expected = /^index [a-f0-9]+\.\.([a-f0-9]+)/m.exec(section)[1];
    assert(git('hash-object', '--path=' + file, path.join(cfg.worktree, file)).toString('utf8').trim().startsWith(expected), file + ': differs from product r1');
  }
  fs.writeFileSync(path.join(delivery, 'SOURCE-CHECKS.json'), JSON.stringify({ base: cfg.base, paths: all, formats, secretPatternScan: 'no matches', productDraft: 'all eight Git content hashes match r1', eol: 'patch application restores each existing file input EOL; checker verifies uniform line endings, not Git checkout conversion' }, null, 2) + '\n');
  console.log('Reviewed ' + all.length + ' allowlisted paths; BOM preserved, uniform EOL, no blank EOF, address or secret-pattern matches; eight product hashes match draft r1.');
} else throw Error('Unknown mode: ' + mode);
