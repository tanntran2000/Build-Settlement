const fs=require('node:fs');
const path=require('node:path');
const cp=require('node:child_process');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const dir=__dirname;
const rerun=path.dirname(dir);
const redo=path.dirname(rerun);
const delivery=path.dirname(redo);
const cwd='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const head='34db76e2e20773d311e8976fbf29a429a62159d4';
const tree='2445212c0a56a456802535ad4970924eebe7891d';
const base='3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const git=(...args)=>cp.execFileSync('git',args,{cwd,encoding:'utf8',windowsHide:true}).trim();
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const header=()=>`HEAD: ${git('rev-parse','HEAD')}\nTREE: ${git('rev-parse','HEAD^{tree}')}\nBASE: ${base}\n`;
function confirm() {
  assert.equal(git('rev-parse','HEAD'),head);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert.equal(git('branch','--show-current'),'chore/deps-01-cross-spawn');
  assert.equal(git('status','--porcelain=v1'),'');
}
function run(name,file,args) {
  assert(!fs.existsSync(path.join(dir,'HOLD.txt')),'Current HOLD blocks dependent operations');
  const record=path.join(dir,name+'.txt');
  assert(!fs.existsSync(record),'Record already exists: '+name);
  fs.writeFileSync(record,header()+`UTC START: ${new Date().toISOString()}\nCOMMAND: ${file} ${args.join(' ')}\nARGV: ${JSON.stringify(args)}\n\n`,'utf8');
  const fd=fs.openSync(record,'a');
  const result=cp.spawnSync(file,args,{cwd,windowsHide:true,stdio:['ignore',fd,fd]});
  fs.closeSync(fd);
  const code=result.status===null?1:result.status;
  fs.appendFileSync(record,`\nUTC END: ${new Date().toISOString()}\nEXIT CODE: ${code}\n${result.error?result.error.stack+'\n':''}`,'utf8');
  console.log(fs.readFileSync(record,'utf8'));
  if(code!==0) throw new Error(`${name} failed; exit ${code}; ${record}`);
}
function verifyManifest(at) {
  for(const line of fs.readFileSync(path.join(at,'SHA256SUMS.txt'),'utf8').trim().split('\n')) {
    const split=line.indexOf('  ');
    assert.equal(sha(fs.readFileSync(path.join(at,line.slice(split+2)))),line.slice(0,split),'Prior evidence checksum differs: '+line.slice(split+2));
  }
}
try {
  if(require.main===module) {
    const action=process.argv[2];
    confirm();
    if(action==='compare') {
      for(const at of [rerun,redo,delivery]) verifyManifest(at);
      for(const at of [rerun,redo,delivery]) {
        fs.copyFileSync(path.join(at,'README.md'),path.join(at,'README-HOLD-3.md'),fs.constants.COPYFILE_EXCL);
        fs.copyFileSync(path.join(at,'SHA256SUMS.txt'),path.join(at,'SHA256SUMS-HOLD-3.txt'),fs.constants.COPYFILE_EXCL);
      }
      const source='C:/Users/Admin/.t3/local-drafts/deps-01/claude-sleep-check.txt';
      const sourceBytes=fs.readFileSync(source);
      fs.copyFileSync(source,path.join(rerun,'claude-sleep-check.txt'),fs.constants.COPYFILE_EXCL);
      assert(fs.readFileSync(path.join(rerun,'claude-sleep-check.txt')).equals(sourceBytes));
      fs.writeFileSync(path.join(dir,'preflight.txt'),header()+`UTC: ${new Date().toISOString()}\nClean status confirmed; no new commit.\nPrior delivery hashes verified before HOLD-3 snapshots.\nOwner (Tân), verbatim: "Cho so bundle, push".\nOrchestrator sleep check copied byte for byte to ../claude-sleep-check.txt; SHA256 ${sha(sourceBytes)}.\nNo Windows event query, smoke or gate rerun performed.\n`,'utf8');
      fs.copyFileSync(path.join(rerun,'build-baseline.mjs'),path.join(dir,'build-baseline.mjs'),fs.constants.COPYFILE_EXCL);
      fs.copyFileSync(path.join(rerun,'compare-bundle.cjs'),path.join(dir,'compare-bundle.cjs'),fs.constants.COPYFILE_EXCL);
      run('baseline-build','node',[path.join(dir,'build-baseline.mjs')]);
      run('bundle-comparison','node',[path.join(dir,'compare-bundle.cjs')]);
      confirm();
      const bundle=JSON.parse(fs.readFileSync(path.join(dir,'bundle-comparison.json'),'utf8'));
      bundle.gzipTotals={baseJSPlusCSSBytes:bundle.measurements.reduce((sum,row)=>sum+row.baseGzipBytes,0),headJSPlusCSSBytes:bundle.measurements.reduce((sum,row)=>sum+row.headGzipBytes,0)};
      bundle.gzipTotals.deltaBytes=bundle.gzipTotals.headJSPlusCSSBytes-bundle.gzipTotals.baseJSPlusCSSBytes;
      fs.writeFileSync(path.join(dir,'bundle-comparison.json'),JSON.stringify(bundle,null,2)+'\n','utf8');
      fs.writeFileSync(path.join(dir,'comparison-passed.json'),JSON.stringify({head,tree,utc:new Date().toISOString(),verdict:bundle.verdict,gzipTotals:bundle.gzipTotals},null,2)+'\n','utf8');
      console.log(JSON.stringify(bundle.gzipTotals));
    } else if(action==='push') {
      assert(!fs.existsSync(path.join(dir,'HOLD.txt')));
      const verdict=JSON.parse(fs.readFileSync(path.join(dir,'comparison-passed.json'),'utf8'));
      assert.equal(verdict.head,head);assert.equal(verdict.tree,tree);assert(verdict.verdict.startsWith('PASS:'));
      const ref='refs/heads/chore/deps-01-cross-spawn';
      assert.equal(git('ls-remote','--heads','origin',ref),'','Dependency branch already exists remotely');
      assert.equal(git('rev-parse','hold/deps-01-829e7ef'),'829e7efd2e4663736738d94d6421e3179e60b978');
      assert.equal(git('rev-parse','feat/mansion-furniture'),'4f0c3935e365ab8d3f4ab607bb9719e170807fc7');
      run('push','git',['push','-u','origin',ref+':'+ref]);
      run('remote-verification','git',['ls-remote','--heads','origin',ref,'refs/heads/hold/deps-01-829e7ef']);
      assert.equal(git('ls-remote','--heads','origin',ref,'refs/heads/hold/deps-01-829e7ef'),head+'\t'+ref);
      confirm();
      run('final-state','git',['status','--short','--branch']);
    } else throw new Error('Unknown action: '+action);
  }
} catch(error) {
  fs.writeFileSync(path.join(dir,'HOLD.txt'),header()+`UTC: ${new Date().toISOString()}\n${error.stack}\nNo further attempt.\n`,'utf8');
  console.error(error.stack);process.exitCode=1;
}
module.exports={dir,rerun,redo,delivery,cwd,head,tree,base,git,header,sha,confirm};
