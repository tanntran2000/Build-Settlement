const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const wt='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const input=path.join(process.env.TEMP,'p6c-c3-fix2-inputs');
const delivery='C:/Users/ADMIN/.t3/local-drafts/p6c-c3/fix-2';
const base='81539a039b4e46feca0d186ae8ed136cd3dabd7c',redTree='1a0fb02d673f7ba7e7738a38b3b82419b1ae76e4',greenTree='806da2a0784cbcbdc89a2d9b62069a56f425a962';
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
  const tests=parts('p6c-c3-fix2-tests.patch'),products=parts('p6c-c3-fix2-product.patch');
  const allowed=['packages/core/src/domain/canonical-state.ts','packages/core/src/world/npc-life.ts','packages/simulation/src/character-life-command.ts','packages/simulation/src/npc-care-command.ts','packages/simulation/src/npc-life-week.ts'];
  if(tests.length!==2||products.length!==5||tests.some(p=>!focused.includes(p.file))||products.some(p=>!allowed.includes(p.file)))throw Error('HOLD: patch scope differs');
  const removed=tests.flatMap(p=>p.text.split('\n').filter(l=>l.startsWith('-')&&!l.startsWith('---')));
  if(removed.length)throw Error('HOLD: existing test line changed');
  const names=tests.flatMap(p=>[...p.text.matchAll(/^\+\s*it\(['"](C3_F\d\d)/gm)].map(m=>m[1])).sort();
  if(names.join(',')!=='C3_F08,C3_F09,C3_F10')throw Error('HOLD: new test names differ');
  let proof='# P6-C C3 fix-2 Step 0\n\nBase: '+base+'\nBrief/report/patches: 8729d278b174d1822796b3f80bd12ac063de69f8\nPlan Correction 7: c886697c76d00751644519a3810bf80e55603dfd\nOwner approval via TUF relay: “ok”, specifically authorizing this third fix of TASK-42 F3/F2 under AGENTS §4.\n\nRead TASK-43 and all three findings. Only five approved product paths change. Two test paths add three tests and two import lines; no existing assertion, expected value, timeout, limit or product file list change.\n';
  for(const p of [...tests,...products]){
    const original=run(['show',base+':'+p.file]).stdout.split(/\r?\n/);let old=0,now=0;
    proof+='\n## '+p.file+'\n';
    for(const line of p.text.split('\n')){
      const h=line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);if(h){old=Number(h[1]);now=Number(h[2]);proof+='\n'+line+'\n';continue;}
      if(!old||line.startsWith('---')||line.startsWith('+++'))continue;
      if(line.startsWith('-')||line.startsWith(' ')){if(original[old-1]!==line.slice(1))throw Error('HOLD: base context differs at '+p.file+':'+old);old++;}
      if(line.startsWith('+')){if(focused.includes(p.file))proof+='After '+now+': '+line.slice(1)+'\n';now++;}else if(line.startsWith(' '))now++;
    }
  }
  proof+='\nFindings mapping: R1 snapshot at the public dispatcher and care type agreement (C3_F08); R2 exact main key semantics plus order (C3_F09); R3 only the unsettled book is protected and a new event survives (C3_F10).\n';
  save('step-0.md',proof);save('progress.md','# P6-C C3 fix-2 ledger\n\nScope: TASK-43 R1–R3. Owner “ok” via TUF relay authorizes this third fix under AGENTS §4. User brief governs execution, external review, and no extra diagnostics or deletions.\n');
  ledger('Step 0 complete: clean branch at '+base+'; two test paths / five product paths verified against base; only three new tests and two imports.');
  save('starting-state.json',{worktree:wt,branch:'feat/p6c-c3',head:base,status:'',createdWorktrees:0});console.log('STEP_0_OK: 2 test files, 5 product files, three new tests, two imports, no existing test lines changed.');
}else if(phase==='red'){
  console.log(run(['apply','--index',path.join(input,'p6c-c3-fix2-tests.patch')],{log:'apply-tests.txt'}).packet);assertTree(redTree);header('red-tests.txt',redTree);
  const r=npm(['test','--',...focused],{log:'red-tests.txt',expected:1}),body=clean(r.body);
  console.log(body.split('\n').filter(l=>/failed|passed|FAIL|C3_F|Test Files|Tests |Duration/.test(l)).join('\n'));
  if(!/3 failed\s*\|\s*164 passed\s*\(167\)/.test(body)||!/2 failed\s*\(2\)/.test(body))throw Error('HOLD: RED counts differ');
  for(const id of ['C3_F08','C3_F09','C3_F10'])if(!new RegExp('FAIL[^\n]*'+id).test(body))throw Error('HOLD: expected failing finding '+id+' missing');
  header('red-typecheck.txt',redTree);const t=npm(['run','typecheck'],{log:'red-typecheck.txt',expected:'nonzero'});console.log(t.packet);if(!/Expected 3 arguments, but got 4/.test(t.body))throw Error('HOLD: typecheck failed for another reason');
  save('red-proof.json',{head:base,tree:redTree,tests:{failed:3,passed:164,total:167,files:2,exit:1},typecheckExit:t.status});ledger('RED complete: exact tree '+redTree+', 3 failed / 164 passed (167), F08–F10, typecheck missing the fourth argument.');
}else if(phase==='red-commit'){
  console.log(run(['commit','-m','test: P6-C C3 fix-2, findings of the re-review'],{log:'commits.txt'}).packet);const head=git(['rev-parse','HEAD']);save('test-commit.json',{head,tree:git(['rev-parse','HEAD^{tree}'])});ledger('RED commit: '+head);
}else if(phase==='green'){
  console.log(run(['apply','--index',path.join(input,'p6c-c3-fix2-product.patch')],{log:'apply-product.txt'}).packet);assertTree(greenTree);header('green-focused.txt',greenTree);
  const r=npm(['test','--',...focused],{log:'green-focused.txt'}),body=clean(r.body);console.log(body.split('\n').filter(l=>/failed|passed|Test Files|Tests |Duration/.test(l)).join('\n'));
  if(!/167 passed\s*\(167\)/.test(body)||!/2 passed\s*\(2\)/.test(body))throw Error('HOLD: GREEN counts differ');save('green-proof.json',{headBeforeProductCommit:git(['rev-parse','HEAD']),tree:greenTree,passed:167,files:2,exit:0});ledger('GREEN complete: exact tree '+greenTree+', 167/167 in two files.');
}else if(phase==='gates-push'){
  const head=git(['rev-parse','HEAD']);assertTree(greenTree);header('gates-1-7.txt',greenTree);fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),'The brief orders gates before the product commit. Final HEAD must have exactly the tested staged tree.\n\n');
  const gates=[['git',['diff','--check','origin/main...HEAD']],['npm',['run','lint']],['npm',['run','typecheck']],['npm',['run','check:architecture']],['npm',['run','test:architecture']],['npm',['test']],['npm',['run','build']]],outcomes=[];
  for(const [i,[bin,args]]of gates.entries()){
    const log=`gate-${i+1}.txt`;header(log,greenTree);console.log('START_GATE_'+(i+1)+' '+new Date().toISOString());const r=bin==='git'?run(args,{log}):npm(args,{log});fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),r.packet+'\n');
    if(i===0){const extra=run(['diff','--cached','--check'],{log});fs.appendFileSync(path.join(delivery,'gates-1-7.txt'),extra.packet+'\n');}
    const body=clean(r.body);if(i===5&&(!/5[,.]?712 passed\s*\(5[,.]?712\)/.test(body)||!/237 passed\s*\(237\)/.test(body)))throw Error('HOLD: full unit count differs');
    outcomes.push({gate:i+1,command:[bin,...args],exitCode:0});save('gates-results.json',{headBeforeProductCommit:head,tree:greenTree,outcomes});ledger('Gate '+(i+1)+' completed, exit 0.');console.log('DONE_GATE_'+(i+1)+'\n'+body.split('\n').slice(-18).join('\n'));
  }
  const diff=git(['diff',base]),rules={privateKey:/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,githubToken:/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/,serviceToken:/\bsk-[A-Za-z0-9_-]{24,}\b/,awsAccess:/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/},hits=Object.entries(rules).filter(([,r])=>r.test(diff)).map(([n])=>n);
  save('secret-scan.json',{scope:'complete fix-2 diff against '+base,patterns:Object.keys(rules),hits,utc:new Date().toISOString()});if(hits.length)throw Error('HOLD: secret pattern in diff');
  assertTree(greenTree);if(git(['diff','--name-only'])!=='')throw Error('HOLD: unstaged changes during gates');
  console.log(run(['commit','-m','fix: P6-C C3 one read of a command, key check and book line'],{log:'commits.txt'}).packet);const finalHead=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);if(tree!==greenTree)throw Error('HOLD: committed tree differs');save('product-commit.json',{head:finalHead,tree,redCommit:head,base,testedTreeIdentical:true});
  console.log(run(['push','origin','feat/p6c-c3'],{log:'push.txt'}).packet);const remote=git(['ls-remote','origin','refs/heads/feat/p6c-c3']),status=git(['status','--porcelain=v1']);if(remote.split(/\s+/)[0]!==finalHead||status!=='')throw Error('HOLD: remote head or final status differs');save('push-proof.json',{head:finalHead,tree,branch:'feat/p6c-c3',remote,status,utc:new Date().toISOString()});ledger('Product committed and pushed immediately after gates: '+finalHead+', remote verified, worktree clean.');console.log('PUSHED_HEAD='+finalHead+'\nTREE='+tree);
}else if(phase==='timing'){
  const proof=JSON.parse(fs.readFileSync(path.join(delivery,'push-proof.json'),'utf8'));if(git(['rev-parse','HEAD'])!==proof.head||git(['status','--porcelain=v1'])!=='')throw Error('HOLD: timing state differs');const n=process.argv[3];if(!['1','2'].includes(n))throw Error('Helper option: timing number');
  const script='C:/Users/ADMIN/.t3/local-drafts/p6c-c3/end-week-timing.mjs',output=path.join(delivery,`timing-${n}.json`);const r=run([script,wt,output],{bin:process.execPath,log:`timing-${n}.txt`,expected:'zeroOrOne'});console.log(r.packet);const data=JSON.parse(fs.readFileSync(output,'utf8'));
  if(data.head!==proof.head||data.tree!==greenTree||data.status!==''||data.rows.length!==3||data.rows.some(row=>row.count!==200||row.samples.length!==200||!Number.isFinite(row.median))||r.status!==0&&data.met!==false)throw Error('HOLD: timing metadata or execution differs');ledger('Timing '+n+' complete: exit '+r.status+', met '+data.met+', medians '+data.rows.map(r=>r.median.toFixed(3)).join(', ')+' ms.');
}else throw Error('Helper option: unknown phase '+phase);

