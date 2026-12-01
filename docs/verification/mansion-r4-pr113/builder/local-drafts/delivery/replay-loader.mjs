// Evidence-only TS loader: source from current working tree, or immutable Git base.
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const root='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/';
const rootUrl=pathToFileURL(root).href;
const ts=createRequire(pathToFileURL(root+'package.json'))('typescript');
export async function resolve(specifier, context, next) {
  const entries={'@haven/core':'packages/core/src/index.ts','@haven/persistence':'packages/persistence/src/index.ts',
    '@haven/core/testing/npcs':'packages/core/src/__tests__/helpers/npcs.ts'};
  if(entries[specifier])return {url:rootUrl+entries[specifier],shortCircuit:true};
  if(specifier.startsWith('.') && context.parentURL?.startsWith(rootUrl)){
    const url=new URL(specifier,context.parentURL);
    if(url.pathname.endsWith('.js')&&!existsSync(fileURLToPath(url))){url.pathname=url.pathname.slice(0,-3)+'.ts';return {url:url.href,shortCircuit:true};}
  }
  return next(specifier,context);
}
export async function load(url, context, next) {
  if(url.startsWith(rootUrl)&&(/\.ts$/.test(url)||/\.json$/.test(url))){
    const path=fileURLToPath(url),relative=decodeURIComponent(url.slice(rootUrl.length));
    let source=process.env.R4_REPLAY_BASE
      ? execFileSync('git',['show',process.env.R4_REPLAY_BASE+':'+relative],{cwd:root,encoding:'utf8',maxBuffer:16000000})
      : readFileSync(path,'utf8');
    if(url.endsWith('/data/mansion.json')&&process.env.R4_REPLAY_OLD_UPKEEP){
      const catalog=JSON.parse(source);for(const room of Object.values(catalog.roomTypes))room.upkeepMilli=[0,100,200];source=JSON.stringify(catalog);
    }
    if(url.endsWith('.json'))return {format:'json',source,shortCircuit:true};
    return {format:'module',source:ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText,shortCircuit:true};
  }
  return next(url,context);
}
