const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = __dirname;
const out = path.join(root, 'part-1');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
fs.mkdirSync(out, { recursive: true });
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 30_000_000, windowsHide: true });
  assert.equal(r.status, 0, `git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout;
}
const base = 'e83a1512ce24fe08d85aaab5c0a4754d6d46a748';
assert.equal(git(['rev-parse', 'origin/main']).trim(), base);
assert.equal(git(['rev-parse', 'HEAD']).trim(), base);
assert.equal(git(['status', '--porcelain']).trim(), '');
assert.equal(git(['branch', '--show-current']).trim(), 'feat/p6c-c1');
const rev = 'fc3e4534e4ba24f9209824497f9cc474b1909ae1';
const briefPath = 'docs/codex-handoff/carry-over/briefs/p6c-c1-r1-tuf.md';
fs.writeFileSync(path.join(out, 'brief-r1.md'), git(['show', `${rev}:${briefPath}`]), 'utf8');
const reasonText = [
  '', 'Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.',
  'drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.',
  'Storage 10 → 20 and consequent item ids and counts.',
  'Returned gear fills inventory first, then storage.',
  '33 new definitions; count ordinary definitions with intimate/building/first-eight filters and preserve the old subset hash.',
  'CRAFT_TRIAL slot families, fixed fees, brews and ITEM_TRIAL storage capacity; preserve earlier-part hash.',
  'SOCIETY_TRIAL hash and catalog-golden rows include changed ruleset/data.',
  'NPC condition data blocks, four texts and their validation cases.',
  'Previously closed nipple slot becomes open; use an unknown slot for rejection.',
  'Historical digests project away new fields, retaining original digest constants.',
  'Guard bot condition property gains checks for new fields; no previous check removed.',
  'D306 maximal new fields and fourteen worn pieces; keep 1 MiB limit.'
];
const map = {
  'packages/core/src/__tests__/catalog-data.test.ts': [5,6,7],
  'packages/core/src/__tests__/helpers/npcs.ts': [2],
  'packages/core/src/__tests__/items-catalog.test.ts': [5],
  'packages/core/src/__tests__/recipes-catalog.test.ts': [5,6],
  'packages/core/src/condition/__tests__/npc-condition-data.test.ts': [8],
  'packages/core/src/condition/__tests__/npc-condition-state.test.ts': [1,2],
  'packages/core/src/mansion/__tests__/shape.test.ts': [1],
  'packages/core/src/trial/__tests__/items.test.ts': [1,9],
  'packages/core/src/trial/__tests__/outfits.test.ts': [5],
  'packages/core/src/trial/__tests__/society.test.ts': [1,2],
  'packages/core/src/world/__tests__/npc-figure.test.ts': [10],
  'packages/core/src/world/__tests__/session.test.ts': [1,2],
  'packages/persistence/src/__tests__/item-records.test.ts': [1,2],
  'packages/persistence/src/__tests__/session-records.test.ts': [1,2],
  'packages/persistence/src/__tests__/upgrade-v14.test.ts': [1,2],
  'packages/persistence/src/__tests__/upgrade-v15.test.ts': [1,2],
  'packages/persistence/src/__tests__/upgrade-v16.test.ts': [1,2],
  'packages/persistence/src/__tests__/upgrade-v17.test.ts': [1,2],
  'packages/persistence/src/__tests__/upgrade-v18.test.ts': [1,2,12],
  'packages/simulation/src/__tests__/craft-week-replay.test.ts': [1,10],
  'packages/simulation/src/__tests__/craft-week.test.ts': [3],
  'packages/simulation/src/__tests__/fixtures/catalog-golden.json': [7],
  'packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts': [2,10],
  'packages/simulation/src/__tests__/guard-bot/properties.ts': [11],
  'packages/simulation/src/__tests__/items-week.test.ts': [3],
  'packages/simulation/src/__tests__/law-week.test.ts': [2],
  'packages/simulation/src/__tests__/legendary-pending.test.ts': [3],
  'packages/simulation/src/__tests__/npc-acquisition.test.ts': [3,4],
  'packages/simulation/src/__tests__/npc-care-command.test.ts': [4],
  'packages/simulation/src/__tests__/npc-interaction-imports.test.ts': [1,2],
  'packages/ui/src/__tests__/v16-load.test.ts': [1,2],
  'packages/ui/src/__tests__/v17-load.test.ts': [1,2],
  'packages/ui/src/__tests__/v18-load.test.ts': [1,2],
  'tests/e2e/character-life-navigation.spec.ts': [2],
  'tests/e2e/items.spec.ts': [3],
  'tests/e2e/mansion-rooms.spec.ts': [1,2],
};
const productFiles = [
  ...['condition/catalog.ts','condition/invariants.ts','condition/rules.ts','condition/types.ts','data/items.json','data/npc-condition.json','data/recipes.json','data/tuning.json','data/validate.ts','interaction/invariants.ts','interaction/types.ts','trial/items.ts','trial/recipes.ts','trial/society.ts','world/npc-generator.ts'].map(f=>'packages/core/src/'+f),
  ...['character-life-save.ts','index.ts','session-records.ts','upgrade-v18.ts','upgrade-v19.ts','world-session-save.ts'].map(f=>'packages/persistence/src/'+f),
  'packages/simulation/src/tile-trial-week.ts',
  ...['acquisition-view.ts','character-life-session.ts','world-npc-session.ts','world-session.ts'].map(f=>'packages/ui/src/'+f)
];
function blocks(name) {
  return fs.readFileSync(path.join(root, name), 'utf8').split(/(?=^diff --git )/m).filter(Boolean);
}
function fileOf(block) { return block.match(/^diff --git a\/(.*?) b\/(.*?)$/m)[2]; }
function reconstruct(block, baseText) {
  const source = baseText.replace(/\r\n/g, '\n').split('\n');
  const result = []; let cursor=0, active=false;
  for (const line of block.split('\n')) {
    const h=line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if(h){const target=Math.max(0,+h[1]-1);result.push(...source.slice(cursor,target));cursor=target;active=true;}
    else if(active&&line.startsWith('+'))result.push(line.slice(1));
    else if(active&&line.startsWith('-')){assert.equal(source[cursor],line.slice(1));cursor++;}
    else if(active&&line.startsWith(' ')){assert.equal(source[cursor],line.slice(1));result.push(line.slice(1));cursor++;}
  }
  result.push(...source.slice(cursor)); return result.join('\n');
}
function differences(a,b,p='$',rows=[]) {
  if (JSON.stringify(a)===JSON.stringify(b)) return rows;
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)) {
    for(const key of new Set([...Object.keys(a),...Object.keys(b)]))differences(a[key],b[key],p+'.'+key,rows);
  } else rows.push({path:p,before:a,after:b});
  return rows;
}
const detail=[]; const summary=[]; const unknown=[]; let adds=0,removes=0;
const testBlocks=blocks('p6c-c1-tests.patch');
for(const block of testBlocks){
  const file=fileOf(block),isNew=block.includes('--- /dev/null');
  const reasons=isNew?[]:map[file]??[1];
  const added=block.split('\n').filter(s=>s.startsWith('+')&&!s.startsWith('+++'));
  const removed=block.split('\n').filter(s=>s.startsWith('-')&&!s.startsWith('---'));
  if(!file.includes('/fixtures/')){adds+=added.length;removes+=removed.length;}
  const baseText=isNew?'':git(['show',`origin/main:${file}`]);
  if(!isNew&&!map[file]){
    const norm=s=>s.replaceAll('tile-society-20','tile-society-19').replaceAll('society-v20','society-v19');
    if(removed.length!==added.length||removed.some((s,i)=>s.slice(1)!==norm(added[i].slice(1))))unknown.push({file,removed,added});
  }
  summary.push({file,new:isNew,reasons,added:added.length,removed:removed.length});
  detail.push(`\n## ${file}\n\n${isNew?'New C1 test/fixture (not an existing assertion).':reasons.map(n=>`R${n}: ${reasonText[n]}`).join('\n')}\n`);
  if(file.endsWith('.json')){
    const next=JSON.parse(reconstruct(block,baseText));
    const prior=isNew&&file.includes('society-v20/')?JSON.parse(git(['show',`origin/main:${file.replace('society-v20/','society-v19/')}`])):isNew?undefined:JSON.parse(baseText);
    if(file.endsWith('catalog-golden.json')){
      for(const entry of differences(prior,next)){
        if(typeof entry.before==='string'&&typeof entry.after==='string'&&entry.before.startsWith('{')&&entry.after.startsWith('{'))detail.push(JSON.stringify({path:entry.path,nested:differences(JSON.parse(entry.before),JSON.parse(entry.after))}));
        else detail.push(JSON.stringify(entry));
      }
    }else detail.push(JSON.stringify(differences(prior,next)));
    continue;
  }
  let oldLine=0,newLine=0,active=false;
  for(const line of block.split('\n')){
    const h=line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if(h){oldLine=+h[1];newLine=+h[2];active=true;detail.push(`\n${file}:${oldLine} before → ${file}:${newLine} after`);}
    else if(active&&line.startsWith('-')){assert.equal(baseText.split('\n')[oldLine-1],line.slice(1));detail.push(`- ${oldLine++}: ${line.slice(1)}`);}
    else if(active&&line.startsWith('+'))detail.push(`+ ${newLine++}: ${line.slice(1)}`);
    else if(active&&line.startsWith(' ')){oldLine++;newLine++;}
  }
}
const pSummary=[];
for(const block of blocks('p6c-c1-product.patch')){
  const file=fileOf(block); if(!productFiles.includes(file))unknown.push({file,reason:'Outside product allowlist'});
  const plus=block.split('\n').filter(s=>s.startsWith('+')&&!s.startsWith('+++')).length;
  const minus=block.split('\n').filter(s=>s.startsWith('-')&&!s.startsWith('---')).length;
  adds+=plus;removes+=minus;pSummary.push({file,added:plus,removed:minus});
}
for(const name of ['p6c-c1-tests.patch','p6c-c1-product.patch']){
  const p='docs/codex-handoff/carry-over/p6c-c1-local/'+name;
  assert.equal(git(['rev-parse',`${rev}:${p}`]),git(['rev-parse',`5b1602c3ad61cd1860468018f331e34ee430d9de:${p}`]));
  assert.equal(fs.readFileSync(path.join(root,name),'utf8'),git(['show',`${rev}:${p}`]));
}
const result={base,briefCommit:rev,existingFiles:summary.filter(s=>!s.new).length,newFiles:summary.filter(s=>s.new).length,productFiles:pSummary.length,addedExcludingFixtures:adds,removedExcludingFixtures:removes,unreleased:unknown};
fs.writeFileSync(path.join(out,'step-0.json'),JSON.stringify({result,tests:summary,product:pSummary},null,2)+'\n','utf8');
fs.writeFileSync(path.join(out,'step-0.md'),'# Step 0 — R1 release\n\n'+JSON.stringify(result,null,2)+'\n\nAll changed existing lines were read and mapped to the released reasons below. R1 supersedes HOLD 1; the earlier HOLD was an Orchestrator brief defect, not a failed attempt.\nNo product file is outside the C1 allowlist. tile-trial-week.ts includes pool isolation plus shelf refresh released by Correction 1.\n\n'+detail.join('\n')+'\n','utf8');
fs.appendFileSync(path.join(root,'progress.md'),'\nR1 resumes after HOLD 1. Evidence-script repair used 1/1; test-fixture repair 0/1. Step 0: '+JSON.stringify(result)+'\n','utf8');
console.log(JSON.stringify(result,null,2));
assert.equal(unknown.length,0,'Unreleased lines: HOLD');
