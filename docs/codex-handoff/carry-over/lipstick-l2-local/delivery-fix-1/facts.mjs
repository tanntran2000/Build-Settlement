import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/';
const start = '69040c5f698a060c97bb921d1b51b13f57aceda3', base = '7348716313c78b38fae2b462c83c3c0544944c2e';
function git(...args) { const result = spawnSync('git', args, { cwd: repo, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
const changed = git('diff', '--name-only', start, 'HEAD').split('\n');
const allowed = ['packages/core/src/lipstick/rules.ts', 'packages/simulation/src/__tests__/lipstick-colours.test.ts', 'packages/simulation/src/npc-bonds-week.ts'];
if (JSON.stringify(changed.sort()) !== JSON.stringify(allowed.sort()) || git('status', '--porcelain')) throw Error('Scope or clean-state check failed.');
const before = JSON.parse(readFileSync(out + 'import-main.json', 'utf8')), after = JSON.parse(readFileSync(out + 'import-after.json', 'utf8'));
if (after.lipstickInCycle || JSON.stringify(before.cycles) !== JSON.stringify(after.cycles)) throw Error('Legacy core cycle changed.');
const commits = git('log', '--reverse', '--format=%H%x09%s', start + '..HEAD').split('\n').map(row => { const [hash, subject] = row.split('\t'); return { hash, subject }; });
if (commits.length !== 3 || !commits[0].subject.includes('RED')) throw Error('Unexpected commit split.');
const sceneEnabled = JSON.parse(readFileSync(repo + '/packages/core/src/data/npc-lipstick.json', 'utf8')).scene.enabled;
if (sceneEnabled !== false || git('rev-parse', 'origin/main') !== base) throw Error('Baseline or scene flag changed.');
const facts = { start, base, head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), branch: git('branch', '--show-current'), clean: true, sceneEnabled, commits, changed, stat: git('diff', '--numstat', start, 'HEAD') };
writeFileSync(out + 'facts.json', JSON.stringify(facts, null, 2) + '\n');
writeFileSync(out + 'fix-1.patch', git('diff', '--binary', start, 'HEAD') + '\n');
console.log(JSON.stringify(facts));
