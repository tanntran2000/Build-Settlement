import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
const expected=JSON.parse(fs.readFileSync(path.join(out,'f1-engine.txt'),'utf8')).head;
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
const prefix='final3-';
const read=name=>fs.readFileSync(path.join(out,name),'utf8');
const data=name=>JSON.parse(read(name+'.txt'));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
function git(args){const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
function passed(name){const log=read(prefix+name+'.txt');assert(log.includes('HEAD '+expected),name+' head');assert(/\nEXIT 0\n/.test(log),name+' exit');return log;}
assert.equal(git(['rev-parse','HEAD']),expected);
assert.equal(git(['rev-parse','origin/feat/work-slots-rules']),expected);
assert.equal(git(['status','--porcelain']),'');
const tree=git(['rev-parse','HEAD^{tree}']);
assert.deepEqual(git(['diff','--name-only','55186cdea7701fe941441cb666dbea00b46341d8..HEAD']).split('\n'),[
 'tests/e2e/character-life-navigation.helpers.ts','tests/e2e/character-life-navigation.spec.ts',
 'tests/e2e/mansion-rooms.spec.ts','tests/e2e/world-npc-session.spec.ts',
]);
for(let i=1;i<=7;i++)passed('gate-'+i);
for(const name of ['push','browser','engine-build','schema-run','scan-run','download-run',
 'sameness-run','sameness-all-run','timing-run','balance-run'])passed(name);
const focused=read('fix3-release-focused.txt');
assert(/\nEXIT 0\n/.test(focused));assert(/90 passed/.test(focused));
const firsts=[0,63,126,189,252,314,376,438];
const shards=firsts.map(first=>{passed('guard-run-'+first);return data('guard-'+first);});
assert.equal(shards.reduce((sum,row)=>sum+row.seeds,0),500);
assert.equal(shards.reduce((sum,row)=>sum+row.runs,0),1000);
assert(shards.every(row=>row.violations===0&&row.targetWeeks===104));
const rows=firsts.flatMap(first=>{
 const checkpoint=JSON.parse(read('guard-'+first+'.checkpoint.json'));
 assert.equal(checkpoint.head,expected);return checkpoint.rows;
});
assert.equal(rows.length,1000);
assert.equal(new Set(rows.map(row=>row.seed+':'+row.difficulty)).size,1000);
for(let seed=0;seed<500;seed++)for(const difficulty of ['normal','easy'])
 assert(rows.some(row=>row.seed===seed&&row.difficulty===difficulty));
const guard={head:expected,seeds:500,difficulties:2,runs:1000,targetWeeks:104,violations:0,
 completedWeeks:shards.reduce((sum,row)=>sum+row.weeksPlayed,0),fallen:shards.reduce((sum,row)=>sum+row.fallen,0),processes:8,coverage:{}};
for(const shard of shards)for(const [type,row]of Object.entries(shard.coverage)){
 const total=guard.coverage[type]??={tried:0,accepted:0};total.tried+=row.tried;total.accepted+=row.accepted;
}
fs.writeFileSync(path.join(out,'guard-summary.txt'),JSON.stringify(guard,null,2)+'\n');
const same=data('sameness'),all=data('sameness-all'),timing=data('timing'),balance=data('balance'),download=data('download');
assert(same.equal&&all.equal&&same.weeks===1200&&all.weeks===1200);
assert.equal(all.posts.length,16);assert.equal(download.head,expected);assert(download.gzip<240000);
for(const variant of ['main','f1']){
 const metadata=data(variant+'-engine');assert.equal(metadata.head,variant==='main'?base:expected);
 assert.equal(metadata.sha256,digest(fs.readFileSync(path.join(out,variant+'-engine.cjs'))));
}
const browserProgress=data('browser-progress');
assert.equal(browserProgress.head,expected);assert.equal(browserProgress.failed,0);
assert.equal(browserProgress.completed,browserProgress.total);assert.equal(browserProgress.status,'passed');
assert.equal(browserProgress.total,767);assert.equal(browserProgress.passed,767);
const nums=git(['diff','--numstat',base+'...HEAD']).split('\n').map(line=>line.split('\t'));
const changed=nums.map(row=>row[2]),without=nums.filter(row=>!row[2].includes('/fixtures/'));
const added=without.reduce((sum,row)=>sum+Number(row[0]),0),removed=without.reduce((sum,row)=>sum+Number(row[1]),0);
const products=changed.filter(file=>file.startsWith('packages/')&&!file.includes('/__tests__/'));
const allow=new Set([
 ...['data/npc-posts.json','data/validate.ts','data/check.ts','data/tuning.json','posts/catalog.ts','posts/rules.ts','posts/invariants.ts','trial/items.ts','trial/society.ts','trial/state.ts','trial/types.ts','world/npc.ts','world/npc-generator.ts','index.ts'].map(p=>'packages/core/src/'+p),
 ...['upgrade-v22.ts','upgrade-v21.ts','session-records.ts','character-life-save.ts','world-session-save.ts','index.ts'].map(p=>'packages/persistence/src/'+p),
 ...['world-npc.ts','world-npc-apply.ts','character-life-command.ts','character-life-observation.ts','mansion-command.ts','npc-acquisition.ts','npc-interaction-week.ts','npc-life-week.ts','npc-bonds-week.ts','tile-trial-week.ts','tile-trial-apply.ts','workshop-operation.ts','order-week.ts','crime-week.ts','craft-week.ts','society-facilities.ts'].map(p=>'packages/simulation/src/'+p),
 ...['character-life-session.ts','world-npc-session.ts','world-session.ts','items-view.ts','CharacterLifeCharacters.svelte'].map(p=>'packages/ui/src/'+p),
]);
assert.deepEqual(products.filter(file=>!allow.has(file)),[]);
fs.writeFileSync(path.join(out,'changed-files.txt'),changed.join('\n')+'\n');
fs.writeFileSync(path.join(out,'extra-existing-tests.md'),`# Existing tests outside Step 0 section 2\n\nApproved by owner release at plan 8dff42bc; old gameplay digests and numeric results are preserved.\n\n- packages/simulation/src/__tests__/law-week.test.ts: remove only garrison beside rulesetId/laws for the frozen old-society comparison.\n- packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts: strip v23 metadata in v18Projection; mark the four existing post holders as leads.\n- packages/simulation/src/__tests__/guard-bot.test.ts: registry 67 to 68; add real prepared SET_POST_LEAD coverage while retaining the fixed baselines and per-command assertions.\n\nBrowser release at f99268a2, plus one-line helper release d8fd3643, covers exactly four files since 55186cde:\n\n- character-life-navigation.helpers.ts: add a resident in each named building, with matching custom NPC/profile ids and postLead true; preserve Guild offers; validate the complete session.\n- character-life-navigation.spec.ts: prepare the prescribed one-place-left states; assert the exact five refusal texts; show the remaining Farm resident after Unassign. All other assertions remain.\n- mansion-rooms.spec.ts: remove garrison beside mansion from its synthetic v14 city row.\n- world-npc-session.spec.ts: retain Farm in the available list after one of its two places is taken.\n`);
const unitCount=/Tests\s+(\d+) passed/.exec(read(prefix+'gate-6.txt'))?.[1];assert(unitCount);
const commits=git(['log','--reverse','--format=%H %s',base+'..HEAD']);
const timingRows=timing.rows.map(row=>`| ${row.name} | ${row.posted} | ${row.bonds} | ${row.stats.aloneMain.median.toFixed(3)} / ${row.stats.aloneMain.p95.toFixed(3)} | ${row.stats.aloneF1.median.toFixed(3)} / ${row.stats.aloneF1.p95.toFixed(3)} | ${row.stats.alternatingMain.median.toFixed(3)} / ${row.stats.alternatingMain.p95.toFixed(3)} | ${row.stats.alternatingF1.median.toFixed(3)} / ${row.stats.alternatingF1.p95.toFixed(3)} | ${row.saveBytes} |`).join('\n');
const balanceRows=balance.rows.map(row=>`| ${row.mode} | ${row.goldMilli} | ${row.goodsMilli} | ${row.goodsServedMilli} | ${row.goodsRevenueMilli} | ${row.security} |`).join('\n');
fs.writeFileSync(path.join(out,'report.md'),`# P7-F F1 final delivery

Pushed head: **${expected}**, tree **${tree}**, branch feat/work-slots-rules. Base: ${base}, tree 8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87. Working tree clean; origin matches. No PR, review or merge.

1. Scope and commits: ${changed.length} changed files, ${products.length} product files, all product paths in the approved F1 allowlist. ${added} added + ${removed} removed = **${added+removed} changed lines excluding paths containing /fixtures/**. changed-files.txt lists every path; extra-existing-tests.md lists all additions outside Step 0 section 2. Binding 13e70ec5; owner releases 3f964021, 8dff42bc, f99268a2 and d8fd3643. The last two commits change exactly the four approved browser files. No volunteers/training, trained Security/saved lives/NPC Watch guards or new UI card/text/button.

\`\`\`text
${commits}
\`\`\`

2. RED and final gates: new RED suites 59 failed/4 passed; workspace RED 646 failed/5913 passed plus one parse-error suite, exit 1. Corrected RED 62 failed/130 passed across eight files, exit 1. All GREEN slice typechecks exited 0. The released browser correction passed **90/90** before its commit. At the exact final head, gates 1 through 7 all exited 0; architecture 154/154; unit **${unitCount}/${unitCount}**, 267 files; UI 0 errors/0 warnings. Full **CI=1** smoke: **${browserProgress.passed} passed, ${browserProgress.skipped} skipped, ${browserProgress.failed} failed**, exit 0. No gameplay digest, numeric expectation, timeout or compiler setting was loosened. Browser refusal assertions use the exact owner-approved text.

3. Guard and sameness: eight processes, seeds 0-499, both difficulties, target 104 weeks: **1000 runs, 0 violations**, ${guard.completedWeeks} actual weeks, ${guard.fallen} terminal-fallen games under existing rules. Deep SET_POST_LEAD: tried ${guard.coverage.SET_POST_LEAD.tried}, accepted ${guard.coverage.SET_POST_LEAD.accepted}; prepared unit cases prove assignment and lead changes are accepted. Sameness 40x30 weeks for Farm/Barracks/Watch House and a separate 40x30 for all 16 manager types: every result/state/report equals main after removing only postLead/garrison and mapping ruleset 23 to 22. Ten v23 fixtures and catalog golden differ only in metadata; frozen v22 unchanged. Proof and pattern scan are in schema-proof.txt and diff-scan.txt.

4. Isolated timing and balance: timing started only after browser/guard/sameness/balance finished. Clone outside timer, 32 warmups per variant, 200 alone samples per variant, 200 AB/BA pairs. The P7-H guild town keeps 100 women and 3 known women; the latter are past encounters at week 2 to satisfy current-main log proof. The other P7-H town has 100 city women aged 30-49. Full-team town: 100 posted women, 250 bonds, three Barracks with valid imported labels. Main comparator keeps women/buildings/bonds and unposts helpers because main permits one NPC per building. Values below are median / p95 in ms.

| Town | F1 posted | Bonds | Main alone | F1 alone | Main alternating | F1 alternating | F1 save, B |
|---|---:|---:|---:|---:|---:|---:|---:|
${timingRows}

All F1 medians below 50 ms and 100-NPC saves below 1048576 B. Cloud speed comparison remains the independent Tester's task.

Balance: 30 generated women, identical funded town, 52 complete weeks per layout, no retuning. **Item prices first:** final common/rare/epic prices are reported by item in balance.txt. The table is an observation of this fixture, not a universal equivalence claim.

| Layout | GoldMilli | Final goodsMilli | Total servedMilli | Total goods revenueMilli | Final Security |
|---|---:|---:|---:|---:|---:|
${balanceRows}

5. Download and delivery: **${download.gzip} B gzip**, below 240000. Difference from the supplied TUF reference 235431 B: ${download.gzip-235431} B; the base reference was not rebuilt in this run. Catalog 846 B raw / 380 B gzip. Eager JS/CSS counted from HTML with the same method as first-download.spec.ts. Engine head/tree/hash metadata verifies the base/final source bundles. SHA256SUMS covers every retained file; no email, secret, machine path, trace.zip, file over 5 MB or full JSON test report.

Interrupted run disclosure: the earlier 55186cde browser/bot processes were killed on connection loss, exit 1073807364, without final results. Run 15 at 13a67868 was interrupted by the Orchestrator because the later browser correction required a new head. No old job remained alive on resume; stale completion notices were ignored. All required gates and measurements above were rerun at the final head; interrupted counts were not counted. Guard checkpoints bind each completed run to the engine hash/head.

Corrections and delivery hygiene: HOLD 1/2/3 were owner-released; no open HOLD. HOLD 3's two fixture failures and the one-line release are retained in the focused logs. Local tooling corrections included the PowerShell call operator, text-match counting, preserving a BOM, correcting a rejected duplicate-target patch, actual servedMilli field, clearing wild plots in sameness, and a valid planning clock for timing. No product rule changed for these corrections. The previous HOLD/interim report, hashes and stale measurements were replaced. Machine paths in command headers/output are replaced by <local-path> or <worktree>; usernames by <local-user>; email addresses by <redacted-email>. Every retained file, including logs and reproduction scripts, is scanned again; hygiene.txt names any additional replacements. Full guard JSON test reports are reduced to counts. No amend/reset/stash/clean/force-push, dependency install or additional worktree. Retain p6c-c1 for the Tester; storage reclaimed is not measured.

Next action (1 minute): Orchestrator takes this head and packet for the independent Tester pass before opening the PR.
`);
const keep=new Set(['report.md','changed-files.txt','extra-existing-tests.md','REPRODUCE.md','run.mjs','gates.mjs','browser.mjs','progress-reporter.cjs','engine-build.mjs','measure.cjs','schema-proof.mjs','scan-diff.mjs','download.mjs','finalize-final2.mjs','main-engine.cjs','f1-engine.cjs','main-engine.txt','f1-engine.txt','schema-proof.txt','diff-scan.txt','download.txt','sameness.txt','sameness-all.txt','balance.txt','timing.txt','browser-progress.txt','guard-summary.txt','red-new.txt','red-suite.txt','red-corrected.txt','core-slice-typecheck.txt','teams-slice-typecheck-final.txt','bot-slice-typecheck.txt','core-commit.txt','teams-commit.txt','bot-commit.txt','browser-fixture-commit.txt','browser-schema-fix.txt']);
keep.add('browser-schema-red.md');
for(const name of ['fix3-focused.txt','fix3-focused-corrected.txt','fix3-release-focused.txt',
 'browser-two-places-commit.txt','read-progress.mjs'])keep.add(name);
for(let gate=1;gate<=7;gate++)keep.add(prefix+'gate-'+gate+'.txt');
for(const name of ['push','browser','engine-build','schema-run','scan-run','download-run',
 'sameness-run','sameness-all-run','timing-run','balance-run'])keep.add(prefix+name+'.txt');
for(const first of firsts){keep.add('guard-'+first+'.txt');keep.add(prefix+'guard-run-'+first+'.txt');}
const redactedFiles=[];
for(const entry of fs.readdirSync(out,{withFileTypes:true})){
 if(!entry.isFile())continue;
 const file=path.resolve(out,entry.name);assert(file.startsWith(path.resolve(out)+path.sep));
 if(!keep.has(entry.name)&&entry.name!=='SHA256SUMS.txt'){fs.unlinkSync(file);continue;}
 if(entry.name==='SHA256SUMS.txt')continue;
 let text=fs.readFileSync(file,'utf8');
 text=text.replace(/^(GUARD_(?:FIXED|DEEP)_SUMMARY) (\{[^\n]*\})$/gm,(_all,label,json)=>{
  const v=JSON.parse(json);return label+' '+JSON.stringify({mode:v.mode,baselineRuns:v.baselineRuns,milliseconds:v.milliseconds,failures:(v.records??[]).filter(row=>row.failure).length,detail:'Full JSON test report omitted.'});
 });
 if(entry.name===prefix+'gate-4.txt'){
  const start=text.indexOf('{'),end=text.lastIndexOf('}'),v=JSON.parse(text.slice(start,end+1));
  text=text.slice(0,start)+JSON.stringify({violations:v.violations,cycles:v.cycles,errors:v.errors,detail:'Full graph omitted.'},null,2)+text.slice(end+1);
 }
 const before=text;
 text=text.replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>]+/gi,'<local-path>');
 if(process.env.USERNAME){
  const escaped=process.env.USERNAME.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  text=text.replace(new RegExp('\\b'+escaped+'\\b','gi'),'<local-user>');
 }
 text=text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<redacted-email>');
 if(text!==before)redactedFiles.push(entry.name);
 assert(!/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>]+/i.test(text),entry.name+' machine path');
 assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text),entry.name+' email');
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(text),entry.name+' secret');
 fs.writeFileSync(file,text);
}
fs.writeFileSync(path.join(out,'hygiene.txt'),JSON.stringify({
 method:'Every retained file, including logs and scripts: machine paths, local username, email and known secret patterns; max 5 MB.',
 loggerReplacements:{machinePaths:['<local-path>','<worktree>'],username:'<local-user>',email:'<redacted-email>'},
 additionalRedactedFiles:redactedFiles,secretMatches:0,fullGuardJsonReports:'replaced by counts',
 oldOutputs:'Prior HOLD/interim report, hashes and stale measurements replaced; killed runs excluded.',
},null,2)+'\n');
const names=fs.readdirSync(out).filter(name=>name!=='SHA256SUMS.txt'&&fs.statSync(path.join(out,name)).isFile()).sort();
const sums=names.map(name=>{const bytes=fs.readFileSync(path.join(out,name));assert(bytes.length<=5_000_000,name+' size');return digest(bytes)+'  '+name;});
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),sums.join('\n')+'\n');
console.log(JSON.stringify({head:expected,tree,files:names.length,products:products.length,changedLines:added+removed,unitTests:unitCount,browser:browserProgress.passed,guardRuns:guard.runs,violations:0,download:download.gzip}));
