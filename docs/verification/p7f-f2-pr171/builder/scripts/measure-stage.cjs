const fs = require('node:fs'), path = require('node:path'), {gzipSync}=require('node:zlib');
const {spawnSync}=require('node:child_process');
const stage=process.argv[2], base='c1b2e54464e4045b6ee85da7afe7b9322218353f';
const index=path.join(__dirname,`${stage}.index`),env={...process.env,GIT_INDEX_FILE:index};
function git(args){const r=spawnSync('git',args,{shell:false,env,encoding:'utf8'});if(r.status!==0)throw Error(`git ${args[0]} exit ${r.status}`);return r.stdout;}
git(['read-tree',base]);git(['add','--','packages','tests/e2e']);
const tree=git(['write-tree']).trim(), rows=git(['diff','--cached','--numstat',base]).trim().split('\n');
let product=0,tests=0;const changes=[];
for(const row of rows){const [a,d,file]=row.split('\t');if(!file||file.endsWith('.json'))continue;const lines=Number(a)+Number(d);if(!Number.isFinite(lines))continue;const test=file.includes('__tests__')||file.startsWith('tests/');if(test)tests+=lines;else product+=lines;changes.push(`${test?'test':'product'}\t${a}\t${d}\t${file}`);}
fs.renameSync(index,path.join(__dirname,'measured.index'));
const dist=process.env.DIST_DIR??'packages/ui/dist';
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const assets=[...html.matchAll(/<(script|link)\b[^>]*>/g)].flatMap(([tag,kind])=>{const url=/\s(?:src|href)="\/(assets\/[^\"]+\.(?:js|css))"/.exec(tag)?.[1];return url&&(kind==='script'?/\stype="module"/.test(tag):/\srel="(?:modulepreload|stylesheet)"/.test(tag))?[url]:[];});
let total=0;const sizes=assets.map(file=>{const n=gzipSync(fs.readFileSync(path.join(dist,file))).length;total+=n;return `${file}\t${n}`;});
const text=`Stage ${stage}\nBase ${base}\nTree ${tree}\nFirst download ${total} B gzip; delta from F1 ${total-237822} B\nChanged lines excluding JSON: product ${product}; tests ${tests}; total ${product+tests}\n${sizes.join('\n')}\n${changes.join('\n')}\nExit: 0\n`;
fs.writeFileSync(path.join(__dirname,`${stage}-size.txt`),text);console.log(text);
if(total>=250000||total-237822>2000)throw Error('First-download budget exceeded');
