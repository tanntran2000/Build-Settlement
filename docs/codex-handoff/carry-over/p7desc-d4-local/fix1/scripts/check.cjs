'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/fix1',cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-fix1-config.json','utf8')),mode=process.argv[2];
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true});
assert.equal(git('rev-parse','HEAD').trim(),cfg.base);assert.equal(git('branch','--show-current').trim(),cfg.branch);
if(mode==='red-tree'||mode==='green-tree'){
 const index='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-fix1-'+mode+'.index';assert(!fs.existsSync(index));fs.copyFileSync(git('rev-parse','--git-path','index').trim(),index);
 const env={...process.env,GIT_INDEX_FILE:index};cp.execFileSync('git',['add','-A','--',...cfg.allowlist],{env,windowsHide:true});
 const tree=cp.execFileSync('git',['write-tree'],{env,encoding:'utf8',windowsHide:true}).trim();assert.equal(tree,mode==='red-tree'?'7d0de2753f77c6574da3e2a74e8e6b7d588fde48':'9b4c46b38304236a1f3019ef24b2f31ea28650c5');
 const paths=git('diff','--name-only',cfg.base,tree).trim().split('\n');assert.equal(paths.length,mode==='red-tree'?1:2);assert(paths.every(p=>cfg.allowlist.includes(p)));
 fs.writeFileSync(root+'/'+(mode==='red-tree'?'RED.patch':'FINAL.patch'),cp.execFileSync('git',['diff','--binary',cfg.base,tree],{windowsHide:true}));
 fs.writeFileSync(root+'/'+mode.toUpperCase()+'.json',JSON.stringify({base:cfg.base,tree,paths,gitContentOnly:true},null,2));console.log(mode+': '+tree+'; '+paths.length+' allowed paths.');
}else if(mode==='red'||mode==='green'){
 const r=JSON.parse(fs.readFileSync(root+'/'+mode.toUpperCase()+'-results.json','utf8')),failed=r.testResults.flatMap(t=>t.assertionResults.filter(a=>a.status==='failed'));
 assert.equal(r.numTotalTests,38);assert.equal(r.numFailedTests,mode==='red'?6:0);assert.equal(r.numPassedTests,mode==='red'?32:38);
 if(mode==='red'){assert.equal(failed.filter(a=>a.fullName.includes('D4_B03')&&a.fullName.includes('out of Herbs')).length,1);assert.equal(failed.filter(a=>a.fullName.includes('D4_S08')).length,5);assert(failed.every(a=>a.failureMessages.every(m=>!/^.*(?:timed out|timeout)/i.test(m.split('\n')[0]))));}
 fs.writeFileSync(root+'/'+mode.toUpperCase()+'-SUMMARY.json',JSON.stringify({base:cfg.base,total:r.numTotalTests,passed:r.numPassedTests,failed:r.numFailedTests,failures:failed.map(a=>a.fullName)},null,2));
 fs.appendFileSync(root+'/progress.md','\n'+mode.toUpperCase()+': '+r.numFailedTests+' failed / '+r.numPassedTests+' passed / '+r.numTotalTests+' total; output inspected; '+mode+'-results.json.');
 console.log(JSON.stringify({phase:mode,total:r.numTotalTests,passed:r.numPassedTests,failed:r.numFailedTests,failures:failed.map(a=>a.fullName)},null,2));
}else throw Error('Unknown check '+mode);
