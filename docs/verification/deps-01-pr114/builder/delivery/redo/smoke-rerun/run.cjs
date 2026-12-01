const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const dir = __dirname;
const redo = path.dirname(dir);
const delivery = path.dirname(redo);
const cwd = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const head = '34db76e2e20773d311e8976fbf29a429a62159d4';
const tree = '2445212c0a56a456802535ad4970924eebe7891d';
const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const git = (...args) => cp.execFileSync('git', args, {cwd,encoding:'utf8',windowsHide:true}).trim();
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const header = () => `HEAD: ${git('rev-parse','HEAD')}\nTREE: ${git('rev-parse','HEAD^{tree}')}\nBASE: ${base}\n`;
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let keeper;
let keeperExit = null;
let keeperDone;
let smokeStart;
let smokeEnd;
let eventsRecorded = false;
function confirm() {
  assert.equal(git('rev-parse','HEAD'),head);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert.equal(git('branch','--show-current'),'chore/deps-01-cross-spawn');
  assert.equal(git('status','--porcelain=v1'),'');
}
function verifyManifest(at) {
  for (const line of fs.readFileSync(path.join(at,'SHA256SUMS.txt'),'utf8').trim().split('\n')) {
    const split = line.indexOf('  ');
    const name = line.slice(split+2);
    assert.equal(sha(fs.readFileSync(path.join(at,name))),line.slice(0,split),'Prior evidence changed: '+name);
  }
}
async function run(name, executable, args=[], options={}) {
  const file = path.join(dir,name+'.txt');
  assert(!fs.existsSync(file),'Record already exists: '+name);
  const start = new Date().toISOString();
  fs.writeFileSync(file,header()+`UTC START: ${start}\nCOMMAND: ${executable} ${args.join(' ')}\nARGV: ${JSON.stringify(args)}\nENV OVERRIDES: ${JSON.stringify(options.env||{})}\n\n`,'utf8');
  const fd = fs.openSync(file,'a');
  const child = cp.spawn(executable,args,{cwd,shell:!!options.shell,windowsHide:true,env:{...process.env,...options.env},stdio:['ignore',fd,fd]});
  let stopReason;
  const monitor = options.smoke ? setInterval(() => {
    if (stopReason) return;
    const text = fs.readFileSync(file,'utf8');
    if (/^\s*[x✘×]\s+\d+\s+\[chromium\]/m.test(text)) stopReason='Smoke reported a failing test';
    if (keeperExit !== null) stopReason='Owned keep-awake exited while smoke was running';
    if (stopReason) {
      fs.writeFileSync(path.join(dir,'smoke-stop-reason.txt'),header()+`UTC: ${new Date().toISOString()}\n${stopReason}\nOwned smoke shell PID: ${child.pid}\n`,'utf8');
      const stopped=cp.spawnSync('taskkill.exe',['/PID',String(child.pid),'/T','/F'],{encoding:'utf8',windowsHide:true});
      fs.appendFileSync(path.join(dir,'smoke-stop-reason.txt'),(stopped.stdout||'')+(stopped.stderr||'')+'\nEXIT CODE: '+stopped.status+'\n','utf8');
    }
  },2000) : null;
  const result = await new Promise(resolve => {
    child.once('error',error=>resolve({code:1,error:error.stack}));
    child.once('exit',(code,signal)=>resolve({code:code===null?1:code,signal}));
  });
  if (monitor) clearInterval(monitor);
  fs.closeSync(fd);
  const end = new Date().toISOString();
  fs.appendFileSync(file,`\nUTC END: ${end}\nEXIT CODE: ${result.code}\n${result.error||''}${stopReason?'STOP REASON: '+stopReason+'\n':''}`,'utf8');
  console.log(`${name}: exit ${result.code}; ${file}`);
  const text = fs.readFileSync(file,'utf8');
  console.log(text.length>8500?text.slice(0,400)+'\n[Full output retained]\n'+text.slice(-6500):text);
  if(result.code!==0) throw new Error(`${name} failed; exit ${result.code}; full output ${file}`);
  return {text,start,end,code:result.code};
}
async function recordEvents() {
  const output=await run('sleep-resume-events','powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(dir,'sleep-events.ps1'),'-StartUtc',smokeStart,'-EndUtc',smokeEnd]);
  const data=JSON.parse(output.text.slice(output.text.indexOf('\n{')+1,output.text.lastIndexOf('\nUTC END:')));
  fs.writeFileSync(path.join(dir,'sleep-resume-events.json'),JSON.stringify(data,null,2)+'\n','utf8');
  eventsRecorded=true;
  assert.equal(data.count,0,'Sleep/resume events occurred during smoke');
}
async function quiet() {
  const started=Date.now();
  for(let attempt=1;;attempt++) {
    assert.equal(keeperExit,null,'Keep-awake stopped');
    const output=await run('quiet-'+String(attempt).padStart(2,'0'),'powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(dir,'quiet-machine.ps1')]);
    const data=JSON.parse(output.text.slice(output.text.indexOf('\n{')+1,output.text.lastIndexOf('\nUTC END:')));
    fs.appendFileSync(path.join(dir,'quiet-machine.ndjson'),JSON.stringify(data)+'\n','utf8');
    if(data.ready) return;
    if(Date.now()-started>=3600000) throw new Error('Quiet-machine unavailable after 60 minutes');
    console.log('Quiet-machine unavailable; recheck in five minutes.');
    for(let tick=0;tick<10;tick++) await delay(30000);
  }
}
async function main() {
  confirm();
  verifyManifest(redo);
  verifyManifest(delivery);
  for (const [at,tag] of [[redo,'HOLD-2'],[delivery,'HOLD-2']]) {
    fs.copyFileSync(path.join(at,'README.md'),path.join(at,'README-'+tag+'.md'),fs.constants.COPYFILE_EXCL);
    fs.copyFileSync(path.join(at,'SHA256SUMS.txt'),path.join(at,'SHA256SUMS-'+tag+'.txt'),fs.constants.COPYFILE_EXCL);
  }
  const gates=JSON.parse(fs.readFileSync(path.join(redo,'gate-summary.json'),'utf8'));
  assert.equal(gates.head,head); assert.equal(gates.tree,tree);
  assert(gates.results.filter(row=>Number.isInteger(row.gate)).length===7);
  assert(gates.results.filter(row=>Number.isInteger(row.gate)).every(row=>row.exit===0));
  fs.writeFileSync(path.join(dir,'preflight.txt'),header()+`UTC: ${new Date().toISOString()}\nClean status confirmed. Gates 1–7 retained at this exact head; not rerun.\nAll prior evidence manifest entries verified before snapshots.\nOwner: "Mở PR deps riêng"; HOLD 1 release: "Cho làm lại"; HOLD 2 release: "Chạy lại smoke".\n`,'utf8');
  fs.copyFileSync(path.join(redo,'quiet-machine.ps1'),path.join(dir,'quiet-machine.ps1'));
  fs.copyFileSync(path.join(redo,'build-baseline.mjs'),path.join(dir,'build-baseline.mjs'));
  const keeperFile=path.join(dir,'keep-awake.txt');
  fs.writeFileSync(keeperFile,header()+`UTC START: ${new Date().toISOString()}\nCOMMAND: owned powershell.exe keep-awake.ps1; execution-state only; no system configuration change\n\n`,'utf8');
  const keeperFd=fs.openSync(keeperFile,'a');
  keeper=cp.spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(dir,'keep-awake.ps1'),'-RecordDirectory',dir],{cwd,windowsHide:true,stdio:['ignore',keeperFd,keeperFd]});
  keeperDone=new Promise(resolve=> {
    keeper.once('error',error=>{keeperExit=1;fs.appendFileSync(keeperFile,error.stack+'\n');resolve();});
    keeper.once('exit',code=>{keeperExit=code===null?1:code;fs.closeSync(keeperFd);fs.appendFileSync(keeperFile,`\nUTC END: ${new Date().toISOString()}\nEXIT CODE: ${keeperExit}\n`);resolve();});
  });
  for(let attempt=0;!fs.existsSync(path.join(dir,'keep-awake-ready.json'));attempt++) {
    assert.equal(keeperExit,null,'Keep-awake failed before readiness');
    assert(attempt<120,'Keep-awake startup exceeded 30 seconds');
    await delay(250);
  }
  const ready=JSON.parse(fs.readFileSync(path.join(dir,'keep-awake-ready.json'),'utf8'));
  assert.equal(ready.pid,keeper.pid); assert(ready.initial_return!==0);
  console.log('Owned keep-awake active; PID '+keeper.pid);
  await quiet();
  confirm();
  smokeStart=new Date().toISOString();
  fs.writeFileSync(path.join(dir,'smoke-window.json'),JSON.stringify({start:smokeStart,head,tree,keeperPID:keeper.pid},null,2)+'\n');
  try { await run('smoke','npm run test:smoke',[],{shell:true,env:{CI:'1'},smoke:true}); }
  finally {smokeEnd=new Date().toISOString();fs.writeFileSync(path.join(dir,'smoke-window.json'),JSON.stringify({start:smokeStart,end:smokeEnd,head,tree,keeperPID:keeper.pid},null,2)+'\n');}
  confirm();
  await recordEvents();
  await run('baseline-build','node',[path.join(dir,'build-baseline.mjs')]);
  await run('bundle-comparison','node',[path.join(dir,'compare-bundle.cjs')]);
  confirm();
  fs.writeFileSync(path.join(dir,'validation-passed.json'),JSON.stringify({head,tree,smokeStart,smokeEnd,sleepEvents:0,smokeExit:0,bundleComparisonExit:0,gatesRerun:false},null,2)+'\n');
  console.log('SMOKE AND COMPARISON PASSED; keep-awake remains owned until evidence/push handoff.');
  // The agent reviews concrete evidence before triggering the already-authorized push.
  while(!fs.existsSync(path.join(dir,'finish-run.json'))) {
    assert.equal(keeperExit,null,'Owned keep-awake exited before completion');
    await delay(1000);
  }
}
async function finish() {
  if(keeper && keeperExit===null) {
    fs.writeFileSync(path.join(dir,'keep-awake.stop'),new Date().toISOString()+'\n');
    await Promise.race([keeperDone,delay(15000)]);
    assert(keeperExit!==null,'Keep-awake did not stop within 15 seconds');
    assert.equal(keeperExit,0,'Keep-awake failed');
  }
}
if(require.main===module) (async()=> {
  let failure;
  try {await main();} catch(error) {
    failure=error;
    if(smokeStart&&smokeEnd&&!eventsRecorded) {try {await recordEvents();} catch(eventError) {fs.writeFileSync(path.join(dir,'sleep-events-error.txt'),eventError.stack+'\n');}}
    fs.writeFileSync(path.join(dir,'HOLD.txt'),header()+`UTC: ${new Date().toISOString()}\n${error.stack}\nNo further attempt or push.\n`,'utf8');
    console.error(error.stack);
  } finally {
    try {await finish();} catch(error) {failure=failure||error;fs.appendFileSync(path.join(dir,'HOLD.txt'),header()+error.stack+'\n');}
  }
  process.exit(failure?1:0);
})();
module.exports={run,git,header,confirm,sha,cwd,dir,redo,delivery,head,tree,base};
