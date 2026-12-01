const {dir,redo,cwd,git,header,sha,head,tree,base}=require('./run.cjs');
const fs=require('node:fs');
const path=require('node:path');
const zlib=require('node:zlib');
const assert=require('node:assert/strict');
assert.equal(git('rev-parse','HEAD'),head);
assert.equal(git('rev-parse','HEAD^{tree}'),tree);
const baseline=JSON.parse(fs.readFileSync(path.join(dir,'baseline-provenance.json'),'utf8'));
assert.equal(baseline.base,base);
assert.equal(baseline.tree,'2809ad0ecab5d01de194ce1ee618cc97c5558f07');
const assets=path.join(dir,'bundle-base/assets');
const oldManifest=fs.readFileSync(path.join(redo,'SHA256SUMS-HOLD-2.txt'),'utf8');
function retained(name) {
  const bytes=fs.readFileSync(path.join(redo,name));
  assert(oldManifest.split('\n').includes(sha(bytes)+'  '+name),'Retained gate-7 artifact hash mismatch: '+name);
  return bytes;
}
const currentShort=git('rev-parse','--short','HEAD');
const rows=[];
for(const [extension,record] of [['.js','gate-7-index-DXSRPr6x.js'],['.css','gate-7-index-CrvT1An_.css']]) {
  const candidates=fs.readdirSync(assets).filter(name=>name.endsWith(extension));
  assert.equal(candidates.length,1);
  const name=candidates[0];
  const before=fs.readFileSync(path.join(assets,name));
  const after=retained(record);
  let same;
  let occurrences=0;
  if(extension==='.js') {
    const a=before.toString('utf8'), b=after.toString('utf8');
    assert.equal(a.split(baseline.baseBuildSHA).length-1,1);
    occurrences=b.split(currentShort).length-1;
    assert.equal(occurrences,1);
    same=a.replaceAll(baseline.baseBuildSHA,'<BUILD_SHA>')===b.replaceAll(currentShort,'<BUILD_SHA>');
  } else same=before.equals(after);
  assert(same,'Bundle differs beyond build SHA literal: '+extension);
  rows.push({type:extension,baseFile:name,headRetainedArtifact:record,baseBytes:before.length,headBytes:after.length,baseGzipBytes:zlib.gzipSync(before).length,headGzipBytes:zlib.gzipSync(after).length,baseSHA256:sha(before),headSHA256:sha(after),equalApartFromBuildSHA:same,headSHALiteralOccurrences:occurrences});
  fs.writeFileSync(path.join(dir,path.basename(record)),after);
}
const baseFont=fs.readFileSync(path.join(assets,'PixelifySans-Variable-lrcDQVzA.ttf'));
const headFont=fs.readFileSync(path.join(cwd,'packages/ui/dist/assets/PixelifySans-Variable-lrcDQVzA.ttf'));
assert(baseFont.equals(headFont),'Font asset differs');
const result={utc:new Date().toISOString(),head,tree,base,baseTree:baseline.tree,baseBuildSHA:baseline.baseBuildSHA,headBuildSHA:currentShort,method:'Fresh exact-main Git-object build with the unchanged installed toolchain and existing checkout filters, compared to immutable gate-7 JS/CSS artifacts verified against their HOLD-2 manifest. Exactly one JS build SHA literal is normalized; CSS and font are byte-identical.',measurements:rows,fontSHA256:sha(baseFont),fontByteIdentical:true,verdict:'PASS: gate-7 bundle equals main apart from the build SHA literal (and the resulting JS asset filename hash).'};
fs.writeFileSync(path.join(dir,'bundle-comparison.json'),JSON.stringify(result,null,2)+'\n');
fs.writeFileSync(path.join(dir,'bundle-result.txt'),header()+'COMMAND: node compare-bundle.cjs\n'+JSON.stringify(result,null,2)+'\nEXIT CODE: 0\n');
console.log(JSON.stringify(result,null,2));
