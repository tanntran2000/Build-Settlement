import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../index.js';
import * as validation from '../data/validate.js';

// Catches missing ladders, changed historical definitions and invalid recipe economics.
const slots = ['weapon','earrings','necklace','ring','hand','top','bottom','shoes','set'] as const;
const tiers = ['common','rare','epic'] as const;
const families = {metal:['iron','silver','gold','ruby'],mineral:['glass','nitrate','amethyst'],cloth:['linen','wool','silk'],herb:['green-leaf','red-leaf','purple-leaf'],paper:['paper','rubber']};
const slotFamily = {weapon:'metal',earrings:'mineral',necklace:'mineral',ring:'mineral',hand:'metal',top:'cloth',bottom:'cloth',shoes:'cloth',set:'cloth'};
// P6-C: the slots of its upgrades and the outputs of its own recipes.
const intimateFamily = {nipple:'metal',bra:'cloth',panties:'cloth'}, familyOf = (slot:string) => ({...slotFamily,...intimateFamily} as Record<string,string>)[slot];
const made = (id:string) => id.startsWith('make-')||Object.hasOwn(intimateFamily,core.ITEM_CATALOG[core.RECIPES[id].output].slot??'');
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value),'utf8').digest('hex');
const loadItems = () => JSON.parse(readFileSync(new URL('../data/items.json',import.meta.url),'utf8'));
const load = () => {
  expect(validation.validateRecipes).toBeTypeOf('function');
  return JSON.parse(readFileSync(new URL('../data/recipes.json',import.meta.url),'utf8'));
};
it('has exactly one non-Legendary wearable per slot, tier and wearer, except the seven NPC sets per tier', () => {
  const wearables=Object.values(core.ITEM_CATALOG).filter(d=>d.slot&&!d.intimate&&d.rarity!=='legendary');
  expect(wearables).toHaveLength(72);
  // NPC sets: one per work group plus one lewd set, in every tier.
  for(const slot of slots)for(const rarity of tiers)for(const kind of ['player','npc'])expect(wearables.filter(d=>d.slot===slot&&d.rarity===rarity&&d.kind===kind)).toHaveLength(slot==='set'&&kind==='npc'?7:1);
});
it('preserves 18 historical non-Legendary and four Legendary definitions byte for byte and restyles four', () => {
  const originalIds=['common-weapon','rare-weapon','common-earrings','rare-earrings','common-necklace','rare-necklace','common-ring','rare-ring','common-hand','rare-hand','common-top','rare-top','common-bottom','rare-bottom','common-shoes','rare-shoes','epic-weapon','epic-top','epic-hand','epic-necklace','wardens-oath','crown-of-embers','ironhide-gloves','ledger-of-plenty','common-set','rare-set'];
  // P7-DESC D3 gives the four NPC outfits a style: rare-top, rare-bottom and rare-shoes lose their skills, rare-set keeps them.
  const restyled=['rare-top','rare-bottom','rare-shoes','rare-set'];
  expect(hash(Object.fromEntries(originalIds.filter(id=>!restyled.includes(id)).map(id=>[id,core.ITEM_CATALOG[id]])))).toBe('7324ee5afb959ca5ad135dfe46307d9ab43c975479941b9cdc72ac44b5857dd5');
  const piece=(slot:string,name:string)=>({name,category:'outfit',rarity:'rare',kind:'npc',slot,style:'casual',exposure:0,comfort:2,beauty:5,basePriceMilli:15000});
  expect(restyled.map(id=>core.ITEM_CATALOG[id])).toStrictEqual([piece('top','Fine Top'),piece('bottom','Fine Bottom'),piece('shoes','Fine Shoes'),
    {name:'Steward Set',category:'outfit',rarity:'rare',kind:'npc',slot:'set',mainStat:'management',secondaryStat:'negotiation',style:'work',group:'field',exposure:0,comfort:0,beauty:0,basePriceMilli:45000}]);
});
it('gives each new definition the approved id, stats, name, regen and price', () => {
  const newDefinitions=Object.entries(core.ITEM_CATALOG).filter(([id])=>/-(player|npc)$/.test(id));
  expect(newDefinitions).toHaveLength(32);
  for(const [id,d] of newDefinitions){
    const slot=d.slot!,rarity=d.rarity as typeof tiers[number];
    expect(id).toBe(`${rarity}-${slot}-${d.kind}`);
    const casual=d.kind==='npc'&&['top','bottom','shoes'].includes(slot),player=core.ITEM_CATALOG[slot==='set'?'rare-set-player':`rare-${slot}-player`]??core.ITEM_CATALOG[`rare-${slot}`];
    expect(d.mainStat).toBe(casual?undefined:core.ITEM_CATALOG[`common-${slot}`].mainStat);
    expect(d.secondaryStat).toBe(casual||rarity==='common'?undefined:player.secondaryStat);
    expect(d.regen).toBe(d.kind==='player'?{common:1,rare:2,epic:3}[rarity]:undefined);
    const name=slot==='set'?{common:'Travelling Set',rare:'Steward Set',epic:'Noble Set'}[rarity]:`${{common:'Plain',rare:'Fine',epic:'Masterwork'}[rarity]} ${slot[0].toUpperCase()+slot.slice(1)}`;
    expect(d.name).toBe((d.kind==='player'?"Lord's ":"Retainer's ")+name);
    expect(d.basePriceMilli).toBe({common:5000,rare:15000,epic:40000}[rarity]*(slot==='set'?3:1));
  }
});
it('has a unique display name for every item definition', () => {
  const names=Object.values(core.ITEM_CATALOG).map(d=>d.name);
  expect(names.filter((name,index)=>names.indexOf(name)!==index)).toEqual([]);
});
it('prefixes all 32 new definitions for their wearer with straight apostrophes', () => {
  const added=Object.entries(core.ITEM_CATALOG).filter(([id])=>/-(player|npc)$/.test(id));
  expect(added).toHaveLength(32);
  for(const [,definition] of added){
    expect(definition.name.startsWith(definition.kind==='player'?"Lord's ":"Retainer's ")).toBe(true);
    expect(definition.name).not.toMatch(/[‘’]/);
  }
});
it('assigns every material to its approved family', () => {
  for(const [family,ids] of Object.entries(families))for(const id of ids)expect(core.ITEM_CATALOG[id].family).toBe(family);
  expect(Object.values(core.ITEM_CATALOG).filter(d=>d.category==='material'&&d.building)).toHaveLength(15);
});
it.each([
  ['missing family','iron',undefined,'items.json#iron.family: expected metal | mineral | cloth | herb | paper'],
  ['unknown family','iron','wood','items.json#iron.family: expected metal | mineral | cloth | herb | paper'],
  ['family on a wearable','common-ring','mineral','items.json#common-ring.family: material only'],
] as const)('rejects %s',(_name,id,family,message)=>{
  const copy=loadItems();copy.definitions[id].family=family;
  expect(()=>validation.validateItems(copy)).toThrow(message);
});
it('validates all 88 recipes and recursively freezes both public views', () => {
  const copy=load();expect(validation.validateRecipes(copy)).toEqual({recipes:core.RECIPES,CRAFT_TRIAL:core.CRAFT_TRIAL});
  expect(Object.keys(core.RECIPES)).toHaveLength(88);
  const frozen=(value:unknown)=>{if(value&&typeof value==='object'){expect(Object.isFrozen(value)).toBe(true);Object.values(value).forEach(frozen);}};
  frozen(core.RECIPES);frozen(core.CRAFT_TRIAL);
});
it('contains eight 2-to-1 same-family one-tier refinements and no Legendary output', () => {
  load();const refine=Object.entries(core.RECIPES).filter(([,r])=>r.kind==='refine');expect(refine).toHaveLength(8);
  expect(refine.map(([,r])=>r.output)).toEqual(['silver','gold','nitrate','amethyst','wool','silk','red-leaf','purple-leaf']);
  for(const [id,r] of refine){
    expect(id).toBe(`refine-${r.output}`);expect(r.inputs).toHaveLength(1);expect(r.inputs[0].count).toBe(2);
    const input=core.ITEM_CATALOG[r.inputs[0].defId],output=core.ITEM_CATALOG[r.output];
    expect(input.category).toBe('material');expect(output.category).toBe('material');expect(output.family).toBe(input.family);
    expect(tiers.indexOf(output.rarity as typeof tiers[number])).toBe(tiers.indexOf(input.rarity as typeof tiers[number])+1);
    expect(r.feeMilli).toBe(output.rarity==='rare'?1000:3000);
  }
});
it('contains 58 upgrades keeping slot and wearer with one matching material', () => {
  load();const upgrade=Object.entries(core.RECIPES).filter(([,r])=>r.kind==='upgrade');expect(upgrade).toHaveLength(58);
  for(const [id,r] of upgrade){
    expect(id).toBe(`upgrade-${r.output}`);expect(r.inputs).toHaveLength(2);expect(r.inputs.map(i=>i.count)).toEqual([1,1]);
    const item=core.ITEM_CATALOG[r.inputs[0].defId],material=core.ITEM_CATALOG[r.inputs[1].defId],output=core.ITEM_CATALOG[r.output];
    expect(output.slot).toBe(item.slot);expect(output.kind).toBe(item.kind);expect(material.category).toBe('material');
    expect(material.family).toBe(output.slot?familyOf(output.slot):'herb');
    expect(material.rarity).toBe(output.rarity);
    expect(tiers.indexOf(output.rarity as typeof tiers[number])).toBe(tiers.indexOf(item.rarity as typeof tiers[number])+1);
    expect(r.feeMilli).toBe(output.category==='consumable'?(output.rarity==='rare'?2000:4000):(output.rarity==='rare'?3000:8000));
  }
});
it('brews exactly one fixed Heal Potion I and one fixed Ointment I, each from two Green Leaves', () => {
  load();expect(Object.entries(core.RECIPES).filter(([id,r])=>r.kind==='fixed'&&!made(id))).toEqual([['brew-heal-potion-1',{kind:'fixed',workshops:['hospital','drug-store'],inputs:[{defId:'green-leaf',count:2}],output:'heal-potion-1',feeMilli:1000}],
    ['brew-ointment-1',{kind:'fixed',workshops:['hospital','drug-store'],inputs:[{defId:'green-leaf',count:2}],output:'ointment-1',feeMilli:1000}]]);
});
it('routes metal/mineral/cloth to Smithy and herbs to Hospital and Drug Store', () => {
  load();for(const [id,r] of Object.entries(core.RECIPES)){
    const output=core.ITEM_CATALOG[r.output];const family=id.startsWith('make-')?core.CRAFT_TRIAL.brews.includes(r.output)?'herb':'other':output.family??(output.slot?familyOf(output.slot):'herb');
    expect(r.workshops).toEqual(family==='herb'?['hospital','drug-store']:['smithy']);
    expect(output.rarity).not.toBe('legendary');for(const input of r.inputs)expect(core.ITEM_CATALOG[input.defId].rarity).not.toBe('legendary');
  }
});
it('pins RECIPES and the exact CRAFT_TRIAL decision', () => {
  load();expect(hash(Object.fromEntries(Object.entries(core.RECIPES).filter(([id])=>!made(id))))).toBe('8c14ae1a6025a0bf54b43fb2065f04ee1ee07069c796ed8dd2de5b8d1ba2bcd5');
  const inputs=(id:string)=>core.RECIPES[id].inputs.flatMap(({defId,count})=>Array<string>(count).fill(defId)).join(' + ');
  expect(Object.fromEntries(Object.keys(core.RECIPES).filter(made).map(id=>[id,inputs(id)]))).toEqual({
    'make-condom':'rubber + rubber','make-purple-paint':'water + purple-powder','make-magic-condom':'purple-paint + condom','make-dildo':'steel + rubber','make-black-paint':'water + black-powder',
    'make-buttplug':'black-paint + rubber','make-gem-buttplug':'buttplug + amethyst','make-book':'paper + paper','make-magic-book':'book + amethyst','make-lust-book':'book + dildo','make-perverse-book':'book + buttplug',
    'make-nipple-ring':'iron + iron','upgrade-nipple-barbell':'nipple-ring + silver','upgrade-gem-barbell':'nipple-barbell + gold','make-mouth-gag':'rubber + linen','make-bullet-vibrator':'rubber + iron',
    'make-lace-bra':'linen + linen','upgrade-satin-bra':'lace-bra + wool','upgrade-silk-bra':'satin-bra + silk','make-lace-panties':'linen + linen','upgrade-satin-panties':'lace-panties + wool','upgrade-silk-panties':'satin-panties + silk',
    'make-lust-potion':'red-leaf + red-leaf','make-love-potion':'red-leaf + purple-leaf','make-berserker-potion':'red-leaf + green-leaf + green-leaf','make-mindbreak-potion':'purple-leaf + purple-leaf'});
  // P6-C adds the intimate slots, the fees by output and the brews; the earlier decision keeps its hash.
  const intimate={nipple:'metal',vagina:'paper',anus:'paper',mouth:'paper',bra:'cloth',panties:'cloth'};
  const fixed={condom:1000,'purple-paint':1000,'magic-condom':3000,dildo:3000,'black-paint':1000,buttplug:1000,'gem-buttplug':10000,book:1000,'magic-book':8000,'lust-book':3000,'perverse-book':3000,
    'nipple-ring':1000,'mouth-gag':1000,'bullet-vibrator':1000,'lace-bra':1000,'lace-panties':1000,'lust-potion':2000,'love-potion':2000,'berserker-potion':2000,'mindbreak-potion':8000};
  const earlier={marker:'TRIAL',queueCap:6,skillSteps:[60,80],drugStoreBase:1,slotFamily,fees:{refine:{rare:1000,epic:3000},upgrade:{rare:3000,epic:8000},potion:{'1':1000,'2':2000,'3':4000}}};
  expect(hash(earlier)).toBe('587e7927288b57df15e2ffa68b1f3244b8eba3b92b107c0da40e58fcdad7d6b8');
  expect(core.CRAFT_TRIAL).toEqual({...earlier,slotFamily:{...slotFamily,...intimate},fees:{...earlier.fees,fixed},brews:['lust-potion','love-potion','berserker-potion','mindbreak-potion']});
});
it('looks up the output rarity of each recipe and refuses an unknown id', () => {
  load();expect(core.recipeOutputTier).toBeTypeOf('function');
  expect(core.recipeOutputTier('brew-heal-potion-1')).toBe('common');expect(core.recipeOutputTier('refine-silver')).toBe('rare');expect(core.recipeOutputTier('upgrade-epic-set-npc')).toBe('epic');
  expect(()=>core.recipeOutputTier('missing')).toThrow('recipes.json#missing.id: unknown recipe id');
});
const malformed: {name:string;id:string;change:(r:any)=>void;field:string;rule:string}[] = [
  {name:'wrong upgrade family',id:'upgrade-rare-ring-player',change:r=>r.inputs[1].defId='silver',field:'inputs',rule:'material family must be mineral'},
  {name:'ointment from a potion',id:'upgrade-ointment-2',change:r=>r.inputs[0].defId='heal-potion-1',field:'output',rule:'upgrade must preserve slot and kind'},
  {name:'potion from an ointment',id:'upgrade-heal-potion-3',change:r=>r.inputs[0].defId='ointment-2',field:'output',rule:'upgrade must preserve slot and kind'},
  {name:'wrong ointment fee',id:'upgrade-ointment-3',change:r=>r.feeMilli=8000,field:'feeMilli',rule:'must equal TRIAL fee 4000'},
  {name:'perfume without a fee',id:'brew-ointment-1',change:r=>r.output='fresh-perfume',field:'feeMilli',rule:'no TRIAL fee for output'},
  {name:'unknown input',id:'upgrade-rare-ring-player',change:r=>r.inputs[0].defId='missing',field:'inputs.0.defId',rule:'unknown item id'},
  {name:'unknown output',id:'upgrade-rare-ring-player',change:r=>r.output='missing',field:'output',rule:'unknown item id'},
  {name:'Legendary output',id:'upgrade-rare-ring-player',change:r=>r.output='crown-of-embers',field:'output',rule:'Legendary output is forbidden'},
  {name:'Legendary material output',id:'refine-gold',change:r=>r.output='ruby',field:'output',rule:'Legendary output is forbidden'},
  {name:'Legendary input',id:'brew-heal-potion-1',change:r=>r.inputs[0].defId='ruby',field:'inputs.0.defId',rule:'Legendary input is forbidden'},
  {name:'wrong refine count',id:'refine-silver',change:r=>r.inputs[0].count=1,field:'inputs',rule:'refine requires 2 of one material'},
  {name:'wrong refine family',id:'refine-silver',change:r=>r.inputs[0].defId='glass',field:'inputs',rule:'refine materials must have the same family'},
  {name:'skipped refine tier',id:'refine-gold',change:r=>r.inputs[0].defId='iron',field:'output',rule:'rarity must be one tier above input'},
  {name:'wearable refine input',id:'refine-silver',change:r=>r.inputs[0].defId='common-weapon',field:'inputs',rule:'refine requires 2 of one material'},
  {name:'wrong upgrade slot',id:'upgrade-rare-ring-player',change:r=>r.inputs[0].defId='common-necklace',field:'output',rule:'upgrade must preserve slot and kind'},
  {name:'wrong upgrade kind',id:'upgrade-rare-ring-player',change:r=>r.inputs[0].defId='common-ring-npc',field:'output',rule:'upgrade must preserve slot and kind'},
  {name:'wrong material tier',id:'upgrade-rare-ring-player',change:r=>r.inputs[1].defId='glass',field:'inputs',rule:'material rarity must equal output rarity'},
  {name:'skipped upgrade tier',id:'upgrade-epic-ring-player',change:r=>r.inputs[0].defId='common-ring',field:'output',rule:'rarity must be one tier above input'},
  {name:'extra upgrade item',id:'upgrade-rare-ring-player',change:r=>r.inputs.push({defId:'iron',count:1}),field:'inputs',rule:'upgrade requires 1 item and 1 material'},
  {name:'wrong upgrade count',id:'upgrade-rare-ring-player',change:r=>r.inputs[0].count=2,field:'inputs',rule:'upgrade requires 1 item and 1 material'},
  {name:'wrong fee',id:'upgrade-rare-ring-player',change:r=>r.feeMilli=1000,field:'feeMilli',rule:'must equal TRIAL fee 3000'},
  {name:'negative fee',id:'refine-silver',change:r=>r.feeMilli=-1,field:'feeMilli',rule:'expected integer >= 0'},
  {name:'zero count',id:'refine-silver',change:r=>r.inputs[0].count=0,field:'inputs.0.count',rule:'expected integer > 0'},
  {name:'fractional count',id:'refine-silver',change:r=>r.inputs[0].count=1.5,field:'inputs.0.count',rule:'expected integer > 0'},
  {name:'missing workshop',id:'refine-silver',change:r=>r.workshops=[],field:'workshops',rule:'expected nonempty array'},
  {name:'unknown workshop',id:'refine-silver',change:r=>r.workshops=['farm'],field:'workshops.0',rule:'expected smithy | hospital | drug-store'},
  {name:'wrong workshop',id:'refine-silver',change:r=>r.workshops=['hospital'],field:'workshops',rule:'metal recipes require smithy'},
  {name:'wrong herb workshop',id:'brew-heal-potion-1',change:r=>r.workshops=['smithy'],field:'workshops',rule:'herb recipes require hospital or drug-store'},
  {name:'duplicate workshops',id:'refine-silver',change:r=>r.workshops=['smithy','smithy'],field:'workshops',rule:'duplicate workshop'},
  {name:'unexpected field',id:'refine-silver',change:r=>r.random=true,field:'random',rule:'unexpected field'},
];
it.each(malformed)('rejects $name with an exact catalog reference', ({id,change,field,rule}) => {
  const copy=load();change(copy.recipes[id]);const before=JSON.stringify(copy);
  let error:unknown;try{validation.validateRecipes(copy);}catch(caught){error=caught;}
  expect(error).toBeInstanceOf(validation.CatalogError);expect((error as Error).message).toBe(`recipes.json#${id}.${field}: ${rule}`);expect(JSON.stringify(copy)).toBe(before);
});
it.each([
  ['queueCap',0,'expected integer > 0'],['skillSteps',[80,60],'expected strictly ascending skill steps in [0, 100]'],['drugStoreBase',-1,'expected integer >= 0'],
] as const)('rejects malformed TRIAL %s', (field,value,rule) => {
  const copy=load();copy.CRAFT_TRIAL[field]=value;expect(()=>validation.validateRecipes(copy)).toThrow(`recipes.json#CRAFT_TRIAL.${field}: ${rule}`);
});
