const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const head='206a61d1d2a629bf2b2d40ef36a1af7093787264',tree='e1d58980af0192a549f66c28a359b6a7f415fbbb',base='1c407ef5fab1cb376277cdc62371ad4fa2e4dcab';
const git=args=>{const r=spawnSync('git',args,{shell:false,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
function verify(){assert.equal(git(['rev-parse','HEAD','HEAD^{tree}']),head+'\n'+tree);assert.equal(git(['status','--porcelain']),'');return{head,tree};}
const footer=exit=>`\nhead: ${head}\ntree: ${tree}\nexit: ${exit}\n`;
module.exports={head,tree,base,git,verify,footer};
