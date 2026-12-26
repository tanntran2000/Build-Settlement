import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
function git(...args) { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
const base = '7348716313c78b38fae2b462c83c3c0544944c2e';
const files = git('diff', '--numstat', base, 'HEAD').split('\n').filter(Boolean).map(line => { const [added, removed, path] = line.split('\t'); return { path, added: Number(added), removed: Number(removed), category: path.includes('/__tests__/') ? 'tests' : 'product' }; });
const facts = { base, baseTree: git('rev-parse', base + '^{tree}'), head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), branch: git('branch', '--show-current'), clean: git('status', '--porcelain') === '', commits: git('log', '--reverse', '--format=%H%x09%s', base + '..HEAD').split('\n').map(line => { const [hash, subject] = line.split('\t'); return { hash, subject }; }), files, sizes: Object.fromEntries(['product', 'tests'].map(category => [category, files.filter(file => file.category === category).reduce((sum, file) => ({ files: sum.files + 1, added: sum.added + file.added, removed: sum.removed + file.removed }), { files: 0, added: 0, removed: 0 })])) };
writeFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/release-facts.json', JSON.stringify(facts, null, 2) + '\n');
console.log(JSON.stringify({ head: facts.head, tree: facts.tree, clean: facts.clean, sizes: facts.sizes }));
