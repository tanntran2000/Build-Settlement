'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4',cfg=JSON.parse(fs.readFileSync(root+'-config.json','utf8'));
const git=(...args)=>cp.execFileSync('git',args,{encoding:'utf8',windowsHide:true});
const mode=process.argv[2],file=mode==='red'?'RED-results.json':mode==='additional-red'?'ADDITIONAL-RED-results.json':'GREEN-results.json';
const r=JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const failures=r.testResults.flatMap(t=>t.assertionResults.filter(a=>a.status==='failed').map(a=>({file:path.relative(cfg.worktree,t.name).replaceAll('\\','/'),title:a.fullName,messages:a.failureMessages})));
const summary={phase:mode,head:git('rev-parse','HEAD').trim(),passed:r.numPassedTests,failed:r.numFailedTests,total:r.numTotalTests,failures};
fs.writeFileSync(path.join(root,mode.toUpperCase()+'-SUMMARY.json'),JSON.stringify(summary,null,2));
console.log(JSON.stringify({...summary,failures:failures.map(({file,title})=>({file,title}))},null,2));
if(mode==='red') { assert.equal(r.numFailedTests,60);assert.equal(r.numPassedTests,5293);assert.equal(r.numTotalTests,5353); }
if(mode==='additional-red') { assert.equal(r.numFailedTests,3);assert.equal(r.numPassedTests,0);assert.equal(r.numTotalTests-r.numPendingTests,3); }
if(mode==='green') { assert.equal(r.numFailedTests,0);assert.equal(r.numPassedTests,5356);assert.equal(r.numTotalTests,5356); }
assert(!failures.some(a=>a.messages.some(m=>/timed out|timeout/i.test(m))),'No unit timeout');
if(mode==='red')assert(failures.every(a=>cfg.allowlist.includes(a.file)),'RED failures are all released paths');
