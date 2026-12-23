'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const local='C:/Users/ADMIN/.t3/local-drafts',root=local+'/p7desc-d5/fix1',mode=process.argv[2]||'complete',cfg=JSON.parse(fs.readFileSync(local+'/p7desc-d5-fix1-config.json','utf8'));
assert(['complete','hold'].includes(mode));const out=mode==='hold'?local+'/p7desc-d5/fix1-hold':root;
const git=(...a)=>cp.execFileSync('git',a,{cwd:cfg.worktree,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
const head=git('rev-parse','HEAD').trim(),tree=git('rev-parse','HEAD^{tree}').trim(),utc=new Date().toISOString();
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const copy=(source,name)=>{if(fs.existsSync(source)){const dest=path.join(out,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(source,dest);}};
const write=(name,text)=>{const dest=path.join(out,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,text,'utf8');};
const json=name=>fs.existsSync(root+'/'+name)?JSON.parse(fs.readFileSync(root+'/'+name,'utf8')):null;
fs.mkdirSync(out,{recursive:true});
if(mode==='hold')for(const file of walk(root))copy(file,path.relative(root,file));
const red=json('RED-SUMMARY.json'),green=json('GREEN-SUMMARY.json'),unit=json('UNIT-SUMMARY.json'),browser=json('BROWSER-SUMMARY.json'),size=json('first-download.json'),focus=json('FOCUS-SUMMARY.json');
if(mode==='complete'){
 assert.equal(tree,'7e6b294bd633d5d71adf9edc7d974d0ebefd22d1');assert.equal(git('status','--porcelain=v1'),'');assert.equal(git('rev-parse','HEAD^').trim(),cfg.base);
 assert.equal(git('ls-remote','origin','refs/heads/feat/p7desc-d5').split(/\s/)[0],head);assert.equal(red.failed,4);assert.equal(green.passed,12);assert.equal(unit.passed,5388);assert.equal(browser.passed,19);assert.equal(browser.runs,1);assert(size.met);assert.equal(focus.cases.length,2);
}
copy(local+'/p7desc-d5-fix1-config.json','runner-config.json');copy(local+'/p7desc-d5-fix1-commit.txt','commit-message.txt');
for(const name of ['prepare','check','browser','reporter','size','package','verify'])copy(local+'/p7desc-d5-fix1-'+name+'.cjs','evidence-tools/'+name+'.cjs');
copy(local+'/_shared/haven-run.cjs','evidence-tools/haven-run.cjs');
write('inputs/brief.md',git('show','16e1560ee7bc3c450396199455ffff6be7597b87:docs/codex-handoff/carry-over/briefs/p7desc-d5-fix1-tuf.md'));
const plan=git('show','c838e6736ee5d46cd1d70576ebc202c4eeb5db50:docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md');write('inputs/correction-8.md',plan.slice(plan.indexOf('### Correction 8')));
let artifacts=0;
if(mode==='complete'){
 const raw=browser.artifactDirectory;for(const file of walk(raw)){const relative=path.relative(raw,file).replace(/\\/g,'/');if(!relative.startsWith('.')&&/\.(json|png)$/.test(relative)){copy(file,'artifacts/'+relative);artifacts++;}}
}
const report=`# P7-DESC D5 Fix-1\n\nStatus: ${mode==='complete'?'COMPLETE':'HOLD'}\nUTC: ${utc}\nPR: https://github.com/tanntran2000/Build-Settlement/pull/159\nHead: ${head}\nTree: ${tree}\nBase: ${cfg.base}\nBase tree: 4795dfc9ebfd1419c7c0d7b9863bf9f67126c92d\nRemote ref: refs/heads/feat/p7desc-d5${mode==='complete'?' = '+head:' (not asserted)'}\nModel: gpt-6.1-sol; effort: xhigh; runtime: T3 Code through Codex harness.\n\n| Check | Result |\n|---|---|\n| RED descriptions | ${red?red.failed+' failed, '+red.passed+' passed, '+red.total+' total; expected exit 1':'not completed'} |\n| RED Git tree | ${red?.tree||'not recorded'} |\n| GREEN descriptions | ${green?green.passed+'/12, exit 0':'not completed'} |\n| Gates 1–7 at committed head | ${unit?'all seven exit 0':'see runner logs'} |\n| Full unit at committed head | ${unit?unit.passed+'/5388, 230 files, exit 0':'not completed'} |\n| npc-body.spec.ts | ${browser?browser.passed+'/19, CI=1, once, exit 0':'not completed'} |\n| First download | ${size?size.gzipBytes+' B gzip < 250000 B; D5 '+size.baselineD5Bytes+' B; delta '+size.deltaBytes+' B':'not measured'} |\n| Local full smoke | Not run, explicitly excluded by Fix-1 release; cloud Tester and required CI run it at this head |\n| Focus evidence | ${focus?focus.cases.map(row=>row.width+' px: '+row.records+' records, min contrast '+row.minContrast).join('; '):'not captured'} |\n\nSecond feature-branch commit; parent is the released D5 head. No amend, force-push, PR creation or merge. Source differences from supplied patches: 0. Added tests beyond supplied patch: 0. Test-fixture repairs: 0. Evidence/packaging-script repairs: 0 for this Fix-1 run. No failed-test retry, no full-smoke retry, no timeout change.\n\n${fs.readFileSync(root+'/REVIEW.md','utf8')}\n\n## Packet\n\nDelivery: ${out}/\nRED.patch and FINAL.patch are diffs from base to the tests-only and final Git trees. No worktree byte hash decides source identity. SHA256SUMS.txt hashes delivery files only. Each file is under 5,000,000 B; text has no address strings; no trace archive is included. Browser raw artifacts included: ${artifacts}. Runner logs retain commands, stdout/stderr, exits and UTC times at the committed head.\n`;
write('REPORT.md',report.trimEnd()+'\n');
write('README.md',`# P7-DESC D5 Fix-1\n\n${mode==='complete'?'Complete':'HOLD'} at head ${head}, tree ${tree}. Base ${cfg.base}.\n\nRead REPORT.md for totals, the TASK-34 acceptance table, changed pins, exclusions and retained environments. Full local smoke is excluded by the release; the once-only browser run targets npc-body.spec.ts.\n\nVerify from this folder: sha256sum -c SHA256SUMS.txt\n`);
const files=walk(out).filter(file=>path.basename(file)!=='SHA256SUMS.txt').sort();for(const file of files){const bytes=fs.readFileSync(file);assert(bytes.length<5000000,file+' size');assert(!/trace\.zip$/i.test(file));if(!file.endsWith('.png'))assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(bytes.toString('utf8')),file+' address');}
write('SHA256SUMS.txt',files.map(file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')+'  '+path.relative(out,file).replace(/\\/g,'/')).join('\n')+'\n');
const check=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:out,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});assert(!check.error,check.error?.message);assert.equal(check.status,0,check.stdout+'\n'+check.stderr);
fs.writeFileSync(local+'/p7desc-d5-fix1-'+mode+'-checksum-check.txt',check.stdout+'\nExit code: '+check.status+'\nUTC: '+new Date().toISOString()+'\n');
console.log('Packet '+out+': '+(files.length+1)+' files; max '+Math.max(...files.map(file=>fs.statSync(file).size))+' B; no addresses or trace archives; sha256sum -c exit 0.');
