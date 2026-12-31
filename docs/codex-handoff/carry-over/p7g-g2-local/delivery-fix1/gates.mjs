import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const root=process.cwd(),drafts=dirname(fileURLToPath(import.meta.url)),npm=join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const git=args=>spawnSync('git',args,{cwd:root,encoding:'utf8',shell:false}).stdout.trim();
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
const rows=[['git',['diff','--check','origin/main...HEAD']],...['lint','typecheck','check:architecture','test:architecture','test','build'].map(k=>['npm',k==='test'?['test']:['run',k]])];
let log=`HEAD ${head}\nTREE ${tree}\nBASE e7391919c1433bbe0f2f6e55b4f3d56c31b1d022\n`,failed=false;
for(let i=0;i<rows.length;i++){
 if(git(['rev-parse','HEAD'])!==head||git(['status','--porcelain']))throw Error('The tested source changed');
 const [kind,args]=rows[i],when=new Date().toISOString();
 const r=spawnSync(kind==='git'?'git':process.execPath,kind==='git'?args:[npm,...args],{cwd:root,shell:false,encoding:'utf8',maxBuffer:64*1024*1024});
 const output=(r.stdout??'')+(r.stderr??'');
 log+=`\nGATE ${i+1}\nUTC ${when}\nCOMMAND ${kind} ${args.join(' ')}\n${output}\nEXIT ${r.status}\n`;
 writeFileSync(join(drafts,'runs','final-gates.txt'),log,'utf8');failed||=r.status!==0;
 console.log(`gate ${i+1} ${kind} ${args.join(' ')}: exit ${r.status}`);
}
const html=readFileSync(join(root,'packages/ui/dist/index.html'),'utf8');
const files=[...html.matchAll(/<(script|link)\b[^>]*>/g)].flatMap(([tag])=>{
 const url=/\s(?:src|href)="\/(assets\/[^\"]+\.(?:js|css))"/.exec(tag)?.[1];
 return url&&(tag.startsWith('<script')?/\stype="module"/.test(tag):/\srel="(?:modulepreload|stylesheet)"/.test(tag))?[url]:[];
});
const sizes=files.map(f=>[f,gzipSync(readFileSync(join(root,'packages/ui/dist',f))).length]);const total=sizes.reduce((n,r)=>n+r[1],0);
writeFileSync(join(drafts,'measurements','final-download.tsv'),`head\ttree\tfile\tgzipBytes\n${sizes.map(r=>[head,tree,...r].join('\t')).join('\n')}\nTOTAL\t${total}\n`);
console.log(`first download ${total} B; room to 250000: ${250000-total} B`);if(total>=250000)failed=true;
process.exitCode=failed?1:0;
