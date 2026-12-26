const cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const files=JSON.parse(fs.readFileSync(path.join(__dirname,'browser-files.json'),'utf8'));
const r=cp.spawnSync(process.execPath,[path.join(__dirname,'run.cjs'),'final-browser','npm','exec','--','playwright','test',...files,'--trace','off','--reporter=list,json','--output=@OUT@/final-browser-artifacts'],{cwd:process.cwd(),shell:false,encoding:'utf8',maxBuffer:16*1024*1024});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status===null?1:r.status;
