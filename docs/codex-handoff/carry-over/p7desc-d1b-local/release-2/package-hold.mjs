// Collect observed HOLD evidence only. Writes only beside this file; no test/build/product edits.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url)),parent=path.dirname(out),draft=path.dirname(parent);
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='118ab4ff6ac91b7fc6c10ddea3069debed41632e',branch='feat/p7desc-d1b-condition-state';
const snapshotPath='packages/core/src/condition/__tests__/fixtures/generator-v18.json';
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>{const r=spawnSync('git',args,{cwd:W,maxBuffer:30_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const put=(file,text)=>{const b=Buffer.from(text.trimEnd());if(b.length>=5_000_000)throw Error('Oversized '+file);fs.writeFileSync(path.join(out,file),b);};
const read=file=>fs.readFileSync(path.join(out,'runner',file+'.txt'),'utf8');
const head=git('rev-parse','HEAD').toString().trim(),tree=git('rev-parse','HEAD^{tree}').toString().trim();
const cfg=JSON.parse(fs.readFileSync(path.join(draft,'p7desc-d1b-r2-run.json'),'utf8'));
const completed=(label,count)=>{const s=read(label),codes=[...s.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
  if(!s.startsWith('HEAD: '+base+'\n')||!s.includes('Phase completed: '+label)||codes.length!==count||codes.some(c=>c!==0))throw Error('Incomplete '+label);return s;};
completed('d1b-r2-cloud-fix',1);completed('d1b-r2-path-diff',1);
const focused=completed('d1b-r2-focused',1);
completed('d1b-r2-typecheck',1);completed('d1b-r2-lint',1);completed('d1b-r2-build',1);completed('d1b-r2-commit',2);
const gates=read('d1b-gates'),gateCodes=[...gates.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
if(!gates.startsWith('HEAD: '+head+'\n')||gateCodes.join(',')!=='0,0,0,0,0,1'||!gates.includes('Error: Test timed out in 5000ms.')||!gates.includes('1 failed | 4985 passed (4986)'))throw Error('Unexpected HOLD evidence');
if(git('rev-parse','HEAD^').toString().trim()!==base||git('status','--porcelain').length)throw Error('Wrong base or dirty source');
const paths=git('diff','--name-only',base,head).toString().trim().split('\n');
if(paths.length!==91||paths.some(p=>!cfg.allowlist.includes(p)))throw Error('Allowlist mismatch');
const remoteOutput=git('ls-remote','--heads','origin','refs/heads/'+branch,'refs/heads/main').toString();
if(remoteOutput.includes('refs/heads/'+branch))throw Error('Remote feature ref unexpectedly exists');
put('remote-refs.txt',remoteOutput);
const fixtures=fs.readFileSync(path.join(out,'expected-fixture-sha256.txt'),'utf8').trim().split('\n').map(line=>{
  const [,expected,file]=/^([a-f0-9]{64})\s+(.+)$/.exec(line),b=git('show',head+':'+file);
  if(sha(b.toString('utf8').replace(/\r\n/g,'\n'))!==expected)throw Error('Fixture hash '+file);
  return{path:file,sha256:expected,bytes:b.length};});
const snapshot=git('show',head+':'+snapshotPath),capture=JSON.parse(git('show',head+':packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json').toString());
if(sha(snapshot)!=='452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab'||capture.capture.exitCode!==0)throw Error('Snapshot changed');
const preflight=JSON.parse(fs.readFileSync(path.join(out,'preflight.json'),'utf8'));
for(const file of preflight.holds)if(sha(fs.readFileSync(path.join(draft,file.path)))!==file.sha256)throw Error('Historical HOLD changed');
const sourceFiles=paths.map(file=>{const b=git('show',head+':'+file),working=fs.readFileSync(path.join(W,file));
  if(sha(working.toString('utf8').replace(/\r\n/g,'\n'))!==sha(b))throw Error('Working source differs '+file);
  return{path:file,blob:git('rev-parse',head+':'+file).toString().trim(),sha256:sha(b),workingSha256:sha(working),bytes:b.length,
    lineEndings:working.includes(Buffer.from('\r\n'))?'CRLF':'LF',bom:working.subarray(0,3).equals(Buffer.from([239,187,191]))};});
const numstat=git('diff','--numstat',base,head).toString().trim().split('\n').map(line=>{const[a,d,p]=line.split('\t');return{path:p,added:+a,removed:+d};});
const nonFixture=numstat.filter(r=>!(/\/fixtures\/.*\.(json|txt)$/.test(r.path))).reduce((n,r)=>n+r.added+r.removed,0);
fs.writeFileSync(path.join(out,'FINAL.patch'),git('diff','--binary','--full-index',base,head,'--','.',':(exclude)'+snapshotPath));
for(const[file,source]of [['measurement-d306.test.ts','packages/persistence/src/__tests__/upgrade-v18.test.ts'],
  ['capture-generator-v18.test.ts','packages/core/src/condition/__tests__/capture-generator-v18.test.ts'],
  ['generator-v18.manifest.json','packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json'],
  ['path-diff-script.ts','packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts'],
  ['path-diff.txt','packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.txt'],
  ['fixture-manifest.json','packages/simulation/src/__tests__/fixtures/p7desc-d1-manifest.json']])fs.writeFileSync(path.join(out,file),git('show',head+':'+source));
fs.copyFileSync(path.join(draft,'p7desc-d1b-r2-run.json'),path.join(out,'p7desc-d1b-r2-run.json'));
fs.copyFileSync(path.join(parent,'released-pins.json'),path.join(out,'original-released-pins.json'));
for(const[label,commit]of [['r1','e7941b65c441a88a338b275926cb85394432fcb4'],['d1b','d482f518066f279a0cf979f3cfee65a8a74d21de']])
  fs.writeFileSync(path.join(out,'binding-'+label+'-brief.md'),git('show',commit+':docs/codex-handoff/carry-over/briefs/p7desc-d1b-'+(label==='r1'?'r1-':'')+'tuf.md'));
const runner=fs.readFileSync(path.join(draft,'../_shared/haven-run.cjs'));fs.writeFileSync(path.join(out,'haven-run.cjs'),runner);
const d306=Number(focused.match(/P7DESC_D306_SAVE_SIZE_BYTES=(\d+)/)?.[1]);
if(d306!==615157||!focused.includes('1300 passed (1300)'))throw Error('Focused evidence missing');
const message=fs.readFileSync(path.join(out,'commit-message.txt'));
if(message.includes(13)||message.subarray(0,3).equals(Buffer.from([239,187,191])))throw Error('Message encoding');
const verificationSource=git('show',head+':packages/core/src/condition/__tests__/capture-generator-v18.test.ts').toString();
const verificationLine=verificationSource.split('\n').findIndex(l=>l.includes('for (const { path, blob }'))+1;
const metadata={status:'HOLD',head,tree,base,branch,remoteRef:'refs/heads/'+branch,remoteRefExists:false,pushed:false,
  model:'gpt-6.1-sol',effort:'xhigh',worktree:W,scopeFiles:paths.length,nonFixtureChangedLines:nonFixture,
  focused:{passed:1300,files:50,exitCode:0},gates:{exitCodes:gateCodes,architecturePassed:154,unitPassed:4985,unitFailed:1,unitTotal:4986,unitFiles:218,passedFiles:217,failedFiles:1,unitExitCode:1,build:'NOT RUN'},
  failure:{path:'packages/core/src/condition/__tests__/capture-generator-v18.test.ts',line:78,error:'Test timed out in 5000ms.',phase:'d1b-gates',utc:'2026-12-22T07:26:15.285Z',cause:'The provenance test exceeded the existing 5000ms test limit; underlying timing cause not established.',hypothesis:'The normal verification branch launches one synchronous git rev-parse process per source blob; this may be costly during the full suite.',sourceBlobCount:capture.sourceBlobs.length,verificationLine,retries:0,productEditsAfterFailure:0},
  smoke:'NOT RUN',firstDownload:'NOT RUN',push:'NOT RUN',d306Bytes:d306,d306Cap:1048576,
  fixtureHashes:fixtures,sourceFiles,snapshotReference:{path:snapshotPath,bytes:snapshot.length,sha256:sha(snapshot),sourceCommit:capture.sourceCommit,sourceTree:capture.sourceTree,rows:capture.rowCount,samplePins:capture.samplePinCount,alreadyRelayed:true},
  patchOmissions:[snapshotPath],redPatchAlreadyRelayed:true,priorHoldsPreserved:preflight.holds,ownScriptFixesDuringRelease2:[],runnerSha256:sha(runner),node:process.version,utc:new Date().toISOString()};
put('RESULTS.json',JSON.stringify(metadata,null,2));
put('REPORT.md',`# P7-DESC D1b — Release 2 HOLD

Head: ${head}
Tree: ${tree}
Base / parent: ${base}
Branch / intended remote: refs/heads/${branch}
Remote feature ref does not exist; no push was attempted. origin/main remains ${base}.
Builder: gpt-6.1-sol, xhigh.

## Observed blocker

The exact-head d1b-gates command stopped at npm test (exit 1). Result: 4,985 passed / 4,986 tests; 217 passed / 218 files. The only failed case is packages/core/src/condition/__tests__/capture-generator-v18.test.ts:78, “captures the immutable base generator and occupied v18 witnesses, then verifies provenance”: Test timed out in 5000ms. Raw evidence: runner/d1b-gates.txt, lines 1681–1708; runner/HOLD.txt is preserved.

This identifies a timing failure, not its underlying cause. The normal verification branch at line ${verificationLine} invokes git rev-parse separately for each of ${capture.sourceBlobs.length} source blobs. Process launch cost under a full-suite workload is a hypothesis only. The focused run included this unchanged test and passed. No timeout, assertion, fixture, product or runner changes were made after failure; no retry occurred.

Release 1 says “Anything else unexpected is a HOLD as before.” Release 2 permits one own-script fix only when it “changes no product file, assertion, fixture, timeout or cap”. The observed unit-test timeout is held for an explicit release; the shared runner also blocks further attempts while runner/HOLD.txt exists. Both earlier HOLD.txt files still match their preflight hashes. No HOLD file was removed or overwritten.

## Completed evidence

The two exact Release 2 patch edits were applied. Path-diff --verify ran once, exit 0; all eleven expected fixture hashes match. No society-v19, golden or base snapshot was regenerated.

Focused: 1,300 / 1,300 tests in 50 files, exit 0. The command used --disableConsoleIntercept to retain the actual console measurement. Typecheck and lint exit 0; Svelte reports zero errors and warnings. Precommit build exit 0, with the existing Vite chunk-size advisory. Commit was made through the shared runner using commit-message.txt, UTF-8 LF without BOM.

At committed head, diff check, lint, typecheck, architecture check, and 154 / 154 architecture tests exit 0. Full unit exits 1 as above; the final gate build was not reached. Full smoke, first-download measurement and push were not run. No first-download size or smoke PASS is claimed.

D306 actual 100-NPC record size: ${d306} bytes (cap 1,048,576), captured in runner/d1b-r2-focused.txt. Each NPC carries the full maximal condition (five parts, five marks and perfume). The unchanged measurement test is included. D1a first-download reference is 211,874 bytes, not a measurement of this head.

## Scope and preservation

Exactly ${paths.length} changed paths, all on the approved allowlist. Non-fixture added + removed lines: ${nonFixture} (fixture JSON and report TXT excluded; helper TS included). The committed worktree is clean. All old branches and worktrees are retained, with zero storage reclaimed. catalog-golden.test.ts and npc-ntr-week.test.ts were only executed, not edited.

Release 1 post-RED changes were explicitly released by e7941b65c441a88a338b275926cb85394432fcb4 (UI current shape, current-version envelope, generator look-list hash witness, and two type-only annotations). Release 2 changed only the helper maxBuffer and the exact mansion-rooms upgrade expectation. No additional pins or own-script corrections were made during Release 2. No RED rerun occurred.

The immutable base snapshot is ${snapshot.length} bytes, SHA-256 ${sha(snapshot)}, source ${capture.sourceCommit}, tree ${capture.sourceTree}; 700 rows and four sample pins. It remains committed and byte-identical. FINAL.patch intentionally excludes this already-relayed generator-v18.json; apply it alongside the prior snapshot or fetch the committed branch after a later push. RED.patch is already relayed and is not repeated. No trace.zip is included.

## Owner decision

1. Release a correction for provenance verification timing at capture-generator-v18.test.ts:${verificationLine}, preserving every assertion, snapshot byte and the 5,000ms timeout, or provide another explicit resolution. No implementation of this proposed direction has been made. Keep all three HOLD files and the committed tree for the next release.
`);
put('README.md',`Release 2 ended in HOLD at committed head ${head}. Start with REPORT.md and RESULTS.json, then runner/d1b-gates.txt and runner/HOLD.txt.

This folder is the delivery payload for add/overwrite relay to carry-over/p7desc-d1b-local/release-2/. package-hold.mjs collected the observed HOLD evidence; it ran no test, build or product edit. package-delivery.mjs is an unexecuted draft for a successful delivery; its template is not an observed outcome. The shared runner is copied byte-for-byte; its hash is in RESULTS.json.

FINAL.patch is the base-to-head patch except the already-relayed immutable generator-v18.json. That file and RED.patch are deliberately omitted by the Release 2 brief. All prior artifacts and both historical HOLD.txt files remain in place. runner/tested-head.json identifies the committed head; remote-refs.txt records that the feature ref was absent at packaging time.

SHA256SUMS.txt covers every other delivery file. Every file is below 5,000,000 bytes. No trace.zip or repeated snapshot is included. No PR was opened and no push was attempted.
`);
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(out).filter(f=>path.basename(f)!=='SHA256SUMS.txt');
for(const file of files){if(fs.statSync(file).size>=5_000_000)throw Error('Oversized '+file);if(['trace.zip','generator-v18.json','RED.patch'].includes(path.basename(file)))throw Error('Forbidden repeated file '+file);}
const sums=files.map(file=>sha(fs.readFileSync(file))+'  '+path.relative(out,file).replaceAll('\\','/')).sort();
put('SHA256SUMS.txt',sums.join('\n'));
for(const line of sums){const hash=line.slice(0,64),file=line.slice(66);if(sha(fs.readFileSync(path.join(out,file)))!==hash)throw Error('Checksum '+file);}
console.log(JSON.stringify({status:metadata.status,head,tree,remoteRef:metadata.remoteRef,remoteRefExists:false,files:files.length+1,maxFileBytes:Math.max(...walk(out).map(f=>fs.statSync(f).size)),nonFixtureChangedLines:nonFixture,sourceBlobCount:capture.sourceBlobs.length,folder:out}));
