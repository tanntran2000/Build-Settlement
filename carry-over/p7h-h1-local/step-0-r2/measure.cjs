const fs = require('node:fs'), path = require('node:path'), {spawnSync} = require('node:child_process');
const root = process.argv[2], base = 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3', index = path.join(__dirname, '.measure-index');
const git = (...args) => { const r = spawnSync('git', args, {cwd: root, shell: false, encoding: 'utf8', env: {...process.env, GIT_INDEX_FILE: index}}); if (r.status) throw Error(r.stderr); return r.stdout; };
git('read-tree', base); git('add', '--all');
const rows = git('diff', '--cached', '--numstat', base).trim().split('\n').filter(Boolean).map(line => {
  const [a, d, file] = line.split('\t');
  const task = /wander-join|acquisition-replay|household-week|npc-acquisition/.test(file) ? 'H1.4'
    : /wander-husband|wander-week|npc-interaction-week/.test(file) ? 'H1.3'
    : /guard-bot|wander-guard/.test(file) ? 'H1.5'
    : /wander-visits|wander-fixture|wander\/rules|npc-wander-command|character-life-command|interaction\/(rules|invariants|types)/.test(file) ? 'H1.2' : 'H1.1';
  return {file, added: +a, removed: +d, task, excluded: file.endsWith('.json') || file.includes('/fixtures/')};
});
const sizes = Object.fromEntries(['H1.1','H1.2','H1.3','H1.4','H1.5'].map(task => [task, rows.filter(r => !r.excluded && r.task === task).reduce((n,r) => n+r.added+r.removed,0)]));
const total = Object.values(sizes).reduce((a,b)=>a+b,0), tree = git('write-tree').trim();
fs.writeFileSync(path.join(__dirname,'size.json'), JSON.stringify({tree, total, sizes, rows},null,2)+'\n'); fs.unlinkSync(index);
console.log(JSON.stringify({tree,total,sizes,stop:total>2400})); if (total>2400) process.exitCode=2;
