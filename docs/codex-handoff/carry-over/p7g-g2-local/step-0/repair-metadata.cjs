const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const hash=text=>crypto.createHash('sha256').update(text).digest('hex'),out=['engine\tembeddedHead\tembeddedTree\tbodySha256\tbeforeSha256\tafterSha256\tmetadataOnly'];
let camp;
for(const name of ['main','trial','camp','main-trace','trial-trace']){
 const p=path.join(__dirname,'engines',name+'.cjs'),before=fs.readFileSync(p,'utf8'),mark=before.lastIndexOf('\nexports.__base=');assert(mark>0,'unrepaired engine '+name);
 const body=before.slice(0,mark),suffix=before.slice(mark),head=/exports\.__sourceHead="([a-f0-9]{40})"/.exec(suffix)[1],tree=/exports\.__sourceTree="([a-f0-9]{40})"/.exec(suffix)[1];
 const prior=require(p);assert.equal(prior.__sourceHead,undefined,'confirm original stale alias');
 const after=body+suffix.replaceAll('exports.__','module.exports.__');fs.writeFileSync(p,after,'utf8');delete require.cache[require.resolve(p)];const e=require(p);assert.equal(e.__sourceHead,head);assert.equal(e.__sourceTree,tree);assert.equal(after.slice(0,mark),body);
 out.push([name,head,tree,hash(body),hash(before),hash(after),true].join('\t'));if(name==='camp')camp={head,tree,bodyHash:hash(body),beforeHash:hash(before),afterHash:hash(after)};
 console.log(name,'metadata undefined ->',head,'game body unchanged',hash(body));
}
const archive=path.join(__dirname,'attempts/metadata-undefined');fs.mkdirSync(archive,{recursive:true});
for(const f of fs.readdirSync(path.join(__dirname,'measurements')).filter(f=>/^pace-.*-meta\.txt$/.test(f))){
 const p=path.join(__dirname,'measurements',f),before=fs.readFileSync(p,'utf8');if(!before.includes('HEAD undefined'))continue;
 fs.writeFileSync(path.join(archive,f),before,'utf8');
 fs.writeFileSync(p,before.replace('HEAD undefined','HEAD '+camp.head).replace('TREE undefined','TREE '+camp.tree)+`METADATA_POST_RUN_REPAIR stale exports alias; compile suffix already held this SHA; game body unchanged\nBODY_SHA256 ${camp.bodyHash}\nORIGINAL_ENGINE_SHA256 ${camp.beforeHash}\nREPAIRED_ENGINE_SHA256 ${camp.afterHash}\n`,'utf8');
}
fs.writeFileSync(path.join(__dirname,'measurements/engine-metadata-repair.tsv'),out.join('\n')+'\n','utf8');
