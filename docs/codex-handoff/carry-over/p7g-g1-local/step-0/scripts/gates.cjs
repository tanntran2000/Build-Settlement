const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=process.cwd(),dir=path.join(__dirname,process.argv[2]??'final-gates');fs.mkdirSync(dir,{recursive:true});
const git=args=>{const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8'});if(r.status!==0)throw Error('git '+args.join(' '));return r.stdout.trim();};
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);assertClean();
function assertClean(){const r=spawnSync('git',['diff','--quiet','HEAD'],{cwd:root,shell:false});if(r.status!==0)throw Error('Source changed during final gates');}
const npm=path.join(path.dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const jobs=[['diff','git',['diff','--check','1c407ef5fab1cb376277cdc62371ad4fa2e4dcab...HEAD']],
  ['lint','npm',['run','lint']],['typecheck','npm',['run','typecheck']],['architecture','npm',['run','check:architecture']],['architecture-tests','npm',['run','test:architecture']],['unit','npm',['test','--','--maxWorkers=1']],['build','npm',['run','build']]];
const summary=[['gate','utc','head','tree','exit']];
for(const [name,kind,args]of jobs){const utc=new Date().toISOString();console.log('starting '+name+' '+utc);const r=spawnSync(kind==='git'?'git':process.execPath,kind==='git'?args:[npm,...args],{cwd:root,shell:false,encoding:'utf8',maxBuffer:64*1024*1024,env:{...process.env,NO_COLOR:'1'}});
  fs.writeFileSync(path.join(dir,name+'.txt'),`head: ${head}\ntree: ${tree}\nutc: ${utc}\ncommand: ${kind} ${args.join(' ')}\n${r.stdout??''}${r.stderr??''}\nexit: ${r.status}\n`);
  summary.push([name,utc,head,tree,r.status]);fs.writeFileSync(path.join(dir,'summary.tsv'),summary.map(r=>r.join('\t')).join('\n')+'\n');
  console.log(name+' exit '+r.status);if(r.status!==0){console.log((r.stdout+r.stderr).split('\n').slice(-25).map(l=>l.length>500?l.slice(0,200)+' [long line omitted]':l).join('\n'));process.exit(r.status??1);}assertClean();
}
console.log('all final gates passed '+head);
