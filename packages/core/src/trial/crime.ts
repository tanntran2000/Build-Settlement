import { NPC_CAMP } from '../camp/catalog.js';
import tuningJson from '../data/tuning.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateTuning } from '../data/validate.js';
import type { TileTrialState } from './types.js';
import { createSeededRandom } from '../world/random.js';
import type { PostTeam } from '../posts/rules.js';
import { NPC_POSTS } from '../posts/catalog.js';
import { societySoldiers, trainedSoldiers } from './order.js';

export const CRIME_TRIAL = deepFreeze(shipped<ReturnType<typeof validateTuning>>(tuningJson).CRIME_TRIAL);
export function crimeChancePercent(crime: number, idleWatchHouse = false, joined = 0): number { return CRIME_TRIAL.baseChance + Math.trunc(crime / 2) + (idleWatchHouse ? CRIME_TRIAL.idleWatchHouse : 0) + joined * NPC_CAMP.joined.crimeChance; }
export function crimeSeverity(crime: number): 'minor' | 'serious' | 'severe' {
 return crime <= CRIME_TRIAL.bands.minorMax ? 'minor' : crime <= CRIME_TRIAL.bands.seriousMax ? 'serious' : 'severe';
}
export function mixSeed(seed: number, week: number): number {
 return (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(week + 1, 0xc2b2ae35)) >>> 0;
}
export function crimeRandom(seed: number, week: number): () => number { return createSeededRandom(mixSeed(seed, week)); }
export function standingAuthorityTerm(standing: number): number { return Math.trunc((standing - CRIME_TRIAL.standing.newGame) / CRIME_TRIAL.standing.authorityDivisor) || 0; }

export function idleWatchHouse(state: TileTrialState, operatingIds?: ReadonlySet<string>, posts?: Record<string,PostTeam>): boolean {
 return state.tiles.some(t => t.building?.typeId === 'watch-house' && (!t.building.enabled || (t.building.workers === 0 && !posts?.[t.id]?.members.length) || (operatingIds !== undefined && !operatingIds.has(t.id))));
}
export function raidLosses(state: TileTrialState, severity: ReturnType<typeof crimeSeverity>) {
 const exposed = Math.min(societySoldiers(state), CRIME_TRIAL.raidDeaths[severity]);
 const dead = Math.max(0, exposed - Math.floor(trainedSoldiers(state)/NPC_POSTS.training.soldiersPerLifeSaved));
 return { dead, saved: exposed - dead };
}
