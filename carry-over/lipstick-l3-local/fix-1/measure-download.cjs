const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto'),cp=require('node:child_process');
const label=process.argv[2];if(!/^[a-z0-9-]+$/.test(label))throw Error('Bad label');
const root=process.cwd(),dist=path.join(root,'packages/ui/dist'),out=__dirname;
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const files=['index.html',...new Set([...html.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css))["']/g)].map(m=>m[1].replace(/^\//,'')))];
const rows=files.map(file=>{const data=fs.readFileSync(path.join(dist,file)),gz=zlib.gzipSync(data);if(file==='index.html')fs.writeFileSync(path.join(out,label+'-index.html.gz'),gz);return {file,bytes:data.length,gzip:gz.length,sha256:crypto.createHash('sha256').update(data).digest('hex'),gzipSha256:crypto.createHash('sha256').update(gz).digest('hex')};});
const rev=arg=>cp.spawnSync('git',['rev-parse',arg],{cwd:root,shell:false,encoding:'utf8'}).stdout.trim();
const result={label,utc:new Date().toISOString(),head:rev('HEAD'),tree:rev('HEAD^{tree}'),method:'gzipSync default, index.html plus JS/CSS linked by HTML',files:rows,total:rows.reduce((n,f)=>n+f.gzip,0),limit:250000};fs.writeFileSync(path.join(out,label+'-download.json'),JSON.stringify(result,null,2)+'\n');console.log(result);
