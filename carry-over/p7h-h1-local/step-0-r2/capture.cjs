const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{createHash}=require('node:crypto');
const root=process.argv[2],out=__dirname,base='b8a2b5a38ed1a0c9625798bfe205a02992ff04a3',index=path.join(out,'.capture-index');
function git(args,temp=false){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024,env:{...process.env,...(temp?{GIT_INDEX_FILE:index}:{})}});if(r.status)throw Error(r.stderr);return r.stdout;}
if(git(['rev-parse','HEAD']).trim()!==base)throw Error('Wrong base');
const tracked=git(['diff','--name-only',base]).trim().split('\n').filter(Boolean),added=git(['ls-files','--others','--exclude-standard']).trim().split('\n').filter(Boolean);
git(['read-tree',base],true);git(['add','--',...tracked,...added],true);
const tree=git(['write-tree'],true).trim(),patch=git(['diff','--cached','--binary','--full-index',base],true);fs.writeFileSync(path.join(out,'trial.patch'),patch,'utf8');
const rows=git(['diff','--cached','--numstat',base],true).trim().split('\n').map(line=>{const[a,d,file]=line.split('\t');return{file,added:+a,removed:+d,lines:+a + +d,new:added.includes(file)};});
const testRows=rows.filter(r=>!r.new&&r.file.includes('/__tests__/')).map(row=>{
 const old=git(['show',base+':'+row.file]),now=fs.readFileSync(path.join(root,row.file),'utf8');const kinds=[];
 if(/tile-society-|society-v2[12]/.test(old)||/\b(?:encode|envelope|text)\([^\n]*,\s*22\)/.test(now))kinds.push('ruleset');
 if(row.file.includes('npc-generator.test')||row.file.includes('catalog-data.test'))kinds.push('hash');
 if(/wander/.test(now)&&!row.file.includes('guard-bot'))kinds.push('synthetic player');
 if(row.file.includes('guard-bot/'))kinds.push('other: bot commands/properties required by H1.5');
 return{...row,kind:kinds.join(', ')||'other'};
});
const escape=s=>s.replaceAll('|','\\|');
let table='| Existing test/support/fixture file | Added | Removed | Changed lines | Kind |\n|---|---:|---:|---:|---|\n';
for(const row of testRows)table+=`| ${row.file} | ${row.added} | ${row.removed} | ${row.lines} | ${escape(row.kind)} |\n`;
fs.writeFileSync(path.join(out,'existing-changes.md'),table);
const newFixtures=added.filter(file=>file.includes('/fixtures/society-v22/'));
fs.writeFileSync(path.join(out,'new-fixtures.json'),JSON.stringify(newFixtures.map(file=>({file,lines:fs.readFileSync(path.join(root,file),'utf8').split('\n').length,kind:'ruleset + synthetic player',
 sha256:createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex')})),null,2)+'\n');
fs.writeFileSync(path.join(out,'inventory.json'),JSON.stringify({base,tree,tracked,added,rows,testRows,newFixtures,productOutsideAllowlist:[{file:'packages/simulation/src/index.ts',reason:'Exports the five commands and availability functions through the established package entry point; no observation change.'}]},null,2)+'\n');
fs.writeFileSync(path.join(out,'tree.txt'),`Base: ${base}\nBase tree: 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9\nTrial tree: ${tree}\nPatch SHA256: ${createHash('sha256').update(patch).digest('hex')}\nNo commit, branch, push or PR.\n`);
fs.unlinkSync(index);console.log(JSON.stringify({tree,tracked:tracked.length,added:added.length,existingTestFiles:testRows.length,newFixtures:newFixtures.length}));
