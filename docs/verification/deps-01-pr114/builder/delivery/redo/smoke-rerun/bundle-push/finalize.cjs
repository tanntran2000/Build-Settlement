const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {dir,rerun,redo,delivery,head,tree,base,header,git,sha,confirm}=require('./run.cjs');
const ancestors=[delivery,redo,rerun];
function snapshotPath(at,name) {
  const absolute=path.resolve(at,name);
  for(const folder of ancestors) {
    if(absolute===path.join(folder,'README.md')) return path.join(folder,'README-HOLD-3.md');
    if(absolute===path.join(folder,'SHA256SUMS.txt')) return path.join(folder,'SHA256SUMS-HOLD-3.txt');
  }
  return absolute;
}
for(const at of ancestors) for(const line of fs.readFileSync(path.join(at,'SHA256SUMS-HOLD-3.txt'),'utf8').trim().split('\n')) {
  const split=line.indexOf('  ');
  assert.equal(sha(fs.readFileSync(snapshotPath(at,line.slice(split+2)))),line.slice(0,split),'HOLD-3 evidence changed: '+line.slice(split+2));
}
confirm();
const diagnosis=JSON.parse(fs.readFileSync(path.join(dir,'source-byte-diagnosis.json'),'utf8'));
const sleepBytes=fs.readFileSync(path.join(rerun,'claude-sleep-check.txt'));
assert(sleepBytes.equals(fs.readFileSync('C:/Users/Admin/.t3/local-drafts/deps-01/claude-sleep-check.txt')));
const quotes='Owner (Tân), verbatim: "Mở PR deps riêng".\n\nOwner (Tân), verbatim, HOLD 1 release: "Cho làm lại".\n\nOwner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".\n\nOwner (Tân), verbatim, HOLD 3 release: "Cho so bundle, push".';
const content=`# DEPS-01 bundle/push release — HOLD 4

${quotes}

Date: ${new Date().toISOString()}. Builder: Codex. Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Verified WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

${header()}
Branch: chore/deps-01-cross-spawn. Clean status confirmed before and after the attempt. No new commit, code, lockfile, test or repository configuration change. No gate or smoke rerun. No new worktree/clone.

## Sleep-event gap closed by supplied evidence

The orchestrator's read-only check was copied byte for byte into ../claude-sleep-check.txt, SHA-256 ${sha(sleepBytes)}. It records zero Kernel-Power / Power-Troubleshooter events in 2026-12-01T11:10Z–12:05Z, covering the full successful smoke window 11:16:22Z–11:59:27Z. It identifies the last sleep as 09:31:58Z in the HOLD-2 window. No Windows event re-query was performed in this release. The original failed HOLD-3 collector output is preserved as historical evidence; it is not relabeled.

## Actual baseline attempt and HOLD 4

| Operation | Actual result |
| --- | --- |
| Unchanged HEAD/tree and clean status | Confirmed |
| Preserve prior records | Current prior manifests verified before HOLD-3 snapshots; snapshots reverified before this update |
| Copy orchestrator sleep check | Byte-identical; no re-query |
| Build main ${base} baseline | Exit 1; baseline-build.txt contains full output, timestamps, HEAD/tree |
| Normalized JS / exact CSS comparison | Not executed after baseline failure |
| JS+CSS gzip comparison | Unavailable; no baseline bundle produced |
| Push | Not attempted |
| PR | Not opened |

The immutable-approved-base-source loader rejected packages/ui/src/HomeRobberyCard.svelte with "Base checkout source differs from current" after transforming 25 modules. The baseline did not complete. HOLD.txt preserves the stop and stack; baseline-build.txt preserves the complete build output. No loader repair or second build attempt followed.

Read-only byte diagnosis, recorded in source-byte-diagnosis.txt/json:

- Main raw Git blob: ${diagnosis.baseGitBlob.bytes} bytes; ${diagnosis.baseGitBlob.crBytes} CR bytes; ${diagnosis.baseGitBlob.lfBytes} LF bytes.
- Existing worktree file: ${diagnosis.currentWorktree.bytes} bytes; ${diagnosis.currentWorktree.crBytes} CR bytes; ${diagnosis.currentWorktree.lfBytes} LF bytes.
- Main through current Git checkout filters: ${diagnosis.baseThroughExistingCheckoutFilters.bytes} bytes; ${diagnosis.baseThroughExistingCheckoutFilters.crBytes} CR bytes; ${diagnosis.baseThroughExistingCheckoutFilters.lfBytes} LF bytes.
- Raw main blob equals existing file byte for byte: ${diagnosis.rawBaseEqualsCurrent}.
- All representations equal after CRLF → LF normalization: ${diagnosis.equalAfterCRLFNormalization}.
- Committed diff for this source file and working-tree status are empty.

The failure is in the measurement loader's assumption that its filtered bytes match every existing checkout file. It is not evidence of a source-code change. The binding no-further-attempt rule remains in effect: no retry, comparison or push occurred after failure. No bundle equality verdict or gzip delta is claimed.

## Retained successful validation

Prior exact-head redo gates 1–7 all exited 0. Unit result: 3618 tests in 169 files; architecture result: 154 tests; audit exit 0, found 0 vulnerabilities. The authorized smoke rerun passed 459 tests, 0 failed, 0 skipped, in 42.9 minutes, exit 0. Its owned keep-awake ran throughout and was released with exit 0. Those validations were not rerun for this release.

## Preservation and handoff

Original HOLD-1, HOLD-2 and HOLD-3 evidence remains unchanged, including the failed collector and sleep-interrupted smoke trace. READMEs/manifests immediately preceding this release are preserved as README-HOLD-3.md and SHA256SUMS-HOLD-3.txt at delivery/, redo/ and smoke-rerun/. Their recorded README/nested-manifest entries resolve to the corresponding HOLD-3 snapshots; all other recorded paths retain their original bytes.

The bad first commit remains local on hold/deps-01-829e7ef at 829e7efd2e4663736738d94d6421e3179e60b978. feat/mansion-furniture remains unchanged at 4f0c3935e365ab8d3f4ab607bb9719e170807fc7. The dependency branch remains local and unpushed. The assigned worktree is retained for owner review; storage reclaimed: 0 bytes.

All text is UTF-8. LF SHA256SUMS.txt covers every file in this folder except itself; parent manifests cover the preserved delivery recursively. No secret, token or credential is included. Local delivery is not G5 evidence; the orchestrator's independent test/review and docs-branch evidence steps remain outstanding.
`;
fs.writeFileSync(path.join(dir,'README.md'),content,'utf8');
for(const at of ancestors) {
  const relative=path.relative(at,path.join(dir,'README.md')).replaceAll('\\','/');
  const sleepRelative=path.relative(at,path.join(rerun,'claude-sleep-check.txt')).replaceAll('\\','/');
  fs.writeFileSync(path.join(at,'README.md'),`# DEPS-01 delivery — HOLD 4\n\n${quotes}\n\n${header()}\nLatest release result: [bundle/push HOLD-4 README](${relative}). The approved main baseline attempt exited 1 on a measurement-loader line-ending assertion. No retry, normalized comparison or push followed.\n\nThe sleep-event gap is closed by the orchestrator's supplied [read-only check](${sleepRelative}): zero power events in 11:10Z–12:05Z covering the successful smoke rerun. It was copied verbatim; no Windows event re-query was made.\n\nRetained validation at this exact head: gates 1–7 exit 0; unit 3618 passed across 169 files; architecture 154 passed; audit 0 vulnerabilities; full smoke rerun 459 passed in 42.9 minutes, exit 0. No validation was rerun here.\n\nPrior HOLD records and outputs are preserved. README-HOLD-3.md and SHA256SUMS-HOLD-3.txt retain the preceding index/manifest; earlier HOLD snapshots remain unchanged. Current manifests include the copied check and new failure evidence.\n\nWorking tree clean; no new commit, PR, worktree or clone. Dependency branch unpushed; storage reclaimed 0 bytes.\n`,'utf8');
}
function entries(at,prefix='') {return fs.readdirSync(at,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(item=>item.isDirectory()?entries(path.join(at,item.name),prefix+item.name+'/'):[prefix+item.name]);}
const decoder=new TextDecoder('utf-8',{fatal:true});
for(const name of entries(delivery)) if(/\.(txt|json|ndjson|md|cjs|mjs|js|css|html|ps1)$/.test(name)) decoder.decode(fs.readFileSync(path.join(delivery,name)));
for(const folder of [dir,...ancestors]) for(const quote of ['Mở PR deps riêng','Cho làm lại','Chạy lại smoke','Cho so bundle, push']) assert(fs.readFileSync(path.join(folder,'README.md'),'utf8').includes(quote));
function manifest(at) {
  const names=entries(at).filter(name=>name!=='SHA256SUMS.txt');
  const text=names.map(name=>sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n').join('');
  fs.writeFileSync(path.join(at,'SHA256SUMS.txt'),text,'utf8');
  assert(!fs.readFileSync(path.join(at,'SHA256SUMS.txt')).includes(13));
  for(const name of names) assert(text.includes(sha(fs.readFileSync(path.join(at,name)))+'  '+name+'\n'));
  return names.length;
}
const manifestCounts=[dir,rerun,redo,delivery].map(manifest);
confirm();
console.log(JSON.stringify({status:'HOLD 4',head,tree,baselineExit:1,bundleComparison:'not run',push:'not attempted',sleepCheckCopied:true,priorEvidenceVerified:true,utf8Verified:true,lfManifestsVerified:true,manifestCounts},null,2));
