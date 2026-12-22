const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',edits=[];
function edit(file,change){const raw=fs.readFileSync(path.join(W,file),'utf8');let text=raw.replace(/\r\n/g,'\n');const replace=(a,b)=>{assert.equal(text.split(a).length,2,file+': '+a.slice(0,60));text=text.replace(a,b);};change(replace,()=>text,s=>{text=s;});edits.push({file,raw,text});}
edit('packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',(replace)=>{
  replace("import * as core from '@haven/core';","import * as core from '@haven/core';\nimport * as persistence from '@haven/persistence';");
  replace('export function compareMainScenario(id: Kind): number {',`function v18Projection<T>(input: T): T {
  const result = structuredClone(input), wrapper = result as { next?: S }, state = wrapper.next ?? result as S;
  assert(state.city?.society); Reflect.set(state.city.society, 'rulesetId', 'tile-society-18');
  for (const npc of state.npcs) {
    assert.equal(npc.ntr.strayed, false);
    assert.deepEqual(npc.condition, { parts: Object.fromEntries(['hand', 'mouth', 'breast', 'vagina', 'ass'].map(part => [part,
      { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null }])), marks: [], perfume: null, surgeryWeek: null,
      basics: { rags: true, bra: true, panties: true } });
    Reflect.deleteProperty(npc.ntr, 'strayed'); Reflect.deleteProperty(npc, 'condition');
  }
  return result;
}
export function compareMainScenario(id: Kind): number {`);
  replace('  let state = JSON.parse(scenario.initial) as S;',`  const initial = JSON.parse(scenario.initial), upgrade = Reflect.get(persistence, 'upgradeV18Session');
  assert.equal(typeof upgrade, 'function', 'Missing upgradeV18Session');
  let state = (upgrade as (raw: unknown, week: number) => S | null)(initial, initial.city.world.week);
  assert(state);`);
  replace('    assert.equal(JSON.stringify(state), row.input);','    assert.equal(JSON.stringify(v18Projection(state)), row.input);');
  replace("    assert.equal(JSON.stringify(actual), row.result, id + ': full main dispatcher result bytes');","    assert.equal(JSON.stringify(v18Projection(actual)), row.result, id + ': full main dispatcher result bytes');");
});
edit('packages/simulation/src/__tests__/guard-bot/properties.ts',(replace)=>{
  replace('// Independent oracle: no call to the production NTR/body validators or tier helper.',`// Independent condition oracle: deliberately does not call isNpcCondition.
function validCondition(raw: unknown, week: number): boolean {
  const keys = (v: unknown, names: string[]): v is Record<string, unknown> => {
    if (!v || typeof v !== 'object' || Array.isArray(v) || ![Object.prototype, null].includes(Object.getPrototypeOf(v))) return false;
    const fields = Object.getOwnPropertyDescriptors(v);
    return Reflect.ownKeys(fields).length === names.length && names.every(k => Object.hasOwn(fields, k) && fields[k].enumerable && 'value' in fields[k]);
  };
  const integer = (v: unknown, min: number, max = Number.MAX_SAFE_INTEGER): v is number => Number.isSafeInteger(v) && (v as number) >= min && (v as number) <= max;
  const previous = (v: unknown) => v === null || integer(v, 1, week);
  try {
    if (!integer(week, 1) || !keys(raw, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics']) ||
        !keys(raw.parts, ['hand', 'mouth', 'breast', 'vagina', 'ass']) || !previous(raw.surgeryWeek) ||
        !keys(raw.basics, ['rags', 'bra', 'panties']) || !Object.values(raw.basics).every(v => typeof v === 'boolean')) return false;
    for (const part of Object.values(raw.parts)) if (!keys(part, ['wear', 'worn', 'permanent', 'load', 'careWeek']) ||
        !integer(part.wear, 0, 100) || !integer(part.worn, 0, 3) || typeof part.permanent !== 'boolean' ||
        part.permanent && part.wear < 75 || !integer(part.load, 0) || !previous(part.careWeek)) return false;
    const marks = raw.marks;
    if (!Array.isArray(marks) || Object.getPrototypeOf(marks) !== Array.prototype || marks.length > 5 ||
        Reflect.ownKeys(marks).length !== marks.length + 1) return false;
    for (let i = 0; i < marks.length; i++) {
      const field = Object.getOwnPropertyDescriptor(marks, String(i)); if (!field?.enumerable || !('value' in field)) return false;
      const mark: unknown = field.value;
      if (!keys(mark, ['region', 'kind', 'untilWeek']) || !['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'].includes(mark.region as string) ||
          !['bruise', 'scratch'].includes(mark.kind as string) || !integer(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || keys(raw.perfume, ['kind', 'untilWeek']) &&
      ['fresh', 'rose'].includes(raw.perfume.kind as string) && integer(raw.perfume.untilWeek, week);
  } catch { return false; }
}

// Independent oracle: no call to the production NTR/body validators or tier helper.`);
  replace("!['pure', 'curious', 'willing', 'corrupted'].includes(ntr.lastTier) || typeof ntr.letGo !== 'boolean'", "!['pure', 'curious', 'willing', 'corrupted'].includes(ntr.lastTier) || typeof ntr.letGo !== 'boolean' || typeof ntr.strayed !== 'boolean'");
  replace('      for (const [part, record] of Object.entries(npc.body)) {',"      if (!validCondition(npc.condition, week)) return failure('P1', 'NPC condition invariant failed.');\n      for (const [part, record] of Object.entries(npc.body)) {");
});
edit('packages/simulation/src/__tests__/guard-bot-self.test.ts',(_replace,get,set)=>{
  set(get().trimEnd()+`\n\nit('D208 independent guard rejects condition wear101 and nonboolean strayed', () => {
  const create: unknown = Reflect.get(core, 'freshCondition'); expect(create, 'Missing freshCondition').toBeTypeOf('function');
  const state = mainFixture('hall-39', 1), check = ntrChecker(); expect(check(state)).toBeNull();
  state.npcs[0].condition.parts.hand.wear = 101;
  expect(check(state)).toStrictEqual({ property: 'P1', step: 0, message: 'NPC condition invariant failed.' });
  state.npcs[0].condition = (create as () => core.NpcCondition)(); Reflect.set(state.npcs[0].ntr, 'strayed', 0);
  expect(check(state)).toStrictEqual({ property: 'P1', step: 0, message: 'NTR invariant failed.' });
});\n`);
});
if(process.argv.includes('--write'))for(const {file,raw,text}of edits)fs.writeFileSync(path.join(W,file),raw.includes('\r\n')?text.replace(/\n/g,'\r\n'):text,'utf8');
console.log(JSON.stringify(edits.map(({file,raw,text})=>({file,beforeLines:raw.split('\n').length,afterLines:text.split('\n').length})),null,2));
