const fs=require('node:fs');
const cp=require('node:child_process');
const path=require('node:path');
const assert=require('node:assert/strict');
const dir=__dirname;
const cwd='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const head='34db76e2e20773d311e8976fbf29a429a62159d4';
const tree='2445212c0a56a456802535ad4970924eebe7891d';
const git=(...args)=>cp.execFileSync('git',args,{cwd,encoding:'utf8',windowsHide:true}).trim();
const header=()=>`HEAD: ${git('rev-parse','HEAD')}\nTREE: ${git('rev-parse','HEAD^{tree}')}\n`;
function confirm() {
  assert.equal(git('rev-parse','HEAD'),head);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert.equal(git('branch','--show-current'),'chore/deps-01-cross-spawn');
  assert.equal(git('status','--porcelain=v1'),'');
}
function record(name,args) {
  const file=path.join(dir,name+'.txt');
  assert(!fs.existsSync(file),'Existing command record blocks another attempt');
  fs.writeFileSync(file,header()+`UTC START: ${new Date().toISOString()}\nCOMMAND: git ${args.join(' ')}\nARGV: ${JSON.stringify(args)}\n\n`,'utf8');
  const fd=fs.openSync(file,'a');
  const result=cp.spawnSync('git',args,{cwd,windowsHide:true,stdio:['ignore',fd,fd]});
  fs.closeSync(fd);
  const code=result.status===null?1:result.status;
  fs.appendFileSync(file,`\nUTC END: ${new Date().toISOString()}\nEXIT CODE: ${code}\n${result.error?result.error.stack+'\n':''}`,'utf8');
  console.log(fs.readFileSync(file,'utf8'));
  assert.equal(code,0,'Command failed; no further attempt: '+args.join(' '));
  return fs.readFileSync(file,'utf8');
}
try {
  confirm();
  fs.writeFileSync(path.join(dir,'preflight.txt'),header()+`UTC: ${new Date().toISOString()}\nBRANCH: chore/deps-01-cross-spawn\nSTATUS: clean\nOwner (Tân), verbatim: "Push, Claude so bundle".\nScope: push only; bundle comparison moved to Claude Tester; no build, smoke, gate, source or configuration change.\n`,'utf8');
  const ref='refs/heads/chore/deps-01-cross-spawn';
  record('push',['push','-u','origin',ref+':'+ref]);
  record('remote-head',['ls-remote','--heads','origin',ref]);
  const remote=fs.readFileSync(path.join(dir,'remote-head.txt'),'utf8');
  assert(remote.includes('\n'+head+'\t'+ref+'\n'),'Remote head differs from authorized commit');
  confirm();
  record('final-state',['status','--short','--branch']);
  fs.writeFileSync(path.join(dir,'result.json'),JSON.stringify({utc:new Date().toISOString(),head,tree,branch:'chore/deps-01-cross-spawn',remoteHead:head,pushExit:0,clean:true,bundleComparison:'Moved to Claude Tester by owner: "Push, Claude so bundle"',prOpened:false},null,2)+'\n','utf8');
} catch(error) {
  fs.writeFileSync(path.join(dir,'HOLD.txt'),header()+`UTC: ${new Date().toISOString()}\n${error.stack}\nNo further attempt.\n`,'utf8');
  console.error(error.stack);process.exitCode=1;
}
