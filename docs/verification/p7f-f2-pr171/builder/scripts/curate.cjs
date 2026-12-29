const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const out=path.dirname(__dirname),archive=path.resolve(out,'../execution-archive-90eeca49');
assert.equal(path.dirname(archive),path.dirname(out));assert.equal(path.basename(out),'fix-2');
assert(!fs.existsSync(path.join(out,'STOP.txt')),'A failed worker requires HOLD');
for(const file of ['final-gate-1.txt','final-gate-2.txt','final-gate-3.txt','final-gate-4.txt','final-gate-5.txt','final-gate-6.txt','final-gate-7.txt','final-browser.txt','final-sameness.txt','final-timing.txt','final-ordinary-commands.txt','guard-aggregate.txt','push-remote.txt','compare-bots.txt']){
 const text=fs.readFileSync(path.join(out,file),'utf8');assert(/Exit: 0\n/.test(text),file+' did not pass');assert(text.includes('90eeca4987533ac10a1927a2631072fd5c8755bf'),file+' wrong head');
}
for(const mode of ['ordinary','posts'])for(let shard=0;shard<4;shard++)assert(/Exit: 0\n/.test(fs.readFileSync(path.join(out,`guard-${mode}-${shard}-status.txt`),'utf8')));
assert(fs.existsSync(path.join(out,'packet.md')),'Write the reviewed packet first');
const pictures=fs.readdirSync(path.join(out,'pictures'));assert.equal(pictures.filter(n=>n.endsWith('.png')).length,6);
const hash=b=>createHash('sha256').update(b).digest('hex');
function scrub(text){return text.replace(/\r\n/g,'\n').replace(/\x1b\[[0-9;]*m/g,'').replace(/\b[A-Z]:[\\/][^\r\n]*?(?=\s|$)/gi,'<local-path>').replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'<redacted-email>').replaceAll(process.env.USERNAME||'<no-user>','<local-user>');}
fs.mkdirSync(archive,{recursive:true});fs.mkdirSync(path.join(out,'logs'),{recursive:true});fs.mkdirSync(path.join(out,'tables'),{recursive:true});
const raw=fs.readdirSync(out,{withFileTypes:true}).filter(e=>e.isFile()).map(e=>e.name),inventory=['file,bytes,sha256'];
const scripts=['run.cjs','bundle.cjs','towns.cjs','trials.cjs','ordinary-commands.cjs','guard-worker.cjs','aggregate-guards.cjs','measure-stage.cjs','gates.cjs','scope.cjs','compare-bots.cjs','old-product.config.mjs'];
for(const file of scripts)fs.writeFileSync(path.join(out,'scripts',file),scrub(fs.readFileSync(path.join(out,file),'utf8')));
const retain=new Set(['packet.md','ledger.md','native-review.md','fix.patch','scope.txt','final-size.txt']);
for(const file of raw){
 const source=path.join(out,file),bytes=fs.readFileSync(source);inventory.push([file,bytes.length,hash(bytes)].join(','));
 if(file==='timing.txt')fs.writeFileSync(path.join(out,'tables/timing.csv'),bytes.toString('utf8').split('\n').filter(line=>/^(sample,|\d+,)/.test(line)).join('\n')+'\n');
 if(file.endsWith('.csv'))fs.writeFileSync(path.join(out,'tables',file),scrub(bytes.toString('utf8')));
 else if(file.endsWith('.txt')&&!retain.has(file)){
  const text=scrub(bytes.toString('utf8')),lines=text.split('\n'),selected=new Set();
  for(let i=0;i<Math.min(5,lines.length);i++)selected.add(i);
  for(let i=0;i<lines.length;i++)if(/OLD_PRODUCT |FAIL |Tests\s|Test Files|\bfailed\b|\bpassed\b|\bviolations\b|\bcycles\b|\berrors\b|First download|Changed lines|Total:|Exit:|End UTC|F1 \{|F2 \{|100 posted|sameness total|games complete|exact ordinary command equality|\bP7F_LAYOUT\b|tests 154|pass 154|fail 0/.test(lines[i]))selected.add(i);
  for(let i=Math.max(0,lines.length-9);i<lines.length;i++)selected.add(i);
  let excerpt=[...selected].sort((a,b)=>a-b).map(i=>lines[i]);if(excerpt.length>100)excerpt=[...excerpt.slice(0,80),'[middle excerpt omitted]',...excerpt.slice(-20)];
  fs.writeFileSync(path.join(out,'logs',file),`Short excerpt; raw SHA256 ${hash(bytes)}.\n`+excerpt.join('\n')+'\n');
 }
 if(retain.has(file)){if(!file.endsWith('.patch'))fs.writeFileSync(source,scrub(bytes.toString('utf8')));continue;}
 const target=path.resolve(archive,file);assert.equal(path.dirname(target),archive);assert(!fs.existsSync(target),'Archive collision '+file);fs.renameSync(source,target);
}
fs.writeFileSync(path.join(out,'execution-inventory.csv'),inventory.join('\n')+'\n');
fs.writeFileSync(path.join(out,'integrity.txt'),'Original raw output and generated engine bundles are retained privately. Shared logs are short excerpts; execution-inventory.csv records original SHA256 values. Machine paths, local user names and email addresses are redacted. No product, expected-value, dependency, fixture-file, golden-file or ruleset change. The approved Market test setup now forces unpaid upkeep. No trace archive or full JSON test report. Six new panel captures. Storage reclaimed: 0 B.\n');
console.log('Curated packet; originals retained privately; exit=0');
