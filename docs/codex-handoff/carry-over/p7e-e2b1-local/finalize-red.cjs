'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1', folder='C:/Users/ADMIN/.t3/local-drafts/p7e-e2b1', old='C:/Users/ADMIN/.t3/local-drafts/p7e-e2b';
const delivery=path.join(folder,'delivery'), read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'), write=(f,s)=>fs.writeFileSync(f,s.trimEnd()+'\n','utf8');
const git=(...args)=>cp.execFileSync('git',args,{cwd:root,encoding:'utf8',windowsHide:true}).trimEnd(), sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const baseline=JSON.parse(read(path.join(delivery,'baseline.json'))), red=JSON.parse(read(path.join(delivery,'red.json')));
const verbose=read(path.join(delivery,'runner/e2b1-long-contact-evidence.txt')), cfg=JSON.parse(read(path.join(folder,'p7e-e2b1-run.json'))), oldCfg=JSON.parse(read(path.join(old,'p7e-e2b-run.json')));
const tests=['packages/core/src/ntr/__tests__/npc-ntr-data.test.ts','packages/simulation/src/__tests__/npc-ntr-week.test.ts'];
const cases=red.testResults.flatMap(s=>s.assertionResults.map(t=>({...t,file:s.name.slice(root.length+1)})));
const target=n=>/^(C16_|E2B1_|D00[123] )/.test(n), failed=cases.filter(t=>t.status==='failed'), passed=cases.filter(t=>!target(t.fullName));
assert.equal(baseline.numPassedTests,168);assert.equal(baseline.numFailedTests,0);
assert.equal(red.numTotalTests,197);assert.equal(red.numFailedTests,37);assert.equal(red.numPassedTests,160);assert.equal(red.numPendingTests,0);assert.equal(red.numTodoTests,0);
assert.equal(cases.length,197);assert.equal(failed.length,37);assert.equal(passed.length,160);
assert(cases.filter(t=>target(t.fullName)).every(t=>t.status==='failed'));assert(passed.every(t=>t.status==='passed'));
assert(failed.every(t=>tests.includes(t.file)&&t.failureMessages.every(m=>m.startsWith('AssertionError:'))));
assert(/Tests\s+37 failed\s+\|\s+160 passed\s+\(197\)/.test(verbose));
assert.deepEqual(Object.keys(cfg).sort(),Object.keys(oldCfg).sort());assert.equal(cfg.quietRounds,oldCfg.quietRounds);assert.equal(cfg.quietIntervalSec,oldCfg.quietIntervalSec);
assert.equal(cfg.allowlist.length,7);assert.equal(cfg.worktree,root);assert.equal(cfg.base,'d1265edd102df4185ddf4a36d9517952ca05f367');assert.equal(git('rev-parse','HEAD'),cfg.base);
const status=git('status','--porcelain=v1','--untracked-files=all');
assert.deepEqual(status.split(/\r?\n/).filter(Boolean).map(s=>s.slice(3)).sort(),tests.slice().sort());
const check=cp.spawnSync('git',['diff','--check'],{cwd:root,encoding:'utf8',windowsHide:true});assert.equal(check.status,0);
const productPins=cfg.allowlist.filter(p=>!tests.includes(p)).map(file=>{const committed=git('rev-parse','HEAD:'+file),current=git('hash-object','--path='+file,file);assert.equal(current,committed);return{file,committed,current};});
const oracle='packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json',oracleBlob=git('rev-parse','HEAD:'+oracle);
assert.equal(git('hash-object','--path='+oracle,oracle),oracleBlob);
const oracleBytes=cp.execFileSync('git',['cat-file','blob',oracleBlob],{cwd:root,windowsHide:true,maxBuffer:10000000});
assert.equal(sha(oracleBytes),'010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834');
const planBlob=git('rev-parse','origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md');
assert.equal(planBlob,'dae6040d5c7e7caa23465c446dda290a9df64e28');
const planHash=sha(cp.execFileSync('git',['cat-file','blob',planBlob],{cwd:root,windowsHide:true}));
assert.equal(planHash,'838fbca88d9333d8add01eb2b9b406ee092697e8daab1e5b20475b8c352d01e1');
const sourcePins=tests.map(file=>{const bytes=fs.readFileSync(path.join(root,file)),s=bytes.toString('utf8');assert(!bytes.subarray(0,3).equals(Buffer.from([239,187,191])));assert(!/(?<!\r)\n/.test(s));assert(!/(?:\r?\n){2}$/.test(s));return{file,bytes:bytes.length,sha256:sha(bytes),bom:false,eol:'CRLF'};});
const actualError='npc-ntr.json#regulars.familiarFace: unexpected field';
function values(name){
 if(/^D00[123] /.test(name))return['Full familiarFace {10,4,15,60} and exact 16-row postClassWeights','Legacy familiarFacePercent=30; both new fields absent'];
 if(name.startsWith('C16_DATA_PERCENT'))return['npc-ntr.json#regulars.familiarFace.'+/familiarFace\.(\w+)/.exec(name)[1]+': expected integer in [0, 100]',actualError];
 if(name.startsWith('C16_DATA_DIVISOR rejects'))return['npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100]',actualError];
 if(name.startsWith('C16_DATA_DIVISOR accepts'))return['Exact accepted catalog with divisor '+name.split(' ').at(-1)+'; no error','actual undefined; CatalogError: '+actualError];
 if(name.startsWith('C16_DATA_POST')){
  const rules=[['missing post','regulars.postClassWeights.farm: expected object'],['extra post','regulars.postClassWeights.unknown: unexpected field'],['unknown class','regulars.postClassWeights.farm.unknown: unexpected field'],['negative weight','regulars.postClassWeights.farm.free: expected integer >= 0'],['fractional weight','regulars.postClassWeights.farm.free: expected integer >= 0'],['zero-sum row','regulars.postClassWeights.farm: expected positive row sum'],['obsolete flat field','regulars.familiarFacePercent: unexpected field']];
  return['npc-ntr.json#'+rules.find(([label])=>name.includes('rejects '+label+' '))[1],actualError];
 }
 if(name.startsWith('E2B1_REGULAR'))return['Draws .099999/.1 produce [r1 Aldric, none], preserving exact lane/body history','Both create r1 Aldric (Makers); second event is rerouted instead of Strangers'];
 if(name.startsWith('C16_CONTACT'))return['Paired lower/exact edge gives [one regular, none], exact pre-gain lane/body and own-post class',/Live 100|own post Live 40/.test(name)?'Both give no regular under flat 30%; first regular is missing':/own post zero|own post Live 4/.test(name)?'Both create Makers regulars with old Slum weights; expected Free then none':'Both create a regular under flat 30%; exact-edge branch should be Strangers'];
 if(name.startsWith('C16_POST_CLASSES'))return['29 samples: Farm Free5/Bound24; Workshop Makers29; Town Hall Merchants29; Hospital Luminaries29; Drug Store Slum','All five use {free:1,makers:6,luminaries:3,merchants:4,bound:15}'];
 if(name.startsWith('C16_REGULAR_STREAM'))return['Face .2 rejects; Strangers Live4/Core1/body Strangers; draws [.2,.25,.75]','Draw/factory assertions pass; old threshold creates r1 Pell (Makers), lane/body rerouted'];
 throw Error('Unclassified failure '+name);
}
const failures=failed.map(t=>{const locations=[...t.failureMessages.join('\n').matchAll(/(packages\/(?:core|simulation)\/src\/[^\n()]*?\.test\.ts:\d+:\d+)/g)].map(m=>m[1]);assert(locations.length);const[expected,actual]=values(t.fullName);
 if(/C16_DATA_(PERCENT|POST)|C16_DATA_DIVISOR rejects/.test(t.fullName)){assert(verbose.includes('Expected: "'+expected+'"'));assert(verbose.includes('Received: "'+actualError+'"'));}
 return{file:t.file,test:t.fullName,expected,actual,assertion:locations[0],caseLocation:locations.at(-1),durationMs:t.duration,failureMessages:t.failureMessages};});
const phases=['e2b1-install','e2b1-baseline','e2b1-long-contact-r1','e2b1-long-contact-evidence'].map(label=>{const s=read(path.join(delivery,'runner',label+'.txt'));return{label,start:s.match(/^UTC start: (.*)$/m)[1],end:[...s.matchAll(/^UTC end: (.*)$/gm)].at(-1)[1],commandExit:Number(s.match(/^Exit code: (.*)$/m)[1]),runnerExit:0};});
const state={utc:new Date().toISOString(),builder:'gpt-6.1-sol / xhigh',base:cfg.base,tree:git('rev-parse','HEAD^{tree}'),baseline:{passed:168,failed:0},red:{total:197,failures:37,controls:160,unexpectedPasses:0,setupFailures:0,skipped:0},failures,passedControls:passed.map(t=>({file:t.file,test:t.fullName,status:t.status,durationMs:t.duration})),phases,productPins,sourcePins,oracle:{blob:oracleBlob,bytes:oracleBytes.length,sha256:sha(oracleBytes)},plan:{blob:planBlob,sha256:planHash},status,diffStat:git('diff','--stat'),diffCheckExit:check.status,worktrees:git('worktree','list','--porcelain')};
write(path.join(delivery,'RED-RESULTS.json'),JSON.stringify(state,null,2));
write(path.join(delivery,'RED.patch'),cp.execFileSync('git',['diff','--',...tests],{cwd:root,encoding:'utf8',windowsHide:true}));
const esc=s=>s.replaceAll('|','\\|').replaceAll('\n',' ');
const report=[
'# E2b.1 setup + RED — HOLD','','**37 intended failures / 160 passing controls; 197 total. Baseline 168/168 passed.** No unexpected pass, setup failure, skip or failure outside the two approved test files.',
'','Builder **gpt-6.1-sol / xhigh**. Owner Tân: **"Duyệt cả 5 theo A"**. Brief 66d4b46; plan Correction 16 at 9e870f8b, blob '+planBlob+', SHA-256 '+planHash+'. Spec v0.10 unchanged.',
'','HEAD/base **'+cfg.base+'**, tree **'+state.tree+'**, branch **'+cfg.branch+'**. Worktree: '+root+'. No product edit, commit, push, build, server, full gates or timing measurement.',
'','## Runs and times','','| Phase | UTC start | UTC end | Command exit | Runner exit |','|---|---|---|---:|---:|',...phases.map(p=>'| '+p.label+' | '+p.start+' | '+p.end+' | '+p.commandExit+' | '+p.runnerExit+' |'),
'','One unchanged-code verbose RED capture was necessary because JSON abbreviated actual values; it reproduced 37/160 and preserves full Expected/Received diffs in runner/e2b1-long-contact-evidence.txt. Vitest exit 1 is expected; red: runner exit 0. No test/product changed between captures.',
'','## Test design and preserved controls',
'','Chance edges are paired into one full-output assertion: the below-threshold success already works under old 30%, but its boundary refusal must fail. The former two zero-Live rows become one exact regular/lane/body-history pair. Nine new pairs cover own-post zero, Live 4/40/100 with/without post, unrounded Live1 and a Tavern event with a post but no post bonus.',
'','Unrelated malformed-data cases now clone current raw JSON through currentData(), keeping every exact existing error expectation. This prevents the new EXPECTED shape from masking untouched controls with the old validator’s unknown-field error. D001-D003 retain the full independently specified new catalog literal. New long-contact malformed cases use that new literal. Old flat-percent malformed rows are replaced by the new percent/divisor/post-map cases.',
'','The renamed unposted-Hall histogram keeps its assertion unchanged and passes. The combined five-post histogram catches the four new staff distributions while keeping Drug Store’s Slum control. The active-stream test passes exact face/class/name draw 1/2/3 checks and fails only at the new rejection outcome. No assertion, timeout, threshold or oracle was weakened.',
'','## Every intended failure: expected vs actual','','All cases fail in assertion code, not fixture construction. New malformed catalog rows reach exactError’s exact message comparison; old code rejects familiarFace before the intended leaf rule. Full evidence: red.json, RED-RESULTS.json and the verbose runner log.',
'','| Test | Expected | Actual on unchanged E2a | Failing assertion / case |','|---|---|---|---|',...failures.map(t=>'| '+esc(t.test)+' | '+esc(t.expected)+' | '+esc(t.actual)+' | '+t.assertion+(t.caseLocation===t.assertion?'':' / '+t.caseLocation)+' |'),
'','## All 160 passing controls','','Includes four full no-route oracle scenarios (8/7/7/6 stored results), all four 30% extra-act rows, existing no-event stream/generator pins, caps/settling/body/outcome controls and the unchanged unposted-Hall histogram.',
'','| Test | File | Result |','|---|---|---|',...passed.map(t=>'| '+esc(t.fullName)+' | '+esc(t.file)+' | passed |'),
'','## Git/source identity','','Only the two approved test paths are modified. All five production blobs match HEAD after Git clean filters. Test files remain CRLF/no BOM/no blank EOF. Oracle '+oracleBlob+', '+oracleBytes.length+' B, SHA-256 '+sha(oracleBytes)+' is unchanged and never recaptured. npm ci did not change the lockfile.',
'','~~~text','git status --porcelain=v1 --untracked-files=all',status,'','git diff --stat',state.diffStat,'','git diff --check','exit 0; no output','~~~',
'','## Paperwork and retained environments','','The old p7e-e2b STEP0-HOLD housekeeping placeholder and README are refreshed. Its real LF manifest is generated after all writes. No cleanup was repeated: prior observed reclaimed bytes 130101248; five dangling npm junctions remain untouched; reclaimed this turn 0 B.',
'','Retain this E2b.1 worktree and its uncommitted RED tests for review/next release. Root clone and unrelated city worktree remain unchanged. Native handoff cannot enforce the explicit worktree path and detaches the session, so the authorized git worktree command used the exact brief path/base. No delegate/new thread.',
'','**HOLD. Next action: inspect this table and independently review RED before releasing GREEN.**'
].join('\n');
write(path.join(delivery,'RED-REPORT.md'),report);
function section(content,prefix,body){const h=[...content.matchAll(/^## .*$/gm)],i=h.findIndex(m=>m[0].startsWith(prefix));assert(i>=0&&i+1<h.length);return content.slice(0,h[i].index+h[i][0].length)+'\n\n'+body+'\n\n'+content.slice(h[i+1].index);}
const housekeeping=[
'Refreshed under brief 66d4b46. These are the prior Step 0 cleanup facts, not another removal.',
'','git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2a-c15-tuf exited **0**; git branch -d feat/p7e-e2a-ntr-week exited **0**. Status and origin/main..HEAD were empty; merge-base --is-ancestor HEAD origin/main exited **0**. Only reproducible ignored outputs, no nested repo or referencing process.',
'','C: free bytes **316864188416 → 316994289664**, observed increase **130,101,248 B**. Regular files removed totalled 117865872 logical bytes; the disk-free delta is a shared-volume observation.',
'','The checkout registration and .git pointer were removed. **Five dangling npm junctions** remain at p7e-e2a-c15-tuf/node_modules/@haven/{content,core,persistence,simulation,ui}, untouched; 0 regular files/0 logical file bytes. No force/manual cleanup.',
'','Root checkout and unrelated city worktree retained unchanged. Remote evidence/p7e-e2a-c15-tuf verified at **8c213b080ea4ab4e620cbc90595d35e597af9bec**, not deleted. E2b.1 now uses its separately authorized worktree. Reclaimed this turn: **0 B**.'
].join('\n');
let hold=section(read(path.join(old,'STEP0-HOLD.md')),'## Housekeeping result',housekeeping);
hold=hold.replace('## Pinned authority and execution state','Owner release 2026-12-19: **"Duyệt cả 5 theo A"**. Correction 16 accepts the choices and splits E2b.1/E2b.2. This is the historical Step 0 record; active RED evidence is in ../p7e-e2b1/delivery/RED-REPORT.md.\n\n## Pinned authority and execution state');
write(path.join(old,'STEP0-HOLD.md'),hold);
let oldReadme=section(read(path.join(old,'README.md')),'## Housekeeping',housekeeping);
oldReadme=section(oldReadme,'## Draft verification','Packaging refreshed under brief 66d4b46: config/allowlist JSON parse; factual cleanup section; real LF checksum manifest generated after these edits. The original Step 0 claims no implementation/test PASS. Later E2b.1 RED evidence is separate.');
oldReadme=oldReadme.replace('**Open STEP0-HOLD.md and review its five numbered owner decisions.**','**Historical Step 0: all five option-A choices were approved by "Duyệt cả 5 theo A".** Packaging refreshed with E2b.1 RED.');
write(path.join(old,'README.md'),oldReadme);
write(path.join(folder,'README.md'),[
'# E2b.1 setup + RED handback','','**HOLD: 37 intended failures, 160 passing controls; baseline 168/168.** Builder **gpt-6.1-sol / xhigh**. No product edit, commit or push.',
'','Open [RED-REPORT.md](delivery/RED-REPORT.md) for every expected/actual and assertion line. RED-RESULTS.json includes all statuses/source hashes; RED.patch is the two-file review diff.',
'','| Item | Evidence |','|---|---|','| Binding | Brief 66d4b46; plan Correction 16 blob '+planBlob+' / SHA-256 '+planHash+'; owner "Duyệt cả 5 theo A" |','| Worktree | '+root+'; '+cfg.branch+'; HEAD/base '+cfg.base+'; tree '+state.tree+' |','| Setup | npm ci via shared runner: exit0, 181 packages; no lockfile/allowScripts change. esbuild install-script warning did not prevent baseline/RED execution. |','| Baseline | delivery/baseline.json and runner/e2b1-baseline.txt: 168/168, exit0 |','| RED | delivery/red.json and full verbose log: 197 total, 37 intended assertion failures, 160 passing controls; Vitest1 / runner0 |',
'','Only the two test paths changed within the exact seven-path allowlist. Five product blobs and the frozen oracle match HEAD. CRLF/no BOM and no blank EOF preserved. No full gates, smoke, build, timing or server.',
'','Execution ruling: the brief’s explicit worktree path is not selectable through native handoff, which also detaches the session. The authorized git worktree command used the specified path/base. No delegate/new thread; other checkouts untouched.',
'','Scripts retain reproducible test edits and evidence generation. All project executions used _shared/haven-run.cjs. Filesystem hashing/manifest verification is artifact bookkeeping. The extra verbose capture changed no code.',
'','Prior p7e-e2b housekeeping/README and real manifest are refreshed. Retain root clone, unrelated city worktree, this E2b.1 RED worktree and prior zero-file junction residue. Reclaimed this turn 0 B.',
'','SHA256SUMS.txt covers every file except itself, including scripts/config/logs/JSON/patch, generated after runner logs close.',
'','**Next action (under two minutes): open delivery/RED-REPORT.md and review the failure summary.**'
].join('\n'));
process.stdout.write(JSON.stringify({baseline:168,total:197,failures:37,controls:160,productBlobsUnchanged:5,oracleUnchanged:true,step0HousekeepingRefreshed:true,checksumPending:true})+'\n');
