import {
  BUILDS, EYE_COLORS, FACE_FEATURES, FACE_SHAPES, HAIR_COLORS, HAIR_LENGTHS, HAIR_STYLES, HAIR_TEXTURES, SKIN_TONES,
  heightBand, npcLifeRandom, npcOutfit, npcScent, wearLevel, wornOutfitPhrase,
  type BodyRegion, type CharacterLifeSessionState, type CharacterProfile, type SexPart, type Word, type WorldNpc,
} from '@haven/core';
import texts from './npc-descriptions.json';

export const NPC_TEXTS = texts;
const partTexts: Readonly<Record<SexPart, Readonly<Record<string, readonly string[]>>>> = texts.parts;
export type SectionId = 'figure' | 'face' | 'hairSkin' | 'outfit' | 'scent' | BodyRegion;
export interface Section { id: SectionId; title: string; text: string }
export const REGION_NAMES: Readonly<Record<BodyRegion, string>> = {
  mouth: 'Mouth', armpit: 'Armpit', breast: 'Breast', belly: 'Belly', hand: 'Hand', ass: 'Ass', vagina: 'Vagina', leg: 'Leg',
};
const word = (list: readonly Word[], id: string) => list.find(entry => entry.id === id)?.word ?? id;

// Read back from the stored numbers, so a picture and the text agree. No numbers count as medium.
export function figureSize(measurements: CharacterProfile['appearance']['measurements'], part: 'bust' | 'hips'): 0 | 1 | 2 {
  if (!measurements) return 1;
  const over = (part === 'bust' ? measurements.chestCm : measurements.hipsCm) - measurements.waistCm, [low, high] = texts.size[part].limits;
  return over < low ? 0 : over < high ? 1 : 2;
}

// Same person, same state, same text: the pick depends on her id and the section only.
function pick(npc: WorldNpc, section: SectionId, variants: readonly string[]): string {
  return variants[Math.floor(npcLifeRandom(0, `text:${npc.character.id}:${section}`)() * variants.length)];
}

export function describeSections(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc, profile: CharacterProfile): Section[] {
  const look = profile.appearance, { condition } = npc, outfit = npcOutfit(session, npc), worn = wornOutfitPhrase(session, npc);
  const features = look.face.features.map(id => word(FACE_FEATURES, id)).join(' and ');
  const values: Record<string, string> = {
    name: npc.character.name, height: heightBand(look.heightCm).long, build: BUILDS.find(entry => entry.id === look.build)?.long ?? look.build,
    bust: texts.size.bust.words[figureSize(look.measurements, 'bust')], hips: texts.size.hips.words[figureSize(look.measurements, 'hips')],
    face: word(FACE_SHAPES, look.face.shape), features, eyes: word(EYE_COLORS, look.eyeColor), skin: word(SKIN_TONES, look.skinTone),
    hair: [word(HAIR_LENGTHS, look.hair.length), word(HAIR_TEXTURES, look.hair.texture), word(HAIR_COLORS, look.hair.color)].filter(Boolean).join(' '),
    style: word(HAIR_STYLES, look.hair.style).trim() || 'loose', outfit: worn,
  };
  const section = (id: SectionId, title: string, variants: readonly string[], more = ''): Section =>
    ({ id, title, text: pick(npc, id, variants).replace(/\{(\w+)\}/g, (_, key: string) => values[key]) + (more && ' ' + more) });
  const dress = worn === 'nothing' ? 'nothing' : worn.startsWith('only ') ? 'bare' : worn.endsWith('rags') ? 'rags' : outfit.style!, scent = condition.perfume?.kind ?? npcScent(npc, outfit.style === 'lewd');
  const region = ({ id }: { id: string }): Section => {
    const key = id as BodyRegion, part = Object.hasOwn(condition.parts, key) ? condition.parts[key as SexPart] : null;
    const kinds = condition.marks.filter(mark => mark.region === key).map(mark => mark.kind);
    const marks = !kinds.length ? '' : kinds.length === 1 ? texts.marks[kinds[0]] : kinds.length === 2 && kinds[0] !== kinds[1] ? texts.marks.both : texts.marks.several;
    // A mark breaks smooth, even skin, so the marked texts do not claim it.
    const level = part && (part.permanent ? 'permanent' : wearLevel(part.wear));
    const variants = level ? partTexts[key as SexPart][level === 1 && marks ? 'marked' : level]
      : (marks ? texts.plainMarked : texts.plain)[key as Exclude<BodyRegion, SexPart>][texts.builds[look.build as keyof typeof texts.builds] as 'slight' | 'even' | 'full'];
    return section(key, REGION_NAMES[key], variants, marks);
  };
  return [
    section('figure', 'Figure', texts.figure), section('face', 'Face', features ? texts.face.features : texts.face.plain),
    section('hairSkin', 'Hair and skin', texts.hairSkin), section('outfit', 'Outfit', texts.outfit[dress]), section('scent', 'Scent', texts.scent[scent]),
    ...texts.map.map(region),
  ];
}
