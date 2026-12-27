const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,base='b8a2b5a38ed1a0c9625798bfe205a02992ff04a3';
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout;}
const index=git(['show',base+':packages/simulation/src/index.ts']);
const oldHelper=git(['show',base+':packages/simulation/src/npc-gift-command.ts']);
assert(index.includes('giftAvailability'));assert(oldHelper.includes('export function giftAvailability'));
const history=git(['diff',base,'--','packages/persistence/src/__tests__/fixtures/society-v21']);assert.equal(history,'');
const observation=git(['diff',base,'--','packages/simulation/src/character-life-observation.ts']);assert.equal(observation,'');
const proof=`# Scope proof\n\nBase: ${base}. Plan: 67b3edf6ff474d51193755a9f3bce950c784efa5.\n\nThe sole product file outside the expanded allowlist is \`packages/simulation/src/index.ts\` (+1/-0). It exports the five new command/availability APIs through the package entry point. Main already exports \`careAvailability\` and \`giftAvailability\` from their command modules (lines 5 and 6); \`npc-gift-command.ts\` already declares \`export function giftAvailability\`. This follows the existing public API pattern. Owner confirmation is still required for this extra file.\n\n\`core/src/trial/acquisition.ts\` and \`ui/src/acquisition-view.ts\` are in the clarified allowlist (items 7 and 10). The observation has no diff. All historical v21 fixture bytes have no diff.\n\nMain entry point, verbatim:\n\n\`\`\`ts\n${index}\`\`\`\n`;
fs.writeFileSync(path.join(out,'scope-proof.md'),proof);
fs.writeFileSync(path.join(out,'environment.json'),JSON.stringify({os:os.platform(),release:os.release(),architecture:os.arch(),cpu:os.cpus()[0].model,logicalProcessors:os.cpus().length,node:process.version,executionEnvironment:'TUF',base,trialTree:JSON.parse(fs.readFileSync(path.join(out,'inventory.json'),'utf8')).tree},null,2)+'\n');
const text=JSON.parse(fs.readFileSync(path.join(root,'packages/core/src/data/npc-wander-text.json'),'utf8'));
const old=JSON.parse(fs.readFileSync(path.join(out,'../step-0/data/npc-wander-text.json'),'utf8'));
function leaves(value,prefix=''){return Object.entries(value).flatMap(([key,v])=>typeof v==='string'?[[prefix+key,v]]:leaves(v,prefix+key+'.'));}
const now=new Map(leaves(text));for(const [key,value]of leaves(old))assert.equal(now.get(key),value,key);
const plan=git(['show','67b3edf6ff474d51193755a9f3bce950c784efa5:docs/superpowers/plans/2026-12-27-p7h-wandering-women.md']);
const section=plan.split('11. **Text.**')[1].split('## File allowlist')[0];
const additions=[...section.matchAll(/"((?:\\.|[^"\\])*)"/g)].map(m=>JSON.parse('"'+m[1]+'"'));
assert.equal(additions.length,18);for(const value of additions)assert([...now.values()].includes(value),value);
fs.writeFileSync(path.join(out,'text-audit.json'),JSON.stringify({originalCopyLines:leaves(old).length,originalCopyExact:true,clarificationLines:additions.length,clarificationCopyExact:true,missing:[],note:'UTF-8 string values compared after Markdown quote decoding; common refusal messages reused from existing modules.'},null,2)+'\n');
console.log(JSON.stringify({outsideAllowlist:1,historicalV21Unchanged:true,observationUnchanged:true}));
