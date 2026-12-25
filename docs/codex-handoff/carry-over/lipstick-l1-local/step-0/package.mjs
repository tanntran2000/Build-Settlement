import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/step-0/';
const base = '5d60c358b847333ffe2fbc00851ba5b1e6974f41';
function git(args) {
  const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  if (result.status !== 0) throw Error(result.stderr); return result.stdout;
}
const head = git(['rev-parse', 'HEAD']).trim(), tree = git(['rev-parse', 'HEAD^{tree}']).trim();
const patch = git(['diff', '--binary', base, head]);
writeFileSync(out + 'trial.patch', patch);
const entries = git(['diff', '--numstat', base, head]).trim().split('\n').map(line => {
  const [added, deleted, file] = line.split('\t'); return { file, added: Number(added), deleted: Number(deleted) };
});
const size = kind => {
  const files = entries.filter(entry => kind === 'fixtures' ? entry.file.includes('/fixtures/') : !entry.file.includes('/fixtures/') && (kind === 'tests') === entry.file.includes('/__tests__/'));
  return { files: files.length, added: files.reduce((n, file) => n + file.added, 0), deleted: files.reduce((n, file) => n + file.deleted, 0) };
};
const metadata = { base, baseTree: git(['rev-parse', base + '^{tree}']).trim(), head, tree, branch: git(['branch', '--show-current']).trim(),
  localOriginMain: git(['rev-parse', 'origin/main']).trim(), localOriginMainTree: git(['rev-parse', 'origin/main^{tree}']).trim(),
  worktree: cwd, clean: git(['status', '--short']).trim() === '', product: size('product'), tests: size('tests'), fixtures: size('fixtures'), files: entries,
  endWeekBranch: git(['rev-parse', 'feat/end-week-speed']).trim(), remoteTrialRef: git(['for-each-ref', '--format=%(refname)', 'refs/remotes/origin/feat/lipstick-l1']).trim() || null,
};
writeFileSync(out + 'metadata.json', JSON.stringify(metadata, null, 2) + '\n');
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const oldItems = JSON.parse(git(['show', base + ':packages/core/src/data/items.json'])).definitions;
const newItems = JSON.parse(readFileSync(cwd + '/packages/core/src/data/items.json', 'utf8')).definitions;
const oldTuning = JSON.parse(git(['show', base + ':packages/core/src/data/tuning.json']));
const newTuning = JSON.parse(readFileSync(cwd + '/packages/core/src/data/tuning.json', 'utf8'));
const newIds = Object.keys(newItems).filter(id => !Object.hasOwn(oldItems, id));
const oldEntriesEqual = JSON.stringify(oldItems) === JSON.stringify(Object.fromEntries(Object.entries(newItems).filter(([id]) => Object.hasOwn(oldItems, id))));
const catalogs = { itemCountOld: Object.keys(oldItems).length, itemCountNew: Object.keys(newItems).length, newIds, oldEntriesEqual,
  itemsOld: digest(oldItems), itemsNew: digest(newItems), societyOld: digest(oldTuning.SOCIETY_TRIAL), societyNew: digest(newTuning.SOCIETY_TRIAL) };
writeFileSync(out + 'catalog-delta.json', JSON.stringify(catalogs, null, 2) + '\n');
const audit = JSON.parse(readFileSync(out + 'browser-read-audit.json', 'utf8'));
console.log(JSON.stringify({ head, tree, clean: metadata.clean, product: metadata.product, tests: metadata.tests, fixtures: metadata.fixtures, remoteTrialRef: metadata.remoteTrialRef }, null, 2));
for (const row of audit) console.log(row.file + ': ' + row.matches.filter(match => match.text.includes('tile-society-20')).length + ' ruleset pins');
