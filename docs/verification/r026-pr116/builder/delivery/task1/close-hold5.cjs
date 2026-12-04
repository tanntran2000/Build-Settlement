const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const root='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery='C:/Users/Admin/.t3/local-drafts/r026/delivery';
const log=path.join(delivery,'task1/hold5-state.txt');
if(fs.existsSync(log))throw Error('Handoff already recorded');
function git(args){
 fs.appendFileSync(log,`UTC start: ${new Date().toISOString()}\nCommand: ${JSON.stringify(['git',...args])}\n`);
 const r=cp.spawnSync('git',args,{cwd:root,windowsHide:true,encoding:'utf8',maxBuffer:16*1024*1024});
 fs.appendFileSync(log,`STDOUT:\n${r.stdout||''}\nSTDERR:\n${r.stderr||''}\nExit code: ${r.status}\nUTC end: ${new Date().toISOString()}\n`);
 if(r.error||r.status!==0)throw r.error||Error('Read-only handoff command failed');
 return r.stdout;
}
const head=git(['rev-parse','HEAD']).trim(),tree=git(['rev-parse','HEAD^{tree}']).trim();
fs.writeFileSync(log,`HEAD: ${head}\nTree: ${tree}\nHOLD 5 evidence collection only\n`+fs.readFileSync(log,'utf8'));
git(['branch','--show-current']);git(['status','--porcelain=v1']);git(['diff','--stat','origin/main','HEAD']);git(['diff','--stat']);git(['diff','--no-ext-diff','--no-color']);git(['diff','--cached','--stat']);
const files=['packages/simulation/src/character-life-command.ts','packages/simulation/src/tile-trial.ts','packages/simulation/src/world-npc.ts','packages/simulation/src/tile-trial-apply.ts','packages/simulation/src/world-npc-apply.ts','packages/simulation/src/__tests__/end-week-checks.test.ts','packages/simulation/src/__tests__/character-life-command.test.ts'];
const snapshot=path.join(delivery,'task1/hold5-snapshot');
for(const f of files){const p=path.join(snapshot,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(path.join(root,f),p);}
for(const f of ['run-builder-release4.cjs','release4-preflight.cjs','implement-task1.cjs','commit-task.cjs','close-hold5.cjs'])fs.copyFileSync(path.join(delivery,'..',f),path.join(delivery,'task1',f));
const readme=fs.readFileSync(path.join(delivery,'README.md'),'utf8');
fs.writeFileSync(path.join(delivery,'README.md'),'# Current disposition — HOLD 5: commit precheck parser\n\nOwner (Tân), verbatim, 2026-12-03: "Duyệt correction 4". Correction 4 verified SHA-256 9e82a5285476e055a75ab62e5555071268deaca072598cec0b26de68b9e34f7e.\n\nTask 1 implementation and approved four-case test retarget are complete in the working tree. GREEN `npx vitest run packages/simulation`: exit 0, 67 files / 1,419 tests passed (task1/green.txt). The six new tests and unchanged catalog golden test passed. The final full input/output validator stays; END_WEEK uses internal apply functions and non-END_WEEK keeps the Tile Trial result check. Public wrappers retain their checks and original NPC command error order. No dependency, save, UI or rules changes.\n\nHOLD occurred in task1/commit.txt before git add or git commit. The Builder runner git helper uses `.trim()`, removing the first porcelain row leading status space. The allowlist check uses row.slice(3), losing the first letter of the first file path and incorrectly failing. All seven actual paths printed by git status are allowlisted. No product test failed; no out-of-allowlist file changed. No repair or retry followed.\n\nHEAD remains e2f4b781cde09950458cf92067aad5e317656b64, tree 74af591e4a9567559b543e47b4054546bb145730. Committed diff origin/main..HEAD is empty; implementation is uncommitted and unstaged. Source snapshot and full tracked diff are retained under task1/. Task 2, clone counts, gates, full unit suite, smoke, bundle, push and PR are not started. No perf/profile or Windows event-log query was run. Worktree retained; storage reclaimed 0 bytes.\n\n'+readme);
fs.appendFileSync(path.join(delivery,'progress.md'),'\nRelease 4: implemented Task 1 and approved test retarget. GREEN 67 files / 1419 tests, exit0.\nTask 1 commit: HOLD — porcelain parser strips first leading status space; false allowlist rejection before staging/commit. Implementation remains uncommitted; no retry.\n');
fs.copyFileSync(path.join(delivery,'SHA256SUMS.txt'),path.join(delivery,'SHA256SUMS-release3.txt'));
const evidence=[];function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(p!==path.join(delivery,'SHA256SUMS.txt'))evidence.push(p);}}walk(delivery);
const rows=evidence.sort().map(p=>{const b=fs.readFileSync(p);if(/\.(md|txt|cjs|mjs|ts)$/.test(p))new TextDecoder('utf-8',{fatal:true}).decode(b);return crypto.createHash('sha256').update(b).digest('hex')+'  '+path.relative(delivery,p).replaceAll('\\','/');});
fs.writeFileSync(path.join(delivery,'SHA256SUMS.txt'),rows.join('\n')+'\n','utf8');
console.log(fs.readFileSync(log,'utf8').slice(0,5500));
console.log('HOLD 5 preserved: source snapshots, full diff, GREEN output and commit precheck failure. No retry.');
