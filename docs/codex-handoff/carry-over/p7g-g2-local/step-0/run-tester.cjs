const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process');
const dir=path.join(__dirname,'tester','g2'),engine=pathToFileURL(path.join(dir,'engine.mjs')).href,out=path.join(__dirname,'runs','tester');fs.mkdirSync(out,{recursive:true});
const jobs=[['matrix','matrix12.mjs',[engine,'0','3','2']],...['ransom','attack','both'].map(mode=>['whole-'+mode,'whole12.mjs',[engine,'42',mode,'0','1']]),
 ['graft-single','graft.mjs',[engine,'42','0','60']],['graft-pairs','graft.mjs',[engine,'42','1','60']],['away','away10.mjs',[engine,'0','10']],['starve','g1-starve19.mjs',['0','20']]];
let failures=0;const rows=['job\texit\tknownWrongRested\tfaultLines'];
for(const [name,file,args] of jobs){const utc=new Date().toISOString(),r=spawnSync(process.execPath,[path.join(dir,file),...args],{cwd:process.cwd(),shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 const output=(r.stdout??'')+(r.stderr??'');const known=output.split(/\r?\n/).filter(l=>l.startsWith('LEADER RESTED')).length;
 const faults=output.split(/\r?\n/).filter(l=>/^(EXEC\b|BAD\b|FAIL\b|INVALID\b|MUTATED\b|THROW\b|SAVE\b|STORE\b|GEAR LOST\b|LEADER GONE\b|ODDS\b|POP\b|LOST\b|CONTROL\b|setup\b|bad bonds\b|bad take\b)/.test(l));
 fs.writeFileSync(path.join(out,name+'.txt'),`UTC ${utc}\nCOMMAND node tester/g2/${file} ${args.map(a=>a===engine?'engine.mjs':a).join(' ')}\n${output}\nEXIT ${r.status}\nKNOWN_WRONG_LEADER_RESTED ${known}\nFAULT_LINES ${faults.length}\n`,'utf8');
 rows.push([name,r.status,known,faults.length].join('\t'));fs.writeFileSync(path.join(__dirname,'measurements','tester-summary.tsv'),rows.join('\n')+'\n');
 console.log(name,'exit',r.status,'known rested',known,'faults',faults.length);if(r.status!==0||faults.length)failures++;
}
process.exitCode=failures?1:0;
