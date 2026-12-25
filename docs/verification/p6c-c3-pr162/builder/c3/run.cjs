const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const input = path.join(process.env.TEMP, 'p6c-c3-inputs');
const delivery = 'C:/Users/ADMIN/.t3/local-drafts/p6c-c3';
fs.mkdirSync(delivery, {recursive:true});
function run(args, {cwd=wt, log, expected=0, bin='git'}={}) {
  const start=new Date().toISOString();
  const out=spawnSync(bin,args,{cwd,shell:false,encoding:'utf8',maxBuffer:64*1024*1024,env:{...process.env,NO_COLOR:'1',FORCE_COLOR:'0'}});
  const body=(out.stdout||'')+(out.stderr||'')+(out.error?'\n'+String(out.error):'');
  const packet=`UTC_START=${start}\nCWD=${cwd}\nCOMMAND=${JSON.stringify([bin,...args])}\n${body}\nEXIT_CODE=${out.status}\nUTC_END=${new Date().toISOString()}\n`;
  if(log) fs.appendFileSync(path.join(delivery,log),packet+'\n');
  if(!(expected==='zeroOrOne' ? out.status===0 || out.status===1 : expected==='nonzero' ? out.status!==null && out.status!==0 : out.status===expected)) { process.stdout.write(packet); throw Error('HOLD: expected exit '+expected+', got '+out.status); }
  return {stdout:out.stdout||'',body,packet,status:out.status};
}
const git=(args,options)=>run(args,options).stdout.trim();
function npm(args,options={}) {
  const npmCli=path.join(path.dirname(process.execPath),'node_modules','npm','bin','npm-cli.js');
  if(!fs.existsSync(npmCli)) throw Error('Helper path: npm-cli.js not found at '+npmCli);
  return run([npmCli,...args],{...options,bin:process.execPath});
}
function splitPatch(name) {
  return fs.readFileSync(path.join(input,name),'utf8').split(/(?=^diff --git )/m).filter(Boolean).map(text=>({file:text.match(/^diff --git a\/(.*?) b\//)[1],text}));
}
const phase=process.argv[2];
if(phase==='step0') {
  const base='560dc75337c1ee9612b3f0593b41c92fa31bdf20';
  const origin=git(['rev-parse','origin/main']);
  if(origin!==base) throw Error('HOLD: origin/main differs: '+origin);
  const sections=splitPatch('p6c-c3-tests.patch');
  const existing=['recipes-catalog.test.ts','gear.test.ts','npc-condition-data.test.ts','adult-items.test.ts','upgrade-v19.test.ts','guard-bot-self.test.ts','guard-bot.test.ts','npc-body-week.test.ts','npc-gear-week.test.ts','npc-interaction-simple.test.ts','crafting-view.test.ts','mansion-review-r3.test.ts'];
  const productAllowed=['packages/core/src/condition/gear.ts','packages/core/src/condition/rules.ts','packages/core/src/data/npc-condition.json','packages/core/src/data/recipes.json','packages/core/src/domain/canonical-state.ts','packages/core/src/interaction/rules.ts','packages/core/src/interaction/types.ts','packages/core/src/trial/items.ts','packages/core/src/world/npc-life.ts','packages/simulation/src/character-life-command.ts','packages/simulation/src/household-week.ts','packages/simulation/src/index.ts','packages/simulation/src/npc-body-week.ts','packages/simulation/src/npc-care-command.ts','packages/simulation/src/npc-gift-command.ts','packages/simulation/src/npc-interaction-command.ts','packages/simulation/src/tile-trial-week.ts','packages/simulation/src/workshop-operation.ts','packages/ui/src/npc-body-map-view.ts'];
  let report='# P6-C C3 Step 0\n\nBase and origin/main: '+origin+'\nBrief: c857e76e242333342ba3a535ddb6012cf2987260\nPlan/spec: 240c8342ef7482fdc3e1a745998bc8fdfe73231c\nOwner approval: Duyệt file và test C3\n\nAll 12 existing-test files follow Correction 5.10; canonical-state only adds an import and two tests. The guard command generator follows the three commands, condoms and inventory gifts. Product scope: C3.0–C3.3 with Corrections 1–5.\n';
  for(const section of sections) {
    if(!section.file.includes('/__tests__/')) throw Error('HOLD: test patch outside __tests__: '+section.file);
    const name=path.basename(section.file), added=section.text.includes('new file mode');
    if(!added && !existing.includes(name) && name!=='canonical-state.test.ts' && !section.file.endsWith('/guard-bot/commands.ts')) throw Error('HOLD: unapproved test '+section.file);
    report+='\n## '+section.file+'\n\n```diff\n';
    if(added) { report+='New file: npc-gift-command.test.ts, 257 lines.\n```\n';continue; }
    const original=git(['show','origin/main:'+section.file]).split(/\r?\n/);
    let oldLine=0,newLine=0;
    for(const line of section.text.split('\n')) {
      const hunk=line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
      if(hunk){oldLine=Number(hunk[1]);newLine=Number(hunk[2]);report+=line+'\n';continue;}
      if(!oldLine || line.startsWith('---') || line.startsWith('+++'))continue;
      if(line.startsWith('-')||line.startsWith(' ')) {
        if(original[oldLine-1]!==line.slice(1)) throw Error('HOLD: origin/main mismatch '+section.file+':'+oldLine);
        if(line.startsWith('-'))report+='- '+oldLine+': '+line.slice(1)+'\n';
        oldLine++;
      }
      if(line.startsWith('+')){report+='+ '+newLine+': '+line.slice(1)+'\n';newLine++;}
      else if(line.startsWith(' '))newLine++;
    }
    report+='```\n';
  }
  const products=splitPatch('p6c-c3-product.patch');
  if(products.length!==19||sections.length!==15)throw Error('HOLD: wrong file counts');
  for(const section of products)if(!productAllowed.includes(section.file))throw Error('HOLD: unapproved product file '+section.file);
  report+='\n## Product allowlist (19 files)\n\n'+products.map(s=>'- '+s.file).join('\n')+'\n';
  for(const name of ['p6c-c3-tests.patch','p6c-c3-product.patch']){
    const lines=fs.readFileSync(path.join(input,name),'utf8').split('\n');
    const plus=lines.filter(l=>l.startsWith('+')&&!l.startsWith('+++')).length, minus=lines.filter(l=>l.startsWith('-')&&!l.startsWith('---')).length;
    report+='\n'+name+': '+plus+' added, '+minus+' removed.\n';
  }
  report+='\nRead-only review: no unapproved existing assertion change or extra product file found. No dependency, ruleset, state-key or image addition. The 62 old recipes keep their existing pin; 26 new recipes have explicit inputs.\n';
  fs.writeFileSync(path.join(delivery,'step-0.md'),report,'utf8');
  fs.writeFileSync(path.join(delivery,'progress.md'),'# SDD ledger — plan: docs/superpowers/plans/2026-12-24-p6c-adult-items.md\n\nScope: C3.0–C3.3. Brief c857e76, plan/spec 240c8342.\nStep 0 complete: origin/main '+origin+', 15 test files and 19 product files approved.\nPre-flight: C3.0 preserves canonical validation; C3.1 recipes and Steel use existing C1 data; C3.2 uses existing condition keys; C3.3 passes the existing pending condom through completion. No interface conflict found.\nUser brief controls execution: supplied patches, one RED/GREEN pass, no extra diagnostics, external cloud review, no deletions. Evidence ledger lives in the requested delivery folder.\n','utf8');
  console.log(report.slice(report.indexOf('## Product allowlist')));
} else if(phase==='setup') {
  if(git(['status','--porcelain=v1'])!=='') throw Error('HOLD: worktree no longer clean');
  if(git(['rev-parse','HEAD'])!=='3eaeeb2c00ff1d59b58deb992463769be1ec538e')throw Error('HOLD: worktree head changed');
  console.log(run(['switch','-c','feat/p6c-c3','560dc75337c1ee9612b3f0593b41c92fa31bdf20'],{log:'setup.txt'}).packet);
  console.log(npm(['ci'],{log:'npm-ci.txt'}).packet);
  fs.appendFileSync(path.join(delivery,'progress.md'),'Setup complete: reused p6c-c1, branch feat/p6c-c3 from 560dc753; npm ci exit 0.\n');
} else if(phase==='red') {
  console.log(run(['apply','--index',path.join(input,'p6c-c3-tests.patch')],{log:'red-setup.txt'}).packet);
  const tree=git(['write-tree']);
  fs.writeFileSync(path.join(delivery,'red-metadata.json'),JSON.stringify({head:git(['rev-parse','HEAD']),tree,base:'560dc75337c1ee9612b3f0593b41c92fa31bdf20'},null,2)+'\n');
  if(tree!=='435cc1352bedc4a2682d2d9533696bf2fb3dec2e')throw Error('HOLD: RED tree '+tree);
  const focused=splitPatch('p6c-c3-tests.patch').map(s=>s.file).filter(s=>!s.endsWith('/guard-bot.test.ts')&&!s.endsWith('/guard-bot/commands.ts'));
  if(focused.length!==13)throw Error('Helper error: wrong focused list');
  fs.writeFileSync(path.join(delivery,'focused-files.json'),JSON.stringify(focused,null,2)+'\n');
  fs.writeFileSync(path.join(delivery,'red-tests.txt'),`TESTED_HEAD=${git(['rev-parse','HEAD'])}\nTESTED_TREE=${tree}\n\n`);
  const red=npm(['test','--',...focused],{log:'red-tests.txt',expected:1});
  const clean=red.body.replace(/\u001b\[[0-9;]*m/g,'');
  console.log(clean.split('\n').filter(line=>/failed|passed|FAIL|Cannot find|Failed Suites|Test Files|Tests |Duration|npc-gift-command/.test(line)).join('\n'));
  if(!/20 failed\s*\|\s*670 passed\s*\(690\)/.test(clean))throw Error('HOLD: RED totals differ');
  if(!/Failed to (?:resolve|load).*npc-gift-command|Cannot find.*npc-gift-command/s.test(clean))throw Error('HOLD: missing expected module load failure');
  const check=npm(['run','typecheck'],{log:'red-typecheck.txt',expected:'nonzero'}); console.log(check.packet);
  fs.appendFileSync(path.join(delivery,'progress.md'),'RED complete: tests-only tree '+tree+', 20 failed / 670 passed (690), npc-gift-command cannot load; typecheck nonzero as expected. See red-tests.txt and red-typecheck.txt.\n');
} else if(phase==='red-commit') {
  console.log(run(['commit','-m','test: P6-C C3 shop, potions, books and condoms'],{log:'commits.txt'}).packet);
  console.log('RED_COMMIT='+git(['rev-parse','HEAD']));
  fs.appendFileSync(path.join(delivery,'progress.md'),'RED commit: '+git(['rev-parse','HEAD'])+'\n');
} else if(phase==='green') {
  console.log(run(['apply','--index',path.join(input,'p6c-c3-product.patch')],{log:'green-setup.txt'}).packet);
  const tree=git(['write-tree']);
  if(tree!=='8f316e4940b6428bf0fd767eb54cfc5c26dce5c7')throw Error('HOLD: GREEN tree '+tree);
  const focused=JSON.parse(fs.readFileSync(path.join(delivery,'focused-files.json'),'utf8'));
  fs.writeFileSync(path.join(delivery,'green-focused.txt'),`TESTED_HEAD=${git(['rev-parse','HEAD'])}\nTESTED_TREE=${tree}\n\n`);
  const result=npm(['test','--',...focused],{log:'green-focused.txt'});
  const clean=result.body.replace(/\u001b\[[0-9;]*m/g,'');
  console.log(clean.split('\n').filter(line=>/C3_CHECK_MS|Test Files|Tests |Duration|passed|failed/.test(line)).join('\n'));
  if(!/761 passed\s*\(761\)/.test(clean)||!/13 passed\s*\(13\)/.test(clean))throw Error('HOLD: GREEN focused totals differ');
  fs.writeFileSync(path.join(delivery,'green-metadata.json'),JSON.stringify({head:git(['rev-parse','HEAD']),tree,focusedTests:761,focusedFiles:13},null,2)+'\n');
  fs.appendFileSync(path.join(delivery,'progress.md'),'GREEN focused complete: staged tree '+tree+', 761/761 in 13 files, exit 0.\n');
} else if(phase==='gates-push') {
  const head=git(['rev-parse','HEAD']), tree=git(['write-tree']);
  if(tree!=='8f316e4940b6428bf0fd767eb54cfc5c26dce5c7')throw Error('HOLD: staged tree changed before gates');
  fs.writeFileSync(path.join(delivery,'gates-1-7.txt'),`TESTED_HEAD_BEFORE_PRODUCT_COMMIT=${head}\nTESTED_STAGED_TREE=${tree}\nBASE=560dc75337c1ee9612b3f0593b41c92fa31bdf20\nThe supplied brief orders gates before the product commit; the final commit must have exactly this tested tree.\n\n`);
  const gates=[['git',['diff','--check','origin/main...HEAD']],['npm',['run','lint']],['npm',['run','typecheck']],['npm',['run','check:architecture']],['npm',['run','test:architecture']],['npm',['test']],['npm',['run','build']]];
  const outcomes=[];
  for(const [index,[bin,args]] of gates.entries()) {
    const log=`gate-${index+1}.txt`;
    fs.writeFileSync(path.join(delivery,log),`TESTED_HEAD_BEFORE_PRODUCT_COMMIT=${head}\nTESTED_STAGED_TREE=${tree}\n\n`);
    console.log('START_GATE_'+(index+1)+' '+new Date().toISOString());
    const result=bin==='git'?run(args,{log}):npm(args,{log});
    fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),result.packet+'\n');
    if(index===0) {
      const staged=run(['diff','--cached','--check'],{log});
      fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),staged.packet+'\n');
    }
    const clean=result.body.replace(/\u001b\[[0-9;]*m/g,'');
    if(index===5 && (!/5[,.]?702 passed\s*\(5[,.]?702\)/.test(clean)||!/237 passed\s*\(237\)/.test(clean)))throw Error('HOLD: unit totals differ');
    outcomes.push({gate:index+1,command:[bin,...args],exitCode:0});
    fs.writeFileSync(path.join(delivery,'gates-results.json'),JSON.stringify({headBeforeProductCommit:head,tree,outcomes},null,2)+'\n');
    fs.appendFileSync(path.join(delivery,'progress.md'),`Gate ${index+1} complete, exit 0; log ${log}.\n`);
    console.log('DONE_GATE_'+(index+1)+'\n'+clean.split('\n').slice(-18).join('\n'));
  }
  // G3: inspect the complete scoped diff for secrets without printing any matched value.
  const diff=git(['diff','origin/main']);
  const rules={privateKey:/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,githubToken:/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/,serviceToken:/\bsk-[A-Za-z0-9_-]{24,}\b/,awsAccess:/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/};
  const hits=Object.entries(rules).filter(([,rule])=>rule.test(diff)).map(([name])=>name);
  fs.writeFileSync(path.join(delivery,'secret-scan.json'),JSON.stringify({scope:'git diff origin/main (all staged C3 changes)',patterns:Object.keys(rules),hits,utc:new Date().toISOString()},null,2)+'\n');
  if(hits.length)throw Error('HOLD: secret pattern present in scoped diff');
  if(git(['write-tree'])!==tree || git(['diff','--name-only'])!=='')throw Error('HOLD: tree or worktree changed during gates');
  console.log(run(['commit','-m','feat: drug store, potions, books, condoms and faster End Week'],{log:'commits.txt'}).packet);
  const finalHead=git(['rev-parse','HEAD']), finalTree=git(['rev-parse','HEAD^{tree}']);
  if(finalTree!==tree)throw Error('HOLD: final commit differs from tested tree');
  fs.writeFileSync(path.join(delivery,'product-commit.json'),JSON.stringify({head:finalHead,tree:finalTree,redCommit:head,base:'560dc75337c1ee9612b3f0593b41c92fa31bdf20',testedTreeIdentical:true},null,2)+'\n');
  console.log(run(['push','-u','origin','feat/p6c-c3'],{log:'push.txt'}).packet);
  const remote=git(['ls-remote','origin','refs/heads/feat/p6c-c3']);
  if(remote.split(/\s+/)[0]!==finalHead)throw Error('HOLD: remote head differs');
  const status=git(['status','--porcelain=v1']);
  fs.writeFileSync(path.join(delivery,'push-proof.json'),JSON.stringify({branch:'feat/p6c-c3',head:finalHead,tree:finalTree,remote,status,utc:new Date().toISOString()},null,2)+'\n');
  if(status!=='')throw Error('HOLD: worktree not clean after push');
  fs.appendFileSync(path.join(delivery,'progress.md'),'Product committed and pushed immediately after gates: '+finalHead+', tree '+finalTree+'. Remote head verified; worktree clean.\n');
  console.log('PUSHED_HEAD='+finalHead+'\nTREE='+finalTree);
} else if(phase==='timing') {
  const proof=JSON.parse(fs.readFileSync(path.join(delivery,'push-proof.json'),'utf8'));
  if(git(['rev-parse','HEAD'])!==proof.head||git(['status','--porcelain=v1'])!=='')throw Error('HOLD: timing head/status differs from push');
  const number=process.argv[3];
  if(!['1','2'].includes(number))throw Error('Helper error: timing number');
  const output=path.join(delivery,`timing-${number}.json`);
  const result=run([path.join(delivery,'end-week-timing.mjs'),wt,output],{bin:process.execPath,log:`timing-${number}.txt`,expected:'zeroOrOne'});
  console.log(result.packet);
  const data=JSON.parse(fs.readFileSync(output,'utf8'));
  if(data.head!==proof.head||data.tree!==proof.tree||data.status!==''||data.rows.length!==3)throw Error('HOLD: timing evidence metadata differs');
  if(data.rows.some(row=>row.count!==200||row.samples.length!==200||!Number.isFinite(row.median)))throw Error('HOLD: timing samples invalid');
  if(result.status!==0 && data.met!==false)throw Error('HOLD: timing error other than median cap');
  fs.appendFileSync(path.join(delivery,'progress.md'),`Timing ${number} complete: exit ${result.status}, met ${data.met}, medians ${data.rows.map(r=>r.median.toFixed(3)).join(', ')} ms.\n`);
} else if(phase==='report') {
  const {createHash}=require('node:crypto');
  const proof=JSON.parse(fs.readFileSync(path.join(delivery,'push-proof.json'),'utf8'));
  const product=JSON.parse(fs.readFileSync(path.join(delivery,'product-commit.json'),'utf8'));
  const gates=JSON.parse(fs.readFileSync(path.join(delivery,'gates-results.json'),'utf8'));
  const timings=[1,2].map(n=>JSON.parse(fs.readFileSync(path.join(delivery,`timing-${n}.json`),'utf8')));
  const focused=fs.readFileSync(path.join(delivery,'green-focused.txt'),'utf8');
  const checkMatch=focused.match(/C3_CHECK_MS (\d+\.\d+)/); const checkMs=checkMatch ? Number(checkMatch[1]) : null;
  const changed=git(['diff','--name-status',product.base+'...HEAD']).split('\n').map(line=>{const [status,...file]=line.split('\t');return {status,path:file.join('\t')};});
  if(changed.length!==34||git(['rev-parse','HEAD'])!==proof.head||git(['status','--porcelain=v1'])!=='')throw Error('HOLD: final scope/head/status differs');
  const meta={status:timings.every(t=>t.met)?'BUILDER_COMPLETE':'BUILDER_COMPLETE_WITH_TIMING_FINDING',branch:proof.branch,head:proof.head,tree:proof.tree,base:product.base,redCommit:product.redCommit,briefCommit:'c857e76e242333342ba3a535ddb6012cf2987260',planSpecCommit:'240c8342ef7482fdc3e1a745998bc8fdfe73231c',red:{failed:20,passed:670,total:690,files:13,missingSuite:'npc-gift-command.test.ts',testsExit:1,typecheckExit:2,tree:'435cc1352bedc4a2682d2d9533696bf2fb3dec2e'},green:{passed:761,total:761,files:13,exit:0,tree:proof.tree,careAndGiftFiveCheckMedianMs:checkMs,availabilityBudgetMs:5,availabilityBudgetVerifiedBy:'C3_A01 passed; the successful test reporter emitted no numeric stdout'},gates:gates.outcomes,unit:{passed:5702,total:5702,files:237,exit:0},gateProvenance:{headBeforeProductCommit:gates.headBeforeProductCommit,stagedTree:gates.tree,finalCommitTreeIdentical:gates.tree===proof.tree,reason:'The binding brief explicitly orders gates before the product commit. Cloud Tester will rerun at the final exact head.'},timing:timings.map((t,i)=>({file:`timing-${i+1}.json`,head:t.head,tree:t.tree,met:t.met,medians:t.rows.map(r=>({case:r.label,medianMs:r.median}))})),scope:{testFiles:15,productFiles:19,changed},prCreated:false,merged:false,browserRun:false,fullSmokeRun:false,pendingCloudTester:['full CI=1 smoke','500 bot seeds','independent review at final head'],storage:{reusedWorktree:wt,createdWorktrees:0,otherWorktrees:'untouched',reclaimedBytes:0,retainedReason:'Pushed C3 branch and installed tooling are ready for handoff.'},utc:new Date().toISOString()};
  fs.writeFileSync(path.join(delivery,'report.json'),JSON.stringify(meta,null,2)+'\n');
  const timingRows=timings.flatMap((t,i)=>t.rows.map(r=>`| ${i+1} | ${r.label} | ${r.median.toFixed(3)} ms | ${r.median<50?'below 50 ms':'FINDING: at/above 50 ms'} |`)).join('\n');
  if(timings[0].rows.some((row,index)=>row.resultSha256!==timings[1].rows[index].resultSha256))throw Error('HOLD: timing result hashes differ between runs');
  const readme=`# P6-C C3 Builder handoff\n\nStatus: ${meta.status}. Branch \`feat/p6c-c3\` pushed and remote head verified.\n\nHead: \`${proof.head}\`  \nTree: \`${proof.tree}\`  \nBase: \`${product.base}\`  \nRED commit: \`${product.redCommit}\`\n\n## Results\n\n| Check | Observed | Exit | Evidence |\n|---|---|---|---|\n| Step 0 | 15 test files, 19 product files; all existing assertion changes approved | 0 | step-0.md |\n| RED | 20 failed / 670 passed (690), 13 files; gift suite cannot load | 1 | red-tests.txt |\n| RED typecheck | expected two-argument/three-argument errors in canonical-state tests | 2 | red-typecheck.txt |\n| GREEN focused | 761/761 in 13 files | 0 | green-focused.txt |\n| Gates 1–7 | all completed in required order | 0 each | gates-1-7.txt; gate-1.txt … gate-7.txt |\n| Full unit suite | 5,702/5,702 in 237 files | 0 | gate-6.txt |\n| Care/gift availability, five checks for 100 NPCs | median ${checkMs===null?"under 5 ms (C3_A01 assertion passed)":checkMs.toFixed(3)+" ms"}; zero structuredClone calls | 0 | green-focused.txt, C3_A01 |\n| Scoped secret scan | zero pattern hits | 0 | secret-scan.json |\n| Push | remote branch equals final head; worktree clean | 0 | push.txt, push-proof.json |\n\nTests-only tree equals \`435cc1352bedc4a2682d2d9533696bf2fb3dec2e\`; both-patch tree equals \`8f316e4940b6428bf0fd767eb54cfc5c26dce5c7\`. No product or test change beyond the supplied patches. No dependency, state key, ruleset or image change.\n\nThe brief orders gates before the product commit. Those logs therefore name RED HEAD \`${product.redCommit}\` and the staged product tree; the final committed tree is byte-for-byte the same Git tree. The cloud Tester and Reviewer still need to run at final HEAD \`${proof.head}\`. No exact-head cloud PASS is claimed here.\n\n## End Week timing after push\n\nBoth runs used the supplied end-week-timing.mjs on an otherwise idle PC, after all gates, commit and push. Each case has 32 warmups and 200 measured samples. The script validates identical output hashes between samples and unchanged input. Raw samples, machine details, final head/tree and UTC timestamps are in both JSON files.\n\n| Run | Case | Median | Result |\n|---|---|---|---|\n${timingRows}\n\n${timings.every(t=>t.met)?'Both runs meet the median cap in all three cases.':'Timing misses are findings only; no code was changed to respond to them.'}\n\n## Binding authority\n\nBrief and patches: docs/codex-handoff at \`c857e76e242333342ba3a535ddb6012cf2987260\`. Plan with Corrections 1–5 and spec: docs/p7-npc-design at \`240c8342ef7482fdc3e1a745998bc8fdfe73231c\`. Local UTF-8 copies are included. Owner Tân approved: “Duyệt file và test C3”. The plan records “Duyệt spec P6-C”, “Duyệt plan, làm C1”, “Tăng tốc ở đầu C3”, and “ok đồng ý sửa cả hai”.\n\nThe supplied TUF brief explicitly defers full smoke and 500 bot seeds to the cloud Tester. No PR, browser run, full local smoke or merge was performed. No force push, amend, stash, reset, clean, or manual deletion was performed.\n\n## Environment and delivery\n\nReused \`${wt}\`: it was clean at C2 head 3eaeeb2c and now retains the pushed C3 branch and npm tooling for the next stage. No new worktree; other worktrees untouched. Storage reclaimed: 0 bytes. npm ci exited 0; its install-script notice for esbuild is preserved in npm-ci.txt.\n\nAll delivery files stay in this local-drafts/p6c-c3 folder. Relay destination: docs/codex-handoff/carry-over/p6c-c3-local/. SHA256SUMS.txt covers every delivery file except itself. No email addresses or secrets are included.\n\nNext action: hand this folder and final head to the cloud Tester for the exact-head smoke, 500 bot seeds and independent review; the Orchestrator opens the PR afterwards.\n`;
  fs.writeFileSync(path.join(delivery,'README.md'),readme,'utf8');
  fs.appendFileSync(path.join(delivery,'progress.md'),'Builder handoff complete; all required local evidence and both timing runs recorded. Cloud exact-head Tester/review pending. No new code or tests beyond supplied patches.\n');
  fs.copyFileSync(__filename,path.join(delivery,'run.cjs'));
  const filenames=fs.readdirSync(delivery).filter(name=>name!=='SHA256SUMS.txt'&&fs.statSync(path.join(delivery,name)).isFile());
  const email=/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  const secret=/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{24,})\b/;
  const hits=[];
  for(const name of filenames) {const contents=fs.readFileSync(path.join(delivery,name),'utf8');if(email.test(contents)||secret.test(contents))hits.push(name);}
  if(hits.length)throw Error('HOLD: email/secret pattern in delivery files '+hits.join(', '));
  for(const name of ['plan.md','README.md','step-0.md'])if(!fs.readFileSync(path.join(delivery,name),'utf8').includes('Duyệt file và test C3'))throw Error('HOLD: UTF-8 approval quote missing from '+name);
  fs.writeFileSync(path.join(delivery,'delivery-content-scan.json'),JSON.stringify({utc:new Date().toISOString(),filesScanned:filenames.length,emailHits:0,secretHits:0,utf8ApprovalQuotes:'verified'},null,2)+'\n');
  const all=fs.readdirSync(delivery).filter(name=>name!=='SHA256SUMS.txt'&&fs.statSync(path.join(delivery,name)).isFile()).sort();
  const sums=all.map(name=>createHash('sha256').update(fs.readFileSync(path.join(delivery,name))).digest('hex')+'  '+name);
  fs.writeFileSync(path.join(delivery,'SHA256SUMS.txt'),sums.join('\n')+'\n');
  for(const line of sums){const [want,name]=line.split('  ');const actual=createHash('sha256').update(fs.readFileSync(path.join(delivery,name))).digest('hex');if(actual!==want)throw Error('HOLD: delivery checksum mismatch '+name);}
  console.log(JSON.stringify({status:meta.status,head:proof.head,tree:proof.tree,delivery,files:all.length,checksumsVerified:true,medians:meta.timing.map(t=>t.medians)},null,2));
} else throw Error('Unknown helper phase '+phase);





