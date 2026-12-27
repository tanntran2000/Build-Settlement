import json from '../data/npc-wander.json' with { type: 'json' };
import text from '../data/npc-wander-text.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcWander } from '../data/validate.js';
import type { WanderState } from './types.js';

export const NPC_WANDER = deepFreeze(shipped<ReturnType<typeof validateNpcWander>>(json));
export const WANDER_TEXT = deepFreeze(text);
export const emptyWander = (): WanderState => ({ bonus: 0, meeting: null, known: [] });
