'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();const head=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
assert.equal(head,'05352b2b1365ad6ae1a0426a5416c96447a9879c');assert.equal(tree,'8ca5866e667464f442f28464d43aa5975064affd');assert.equal(git('status','--porcelain=v1'),'');
const gates=fs.readFileSync(path.join(__dirname,'delivery/runner/gates.txt'),'utf8');assert(gates.startsWith('HEAD: '+head+'\n'));assert(gates.includes('Phase completed: gates\n'));assert.deepEqual([...gates.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),Array(7).fill('0'));
console.log(JSON.stringify({head,tree,worktreeClean:true,sevenGatesExit0:true,utc:new Date().toISOString()}));
