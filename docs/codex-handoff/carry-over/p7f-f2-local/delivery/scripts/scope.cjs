const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const out=path.dirname(__dirname),base='c1b2e54464e4045b6ee85da7afe7b9322218353f';
function git(args){const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});assert.equal(r.status,0);return r.stdout.trim();}
const core=['posts/rules.ts','trial/order.ts','trial/crime.ts','trial/types.ts','index.ts'];
const simulation=['garrison-week.ts','tile-trial-week.ts','character-life-command.ts','order-week.ts','crime-week.ts','tile-trial-apply.ts','society-facilities.ts'];
const ui=['posts-view.ts','PostTeam.svelte','BarracksCard.svelte','lazy-panel.ts','CharacterLifeCharacters.svelte','CharacterLifeCity.svelte','CharacterLifeShell.svelte','TileManagement.svelte','InsideCity.svelte','OutsideCity.svelte','report-letters.ts','SoloWeekReport.svelte','society-view.ts'];
const listed=new Set([...core.map(p=>'packages/core/src/'+p),...simulation.map(p=>'packages/simulation/src/'+p),...ui.map(p=>'packages/ui/src/'+p),'tests/e2e/work-slots.spec.ts','packages/simulation/src/__tests__/garrison-training.test.ts']);
const extras=new Map([
 ['packages/simulation/src/craft-week.ts','27: shared craft part'],['packages/simulation/src/workshop-operation.ts','27: shared output part'],
 ...['items-view.ts','LazyPanel.svelte','posts-text.json','posts-summary-text.json','raid-text.json'].map(p=>['packages/ui/src/'+p,'27: forecast / lazy retry / data copy']),
 ...['posts-view.test.ts','barracks-view.test.ts'].map(p=>['packages/ui/src/__tests__/'+p,'27: new view regression tests']),
 ...['commands.ts','run.ts','types.ts'].map(p=>['packages/simulation/src/__tests__/guard-bot/'+p,'27 / 25: opt-in start and replay']),
 ['packages/simulation/src/__tests__/guard-bot.test.ts','27 / 25: prepared play and complete replay'],
 ...['character-life-navigation','world-npc-session','crime','goods-stock','character-life-boundary','garrison'].map(p=>['tests/e2e/'+p+'.spec.ts','26: approved labels / copy / forecast']),
 ...['garrison-view','crime-view'].map(p=>['packages/ui/src/__tests__/'+p+'.test.ts','26: approved garrison copy'])
]);
const lines=git(['diff','--numstat',base,'HEAD']).split('\n'),rows=['file,added,deleted,kind,authority'];
for(const line of lines){const [added,deleted,file]=line.split('\t');assert(listed.has(file)||extras.has(file),'Unapproved file: '+file);rows.push([file,added,deleted,file.endsWith('.json')?'JSON':file.includes('__tests__')||file.startsWith('tests/')?'test':'product',extras.get(file)||'F2 allowlist / task F2.0'].join(','));}
fs.mkdirSync(path.join(out,'tables'),{recursive:true});fs.writeFileSync(path.join(out,'tables/files.csv'),rows.join('\n')+'\n');
const patch=spawnSync('git',['diff','--binary',base,'HEAD'],{shell:false,maxBuffer:16*1024*1024});assert.equal(patch.status,0);fs.writeFileSync(path.join(out,'release.patch'),patch.stdout);
const index=path.join(out,'patch-verification.index'),env={...process.env,GIT_INDEX_FILE:index};
for(const args of [['read-tree',base],['apply','--cached',path.join(out,'release.patch')]]){const r=spawnSync('git',args,{shell:false,env,encoding:'utf8'});assert.equal(r.status,0,r.stderr);}
const applied=spawnSync('git',['write-tree'],{shell:false,env,encoding:'utf8'});assert.equal(applied.status,0);assert.equal(applied.stdout.trim(),git(['rev-parse','HEAD^{tree}']));fs.unlinkSync(index);
assert.equal(git(['status','--porcelain']),'');
fs.writeFileSync(path.join(out,'scope.txt'),`HEAD ${git(['rev-parse','HEAD'])}\nTree ${applied.stdout.trim()}\nFiles ${lines.length}; all in F2 or clarifications 25-27.\nBinary patch applied to an isolated index at base; exact final tree reproduced.\nReal working tree clean.\nExit: 0\n`);
console.log(fs.readFileSync(path.join(out,'scope.txt'),'utf8'));
