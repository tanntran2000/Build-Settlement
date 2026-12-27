const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,meta=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8'));
const raw=JSON.parse(fs.readFileSync(path.join(out,'unit.raw.json'),'utf8'));
const failures=raw.testResults.flatMap(f=>f.assertionResults.filter(t=>t.status==='failed').map(t=>({file:f.name.replaceAll('\\','/').split('/packages/')[1],name:t.fullName})));
const probability=raw.testResults.flatMap(f=>f.assertionResults).find(t=>t.fullName.includes('10,000 real engine rolls'));
assert.equal(raw.numFailedTests,0);assert.equal(raw.numPendingTests,0);assert(probability&&probability.status==='passed'&&probability.duration<120000);
const unit={head:meta.head,tree:meta.tree,total:raw.numTotalTests,passed:raw.numPassedTests,failed:0,pending:0,files:raw.testResults.length,failures,workerCap:false,
 probability:{drawsPerChance:10000,percentagePointBound:2,timeoutMs:120000,elapsedMs:probability.duration,passed:true}};
const trial=JSON.parse(fs.readFileSync(path.join(out,'../step-0-r2/inventory.json'),'utf8'));
const newNames=trial.added.filter(name=>name.endsWith('.test.ts'));
const newFiles=raw.testResults.filter(file=>newNames.some(name=>file.name.replaceAll('\\','/').endsWith(name)));
unit.newTests={files:newFiles.length,total:newFiles.reduce((sum,file)=>sum+file.assertionResults.length,0),passed:newFiles.every(file=>file.assertionResults.every(test=>test.status==='passed'))};
assert.equal(unit.newTests.files,9);assert.equal(unit.newTests.total,110);assert(unit.newTests.passed);
fs.writeFileSync(path.join(out,'unit-summary.json'),JSON.stringify(unit,null,2)+'\n');
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
const original=new Set(git(['ls-tree','-r','--name-only',meta.base]).split('\n'));
const existing=meta.rows.filter(r=>original.has(r.file)&&(r.file.includes('/__tests__/')||r.file.startsWith('tests/e2e/')));
const approved=JSON.parse(fs.readFileSync(path.join(out,'approved-files.json'),'utf8')).existingTests;
assert.equal(existing.length,55);for(const row of existing)assert(approved.includes(row.file),row.file);
let table='| Existing test/support/golden file | Added | Removed |\n|---|---:|---:|\n';for(const r of existing)table+=`| ${r.file} | ${r.added} | ${r.removed} |\n`;
fs.writeFileSync(path.join(out,'existing-files.md'),table);
const oldArchives=meta.rows.filter(r=>/\/fixtures\/society-v\d+\//.test(r.file)&&!r.file.includes('/society-v22/'));assert.equal(oldArchives.length,0);
const input=path.join(out,'../inputs/p7h-h1-e2e.patch'),browserBlob=git(['hash-object',input]);assert(browserBlob.startsWith('2999243b'));
fs.writeFileSync(path.join(out,'scope.json'),JSON.stringify({head:meta.head,tree:meta.tree,existingTestFiles:55,newV22Fixtures:meta.rows.filter(r=>r.file.includes('/fixtures/society-v22/')).length,
 historicalArchivesUnchanged:true,approvedExtraProductFiles:['packages/core/src/trial/acquisition.ts','packages/ui/src/acquisition-view.ts','packages/simulation/src/index.ts'],
 outsideApprovedList:[],changedLinesExcludingJsonAndFixtures:meta.changedLines,browserPatchBlob:browserBlob,browserPatchBytes:fs.statSync(input).size},null,2)+'\n');
const deferred=JSON.parse(fs.readFileSync(path.join(out,'h2-deferred-text.json'),'utf8'));
function leaves(value,prefix=''){return Object.entries(value).flatMap(([key,v])=>typeof v==='string'?[[prefix+key,v]]:leaves(v,prefix+key+'.'));}
const textRows=leaves(deferred);let text='# H2 text retained for outing-text.json\n\nExact Orchestrator copy, deferred from eager H1 data by point 18. These '+textRows.length+' lines remain available here; no H2 product file or screen is added.\n\n| Key | Text |\n|---|---|\n';
for(const[key,value]of textRows)text+=`| ${key} | ${value} |\n`;fs.writeFileSync(path.join(out,'h2-deferred-text.md'),text);
console.log(JSON.stringify({unit:unit.passed+'/'+unit.total,probabilityMs:probability.duration,existingFiles:55,changedLines:meta.changedLines,deferredTextLines:textRows.length}));
