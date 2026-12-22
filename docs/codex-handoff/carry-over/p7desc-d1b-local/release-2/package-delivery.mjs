// Collect completed execution evidence only. Never run product/tests/builds or mutate the repository.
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
const clean=s=>s.replace(/\u001b\[[0-9;]*m/g,'');
const head=git('rev-parse','HEAD').toString().trim(),tree=git('rev-parse','HEAD^{tree}').toString().trim();
const cfg=JSON.parse(fs.readFileSync(path.join(draft,'p7desc-d1b-r2-run.json'),'utf8'));
const phase=(label,count,at=head)=>{
  const s=clean(fs.readFileSync(path.join(out,'runner',label+'.txt'),'utf8'));
  const codes=[...s.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
  if(!s.startsWith('HEAD: '+at+'\n')||!s.includes('Phase completed: '+label)||codes.length!==count||codes.some(c=>c!==0))throw Error('Incomplete phase '+label);
  return s;
};
phase('d1b-r2-cloud-fix',1,base);phase('d1b-r2-path-diff',1,base);
const focused=phase('d1b-r2-focused',1,base);
phase('d1b-r2-typecheck',1,base);phase('d1b-r2-lint',1,base);phase('d1b-r2-build',1,base);phase('d1b-r2-commit',2,base);
const gates=phase('d1b-gates',7),smoke=phase('d1b-smoke',1),sizeLog=phase('d1b-size',1),push=phase('d1b-push',2);
if(git('rev-parse','HEAD^').toString().trim()!==base||git('status','--porcelain').length)throw Error('Wrong base or dirty source');
const paths=git('diff','--name-only',base,head).toString().trim().split('\n');
if(paths.length!==91||paths.some(p=>!cfg.allowlist.includes(p)))throw Error('Scope differs from exact allowlist');
const unit=Number([...gates.matchAll(/\bTests\s+(\d+) passed/g)].at(-1)?.[1]);
const unitFiles=Number([...gates.matchAll(/Test Files\s+(\d+) passed/g)].at(-1)?.[1]);
const architecture=Number(gates.match(/ℹ tests (\d+)/)?.[1]);
const smokePassed=smoke.match(/(\d+) passed \(([^)]+)\)/),fullBytes=Number(focused.match(/P7DESC_D306_SAVE_SIZE_BYTES=(\d+)/)?.[1]);
if(unit!==4986||unitFiles!==218||architecture!==154||!smokePassed||Number(smokePassed[1])!==610||!fullBytes||fullBytes>1048576)throw Error('Missing actual totals');
if(!focused.includes('1300 passed (1300)')||!push.includes(head+'\trefs/heads/'+branch))throw Error('Focused/remote evidence missing');
const size=JSON.parse(sizeLog.slice(sizeLog.indexOf('STDOUT:\n')+8,sizeLog.lastIndexOf('\nSTDERR:')).trim());
if(size.stats.expected!==11||size.stats.unexpected||size.stats.flaky||size.stats.skipped)throw Error('Size suite is not fully green');
const annotations=[];function visit(v){if(!v||typeof v!=='object')return;if(v.type==='first-download')annotations.push(v.description);for(const x of Object.values(v))visit(x);}visit(size);
const measurement=annotations.find(s=>/^\d+ B gzip:/.test(s)),bytes=Number(measurement?.match(/^(\d+)/)?.[1]);
if(!Number.isFinite(bytes)||bytes>=250000)throw Error('First-download result missing or over cap');
const expectedFixtures=fs.readFileSync(path.join(out,'expected-fixture-sha256.txt'),'utf8').trim().split('\n').map(line=>{
  const [,expected,file]=/^([a-f0-9]{64})\s+(.+)$/.exec(line),b=git('show',head+':'+file);
  if(sha(b.toString('utf8').replace(/\r\n/g,'\n'))!==expected)throw Error('Fixture hash '+file);
  return{path:file,sha256:expected,bytes:b.length,blob:git('rev-parse',head+':'+file).toString().trim()};
});
const snapshot=git('show',head+':'+snapshotPath);
if(sha(snapshot)!=='452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab')throw Error('Snapshot changed');
const capture=JSON.parse(git('show',head+':packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json').toString());
if(capture.capture.exitCode!==0||capture.rowCount!==700||capture.samplePinCount!==4)throw Error('Capture provenance');
const preflight=JSON.parse(fs.readFileSync(path.join(out,'preflight.json'),'utf8'));
for(const file of preflight.holds)if(sha(fs.readFileSync(path.join(draft,file.path)))!==file.sha256)throw Error('Historical HOLD changed');
const allowedPostRed=new Set(['packages/ui/src/__tests__/v16-load.test.ts','packages/ui/src/__tests__/v18-load.test.ts',
  'packages/core/src/world/__tests__/npc-generator.test.ts','packages/simulation/src/__tests__/npc-interaction-imports.test.ts']);
const redHashes=JSON.parse(fs.readFileSync(path.join(parent,'red-assertion-hashes.json'),'utf8'));
const changedAfterRed=[];
for(const row of redHashes){const now=sha(git('show',head+':'+row.path));if(now!==row.sha256){if(!allowedPostRed.has(row.path))throw Error('Unreleased post-RED test change '+row.path);changedAfterRed.push(row.path);}}
const sourceFiles=paths.map(file=>{const b=git('show',head+':'+file),working=fs.readFileSync(path.join(W,file));
  if(sha(working.toString('utf8').replace(/\r\n/g,'\n'))!==sha(b))throw Error('Working source differs '+file);
  return{path:file,blob:git('rev-parse',head+':'+file).toString().trim(),sha256:sha(b),workingSha256:sha(working),bytes:b.length,
    lineEndings:working.includes(Buffer.from('\r\n'))?'CRLF':'LF',bom:working.subarray(0,3).equals(Buffer.from([239,187,191]))};});
const numstat=git('diff','--numstat',base,head).toString().trim().split('\n').map(line=>{const[a,d,p]=line.split('\t');return{path:p,added:+a,removed:+d};});
const nonFixture=numstat.filter(r=>!(/\/fixtures\/.*\.(json|txt)$/.test(r.path))).reduce((n,r)=>n+r.added+r.removed,0);
// Release2 forbids repeating the already-relayed large snapshot or RED.patch.
fs.writeFileSync(path.join(out,'FINAL.patch'),git('diff','--binary','--full-index',base,head,'--','.',':(exclude)'+snapshotPath));
const assets=measurement.split(': ')[1].split(', ').map(file=>{
  if(!/^assets\/[^/]+\.(js|css)$/.test(file))throw Error('Unexpected measured asset '+file);
  const b=fs.readFileSync(path.join(W,'packages/ui/dist',file)),target=path.join(out,'size-assets',file);
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,b);return{path:file,bytes:b.length,sha256:sha(b)};
});
fs.writeFileSync(path.join(out,'size-assets/index.html'),fs.readFileSync(path.join(W,'packages/ui/dist/index.html')));
for(const[file,source]of [['measurement-first-download.ts','tests/e2e/first-download.spec.ts'],
  ['measurement-d306.test.ts','packages/persistence/src/__tests__/upgrade-v18.test.ts'],
  ['path-diff-script.ts','packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts'],
  ['path-diff.txt','packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.txt'],
  ['fixture-manifest.json','packages/simulation/src/__tests__/fixtures/p7desc-d1-manifest.json']])fs.writeFileSync(path.join(out,file),git('show',head+':'+source));
fs.copyFileSync(path.join(draft,'p7desc-d1b-r2-run.json'),path.join(out,'p7desc-d1b-r2-run.json'));
fs.copyFileSync(path.join(parent,'released-pins.json'),path.join(out,'original-released-pins.json'));
fs.writeFileSync(path.join(out,'binding-r1-brief.md'),git('show','e7941b65c441a88a338b275926cb85394432fcb4:docs/codex-handoff/carry-over/briefs/p7desc-d1b-r1-tuf.md'));
fs.writeFileSync(path.join(out,'binding-d1b-brief.md'),git('show','d482f518066f279a0cf979f3cfee65a8a74d21de:docs/codex-handoff/carry-over/briefs/p7desc-d1b-tuf.md'));
fs.writeFileSync(path.join(out,'cloud-fix-1.patch'),git('show','e7941b65c441a88a338b275926cb85394432fcb4:docs/codex-handoff/carry-over/p7desc-d1b-local/release-1/cloud-fix.patch'));
const runner=fs.readFileSync(path.join(draft,'../_shared/haven-run.cjs'));fs.writeFileSync(path.join(out,'haven-run.cjs'),runner);
const message=fs.readFileSync(path.join(out,'commit-message.txt'));
if(message.includes(13)||message.subarray(0,3).equals(Buffer.from([239,187,191]))||message.toString('utf8').trim()!=='feat: ruleset 19 with npc condition upgrade')throw Error('Message encoding');
const metadata={status:'PUSHED',head,tree,base,branch,remoteRef:'refs/heads/'+branch,model:'gpt-6.1-sol',effort:'xhigh',
  scopeFiles:paths.length,nonFixtureChangedLines:nonFixture,focusedTests:1300,focusedFiles:50,unitTests:unit,unitFiles,architectureTests:architecture,
  smokeTests:Number(smokePassed[1]),smokeDuration:smokePassed[2],firstDownloadBytes:bytes,firstDownloadCap:250000,d1aBytes:211874,
  d306Bytes:fullBytes,d306Cap:1048576,sizeTests:size.stats,fixtureHashes:expectedFixtures,sourceFiles,assets,
  snapshotReference:{path:snapshotPath,bytes:snapshot.length,sha256:sha(snapshot),sourceCommit:capture.sourceCommit,sourceTree:capture.sourceTree,
    rows:capture.rowCount,samplePins:capture.samplePinCount,alreadyRelayed:true,priorMailboxes:['2179e019','80a57080']},
  patchOmissions:[snapshotPath],redPatchAlreadyRelayed:true,postRedChangesReleasedByR1:changedAfterRed,
  priorHoldsPreserved:preflight.holds,ownScriptFixesDuringRelease2:[],runnerSha256:sha(runner),node:process.version,zlib:process.versions.zlib,utc:new Date().toISOString()};
put('RESULTS.json',JSON.stringify(metadata,null,2));put('size-results.json',JSON.stringify(size,null,2));
put('REPORT.md',`# P7-DESC D1b — pushed Release2 delivery

Head: ${head}
Tree: ${tree}
Base / parent: ${base}
Verified remote: refs/heads/${branch}
Builder: gpt-6.1-sol, xhigh.
Releases: d482f518066f279a0cf979f3cfee65a8a74d21de; e7941b65c441a88a338b275926cb85394432fcb4; 550978ee0729738a4f50d8979ad03e88c1ccea8a.
Owner approvals: “Duyệt cả 4 theo A” and “Duyệt plan, giao D1”.

NPCs now carry strict condition state and strayed. New acquisitions initialize wear from existing body totals without another RNG draw; newly generated looks cover every released catalog id while keeping role_default outfit. Already-owned v18 NPCs receive independently allocated fresh conditions, and their appearance and all other old values survive. The frozen v17 bridge creates literal v18/13-key NTR data before chaining to v19. Portable, stored and direct UI routes accept v18 without rewriting source text/rows. D1 changes no weekly rule, command, price or screen.

Exactly91 allowed paths, ${nonFixture} non-fixture changed lines (added+removed, excluding fixture JSON/text). This stays below the release's approximately1800-line threshold. No dependency or lockfile change. All original hashes and historical fixture/oracle bytes remain protected by the path-diff proof and acceptance suites.

| Check | Actual result | Raw evidence |
|---|---|---|
| Immutable base capture (previous packet) | exit0 at118ab4ff/tree20de3b76;700+4 keys;2285088 B; unchanged SHA452bc0dd…21b5ab | Previously relayed2179e019/80a57080; source manifest in committed tree |
| R2 path-diff verify, once | exit0;11/11 released LF hashes; only two version paths per save; protected oracles unchanged | runner/d1b-r2-path-diff.txt; path-diff.txt; fixture-manifest.json |
| Focused GREEN | 1300/1300 in50 files, exit0 | runner/d1b-r2-focused.txt |
| Precommit typecheck/lint/build | All exit0; Svelte0 errors/0 warnings | runner/d1b-r2-typecheck.txt, d1b-r2-lint.txt, d1b-r2-build.txt |
| Exact-head gates1–7 | Seven exit0; ${unit}/${unit} unit tests in${unitFiles} files;${architecture}/${architecture} architecture tests; build exit0 | runner/d1b-gates.txt |
| Exact-head full CI=1 smoke | ${smokePassed[1]} passed (${smokePassed[2]}), exit0; npm lifecycle built build:regression | runner/d1b-smoke.txt |
| Exact-head first-download | 11/11, no unexpected/flaky/skipped; ${bytes} B gzip <250000, exit0 | runner/d1b-size.txt; size-results.json; size-assets/ |
| D306 full100-NPC record | ${fullBytes} B <=1048576; byte-identical portable and records round trips | Focused raw log; measurement-d306.test.ts; same test passed in exact-head full unit |
| Normal push and remote readback | Both exit0; remote exactly${head} | runner/d1b-push.txt |

D306 uses the exact U011100-NPC workload plus five maximal conditions, five marks each and perfume. --disableConsoleIntercept on the focused run recorded its actual615157-byte console result; no cap, timeout or assertion was changed. The same unchanged test source passed in the exact-head full unit suite. First-download differs by ${bytes-211874} B from the supplied D1a measurement211874 B; no new baseline build was run. Raw annotated JS/CSS, entry HTML and the unchanged measurement script are included. Build retains the existing Vite >500kB minified-chunk advisory; smoke retains the NO_COLOR/FORCE_COLOR environment warnings. All relevant commands exited0.

## Explicit edits after RED

Release1 items1–3 were applied after recorded RED, under e7941b65c441a88a338b275926cb85394432fcb4; no RED rerun was requested. Its exact patch is cloud-fix-1.patch. The drafted v17 UI expected-shape additions were retrospectively released there. Release2 applied cloud-fix-2.patch exactly. These edits preserve or strengthen exact assertions:

| File:line | Before -> after | Release |
|---|---|---|
| packages/ui/src/__tests__/v16-load.test.ts:12,62 | E1_NTR ends at lastTier -> append strayed:false; expected ntr/body -> append fresh condition literal | R1 |
| packages/ui/src/__tests__/v17-load.test.ts:12,34 | Drafted ZERO/expected shape gains the same new fields; historical constructors still strip them | R1 releases existing draft |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts:160 | envelope(candidate,18) ->19 for invalid CURRENT action logs; exact INVALID result retained | R1 |
| packages/core/src/world/__tests__/npc-generator.test.ts:217 | Old ad57befa… hash retained against restored OLD look lists; new ffd3d216… hash added for wider lists | R1 |
| packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:119 | const input -> const input:string, type only | R1 |
| packages/ui/src/__tests__/v18-load.test.ts:31 | result.next.npcs -> result.next.npcs as core.WorldNpc[], type only | R1 |
| packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts:16 | Default Git-read buffer -> maxBuffer:5000000; no verification rule change | R2 |
| tests/e2e/mansion-rooms.spec.ts:172 | Exact owned-NPC equality -> exact equality with a literal fresh condition; first require source wear>0; every other field exact | R2 |

No additional same-kind pin fix or own-script correction was needed during Release2. No failed R2 command or rerun occurred. No product file changed during R1/R2; the implemented draft is the one already inspected by the Orchestrator. No RED assertion changed after GREEN. Source/committed blob hashes and the limited post-RED differences are in RESULTS.json. No edits to catalog-golden.test.ts or npc-ntr-week.test.ts occurred.

Snapshot, society-v19 and golden were not regenerated during R2. --verify ran exactly once after the released buffer change and wrote the proof/manifest. Both prior HOLD.txt files remain byte-identical at their original locations, now historical and resolved by the releases; R2 has no HOLD. The shared runner is unchanged; its exact bytes/hash are included. Commit message was a UTF-8 LF no-BOM file passed to R commit:d1b-r2-commit. All final gates, smoke, size and push ran at the exact head/tree above, with a clean worktree.

Delivery intentionally omits generator-v18.json and RED.patch because they were already relayed. FINAL.patch contains the final base-to-head diff with only that immutable snapshot's file content excluded; retrieve it from the committed branch or prior packet when applying the patch. RESULTS.json pins its exact blob/hash/byte count. No other changed path is omitted. Raw base capture/RED logs remain in the prior relayed packets, not duplicated here.

Reused W=${W}; old branches and all retained environments remain. No install, new worktree, cleanup, force push, new PR or merge; reclaimed0 B. Independent Tester/Cloud review and evidence relay in git remain the Orchestrator's next stages. Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1b/release-2/. Relay add/overwrite only to carry-over/p7desc-d1b-local/release-2/. Every included file is below5000000 B; no passing trace.zip is included.`);
put('README.md',`# D1b Release2 delivery

Pushed ${head} to refs/heads/${branch}; no PR. Read REPORT.md, RESULTS.json and the exact-head raw runner logs. path-diff.txt and fixture-manifest.json prove the11 released fixture hashes. The original and Release1/2 binding briefs/patches, unchanged shared runner, config and commit message are included.

FINAL.patch omits only the already-relayed immutable generator-v18.json content. RED.patch and that snapshot are deliberately not repeated; both remain in the prior2179e019/80a57080 packets and snapshot is now committed. Its provenance/hash is in RESULTS.json. Size raw JSON/assets/scripts are included. No trace.zip, fixture regeneration, cleanup or extra review agent.

SHA256SUMS.txt covers every delivery file except itself. Next action (under1 minute): relay this release-2 folder for the independent Tester pass.`);
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(out,p).split(path.sep).join('/'));}}walk(out);
for(const file of files){if(fs.statSync(path.join(out,file)).size>=5_000_000)throw Error('Oversized '+file);if(['trace.zip','generator-v18.json','RED.patch'].includes(path.basename(file)))throw Error('Forbidden repeated artifact '+file);}
const sums=files.filter(f=>f!=='SHA256SUMS.txt').sort().map(f=>sha(fs.readFileSync(path.join(out,f)))+'  '+f).join('\n');put('SHA256SUMS.txt',sums);
for(const line of sums.split('\n')){const[hash,file]=line.split('  ');if(sha(fs.readFileSync(path.join(out,file)))!==hash)throw Error('Checksum '+file);}
console.log(JSON.stringify({head,tree,remoteRef:metadata.remoteRef,unitTests:unit,smokeTests:metadata.smokeTests,firstDownloadBytes:bytes,d306Bytes:fullBytes,
  scopeFiles:91,nonFixtureChangedLines:nonFixture,files:files.filter(f=>f!=='SHA256SUMS.txt').length+1,largestBytes:Math.max(...files.map(f=>fs.statSync(path.join(out,f)).size))},null,2));
