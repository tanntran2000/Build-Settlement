import { buildingWorkerCap, garrisonTrainingTerms, NPC_POSTS, type CampAway, type PostTeam, type TileTrialState, type TileTrialReport } from '@haven/core';
import { societyEmployment } from './society-facilities.js';
import { trainingWeeksLeft } from '@haven/core';

export function runGarrisonWeek(city: TileTrialState, posts: Record<string, PostTeam>, operatingIds: ReadonlySet<string>, away:readonly CampAway[]=[]): NonNullable<TileTrialReport['garrison']> {
  const report: NonNullable<TileTrialReport['garrison']> = [], society = city.society!;
  const employment = societyEmployment(city);
  let idle = Math.max(0, employment.workforce.free - employment.assigned.free);
  for (const tile of city.tiles) {
    const b = tile.building;
    if (b?.typeId !== 'military-barracks') continue;
    const terms = garrisonTrainingTerms(posts[tile.id]), previous = society.garrison[tile.id];
    const waiting = previous?.recruits.some(n => n > 0) ?? false;
    const row = { tileId: tile.id, volunteers: 0, guardsSigned: 0, soldiers: 0, paused: false };
    if (!b.enabled || !operatingIds.has(tile.id) || !terms.hasLead || away.some(r=>r.tileId===tile.id)) {
      if (waiting) report.push({ ...row, paused: true });
      continue;
    }
    const next = { soldiers: previous?.soldiers ?? 0, recruits: Array<number>(NPC_POSTS.training.weeks).fill(0) };
    for (const [learned, count] of (previous?.recruits ?? []).entries()) {
      if (trainingWeeksLeft(learned,terms) === 1) { next.soldiers += count; row.soldiers += count; }
      else next.recruits[learned + 1] += count;
    }
    let guards = b.workers - next.soldiers - next.recruits.reduce((a,n) => a+n,0);
    for (let i = 0; i < terms.volunteers; i++) {
      if (b.workers < buildingWorkerCap(b.typeId,b.level) && idle > 0) { b.workers++; idle--; }
      else if (guards > 0) { guards--; row.guardsSigned++; }
      else break;
      next.recruits[0]++; row.volunteers++;
    }
    if (next.soldiers || next.recruits.some(n => n > 0)) society.garrison[tile.id] = next;
    if (row.volunteers || row.soldiers) report.push(row);
  }
  return report;
}
