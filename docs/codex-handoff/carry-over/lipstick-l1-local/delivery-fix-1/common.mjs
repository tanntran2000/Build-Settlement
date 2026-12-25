import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
export const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
export const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery-fix-1/';
export const base = '66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7';
export const allowed = ['packages/core/src/lipstick/invariants.ts','packages/core/src/condition/invariants.ts','packages/persistence/src/session-records.ts','packages/persistence/src/upgrade-v20.ts','packages/core/src/lipstick/__tests__/invariants.test.ts','packages/persistence/src/__tests__/upgrade-v20.test.ts','packages/simulation/src/__tests__/guard-bot/properties.ts','packages/simulation/src/__tests__/catalog-golden.test.ts'];
export function git(args, options = {}) {
 const result = spawnSync('git', args, { cwd, shell:false, encoding:'utf8', maxBuffer:32*1024*1024, ...options });
 if(result.status!==0)throw Error(result.stderr); return result.stdout;
}
export const read = file=>readFileSync(cwd+'/'+file,'utf8').replaceAll('\r\n','\n');
export function write(file,text) {
 if(!allowed.includes(file))throw Error('Outside fix-1 allowlist: '+file);
 const old=git(['show',base+':'+file]);
 text=text.replace(/^\uFEFF/,''); if(old.charCodeAt(0)===0xfeff)text='\uFEFF'+text;
 text=old.endsWith('\n')?text.replace(/\n*$/,'\n'):text.replace(/\n+$/,'');
 writeFileSync(cwd+'/'+file,text);
}
export function edit(file,change) {const old=read(file),next=change(old);if(old===next)throw Error('No change: '+file);write(file,next);}
export function note(text) {let old='';try{old=readFileSync(out+'progress.md','utf8');}catch{}writeFileSync(out+'progress.md',old+text+'\n');}
