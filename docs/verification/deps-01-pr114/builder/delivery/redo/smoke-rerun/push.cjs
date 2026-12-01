const {run,confirm,git,dir,head,tree}=require('./run.cjs');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=> {
  confirm();
  assert(!fs.existsSync(path.join(dir,'HOLD.txt')));
  const verdict=JSON.parse(fs.readFileSync(path.join(dir,'validation-passed.json'),'utf8'));
  assert.equal(verdict.head,head);assert.equal(verdict.tree,tree);
  assert.equal(verdict.smokeExit,0);assert.equal(verdict.sleepEvents,0);assert.equal(verdict.bundleComparisonExit,0);
  assert.equal(git('rev-parse','hold/deps-01-829e7ef'),'829e7efd2e4663736738d94d6421e3179e60b978');
  assert.equal(git('rev-parse','feat/mansion-furniture'),'4f0c3935e365ab8d3f4ab607bb9719e170807fc7');
  const ready=JSON.parse(fs.readFileSync(path.join(dir,'keep-awake-ready.json'),'utf8'));
  process.kill(ready.pid,0);
  const ref='refs/heads/chore/deps-01-cross-spawn';
  assert.equal(git('ls-remote','--heads','origin',ref),'','Dependency branch already exists remotely');
  await run('push','git',['push','-u','origin',ref+':'+ref]);
  await run('remote-verification','git',['ls-remote','--heads','origin',ref,'refs/heads/hold/deps-01-829e7ef']);
  assert.equal(git('ls-remote','--heads','origin',ref,'refs/heads/hold/deps-01-829e7ef'),head+'\t'+ref);
  confirm();
  await run('final-state','git',['status','--short','--branch']);
  fs.writeFileSync(path.join(dir,'finish-run.json'),JSON.stringify({utc:new Date().toISOString(),pushed:true,head,tree},null,2)+'\n');
})().catch(error=> {
  fs.writeFileSync(path.join(dir,'HOLD.txt'),error.stack+'\n');
  fs.writeFileSync(path.join(dir,'finish-run.json'),JSON.stringify({utc:new Date().toISOString(),pushed:false,hold:true})+'\n');
  console.error(error.stack);process.exitCode=1;
});
