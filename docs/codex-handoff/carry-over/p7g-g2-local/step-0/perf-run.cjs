const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),assert=require('node:assert/strict');
const e=require('./engines/camp.cjs'),s=require('./perf-fixture.cjs').full(e),save=e.serializeCharacterLifeSave(s);assert(save.success);const bytes=Buffer.byteLength(save.text);assert(bytes<=1048576);
fs.writeFileSync(path.join(__dirname,'measurements/perf-fixture.save.txt'),save.text,'utf8');
fs.writeFileSync(path.join(__dirname,'measurements/save-size.tsv'),`head\ttree\tnpcs\theld\tbytes\tlimit\n${e.__sourceHead}\t${e.__sourceTree}\t100\t4\t${bytes}\t1048576\n`);
if(process.argv[2]==='fixture'){console.log('fixture save bytes '+bytes);process.exit(0);}
const rows=['engine\trun\tsamples\tmedianMs\tp95Ms\tmaxMs\tmeanMs\thead\ttree'];let failed=false,log='';
for(let i=1;i<=10;i++)for(const mode of ['main','trial']){
 const when=new Date().toISOString(),r=spawnSync(process.execPath,[path.join(__dirname,'perf-child.cjs'),mode,String(i)],{shell:false,encoding:'utf8',maxBuffer:4*1024*1024});
 log+=`UTC ${when}\nCOMMAND node perf-child.cjs ${mode} ${i}\n${r.stdout??''}${r.stderr??''}\nEXIT ${r.status}\n`;fs.writeFileSync(path.join(__dirname,'runs/performance.txt'),log,'utf8');
 assert.equal(r.status,0,'timing child');const q=JSON.parse(r.stdout.trim());rows.push([q.mode,q.run,q.samples,q.median,q.p95,q.max,q.mean,q.head,q.tree].join('\t'));failed||=q.median>=50;
 fs.writeFileSync(path.join(__dirname,'measurements/performance.tsv'),rows.join('\n')+'\n');console.log(mode,i,q.median.toFixed(3),q.p95.toFixed(3));
}
process.exitCode=failed?1:0;
