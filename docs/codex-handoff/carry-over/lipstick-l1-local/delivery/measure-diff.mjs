import { readFileSync, writeFileSync } from 'node:fs';
import { git, out, base } from './edit.mjs';
const rows = git(['diff', '--numstat', base]).trim().split('\n').filter(Boolean).map(line => {
  const [added, deleted, file] = line.split('\t');
  const group = /\/fixtures\/.*\.json$/.test(file) ? 'fixtures' : /\/__tests__\/|^tests\//.test(file) ? 'tests' : 'product';
  return {file, group, added: Number(added), deleted: Number(deleted)};
});
for (const file of git(['ls-files', '--others', '--exclude-standard']).trim().split('\n').filter(Boolean)) {
  const text = readFileSync(new URL('file:///C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/' + file), 'utf8');
  rows.push({file, group: /\/fixtures\/.*\.json$/.test(file) ? 'fixtures' : /\/__tests__\/|^tests\//.test(file) ? 'tests' : 'product', added: text.split('\n').length - (text.endsWith('\n') ? 1 : 0), deleted: 0});
}
const counts = Object.fromEntries(['product','tests','fixtures'].map(group => [group, rows.filter(row => row.group === group).reduce((n,row) => ({files:n.files+1, added:n.added+row.added, deleted:n.deleted+row.deleted}),{files:0,added:0,deleted:0})]));
writeFileSync(out+'changed-files.json',JSON.stringify(rows,null,2)+'\n');
writeFileSync(out+'diff-size.json',JSON.stringify(counts,null,2)+'\n');
console.log(JSON.stringify(counts,null,2));
const plan=git(['show','576ca86d:docs/superpowers/plans/2026-12-25-lipstick.md']);
const start=plan.indexOf('## PR L1:');
console.log(plan.slice(start, plan.indexOf('### Task L1.1:', start)));
