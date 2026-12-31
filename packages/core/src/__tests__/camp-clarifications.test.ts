import {expect,it} from 'vitest';
import * as core from '../index.js';

it.each([
  ['never held',null,8,false],
  ['no recovery deadline',core.emptyRaiders(),8,false],
  ['two weeks before',{...core.emptyRaiders(),wornOutUntil:10},8,true],
  ['one week before',{...core.emptyRaiders(),wornOutUntil:10},9,true],
  ['at the deadline',{...core.emptyRaiders(),wornOutUntil:10},10,false],
  ['after the deadline',{...core.emptyRaiders(),wornOutUntil:10},11,false],
] as const)('isWornOut: %s',(_label,raiders,week,expected)=>{
  const fn=Reflect.get(core,'isWornOut') as ((npc:Pick<core.WorldNpc,'raiders'>,week:number)=>boolean)|undefined;
  expect(fn).toBeTypeOf('function');expect(fn!({raiders},week)).toBe(expected);
});
it.each([
  ['sold','{name} was sold at half her value.'],
  ['nextMen','His men plan a day of hard labour for {name} next week.'],
  ['guardedMissing','She had already left. Nobody was taken.'],
] as const)('uses the approved %s text exactly',(key,text)=>expect(core.NPC_CAMP_TEXT[key]).toBe(text));
