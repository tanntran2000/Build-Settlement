import npcPosts from './npc-posts.json' with { type: 'json' };
import npcCamp from './npc-camp.json' with { type: 'json' };
import * as validators from './validate.js';
import validateBuildingsJson from './buildings.json' with { type: 'json' };
import validateLawsJson from './laws.json' with { type: 'json' };
import validateResearchJson from './research.json' with { type: 'json' };
import validateOutsidePlotsJson from './outside-plots.json' with { type: 'json' };
import validateTuningJson from './tuning.json' with { type: 'json' };
import validateItemsJson from './items.json' with { type: 'json' };
import validateRecipesJson from './recipes.json' with { type: 'json' };
import validateNpcLifeJson from './npc-life.json' with { type: 'json' };
import validateNpcAcquisitionJson from './npc-acquisition.json' with { type: 'json' };
import validateNpcGeneratorJson from './npc-generator.json' with { type: 'json' };
import validateNpcInteractionJson from './npc-interaction.json' with { type: 'json' };
import validateNpcBondsJson from './npc-bonds.json' with { type: 'json' };
import validateNpcNtrJson from './npc-ntr.json' with { type: 'json' };
import validateNpcLipstickJson from './npc-lipstick.json' with { type: 'json' };
import validateNpcConditionJson from './npc-condition.json' with { type: 'json' };
import validateNpcWanderJson from './npc-wander.json' with { type: 'json' };

// One registry is used by the build and checked against all validator exports.
export const SHIPPED_CHECKS = {
  validateNpcCamp: { file: 'npc-camp.json', json: npcCamp, check: validators.validateNpcCamp },
  validateNpcPosts: { file: 'npc-posts.json', json: npcPosts, check: validators.validateNpcPosts },
  validateBuildings: { file: 'buildings.json', json: validateBuildingsJson, check: validators.validateBuildings },
  validateLaws: { file: 'laws.json', json: validateLawsJson, check: validators.validateLaws },
  validateResearch: { file: 'research.json', json: validateResearchJson, check: validators.validateResearch },
  validateOutsidePlots: { file: 'outside-plots.json', json: validateOutsidePlotsJson, check: validators.validateOutsidePlots },
  validateTuning: { file: 'tuning.json', json: validateTuningJson, check: validators.validateTuning },
  validateItems: { file: 'items.json', json: validateItemsJson, check: validators.validateItems },
  validateRecipes: { file: 'recipes.json', json: validateRecipesJson, check: validators.validateRecipes },
  validateNpcLife: { file: 'npc-life.json', json: validateNpcLifeJson, check: validators.validateNpcLife },
  validateNpcAcquisition: { file: 'npc-acquisition.json', json: validateNpcAcquisitionJson, check: validators.validateNpcAcquisition },
  validateNpcGenerator: { file: 'npc-generator.json', json: validateNpcGeneratorJson, check: validators.validateNpcGenerator },
  validateNpcInteraction: { file: 'npc-interaction.json', json: validateNpcInteractionJson, check: validators.validateNpcInteraction },
  validateNpcBonds: { file: 'npc-bonds.json', json: validateNpcBondsJson, check: validators.validateNpcBonds },
  validateNpcNtr: { file: 'npc-ntr.json', json: validateNpcNtrJson, check: validators.validateNpcNtr },
  validateNpcLipstick: { file: 'npc-lipstick.json', json: validateNpcLipstickJson, check: validators.validateNpcLipstick },
  validateNpcCondition: { file: 'npc-condition.json', json: validateNpcConditionJson, check: validators.validateNpcCondition },
  validateNpcWander: { file: 'npc-wander.json', json: validateNpcWanderJson, check: validators.validateNpcWander },
};

export function checkShippedData(overrides: Readonly<Record<string, unknown>> = {}): void {
  for (const row of Object.values(SHIPPED_CHECKS)) {
    row.check(Object.hasOwn(overrides, row.file) ? overrides[row.file] : row.json);
  }
}
