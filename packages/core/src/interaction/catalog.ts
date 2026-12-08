import json from '../data/npc-interaction.json' with { type: 'json' };
import { deepFreeze, validateNpcInteraction } from '../data/validate.js';

export const NPC_INTERACTION = deepFreeze(validateNpcInteraction(json));
