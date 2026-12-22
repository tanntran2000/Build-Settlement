'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path');
const W="C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b",file="packages/core/src/condition/__tests__/capture-generator-v18.test.ts";
const source=fs.readFileSync(path.join(W,file),'utf8'),eol=source.includes('\r\n')?'\r\n':'\n';
const normalized=source.replaceAll('\r\n','\n');
const edits=[[
"const sampleKeys =",
"// One git call for all source blobs: a call per blob is too slow on Windows.\nconst baseBlobs = () => git('ls-tree', '-r', BASE, '--', 'packages/core/src').split('\\n').filter(line => !line.includes('/__tests__/'))\n  .map(line => { const [meta, file] = line.split('\\t'); return { path: file, blob: meta.split(' ')[2] }; });\nconst sampleKeys ="
],[
"    const blobs = git('ls-tree', '-r', BASE, '--', 'packages/core/src').split('\\n').filter(line => !line.includes('/__tests__/'))\n      .map(line => { const [meta, file] = line.split('\\t'); return { path: file, blob: meta.split(' ')[2] }; });",
"    const blobs = baseBlobs();"
],[
"    for (const { path, blob } of proof.sourceBlobs) expect(git('rev-parse', BASE + ':' + path)).toBe(blob);",
"    expect(baseBlobs()).toStrictEqual(proof.sourceBlobs);"
]];
let next=normalized;for(const[from,to]of edits){if(next.split(from).length!==2)throw Error('Exact released context missing');next=next.replace(from,to);}
const expected=cp.execFileSync('git',['show','d1c0f32985ee9479160bf0c9e93f38b5372080ee:docs/codex-handoff/carry-over/p7desc-d1b-local/release-3/cloud-fix-3.patch'],{cwd:W,encoding:'utf8'});
const actual=cp.execFileSync('git',['apply','--numstat','-'],{cwd:W,input:expected,encoding:'utf8'});if(actual.trim()!=='5\t3\t'+file)throw Error('Unexpected released patch scope: '+actual);
fs.writeFileSync(path.join(W,file),next.replaceAll('\n',eol),'utf8');
const diff=cp.execFileSync('git',['diff','--',file],{cwd:W,encoding:'utf8'});
if(diff.replace(/^index .+$/m,'INDEX')!==expected.replace(/^index .+$/m,'INDEX'))throw Error('Working diff differs from released patch');
console.log('Applied exact Release 3 patch; preserved '+(eol==='\r\n'?'CRLF':'LF')+'; one file, +5/-3.');
