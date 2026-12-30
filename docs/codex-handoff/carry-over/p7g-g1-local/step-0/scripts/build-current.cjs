const path=require('node:path'),fs=require('node:fs'),{spawnSync}=require('node:child_process');
const rows=[['bundle','head','tree','campFixtureSwitch','exit']];
for(const name of ['trial','camp']){const r=spawnSync(process.execPath,[path.join(__dirname,'bundle-engine.cjs'),'working',name],{shell:false,encoding:'utf8',env:{...process.env,EXTRA:'1',CAMP:name==='camp'?'1':'0',CAMP_DEBUG:'0'}});process.stdout.write(r.stdout??'');if(r.status!==0)throw Error(r.stderr);const x=require('./'+name+'-engine.cjs');rows.push([name,x.__sourceHead,x.__sourceTree,x.__campFixtureSwitch,r.status]);}
fs.writeFileSync(path.join(__dirname,'current-engine-builds.tsv'),rows.map(r=>r.join('\t')).join('\n')+'\n');
