const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const cp=require('node:child_process');
const assert=require('node:assert/strict');
const dir=__dirname;
const delivery=path.dirname(dir);
const redo=path.join(delivery,'redo');
const rerun=path.join(redo,'smoke-rerun');
const hold4=path.join(rerun,'bundle-push');
const folders=[delivery,redo,rerun,hold4];
const cwd='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const git=(...args)=>cp.execFileSync('git',args,{cwd,encoding:'utf8',windowsHide:true}).trim();
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const result=JSON.parse(fs.readFileSync(path.join(dir,'result.json'),'utf8'));
assert.equal(git('rev-parse','HEAD'),result.head);
assert.equal(git('rev-parse','HEAD^{tree}'),result.tree);
assert.equal(git('branch','--show-current'),result.branch);
assert.equal(git('status','--porcelain=v1'),'');
for(const at of folders) {
  for(const line of fs.readFileSync(path.join(at,'SHA256SUMS.txt'),'utf8').trim().split('\n')) {
    const split=line.indexOf('  ');
    assert.equal(sha(fs.readFileSync(path.join(at,line.slice(split+2)))),line.slice(0,split),'Prior delivery changed: '+line.slice(split+2));
  }
}
for(const at of folders) {
  fs.copyFileSync(path.join(at,'README.md'),path.join(at,'README-HOLD-4.md'),fs.constants.COPYFILE_EXCL);
  fs.copyFileSync(path.join(at,'SHA256SUMS.txt'),path.join(at,'SHA256SUMS-HOLD-4.txt'),fs.constants.COPYFILE_EXCL);
}
const quotes=['Mở PR deps riêng','Cho làm lại','Chạy lại smoke','Cho so bundle, push','Push, Claude so bundle'];
const quoteText=quotes.map(quote=>`Owner (Tân), verbatim: "${quote}".`).join('\n\n');
const header=`HEAD: ${result.head}\nTREE: ${result.tree}\nBASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9\n`;
const content=`# DEPS-01 push-only handoff — branch pushed

${quoteText}

Date: ${new Date().toISOString()}. Builder: Codex. Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Verified local WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

${header}
Branch: chore/deps-01-cross-spawn. Upstream: origin/chore/deps-01-cross-spawn.

## Push result

| Item | Actual result |
| --- | --- |
| Preflight HEAD/tree | Exact authorized values |
| Preflight status | Clean |
| git push -u origin refs/heads/chore/deps-01-cross-spawn:refs/heads/chore/deps-01-cross-spawn | Exit 0; new branch created; no force |
| git ls-remote --heads origin refs/heads/chore/deps-01-cross-spawn | Exit 0; remote head ${result.remoteHead} |
| Final git status --short --branch | Exit 0; clean on chore/deps-01-cross-spawn, tracking its matching origin branch |
| PR | Not opened |

preflight.txt, push.txt, remote-head.txt and final-state.txt contain the exact HEAD/tree, UTC timestamps, complete outputs and exit codes. result.json summarizes this push-only release. No new commit, repository source, lockfile, test, timeout or configuration edit was made. No gates, smoke, baseline build, bundle comparison or Windows event query was run in this release.

## Bundle responsibility and retained validation

Bundle comparison: **moved to Claude Tester by the owner's decision**, verbatim: "Push, Claude so bundle". This Builder makes no bundle-equality or gzip-delta claim. The prior HOLD-4 baseline-loader failure remains preserved in ../redo/smoke-rerun/bundle-push/HOLD.txt, baseline-build.txt, source-byte-diagnosis.txt/json and README-HOLD-4.md. It is not relabeled as a passing comparison.

Retained results at this exact head: gates 1–7 all exit 0; unit 3618 passed across 169 files; architecture 154 passed; audit exit 0, found 0 vulnerabilities. The successful full CI=1 smoke rerun passed 459 tests, 0 failed, 0 skipped, in 42.9 minutes, exit 0. The supplied orchestrator sleep check at ../redo/smoke-rerun/claude-sleep-check.txt records zero power events in 11:10Z–12:05Z covering that smoke run. These results were not rerun here.

## Preservation and Tester handoff

All pre-push delivery file hashes were verified against the prior manifests before updating the indices. The preceding HOLD-4 READMEs/manifests are preserved as README-HOLD-4.md and SHA256SUMS-HOLD-4.txt at delivery/, redo/, smoke-rerun/ and bundle-push/. Earlier HOLD snapshots, raw failure outputs and trace remain unchanged. In a preserved manifest, README/nested-manifest entries that are now updated resolve to the corresponding HOLD-4 snapshot at that folder; other entries retain their recorded bytes.

The worktree C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 is left clean on chore/deps-01-cross-spawn for the orchestrator's Claude Tester run. No helper process was started in this release. No new worktree or clone. No cleanup or deletion; storage reclaimed: 0 bytes. The original bad commit remains recoverable on local-only hold/deps-01-829e7ef; feat/mansion-furniture remains unchanged. Only the dependency branch was pushed.

Independent testing, bundle comparison, review and exact-head CI remain with the orchestrator's next steps. This local delivery must later be committed to the WP docs branch under docs/verification/deps-01-pr<N>/ before G5. No PR, G5 or merge action was performed.

All text is UTF-8. SHA256SUMS.txt uses LF and covers every file in this folder except itself. The delivery manifest recursively covers the preserved history and push records.
`;
fs.writeFileSync(path.join(dir,'README.md'),content,'utf8');
for(const at of folders) {
  const latest=path.relative(at,path.join(dir,'README.md')).replaceAll('\\','/');
  fs.writeFileSync(path.join(at,'README.md'),`# DEPS-01 delivery — dependency branch pushed\n\n${quoteText}\n\n${header}\nRegular push succeeded, exit 0: new origin/chore/deps-01-cross-spawn at ${result.remoteHead}. The worktree is clean on chore/deps-01-cross-spawn, tracking its matching origin branch. No PR opened.\n\nLatest [push-only evidence and Tester handoff](${latest}). Bundle comparison: **moved to Claude Tester by the owner's decision**, verbatim: "Push, Claude so bundle". No comparison, build, smoke or gate was rerun for this release; no new commit or repository edit.\n\nPrior HOLD-4 state is preserved in README-HOLD-4.md and SHA256SUMS-HOLD-4.txt; earlier HOLD evidence and outputs remain unchanged. All prior current-manifest hashes were verified before this update. Retained exact-head results: audit 0 vulnerabilities; gates 1–7 exit 0; unit 3618 passed across 169 files; architecture 154 passed; full smoke rerun 459 passed in 42.9 minutes, exit 0. The orchestrator's copied sleep check closes the prior event gap. Bundle equality remains for Claude Tester.\n\nNo new worktree/clone or cleanup; storage reclaimed 0 bytes. The assigned worktree is retained for the Tester. Current LF SHA256SUMS.txt recursively covers this delivery folder except itself.\n`,'utf8');
}
function entries(at,prefix='') {return fs.readdirSync(at,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(item=>item.isDirectory()?entries(path.join(at,item.name),prefix+item.name+'/'):[prefix+item.name]);}
const decoder=new TextDecoder('utf-8',{fatal:true});
for(const name of entries(delivery)) if(/\.(txt|json|ndjson|md|cjs|mjs|js|css|html|ps1)$/.test(name)) decoder.decode(fs.readFileSync(path.join(delivery,name)));
for(const at of [dir,...folders]) for(const quote of quotes) assert(fs.readFileSync(path.join(at,'README.md'),'utf8').includes(quote));
function manifest(at) {
  const names=entries(at).filter(name=>name!=='SHA256SUMS.txt');
  const text=names.map(name=>sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n').join('');
  fs.writeFileSync(path.join(at,'SHA256SUMS.txt'),text,'utf8');
  assert(!fs.readFileSync(path.join(at,'SHA256SUMS.txt')).includes(13));
  for(const name of names) assert(text.includes(sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n'));
  return names.length;
}
const manifestCounts=[dir,hold4,rerun,redo,delivery].map(manifest);
assert.equal(git('rev-parse','HEAD'),result.head);
assert.equal(git('rev-parse','HEAD^{tree}'),result.tree);
assert.equal(git('status','--porcelain=v1'),'');
console.log(JSON.stringify({status:'Pushed; handed back for Claude Tester',head:result.head,tree:result.tree,remoteHead:result.remoteHead,pushExit:0,branch:git('branch','--show-current'),clean:true,bundleComparison:'moved to Claude Tester by owner decision',priorEvidenceVerified:true,utf8Verified:true,lfManifestsVerified:true,manifestCounts},null,2));
