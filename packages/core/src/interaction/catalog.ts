import json from '../data/npc-interaction.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcInteraction } from '../data/validate.js';

export const NPC_INTERACTION = deepFreeze(shipped<ReturnType<typeof validateNpcInteraction>>(json));
