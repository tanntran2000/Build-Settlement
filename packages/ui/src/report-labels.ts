import type { HomeRobberyReport } from '@haven/core';
import { NPC_CAMP_TEXT, WANDER_TEXT } from '@haven/core';
import { formatMilli } from './milli-format.js';

export function signedMilli(amount: number): string {
  return amount === 0 ? '0' : `${amount > 0 ? '+' : '−'}${formatMilli(Math.abs(amount))}`;
}

const robberyOutcomeText = { pay: 'Paid', 'chase-success': 'Chase succeeded', 'chase-failure': 'Chase failed', 'let-go': 'Let go' } as const;
export function homeRobberyReportText(robbery: Readonly<HomeRobberyReport>): string {
  if (robbery.outcome === 'pending') return 'Awaiting answer · ' + formatMilli(robbery.excessMilli) + ' Money at risk';
  return robberyOutcomeText[robbery.outcome] + ' · ' + signedMilli(-robbery.lossMilli) + ' Money · ' +
    formatMilli(robbery.excessMilli) + ' Money at risk';
}

export const INTERACTION_LABELS = { ...WANDER_TEXT.labels, campGuard: NPC_CAMP_TEXT.guardAction, campWord: NPC_CAMP_TEXT.wordAction, campScout: NPC_CAMP_TEXT.scoutAction, campInside: NPC_CAMP_TEXT.insideAction, campCallStop: NPC_CAMP_TEXT.stopCallAction, campCallFollow: NPC_CAMP_TEXT.followCallAction, talk: 'Talk', gift: 'Gift', date: 'Date', intimacy: 'Intimacy', praise: 'Praise', discipline: 'Discipline', orderRest: 'Order rest', request: 'Request', training: 'Training', ntrChoose: 'Outside choice', bathe: 'Bathe', sceneFollow: 'Follow' } as const;
export const INTERACTION_OUTCOMES = { done: 'Done', refused: 'Refused', refusalAccepted: 'Refusal accepted', forced: 'Forced', forceFailed: 'Force failed' } as const;
