'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),{gzipSync}=require('node:zlib');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix1',t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8')),browser=JSON.parse(fs.readFileSync(root+'/BROWSER-SUMMARY.json','utf8'));
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();assert.equal(git('rev-parse','HEAD'),t.head);assert.equal(git('rev-parse','HEAD^{tree}'),t.tree);assert.equal(git('status','--porcelain=v1'),'');assert.equal(browser.passed,19);assert.equal(browser.head,t.head);
const dist='packages/ui/dist',html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const files=(html.match(/<(script|link)\b[^>]*>/g)||[]).flatMap(tag=>{const file=/\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];if(!file)return [];return tag.startsWith('<script')?/\stype="module"/.test(tag)?[file]:[]:/\srel="(?:modulepreload|stylesheet)"/.test(tag)?[file]:[];}).sort();assert(files.length>0);
const rows=files.map(file=>{const bytes=fs.readFileSync(path.join(dist,file));return {file,bytes:bytes.length,gzipBytes:gzipSync(bytes).length};}),gzipBytes=rows.reduce((sum,row)=>sum+row.gzipBytes,0);
const result={head:t.head,tree:t.tree,utc:new Date().toISOString(),method:'Same eager modules, modulepreload and stylesheet inclusion and gzipSync defaults as tests/e2e/first-download.spec.ts',capBytes:250000,gzipBytes,baselineD5Bytes:220476,deltaBytes:gzipBytes-220476,met:gzipBytes<250000,files:rows};
fs.writeFileSync(root+'/first-download.json',JSON.stringify(result,null,2));fs.writeFileSync(root+'/production-index.html',html);assert(result.met);console.log(JSON.stringify(result,null,2));
