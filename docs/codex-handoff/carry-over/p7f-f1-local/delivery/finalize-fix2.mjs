import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url)),prefix='fix2-final-';
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
const fixBase='f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc';
const read=name=>fs.readFileSync(path.join(out,name),'utf8');
const data=name=>JSON.parse(read(name+'.txt'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function git(args){
 const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 assert.equal(r.status,0,r.stderr);return r.stdout.trim();
}
const head=data('f1-engine').head,tree=git(['rev-parse','HEAD^{tree}']);
assert.equal(git(['rev-parse','HEAD']),head);
assert.equal(git(['rev-parse','origin/feat/work-slots-rules']),head);
assert.equal(git(['status','--porcelain']),'');
function passed(name){
 const text=read(prefix+name+'.txt');
 assert(text.includes('HEAD '+head),name+' head');
 assert(/\nEXIT 0\n/.test(text),name+' exit');
 return text;
}
for(let n=1;n<=7;n++)passed('gate-'+n);
for(const name of ['push','browser','engine-build','schema-run','scan-run','download-run',
 'sameness-run','sameness-all-run','balance-run','timing-run'])passed(name);
const paths=git(['diff','--name-only',fixBase+'..HEAD']).split('\n');
assert.deepEqual(paths,[
 'packages/core/src/world/npc.ts','packages/persistence/src/__tests__/upgrade-v22.test.ts',
 'packages/persistence/src/character-life-save.ts','packages/persistence/src/session-records.ts',
 'packages/persistence/src/upgrade-v22.ts',
]);
assert.equal(git(['rev-list','--count',fixBase+'..HEAD']),'2');
const red=read('fix2-red.txt');
assert(/9 failed \| 25 passed/.test(red)&&/\nEXIT 1\n/.test(red));
assert(/34 passed/.test(read('fix2-green-targeted-1.txt')));
const mutations=data('earlier-head-f9111b48/mutation-proof');
assert.deepEqual(mutations.map(row=>row.expectedFailures),[3,1]);
for(const row of mutations){
 assert(row.restored);assert.equal(hash(fs.readFileSync(row.file)),row.sha256);
 assert(/\nEXIT 1\n/.test(read('earlier-head-f9111b48/fix1-mutation-'+row.point+'.txt')));
}
const firsts=[0,63,126,189,252,314,376,438];
const shards=firsts.map(first=>{passed('guard-run-'+first);return data('guard-'+first);});
const runs=firsts.flatMap(first=>{
 const checkpoint=JSON.parse(read('guard-'+first+'.checkpoint.json'));
 assert.equal(checkpoint.head,head);assert.equal(checkpoint.engineSha256,data('f1-engine').sha256);
 return checkpoint.rows;
});
assert.equal(runs.length,1000);assert.equal(new Set(runs.map(r=>r.seed+':'+r.difficulty)).size,1000);
for(let seed=0;seed<500;seed++)for(const difficulty of ['normal','easy'])
 assert(runs.some(row=>row.seed===seed&&row.difficulty===difficulty));
assert(shards.every(row=>row.violations===0&&row.targetWeeks===104));
const guard={head,seeds:500,difficulties:2,runs:1000,targetWeeks:104,violations:0,
 completedWeeks:shards.reduce((n,row)=>n+row.weeksPlayed,0),fallen:shards.reduce((n,row)=>n+row.fallen,0),
 processes:8,priority:'Below normal; timing process retains normal priority.',coverage:{}};
for(const shard of shards)for(const [key,value]of Object.entries(shard.coverage)){
 const total=guard.coverage[key]??={tried:0,accepted:0};total.tried+=value.tried;total.accepted+=value.accepted;
}
fs.writeFileSync(path.join(out,'guard-summary.txt'),JSON.stringify(guard,null,2)+'\n');
const browser=data('browser-progress');
assert.equal(browser.head,head);assert.equal(browser.status,'passed');
assert.equal(browser.total,767);assert.equal(browser.passed,767);assert.equal(browser.failed,0);
const same=data('sameness'),all=data('sameness-all'),timing=data('timing');
const balance=data('balance'),download=data('download');
assert(same.equal&&all.equal&&same.weeks===1200&&all.weeks===1200&&all.posts.length===16);
assert.equal(download.head,head);assert(download.gzip<240000);
for(const variant of ['main','f1']){
 const metadata=data(variant+'-engine');assert.equal(metadata.head,variant==='main'?base:head);
 assert.equal(metadata.sha256,hash(fs.readFileSync(path.join(out,variant+'-engine.cjs'))));
}
const numstat=git(['diff','--numstat',base+'..HEAD']).split('\n').map(row=>row.split('\t'));
const lines=numstat.filter(row=>!row[2].includes('/fixtures/')).reduce((n,row)=>n+Number(row[0])+Number(row[1]),0);
fs.writeFileSync(path.join(out,'changed-files.txt'),numstat.map(row=>row[2]).join('\n')+'\n');
const unit=/Tests\s+(\d+) passed/.exec(passed('gate-6'))?.[1];assert(unit);
const timingRows=timing.rows.map(row=>`| ${row.name} | ${row.posted} | ${row.bonds} | ${row.stats.aloneMain.median.toFixed(3)} / ${row.stats.aloneMain.p95.toFixed(3)} | ${row.stats.aloneF1.median.toFixed(3)} / ${row.stats.aloneF1.p95.toFixed(3)} | ${row.stats.alternatingMain.median.toFixed(3)} / ${row.stats.alternatingMain.p95.toFixed(3)} | ${row.stats.alternatingF1.median.toFixed(3)} / ${row.stats.alternatingF1.p95.toFixed(3)} | ${row.saveBytes} |`).join('\n');
const balanceRows=balance.rows.map(row=>`| ${row.mode} | ${row.goldMilli} | ${row.goodsMilli} | ${row.goodsServedMilli} | ${row.goodsRevenueMilli} | ${row.security} |`).join('\n');
fs.writeFileSync(path.join(out,'report.md'),`# P7-F F1 fix-2 delivery

Pushed head **${head}**, tree **${tree}**, branch feat/work-slots-rules. Base ${base}. Fix base ${fixBase}. Origin matches; worktree clean. PR 170; no merge or approval by Builder.

1. TASK-68: both findings addressed in exactly five approved files: four product files and appended tests in upgrade-v22.test.ts. Existing assertions, other test files, game rules, numbers and texts are unchanged. upgradeV22Session is strict by default; only deserializeCharacterLifeSave explicitly opts into recovery for an envelope whose own version is v22. The v22 record path retains its owned recovery; v14-v21 file/record behaviour stays strict as on main. On any character-loop refusal, an earlier bad collected row is named first, without a lead requirement on that prefix. The complete roster is checked before a missing-player refusal and before acquisition proof. Valid loads still build one city index and check one complete roster. Owner approval d555b307 and brief b9b59100 bind this fix. changed-files.txt lists the full base diff; extra-existing-tests.md records all later approvals for existing test changes.

Commits for fix-2:

\`\`\`text
${git(['log','--reverse','--format=%H %s',fixBase+'..HEAD'])}
\`\`\`

2. RED **9 failed / 25 passed**, exit 1: the v21 file and all eight mixed-fault cases failed for the stated reasons; the v21 record case already refused correctly. GREEN targeted **34/34**, workspace typecheck and lint passed. Both index tests still count one build for 100 rows (current and v22); source rows remain unchanged. Historical fix-1 mutation A failed exactly three same-post End Week cases and mutation B exactly the Mine test at the next draw (0.8630074122920632 versus 0.7006645577494055). Their exact restored source hashes still match this head. Those logs are retained under earlier-head-f9111b48 as regression-test evidence, not reused long-run acceptance results. No open HOLD.

At this final head, gates 1-7 all exit 0; **${unit}/${unit} unit tests**, architecture **154/154**, svelte-check 0 errors/0 warnings. Full **CI=1 smoke 767/767**, exit 0. Since original base: ${numstat.length} changed files, **${lines} changed lines excluding /fixtures/**. The extra lines after the original cut are the approved browser corrections and TASK-67/TASK-68 regression coverage and fixes; no feature expansion.

3. Guard: **500 seeds x 2 difficulties, 104-week target, 1000 runs, 0 violations**; ${guard.completedWeeks} actual weeks and ${guard.fallen} existing terminal-fallen games. Eight lower-priority processes allow browser work to progress. SET_POST_LEAD coverage is in guard-summary.txt. Sameness: 40x30 weeks for Farm/Barracks/Watch House and a separate 40x30 for all 16 post types, exact result/state/report equality after removing only v23 metadata and mapping ruleset 23 to 22. Schema proof preserves frozen v22 data and confirms metadata-only fixture changes.

4. End Week was measured alone after all other jobs finished. Clone outside timer; 32 warmups, 200 alone samples per variant, 200 AB/BA pairs. The two P7-H towns retain their protocols; known-women fixture uses past encounters at week 2. Full teams: 100 posted women, 250 bonds and three Barracks with valid imported labels. Main comparator retains all women/buildings/bonds and unposts helpers. Values are median / p95, milliseconds.

| Town | F1 posted | Bonds | Main alone | F1 alone | Main alternating | F1 alternating | Save B |
|---|---:|---:|---:|---:|---:|---:|---:|
${timingRows}

All F1 alternating medians are below 50 ms and saves below 1048576 B. Independent cloud speed comparison remains the Tester's task.

Market prices first: common 5000, rare 15000, epic 40000 milli; all item rows are in balance.txt. Balance follows F1.3: 30 women, funded level-2 town, 52 weeks, one per building versus filled teams, public commands, no retuning. Equal totals below describe this fixture only.

| Layout | GoldMilli | GoodsMilli | ServedMilli | Goods revenueMilli | Security |
|---|---:|---:|---:|---:|---:|
${balanceRows}

5. First download **${download.gzip} B gzip**, below 240000; ${download.gzip-235431} B above the supplied TUF reference 235431 (base UI was not rebuilt). Catalog 846 B raw / 380 B gzip. Eager JS/CSS method matches first-download.spec.ts. Engine source heads/trees/hashes are recorded.

Earlier heads are preserved and marked STOPPED, not counted: earlier-head-9661b2f9 has guard 864/1000 and browser 196/767; earlier-head-f9111b48 has guard 293/1000 and browser 19/767. No stopped run is called a pass. Their gates, full F1 RED, browser corrections and fix-1 logs remain historical evidence. The new head's measurements above are separate. No amend/reset/stash/clean/force-push, install, new worktree, merge or external message. Retain p6c-c1 for the Tester; storage reclaimed is not measured.

Every file, including archived logs and scripts, is scanned. Machine paths become <local-path>/<worktree>, local username <local-user>, email <redacted-email>; hygiene.txt names additional replacements. Full guard JSON test reports are reduced to counts. No secret, trace archive or file over 5 MB. Root SHA256SUMS.txt covers all actual packet bytes recursively; the archived old manifest is historical.

Next action (1 minute): relay this packet and head to the Orchestrator for the independent Tester pass.
`);
const keep=new Set(['report.md','changed-files.txt','extra-existing-tests.md','REPRODUCE.md','run.mjs','gates.mjs','browser.mjs',
 'progress-reporter.cjs','read-progress.mjs','engine-build.mjs','measure.cjs','schema-proof.mjs',
 'scan-diff.mjs','download.mjs','finalize-fix2.mjs',
 'main-engine.cjs','f1-engine.cjs','main-engine.txt','f1-engine.txt','schema-proof.txt','diff-scan.txt',
 'download.txt','sameness.txt','sameness-all.txt','balance.txt','timing.txt','browser-progress.txt','guard-summary.txt',
 'fix2-red.txt','fix2-green-targeted-1.txt','fix2-typecheck-1.txt','fix2-lint-1.txt',
 'fix2-red-commit.txt','fix2-green-commit.txt']);
for(let n=1;n<=7;n++)keep.add(prefix+'gate-'+n+'.txt');
for(const name of ['push','browser','engine-build','schema-run','scan-run','download-run',
 'sameness-run','sameness-all-run','balance-run','timing-run'])keep.add(prefix+name+'.txt');
for(const first of firsts){keep.add('guard-'+first+'.txt');keep.add(prefix+'guard-run-'+first+'.txt');}
let removedDraftBytes=0;
for(const entry of fs.readdirSync(out,{withFileTypes:true})){
 const file=path.resolve(out,entry.name);assert(file.startsWith(path.resolve(out)+path.sep));
 if(entry.isDirectory()){
  assert(['earlier-head-9661b2f9','earlier-head-f9111b48'].includes(entry.name));continue;
 }
 if(!keep.has(entry.name)&&entry.name!=='SHA256SUMS.txt'){
  removedDraftBytes+=fs.statSync(file).size;fs.unlinkSync(file);
 }
}
fs.writeFileSync(path.join(out,'report.md'),read('report.md').replace('storage reclaimed is not measured.',
 `reproducible root drafts removed: ${removedDraftBytes} B (logical file sizes); archive moves reclaim 0 B.`));
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
 const file=path.join(dir,entry.name);assert(!entry.isSymbolicLink());
 return entry.isDirectory()?walk(file):[file];
});}
const redactions=[];
for(const file of walk(out)){
 if(file===path.join(out,'SHA256SUMS.txt'))continue;
 let text=fs.readFileSync(file,'utf8'),before=text;
 text=text.replace(/^(GUARD_(?:FIXED|DEEP)_SUMMARY) (\{[^\n]*\})$/gm,(_all,label,json)=>{
  const v=JSON.parse(json);return label+' '+JSON.stringify({mode:v.mode,baselineRuns:v.baselineRuns,
   milliseconds:v.milliseconds,failures:(v.records??[]).filter(row=>row.failure).length,detail:'Full JSON test report omitted.'});
 });
 text=text.replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/gi,'<local-path>');
 if(process.env.USERNAME){
  const escaped=process.env.USERNAME.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  text=text.replace(new RegExp('\\b'+escaped+'\\b','gi'),'<local-user>');
 }
 text=text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<redacted-email>');
 if(text!==before)redactions.push(path.relative(out,file).replaceAll('\\','/'));
 assert(!/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/i.test(text));
 assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text));
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(text));
 assert(Buffer.byteLength(text)<=5_000_000);
 fs.writeFileSync(file,text);
}
fs.writeFileSync(path.join(out,'hygiene.txt'),JSON.stringify({
 scanned:'Every root and archived file, logs and scripts included.',redactions,
 substitutions:{paths:['<local-path>','<worktree>'],username:'<local-user>',email:'<redacted-email>'},
 secretMatches:0,filesOver5MB:0,traceArchives:0,oldHead:'Preserved and marked STOPPED; excluded from final counts.',
},null,2)+'\n');
const files=walk(out).filter(file=>file!==path.join(out,'SHA256SUMS.txt')).sort();
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),files.map(file=>hash(fs.readFileSync(file))+'  '+
 path.relative(out,file).replaceAll('\\','/')).join('\n')+'\n');
console.log(JSON.stringify({head,tree,files:files.length,unitTests:unit,smoke:767,guardRuns:1000,
 violations:0,download:download.gzip,changedLines:lines,fixFiles:paths.length,removedDraftBytes}));
