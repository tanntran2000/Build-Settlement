const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname;
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);assert.equal(git(['status','--porcelain']),'');
const approved=JSON.parse(fs.readFileSync(path.join(out,'approved-files.json'),'utf8'));
const rows=git(['diff','--numstat','b8a2b5a3...HEAD']).split('\n').map(line=>{const[a,d,file]=line.split('\t');return{file,added:+a,removed:+d};});
for(const row of rows)assert(approved.files.includes(row.file),'Outside file list: '+row.file);
const changedLines=rows.filter(r=>!r.file.endsWith('.json')&&!r.file.includes('/fixtures/')).reduce((sum,r)=>sum+r.added+r.removed,0);
assert(changedLines<=2400,'Plan size stop: '+changedLines);
const commits=git(['log','--reverse','--format=%H %s','b8a2b5a3..HEAD']).split('\n');
fs.writeFileSync(path.join(out,'head.json'),JSON.stringify({base:'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3',head,tree,changedLines,rows,commits,plan:'f709b5a783518deceef2708db1cab1b76ba18523'},null,2)+'\n');
const steps=[['git','diff','--check','origin/main...HEAD'],['npm','run','lint'],['npm','run','typecheck'],['npm','run','check:architecture'],['npm','run','test:architecture'],
 ['npm','test','--','--reporter=default','--reporter=json','--outputFile='+path.join(out,'unit.raw.json')],['npm','run','build']];
const results=[];
for(const [index,args]of steps.entries()){
 assert.equal(git(['rev-parse','HEAD']),head);const start=new Date().toISOString();
 const r=spawnSync(process.execPath,[path.join(out,'run.cjs'),root,'gate-'+(index+1),...args],{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});
 process.stdout.write(r.stdout);process.stderr.write(r.stderr);
 results.push({gate:index+1,command:args[0]+' '+args.slice(1).map(v=>v.startsWith('--outputFile=')?'--outputFile=<packet>/unit.raw.json':v).join(' '),utc:start,exit:r.status});
 fs.writeFileSync(path.join(out,'gates.json'),JSON.stringify({head,tree,results,complete:results.length===7&&results.every(row=>row.exit===0),localSmoke:'Not run by the explicit brief; Orchestrator/Tester runs smoke later'},null,2)+'\n');
 if(r.status!==0)process.exit(r.status??1);
}
assert.equal(git(['status','--porcelain']),'');console.log('All seven gates passed at '+head);
