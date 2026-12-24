const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const wt='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const input=path.join(process.env.TEMP,'p6c-c3-fix1-inputs');
const delivery='C:/Users/ADMIN/.t3/local-drafts/p6c-c3/fix-1';
const base='3557d60a5d36a8edce3823d46c26b86d5dfb43a0',redTree='891919873cd83dace44430c7b9a304f915597170',greenTree='bf41881160fa034bc040d7e4b232e91a252015ec';
const focused=['packages/simulation/src/__tests__/npc-gift-command.test.ts','packages/core/src/domain/__tests__/canonical-state.test.ts'];
fs.mkdirSync(delivery,{recursive:true});
function run(args,{bin='git',log,expected=0}={}){
  const start=new Date().toISOString(),r=spawnSync(bin,args,{cwd:wt,shell:false,encoding:'utf8',maxBuffer:64*1024*1024,env:{...process.env,FORCE_COLOR:'0',NO_COLOR:'1'}});
  const body=(r.stdout||'')+(r.stderr||'')+(r.error?'\n'+r.error:'');
  const packet=`UTC_START=${start}\nCWD=${wt}\nCOMMAND=${JSON.stringify([bin,...args])}\n${body}\nEXIT_CODE=${r.status}\nUTC_END=${new Date().toISOString()}\n`;
  if(log)fs.appendFileSync(path.join(delivery,log),packet+'\n');
  const matches=expected==='nonzero'?r.status!==null&&r.status!==0:expected==='zeroOrOne'?r.status===0||r.status===1:r.status===expected;
  if(!matches){console.log(packet);throw Error('HOLD: unexpected exit '+r.status);}
  return {stdout:r.stdout||'',body,packet,status:r.status};
}
const git=args=>run(args).stdout.trim();
const npm=(args,opts={})=>run([path.join(path.dirname(process.execPath),'node_modules/npm/bin/npm-cli.js'),...args],{...opts,bin:process.execPath});
const save=(name,value)=>fs.writeFileSync(path.join(delivery,name),typeof value==='string'?value:JSON.stringify(value,null,2)+'\n','utf8');
const ledger=line=>fs.appendFileSync(path.join(delivery,'progress.md'),line+'\n','utf8');
const clean=s=>s.replace(/\u001b\[[0-9;]*m/g,'');
function parts(name){return fs.readFileSync(path.join(input,name),'utf8').split(/(?=^diff --git )/m).filter(Boolean).map(text=>({file:text.match(/^diff --git a\/(.*?) b\//)[1],text}));}
function header(name,tree){save(name,`BASE=${base}\nTESTED_HEAD=${git(['rev-parse','HEAD'])}\nTESTED_TREE=${tree}\n\n`);}
function assertTree(expected){const actual=git(['write-tree']);if(actual!==expected)throw Error('HOLD: tree '+actual+' differs from '+expected);return actual;}
const phase=process.argv[2];
if(phase==='step0'){
  if(git(['rev-parse','HEAD'])!==base||git(['branch','--show-current'])!=='feat/p6c-c3'||git(['status','--porcelain=v1'])!=='')throw Error('HOLD: starting state differs');
  const tests=parts('p6c-c3-fix1-tests.patch'),products=parts('p6c-c3-fix1-product.patch');
  const allowed=['packages/core/src/character/validate.ts','packages/core/src/domain/canonical-state.ts','packages/core/src/world/npc-life.ts','packages/simulation/src/character-life-command.ts','packages/simulation/src/household-week.ts','packages/simulation/src/npc-care-command.ts','packages/simulation/src/npc-gift-command.ts','packages/simulation/src/npc-interaction-command.ts','packages/simulation/src/npc-life-week.ts','packages/simulation/src/npc-ntr-week.ts'];
  if(tests.length!==2||products.length!==10||tests.some(p=>!focused.includes(p.file))||products.some(p=>!allowed.includes(p.file)))throw Error('HOLD: patch scope differs');
  const removed=tests.flatMap(p=>p.text.split('\n').filter(l=>l.startsWith('-')&&!l.startsWith('---')));
  if(removed.length!==1||removed[0]!=="-import { giftAvailability } from '../npc-gift-command.js';")throw Error('HOLD: existing test line changed');
  const names=tests.flatMap(p=>[...p.text.matchAll(/^\+\s*it\(['"](C3_F\d\d)/gm)].map(m=>m[1])).sort();
  if(names.join(',')!=='C3_F01,C3_F02,C3_F03,C3_F04,C3_F05,C3_F06,C3_F07')throw Error('HOLD: new test names differ');
  let proof='# P6-C C3 fix-1 Step 0\n\nBase: '+base+'\nBrief/report/patches: e9f180347b688d53a200b5623fa4dc7051900b0a\nPlan Correction 6: b9a9f92d6288e3ce044dbd75e4965e95713c6951\nOwner approval: Duyệt thêm 3 file\n\nRead TASK-42 and all seven findings. Only the approved 10 product paths change. Two test paths add seven tests and one import name; no existing assertion, expected value, timeout or limit changes.\n';
  for(const p of [...tests,...products]){
    const original=run(['show',base+':'+p.file]).stdout.split(/\r?\n/);let old=0,now=0;
    proof+='\n## '+p.file+'\n';
    for(const line of p.text.split('\n')){
      const h=line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);if(h){old=Number(h[1]);now=Number(h[2]);proof+='\n'+line+'\n';continue;}
      if(!old||line.startsWith('---')||line.startsWith('+++'))continue;
      if(line.startsWith('-')||line.startsWith(' ')){if(original[old-1]!==line.slice(1))throw Error('HOLD: base context differs at '+p.file+':'+old);if(line.startsWith('-')&&focused.includes(p.file))proof+='Before '+old+': '+line.slice(1)+'\n';old++;}
      if(line.startsWith('+')){if(focused.includes(p.file))proof+='After '+now+': '+line.slice(1)+'\n';now++;}else if(line.startsWith(' '))now++;
    }
  }
  proof+='\nFindings mapping: F1 opening Love settlement; F2 repeated key observations; F3 plain data snapshot; F4 arithmetic preflight; F5 explicit undefined condom; F6 bounded book history retention; F7 pending id below nextItemId.\n';
  save('step-0.md',proof);save('progress.md','# P6-C C3 fix-1 ledger\n\nScope: TASK-42 F1–F7. User brief governs execution, external review, and no extra diagnostics or deletions.\n');
  ledger('Step 0 complete: clean branch at '+base+'; two test paths / 10 product paths verified against base; approval “Duyệt thêm 3 file”.');
  save('starting-state.json',{worktree:wt,branch:'feat/p6c-c3',head:base,status:'',createdWorktrees:0});console.log('STEP_0_OK: 2 test files, 10 product files, seven new tests, no existing assertion changes.');
}else if(phase==='red'){
  console.log(run(['apply','--index',path.join(input,'p6c-c3-fix1-tests.patch')],{log:'apply-tests.txt'}).packet);assertTree(redTree);header('red-tests.txt',redTree);
  const r=npm(['test','--',...focused],{log:'red-tests.txt',expected:1}),body=clean(r.body);
  console.log(body.split('\n').filter(l=>/failed|passed|FAIL|C3_F|Test Files|Tests |Duration/.test(l)).join('\n'));
  if(!/7 failed\s*\|\s*157 passed\s*\(164\)/.test(body)||!/2 failed\s*\(2\)/.test(body))throw Error('HOLD: RED counts differ');
  for(let n=1;n<=7;n++)if(!new RegExp('FAIL[^\\n]*C3_F0'+n).test(body))throw Error('HOLD: expected failing finding C3_F0'+n+' missing');
  header('red-typecheck.txt',redTree);const t=npm(['run','typecheck'],{log:'red-typecheck.txt',expected:'nonzero'});console.log(t.packet);if(!t.body.includes('addRecent'))throw Error('HOLD: typecheck failed for another reason');
  save('red-proof.json',{head:base,tree:redTree,tests:{failed:7,passed:157,total:164,files:2,exit:1},typecheckExit:t.status});ledger('RED complete: exact tree '+redTree+', 7 failed / 157 passed (164), expected F01–F07 failures, typecheck missing addRecent.');
}else if(phase==='red-commit'){
  console.log(run(['commit','-m','test: P6-C C3 fix-1, findings of the review'],{log:'commits.txt'}).packet);const head=git(['rev-parse','HEAD']);save('test-commit.json',{head,tree:git(['rev-parse','HEAD^{tree}'])});ledger('RED commit: '+head);
}else if(phase==='green'){
  console.log(run(['apply','--index',path.join(input,'p6c-c3-fix1-product.patch')],{log:'apply-product.txt'}).packet);assertTree(greenTree);header('green-focused.txt',greenTree);
  const r=npm(['test','--',...focused],{log:'green-focused.txt'}),body=clean(r.body);console.log(body.split('\n').filter(l=>/failed|passed|Test Files|Tests |Duration/.test(l)).join('\n'));
  if(!/164 passed\s*\(164\)/.test(body)||!/2 passed\s*\(2\)/.test(body))throw Error('HOLD: GREEN counts differ');save('green-proof.json',{headBeforeProductCommit:git(['rev-parse','HEAD']),tree:greenTree,passed:164,files:2,exit:0});ledger('GREEN complete: exact tree '+greenTree+', 164/164 in two files.');
}else if(phase==='gates-push'){
  const head=git(['rev-parse','HEAD']);assertTree(greenTree);header('gates-1-7.txt',greenTree);fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),'The brief orders gates before the product commit. Final HEAD must have exactly the tested staged tree.\n\n');
  const gates=[['git',['diff','--check','origin/main...HEAD']],['npm',['run','lint']],['npm',['run','typecheck']],['npm',['run','check:architecture']],['npm',['run','test:architecture']],['npm',['test']],['npm',['run','build']]],outcomes=[];
  for(const [i,[bin,args]]of gates.entries()){
    const log=`gate-${i+1}.txt`;header(log,greenTree);console.log('START_GATE_'+(i+1)+' '+new Date().toISOString());const r=bin==='git'?run(args,{log}):npm(args,{log});fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),r.packet+'\n');
    if(i===0){const extra=run(['diff','--cached','--check'],{log});fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),extra.packet+'\n');}
    const body=clean(r.body);if(i===5&&(!/5[,.]?709 passed\s*\(5[,.]?709\)/.test(body)||!/237 passed\s*\(237\)/.test(body)))throw Error('HOLD: full unit count differs');
    outcomes.push({gate:i+1,command:[bin,...args],exitCode:0});save('gates-results.json',{headBeforeProductCommit:head,tree:greenTree,outcomes});ledger('Gate '+(i+1)+' completed, exit 0.');console.log('DONE_GATE_'+(i+1)+'\n'+body.split('\n').slice(-18).join('\n'));
  }
  const diff=git(['diff',base]),rules={privateKey:/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,githubToken:/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/,serviceToken:/\bsk-[A-Za-z0-9_-]{24,}\b/,awsAccess:/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/},hits=Object.entries(rules).filter(([,r])=>r.test(diff)).map(([n])=>n);
  save('secret-scan.json',{scope:'complete fix-1 diff against '+base,patterns:Object.keys(rules),hits,utc:new Date().toISOString()});if(hits.length)throw Error('HOLD: secret pattern in diff');
  assertTree(greenTree);if(git(['diff','--name-only'])!=='')throw Error('HOLD: unstaged changes during gates');
  console.log(run(['commit','-m','fix: P6-C C3 love, commands, book line and condom checks'],{log:'commits.txt'}).packet);const finalHead=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);if(tree!==greenTree)throw Error('HOLD: committed tree differs');save('product-commit.json',{head:finalHead,tree,redCommit:head,base,testedTreeIdentical:true});
  console.log(run(['push','origin','feat/p6c-c3'],{log:'push.txt'}).packet);const remote=git(['ls-remote','origin','refs/heads/feat/p6c-c3']),status=git(['status','--porcelain=v1']);if(remote.split(/\s+/)[0]!==finalHead||status!=='')throw Error('HOLD: remote head or final status differs');save('push-proof.json',{head:finalHead,tree,branch:'feat/p6c-c3',remote,status,utc:new Date().toISOString()});ledger('Product committed and pushed immediately after gates: '+finalHead+', remote verified, worktree clean.');console.log('PUSHED_HEAD='+finalHead+'\nTREE='+tree);
}else if(phase==='timing'){
  const proof=JSON.parse(fs.readFileSync(path.join(delivery,'push-proof.json'),'utf8'));if(git(['rev-parse','HEAD'])!==proof.head||git(['status','--porcelain=v1'])!=='')throw Error('HOLD: timing state differs');const n=process.argv[3];if(!['1','2'].includes(n))throw Error('Helper option: timing number');
  const script='C:/Users/ADMIN/.t3/local-drafts/p6c-c3/end-week-timing.mjs',output=path.join(delivery,`timing-${n}.json`);const r=run([script,wt,output],{bin:process.execPath,log:`timing-${n}.txt`,expected:'zeroOrOne'});console.log(r.packet);const data=JSON.parse(fs.readFileSync(output,'utf8'));
  if(data.head!==proof.head||data.tree!==greenTree||data.status!==''||data.rows.length!==3||data.rows.some(row=>row.count!==200||row.samples.length!==200||!Number.isFinite(row.median))||r.status!==0&&data.met!==false)throw Error('HOLD: timing metadata or execution differs');ledger('Timing '+n+' complete: exit '+r.status+', met '+data.met+', medians '+data.rows.map(r=>r.median.toFixed(3)).join(', ')+' ms.');
}else throw Error('Helper option: unknown phase '+phase);

