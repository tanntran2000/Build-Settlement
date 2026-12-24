import {expect,it} from 'vitest';
import {readFileSync,writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {compile} from 'svelte/compiler';
import {transpileModule,ModuleKind,ScriptTarget} from 'typescript';
import type {Component} from 'svelte';
import * as core from '@haven/core';
import {deserializeCharacterLifeSave,serializeCharacterLifeSave} from '@haven/persistence';
import {command,populate,stock,succeeded,town} from '../../../simulation/src/__tests__/acquisition-fixture.js';
import * as itemsView from '../items-view.js';
import * as purseView from '../purse-view.js';
import * as milliFormat from '../milli-format.js';

// Compile the actual panel and ItemCard in memory; all imported game/view functions remain real.
const nativeRequire=createRequire(import.meta.url);
const render=nativeRequire('svelte/server').render as typeof import('svelte/server').render;
function component(name:string):Component<Record<string,unknown>> {
  const source=readFileSync(new URL('../'+name,import.meta.url),'utf8');
  const {js}=compile(source,{filename:name,generate:'server'});
  const compiled=transpileModule(js.code,{compilerOptions:{module:ModuleKind.CommonJS,target:ScriptTarget.ES2022}});
  const module={exports:{} as {default:Component<Record<string,unknown>>}};
  const dependencies:Record<string,unknown>={'@haven/core':core,'./items-view.js':itemsView,'./purse-view.js':purseView,'./milli-format.js':milliFormat};
  const require=(id:string):unknown=>id.endsWith('.svelte')?{default:component(id.slice(2))}:dependencies[id]??nativeRequire(id);
  new Function('require','module','exports',compiled.outputText)(require,module,module.exports);
  return module.exports.default;
}
const WorkshopPanel=component('WorkshopPanel.svelte');
function imported(unpaidWeeks:number,gold:number) {
  let s=town(42);populate(s,['estate-2']);Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});
  s=succeeded(s,'BUILD',{tileId:'spec-2',typeId:'smithy'}).next;
  s.player.purse.moneyMilli=100000;
  for(const input of core.RECIPES['refine-silver'].inputs)s.city.society!.items.materials[input.defId]=3*input.count;
  s=succeeded(s,'PLACE_CRAFT_ORDER',{tileId:'spec-2',recipeId:'refine-silver'}).next;
  expect(s.npcs[0].household.contract!.wageMilli).toBe(2000);
  s.npcs[0].household.contract!.unpaidWeeks=unpaidWeeks;stock(s).gold=gold;
  const encoded=serializeCharacterLifeSave(s);if(!encoded.success)throw Error(encoded.error.message);
  const decoded=deserializeCharacterLifeSave(encoded.text);if(!decoded.success)throw Error(decoded.error.message);
  return decoded.state;
}
const text=(html:string)=>html.replace(/<!--.*?-->/gs,'').replace(/<[^>]*>/g,'').trim();
it.each([
  {label:'control 1',unpaidWeeks:9007199254740990,gold:1999,unavailable:false},
  {label:'R3-1 row 2',unpaidWeeks:9007199254740991,gold:1999,unavailable:true},
  {label:'control 3',unpaidWeeks:9007199254740991,gold:2000,unavailable:false},
])('$label renders the actual WorkshopPanel after portable import',({label,unpaidWeeks,gold,unavailable})=>{
  const s=imported(unpaidWeeks,gold),before=JSON.stringify(s);
  const html=render(WorkshopPanel,{props:{session:s,state:s.city,npcs:s.npcs,tileId:'spec-2',purse:s.player.purse,locked:false,managementError:null,oncommand:()=>true}}).body;
  const model={
    capacity:text(html.match(/<p class="capacity[^\"]*">(.*?)<\/p>/s)![1]),
    reason:text(html.split('Forecast includes')[0].match(/<strong>(.*?)<\/strong>/s)?.[1]??''),
    buttons:[...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)].map(([,attrs,body])=>({label:text(body),disabled:/\bdisabled(?:\s|=|$)/.test(attrs)})),
    orders:[...html.matchAll(/<li\b[^>]*>\s*<strong\b[^>]*>(.*?)<\/strong>/gs)].map(([,name])=>text(name)),
  };
  if(process.env.R4_CONTROL_RECORD)writeFileSync(process.env.R4_CONTROL_RECORD+'/'+label.replaceAll(' ','-')+'.json',JSON.stringify(model,null,2)+'\n');
  if(unavailable){
    expect(model.capacity).toBe('Capacity unavailable this week. · 1 / 6 orders queued');
    expect(model.reason).toBe('');
    expect(command(s,'END_WEEK',{expectedWeek:s.city.world.week})).toStrictEqual({success:false,error:{code:'EXECUTION_ERROR',message:'The action failed validation; the original session was preserved.'}});
  }else { expect(model.capacity).toBe('0 of 0 this week · 1 / 6 orders queued'); expect(model.reason).toBe('Idle this week: no workers.'); }
  expect(model.orders).toStrictEqual(['Silver']);
  expect(model.buttons).toStrictEqual([{label:'Available recipes',disabled:false},{label:'Place Silver',disabled:false},{label:'Place Nipple Ring',disabled:false},{label:'Cancel order 1',disabled:false}]);
  expect(JSON.stringify(s)).toBe(before);
});
