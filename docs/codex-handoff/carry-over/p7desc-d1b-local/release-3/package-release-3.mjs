// Read completed evidence and package new Release 3 artifacts; never run product/tests/builds.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url)),parent=path.dirname(out),draft=path.dirname(parent);
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='118ab4ff6ac91b7fc6c10ddea3069debed41632e',previous='73fc2d05236ae49373d0367765bf58d9a475b289';
const branch='feat/p7desc-d1b-condition-state',release='d1c0f32985ee9479160bf0c9e93f38b5372080ee';
const root='docs/codex-handoff/carry-over/p7desc-d1b-local/';
const source='packages/core/src/condition/__tests__/capture-generator-v18.test.ts';
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>{const r=spawnSync('git',args,{cwd:W,maxBuffer:30_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const put=(file,text)=>{const b=Buffer.from(text.trimEnd());if(b.length>=5_000_000)throw Error('Oversized '+file);fs.writeFileSync(path.join(out,file),b);};
const head=git('rev-parse','HEAD').toString().trim(),tree=git('rev-parse','HEAD^{tree}').toString().trim();
const phase=(label,count,at=head)=>{const s=fs.readFileSync(path.join(out,'runner',label+'.txt'),'utf8');
  const codes=[...s.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
  if(!s.startsWith('HEAD: '+at+'\n')||!s.includes('Phase completed: '+label)||codes.length!==count||codes.some(c=>c!==0))throw Error('Incomplete phase '+label);return s;};
phase('d1b-r3-apply',1,previous);const solo=phase('d1b-r3-provenance',1,previous);phase('d1b-r3-commit',2,previous);
const gates=phase('d1b-gates',7),smoke=phase('d1b-smoke',1),sizeLog=phase('d1b-size',1),push=phase('d1b-push',2);
if(git('rev-parse','HEAD^').toString().trim()!==previous||git('rev-parse','HEAD^^').toString().trim()!==base||git('status','--porcelain').length)throw Error('Ancestry or cleanliness differs');
const changed=git('diff','--name-only',previous,head).toString().trim();if(changed!==source)throw Error('Release 3 scope differs');
const configPath=path.join(draft,'p7desc-d1b-r3-run.json'),cfg=JSON.parse(fs.readFileSync(configPath,'utf8'));
const allPaths=git('diff','--name-only',base,head).toString().trim().split('\n');
if(allPaths.length!==91||allPaths.some(p=>!cfg.allowlist.includes(p)))throw Error('D1b scope differs');
const releasedPatch=git('show',release+':'+root+'release-3/cloud-fix-3.patch').toString();
const actualPatch=git('diff',previous,head,'--',source).toString();
if(actualPatch.replace(/^index .+$/m,'INDEX')!==releasedPatch.replace(/^index .+$/m,'INDEX'))throw Error('Committed change differs from released patch');
const msg=fs.readFileSync(path.join(out,'commit-message.txt'));
if(msg.toString()!=='test(core): verify generator provenance with one git call\n'||msg.includes(13)||msg.subarray(0,3).equals(Buffer.from([239,187,191])))throw Error('Commit message encoding/content');
const tests=Number([...gates.matchAll(/\bTests\s+(\d+) passed/g)].at(-1)?.[1]),unitFiles=Number([...gates.matchAll(/Test Files\s+(\d+) passed/g)].at(-1)?.[1]);
const arch=Number(gates.match(/ℹ tests (\d+)/)?.[1]),smokeResult=smoke.match(/(\d+) passed \(([^)]+)\)/);
if(tests!==4986||unitFiles!==218||arch!==154||!smokeResult||Number(smokeResult[1])!==610||!solo.includes('1 passed (1)'))throw Error('Actual test totals differ');
if(!push.includes(head+'\trefs/heads/'+branch))throw Error('Remote equality evidence missing');
const size=JSON.parse(sizeLog.slice(sizeLog.indexOf('STDOUT:\n')+8,sizeLog.lastIndexOf('\nSTDERR:')).trim());
if(size.stats.expected!==11||size.stats.unexpected||size.stats.flaky||size.stats.skipped)throw Error('First-download suite not fully green');
const annotations=[];function visit(v){if(!v||typeof v!=='object')return;if(v.type==='first-download')annotations.push(v.description);for(const x of Object.values(v))visit(x);}visit(size);
const measurement=annotations.find(s=>/^\d+ B gzip:/.test(s)),bytes=Number(measurement?.match(/^(\d+)/)?.[1]);
if(!Number.isFinite(bytes)||bytes>=250000)throw Error('First-download annotation missing or over cap');
const assets=measurement.split(': ')[1].split(', ').map(file=>{
  if(!/^assets\/[^/]+\.(js|css)$/.test(file))throw Error('Unexpected asset '+file);
  const b=fs.readFileSync(path.join(W,'packages/ui/dist',file)),target=path.join(out,'size-assets',file);
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,b);return{path:file,bytes:b.length,sha256:sha(b)};});
fs.writeFileSync(path.join(out,'size-assets/index.html'),fs.readFileSync(path.join(W,'packages/ui/dist/index.html')));
fs.writeFileSync(path.join(out,'measurement-first-download.ts'),git('show',head+':tests/e2e/first-download.spec.ts'));
put('size-results.json',JSON.stringify(size,null,2));
const preflight=JSON.parse(fs.readFileSync(path.join(out,'preflight.json'),'utf8'));
for(const row of preflight.holds)if(sha(fs.readFileSync(path.join(draft,row.path)))!==row.sha256)throw Error('Historical HOLD changed');
if(fs.existsSync(path.join(out,'runner/HOLD.txt')))throw Error('Current HOLD exists');
const oldResults=JSON.parse(git('show',release+':'+root+'release-2/RESULTS.json').toString());
const focused=git('show',release+':'+root+'release-2/runner/d1b-r2-focused.txt').toString();
const d306=Number(focused.match(/P7DESC_D306_SAVE_SIZE_BYTES=(\d+)/)?.[1]);
if(d306!==615157||oldResults.d306Bytes!==d306)throw Error('Prior D306 reference differs');
const snapshotPath='packages/core/src/condition/__tests__/fixtures/generator-v18.json';
const snapshot=git('show',head+':'+snapshotPath);
if(sha(snapshot)!==oldResults.snapshotReference.sha256)throw Error('Immutable snapshot changed');
const unchangedArtifacts=[snapshotPath,'packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json',
  ...oldResults.fixtureHashes.map(r=>r.path),'packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.txt','packages/simulation/src/__tests__/fixtures/p7desc-d1-manifest.json'];
for(const file of unchangedArtifacts)if(git('rev-parse',head+':'+file).toString()!==git('rev-parse',previous+':'+file).toString())throw Error('Prior artifact changed '+file);
fs.copyFileSync(configPath,path.join(out,'p7desc-d1b-r3-run.json'));
const runner=fs.readFileSync(path.join(draft,'../_shared/haven-run.cjs'));
if(sha(runner)!==oldResults.runnerSha256)throw Error('Shared runner changed');
const numstat=git('diff','--numstat',base,head).toString().trim().split('\n').map(line=>{const[a,d,p]=line.split('\t');return{path:p,added:+a,removed:+d};});
const nonFixture=numstat.filter(r=>!(/\/fixtures\/.*\.(json|txt)$/.test(r.path))).reduce((n,r)=>n+r.added+r.removed,0);
const testSource=git('show',head+':'+source),testWorking=fs.readFileSync(path.join(W,source));
if(sha(testWorking.toString('utf8').replace(/\r\n/g,'\n'))!==sha(testSource))throw Error('Working test differs');
const refs={releaseBrief:{commit:release,path:'docs/codex-handoff/carry-over/briefs/p7desc-d1b-r3-tuf.md'},releasedPatch:{commit:release,path:root+'release-3/cloud-fix-3.patch'},
  priorDelivery:{commit:release,path:root+'release-2/'},priorFinalPatch:{commit:release,path:root+'release-2/FINAL.patch'},
  d306:{commit:release,log:root+'release-2/runner/d1b-r2-focused.txt',script:root+'release-2/measurement-d306.test.ts',bytes:d306,measuredBeforeRelease3:true},
  sharedRunner:{commit:release,path:root+'release-2/haven-run.cjs',sha256:sha(runner)},
  immutableSnapshot:{path:snapshotPath,sha256:sha(snapshot),bytes:snapshot.length,alreadyRelayed:true},priorHoldsPreserved:preflight.holds};
put('REFERENCES.json',JSON.stringify(refs,null,2));
const metadata={status:'PUSHED',head,tree,base,previous,branch,remoteRef:'refs/heads/'+branch,remoteVerified:true,
  model:'gpt-6.1-sol',effort:'xhigh',scopeFiles:allPaths.length,release3ChangedPaths:[source],nonFixtureChangedLines:nonFixture,
  soloTests:1,soloTestMilliseconds:52,architectureTests:arch,unitTests:tests,unitFiles,smokeTests:Number(smokeResult[1]),smokeDuration:smokeResult[2],
  firstDownloadBytes:bytes,firstDownloadCap:250000,d1aFirstDownloadBytes:211874,d306Bytes:d306,d306Cap:1048576,
  source:{path:source,blob:git('rev-parse',head+':'+source).toString().trim(),sha256:sha(testSource),workingSha256:sha(testWorking),lineEndings:testWorking.includes(Buffer.from('\r\n'))?'CRLF':'LF',bom:testWorking.subarray(0,3).equals(Buffer.from([239,187,191]))},
  assets,ownScriptFixesDuringRelease3:[],retries:0,storageReclaimedBytes:0,node:process.version,zlib:process.versions.zlib,utc:new Date().toISOString()};
put('RESULTS.json',JSON.stringify(metadata,null,2));
put('commit-range.txt',git('log','--format=fuller',previous+'..'+head).toString()+'\n'+git('diff','--stat',previous,head).toString());
put('REPORT.md',`# P7-DESC D1b — Release 3 pushed

Head: ${head}
Tree: ${tree}
Base: ${base}
Previous commit, preserved: ${previous}
Verified remote: refs/heads/${branch}
Builder: gpt-6.1-sol, xhigh.

## Change and acceptance

The exact patch released at ${release} changes only ${source}: one baseBlobs() git ls-tree call replaces 93 per-blob git calls, and toStrictEqual checks the entire ordered source-blob list. The existing 5,000ms timeout and all other assertions are unchanged. Snapshot and manifest bytes are unchanged. The solo test passes, exit 0, 52ms test time (876ms total Vitest duration).

A second commit, “test(core): verify generator provenance with one git call”, was created through R commit:d1b-r3-commit using the UTF-8 LF no-BOM message file. The first commit was not amended or rewritten. The combined D1b range has ${allPaths.length} paths, all allowlisted; non-fixture added + removed lines total ${nonFixture} (fixture JSON/report TXT excluded; helper TS included).

At ${head}, all seven gates exit 0 in order: diff check, lint, typecheck, architecture check, 154 / 154 architecture tests, 4,986 / 4,986 unit tests in 218 files, and build. Svelte has zero errors and warnings. Build emits the existing Vite chunk-size advisory. No unit timeout occurred. machine-load.jsonl records a 98% CPU sample during the unit run.

Full CI=1 smoke passes ${smokeResult[1]} / ${smokeResult[1]} (${smokeResult[2]}), exit 0. npm run test:smoke ran its regression build before Playwright. No retries or passing-run traces are included. The first-download suite passes 11 / 11, exit 0; its raw JSON annotation measures ${bytes} B gzip, below 250,000 B. D1a reference was 211,874 B, delta ${bytes-211874} B. measurement-first-download.ts, raw JSON, HTML and every measured JS/CSS asset are included.

D306 remains the prior actual ${d306}-byte 100-NPC record measurement, below 1,048,576 B. Release 3 changes only the provenance test, so that measurement script and all product/fixture blobs remain unchanged. The already-relayed raw console result and exact script are referenced in REFERENCES.json; they are not repeated or described as a fresh measurement.

R push:d1b-push d1b-gates d1b-smoke performed an ordinary push and verified the remote head equals ${head}. No force push, PR or merge occurred. Worktree is clean. All three historical HOLD files remain byte-identical. Both old feature branches and all existing worktrees are retained; storage reclaimed is zero.

## Delivery references

This folder contains only new Release 3 evidence. REFERENCES.json pins the prior FINAL.patch, fixture proof, D306 result, shared runner and snapshot to git. Apply the prior patch plus the already-relayed Release 3 cloud patch to reconstruct the tree, or fetch the pushed feature branch. No old snapshot, RED.patch, FINAL.patch, old log, shared-runner copy or trace.zip is repeated. SHA256SUMS.txt covers every other file, each under 5,000,000 B.

No extra pins, timeouts, fixture regeneration, script corrections or test reruns were needed. No owner decision remains for this release. The next step is relay to carry-over/p7desc-d1b-local/release-3/ for the Orchestrator's review.
`);
put('README.md',`Release 3 is pushed at ${head}, tree ${tree}, refs/heads/${branch}. Start with REPORT.md and RESULTS.json, then runner/d1b-gates.txt, runner/d1b-smoke.txt and runner/d1b-size.txt.

Relay this folder add/overwrite-only to carry-over/p7desc-d1b-local/release-3/. REFERENCES.json points to previously relayed artifacts instead of repeating them. The new measurement includes raw per-run JSON, its unchanged source script and measured raw assets. The three earlier HOLD files remain untouched outside this folder.

package-release-3.mjs only collected completed evidence; it ran no product, test or build command. SHA256SUMS.txt covers every other file, and every file is below 5 MB. No PR was opened.
`);
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(out).filter(f=>path.basename(f)!=='SHA256SUMS.txt');
for(const file of files){if(fs.statSync(file).size>=5_000_000)throw Error('Oversized '+file);if(['trace.zip','generator-v18.json','RED.patch','FINAL.patch','haven-run.cjs'].includes(path.basename(file)))throw Error('Repeated/forbidden artifact '+file);}
const sums=files.map(file=>sha(fs.readFileSync(file))+'  '+path.relative(out,file).replaceAll('\\','/')).sort();
put('SHA256SUMS.txt',sums.join('\n'));
for(const line of sums)if(sha(fs.readFileSync(path.join(out,line.slice(66))))!==line.slice(0,64))throw Error('Checksum mismatch');
console.log(JSON.stringify({status:'PUSHED',head,tree,remoteRef:metadata.remoteRef,files:files.length+1,maxFileBytes:Math.max(...walk(out).map(f=>fs.statSync(f).size)),firstDownloadBytes:bytes,d306Bytes:d306,folder:out}));
