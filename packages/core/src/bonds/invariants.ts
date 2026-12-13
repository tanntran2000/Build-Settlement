import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_HOBBIES } from '../world/npc-life.js';
import type { WorldNpc } from '../world/npc.js';
import { NPC_BONDS } from './catalog.js';
import type { LordRoad, NpcArc, NpcBond, NpcIntent, NpcSecret } from './types.js';

const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
const stat = (value: unknown) => count(value) && value <= 100;
const known = (value: unknown, catalog: object): value is string => typeof value === 'string' && Object.hasOwn(catalog, value);
const road = (value: unknown) => value === 'light' || value === 'dark';

export function isNpcIntent(raw: unknown): raw is NpcIntent {
    try {
        if (!hasWeeklyKeys(raw, ['id', 'week', 'hobby', 'factors']) || !known(raw.id, NPC_BONDS.intents) || !count(raw.week) ||
            !(raw.hobby === null || known(raw.hobby, NPC_HOBBIES))) return false;
        const factors = readDenseArray(raw.factors), labels = Object.values(NPC_BONDS.factorLabels);
        return !!factors && factors.length === 3 && factors.every(value => typeof value === 'string' && labels.includes(value));
    } catch { return false; }
}

export function isNpcArc(raw: unknown): raw is NpcArc {
    try {
        return hasWeeklyKeys(raw, ['stage', 'stageWeek', 'road']) && count(raw.stage) && raw.stage <= 5 && count(raw.stageWeek) &&
            (raw.stage < 4 ? raw.road === null : road(raw.road));
    } catch { return false; }
}

export function isNpcSecret(raw: unknown): raw is NpcSecret {
    try {
        return hasWeeklyKeys(raw, ['id', 'sinceWeek', 'revealed', 'answer']) && known(raw.id, NPC_BONDS.secrets.answers) &&
            count(raw.sinceWeek) && typeof raw.revealed === 'boolean' &&
            (raw.answer === null || raw.revealed && known(raw.answer, NPC_BONDS.secrets.answers[raw.id as keyof typeof NPC_BONDS.secrets.answers]));
    } catch { return false; }
}

export function isNpcBondList(raw: unknown, npcs: readonly WorldNpc[]): raw is NpcBond[] {
    try {
        const bonds = readDenseArray(raw);
        if (!bonds) return false;
        const ids = new Set(npcs.map(npc => npc.character.id)), pairs = new Set<string>(), degrees = new Map<string, number>(), lovers = new Set<string>();
        for (const bond of bonds) {
            if (!hasWeeklyKeys(bond, ['a', 'b', 'closeness', 'rivalry', 'lovers', 'since']) ||
                typeof bond.a !== 'string' || typeof bond.b !== 'string' || bond.a >= bond.b || !ids.has(bond.a) || !ids.has(bond.b) ||
                !stat(bond.closeness) || !stat(bond.rivalry) || typeof bond.lovers !== 'boolean' || !count(bond.since)) return false;
            const key = JSON.stringify([bond.a, bond.b]);
            if (pairs.has(key)) return false;
            pairs.add(key);
            for (const id of [bond.a, bond.b]) {
                const degree = (degrees.get(id) ?? 0) + 1;
                if (degree > NPC_BONDS.bonds.maxPerNpc || bond.lovers && lovers.has(id)) return false;
                degrees.set(id, degree);
                if (bond.lovers) lovers.add(id);
            }
        }
        return true;
    } catch { return false; }
}

export function isLordRoad(raw: unknown): raw is LordRoad {
    try {
        if (!hasWeeklyKeys(raw, ['light', 'dark', 'trait']) || !count(raw.light) || !count(raw.dark)) return false;
        if (raw.light === 0 && raw.dark === 0) return raw.trait === null;
        const trait = raw.trait;
        if (!hasWeeklyKeys(trait, ['road', 'tier']) || !road(trait.road)) return false;
        const selected = trait.road === 'light' ? raw.light : raw.dark;
        return selected > 0 && trait.tier === Math.min(NPC_BONDS.lordTraits.tierMax, selected);
    } catch { return false; }
}
