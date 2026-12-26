import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs';
const [W,S,out]=process.argv.slice(2),e=createRequire(W+'/package.json')('esbuild');
await e.build({stdin:{contents:readFileSync(S+'/play.ts','utf8')+"\nexport { sessionToRecords, recordsToSession, serializeCharacterLifeSave as ser, deserializeCharacterLifeSave as des } from '@haven/persistence';\nexport { isCharacterLifeSessionState as ok } from '@haven/core';",loader:'ts',resolveDir:W+'/packages/simulation/src/__tests__'},bundle:true,platform:'node',format:'esm',outfile:out,logLevel:'error',
 alias:Object.fromEntries(['core','content','persistence','simulation'].map(p=>['@haven/'+p,`${W}/packages/${p}/src/index.ts`]))});
