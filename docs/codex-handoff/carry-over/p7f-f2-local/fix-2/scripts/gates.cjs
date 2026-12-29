const path=require('node:path'),{spawnSync}=require('node:child_process');
const jobs=[['git','diff','--check','origin/main...HEAD'],['npm','run','lint'],['npm','run','typecheck'],['npm','run','check:architecture'],['npm','run','test:architecture'],['npm','test'],['npm','run','build']];
for(const [index,job] of jobs.entries()){
 const r=spawnSync(process.execPath,[path.join(__dirname,'run.cjs'),`final-gate-${index+1}.txt`,...job],{shell:false,stdio:'inherit'});
 if(r.status!==0)process.exit(r.status??1);
}
const r=spawnSync(process.execPath,[path.join(__dirname,'run.cjs'),'final-head-size.txt','node',path.join(__dirname,'measure-stage.cjs'),'final'],{shell:false,stdio:'inherit'});process.exitCode=r.status??1;
