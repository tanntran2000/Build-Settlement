import json from '../data/npc-bonds.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcBonds } from '../data/validate.js';

export const NPC_BONDS = deepFreeze(shipped<ReturnType<typeof validateNpcBonds>>(json));
