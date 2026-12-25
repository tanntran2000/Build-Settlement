import { copyFileSync, existsSync } from 'node:fs';
import { edit, git, note, out } from './common.mjs';
for(const name of ['gates-results.json',...Array.from({length:3},(_,i)=>['gate-'+(i+1)+'.txt','gate-'+(i+1)+'-result.json']).flat()])if(existsSync(out+name))copyFileSync(out+name,out+'attempt-1-'+name);
edit('packages/core/src/lipstick/__tests__/invariants.test.ts',text=>text.replace('const prints = [{ ...print(), colour, untilWeek }];', "const prints: core.LipPrint<'hand'>[] = [{ ...print(), colour, region: 'hand', untilWeek }];"));
git(['add','--','packages/core/src/lipstick/__tests__/invariants.test.ts']);
console.log(git(['commit','-m','test: preserve the print region literal type']));
note('One permitted typing correction: exact-head gate 3 found the new core boundary test inferred region as string from the old print helper. Explicitly typed the new array as LipPrint<hand> with the same hand value; no cast, value or assertion changed. Saved attempt-1 gate logs before rerunning all gates at the new commit. No product fix failed.');
