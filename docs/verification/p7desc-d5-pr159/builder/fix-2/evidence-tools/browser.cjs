'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix2',phase=process.argv[2],cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-config.json','utf8'));assert(['red','green'].includes(phase));
const expected=phase==='red'?'86179a124733eef6ce4a689b29202601218a3283':'f7d81886841cc2d31be973ce89f6d6540f5b6aeb',git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();
assert.equal(git('rev-parse','HEAD'),cfg.base);assert.equal(git('write-tree'),expected);assert.equal(git('diff','--name-only'),'');
const output='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-'+phase+'-artifacts';assert(!fs.existsSync(output),'New phase-specific artifact directory required');
console.log('Phase '+phase+'; source Git tree '+expected+'; only npc-body.spec.ts; CI=1, one worker, retries 0, original timeouts. Separate artifacts retain RED outputs.');
const r=cp.spawnSync('cmd.exe',['/d','/s','/c','npm run test:smoke -- tests/e2e/npc-body.spec.ts --reporter=list,C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-reporter.cjs --output='+output],{env:{...process.env,CI:'1',P7DESC_FIX2_PHASE:phase},encoding:'utf8',windowsHide:true,maxBuffer:128*1024*1024});
if(r.error)throw r.error;process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');const text=(r.stdout||'').replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');assert(/Running 20 tests using 1 worker/.test(text));
const passed=phase==='red'?19:20,failed=phase==='red'?1:0;assert.equal(r.status,failed);assert(new RegExp('\\b'+passed+' passed\\b').test(text));
if(phase==='red'){assert(/\b1 failed\b/.test(text));assert(/D5_E13/.test(text));}else assert(!/\b[1-9]\d* (?:failed|skipped|did not run)\b/.test(text));
assert.equal(git('rev-parse','HEAD'),cfg.base);assert.equal(git('write-tree'),expected);assert.equal(git('diff','--name-only'),'');
const focus=JSON.parse(fs.readFileSync(root+'/FOCUS-'+phase+'.json','utf8'));assert.equal(focus.cases.length,2);assert(focus.cases.every(row=>row.status==='passed'&&row.records===24&&row.minContrast>=3));
assert.equal(focus.tests.length,20);const failures=focus.tests.filter(row=>row.status!=='passed');assert.equal(failures.length,failed);if(phase==='red'){assert.equal(failures[0].status,'failed');assert(failures[0].title.startsWith('D5_E13 '));}
fs.writeFileSync(root+'/'+phase.toUpperCase()+'-BROWSER-SUMMARY.json',JSON.stringify({phase,baseHead:cfg.base,tree:expected,file:'tests/e2e/npc-body.spec.ts',failed,passed,total:20,exit:r.status,runs:1,ci:'1',workers:1,retries:0,fullSmokeRun:false,artifactDirectory:output,utc:new Date().toISOString()},null,2));
process.exitCode=r.status;
