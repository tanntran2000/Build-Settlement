import json from '../data/npc-bonds.json' with { type: 'json' };
import { deepFreeze, validateNpcBonds } from '../data/validate.js';

export const NPC_BONDS = deepFreeze(validateNpcBonds(json));
