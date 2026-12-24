const fs=require('node:fs');
const cp=require('node:child_process');
const path=require('node:path');
const assert=require('node:assert/strict');
const cwd='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const out=path.join(__dirname,'fix2');
fs.mkdirSync(out,{recursive:true});
function git(args){const r=cp.spawnSync('git',args,{cwd,encoding:'utf8',windowsHide:true,maxBuffer:10_000_000});assert.equal(r.status,0,`git ${args.join(' ')}: ${r.stderr}`);return r.stdout;}
const base='dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75';
assert.equal(git(['rev-parse','HEAD']).trim(),base);
assert.equal(git(['status','--porcelain']).trim(),'');
assert.equal(git(['ls-remote','origin','refs/heads/feat/p6c-c1']).split(/\s+/)[0],base);
assert.equal(git(['rev-parse','origin/main']).trim(),'e83a1512ce24fe08d85aaab5c0a4754d6d46a748');
assert.equal(git(['branch','--show-current']).trim(),'feat/p6c-c1');
const rev='935a71f829e473af475fdbbc30a3748b92625c98';
const prefix='docs/codex-handoff/';
for(const [name,commit,file] of [
  ['brief.md',rev,prefix+'carry-over/briefs/p6c-c1-fix2-tuf.md'],
  ['plan-correction-2.md','435c6ba8ee92e6f5ee3253ba67af486e07a8469f','docs/superpowers/plans/2026-12-24-p6c-adult-items.md'],
  ['TASK-37.md',rev,prefix+'reports/TASK-37.md'],
  ['TASK-37-review.md',rev,prefix+'reviews/TASK-37.md'],
  ['p6c-c1-fix2-tests.patch',rev,prefix+'carry-over/p6c-c1-local/p6c-c1-fix2-tests.patch'],
  ['p6c-c1-fix2-product.patch',rev,prefix+'carry-over/p6c-c1-local/p6c-c1-fix2-product.patch']
]) fs.writeFileSync(path.join(out,name),git(['show',`${commit}:${file}`]),'utf8');
const testPatch=fs.readFileSync(path.join(out,'p6c-c1-fix2-tests.patch'),'utf8');
const productPatch=fs.readFileSync(path.join(out,'p6c-c1-fix2-product.patch'),'utf8');
const fileList=p=>[...p.matchAll(/^diff --git a\/(.*?) b\/(.*?)$/gm)].map(m=>m[2]);
const tests=['packages/core/src/condition/__tests__/npc-condition-data.test.ts','packages/core/src/condition/__tests__/npc-gear-state.test.ts','packages/core/src/trial/__tests__/adult-items.test.ts','packages/persistence/src/__tests__/upgrade-v19.test.ts'];
const product=['packages/core/src/data/validate.ts','packages/core/src/trial/items.ts','packages/core/src/world/npc.ts','packages/persistence/src/session-records.ts','packages/persistence/src/upgrade-v19.ts','packages/simulation/src/npc-body-week.ts'];
assert.deepEqual(fileList(testPatch),tests);assert.deepEqual(fileList(productPatch),product);
const removed=testPatch.split('\n').filter(s=>s.startsWith('-')&&!s.startsWith('---'));
assert.equal(removed.length,0,'Existing test line changed');
const counts=p=>({added:p.split('\n').filter(s=>s.startsWith('+')&&!s.startsWith('+++')).length,removed:p.split('\n').filter(s=>s.startsWith('-')&&!s.startsWith('---')).length});
const review=`# Fix-2 Step 0 and critical review\n\nBase/head before patches: ${base}; clean and remote equal. Main remains e83a1512ce24fe08d85aaab5c0a4754d6d46a748. No new worktree or install.\nAuthority: brief ${rev}; plan Correction 2 at 435c6ba8ee92e6f5ee3253ba67af486e07a8469f. Owner: “Duyệt thêm 2 file” (world/npc.ts and npc-body-week.ts); prior size decision: “Giữ một PR C1”.\n\nExisting test assertions changed: none. The tests patch only adds rows and named tests: D109 potions row; C1_S07 shelf combinations/prices; C1_I09 Hospital brews; C1_P07 nine historical corruption rows; C1_P08 ten-place positive control; C1_P09 unissued gear ids; C1_P10 expiry through import and End Week. Expected RED is fourteen failures; C1_P08 passes before and after.\n\nProduct scope: validate.ts and trial/items.ts tighten potion lists and shelf rarity/count/price. world/npc.ts enforces issued gear ids below nextItemId; actual owner/slot/worn-id matching remains C2 under Correction 2. upgrade-v19.ts freezes the 33-item vocabulary exclusion, ten-place cap and refusal shape; session-records.ts uses that source check and removes the redundant successful-list validation. npc-body-week.ts clears expired pheromone/berserker timers and loveGain; affection reversal, stress and report effects remain C3. No gameplay random draw, dependency, CI check, timeout or threshold changes. Current v20 ownership of future goods is intentionally left valid per the Orchestrator's TASK-37 ruling. This is a Builder patch inspection, not the independent G4 re-review.\n\nTests: ${JSON.stringify(counts(testPatch))}. Product: ${JSON.stringify(counts(productPatch))}.\n\nExpected tests tree b28d658d0be6a4ffa215a01d6edcc1df98c76761; final tree c9975d0874be9349ab0720d5241069e3dddad7e5.\n\nTest files:\n${tests.join('\n')}\n\nProduct files:\n${product.join('\n')}\n`;
fs.writeFileSync(path.join(out,'step-0.md'),review,'utf8');
fs.writeFileSync(path.join(out,'progress.md'),'# Fix-2 ledger\n\n'+review+'\nRepairs for this run: test-fixture 0/1; evidence-script 0/1. Previous run repairs do not consume these newly released allowances.\n','utf8');
console.log(JSON.stringify({base,clean:true,remoteMatches:true,tests:tests.length,product:product.length,existingTestRemovals:removed.length,testPatch:counts(testPatch),productPatch:counts(productPatch)}));
