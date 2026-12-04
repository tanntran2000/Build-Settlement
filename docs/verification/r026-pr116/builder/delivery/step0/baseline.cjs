module.exports = c => {
  const { fs, path, root, delivery, npx, write, check, run } = c;
  fs.copyFileSync(path.join(root, 'packages/simulation/src/__tests__/end-week-checks.test.ts'), path.join(delivery, 'step0/baseline-test.ts.txt'));
  const r = npx(['vitest', 'run', 'packages/simulation/src/__tests__/end-week-checks.test.ts']);
  const clean = require('node:util').stripVTControlCharacters(r.stdout);
  const rows = [...clean.matchAll(/R026_BASELINE (\{[^\n]+\})/g)].map(m => JSON.parse(m[1]));
  check(rows.length === 2 && rows.every(row => JSON.stringify(row.counts) === '[3,3,1,1]'), 'Both baseline count vectors equal 3/3/1/1');
  const missing = [...clean.matchAll(/R026_MISSING_STOCK (\{[^\n]+\})/g)].map(m => JSON.parse(m[1]));
  check(missing.length === 1, 'Recorded missing goodsStock failure');
  write('step0/counts.json', JSON.stringify({ head: c.head, tree: c.tree, rows, missingGoodsStock: missing[0] }, null, 2) + '\n');
  // Historical profile source is retrieved through the same logged command runner.
  const profile = run('git', ['show', '38e24c9:docs/verification/mansion-r3-pr112/builder/local-drafts/delivery/R3.4/attribution/profile-end-week.mjs']).stdout;
  write('step0/profile-end-week-original.mjs', profile.replaceAll('\r\n', '\n'));
};
