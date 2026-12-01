// Evidence-only virtual proposal. Never writes source files or changes product rules.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const root='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const require=createRequire(root+'/package.json');
const {defineConfig}=await import(pathToFileURL(require.resolve('vitest/config')).href);
const proposals=JSON.parse(readFileSync(new URL('./R4.2-extra-byte-proposals.json',import.meta.url),'utf8'));
export default defineConfig({root,plugins:[{name:'r42-unapplied-fixture-proposal',enforce:'pre',transform(code,id){
  const proposal=proposals.find(p=>id.replaceAll('\\','/').endsWith('/'+p.path));
  if(!proposal)return;
  if(!code.includes(proposal.before))throw Error('Proposal source mismatch: '+id);
  return {code:code.replace(proposal.before,proposal.after),map:null};
}}],test:{include:['packages/**/*.test.ts'],exclude:['tests/e2e/**','node_modules/**','dist/**']}});
