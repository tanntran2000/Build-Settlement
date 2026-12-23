'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
const root=__dirname,out=path.join(root,'delivery'),head='05352b2b1365ad6ae1a0426a5416c96447a9879c',tree='8ca5866e667464f442f28464d43aa5975064affd',ref='refs/heads/feat/p7desc-d3';
const git=(...args)=>cp.execFileSync('git',args,{encoding:'utf8',windowsHide:true}).trim();
assert.equal(git('rev-parse','HEAD'),head);assert.equal(git('rev-parse','HEAD^{tree}'),tree);assert.equal(git('status','--porcelain=v1'),'');assert.equal(git('branch','--show-current'),'feat/p7desc-d3');
const gates=fs.readFileSync(path.join(out,'runner/gates.txt'),'utf8');assert(gates.startsWith('HEAD: '+head+'\n'));assert(gates.includes('Phase completed: gates\n'));assert.deepEqual([...gates.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),Array(7).fill('0'));
const result={head,tree,branch:'feat/p7desc-d3',remoteRef:ref,worktreeClean:true,sevenGatesExit0:true,utc:new Date().toISOString(),order:'Orchestrator authorized push before pending smoke/size/timing; original shared runner is unchanged.'};
if(process.argv[2]==='after'){result.remoteHead=git('ls-remote','--heads','origin',ref).split(/\s+/)[0];assert.equal(result.remoteHead,head);}
fs.writeFileSync(path.join(out,process.argv[2]==='after'?'REMOTE-PUSHED.json':'PUSH-PRECONDITIONS.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
