import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { populate, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { describeSections, figureSize, NPC_TEXTS, type SectionId } from '../npc-descriptions.js';

const ORDER: SectionId[] = ['figure', 'face', 'hairSkin', 'outfit', 'scent', 'mouth', 'armpit', 'breast', 'belly', 'hand', 'ass', 'vagina', 'leg'];
function game() {
  const session = town(7); populate(session, ['estate-2']);
  const npc = session.npcs[0], profile = session.profiles.find(row => row.id === npc.character.id)!;
  npc.condition = core.freshCondition(); delete session.city.society!.items.equipped[npc.character.id];
  const wear = (slot: string, defId: string) => { session.city.society!.items.equipped[npc.character.id] = { ...session.city.society!.items.equipped[npc.character.id], [slot]: { id: 900 + slot.length, defId } }; };
  const all = () => describeSections(session, npc, profile), text = (id: SectionId) => all().find(section => section.id === id)!.text;
  return { session, npc, profile, wear, all, text };
}
const sentences = (text: string) => text.split(/(?<=\.)\s/).length;
function clean(sections: readonly { id: string; text: string }[], max = 2) {
  for (const { id, text } of sections) {
    expect(text, id).not.toMatch(/[{}]|undefined|\s\s|\s[.,]|_/); expect(text, id).toMatch(/^[A-Z].*\.$/); expect(sentences(text), id + ': ' + text).toBeLessThanOrEqual(max);
  }
}
const EVERY = [...Array(40).keys()].map(i => 'reader-' + i);

it('D5_T01 gives the 13 sections in a fixed order, the same on every render', () => {
  const { all } = game(), first = all();
  expect(first.map(section => section.id)).toStrictEqual(ORDER); clean(first); expect(all()).toStrictEqual(first);
  expect(first.map(section => section.title)).toStrictEqual(['Figure', 'Face', 'Hair and skin', 'Outfit', 'Scent', 'Mouth', 'Armpit', 'Breast', 'Belly', 'Hand', 'Ass', 'Vagina', 'Leg']);
});
it('D5_T02 fills every template for every catalog value', () => {
  const { npc, profile, all } = game(), look = profile.appearance;
  const every = (list: readonly { id: string }[], set: (id: string) => void) => { for (const { id } of list) for (const reader of EVERY.slice(0, 8)) { npc.character.id = reader; set(id); clean(all()); } };
  every(core.SKIN_TONES, id => { look.skinTone = id; }); every(core.EYE_COLORS, id => { look.eyeColor = id; }); every(core.BUILDS, id => { look.build = id; });
  every(core.HAIR_COLORS, id => { look.hair.color = id; }); every(core.HAIR_LENGTHS, id => { look.hair.length = id; });
  every(core.HAIR_TEXTURES, id => { look.hair.texture = id; }); every(core.HAIR_STYLES, id => { look.hair.style = id; }); every(core.FACE_SHAPES, id => { look.face.shape = id; });
  every(core.FACE_FEATURES, id => { look.face.features = [id]; }); every(core.FACE_FEATURES.slice(1), id => { look.face.features = [core.FACE_FEATURES[0].id, id]; });
  look.face.features = []; for (const reader of EVERY) { npc.character.id = reader; clean(all()); }
});
it('D5_T03 has two texts or more for each level of the five wear parts', () => {
  for (const [part, levels] of Object.entries(NPC_TEXTS.parts)) {
    expect(Object.keys(levels), part).toStrictEqual(['1', '2', '3', '4', 'marked', 'permanent']);
    for (const variants of Object.values(levels)) expect(new Set(variants).size, part).toBeGreaterThanOrEqual(2);
  }
  const { npc, text } = game(), part = npc.condition.parts.hand, { hand } = NPC_TEXTS.parts, skin = /\{skin\}/;
  for (const [wear, level] of [[0, '1'], [24, '1'], [25, '2'], [49, '2'], [50, '3'], [74, '3'], [75, '4'], [100, '4']] as const) {
    part.wear = wear; const shown = text('hand'); expect(hand[level].some(variant => variant === shown || skin.test(variant) && level === '1'), `${wear}: ${shown}`).toBe(true);
  }
  part.permanent = true; expect(hand.permanent).toContain(text('hand'));
});
it('D5_T04 separates two people in the same state and keeps each text stable', () => {
  const { npc, all } = game(), seen = new Set(EVERY.slice(0, 20).map(reader => { npc.character.id = reader; return JSON.stringify(all()); }));
  expect(seen.size).toBeGreaterThan(10);
});
it('D5_T05 names what she really wears', () => {
  const { session, npc, wear, text } = game(), items = session.city.society!.items;
  expect(text('outfit')).toContain('rags'); expect(core.wornOutfitPhrase(session, npc)).toBe('rags');
  // Without rags the basic pieces that no other piece covers are in sight. "Nothing" is only for nothing at all.
  const { basics } = npc.condition, bare = (phrase: string) => {
    expect(core.wornOutfitPhrase(session, npc)).toBe(phrase); expect(NPC_TEXTS.outfit[phrase === 'nothing' ? 'nothing' : 'bare'].map(variant => variant.replace('{outfit}', phrase))).toContain(text('outfit'));
  };
  basics.rags = false; bare('only a bra and panties'); basics.bra = false; bare('only panties'); basics.panties = false; bare('nothing'); basics.bra = true; bare('only a bra');
  basics.panties = true; wear('shoes', 'common-shoes-npc'); bare("only a bra, panties and the Retainer's Plain Shoes");
  items.equipped = {}; wear('top', 'common-top-npc'); bare("only the Retainer's Plain Top and panties"); basics.panties = false; bare("only the Retainer's Plain Top");
  items.equipped = {}; wear('bottom', 'common-bottom-npc'); bare("only a bra and the Retainer's Plain Bottom"); basics.panties = true; items.equipped = {}; wear('top', 'common-top-npc');
  basics.rags = true; expect(core.wornOutfitPhrase(session, npc)).toBe("the Retainer's Plain Top and rags"); expect(text('outfit')).toMatch(/rags\. The cloth|rags, and they do/);
  wear('bottom', 'common-bottom-npc'); wear('shoes', 'common-shoes-npc');
  expect(core.wornOutfitPhrase(session, npc)).toBe("the Retainer's Plain Top, the Retainer's Plain Bottom and the Retainer's Plain Shoes");
  for (const [defId, style] of [['common-guard-set', 'work'], ['epic-lewd-set', 'lewd']] as const) for (const reader of EVERY.slice(0, 8)) {
    npc.character.id = reader; items.equipped = {}; wear('set', defId);
    expect(core.wornOutfitPhrase(session, npc)).toBe('the ' + core.ITEM_CATALOG[defId].name);
    expect(NPC_TEXTS.outfit[style].map(variant => variant.replace('{outfit}', core.wornOutfitPhrase(session, npc)))).toContain(text('outfit')); clean([{ id: 'outfit', text: text('outfit') }]);
  }
});
it('D5_T06 puts the perfume before her own scent', () => {
  const { npc, text } = game();
  for (const kind of ['fresh', 'rose'] as const) { npc.condition.perfume = { kind, untilWeek: 9 }; expect(NPC_TEXTS.scent[kind]).toContain(text('scent')); }
  npc.condition.perfume = null; for (const part of Object.values(npc.condition.parts)) part.wear = 100;
  expect(NPC_TEXTS.scent[core.npcScent(npc, false)]).toContain(text('scent')); expect(Object.keys(NPC_TEXTS.scent).sort()).toStrictEqual(['alluring', 'fresh', 'heavy', 'neutral', 'pleasant', 'rose']);
});
it('D5_T07 adds one sentence for marks, in that region only', () => {
  const { npc, profile, all, text } = game(), skin = core.SKIN_TONES.find(row => row.id === profile.appearance.skinTone)!.word, mark = (kind: 'bruise' | 'scratch') => ({ region: 'leg' as const, kind, untilWeek: 9 });
  const leg = NPC_TEXTS.plainMarked.leg, at = Math.floor(core.npcLifeRandom(0, 'text:' + npc.character.id + ':leg')() * 2);
  for (const [build, group] of [['slim', 'slight'], ['average', 'even'], ['heavy_set', 'full']] as const) for (const [kinds, more] of [[['bruise'], 'bruise'], [['scratch'], 'scratch'], [['bruise', 'scratch'], 'both'], [['bruise', 'bruise'], 'several'], [['bruise', 'scratch', 'bruise'], 'several']] as const) {
    profile.appearance.build = build; npc.condition.marks = []; const before = all(); npc.condition.marks = kinds.map(mark);
    expect(text('leg')).toBe(leg[group][at].replace('{skin}', skin) + ' ' + NPC_TEXTS.marks[more]); expect(all().slice(0, -1)).toStrictEqual(before.slice(0, -1));
  }
});
it('D5_T08 reads the figure back from her numbers', () => {
  const body = (chest: number, hips: number) => ({ chestCm: 60 + chest, waistCm: 60, hipsCm: 60 + hips, disclosure: 'unknown' as const });
  expect([17, 18, 24, 25].map(over => figureSize(body(over, 0), 'bust'))).toStrictEqual([0, 1, 1, 2]);
  expect([24, 25, 31, 32].map(over => figureSize(body(0, over), 'hips'))).toStrictEqual([0, 1, 1, 2]);
  expect([figureSize(undefined, 'bust'), figureSize(undefined, 'hips')]).toStrictEqual([1, 1]);
});
it('D5_T09 has no graphic and no youth words', () => {
  const words = JSON.stringify(NPC_TEXTS).toLowerCase().match(/[a-z]+/g)!;
  for (const banned of ['girl', 'girls', 'girlish', 'child', 'childlike', 'young', 'youthful', 'teen', 'teenage', 'schoolgirl', 'little', 'tiny', 'innocent', 'virgin', 'petite', 'doll', 'baby',
    'cum', 'semen', 'sperm', 'penis', 'cock', 'pussy', 'cunt', 'tits', 'nipple', 'nipples', 'labia', 'clitoris', 'anus', 'wet', 'moist', 'dripping', 'gaping', 'loose', 'tight', 'stretched', 'orgasm', 'sex', 'fuck', 'fucked', 'penetrated', 'swollen']) expect(words, banned).not.toContain(banned);
});
it('D5_T10 renders every wear-part variant at every level, with stable filled text of one or two sentences', () => {
  const { npc, profile, all, text } = game(), skin = core.SKIN_TONES.find(row => row.id === profile.appearance.skinTone)!.word;
  for (const part of ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const) {
    for (const [level, wear, permanent] of [['1', 0, false], ['2', 25, false], ['3', 50, false], ['4', 75, false], ['permanent', 75, true]] as const) {
      Object.assign(npc.condition.parts[part], { wear, permanent });
      const expected = NPC_TEXTS.parts[part][level].map(variant => variant.replace('{skin}', skin)), seen = new Set<string>();
      for (const reader of EVERY) {
        npc.character.id = reader; const shown = text(part); seen.add(shown);
        expect(expected, part + ' ' + level).toContain(shown); clean(all().filter(section => section.id === part)); expect(text(part)).toBe(shown);
      }
      expect([...seen].sort(), part + ' ' + level).toStrictEqual([...new Set(expected)].sort());
    }
  }
});
it('D5_T11 fills every scent and outfit state without changing the session', () => {
  const { session, npc, all, wear } = game(), check = () => { const before = JSON.stringify(session); clean(all()); expect(JSON.stringify(session)).toBe(before); };
  for (const [amount, mind] of [[0, 20], [25, 20], [50, 20], [0, 80]] as const) {
    for (const part of Object.values(npc.condition.parts)) part.wear = amount; npc.life.mind = mind; check();
  }
  for (const kind of ['fresh', 'rose'] as const) { npc.condition.perfume = { kind, untilWeek: 9 }; check(); }
  npc.condition.perfume = null;
  for (const rags of [true, false]) {
    npc.condition.basics.rags = rags;
    for (const piece of [null, 'shoes', 'top', 'bottom', 'full', 'work', 'lewd'] as const) {
      session.city.society!.items.equipped = {};
      if (piece === 'full') { wear('top', 'common-top-npc'); wear('bottom', 'common-bottom-npc'); wear('shoes', 'common-shoes-npc'); }
      else if (piece === 'work' || piece === 'lewd') wear('set', piece === 'work' ? 'common-guard-set' : 'epic-lewd-set');
      else if (piece) wear(piece, 'common-' + piece + '-npc');
      check();
    }
  }
});
it('D5_T12 never calls marked skin smooth or even, at any level, for any region and build', () => {
  const { npc, profile, all, text } = game(), regions = ['mouth', 'armpit', 'breast', 'belly', 'hand', 'ass', 'leg'] as const;
  for (const { id } of core.BUILDS) for (const wear of [0, 24, 25, 50, 75]) for (const reader of EVERY.slice(0, 12)) {
    profile.appearance.build = id; npc.character.id = reader; for (const part of Object.values(npc.condition.parts)) part.wear = wear;
    for (const region of regions) {
      npc.condition.marks = [{ region, kind: 'bruise', untilWeek: 9 }]; expect(text(region), region).toMatch(/A bruise is fading here\.$/); expect(text(region), region).not.toMatch(/smooth|evenly|coloured/); clean(all(), 3);
    }
  }
  for (const part of ['hand', 'mouth', 'breast', 'ass'] as const) {
    npc.condition.parts[part].wear = 0; npc.condition.marks = [{ region: part, kind: 'scratch', untilWeek: 9 }];
    const seen = new Set(EVERY.map(reader => { npc.character.id = reader; return text(part); })); expect(seen.size, part).toBe(2);
  }
});
