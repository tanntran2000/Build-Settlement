const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const base='1c407ef5fab1cb376277cdc62371ad4fa2e4dcab',rows=[];
for(const [revision,name,extra,camp]of [[base,'main','0','0'],[base,'base-bot','1','0'],['working','trial','1','0'],['working','camp','1','1']]){
  const r=spawnSync(process.execPath,[path.join(__dirname,'bundle-engine.cjs'),revision,name],{shell:false,encoding:'utf8',env:{...process.env,EXTRA:extra,CAMP:camp},maxBuffer:4*1024*1024});
  if(r.status!==0)throw Error(r.stderr||r.stdout);console.log(r.stdout.trim());rows.push([revision,name,extra,camp,r.status]);
}
fs.writeFileSync(path.join(__dirname,'engine-builds.tsv'),[['source','name','withBot','campFixtureSwitch','exit'],...rows].map(r=>r.join('\t')).join('\n')+'\n');
