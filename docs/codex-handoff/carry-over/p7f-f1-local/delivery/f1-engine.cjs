var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// f1-measure-engine.ts
var f1_measure_engine_exports = {};
__export(f1_measure_engine_exports, {
  core: () => src_exports,
  execute: () => executeCharacterLifeCommand,
  persistence: () => src_exports2,
  runGuard: () => runGuard
});
module.exports = __toCommonJS(f1_measure_engine_exports);

// packages/core/src/index.ts
var src_exports = {};
__export(src_exports, {
  ACQUISITION_NAME_SALT_MAX: () => ACQUISITION_NAME_SALT_MAX,
  ACQUISITION_SOURCES: () => ACQUISITION_SOURCES,
  AUCTION_TRIAL: () => AUCTION_TRIAL,
  BASIC_PIECES: () => BASIC_PIECES,
  BUILDS: () => BUILDS,
  CARD_OPTIONS: () => CARD_OPTIONS,
  CARD_TRIAL: () => CARD_TRIAL,
  CHARACTER_LIMITS: () => CHARACTER_LIMITS,
  CRAFT_TRIAL: () => CRAFT_TRIAL,
  CRIME_TRIAL: () => CRIME_TRIAL,
  CRISIS_TRIAL: () => CRISIS_TRIAL,
  CatalogError: () => CatalogError,
  DEFAULT_PLAYER_DRAFT: () => DEFAULT_PLAYER_DRAFT,
  DIFFICULTY_TRIAL: () => DIFFICULTY_TRIAL,
  ESTATE_BUILDINGS: () => ESTATE_BUILDINGS,
  EYE_COLORS: () => EYE_COLORS,
  FACE_FEATURES: () => FACE_FEATURES,
  FACE_SHAPES: () => FACE_SHAPES,
  FURNITURE_REFUSALS: () => FURNITURE_REFUSALS,
  GARRISON_TRIAL: () => GARRISON_TRIAL,
  GEAR_PARTS: () => GEAR_PARTS,
  GOODS_STOCK_RULESET: () => GOODS_STOCK_RULESET,
  GOODS_STOCK_TRIAL: () => GOODS_STOCK_TRIAL,
  HAIR_COLORS: () => HAIR_COLORS,
  HAIR_LENGTHS: () => HAIR_LENGTHS,
  HAIR_STYLES: () => HAIR_STYLES,
  HAIR_TEXTURES: () => HAIR_TEXTURES,
  IMMIGRATION_TRIAL_DEFAULTS: () => IMMIGRATION_TRIAL_DEFAULTS,
  INTERACTION_ACTIONS: () => INTERACTION_ACTIONS,
  ITEM_CATALOG: () => ITEM_CATALOG,
  ITEM_GOAL_IDS: () => ITEM_GOAL_IDS,
  ITEM_STREAM_SALT: () => ITEM_STREAM_SALT,
  ITEM_TRIAL: () => ITEM_TRIAL,
  LAW_CATALOG: () => LAW_CATALOG,
  LAW_IDS: () => LAW_IDS,
  LAW_MESSAGES: () => LAW_MESSAGES,
  LAW_TRIAL: () => LAW_TRIAL,
  LIPSTICK_COLOURS: () => LIPSTICK_COLOURS,
  LIPSTICK_TEXT: () => LIPSTICK_TEXT,
  MANSION_CATALOG: () => MANSION_CATALOG,
  MANSION_ROLES: () => MANSION_ROLES,
  MANSION_ROLE_REFUSALS: () => MANSION_ROLE_REFUSALS,
  MANSION_ROOM_TYPES: () => MANSION_ROOM_TYPES,
  MANSION_STAFF_ROLES: () => MANSION_STAFF_ROLES,
  MANSION_TILE_ID: () => MANSION_TILE_ID,
  NPC_BONDS: () => NPC_BONDS,
  NPC_CONDITION: () => NPC_CONDITION,
  NPC_GENERATOR_CATALOG: () => NPC_GENERATOR_CATALOG,
  NPC_HOBBIES: () => NPC_HOBBIES,
  NPC_INTERACTION: () => NPC_INTERACTION,
  NPC_LIPSTICK: () => NPC_LIPSTICK,
  NPC_MANAGER_BUILDING_TYPES: () => NPC_MANAGER_BUILDING_TYPES,
  NPC_NTR: () => NPC_NTR,
  NPC_ONLY_SLOTS: () => NPC_ONLY_SLOTS,
  NPC_ORIGINS: () => NPC_ORIGINS,
  NPC_POSTS: () => NPC_POSTS,
  NPC_WANDER: () => NPC_WANDER,
  ORDER_TRIAL: () => ORDER_TRIAL,
  OUTFITS: () => OUTFITS,
  OUTSIDE_PLOTS: () => OUTSIDE_PLOTS,
  OUTSIDE_TRIAL: () => OUTSIDE_TRIAL,
  P7A_TRIAL: () => P7A_TRIAL,
  P7B_TRIAL: () => P7B_TRIAL,
  PLACES: () => PLACES,
  PLAYER_APPEARANCE_PRESETS: () => PLAYER_APPEARANCE_PRESETS,
  PLAYER_CHARACTER_ID: () => PLAYER_CHARACTER_ID,
  PLAYER_PROFESSIONS: () => PLAYER_PROFESSIONS,
  PROFESSION_LABELS: () => PROFESSION_LABELS,
  PROFESSION_OUTFITS: () => PROFESSION_OUTFITS,
  PURSE_TRIAL: () => PURSE_TRIAL,
  RECIPES: () => RECIPES,
  REGIONS: () => REGIONS,
  REQUIRED_EMOTIONS: () => REQUIRED_EMOTIONS,
  REQUIRED_NEEDS: () => REQUIRED_NEEDS,
  REQUIRED_RELATIONSHIP: () => REQUIRED_RELATIONSHIP,
  REQUIRED_SKILLS: () => REQUIRED_SKILLS,
  RESEARCH_TOPICS: () => RESEARCH_TOPICS,
  RETAINERS_HALL_TRIAL: () => RETAINERS_HALL_TRIAL,
  RING4_TRIAL: () => RING4_TRIAL,
  ROLE_OUTFITS: () => ROLE_OUTFITS,
  SCENE_OPEN: () => SCENE_OPEN,
  SKIN_TONES: () => SKIN_TONES,
  SOCIAL_RESOURCE_SCALE: () => SOCIAL_RESOURCE_SCALE,
  SOCIETY_BUILDINGS: () => SOCIETY_BUILDINGS,
  SOCIETY_PLOT_IDS: () => SOCIETY_PLOT_IDS,
  SOCIETY_RING4_PLOTS: () => SOCIETY_RING4_PLOTS,
  SOCIETY_RULESET: () => SOCIETY_RULESET,
  SOCIETY_TRIAL: () => SOCIETY_TRIAL,
  SUITE_MOVE_REFUSAL: () => SUITE_MOVE_REFUSAL,
  TILE_TRIAL_BALANCE: () => TILE_TRIAL_BALANCE,
  TRAINING_REFUSALS: () => TRAINING_REFUSALS,
  TRIAL_BUILDINGS: () => TRIAL_BUILDINGS,
  UPBRINGINGS: () => UPBRINGINGS,
  WANDER_TEXT: () => WANDER_TEXT,
  WATCH_HOUSE_MAX_WORKERS: () => WATCH_HOUSE_MAX_WORKERS,
  WEEKLY_RESOURCE_KEYS: () => WEEKLY_RESOURCE_KEYS,
  WORLD_SESSION_CITY_RULESET: () => WORLD_SESSION_CITY_RULESET,
  WORLD_TRAITS: () => WORLD_TRAITS,
  acquisitionEnabled: () => acquisitionEnabled,
  acquisitionNpc: () => acquisitionNpc,
  actionPointsLeft: () => actionPointsLeft,
  actionRoll: () => actionRoll,
  addBody: () => addBody,
  addMark: () => addMark,
  addRecent: () => addRecent,
  addSexExp: () => addSexExp,
  applyDifficulty: () => applyDifficulty,
  applyNpcFurniture: () => applyNpcFurniture,
  applyNpcFurnitureDeltas: () => applyNpcFurnitureDeltas,
  applyWearWeek: () => applyWearWeek,
  arcRoad: () => arcRoad,
  arcStageName: () => arcStageName,
  arcTemplate: () => arcTemplate,
  auctionOpeningMilli: () => auctionOpeningMilli,
  auctionRivals: () => auctionRivals,
  auctionRound: () => auctionRound,
  authorityTarget: () => authorityTarget,
  axisBand: () => axisBand,
  bestRival: () => bestRival,
  bodyFromCounters: () => bodyFromCounters,
  bondBand: () => bondBand,
  boredomWeek: () => boredomWeek,
  buildItemWeekContext: () => buildItemWeekContext,
  buildPostTeams: () => buildPostTeams,
  buildPostWork: () => buildPostWork,
  buildingWorkerCap: () => buildingWorkerCap,
  canForce: () => canForce,
  canMoveToMansionRoom: () => canMoveToMansionRoom,
  canSpendMoney: () => canSpendMoney,
  cardId: () => cardId,
  chance: () => chance,
  chooseNtrRegular: () => chooseNtrRegular,
  cityKey: () => cityKey,
  cityNpcName: () => cityNpcName,
  clampFurnitureStat: () => clampFurnitureStat,
  clearNtrPlanOutsideRoute: () => clearNtrPlanOutsideRoute,
  compileFurniture: () => compileFurniture,
  compileNpcFurniture: () => compileNpcFurniture,
  conditionFromBody: () => conditionFromBody,
  consentChance: () => consentChance,
  createCharacterLifeSession: () => createCharacterLifeSession,
  createDefaultRelationship: () => createDefaultRelationship,
  createItemsState: () => createItemsState,
  createMansionState: () => createMansionState,
  createNamedCharacter: () => createNamedCharacter,
  createNpcInteraction: () => createNpcInteraction,
  createNpcLife: () => createNpcLife,
  createNpcLifeFromDraws: () => createNpcLifeFromDraws,
  createNpcValidationIndex: () => createNpcValidationIndex,
  createNpcWorldSession: () => createNpcWorldSession,
  createOutsideState: () => createOutsideState,
  createPlayerActionLog: () => createPlayerActionLog,
  createPlayerCharacter: () => createPlayerCharacter,
  createPlayerNeeds: () => createPlayerNeeds,
  createPopulationCohort: () => createPopulationCohort,
  createSeededRandom: () => createSeededRandom,
  createSocietyState: () => createSocietyState,
  createWorldSession: () => createWorldSession,
  crimeChancePercent: () => crimeChancePercent,
  crimeRandom: () => crimeRandom,
  crimeSeverity: () => crimeSeverity,
  crimeTarget: () => crimeTarget,
  crisisOptions: () => crisisOptions,
  deepFreeze: () => deepFreeze,
  describeLong: () => describeLong,
  describeShort: () => describeShort,
  difficultyProfile: () => difficultyProfile,
  donationGoldMilli: () => donationGoldMilli,
  drawDrugShelf: () => drawDrugShelf,
  drawItemMarket: () => drawItemMarket,
  drawItemRarity: () => drawItemRarity,
  drawTsundere: () => drawTsundere,
  driftToward: () => driftToward,
  effectiveSkills: () => effectiveSkills,
  emptyAcquisition: () => emptyAcquisition,
  emptyHouseholdReport: () => emptyHouseholdReport,
  emptyNtr: () => emptyNtr,
  emptyWander: () => emptyWander,
  firstInvalidWorldNpcId: () => firstInvalidWorldNpcId,
  forceChance: () => forceChance,
  freePostPlaces: () => freePostPlaces,
  freshCondition: () => freshCondition,
  furnitureBedInUse: () => furnitureBedInUse,
  furnitureDelta: () => furnitureDelta,
  furnitureForNpc: () => furnitureForNpc,
  furniturePlacementRefusal: () => furniturePlacementRefusal,
  furnitureResaleMilli: () => furnitureResaleMilli,
  furnitureSlotsUsed: () => furnitureSlotsUsed,
  garrisonSecurity: () => garrisonSecurity,
  gearPreview: () => gearPreview,
  gearWeek: () => gearWeek,
  gearWeeks: () => gearWeeks,
  generateNpc: () => generateNpc,
  growFurnitureSexExp: () => growFurnitureSexExp,
  harassmentPercent: () => harassmentPercent,
  hasAcquisitionRosterProof: () => hasAcquisitionRosterProof,
  hasRoomFor: () => hasRoomFor,
  hasWanderLogProof: () => hasWanderLogProof,
  hasWeeklyKeys: () => hasWeeklyKeys,
  heightBand: () => heightBand,
  homeBeds: () => homeBeds,
  homeResidents: () => homeResidents,
  homeRobberyChanceBps: () => homeRobberyChanceBps,
  homeRobberyChaseChanceBps: () => homeRobberyChaseChanceBps,
  homeRobberyLossMilli: () => homeRobberyLossMilli,
  homeRobberyRoll: () => homeRobberyRoll,
  homeUpkeepMilli: () => homeUpkeepMilli,
  hornyBand: () => hornyBand,
  husbandPriceMilli: () => husbandPriceMilli,
  idleWatchHouse: () => idleWatchHouse,
  intentFactors: () => intentFactors,
  intentScores: () => intentScores,
  interactionDelta: () => interactionDelta,
  interactionStat: () => interactionStat,
  isAcquisitionReplay: () => isAcquisitionReplay,
  isAcquisitionSource: () => isAcquisitionSource,
  isAcquisitionState: () => isAcquisitionState,
  isAuctionSource: () => isAuctionSource,
  isCanonicalGameState: () => isCanonicalGameState,
  isCharacterLifeSessionState: () => isCharacterLifeSessionState,
  isCharacterProfile: () => isCharacterProfile,
  isClueScene: () => isClueScene,
  isClueSceneRecord: () => isClueSceneRecord,
  isCondom: () => isCondom,
  isCrisisState: () => isCrisisState,
  isGagged: () => isGagged,
  isGarrison: () => isGarrison,
  isGarrisonShape: () => isGarrisonShape,
  isHistoricalHouseholdNpcList: () => isHistoricalHouseholdNpcList,
  isHistoricalNpcHousehold: () => isHistoricalNpcHousehold,
  isHistoricalPlayerCharacter: () => isHistoricalPlayerCharacter,
  isIntimateMansionRole: () => isIntimateMansionRole,
  isItemsState: () => isItemsState,
  isLawsState: () => isLawsState,
  isLipPrints: () => isLipPrints,
  isLipstickColour: () => isLipstickColour,
  isLiveCharacterLifeSessionState: () => isLiveCharacterLifeSessionState,
  isLordRoad: () => isLordRoad,
  isMansionBedForRoom: () => isMansionBedForRoom,
  isMansionFurniture: () => isMansionFurniture,
  isMansionRole: () => isMansionRole,
  isMansionRoomType: () => isMansionRoomType,
  isMansionStaffRole: () => isMansionStaffRole,
  isMansionState: () => isMansionState,
  isMansionStructure: () => isMansionStructure,
  isMarketItem: () => isMarketItem,
  isNamedCharacterRecord: () => isNamedCharacterRecord,
  isNpcArc: () => isNpcArc,
  isNpcBody: () => isNpcBody,
  isNpcBondList: () => isNpcBondList,
  isNpcCondition: () => isNpcCondition,
  isNpcHousehold: () => isNpcHousehold,
  isNpcIntent: () => isNpcIntent,
  isNpcInteraction: () => isNpcInteraction,
  isNpcLife: () => isNpcLife,
  isNpcNtr: () => isNpcNtr,
  isNpcSecret: () => isNpcSecret,
  isNpcWorldSessionState: () => isNpcWorldSessionState,
  isNtrEventPart: () => isNtrEventPart,
  isOpenItemSlot: () => isOpenItemSlot,
  isOrderState: () => isOrderState,
  isOutsideResearch: () => isOutsideResearch,
  isOutsideState: () => isOutsideState,
  isPendingCard: () => isPendingCard,
  isPlayerActionLog: () => isPlayerActionLog,
  isPlayerCharacter: () => isPlayerCharacter,
  isPlayerNeeds: () => isPlayerNeeds,
  isPublic: () => isPublic,
  isRoomLevel: () => isRoomLevel,
  isSkillKey: () => isSkillKey,
  isSocietyState: () => isSocietyState,
  isTileTrialPlanningState: () => isTileTrialPlanningState,
  isTileTrialState: () => isTileTrialState,
  isWanderRecord: () => isWanderRecord,
  isWanderState: () => isWanderState,
  isWearable: () => isWearable,
  isWorldNpcList: () => isWorldNpcList,
  isWorldNpcRecord: () => isWorldNpcRecord,
  isWorldSessionState: () => isWorldSessionState,
  itemRandom: () => itemRandom,
  joinNpc: () => joinNpc,
  lawTerms: () => lawTerms,
  lawVoteWeights: () => lawVoteWeights,
  leavePrint: () => leavePrint,
  levyDueMilli: () => levyDueMilli,
  levySatisfactionCost: () => levySatisfactionCost,
  lipsState: () => lipsState,
  lipstickColour: () => lipstickColour,
  lordTraitTier: () => lordTraitTier,
  lustRequirement: () => lustRequirement,
  managerSlotTileIds: () => managerSlotTileIds,
  mansionLevel: () => mansionLevel,
  mansionPlanningEffects: () => mansionPlanningEffects,
  mansionRecruitment: () => mansionRecruitment,
  mansionResidentRole: () => mansionResidentRole,
  mansionResidents: () => mansionResidents,
  mansionRoleRefusal: () => mansionRoleRefusal,
  mansionRoomUpkeepMilli: () => mansionRoomUpkeepMilli,
  mansionTerms: () => mansionTerms,
  mansionUpkeepFunded: () => mansionUpkeepFunded,
  marketNpcName: () => marketNpcName,
  meanWear: () => meanWear,
  meetPercent: () => meetPercent,
  mixSeed: () => mixSeed,
  needsWeek: () => needsWeek,
  nextGate: () => nextGate,
  npcAge: () => npcAge,
  npcAgeTitle: () => npcAgeTitle,
  npcBeds: () => npcBeds,
  npcCityPostActive: () => npcCityPostActive,
  npcLevel: () => npcLevel,
  npcLifeRandom: () => npcLifeRandom,
  npcOutfit: () => npcOutfit,
  npcScent: () => npcScent,
  npcSellMilli: () => npcSellMilli,
  npcSkills: () => npcSkills,
  npcTrainingSkill: () => npcTrainingSkill,
  npcValueMilli: () => npcValueMilli,
  ntrPostAbsent: () => ntrPostAbsent,
  ntrPostSkills: () => ntrPostSkills,
  ntrTier: () => ntrTier,
  ntrVenues: () => ntrVenues,
  onRoute: () => onRoute,
  orderBand: () => orderBand,
  outfitWeek: () => outfitWeek,
  outsidePlot: () => outsidePlot,
  outsideProvenance: () => outsideProvenance,
  placeOpen: () => placeOpen,
  planChancePercent: () => planChancePercent,
  planNtrEvent: () => planNtrEvent,
  playerRaise: () => playerRaise,
  postPlaces: () => postPlaces,
  previewLawVote: () => previewLawVote,
  profileRows: () => profileRows,
  recipeOutputTier: () => recipeOutputTier,
  returnEquippedToStorage: () => returnEquippedToStorage,
  returnItems: () => returnItems,
  roleContractEnded: () => roleContractEnded,
  roomBeds: () => roomBeds,
  roomOccupancy: () => roomOccupancy,
  safeAmountMilli: () => safeAmountMilli,
  sceneEligible: () => sceneEligible,
  sceneOpen: () => sceneOpen,
  secretFor: () => secretFor,
  securityTarget: () => securityTarget,
  settlePostLeads: () => settlePostLeads,
  societyPlot: () => societyPlot,
  societyPopulation: () => societyPopulation,
  societySoldiers: () => societySoldiers,
  societyStaff: () => societyStaff,
  soldierTiles: () => soldierTiles,
  standingAuthorityTerm: () => standingAuthorityTerm,
  stressPenalty: () => stressPenalty,
  styleScore: () => styleScore,
  summarizeOutside: () => summarizeOutside,
  takeOffItems: () => takeOffItems,
  takeOffPercent: () => takeOffPercent,
  teamBonus: () => teamBonus,
  townHallOperating: () => townHallOperating,
  trainingCandidateRefusal: () => trainingCandidateRefusal,
  trainingCount: () => trainingCount,
  trainingLimit: () => trainingLimit,
  trainingRefusal: () => trainingRefusal,
  trainingYard: () => trainingYard,
  treatPart: () => treatPart,
  trialBuilding: () => trialBuilding,
  trimGarrison: () => trimGarrison,
  truthPercent: () => truthPercent,
  tsundereNotice: () => tsundereNotice,
  underwear: () => underwear,
  validTrainingCount: () => validTrainingCount,
  validateMansionCatalog: () => validateMansionCatalog,
  validateNpcBonds: () => validateNpcBonds,
  validateNpcCondition: () => validateNpcCondition,
  validateNpcGenerator: () => validateNpcGenerator,
  validateNpcInteraction: () => validateNpcInteraction,
  validateNpcNtr: () => validateNpcNtr,
  validateNpcPosts: () => validateNpcPosts,
  validateNpcWander: () => validateNpcWander,
  validatePlayerDraft: () => validatePlayerDraft,
  visitChance: () => visitChance,
  visitsLeft: () => visitsLeft,
  wanderNpc: () => wanderNpc,
  wearLevel: () => wearLevel,
  weeklyWorkforceMilli: () => weeklyWorkforceMilli,
  wornGear: () => wornGear,
  wornLipstick: () => wornLipstick,
  wornOutfitPhrase: () => wornOutfitPhrase
});

// packages/core/src/domain/population.ts
var VALID_SOCIAL_CLASSES = [
  "lower",
  "common",
  "skilled",
  "administrative",
  "elite"
];
function createPopulationCohort(params) {
  if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
    throw new Error("Cohort ID must be a non-empty string");
  }
  if (!params.socialClass || typeof params.socialClass !== "string" || !VALID_SOCIAL_CLASSES.includes(params.socialClass)) {
    throw new Error("Cohort socialClass is invalid. Must be one of: lower, common, skilled, administrative, elite");
  }
  if (!Number.isInteger(params.count) || params.count < 0) {
    throw new Error(`Invalid cohort count: ${params.count}. Must be non-negative integer.`);
  }
  const checkRange2 = (val, name2) => {
    if (!Number.isFinite(val) || val < 0 || val > 100) {
      throw new Error(`Cohort ${name2} must be finite number in [0, 100], received: ${val}`);
    }
  };
  checkRange2(params.averageHealth, "averageHealth");
  checkRange2(params.morale, "morale");
  checkRange2(params.productivity, "productivity");
  checkRange2(params.resentment, "resentment");
  checkRange2(params.loyalty, "loyalty");
  return { ...params };
}

// packages/core/src/domain/canonical-state.ts
var WEEKLY_RESOURCE_KEYS = ["gold", "wheat", "food", "wood", "iron"];
function isDataRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && Reflect.ownKeys(value).every((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return typeof key === "string" && descriptor.enumerable && "value" in descriptor;
  });
}
function hasWeeklyKeys(value, keys2, ordered = false) {
  try {
    return isDataRecord(value) && Reflect.ownKeys(value).length === keys2.length && keys2.every((key) => Object.hasOwn(value, key)) && (!ordered || Object.keys(value).every((key, index) => key === keys2[index]));
  } catch {
    return false;
  }
}
var nonempty = (value) => typeof value === "string" && value.trim().length > 0;
var oneOf = (value, values) => typeof value === "string" && values.includes(value);
var COHORT_KEYS = ["id", "occupation", "socialClass", "legalStatus", "count", "averageHealth", "morale", "productivity", "resentment", "loyalty", "livingStandard"];
function isCanonicalGameState(value) {
  try {
    if (!hasWeeklyKeys(value, ["week", "worldMetadata", "settlements", "activeSettlementId"]) || !Number.isSafeInteger(value.week) || value.week < 1 || !hasWeeklyKeys(value.worldMetadata, ["worldSeed", "gameVersion"]) || !Number.isSafeInteger(value.worldMetadata.worldSeed) || !nonempty(value.worldMetadata.gameVersion) || !isDataRecord(value.settlements) || !(value.activeSettlementId === null || nonempty(value.activeSettlementId))) return false;
    let activeId = null;
    for (const [key, settlement] of Object.entries(value.settlements)) {
      if (!hasWeeklyKeys(settlement, ["id", "name", "status", "inventory", "cohorts", "foodProcessorOperational"]) || typeof settlement.foodProcessorOperational !== "boolean" || !nonempty(settlement.id) || key !== settlement.id || !nonempty(settlement.name) || !oneOf(settlement.status, ["unexplored", "discovered", "active", "handoff", "legacy"]) || !hasWeeklyKeys(settlement.inventory, WEEKLY_RESOURCE_KEYS) || !Array.isArray(settlement.cohorts)) return false;
      const inventory = settlement.inventory;
      if (!WEEKLY_RESOURCE_KEYS.every((resource) => Number.isSafeInteger(inventory[resource]) && inventory[resource] >= 0)) return false;
      const cohortIds = /* @__PURE__ */ new Set();
      if (Reflect.ownKeys(settlement.cohorts).length !== settlement.cohorts.length + 1) return false;
      for (let index = 0; index < settlement.cohorts.length; index++) {
        const descriptor = Object.getOwnPropertyDescriptor(settlement.cohorts, String(index));
        if (!descriptor || !descriptor.enumerable || !("value" in descriptor)) return false;
        const cohort = descriptor.value;
        if (!hasWeeklyKeys(cohort, COHORT_KEYS) || !nonempty(cohort.id) || cohortIds.has(cohort.id) || !Number.isSafeInteger(cohort.count) || cohort.count < 0 || !oneOf(cohort.occupation, ["unassigned", "worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor", "governor"]) || !oneOf(cohort.legalStatus, ["citizen", "free_resident", "contract_bound", "enslaved", "prisoner", "outsider"]) || !oneOf(cohort.livingStandard, ["starvation", "bare_survival", "decent", "comfortable", "luxurious"])) return false;
        createPopulationCohort(cohort);
        cohortIds.add(cohort.id);
      }
      if (settlement.status === "active") {
        if (activeId !== null) return false;
        activeId = settlement.id;
      }
    }
    return value.activeSettlementId === activeId;
  } catch {
    return false;
  }
}

// packages/core/src/data/npc-ntr.json
var npc_ntr_default = {
  marker: "TRIAL",
  gate: {
    bondMin: 40
  },
  tiers: {
    curious: 25,
    willing: 50,
    corrupted: 75
  },
  coreSharePercent: 25,
  settlePerWeek: 2,
  neglectThresholds: {
    veryClose: [
      80,
      4
    ],
    close: [
      60,
      6
    ],
    warm: [
      40,
      10
    ]
  },
  plan: {
    tierPercent: {
      pure: 10,
      curious: 20,
      willing: 30,
      corrupted: 45
    },
    perNeglectWeekPercent: 3,
    corruptionDivisor: 10,
    arousalDivisor: 20,
    capPercent: 70,
    encounterPercent: {
      pure: 0,
      curious: 50,
      willing: 70,
      corrupted: 85
    },
    laneWeightBonus: 10
  },
  regulars: {
    max: 3,
    familiarFace: {
      basePercent: 10,
      liveDivisor: 4,
      postBonusPercent: 15,
      capPercent: 60
    },
    classWeights: {
      tavern: {
        merchants: 3,
        luminaries: 3,
        free: 1,
        makers: 1,
        bound: 1
      },
      brothel: {
        makers: 3,
        bound: 3,
        free: 1,
        merchants: 1,
        luminaries: 1
      },
      slum: {
        makers: 3,
        bound: 3,
        free: 1,
        merchants: 1,
        luminaries: 1
      }
    },
    postClassWeights: {
      farm: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      processor: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      logging: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      mine: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      workshop: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      "town-hall": {
        merchants: 1,
        luminaries: 0,
        free: 0,
        makers: 0,
        bound: 0
      },
      "town-market": {
        merchants: 1,
        luminaries: 0,
        free: 0,
        makers: 0,
        bound: 0
      },
      quarry: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "sheep-pasture": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "herb-garden": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      weaver: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      "watch-house": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "military-barracks": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      smithy: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      hospital: {
        merchants: 0,
        luminaries: 1,
        free: 0,
        makers: 0,
        bound: 0
      },
      "drug-store": {
        merchants: 1,
        luminaries: 1,
        free: 1,
        makers: 3,
        bound: 3
      }
    },
    names: [
      "Aldric",
      "Bram",
      "Corwin",
      "Dagny",
      "Edric",
      "Fenn",
      "Garrett",
      "Halvard",
      "Ivo",
      "Jory",
      "Kester",
      "Lorne",
      "Merrick",
      "Niall",
      "Osric",
      "Pell",
      "Quill",
      "Roald",
      "Sten",
      "Tobin"
    ]
  },
  intervene: {
    basePercent: 70,
    perTierPercent: 15,
    trustDivisor: 5,
    clamp: [
      10,
      90
    ],
    successLive: -5
  },
  outcomes: {
    harassment: {
      live: 4,
      neglectLive: 2,
      pureStress: 3,
      arousal: 10
    },
    encounter: {
      live: 6,
      sexExp: [
        5,
        10
      ],
      lightShame: 5,
      darkCorruption: 1,
      cityCorruptionCapPerWeek: 3
    }
  },
  tierBehaviour: {
    curious: {
      consent: -5,
      affectionPerWeek: -1,
      respectPerWeek: 0
    },
    willing: {
      consent: -10,
      affectionPerWeek: -1,
      respectPerWeek: 0,
      jealousyPercent: 50
    },
    corrupted: {
      consent: -20,
      refusePercent: 25,
      affectionPerWeek: -2,
      respectPerWeek: -1,
      skipPercent: 25
    }
  },
  letGo: {
    skipPercent: 35,
    distractedBonusPercent: 70
  },
  style: {
    publicMin: 50,
    preference: {
      novelty: 15,
      roleplay: 10,
      privacy: -20,
      tenderness: -10
    },
    flaw: {
      proud: -10,
      impatient: 5,
      greedy: 5,
      jealous: 0,
      lazy: 0
    },
    coverPercent: 20,
    showOff: {
      joy: 10,
      stress: -10
    }
  },
  gossip: {
    closenessMin: 60,
    percent: 25
  },
  pleas: [
    10,
    7,
    5,
    3
  ],
  confrontationsMax: 5,
  venues: [
    "tavern",
    "brothel",
    "slum"
  ],
  body: {
    parts: {
      hand: [
        "handjob"
      ],
      mouth: [
        "kissing",
        "oral",
        "swallow"
      ],
      breast: [
        "groped",
        "breastPlay"
      ],
      vagina: [
        "groped",
        "fingering",
        "sex",
        "creampie"
      ],
      ass: [
        "groped",
        "anal"
      ]
    },
    intimacyAct: {
      hand: "handjob",
      mouth: "oral",
      breast: "breastPlay",
      vagina: "sex",
      ass: "anal"
    },
    harassmentParts: {
      mouth: "kissing",
      breast: "groped",
      vagina: "groped",
      ass: "groped"
    },
    extras: {
      mouth: [
        "swallow",
        30
      ],
      vagina: [
        "creampie",
        30
      ]
    },
    labels: {
      handjob: "Handjob",
      kissing: "Kissing",
      oral: "Oral",
      swallow: "Swallow",
      groped: "Groped",
      breastPlay: "Breast play",
      fingering: "Fingering",
      sex: "Sex",
      creampie: "Creampie",
      anal: "Anal",
      earlier: "Earlier"
    }
  },
  text: {
    warning: {
      harassment: "Someone keeps lingering near {name} at the {venue}.",
      encounter: "{name} seems restless about the {venue}."
    },
    excuse: [
      "{name} said she was helping at the {venue} late.",
      "{name} said she lost track of time.",
      "{name} said a friend needed her."
    ],
    event: {
      harassment: "A man bothered {name} at the {venue}.",
      encounter: "{name} spent the night with {man} at the {venue}."
    },
    tierUp: {
      curious: '{name}: "Some of the men here look at me differently now."',
      willing: `{name}: "I don't need you to wait up for me."`,
      corrupted: '{name}: "You were never there. They were."'
    },
    stranger: "a stranger",
    unidentifiedMan: "a man",
    confrontation: "{name} has an unanswered confrontation.",
    letGo: "{name} is no longer yours to keep. She goes where she likes.",
    peeked: "You watched through {spot}.",
    caught: "{name} saw you watching.",
    view: {
      shadow: "Only shadows moved behind {spot}.",
      blur: "Two shapes, blurred through {spot}.",
      both: "You saw {name} and {man} clearly.",
      him: "You saw {man} clearly, and part of {name}.",
      her: "You saw {name} clearly; the man stayed half hidden."
    }
  },
  peek: {
    caughtPercent: 15,
    caughtMax: 3,
    coverPerCatchPercent: 10,
    stylePerCatch: 10,
    spots: {
      post: "a gap in the storeroom door",
      tavern: "the back room",
      brothel: "the wagon behind the Brothel",
      slum: "a boarded window in the alley"
    },
    clearPercent: 50,
    views: {
      shadow: {
        clear: false,
        identifies: false,
        playerArousal: 5
      },
      blur: {
        clear: false,
        identifies: false,
        playerArousal: 10
      },
      both: {
        clear: true,
        identifies: true,
        playerArousal: 15
      },
      him: {
        clear: true,
        identifies: true,
        playerArousal: 10
      },
      her: {
        clear: true,
        identifies: false,
        playerArousal: 15
      }
    },
    spotCover: {
      post: "shadow",
      tavern: "blur",
      brothel: "blur",
      slum: "shadow"
    }
  }
};

// packages/core/src/data/freeze.ts
function deepFreeze(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}
var CatalogError = class extends Error {
  constructor(ref, field2, rule) {
    super(`${ref}.${field2}: ${rule}`);
    this.ref = ref;
    this.name = "CatalogError";
  }
};
function shipped(json) {
  return json;
}

// packages/core/src/ntr/catalog.ts
var NPC_NTR = deepFreeze(shipped(npc_ntr_default));

// packages/core/src/world/arrays.ts
function readDenseArray(value) {
  try {
    if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype) return null;
    const length = Object.getOwnPropertyDescriptor(value, "length")?.value;
    if (!Number.isSafeInteger(length) || length < 0 || Reflect.ownKeys(value).length !== length + 1) return null;
    const result = [];
    for (let i = 0; i < length; i++) {
      const entry = Object.getOwnPropertyDescriptor(value, String(i));
      if (!entry?.enumerable || !("value" in entry)) return null;
      result.push(entry.value);
    }
    return result;
  } catch {
    return null;
  }
}

// packages/core/src/data/npc-lipstick.json
var npc_lipstick_default = {
  marker: "TRIAL",
  colours: {
    lychee: { closeness: 1, live: 1 },
    cherry: { dateConsent: 5, harassmentPercent: 5 },
    strawberry: { affection: 1, weeks: 2 },
    peach: { stress: -2, printWeeks: 2 },
    grape: { lust: 1, lightStress: 2 },
    blackberry: { obedience: 1, affection: -1 }
  },
  weeks: 4,
  printWeeks: 1,
  printsMax: 6,
  regions: { date: ["cheek", "hand", "neck"], intimacy: ["neck", "chest", "belly"] },
  tsundere: { percent: 15, consent: -5, resentment: 2, attraction: 1, affection: 1 },
  scene: {
    enabled: true,
    cooldownWeeks: 4,
    doorPercent: 50,
    awayPercent: { curious: 10, willing: 20, corrupted: 35 },
    kissingPercent: 70,
    awayLive: 3,
    silentLive: 2,
    excuseTrust: -3,
    truth: { base: 30, trustDivisor: 2, cap: 90, smeared: 10, forgotten: 20 },
    smeared: { atMind0: 75, atMind100: 15 },
    forgottenPercent: 25
  }
};

// packages/core/src/data/npc-life.json
var npc_life_default = {
  origins: {
    frontier: {
      name: "Frontier",
      summary: "Raised in a frontier settlement."
    },
    port_town: {
      name: "Port Town",
      summary: "Raised in a coastal trading town."
    },
    farming_village: {
      name: "Farming Village",
      summary: "Raised in a farming community."
    },
    workshop_district: {
      name: "Workshop District",
      summary: "Raised among craft workshops."
    },
    scholar_district: {
      name: "Scholar District",
      summary: "Raised in a community of scholars."
    },
    caravan: {
      name: "Caravan",
      summary: "Raised along established trade routes."
    }
  },
  hobbies: {
    reading: {
      name: "Reading"
    },
    gardening: {
      name: "Gardening"
    },
    cooking: {
      name: "Cooking"
    },
    music: {
      name: "Music"
    },
    walking: {
      name: "Walking"
    },
    sewing: {
      name: "Sewing"
    },
    board_games: {
      name: "Board Games"
    },
    stargazing: {
      name: "Stargazing"
    }
  },
  P7A_TRIAL: {
    marker: "TRIAL",
    lustBase: [
      20,
      40
    ],
    beauty: [
      40,
      80
    ],
    stressWork: 4,
    stressRest: 5,
    stressHalveAuthority: 70,
    stressHalveAffection: 70,
    stressResume: 80,
    arousalDivisor: 10,
    weeksPerYear: 40,
    recentCap: 20,
    sexExpCaps: {
      novice: 100,
      professional: 200,
      expert: 300
    }
  }
};

// packages/core/src/world/random.ts
function createSeededRandom(seed) {
  let state = seed;
  return () => {
    state = state + 1831565813 | 0;
    let word2 = Math.imul(state ^ state >>> 15, state | 1);
    word2 ^= word2 + Math.imul(word2 ^ word2 >>> 7, word2 | 61);
    return ((word2 ^ word2 >>> 14) >>> 0) / 4294967296;
  };
}

// packages/core/src/world/npc-life.ts
var catalog = deepFreeze(shipped(npc_life_default));
var NPC_ORIGINS = catalog.origins;
var NPC_HOBBIES = catalog.hobbies;
var P7A_TRIAL = catalog.P7A_TRIAL;
var PARTS = ["hand", "mouth", "breast", "vagina", "ass"];
var LIFE_KEYS = ["mind", "lust", "lustBase", "arousal", "stress", "beauty", "birthWeek", "origin", "hobbies", "working", "sexExp", "history"];
var count = (v) => Number.isSafeInteger(v) && v >= 0;
var stat = (v) => count(v) && v <= 100;
var text = (v) => typeof v === "string" && v.length > 0 && v.trim() === v;
var known = (catalog5, id4) => typeof id4 === "string" && Object.hasOwn(catalog5, id4);
function npcLifeRandom(seed, salt2) {
  let hash = 2166136261;
  for (let i = 0; i < salt2.length; i++) hash = Math.imul(hash ^ salt2.charCodeAt(i), 16777619) >>> 0;
  return createSeededRandom((seed ^ hash ^ 1313885233) >>> 0);
}
function addSexExp(life, part, gain2) {
  const entry = life.sexExp[part], levels = ["novice", "professional", "expert"];
  entry.exp += gain2;
  while (entry.level !== "expert" && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
    entry.level = levels[levels.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
}
function createNpcLife(seed, npcId, age) {
  const random = npcLifeRandom(seed, npcId);
  const range = ([min2, max]) => min2 + Math.floor(random() * (max - min2 + 1));
  const lustBase = range(P7A_TRIAL.lustBase), beauty = range(P7A_TRIAL.beauty);
  const origins = Object.keys(NPC_ORIGINS), hobbies = Object.keys(NPC_HOBBIES);
  const origin = origins[Math.floor(random() * origins.length)];
  const first = hobbies.splice(Math.floor(random() * hobbies.length), 1)[0];
  const second = hobbies[Math.floor(random() * hobbies.length)];
  return createNpcLifeFromDraws({
    mind: 50,
    lustBase,
    beauty,
    birthWeek: 1 - age * P7A_TRIAL.weeksPerYear,
    origin,
    hobbies: [first, second]
  });
}
function createNpcLifeFromDraws({ mind, lustBase, beauty, birthWeek, origin, hobbies }) {
  return {
    mind,
    lust: lustBase,
    lustBase,
    arousal: 0,
    stress: 0,
    beauty,
    birthWeek,
    origin,
    hobbies,
    working: true,
    sexExp: { hand: { level: "novice", exp: 0 }, mouth: { level: "novice", exp: 0 }, breast: { level: "novice", exp: 0 }, vagina: { level: "novice", exp: 0 }, ass: { level: "novice", exp: 0 } },
    history: { counters: {}, recent: [] }
  };
}
function isNpcLife(raw) {
  try {
    if (!hasWeeklyKeys(raw, LIFE_KEYS) || !["mind", "lust", "lustBase", "arousal", "stress", "beauty"].every((k) => stat(raw[k])) || !Number.isSafeInteger(raw.birthWeek) || !known(NPC_ORIGINS, raw.origin) || typeof raw.working !== "boolean") return false;
    const hobbies = readDenseArray(raw.hobbies);
    if (!hobbies || hobbies.length !== 2 || !hobbies.every((id4) => known(NPC_HOBBIES, id4)) || hobbies[0] === hobbies[1]) return false;
    const exp = raw.sexExp;
    if (!hasWeeklyKeys(exp, PARTS)) return false;
    for (const part of PARTS) {
      const value = exp[part];
      if (!hasWeeklyKeys(value, ["level", "exp"]) || !known(P7A_TRIAL.sexExpCaps, value.level) || !count(value.exp) || value.exp > P7A_TRIAL.sexExpCaps[value.level]) return false;
    }
    const history2 = raw.history;
    if (!hasWeeklyKeys(history2, ["counters", "recent"]) || !history2.counters || typeof history2.counters !== "object" || !hasWeeklyKeys(history2.counters, Object.keys(history2.counters)) || !Object.values(history2.counters).every(count)) return false;
    const recent = readDenseArray(history2.recent);
    return !!recent && recent.length <= P7A_TRIAL.recentCap && recent.every((event) => hasWeeklyKeys(event, ["week", "kind"]) && count(event.week) && event.week >= 1 && text(event.kind));
  } catch {
    return false;
  }
}
function addRecent(life, week, kind3, openWeek = week) {
  const recent = [...life.history.recent, { week, kind: kind3 }];
  if (recent.length > P7A_TRIAL.recentCap) recent.splice(recent[0].week === openWeek && recent[0].kind.startsWith("Read the ") ? 1 : 0, 1);
  life.history.recent = recent;
}
function npcAge(life, week) {
  return Math.floor((week - life.birthWeek) / P7A_TRIAL.weeksPerYear);
}
function npcAgeTitle(age) {
  return age < 30 ? "Young Adult" : age < 50 ? "Mature" : "Granny";
}

// packages/core/src/lipstick/types.ts
var LIPSTICK_COLOURS = ["lychee", "cherry", "strawberry", "peach", "grape", "blackberry"];

// packages/core/src/lipstick/catalog.ts
var NPC_LIPSTICK = deepFreeze(shipped(npc_lipstick_default));
function lipstickColour(defId) {
  return LIPSTICK_COLOURS.find((colour) => defId === colour + "-lipstick") ?? null;
}
function drawTsundere(seed, npcId) {
  return npcLifeRandom(seed, "tsundere:" + npcId)() * 100 < NPC_LIPSTICK.tsundere.percent;
}

// packages/core/src/lipstick/invariants.ts
var count2 = (value) => Number.isSafeInteger(value) && value >= 0;
var text2 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var known2 = (value, values) => typeof value === "string" && values.includes(value);
var isLipstickColour = (value) => known2(value, LIPSTICK_COLOURS);
function isLipPrints(raw, week, regions) {
  try {
    const prints = readDenseArray(raw);
    return count2(week) && week > 0 && prints !== null && prints.length <= NPC_LIPSTICK.printsMax && prints.every((print) => hasWeeklyKeys(print, ["from", "name", "colour", "region", "untilWeek"]) && text2(print.from) && text2(print.name) && isLipstickColour(print.colour) && known2(print.region, regions) && count2(print.untilWeek) && print.untilWeek >= week && print.untilWeek - week < (print.colour === "peach" ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks));
  } catch {
    return false;
  }
}
function isClueSceneRecord(raw, week) {
  try {
    if (raw === null) return true;
    if (!count2(week) || week < 1 || !hasWeeklyKeys(raw, ["npcId", "kind", "laneId", "week", "mood", "colour", "lips", "act", "answer", "view"]) || !text2(raw.npcId) || !known2(raw.kind, ["door", "away"]) || !known2(raw.laneId, ["strangers", "r1", "r2", "r3"]) || !count2(raw.week) || raw.week < 1 || raw.week !== (raw.kind === "door" ? week - 1 : week) || !known2(raw.mood, ["light", "middle", "dark"]) || !(raw.colour === null || isLipstickColour(raw.colour)) || !(raw.colour === null ? raw.lips === null : known2(raw.lips, ["smeared", "forgotten", "untouched"])) || !(raw.kind === "door" ? raw.act === null : known2(raw.act, ["kissing", "oral"])) || !(raw.answer === null || known2(raw.answer, ["truth", "excuse", "silent", "followed", "noticed"]))) return false;
    return raw.answer === "followed" || raw.answer === "noticed" ? typeof raw.view === "string" && Object.hasOwn(NPC_NTR.peek.views, raw.view) : raw.view === null;
  } catch {
    return false;
  }
}
function isClueScene(raw, session) {
  try {
    if (!isClueSceneRecord(raw, session.city.world.week)) return false;
    if (raw === null || raw.answer !== null) return true;
    const npc = session.npcs.find((npc2) => npc2.character.id === raw.npcId);
    return !!npc && npc.ntr.lanes.some((lane) => lane.id === raw.laneId);
  } catch {
    return false;
  }
}

// packages/core/src/domain/relationship.ts
function createDefaultRelationship() {
  return {
    trust: 30,
    affection: 20,
    attraction: 10,
    respect: 30,
    fear: 10,
    resentment: 0,
    dependency: 20,
    familiarity: 10
  };
}

// packages/core/src/domain/character.ts
function checkRange(val, name2) {
  if (!Number.isFinite(val) || val < 0 || val > 100) {
    throw new Error(`Character ${name2} must be a finite number in [0, 100], received: ${val}`);
  }
}
function createNamedCharacter(params) {
  if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
    throw new Error("Character ID must be a non-empty string");
  }
  if (!params.name || typeof params.name !== "string" || params.name.trim() === "") {
    throw new Error("Character name must be a non-empty string");
  }
  const age = params.age ?? 22;
  if (!Number.isInteger(age) || age < 0) {
    throw new Error(`Character age must be a non-negative integer, received: ${age}`);
  }
  const health = params.health ?? 100;
  checkRange(health, "health");
  const defaultNeeds = {
    safety: 70,
    nutrition: 80,
    autonomy: 60,
    recognition: 50,
    intimacy: 40,
    purpose: 50
  };
  const needs = params.needs ? { ...params.needs } : defaultNeeds;
  for (const [k, v] of Object.entries(needs)) {
    checkRange(v, `needs.${k}`);
  }
  const defaultEmotions = {
    joy: 50,
    fear: 10,
    anger: 0,
    sadness: 10,
    shame: 0,
    jealousy: 0,
    hope: 70,
    stress: 20
  };
  const emotions = params.emotions ? { ...params.emotions } : defaultEmotions;
  for (const [k, v] of Object.entries(emotions)) {
    checkRange(v, `emotions.${k}`);
  }
  const defaultSkills = {
    management: 30,
    technical: 30,
    medical: 20,
    combat: 20,
    negotiation: 30
  };
  const skills2 = params.skills ? { ...params.skills } : defaultSkills;
  for (const [k, v] of Object.entries(skills2)) {
    checkRange(v, `skills.${k}`);
  }
  const relInput = params.relationshipToPlayer ?? createDefaultRelationship();
  const relationshipToPlayer = { ...relInput };
  for (const [k, v] of Object.entries(relationshipToPlayer)) {
    checkRange(v, `relationshipToPlayer.${k}`);
  }
  const memories = params.memories ? params.memories.map((m) => ({ ...m, tags: [...m.tags || []] })) : [];
  return {
    id: params.id.trim(),
    name: params.name.trim(),
    gender: params.gender ?? "female",
    age,
    occupation: params.occupation ?? "unassigned",
    socialClass: params.socialClass ?? "common",
    legalStatus: params.legalStatus ?? "citizen",
    needs,
    emotions,
    relationshipToPlayer,
    memories,
    skills: skills2,
    health
  };
}

// packages/core/src/domain/gamestate.ts
var REQUIRED_NEEDS = [
  "safety",
  "nutrition",
  "autonomy",
  "recognition",
  "intimacy",
  "purpose"
];
var REQUIRED_EMOTIONS = [
  "joy",
  "fear",
  "anger",
  "sadness",
  "shame",
  "jealousy",
  "hope",
  "stress"
];
var REQUIRED_SKILLS = [
  "management",
  "technical",
  "medical",
  "combat",
  "negotiation"
];
var REQUIRED_RELATIONSHIP = [
  "trust",
  "affection",
  "attraction",
  "respect",
  "fear",
  "resentment",
  "dependency",
  "familiarity"
];

// packages/core/src/social/profile.ts
var SOCIAL_RESOURCE_SCALE = 1e3;
var INITIAL_BALANCE_PROFILE = {
  servile: {
    laborMultiplierMilli: 2e3,
    purchaseDemandMultiplierMilli: 1e3,
    lifestyleFoodMultiplierMilli: 500
  },
  lower: {
    laborMultiplierMilli: 1500,
    purchaseDemandMultiplierMilli: 1e3,
    lifestyleFoodMultiplierMilli: 1e3
  },
  middle: {
    laborMultiplierMilli: 1e3,
    purchaseDemandMultiplierMilli: 1500,
    lifestyleFoodMultiplierMilli: 1e3
  },
  upper: {
    laborMultiplierMilli: 0,
    purchaseDemandMultiplierMilli: 2e3,
    lifestyleFoodMultiplierMilli: 2e3
  }
};

// packages/core/src/social/calculator.ts
function calculatePopulationBlocks(headcount2) {
  return headcount2 / 100;
}
function resolveEconomicProfile(cohort) {
  if (cohort.legalStatus === "enslaved") {
    return "servile";
  }
  switch (cohort.socialClass) {
    case "lower":
      return "lower";
    case "common":
    case "skilled":
      return "middle";
    case "administrative":
    case "elite":
      return "upper";
    default: {
      const _exhaustive = cohort.socialClass;
      return _exhaustive;
    }
  }
}
function createEmptySnapshot() {
  return {
    headcount: 0,
    populationBlocks: 0,
    laborCapacityMilli: 0,
    purchaseDemandCapacityMilli: 0,
    survivalFoodNeedMilli: 0,
    lifestyleFoodDemandMilli: 0
  };
}
function nonNegativeInteger(value, name2) {
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0) {
    throw new RangeError(`${name2} must be a finite non-negative integer.`);
  }
  return BigInt(value);
}
function addSafeInteger(total, value) {
  const result = BigInt(total) + value;
  if (result > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError("Social resource result exceeds the safe integer range.");
  }
  return Number(result);
}
function calculateSocialResourceBreakdown(cohorts, profileMap) {
  const breakdown = {
    servile: createEmptySnapshot(),
    lower: createEmptySnapshot(),
    middle: createEmptySnapshot(),
    upper: createEmptySnapshot(),
    total: createEmptySnapshot()
  };
  for (const cohort of cohorts) {
    const key = resolveEconomicProfile(cohort);
    const profile = profileMap[key];
    const target = breakdown[key];
    const count16 = nonNegativeInteger(cohort.count, "count");
    const labor = nonNegativeInteger(profile.laborMultiplierMilli, "laborMultiplierMilli");
    const purchase = nonNegativeInteger(profile.purchaseDemandMultiplierMilli, "purchaseDemandMultiplierMilli");
    const lifestyle = nonNegativeInteger(profile.lifestyleFoodMultiplierMilli, "lifestyleFoodMultiplierMilli");
    target.headcount = addSafeInteger(target.headcount, count16);
    target.laborCapacityMilli = addSafeInteger(target.laborCapacityMilli, key === "upper" ? 0n : count16 * labor / 10n);
    target.purchaseDemandCapacityMilli = addSafeInteger(target.purchaseDemandCapacityMilli, count16 * purchase / 100n);
    target.survivalFoodNeedMilli = addSafeInteger(target.survivalFoodNeedMilli, count16 * BigInt(SOCIAL_RESOURCE_SCALE) / 100n);
    target.lifestyleFoodDemandMilli = addSafeInteger(target.lifestyleFoodDemandMilli, count16 * lifestyle / 100n);
  }
  const keys2 = ["servile", "lower", "middle", "upper"];
  for (const key of keys2) {
    breakdown[key].populationBlocks = calculatePopulationBlocks(
      breakdown[key].headcount
    );
  }
  for (const metric of ["headcount", "laborCapacityMilli", "purchaseDemandCapacityMilli", "survivalFoodNeedMilli", "lifestyleFoodDemandMilli"]) {
    breakdown.total[metric] = keys2.reduce((sum2, key) => addSafeInteger(sum2, BigInt(breakdown[key][metric])), 0);
  }
  breakdown.total.populationBlocks = calculatePopulationBlocks(breakdown.total.headcount);
  return breakdown;
}

// packages/core/src/status/effects.ts
var CITY_EFFECT_STEP_BPS = 50;
var CITY_EFFECT_ABSOLUTE_MAX_BPS = 500;

// packages/core/src/social/workforce.ts
function calculateEffectiveWorkforceMilli(baseWorkforceMilli, modifierBps) {
  if (!Number.isFinite(baseWorkforceMilli) || !Number.isInteger(baseWorkforceMilli) || baseWorkforceMilli < 0) {
    throw new RangeError(
      `baseWorkforceMilli must be a finite non-negative integer, received: ${baseWorkforceMilli}`
    );
  }
  if (!Number.isFinite(modifierBps) || !Number.isInteger(modifierBps) || Math.abs(modifierBps) > CITY_EFFECT_ABSOLUTE_MAX_BPS || Math.abs(modifierBps) % CITY_EFFECT_STEP_BPS !== 0) {
    throw new RangeError(
      `modifierBps must be an integer multiple of 50 in [-500, 500], received: ${modifierBps}`
    );
  }
  const result = BigInt(baseWorkforceMilli) * (10000n + BigInt(modifierBps)) / 10000n;
  if (result > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError("effective workforce result is outside supported numeric range");
  }
  return Number(result);
}

// packages/core/src/weekly.ts
function weeklyWorkforceMilli(cohorts) {
  const base = calculateSocialResourceBreakdown(cohorts, INITIAL_BALANCE_PROFILE).total.laborCapacityMilli;
  return calculateEffectiveWorkforceMilli(base, 0);
}

// packages/core/src/data/tuning.json
var tuning_default = {
  ORDER_TRIAL: {
    newGame: {
      security: 30,
      crime: 10,
      authority: 50
    },
    drift: {
      security: 5,
      crime: 5,
      authority: 3
    },
    security: {
      base: 10,
      perWallRing: 5,
      watchHouseByLevel: [
        10,
        15
      ],
      slumWatchHouseBonus: 5,
      patrolsNumerator: 3,
      patrolsDenominator: 2,
      barracksPerWorker: 2,
      drilledPerWorker: 3,
      residentsPerPoint: 20,
      slumPenalty: 3,
      darkPenalty: 5
    },
    crime: {
      base: 10,
      perSlum: 5,
      desperationDivisor: 5,
      dark: 10,
      light: -5,
      securityDivisor: 2
    },
    authority: {
      base: 40,
      securityDivisor: 5,
      crimeDivisor: 4,
      townHall: 10,
      satisfactionDivisor: 5,
      tensionDivisor: 10
    },
    theft: {
      threshold: 20,
      bpsPerPoint: 10
    },
    tensionDivisor: 25,
    satisfactionLoss: [
      {
        crime: 70,
        loss: 2
      },
      {
        crime: 40,
        loss: 1
      }
    ],
    tax: {
      bpsPerPoint: 40
    },
    immigration: {
      halveBelow: 30,
      bonusAtOrAbove: 70
    },
    bands: {
      lowMax: 33,
      fairMax: 66
    }
  },
  GARRISON_TRIAL: {
    securityPerStep: 3,
    soldiersPerStep: 4,
    cap: 12
  },
  CRIME_TRIAL: {
    baseChance: 5,
    idleWatchHouse: 2,
    bands: {
      minorMax: 33,
      seriousMax: 66
    },
    weights: {
      robbery: 4,
      smear: 3,
      raid: 2,
      assassination: 1
    },
    assassinationMinCrime: 70,
    robberyBps: {
      minor: 500,
      serious: 1e3,
      severe: 2e3
    },
    smear: {
      minor: 3,
      serious: 6,
      severe: 10
    },
    raidDeaths: {
      minor: 1,
      serious: 2,
      severe: 3
    },
    fatal: {
      minCrime: 90,
      maxSecurity: 30,
      chance: 0.5
    },
    wound: {
      health: 20,
      standing: 5,
      authority: 5
    },
    standing: {
      newGame: 50,
      drift: 1,
      authorityDivisor: 5
    }
  },
  CRISIS_TRIAL: {
    warningTension: 50,
    demandHungerWeeks: 3,
    happinessBelow: 30,
    protest: {
      minWeeks: 2,
      tension: 75
    },
    rebellion: {
      minWeeks: 2,
      tension: 90
    },
    finalWeeks: 4,
    calmWeeksToStepDown: 2,
    pay: {
      demand: {
        milliPerResident: 20,
        tension: -10
      },
      protest: {
        milliPerResident: 40,
        tension: -15
      },
      rebellion: {
        milliPerResident: 60,
        tension: -20
      }
    },
    promise: {
      weeks: 2,
      kept: {
        demand: -15,
        protest: -20,
        rebellion: -25
      },
      keptAuthority: 5,
      brokenTension: 10,
      brokenAuthority: -10
    },
    force: {
      security: {
        demand: 40,
        protest: 55,
        rebellion: 70
      },
      tension: {
        demand: -10,
        protest: -15,
        rebellion: -20
      },
      authority: 5,
      crime: 5,
      satisfaction: -5
    },
    refuse: {
      tension: 5
    }
  },
  DIFFICULTY_TRIAL: {
    marker: "TRIAL",
    profiles: {
      normal: { taxBps: 1e4, goodsPriceBps: 1e4, lawPayBps: 1e4, upkeepBps: 1e4, levyMoneyBps: 1e4, robberySafeBps: 1e4 },
      easy: { taxBps: 1e4, goodsPriceBps: 16500, lawPayBps: 11500, upkeepBps: 8160, levyMoneyBps: 2e4, robberySafeBps: 2e4 }
    }
  },
  PURSE_TRIAL: {
    marker: "TRIAL",
    levyMaxPercent: 20,
    levyFreePercent: 2,
    levySatisfactionBpsPerPoint: 12e3,
    donateSatisfactionPerGoldMilli: 1e-3,
    donateSatisfactionCapPerWeek: 2,
    robberySafeBaseMilli: 15e3,
    robberySafePerSecurityMilli: 250,
    robberyChanceBpsPerGold: 120,
    robberyChanceCapBps: 2500,
    robberyRansomBps: 2500,
    robberyLossBps: 6e3,
    robberyChaseSecurityMin: 15,
    robberyChaseSuccessBpsPerSecurity: 250
  },
  SOCIETY_TRIAL: {
    rulesetId: "tile-society-23",
    standing: 50,
    laws: {
      active: [],
      votedWeek: null,
      repealedUntil: {},
      promise: null
    },
    order: {
      security: 30,
      crime: 10,
      authority: 50
    },
    crisis: {
      fallCause: null,
      stage: "none",
      weeksInStage: 0,
      hungerStreak: 0,
      calmStreak: 0,
      promise: null,
      lastChoice: null
    },
    pendingCard: null,
    stocksMilli: {
      stone: 0,
      wool: 0,
      cloth: 0,
      herbs: 0
    },
    outside: {
      "field-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "plain-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-3": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "field-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-4": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "rock-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "rock-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "plain-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "forest-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "ore-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "rock-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "plain-6": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-7": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      }
    },
    research: {
      topic: null,
      progressMilli: {
        "deep-mining": 0,
        "watch-patrols": 0,
        "barracks-drill": 0
      },
      paid: [],
      completed: []
    },
    classes: {
      free: 55,
      makers: {
        common: 20,
        elite: 0
      },
      luminaries: {
        common: 12,
        elite: 0
      },
      merchants: {
        common: 13,
        elite: 0
      },
      bound: {
        free: 0,
        makers: 0,
        luminaries: 0,
        merchants: 0
      }
    },
    satisfaction: {
      free: 80,
      makers: 80,
      luminaries: 80,
      merchants: 80,
      bound: 80
    },
    desperation: 0,
    tension: 0,
    debtPressure: {
      free: 0,
      makers: 0,
      luminaries: 0,
      merchants: 0
    },
    corruption: 50,
    luxuryStockMilli: 0,
    training: {
      target: null,
      progressMilli: 0
    },
    wallRing: 1
  },
  GOODS_STOCK_TRIAL: {
    initialFoodMilli: 4e4,
    initialGoodsMilli: 3e4,
    initialGoldMilli: 12e4,
    woodPerBatchMilli: 2e3,
    goodsPerBatchMilli: 2e3,
    capacityPerLevelMilli: 2e3,
    goldPerGoodsMilli: 1900
  },
  TILE_TRIAL_BALANCE: {
    initialWoodMilli: 8e3,
    initialIronMilli: 4e3,
    initialHappiness: 80,
    loggingWoodPerWorker: 2e3,
    mineIronPerWorker: 1e3,
    goodsDemandPerResident: 20,
    taxGoldPerResident: 240,
    goldPerServiceMilli: 1e3,
    foodDemandPerResident: 40
  },
  IMMIGRATION_TRIAL_DEFAULTS: {
    foodSupportBps: 11e3,
    catchupBps: 1e3,
    weeklyCapBps: 200
  },
  OUTSIDE_TRIAL: {
    deposit: {
      forest: 6e4,
      ore: 8e4,
      rock: 1e5
    },
    forestRegrowMilli: 3e3,
    clearWork: {
      fertile: 4e3,
      pasture: 4e3,
      meadow: 4e3,
      plain: 4e3,
      forest: 6e3,
      ore: 8e3,
      rock: 8e3
    },
    clearFeeGoldMilli: 2e3,
    forestClearWoodMilli: 5e3,
    perWorker: {
      wool: 1e3,
      herbs: 500,
      stone: 1e3
    },
    weaver: {
      woolPerBatchMilli: 2e3,
      clothPerBatchMilli: 1e3
    },
    workshopClothRecipe: {
      woodMilli: 1e3,
      clothMilli: 1e3
    },
    hospitalHerbsPerLevelMilli: 1e3,
    storage: {
      baseMilli: 4e4,
      warehousePerLevelMilli: 4e4
    },
    research: {
      "deep-mining": {
        workMilli: 8e3,
        goldMilli: 1e4
      },
      "watch-patrols": {
        workMilli: 6e3,
        goldMilli: 6e3
      },
      "barracks-drill": {
        workMilli: 8e3,
        goldMilli: 8e3
      }
    },
    deepShaft: {
      stoneMilli: 1e4,
      woodMilli: 5e3,
      goldMilli: 1e4,
      depositBonusMilli: 6e4,
      outputBps: 15e3
    },
    wallRing3StoneMilli: 3e4,
    level3StoneMilli: 5e3
  },
  RING4_TRIAL: {
    goldMilli: 1e5,
    woodMilli: 6e4,
    ironMilli: 3e4,
    stoneFactor: 1.5
  },
  RETAINERS_HALL_TRIAL: {
    maxPerCity: 2
  },
  SOCIETY_RING4_PLOTS: {
    housing: ["house-12", "house-13", "house-14"],
    service: ["service-7", "service-8"],
    specialist: ["spec-11", "spec-12"],
    slum: ["slum-7", "slum-8", "slum-9"]
  }
};

// packages/core/src/data/buildings.json
var buildings_default = {
  trial: {
    "sheep-pasture": {
      name: "Sheep Pasture",
      operation: "wool",
      terrain: [
        "pasture"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    "herb-garden": {
      name: "Herb Garden",
      operation: "herbs",
      terrain: [
        "meadow"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 2e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    quarry: {
      name: "Quarry",
      operation: "stone",
      terrain: [
        "rock"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 1e3
      },
      upkeepMilli: 7500
    },
    weaver: {
      name: "Weaver",
      operation: "cloth",
      terrain: [
        "plain"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    "watch-house": {
      name: "Watch House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 5e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    "military-barracks": {
      name: "Military Barracks",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 4,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 4e3
      },
      upkeepMilli: 1e3
    },
    library: {
      name: "Library",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    warehouse: {
      name: "Warehouse",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 1,
      cost: {
        gold: 6e3,
        wood: 8e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    farm: {
      name: "Farm",
      operation: "farm",
      terrain: [
        "fertile"
      ],
      maxLevel: 1,
      maxWorkers: 5,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    processor: {
      name: "Food Processor",
      operation: "processor",
      terrain: [
        "plain"
      ],
      maxLevel: 1,
      maxWorkers: 5,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    logging: {
      name: "Logging Camp",
      operation: "logging",
      terrain: [
        "forest"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 2e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 7500
    },
    mine: {
      name: "Iron Mine",
      operation: "mine",
      terrain: [
        "ore"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    workshop: {
      name: "Goods Workshop",
      operation: "goods",
      terrain: [
        "plain"
      ],
      maxLevel: 3,
      maxWorkers: 1,
      cost: {
        gold: 4e3,
        wood: 2e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    "common-housing": {
      name: "Common Housing",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 4e3,
        wood: 4e3,
        iron: 0
      },
      upkeepMilli: 0
    },
    "makers-rowhouses": {
      name: "Makers' Rowhouses",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 5e3,
        wood: 5e3,
        iron: 1e3
      },
      upkeepMilli: 0
    },
    "scholars-quarters": {
      name: "Scholars' Quarters",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 0
    },
    "merchant-townhouses": {
      name: "Merchant Townhouses",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 5e3,
        iron: 0
      },
      upkeepMilli: 0
    },
    "elite-manor": {
      name: "Elite Manor",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 0,
      cost: {
        gold: 15e3,
        wood: 1e4,
        iron: 4e3
      },
      upkeepMilli: 2e3
    },
    tavern: {
      name: "Tavern",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 4e3,
        wood: 3e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    hospital: {
      name: "Hospital",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    "town-hall": {
      name: "Town Hall",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 1,
      cost: {
        gold: 2e4,
        wood: 1e4,
        iron: 5e3
      },
      upkeepMilli: 2e3
    },
    "builders-yard": {
      name: "Builders' Yard",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 6e3,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    academy: {
      name: "Academy",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 1e4,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    "town-market": {
      name: "Market",
      operation: "market",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    "trading-post": {
      name: "Trading Post",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "counting-house": {
      name: "Counting House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 1e3
    },
    "slave-quarters": {
      name: "Slave Quarters",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 2e3,
        wood: 3e3,
        iron: 0
      },
      upkeepMilli: 200
    },
    "drug-store": {
      name: "Drug Store",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    smithy: {
      name: "Smithy",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 1e4,
        wood: 6e3,
        iron: 6e3
      },
      upkeepMilli: 1e3
    },
    mansion: {
      name: "Mansion",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 2e4,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 2e3
    },
    "retainers-hall": {
      name: "Retainers' Hall",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 0,
      cost: {
        gold: 15e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    guild: {
      name: "Guild",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "auction-house": {
      name: "Auction House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 12e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "slave-market": {
      name: "Slave Market",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    brothel: {
      name: "Brothel",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1500
    }
  },
  society: {
    "common-housing": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "free",
        byLevel: [
          30,
          50,
          70
        ]
      }
    },
    "makers-rowhouses": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "makers",
        byLevel: [
          15,
          25,
          35
        ]
      }
    },
    "scholars-quarters": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "luminaries",
        byLevel: [
          10,
          18,
          25
        ]
      }
    },
    "merchant-townhouses": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "merchants",
        byLevel: [
          15,
          25,
          35
        ]
      }
    },
    "elite-manor": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "elite",
        byLevel: [
          6,
          12
        ]
      }
    },
    tavern: {
      tier: "service",
      staff: "basic",
      reserved: false
    },
    hospital: {
      tier: "service",
      staff: "luminaries",
      reserved: false
    },
    "town-hall": {
      tier: "service",
      staff: "merchants",
      reserved: false
    },
    "builders-yard": {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    academy: {
      tier: "specialist",
      staff: "luminaries",
      reserved: false
    },
    "town-market": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "trading-post": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "counting-house": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "slave-quarters": {
      tier: "slum",
      staff: null,
      reserved: false,
      housing: {
        class: "bound",
        byLevel: [
          25,
          45,
          70
        ]
      }
    },
    "military-barracks": {
      tier: "service",
      staff: "basic",
      reserved: false
    },
    "watch-house": {
      tier: "service",
      alsoTier: "slum",
      staff: "basic",
      reserved: false
    },
    warehouse: {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    smithy: {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    library: {
      tier: "specialist",
      staff: "luminaries",
      reserved: false
    },
    brothel: {
      tier: "slum",
      staff: null,
      reserved: false
    },
    "black-market": {
      tier: "slum",
      staff: null,
      reserved: true
    },
    arena: {
      tier: "slum",
      staff: null,
      reserved: true
    },
    "drug-store": {
      tier: "slum",
      staff: null,
      reserved: false
    },
    mansion: {
      tier: "estate",
      staff: null,
      reserved: false,
      npcBeds: [
        10,
        20,
        30
      ]
    },
    "retainers-hall": {
      tier: "estate",
      alsoTier: "housing",
      staff: null,
      reserved: false,
      npcBeds: [
        25,
        50
      ]
    },
    guild: {
      tier: "service",
      staff: null,
      reserved: false
    },
    "auction-house": {
      tier: "specialist",
      staff: null,
      reserved: false
    },
    "slave-market": {
      tier: "slum",
      staff: null,
      reserved: false
    }
  }
};

// packages/core/src/trial/society-map.ts
var plots = {};
for (const [prefix, tier2, ends] of [["house", "housing", [4, 8, 11]], ["service", "service", [2, 4, 6]], ["spec", "specialist", [3, 7, 10]], ["slum", "slum", [1, 3, 6]]]) {
  for (let i = 1; i <= ends[2]; i++) plots[prefix + "-" + i] = Object.freeze({ tier: tier2, ring: i <= ends[0] ? 1 : i <= ends[1] ? 2 : 3 });
}
var SOCIETY_RING4_PLOTS = deepFreeze(shipped(tuning_default).SOCIETY_RING4_PLOTS);
for (const tier2 of ["housing", "service", "specialist", "slum"]) {
  for (const id4 of SOCIETY_RING4_PLOTS[tier2]) plots[id4] = Object.freeze({ tier: tier2, ring: 4 });
}
var ESTATE_BUILDINGS = Object.freeze({ "estate-1": "mansion", "estate-2": "retainers-hall" });
for (const id4 of Object.keys(ESTATE_BUILDINGS)) plots[id4] = Object.freeze({ tier: "estate", ring: 1 });
var SOCIETY_PLOT_IDS = Object.freeze(Object.keys(plots));
function societyPlot(tileId) {
  return Object.hasOwn(plots, tileId) ? plots[tileId] : null;
}
var SOCIETY_BUILDINGS = deepFreeze(shipped(buildings_default).society);
var outside = { "sheep-pasture": "basic", "herb-garden": "basic", quarry: "basic", weaver: "makers", farm: "basic", logging: "basic", mine: "basic", processor: "makers", workshop: "makers" };
function societyStaff(typeId) {
  return Object.hasOwn(outside, typeId) ? outside[typeId] : Object.hasOwn(SOCIETY_BUILDINGS, typeId) ? SOCIETY_BUILDINGS[typeId].staff : null;
}

// packages/core/src/trial/catalog.ts
var IMMIGRATION_TRIAL_DEFAULTS = deepFreeze(shipped(tuning_default).IMMIGRATION_TRIAL_DEFAULTS);
var TRIAL_BUILDINGS = deepFreeze(shipped(buildings_default).trial);
var tuning = shipped(tuning_default);
var TILE_TRIAL_BALANCE = deepFreeze(tuning.TILE_TRIAL_BALANCE);
var RING4_TRIAL = deepFreeze(tuning.RING4_TRIAL);
var RETAINERS_HALL_TRIAL = deepFreeze(tuning.RETAINERS_HALL_TRIAL);
function npcBeds(typeId, level2) {
  if (!Number.isSafeInteger(level2) || level2 < 1 || !Object.hasOwn(SOCIETY_BUILDINGS, typeId)) return 0;
  return SOCIETY_BUILDINGS[typeId].npcBeds?.[level2 - 1] ?? 0;
}
function trialBuilding(typeId) {
  return Object.hasOwn(TRIAL_BUILDINGS, typeId) ? TRIAL_BUILDINGS[typeId] : void 0;
}
var WATCH_HOUSE_MAX_WORKERS = 2;
function buildingWorkerCap(typeId, level2) {
  return typeId === "watch-house" ? WATCH_HOUSE_MAX_WORKERS : trialBuilding(typeId).maxWorkers * level2;
}

// packages/core/src/data/npc-posts.json
var npc_posts_default = {
  marker: "TRIAL",
  places: {
    byLevel: [
      2,
      3,
      3
    ],
    "watch-house": 1
  },
  skills: {
    farm: "management",
    processor: "management",
    "sheep-pasture": "management",
    "herb-garden": "management",
    logging: "technical",
    mine: "technical",
    quarry: "technical",
    workshop: "technical",
    weaver: "technical",
    smithy: "technical",
    "town-market": "negotiation",
    "town-hall": "negotiation",
    "watch-house": "combat",
    "military-barracks": "combat",
    hospital: "medical",
    "drug-store": "medical"
  },
  helperDivisor: 2,
  rivalMin: 60,
  friendMin: 60,
  training: {
    weeks: 4,
    volunteers: 1,
    goodCombat: 70,
    goodWeeks: 3,
    goodVolunteers: 2,
    soldierSecurity: 1,
    soldiersPerLifeSaved: 4
  }
};

// packages/core/src/posts/catalog.ts
var NPC_POSTS = deepFreeze(shipped(npc_posts_default));
function postPlaces(typeId, level2) {
  if (!Object.hasOwn(NPC_POSTS.skills, typeId) || !Number.isSafeInteger(level2) || level2 < 1)
    return 0;
  return typeId === "watch-house" ? NPC_POSTS.places["watch-house"] : NPC_POSTS.places.byLevel[level2 - 1] ?? 0;
}

// packages/core/src/posts/invariants.ts
var count3 = (v) => Number.isSafeInteger(v) && v >= 0;
function isGarrisonShape(raw) {
  try {
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw)))
      return false;
    for (const [id4, value] of Object.entries(raw)) {
      if (!id4.trim() || id4 !== id4.trim() || !hasWeeklyKeys(value, ["soldiers", "recruits"]) || !count3(value.soldiers))
        return false;
      const recruits = readDenseArray(value.recruits);
      if (!recruits || recruits.length !== NPC_POSTS.training.weeks || !recruits.every(count3))
        return false;
      const total = recruits.reduce((n, v) => n + v, value.soldiers);
      if (!Number.isSafeInteger(total) || total === 0)
        return false;
    }
    return true;
  } catch {
    return false;
  }
}
function isGarrison(raw, city2) {
  if (!isGarrisonShape(raw))
    return false;
  const buildings = new Map(city2.tiles.map((t) => [t.id, t.building]));
  return Object.entries(raw).every(([id4, row]) => {
    const b = buildings.get(id4);
    return b?.enabled && b.typeId === "military-barracks" && row.soldiers + row.recruits.reduce((a, b2) => a + b2, 0) <= b.workers;
  });
}
function trimGarrison(society, tileId, workers) {
  const entry = Object.hasOwn(society.garrison, tileId) ? society.garrison[tileId] : void 0;
  if (!entry)
    return;
  let excess = Math.max(0, entry.soldiers + entry.recruits.reduce((a, b) => a + b, 0) - workers);
  for (let i = 0; i < entry.recruits.length && excess > 0; i++) {
    const n = Math.min(excess, entry.recruits[i]);
    entry.recruits[i] -= n;
    excess -= n;
  }
  entry.soldiers -= Math.min(excess, entry.soldiers);
  if (entry.soldiers + entry.recruits.reduce((a, b) => a + b, 0) === 0)
    delete society.garrison[tileId];
}

// packages/core/src/data/research.json
var research_default = [
  {
    id: "deep-mining"
  },
  {
    id: "watch-patrols"
  },
  {
    id: "barracks-drill"
  }
];

// packages/core/src/data/outside-plots.json
var outside_plots_default = [
  {
    id: "field-1",
    terrain: "fertile",
    ring: 1
  },
  {
    id: "plain-1",
    terrain: "plain",
    ring: 1
  },
  {
    id: "forest-1",
    terrain: "forest",
    ring: 1
  },
  {
    id: "ore-1",
    terrain: "ore",
    ring: 1
  },
  {
    id: "plain-2",
    terrain: "plain",
    ring: 1
  },
  {
    id: "plain-3",
    terrain: "plain",
    ring: 1
  },
  {
    id: "forest-2",
    terrain: "forest",
    ring: 1
  },
  {
    id: "ore-2",
    terrain: "ore",
    ring: 1
  },
  {
    id: "field-2",
    terrain: "fertile",
    ring: 1
  },
  {
    id: "plain-4",
    terrain: "plain",
    ring: 1
  },
  {
    id: "field-3",
    terrain: "fertile",
    ring: 2
  },
  {
    id: "field-4",
    terrain: "fertile",
    ring: 2
  },
  {
    id: "pasture-1",
    terrain: "pasture",
    ring: 2
  },
  {
    id: "pasture-2",
    terrain: "pasture",
    ring: 2
  },
  {
    id: "meadow-1",
    terrain: "meadow",
    ring: 2
  },
  {
    id: "meadow-2",
    terrain: "meadow",
    ring: 2
  },
  {
    id: "forest-3",
    terrain: "forest",
    ring: 2
  },
  {
    id: "rock-1",
    terrain: "rock",
    ring: 2
  },
  {
    id: "rock-2",
    terrain: "rock",
    ring: 2
  },
  {
    id: "plain-5",
    terrain: "plain",
    ring: 2
  },
  {
    id: "field-5",
    terrain: "fertile",
    ring: 3
  },
  {
    id: "pasture-3",
    terrain: "pasture",
    ring: 3
  },
  {
    id: "meadow-3",
    terrain: "meadow",
    ring: 3
  },
  {
    id: "forest-4",
    terrain: "forest",
    ring: 3
  },
  {
    id: "forest-5",
    terrain: "forest",
    ring: 3
  },
  {
    id: "ore-3",
    terrain: "ore",
    ring: 3
  },
  {
    id: "ore-4",
    terrain: "ore",
    ring: 3
  },
  {
    id: "rock-3",
    terrain: "rock",
    ring: 3
  },
  {
    id: "plain-6",
    terrain: "plain",
    ring: 3
  },
  {
    id: "plain-7",
    terrain: "plain",
    ring: 3
  }
];

// packages/core/src/trial/outside.ts
var RESEARCH_TOPICS = deepFreeze(shipped(research_default.map((row) => row.id)));
var OUTSIDE_PLOTS = deepFreeze(shipped(outside_plots_default));
function outsidePlot(id4) {
  const plot = OUTSIDE_PLOTS.find((p) => p.id === id4);
  return plot ? { terrain: plot.terrain, ring: plot.ring } : null;
}
var OUTSIDE_TRIAL = deepFreeze(shipped(tuning_default).OUTSIDE_TRIAL);
function createOutsideState() {
  return Object.fromEntries(OUTSIDE_PLOTS.map((p) => {
    const deposit = p.terrain === "forest" || p.terrain === "ore" || p.terrain === "rock" ? OUTSIDE_TRIAL.deposit[p.terrain] : null;
    return [p.id, { wild: p.ring > 1, clearMilli: 0, clearWorkers: 0, clearPaid: false, depositMilli: deposit, capMilli: deposit, deepShaft: false }];
  }));
}
var count4 = (n) => Number.isSafeInteger(n) && n >= 0;
function isOutsideState(raw) {
  if (!hasWeeklyKeys(raw, OUTSIDE_PLOTS.map((p) => p.id))) return false;
  for (const p of OUTSIDE_PLOTS) {
    const o = raw[p.id];
    if (!hasWeeklyKeys(o, ["wild", "clearMilli", "clearWorkers", "clearPaid", "depositMilli", "capMilli", "deepShaft"]) || typeof o.wild !== "boolean" || !count4(o.clearMilli) || !count4(o.clearWorkers) || typeof o.clearPaid !== "boolean" || typeof o.deepShaft !== "boolean") return false;
    if (p.terrain === "forest" || p.terrain === "ore" || p.terrain === "rock") {
      if (!count4(o.depositMilli) || !count4(o.capMilli) || o.depositMilli > o.capMilli) return false;
    } else if (o.depositMilli !== null || o.capMilli !== null || o.deepShaft) return false;
    if (o.deepShaft && p.terrain !== "ore" && p.terrain !== "rock") return false;
  }
  return true;
}
function isOutsideResearch(raw) {
  if (!hasWeeklyKeys(raw, ["topic", "progressMilli", "paid", "completed"]) || !hasWeeklyKeys(raw.progressMilli, RESEARCH_TOPICS)) return false;
  const progress = raw.progressMilli;
  if (!RESEARCH_TOPICS.every((topic) => count4(progress[topic]))) return false;
  const topics = (v) => {
    if (!Array.isArray(v) || Object.getPrototypeOf(v) !== Array.prototype) return null;
    const length = Object.getOwnPropertyDescriptor(v, "length")?.value;
    if (!Number.isSafeInteger(length) || length < 0 || Reflect.ownKeys(v).length !== length + 1) return null;
    const values = [];
    for (let i = 0; i < length; i++) {
      const d = Object.getOwnPropertyDescriptor(v, String(i));
      if (!d?.enumerable || !("value" in d) || !RESEARCH_TOPICS.includes(d.value)) return null;
      values.push(d.value);
    }
    return new Set(values).size === values.length ? values : null;
  };
  const paid = topics(raw.paid), completed = topics(raw.completed);
  return paid !== null && completed !== null && (raw.topic === null || RESEARCH_TOPICS.includes(raw.topic) && !completed.includes(raw.topic));
}

// packages/core/src/trial/goods-stock.ts
var GOODS_STOCK_RULESET = "tile-population-goods-01";
var GOODS_STOCK_TRIAL = deepFreeze(shipped(tuning_default).GOODS_STOCK_TRIAL);

// packages/core/src/data/laws.json
var laws_default = {
  catalog: {
    curfew: {
      name: "Curfew",
      tag: null,
      stances: {
        free: "against",
        makers: "neutral",
        luminaries: "neutral",
        merchants: "for"
      },
      effect: {
        securityTarget: 10,
        satisfaction: {
          free: -2
        }
      }
    },
    "watch-levy": {
      name: "Watch Levy",
      tag: null,
      stances: {
        free: "for",
        makers: "neutral",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        costMilli: 1e3,
        crimeTarget: -5
      }
    },
    "guild-charters": {
      name: "Guild Charters",
      tag: null,
      stances: {
        free: "neutral",
        makers: "for",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        satisfaction: {
          makers: 2,
          merchants: -2
        }
      }
    },
    "war-tithe": {
      name: "War Tithe",
      tag: null,
      stances: {
        free: "against",
        makers: "against",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        taxBps: 1e3,
        satisfaction: {
          free: -1,
          makers: -1,
          luminaries: -1,
          merchants: -1
        }
      }
    },
    "poor-relief": {
      name: "Poor Relief",
      tag: "light",
      stances: {
        free: "for",
        makers: "for",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        costMilli: 1500,
        desperation: -3,
        satisfaction: {
          free: 2
        }
      }
    },
    "free-assembly": {
      name: "Free Assembly",
      tag: "light",
      stances: {
        free: "for",
        makers: "neutral",
        luminaries: "for",
        merchants: "neutral"
      },
      effect: {
        tension: -3,
        authorityTarget: -5
      }
    },
    "public-punishments": {
      name: "Public Punishments",
      tag: "dark",
      stances: {
        free: "against",
        makers: "neutral",
        luminaries: "against",
        merchants: "for"
      },
      effect: {
        crimeTarget: -10,
        tension: 2
      }
    },
    "licensed-vice": {
      name: "Licensed Vice",
      tag: "dark",
      stances: {
        free: "neutral",
        makers: "for",
        luminaries: "against",
        merchants: "for"
      },
      effect: {
        incomeMilli: 1500,
        satisfaction: {
          luminaries: -2
        }
      }
    }
  },
  trial: {
    maxActive: 3,
    eliteWeight: 5,
    payMilliPerVote: 200,
    force: {
      satisfaction: -10,
      tension: 5,
      standing: -3,
      minSecurity: 40
    },
    promise: {
      weeks: 4,
      keptAuthority: 3,
      brokenSatisfaction: -10,
      brokenTension: 10
    },
    repeal: {
      authority: -5,
      cooldownWeeks: 4
    },
    corruptionPerTag: 10
  },
  messages: {
    CARD_PENDING: "Answer the crisis first.",
    UNKNOWN_LAW: "Choose a law from the Council list.",
    TOWN_HALL_CLOSED: "Staff the Town Hall to call a vote.",
    VOTE_USED: "The Council has already voted this week.",
    LAW_ACTIVE: "This law is already in force.",
    LAW_SLOTS_FULL: "Three laws are in force. Repeal one first.",
    LAW_COOLDOWN: "This law returns in week {N}.",
    LOBBY_INVALID: "Only groups with a vote that are not For can be lobbied.",
    VOTE_SHORT: "The vote would fail: For {F} \xB7 Against {A}.",
    LAW_INACTIVE: "This law is not in force."
  }
};

// packages/core/src/trial/law.ts
var LAW_IDS = Object.freeze(["curfew", "watch-levy", "guild-charters", "war-tithe", "poor-relief", "free-assembly", "public-punishments", "licensed-vice"]);
var groups = ["free", "makers", "luminaries", "merchants"];
var LAW_CATALOG = deepFreeze(shipped(laws_default).catalog);
var LAW_TRIAL = deepFreeze(shipped(laws_default).trial);
var LAW_MESSAGES = deepFreeze(shipped(laws_default).messages);
var isLawId = (v) => typeof v === "string" && LAW_IDS.includes(v);
var positive = (v) => Number.isSafeInteger(v) && v > 0;
function isLawsState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["active", "votedWeek", "repealedUntil", "promise"])) return false;
    const active = readDenseArray(raw.active);
    if (!active || active.length > LAW_TRIAL.maxActive || !active.every(isLawId) || new Set(active).size !== active.length || !(raw.votedWeek === null || positive(raw.votedWeek)) || !raw.repealedUntil || typeof raw.repealedUntil !== "object" || !hasWeeklyKeys(raw.repealedUntil, Object.keys(raw.repealedUntil)) || !Object.entries(raw.repealedUntil).every(([id4, week]) => isLawId(id4) && positive(week))) return false;
    const p = raw.promise;
    return p === null || hasWeeklyKeys(p, ["group", "lawId", "satisfactionAtVote", "weeksLeft"]) && groups.includes(p.group) && isLawId(p.lawId) && Number.isSafeInteger(p.satisfactionAtVote) && p.satisfactionAtVote >= 0 && p.satisfactionAtVote <= 100 && positive(p.weeksLeft) && p.weeksLeft <= LAW_TRIAL.promise.weeks;
  } catch {
    return false;
  }
}
var safe = (n) => {
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Unsafe law vote total.");
  return n;
};
function lawVoteWeights(society) {
  const weight = (group) => safe(society.classes[group].common + safe(LAW_TRIAL.eliteWeight * society.classes[group].elite));
  return { free: safe(society.classes.free), makers: weight("makers"), luminaries: weight("luminaries"), merchants: weight("merchants") };
}
function townHallOperating(state) {
  return state.tiles.some(({ building: b }) => b?.typeId === "town-hall" && b.enabled && b.workers >= 1);
}
var formatMilli = (milli) => `${Math.floor(milli / 1e3)}${milli % 1e3 ? "." + String(milli % 1e3).padStart(3, "0").replace(/0+$/, "") : ""}`;
function previewLawVote(state, lawId, lobby) {
  const result = { groups: [], forWeight: 0, againstWeight: 0, passes: false, goldMilli: 0, refusal: null };
  const refuse4 = (code, message) => ({ ...result, refusal: { code, message } });
  const society = state.society;
  if (society.pendingCard) return refuse4("CARD_PENDING", LAW_MESSAGES.CARD_PENDING);
  if (!isLawId(lawId)) return refuse4("UNKNOWN_LAW", LAW_MESSAGES.UNKNOWN_LAW);
  const weights = lawVoteWeights(society), law = LAW_CATALOG[lawId];
  result.groups = groups.map((group) => ({ group, weight: weights[group], stance: law.stances[group], vote: law.stances[group], lobby: null }));
  const tally = () => {
    result.forWeight = 0;
    result.againstWeight = 0;
    for (const g of result.groups) {
      if (g.vote === "for") result.forWeight = safe(result.forWeight + g.weight);
      if (g.vote === "against") result.againstWeight = safe(result.againstWeight + g.weight);
    }
    result.passes = result.forWeight > result.againstWeight;
  };
  tally();
  const laws = society.laws, week = state.world.week;
  if (!townHallOperating(state)) return refuse4("TOWN_HALL_CLOSED", LAW_MESSAGES.TOWN_HALL_CLOSED);
  if (laws.votedWeek === week) return refuse4("VOTE_USED", LAW_MESSAGES.VOTE_USED);
  if (laws.active.includes(lawId)) return refuse4("LAW_ACTIVE", LAW_MESSAGES.LAW_ACTIVE);
  if (laws.active.length >= LAW_TRIAL.maxActive) return refuse4("LAW_SLOTS_FULL", LAW_MESSAGES.LAW_SLOTS_FULL);
  if ((laws.repealedUntil[lawId] ?? 0) > week) return refuse4("LAW_COOLDOWN", LAW_MESSAGES.LAW_COOLDOWN.replace("{N}", String(laws.repealedUntil[lawId])));
  if (!lobby || typeof lobby !== "object" || !hasWeeklyKeys(lobby, Object.keys(lobby))) return refuse4("LOBBY_INVALID", LAW_MESSAGES.LOBBY_INVALID);
  for (const [group, option] of Object.entries(lobby)) {
    if (!groups.includes(group) || !["pay", "promise", "force"].includes(option) || weights[group] === 0 || law.stances[group] === "for") return refuse4("LOBBY_INVALID", LAW_MESSAGES.LOBBY_INVALID);
  }
  let promises = 0;
  for (const g of result.groups) {
    if (!Object.hasOwn(lobby, g.group)) continue;
    g.lobby = lobby[g.group];
    g.vote = "for";
    if (g.lobby === "pay") result.goldMilli = safe(result.goldMilli + safe(g.weight * LAW_TRIAL.payMilliPerVote));
    if (g.lobby === "promise") promises++;
  }
  tally();
  const gold = state.world.settlements[state.world.activeSettlementId].inventory.gold;
  for (const g of result.groups) {
    const reason = g.lobby === "pay" && gold < result.goldMilli ? `Needs ${formatMilli(result.goldMilli)} Gold.` : g.lobby === "promise" && laws.promise !== null ? "A law promise is already open." : g.lobby === "promise" && promises > 1 ? "Promise one group per vote." : g.lobby === "force" && society.order.security < LAW_TRIAL.force.minSecurity ? `Force needs Security ${LAW_TRIAL.force.minSecurity}.` : null;
    if (reason) return refuse4("OPTION_UNAVAILABLE", reason);
  }
  if (!result.passes) return refuse4("VOTE_SHORT", LAW_MESSAGES.VOTE_SHORT.replace("{F}", String(result.forWeight)).replace("{A}", String(result.againstWeight)));
  return result;
}
function lawTerms(applied) {
  const terms = { securityTarget: 0, crimeTarget: 0, authorityTarget: 0, taxBps: 0, desperation: 0, tension: 0, corruptionTarget: 0, satisfaction: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
  for (const id4 of applied) {
    const law = LAW_CATALOG[id4];
    for (const key of ["securityTarget", "crimeTarget", "authorityTarget", "taxBps", "desperation", "tension"]) terms[key] += law.effect[key] ?? 0;
    for (const group of groups) terms.satisfaction[group] += law.effect.satisfaction?.[group] ?? 0;
    terms.corruptionTarget += law.tag === "dark" ? LAW_TRIAL.corruptionPerTag : law.tag === "light" ? -LAW_TRIAL.corruptionPerTag : 0;
  }
  return terms;
}

// packages/core/src/trial/event-card.ts
var CARD_OPTIONS = Object.freeze(["pay", "promise", "force", "refuse"]);
var cardId = (source, kind3, week) => `${source}-${kind3}-w${week}`;
function isPendingCard(raw) {
  return hasWeeklyKeys(raw, ["id", "source", "kind", "week"]) && raw.source === "crisis" && ["demand", "protest", "rebellion"].includes(raw.kind) && Number.isSafeInteger(raw.week) && raw.week > 0 && raw.id === cardId("crisis", raw.kind, raw.week);
}

// packages/core/src/trial/crisis.ts
var CRISIS_TRIAL = deepFreeze(shipped(tuning_default).CRISIS_TRIAL);
function crisisOptions(kind3, f) {
  const cost = f.population * CRISIS_TRIAL.pay[kind3].milliPerResident;
  if (!Number.isSafeInteger(cost) || cost < 0) throw Error("Unsafe crisis cost.");
  const gold = `${Math.floor(cost / 1e3)}${cost % 1e3 ? "." + String(cost % 1e3).padStart(3, "0").replace(/0+$/, "") : ""}`;
  return CARD_OPTIONS.map((option) => {
    const reason = option === "pay" && f.goldMilli < cost ? `Needs ${gold} Gold.` : option === "promise" && f.promisePending ? "A promise is already pending." : option === "force" && f.security < CRISIS_TRIAL.force.security[kind3] ? `Needs Security ${CRISIS_TRIAL.force.security[kind3]}.` : null;
    return { option, available: reason === null, reason, goldMilli: option === "pay" ? cost : 0, tensionDelta: option === "pay" ? CRISIS_TRIAL.pay[kind3].tension : option === "force" ? CRISIS_TRIAL.force.tension[kind3] : option === "refuse" ? CRISIS_TRIAL.refuse.tension : 0 };
  });
}
var count5 = (n) => Number.isSafeInteger(n) && n >= 0;
var kind = (v) => ["demand", "protest", "rebellion"].includes(v);
function isCrisisState(raw, pendingCard) {
  if (!hasWeeklyKeys(raw, ["fallCause", "stage", "weeksInStage", "hungerStreak", "calmStreak", "promise", "lastChoice"]) || !["none", "warning", "demand", "protest", "rebellion", "fallen"].includes(raw.stage) || ![raw.weeksInStage, raw.hungerStreak, raw.calmStreak].every(count5)) return false;
  if (raw.stage === "fallen" ? !["rebellion", "assassination", "wounds"].includes(raw.fallCause) : raw.fallCause !== null) return false;
  if (raw.promise !== null && (!hasWeeklyKeys(raw.promise, ["stage", "weeksLeft"]) || !kind(raw.promise.stage) || ![1, 2].includes(raw.promise.weeksLeft))) return false;
  if (raw.lastChoice !== null && (!hasWeeklyKeys(raw.lastChoice, ["stage", "option", "goldMilli"]) || !kind(raw.lastChoice.stage) || !CARD_OPTIONS.includes(raw.lastChoice.option) || !count5(raw.lastChoice.goldMilli) || raw.lastChoice.option !== "pay" && raw.lastChoice.goldMilli !== 0)) return false;
  return pendingCard === null || isPendingCard(pendingCard) && pendingCard.kind === raw.stage;
}

// packages/core/src/trial/crime.ts
var CRIME_TRIAL = deepFreeze(shipped(tuning_default).CRIME_TRIAL);
function crimeChancePercent(crime, idleWatchHouse2 = false) {
  return CRIME_TRIAL.baseChance + Math.trunc(crime / 2) + (idleWatchHouse2 ? CRIME_TRIAL.idleWatchHouse : 0);
}
function crimeSeverity(crime) {
  return crime <= CRIME_TRIAL.bands.minorMax ? "minor" : crime <= CRIME_TRIAL.bands.seriousMax ? "serious" : "severe";
}
function mixSeed(seed, week) {
  return (Math.imul(seed ^ 2654435769, 2246822507) ^ Math.imul(week + 1, 3266489909)) >>> 0;
}
function crimeRandom(seed, week) {
  return createSeededRandom(mixSeed(seed, week));
}
function standingAuthorityTerm(standing) {
  return Math.trunc((standing - CRIME_TRIAL.standing.newGame) / CRIME_TRIAL.standing.authorityDivisor) || 0;
}
function idleWatchHouse(state, operatingIds) {
  return state.tiles.some((t) => t.building?.typeId === "watch-house" && (!t.building.enabled || t.building.workers === 0 || operatingIds !== void 0 && !operatingIds.has(t.id)));
}

// packages/core/src/trial/order.ts
var ORDER_TRIAL = deepFreeze(shipped(tuning_default).ORDER_TRIAL);
var clamp = (n) => Number(n < 0n ? 0n : n > 100n ? 100n : n);
function securityTarget(f) {
  const b = ORDER_TRIAL.security;
  let target = BigInt(b.base) + BigInt(b.perWallRing) * BigInt(f.wallRing);
  for (const house of f.watchHouses) {
    const level2 = BigInt(b.watchHouseByLevel[house.level - 1]);
    const patrolled = f.patrols ? level2 * BigInt(b.patrolsNumerator) / BigInt(b.patrolsDenominator) : level2;
    target += (patrolled + BigInt(house.slum ? b.slumWatchHouseBonus : 0)) * BigInt(house.workers) / 2n;
  }
  target += BigInt(f.barracksWorkers) * BigInt(f.drill ? b.drilledPerWorker : b.barracksPerWorker);
  target -= BigInt(f.population) / BigInt(b.residentsPerPoint) + BigInt(f.slumOther) * BigInt(b.slumPenalty);
  if (f.corruption > 60) target -= BigInt(b.darkPenalty);
  return clamp(target + BigInt(f.lawSecurity) + BigInt(garrisonSecurity(f.soldiers)));
}
function crimeTarget(f, security) {
  const b = ORDER_TRIAL.crime;
  return clamp(BigInt(b.base) + BigInt(f.slumOther) * BigInt(b.perSlum) + BigInt(f.desperation) / BigInt(b.desperationDivisor) + BigInt(f.corruption > 60 ? b.dark : f.corruption < 40 ? b.light : 0) - BigInt(security) / BigInt(b.securityDivisor) + BigInt(f.lawCrime));
}
function authorityTarget(f, security, crime) {
  const b = ORDER_TRIAL.authority;
  return clamp(BigInt(b.base) + BigInt(standingAuthorityTerm(f.standing)) + (BigInt(security) - 50n) / BigInt(b.securityDivisor) - BigInt(crime) / BigInt(b.crimeDivisor) + BigInt(f.townHallStaffed ? b.townHall : 0) + (BigInt(f.meanSatisfaction) - 50n) / BigInt(b.satisfactionDivisor) - BigInt(f.tension) / BigInt(b.tensionDivisor) + BigInt(f.lawAuthority));
}
function driftToward(value, target, step) {
  return value + Math.max(-step, Math.min(step, target - value));
}
function orderBand(value) {
  return value <= ORDER_TRIAL.bands.lowMax ? "Low" : value <= ORDER_TRIAL.bands.fairMax ? "Fair" : "High";
}
function isOrderState(raw) {
  return hasWeeklyKeys(raw, ["security", "crime", "authority"]) && Object.values(raw).every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 100);
}
var GARRISON_TRIAL = deepFreeze(shipped(tuning_default).GARRISON_TRIAL);
function garrisonSecurity(soldiers) {
  return Math.min(GARRISON_TRIAL.cap, GARRISON_TRIAL.securityPerStep * Math.floor(soldiers / GARRISON_TRIAL.soldiersPerStep));
}
function soldierTiles(state) {
  return ["watch-house", "military-barracks"].flatMap((typeId) => state.tiles.filter((t) => t.building?.enabled && t.building.typeId === typeId));
}
function societySoldiers(state, operatingIds) {
  return soldierTiles(state).reduce((n, t) => n + (!operatingIds || operatingIds.has(t.id) ? t.building.workers : 0), 0);
}

// packages/core/src/data/npc-condition.json
var npc_condition_default = {
  marker: "TRIAL",
  wear: {
    levels: [
      25,
      50,
      75
    ],
    freeLoad: 2,
    perLoad: 3,
    actLoad: 2,
    extraLoad: 1,
    harassment: 10,
    rest: 2,
    restWorn: 1,
    permanentWeeks: 4,
    warnAt: 3,
    pastPerCount: 4,
    pastCap: 60
  },
  marks: {
    max: 5,
    harassmentPercent: 25,
    weeks: [
      2,
      4
    ],
    kinds: [
      "bruise",
      "scratch"
    ],
    regions: [
      "hand",
      "mouth",
      "breast",
      "ass",
      "armpit",
      "belly",
      "leg"
    ]
  },
  scent: {
    heavyMean: 50,
    alluringMind: 80,
    pleasantBelow: 25,
    alluring: {
      consent: 5,
      intimacyAffection: 2,
      harassmentPercent: 10
    }
  },
  exposure: {
    rags: 2,
    partial: 3,
    naked: 4,
    braless: 1,
    cap: 4
  },
  lewd: {
    consent: 5,
    alluringConsentMultiplier: 2,
    light: {
      stress: 4,
      obedience: -1
    }
  },
  missing: {
    naked: {
      light: {
        stress: 8,
        obedience: -2
      },
      middle: {
        stress: 4
      },
      dark: {
        arousal: 5
      }
    },
    braless: {
      light: {
        stress: 2
      }
    },
    pantieless: {
      light: {
        stress: 3
      },
      middle: {
        stress: 2
      },
      dark: {
        arousal: 5
      }
    },
    lifelong: {
      trust: -2,
      affection: -1
    }
  },
  dateBeautyDivisor: 5,
  harassment: {
    basePercent: 10,
    perExposure: 5,
    corruptionDivisor: 10,
    capPercent: 60,
    stress: 3,
    darkStress: 1
  },
  horny: {
    arousalMin: 80,
    loyalAbove: 80,
    requestMin: 40,
    neglectWeeks: 6,
    strayPercent: 30,
    perWeekPercent: 5,
    strayCapPercent: 70,
    reliefDivisor: 2
  },
  care: {
    ointment: {
      "ointment-1": 10,
      "ointment-2": 20,
      "ointment-3": 35
    },
    clearsPermanent: [
      "ointment-3"
    ],
    perfume: {
      "fresh-perfume": "fresh",
      "rose-perfume": "rose"
    },
    perfumeWeeks: 4,
    surgery: {
      priceMilli: 2e4,
      stress: 10
    }
  },
  sale: {
    levelBps: [
      1e4,
      9500,
      8800,
      8e3
    ],
    pleasantBps: 10500,
    heavyBps: 9500
  },
  workGroups: {
    field: [
      "farm",
      "processor",
      "sheep-pasture",
      "herb-garden"
    ],
    labour: [
      "logging",
      "mine",
      "quarry"
    ],
    craft: [
      "workshop",
      "weaver",
      "smithy"
    ],
    trade: [
      "town-market",
      "town-hall"
    ],
    guard: [
      "watch-house",
      "military-barracks"
    ],
    care: [
      "hospital",
      "drug-store"
    ]
  },
  gear: {
    arousalCap: 8,
    piercingEvery: 4,
    light: {
      stress: 2,
      stressCap: 6,
      underwearStress: 1
    },
    underwearConsent: 2,
    gag: {
      obedience: 1,
      negotiation: -20
    },
    longWeek: 4,
    wear: 3,
    wearCap: 74,
    takeOff: {
      base: 40,
      perObedience: 0.3,
      min: 10
    }
  },
  boredom: {
    enabled: true,
    work: {
      stress: 2,
      obedience: -1
    },
    casual: {
      stress: 1
    },
    takeOff: {
      base: 30,
      perObedience: 0.2,
      min: 10
    }
  },
  lust: {
    longWear: 1,
    drift: 1,
    riseMin: 5,
    percentPerPoint: 10,
    capPercent: 60,
    pheromoneWeeks: 2
  },
  potions: {
    "lust-potion": {
      arousal: 30,
      lust: 5
    },
    "love-potion": {
      affection: 10,
      consent: 10
    },
    "berserker-potion": {
      combat: 10,
      weeks: 2,
      stressAfter: 15
    },
    "mindbreak-potion": {
      obedience: 20,
      mind: 15,
      trust: -15,
      resentment: 10,
      stress: 20
    }
  },
  books: {
    lightStress: 3,
    "lust-book": {
      lust: 5,
      part: "vagina",
      sexExp: 5
    },
    "perverse-book": {
      mind: 5,
      part: "ass",
      sexExp: 5
    },
    "magic-book": {
      skill: 3
    }
  },
  condoms: {
    "magic-condom": {
      lust: 1,
      arousal: 10
    }
  },
  stones: {
    "rose-quartz": 5,
    "maiden-pearl": -5
  },
  drugStore: {
    always: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion",
      "condom",
      "water",
      "purple-powder",
      "black-powder"
    ],
    hospital: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion"
    ],
    shelf: {
      common: 2,
      rare: 1,
      epic: 1
    },
    steelBps: 600,
    lipsticks: [
      "lychee-lipstick",
      "cherry-lipstick",
      "strawberry-lipstick",
      "peach-lipstick",
      "grape-lipstick",
      "blackberry-lipstick"
    ]
  },
  text: {
    harassment: "Men bothered {names} at work this week.",
    warn: "{name}: one more week without rest and her {part} will not recover by itself.",
    permanent: "{name}: her {part} will not recover without strong medicine or surgery.",
    exposed: "{name} spent the week {state}.",
    stray: "Went looking for a man at the {venue}",
    takeOff: "{name} took off her {item}: she hated it.",
    bored: "{name} took off her Casual clothes: they bored her.",
    pheromone: "{name} smells of desire: her Lust rose fast.",
    berserk: "{name}: the Berserker Potion wore off."
  }
};

// packages/core/src/condition/catalog.ts
var NPC_CONDITION = deepFreeze(shipped(npc_condition_default));

// packages/core/src/data/mansion.json
var mansion_default = {
  trial: "TRIAL",
  calibrationNote: "TRIAL. R2 staff and room amounts are calibrated with seeded runs. R3 needs amounts use seeded calibration. R4 amounts are placeholders.",
  fitMultiplierBps: 15e3,
  furnitureFitMultiplierBps: 15e3,
  furnitureStatCap: 5,
  wifeAffectionMin: 80,
  wifeExpertParts: 2,
  wifeSaveHealth: 20,
  concubineRegen: 1,
  lustPoints: {
    fucktoy: 1,
    concubine: 2,
    wife: 3
  },
  needsGraceWeeks: 8,
  arousalPerWeek: 35,
  lustRequirementMax: 10,
  stressPenaltyFrom: 40,
  stressPenaltyMax: 10,
  comfortShortUpkeepBps: 15e3,
  maidsQuartersUpkeepBps: 9e3,
  defaultBuildType: "bedroom",
  roomTypes: {
    "master-suite": {
      name: "Master Suite",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 5,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "fucktoy",
        "concubine",
        "wife"
      ],
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 2,
          amount: 5
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        }
      ],
      starter: 1,
      suiteRoles: [
        "fucktoy",
        "concubine",
        "wife"
      ],
      migrationPriority: null,
      reportAccess: false
    },
    "maids-quarters": {
      name: "Maids' Quarters",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 10,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "maid",
        "head-maid"
      ],
      effects: [
        {
          kind: "upkeepBps",
          level: 2,
          amount: 9e3
        },
        {
          kind: "comfort",
          level: 3,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 1,
      reportAccess: false
    },
    "guard-quarters": {
      name: "Guard Quarters",
      kind: "residence",
      unlockLevel: 2,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 10,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "guard",
        "captain"
      ],
      effects: [
        {
          kind: "chaseSuccessBps",
          level: 2,
          amount: 300
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        },
        {
          kind: "fatalChanceBps",
          level: 3,
          amount: 200
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 2,
      reportAccess: false
    },
    "training-yard": {
      name: "Training Yard",
      kind: "function",
      unlockLevel: 2,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "trainees",
          level: 1,
          amount: 2
        },
        {
          kind: "trainees",
          level: 2,
          amount: 2
        },
        {
          kind: "trainees",
          level: 3,
          amount: 2
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    vault: {
      name: "Vault",
      kind: "function",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "accountant"
      ],
      effects: [
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1500
        },
        {
          kind: "robberyChanceBps",
          level: 2,
          amount: 200
        },
        {
          kind: "vaultLossCapBps",
          level: 3,
          amount: 4e3
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    bedroom: {
      name: "Bedrooms",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        2,
        4,
        6
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 1,
      maxSingleBeds: 3,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "npcStress",
          level: 2,
          amount: -2
        },
        {
          kind: "npcAffection",
          level: 3,
          amount: 1
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 3,
      reportAccess: false
    },
    dungeon: {
      name: "Dungeon",
      kind: "function",
      unlockLevel: 3,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "npcObedience",
          level: 1,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 4
        },
        {
          kind: "npcFear",
          level: 1,
          amount: 3
        },
        {
          kind: "npcResentment",
          level: 1,
          amount: 3
        },
        {
          kind: "npcObedience",
          level: 2,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 2,
          amount: 4
        },
        {
          kind: "npcFear",
          level: 3,
          amount: -1
        },
        {
          kind: "npcResentment",
          level: 3,
          amount: -1
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    "throne-room": {
      name: "Throne Room",
      kind: "function",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "authority",
          level: 2,
          amount: 2
        },
        {
          kind: "authority",
          level: 3,
          amount: 2
        }
      ],
      starter: 2,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: true
    }
  },
  roles: {
    maid: {
      name: "Maid",
      cap: null,
      fitRoom: "maids-quarters",
      effects: [
        {
          kind: "comfort",
          level: 1,
          amount: 2
        }
      ]
    },
    "head-maid": {
      name: "Head Maid",
      cap: 1,
      fitRoom: "maids-quarters",
      effects: [
        {
          kind: "comfort",
          level: 1,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    },
    guard: {
      name: "Guard",
      cap: null,
      fitRoom: "guard-quarters",
      effects: [
        {
          kind: "fatalChanceBps",
          level: 1,
          amount: 150
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1e3
        }
      ]
    },
    captain: {
      name: "Captain",
      cap: 1,
      fitRoom: "guard-quarters",
      effects: [
        {
          kind: "fatalChanceBps",
          level: 1,
          amount: 300
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 2e3
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    },
    accountant: {
      name: "Accountant",
      cap: 1,
      fitRoom: "vault",
      effects: [
        {
          kind: "upkeepBps",
          level: 1,
          amount: 6400
        },
        {
          kind: "authority",
          level: 1,
          amount: 2
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1e3
        }
      ]
    },
    fucktoy: {
      name: "Fucktoy",
      cap: null,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 2
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 24
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 1
        }
      ]
    },
    concubine: {
      name: "Concubine",
      cap: 4,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 5
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 29
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 2
        },
        {
          kind: "authority",
          level: 1,
          amount: 1
        },
        {
          kind: "playerRegen",
          level: 1,
          amount: 1
        }
      ]
    },
    wife: {
      name: "Wife",
      cap: 1,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 36
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 3
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    }
  },
  furniture: {
    "single-bed": {
      name: "Single Bed",
      priceMoneyMilli: 1e4,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [],
      addsBed: true
    },
    bookshelf: {
      name: "Bookshelf",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "maids-quarters",
        "bedroom"
      ],
      hobby: "reading",
      effects: [
        {
          kind: "skillGrowth:management",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    armchair: {
      name: "Armchair",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -2
        }
      ],
      addsBed: false
    },
    sofa: {
      name: "Sofa",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "bedroom",
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -2
        },
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "sex-toys": {
      name: "Sex Toys",
      priceMoneyMilli: 8e3,
      fitRooms: [
        "master-suite",
        "dungeon"
      ],
      hobby: null,
      effects: [
        {
          kind: "sexExpGrowth",
          level: 1,
          amount: 2
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    },
    "mini-shrine": {
      name: "Mini Shrine",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcMind",
          level: 1,
          amount: -1
        },
        {
          kind: "npcHope",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "cooking-tools": {
      name: "Cooking Tools",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "maids-quarters"
      ],
      hobby: "cooking",
      effects: [
        {
          kind: "nutrition",
          level: 1,
          amount: 1
        },
        {
          kind: "comfort",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    },
    "pen-and-quill": {
      name: "Pen and Quill",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "vault"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:negotiation",
          level: 1,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ],
      addsBed: false
    },
    "incense-jar": {
      name: "Incense Jar",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -1
        },
        {
          kind: "npcShame",
          level: 1,
          amount: -1
        }
      ],
      addsBed: false
    },
    "weapon-rack": {
      name: "Weapon Rack",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "guard-quarters",
        "training-yard"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:combat",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "medicine-cabinet": {
      name: "Medicine Cabinet",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:medical",
          level: 1,
          amount: 1
        },
        {
          kind: "playerRegen",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "tool-bench": {
      name: "Tool Bench",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "training-yard"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:technical",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    lute: {
      name: "Lute",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "music",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "game-table": {
      name: "Game Table",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "board_games",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    telescope: {
      name: "Telescope",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "stargazing",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    shackles: {
      name: "Shackles",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "dungeon"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcObedience",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    }
  },
  calibration: {
    comfortPerResident: 1,
    fatalChanceFloorBps: 1e3,
    stressPerShortfall: 2,
    stressReliefPerPoint: 1,
    comfortShortStress: 1,
    arousalPerLust: 1,
    trainingGainPerWeek: 1,
    trainingLevelThreeGain: 2,
    furnitureResaleBps: 5e3,
    hobbyJoy: 1,
    hobbyStressRelief: 1,
    lightReliefAffectionMin: 80,
    lightRoleStressRelief: 1,
    tavernStressRelief: 1
  },
  arousalStressMax: 10
};

// packages/core/src/mansion/types.ts
var MANSION_ROLES = ["maid", "head-maid", "guard", "captain", "accountant", "fucktoy", "concubine", "wife"];

// packages/core/src/mansion/catalog.ts
var EFFECT_KINDS = [
  "comfort",
  "upkeepBps",
  "safeAmountMilli",
  "fatalChanceBps",
  "chaseSuccessBps",
  "robberyChanceBps",
  "vaultLossCapBps",
  "authority",
  "playerStressRelief",
  "playerArousalRelief",
  "lustPoints",
  "playerRegen",
  "npcStress",
  "npcJoy",
  "npcHope",
  "npcShame",
  "npcAffection",
  "npcObedience",
  "npcFear",
  "npcResentment",
  "npcMind",
  "sexExpGrowth",
  "nutrition",
  "trainees",
  "roleBonusBps"
];
var ROOT_NUMBERS = [
  "fitMultiplierBps",
  "furnitureFitMultiplierBps",
  "wifeAffectionMin",
  "wifeExpertParts",
  "wifeSaveHealth",
  "concubineRegen",
  "needsGraceWeeks",
  "arousalPerWeek",
  "lustRequirementMax",
  "stressPenaltyFrom",
  "stressPenaltyMax",
  "comfortShortUpkeepBps",
  "maidsQuartersUpkeepBps",
  "arousalStressMax",
  "furnitureStatCap"
];
var LUST_POINTS = ["fucktoy", "concubine", "wife"];
var CALIBRATION = [
  "comfortPerResident",
  "fatalChanceFloorBps",
  "stressPerShortfall",
  "stressReliefPerPoint",
  "comfortShortStress",
  "arousalPerLust",
  "trainingGainPerWeek",
  "trainingLevelThreeGain",
  "furnitureResaleBps",
  "hobbyJoy",
  "hobbyStressRelief",
  "lightReliefAffectionMin",
  "lightRoleStressRelief",
  "tavernStressRelief"
];
var effectKinds = /* @__PURE__ */ new Set([...EFFECT_KINDS, ...REQUIRED_SKILLS.map((skill) => "skillGrowth:" + skill)]);
var isMansionRoomType = (value) => typeof value === "string" && Object.hasOwn(MANSION_CATALOG.roomTypes, value);
var isMansionFurniture = (value) => typeof value === "string" && Object.hasOwn(MANSION_CATALOG.furniture, value);
var isMansionRole = (value) => typeof value === "string" && MANSION_ROLES.includes(value);
var isSkillKey = (value) => typeof value === "string" && REQUIRED_SKILLS.includes(value);
var isRoomLevel = (value) => value === 1 || value === 2 || value === 3;
function bad(path, rule) {
  throw Error("mansion.json#" + path + ": " + rule);
}
function record(value, keys2, path) {
  if (typeof value !== "object" || value === null || !hasWeeklyKeys(value, Object.keys(value))) return bad(path, "expected a data object");
  const prefix = path ? path + "." : "";
  for (const key of keys2) if (!Object.hasOwn(value, key)) bad(prefix + key, "missing field");
  for (const key of Object.keys(value)) if (!keys2.includes(key)) bad(prefix + key, "unexpected field");
  return value;
}
function definitions(value, path) {
  if (typeof value !== "object" || value === null || !hasWeeklyKeys(value, Object.keys(value))) return bad(path, "expected a definition map");
  for (const id4 of Object.keys(value)) if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id4)) bad(path + "." + id4, "invalid id");
  return value;
}
function list(value, path) {
  return readDenseArray(value) ?? bad(path, "expected a dense array");
}
function nonnegative(value, path) {
  if (typeof value !== "number" || !Number.isSafeInteger(value)) bad(path, "must be a safe integer");
  if (value < 0) bad(path, "must be \u2265 0");
}
function label(value, path) {
  if (typeof value !== "string" || !value || value !== value.trim()) bad(path, "expected nonempty text");
}
function level(value, path) {
  if (!isRoomLevel(value)) bad(path, "expected room level 1, 2 or 3");
}
function forLevels(value, path, check) {
  const entries = list(value, path);
  if (entries.length !== 3) bad(path, "expected three levels");
  entries.forEach((item, i) => check(item, path + "[" + i + "]"));
}
function effects(value, path) {
  list(value, path).forEach((item, i) => {
    const itemPath = path + "[" + i + "]";
    const row = record(item, ["kind", "level", "amount"], itemPath);
    if (typeof row.kind !== "string" || !effectKinds.has(row.kind)) bad(itemPath + ".kind", "unknown effect kind");
    level(row.level, itemPath + ".level");
    if (row.kind.startsWith("npc")) {
      if (!Number.isSafeInteger(row.amount)) bad(itemPath + ".amount", "must be a safe integer");
    } else nonnegative(row.amount, itemPath + ".amount");
  });
}
function validateMansionCatalog(raw) {
  const root = record(raw, ["trial", "calibrationNote", ...ROOT_NUMBERS, "lustPoints", "calibration", "defaultBuildType", "roomTypes", "roles", "furniture"], "");
  if (root.trial !== "TRIAL") bad("trial", "expected TRIAL");
  label(root.calibrationNote, "calibrationNote");
  for (const key of ROOT_NUMBERS) nonnegative(root[key], key);
  for (const [key, fields6] of [["lustPoints", LUST_POINTS], ["calibration", CALIBRATION]]) {
    for (const [id4, value] of Object.entries(record(root[key], fields6, key))) nonnegative(value, key + "." + id4);
  }
  const roomTypes = definitions(root.roomTypes, "roomTypes");
  const isRoomId = (id4) => typeof id4 === "string" && Object.hasOwn(roomTypes, id4);
  if (!isRoomId(root.defaultBuildType)) bad("defaultBuildType", "unknown room type");
  const starters = /* @__PURE__ */ new Set(), migrationPriorities = /* @__PURE__ */ new Set();
  const roomsWithExtraBeds = [];
  for (const [id4, value] of Object.entries(roomTypes)) {
    const p = "roomTypes." + id4;
    const row = record(value, [
      "name",
      "kind",
      "unlockLevel",
      "maxCount",
      "cost",
      "upkeepMilli",
      "beds",
      "maxSingleBeds",
      "furnitureSlots",
      "fitRoles",
      "effects",
      "starter",
      "suiteRoles",
      "migrationPriority",
      "reportAccess"
    ], p);
    label(row.name, p + ".name");
    if (row.kind !== "residence" && row.kind !== "function") bad(p + ".kind", "unknown room kind");
    level(row.unlockLevel, p + ".unlockLevel");
    for (const key of ["maxCount", "upkeepMilli", "furnitureSlots"]) forLevels(row[key], p + "." + key, nonnegative);
    forLevels(row.cost, p + ".cost", (item, itemPath) => {
      for (const [key, amount] of Object.entries(record(item, ["gold", "wood", "iron"], itemPath))) nonnegative(amount, itemPath + "." + key);
    });
    nonnegative(row.beds, p + ".beds");
    nonnegative(row.maxSingleBeds, p + ".maxSingleBeds");
    if (row.maxSingleBeds !== 0) roomsWithExtraBeds.push(id4);
    if (row.starter !== null) {
      if (row.starter !== 1 && row.starter !== 2 || starters.has(row.starter) || row.unlockLevel !== 1 || !row.maxCount.every((count16) => count16 >= 1)) bad(p + ".starter", "expected a unique starter slot unlocked at level 1");
      starters.add(row.starter);
    }
    if (row.suiteRoles !== null && !list(row.suiteRoles, p + ".suiteRoles").every(isMansionRole)) bad(p + ".suiteRoles", "unknown role");
    if (row.migrationPriority !== null) {
      if (typeof row.migrationPriority !== "number" || !Number.isSafeInteger(row.migrationPriority) || row.migrationPriority < 1 || migrationPriorities.has(row.migrationPriority) || row.starter !== null || row.suiteRoles !== null) {
        bad(p + ".migrationPriority", "expected a unique positive migration priority on an unrestricted non-starter room");
      }
      migrationPriorities.add(row.migrationPriority);
    }
    if (typeof row.reportAccess !== "boolean") bad(p + ".reportAccess", "expected a boolean");
    if (!list(row.fitRoles, p + ".fitRoles").every(isMansionRole)) bad(p + ".fitRoles", "unknown role");
    effects(row.effects, p + ".effects");
  }
  if (starters.size !== 2) bad("roomTypes", "requires starter slots 1 and 2");
  for (const [id4, value] of Object.entries(record(root.roles, MANSION_ROLES, "roles"))) {
    const p = "roles." + id4;
    const row = record(value, ["name", "cap", "fitRoom", "effects"], p);
    label(row.name, p + ".name");
    if (row.cap !== null) nonnegative(row.cap, p + ".cap");
    if (!isRoomId(row.fitRoom)) bad(p + ".fitRoom", "unknown room type");
    effects(row.effects, p + ".effects");
  }
  const bedFitRooms = /* @__PURE__ */ new Set();
  for (const [id4, value] of Object.entries(definitions(root.furniture, "furniture"))) {
    const p = "furniture." + id4;
    const row = record(value, ["name", "priceMoneyMilli", "fitRooms", "hobby", "effects", "addsBed"], p);
    label(row.name, p + ".name");
    nonnegative(row.priceMoneyMilli, p + ".priceMoneyMilli");
    const fitRooms = list(row.fitRooms, p + ".fitRooms");
    if (!fitRooms.every(isRoomId)) bad(p + ".fitRooms", "unknown room type");
    if (typeof row.addsBed !== "boolean") bad(p + ".addsBed", "expected a boolean");
    if (row.addsBed) for (const roomId of fitRooms) bedFitRooms.add(roomId);
    if (row.hobby !== null) label(row.hobby, p + ".hobby");
    effects(row.effects, p + ".effects");
  }
  for (const id4 of roomsWithExtraBeds) if (!bedFitRooms.has(id4)) bad("roomTypes." + id4 + ".maxSingleBeds", "requires compatible bed furniture");
  return root;
}
var MANSION_CATALOG = deepFreeze(validateMansionCatalog(mansion_default));
var MANSION_ROOM_TYPES = Object.freeze(Object.keys(MANSION_CATALOG.roomTypes));

// packages/core/src/data/npc-bonds.json
var npc_bonds_default = {
  marker: "TRIAL",
  drives: { needDecay: 10, emotionEase: 5, sadnessOnRefusal: 10 },
  intents: {
    rest: { enabled: true, base: 0, weights: { stress: 100, sadness: 60, arousal: -40 } },
    hobby: { enabled: true, base: 30, weights: { lowStress: 40, venueOpen: 20, arousal: -30 } },
    seekPlayer: { enabled: true, base: -20, weights: { arousal: 60, affection: 40, attraction: 30, intimacyUnmet: 40, resentment: -60, fear: -40, refusedRecently: -50 } },
    socialise: { enabled: true, base: 10, weights: { recognitionUnmet: 50, friends: 30, stress: -40 } },
    seekNpcPartner: { enabled: true, base: -40, weights: { loverLonely: 100, loverCloseness: 30, loverRivalry: -50 } },
    seekMan: { enabled: false, base: 0, weights: { arousal: 0, lust: 0, mind: 0 } }
  },
  outcomes: { restStress: -8, hobbyStress: -4, hobbyJoy: 5, socialiseRecognition: 10, partnerArousalDivisor: 2, partnerIntimacy: 50 },
  factorLabels: {
    stress: "high Stress",
    sadness: "sad",
    arousal: "high Arousal",
    lowStress: "low Stress",
    venueOpen: "a venue is open",
    affection: "fond of you",
    attraction: "drawn to you",
    intimacyUnmet: "longs for closeness",
    resentment: "resents you",
    fear: "afraid of you",
    refusedRecently: "you refused her",
    recognitionUnmet: "wants to be noticed",
    friends: "has friends here",
    loverLonely: "her lover is lonely too",
    loverCloseness: "close to her lover",
    loverRivalry: "quarrels with her lover",
    lust: "high Lust",
    mind: "Dark Mind"
  },
  venues: { tavern: "music" },
  bonds: {
    maxPerNpc: 5,
    newPerWeek: 1,
    startCloseness: 10,
    met: 2,
    sharedHobby: 1,
    notMet: -1,
    rivalJealousy: { jealousyMin: 50, affectionMin: 60, add: 2 },
    rivalMind: { gap: 40, add: 1 },
    rivalDecay: -1,
    lovers: { closenessMin: 80, neglectMin: 3, chancePercent: 10, endBelow: 60 },
    mindPull: { closenessMin: 60, step: 1 },
    home: { friendMin: 60, friendDivisor: 2, rivalMin: 60, rivalAdd: 1 },
    jealousyRival: { rivalryMin: 60, add: 2 },
    bands: { friend: 40, closeFriend: 60, rival: 60 },
    friendsFactorPerFriend: 25
  },
  arcs: {
    templates: {
      slave: { name: "Bound", stages: ["Wary", "Compliant", "Attached", "Devoted|Broken", "Yours"] },
      servant: { name: "Retainer", stages: ["Stranger", "Trusted", "Confidant", "Loyal", "Sworn"] },
      lifelong: { name: "Beloved", stages: ["Fond", "Close", "Intimate", "Beloved", "Bound for life"] }
    },
    gates: [
      { any: [["familiarity", 20]], weeks: 2, road: false },
      { any: [["trust", 30], ["obedience", 40]], weeks: 3, road: false },
      { any: [["affection", 50], ["obedience", 60]], weeks: 4, road: false },
      { any: [["affection", 65], ["fear", 60]], weeks: 4, road: true },
      { any: [["affection", 75], ["obedience", 80]], weeks: 5, road: true }
    ],
    road: { lightMax: 40, darkMin: 60 }
  },
  lordTraits: {
    tierMax: 3,
    light: { name: "Beloved Lord", newNpcTrust: 5, newNpcAffection: 5, slowNeglectAtTier: 3, harshResentment: 2, harshAffectionMin: 60 },
    dark: { name: "Feared Master", slaveConsent: 5, slaveObedience: 1, jealousyPerTierPercent: 50, kindPerTierPercent: -10 }
  },
  secrets: {
    sharePercent: 15,
    types: ["spy", "debtor", "noble", "thief"],
    revealWeeks: 8,
    skill: { fromWeek: 3, trustMin: 40, divisor: 4 },
    reveal: { spy: "was a spy for a rival house.", debtor: "fled a debt she cannot pay.", noble: "is a noble in hiding.", thief: "has been stealing." },
    answers: {
      spy: { accept: { trust: 10 }, punish: { fear: 10, resentment: 10 }, use: { wages: 4, resentment: 5, mind: 3 } },
      debtor: { accept: { wages: -6, trust: 15, affection: 5 }, punish: { fear: 8, resentment: 8 }, use: { obedience: 15, resentment: 5 } },
      noble: { accept: { trust: 10, respect: 5 }, punish: { fear: 10, resentment: 12 }, use: { wages: 8, resentment: 10, mind: 3 } },
      thief: { accept: { trust: 8 }, punish: { fear: 8, resentment: 8, obedience: 5 }, use: { wages: 3, mind: 5 } }
    }
  }
};

// packages/core/src/bonds/catalog.ts
var NPC_BONDS = deepFreeze(shipped(npc_bonds_default));

// packages/core/src/bonds/secrets.ts
function secretFor(seed, npcId) {
  const random = npcLifeRandom(seed, npcId + ":secret"), rules2 = NPC_BONDS.secrets;
  return random() < rules2.sharePercent / 100 ? rules2.types[Math.floor(random() * rules2.types.length)] : null;
}

// packages/core/src/ntr/body.ts
function emptyNtr() {
  return {
    lanes: [{ id: "strangers", live: 0, core: 0 }],
    regulars: [],
    sharing: { live: 0, core: 0 },
    pleas: 0,
    caught: 0,
    lastView: null,
    planned: null,
    choice: null,
    discovered: [],
    confrontations: [],
    letGo: false,
    boundaries: {},
    lastTier: "pure",
    strayed: false,
    lastSceneWeek: null,
    doorstep: null
  };
}
function bodyFromCounters(counters) {
  const body = {};
  for (const part of Object.keys(NPC_NTR.body.parts)) {
    const outsiders = counters["sex." + part + ".outsider"] ?? 0;
    const player = Object.hasOwn(counters, "withPlayer." + part) ? counters["withPlayer." + part] : counters["sex." + part + ".player"] ?? 0;
    if (outsiders <= 0 && player <= 0) continue;
    const earlier = {};
    if (outsiders > 0) earlier.strangers = outsiders;
    if (player > 0) earlier.player = player;
    body[part] = { acts: { earlier }, how: { together: player, cheating: outsiders, shared: 0 } };
  }
  return body;
}
function addBody(body, part, act, partner, how) {
  if (!Object.hasOwn(NPC_NTR.body.parts, part) || ![...NPC_NTR.body.parts[part], "earlier"].includes(act) || !["player", "strangers", "r1", "r2", "r3"].includes(partner) || !["together", "cheating", "shared"].includes(how))
    throw new RangeError("Invalid body history key.");
  const current = body[part], count16 = (current?.acts[act]?.[partner] ?? 0) + 1;
  const bucket = (current?.how[how] ?? 0) + 1;
  if (!Number.isSafeInteger(count16) || !Number.isSafeInteger(bucket)) throw new RangeError("Body history count exceeds safe integer.");
  const partners = { ...current?.acts[act] ?? {}, [partner]: count16 };
  const acts = { ...current?.acts ?? {}, [act]: partners };
  const nextHow = { ...current?.how ?? { together: 0, cheating: 0, shared: 0 }, [how]: bucket };
  body[part] = { acts, how: nextHow };
}

// packages/core/src/ntr/rules.ts
function ntrTier(live) {
  const tiers3 = NPC_NTR.tiers;
  return live >= tiers3.corrupted ? "corrupted" : live >= tiers3.willing ? "willing" : live >= tiers3.curious ? "curious" : "pure";
}
function npcLevel(ntr) {
  let lead = ntr.lanes[0];
  for (const lane of ntr.lanes) if (lane.live > lead.live) lead = lane;
  return { tier: ntrTier(lead.live), laneId: lead.id };
}
function onRoute(session, npc) {
  const home = session.city.tiles.find((tile) => tile.id === npc.household.home);
  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
  return home?.building?.typeId === "retainers-hall" && (npc.ntr.strayed || bond >= NPC_NTR.gate.bondMin);
}
function clearNtrPlanOutsideRoute(session, npc) {
  if (onRoute(session, npc)) return;
  npc.ntr.planned = null;
  npc.ntr.choice = null;
}
function ntrPostAbsent(session, npc, workWeek, seed) {
  if (npc.condition.surgeryWeek === workWeek) return true;
  if (!onRoute(session, npc)) return false;
  if (npc.ntr.planned?.week === workWeek && npc.ntr.planned.kind === "encounter") return true;
  const percent = npc.ntr.letGo ? NPC_NTR.letGo.skipPercent : npcLevel(npc.ntr).tier === "corrupted" ? NPC_NTR.tierBehaviour.corrupted.skipPercent : 0;
  return percent > 0 && npcLifeRandom(seed, `ntr-skip:${workWeek}:${npc.character.id}`)() < percent / 100;
}
function planChancePercent(session, npc) {
  const rules2 = NPC_NTR.plan;
  return Math.min(rules2.capPercent, rules2.tierPercent[npcLevel(npc.ntr).tier] + npc.interaction.weeksNeglected * rules2.perNeglectWeekPercent + session.city.society.corruption / rules2.corruptionDivisor + npc.life.arousal / rules2.arousalDivisor);
}
function weighted(rows, draw) {
  const total = rows.reduce((sum2, row) => sum2 + row.weight, 0);
  if (total <= 0) return void 0;
  let point = draw * total;
  for (const row of rows) {
    point -= row.weight;
    if (point < 0) return row.value;
  }
  return rows.at(-1)?.value;
}
function ntrVenues(session) {
  return NPC_NTR.venues.filter((venue) => venue === "slum" || session.city.tiles.some((tile) => tile.building?.typeId === venue));
}
function planNtrEvent(session, npc, week, draws, loyal = false) {
  if (draws[0] >= planChancePercent(session, npc) / 100) return null;
  const tier2 = npcLevel(npc.ntr).tier;
  const lane = weighted(npc.ntr.lanes.map((value) => ({ value, weight: value.live + NPC_NTR.plan.laneWeightBonus })), draws[2]);
  const kind3 = draws[1] < NPC_NTR.plan.encounterPercent[tier2] / 100 && (!loyal || npc.ntr.boundaries[lane.id]?.encounter === true) ? "encounter" : "harassment";
  const venues = ntrVenues(session);
  const venue = kind3 === "harassment" ? "post" : venues[Math.floor(draws[3] * venues.length)];
  const parts5 = Object.keys(kind3 === "harassment" ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct);
  return { week, kind: kind3, laneId: lane.id, venue, part: parts5[Math.floor(draws[4] * parts5.length)], absent: kind3 === "encounter" };
}
function chooseNtrRegular(session, npc, venue, classDraw, nameDraw) {
  const ids3 = ["r1", "r2", "r3"], ntr = npc.ntr;
  const id4 = ids3.find((key) => !ntr.regulars.some((man) => man.id === key));
  if (!id4 || ntr.regulars.length >= NPC_NTR.regulars.max) return void 0;
  const classes3 = session.city.society.classes;
  const population = {
    free: classes3.free,
    makers: classes3.makers.common + classes3.makers.elite,
    luminaries: classes3.luminaries.common + classes3.luminaries.elite,
    merchants: classes3.merchants.common + classes3.merchants.elite,
    bound: Object.values(classes3.bound).reduce((sum2, count16) => sum2 + count16, 0)
  };
  const post = venue === "post" ? session.city.tiles.find((tile) => tile.id === npc.postTileId)?.building?.typeId : void 0;
  const weights = post !== void 0 && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? NPC_NTR.regulars.postClassWeights[post] : NPC_NTR.regulars.classWeights[venue === "post" ? "slum" : venue];
  const socialClass = weighted(Object.keys(weights).map((value) => ({ value, weight: population[value] * weights[value] })), classDraw);
  const names = NPC_NTR.regulars.names.filter((name2) => !ntr.regulars.some((man) => man.name === name2));
  if (!socialClass || !names.length) return void 0;
  return { id: id4, name: names[Math.floor(nameDraw * names.length)], socialClass };
}
function styleScore(npc) {
  const rules2 = NPC_NTR.style;
  const preferences = rules2.preference;
  const flaws = rules2.flaw;
  return npc.life.mind + (preferences[npc.household.will.preference.id] ?? 0) + (flaws[npc.household.will.flaw.id] ?? 0) + (npc.life.mind >= rules2.publicMin ? NPC_NTR.peek.stylePerCatch * npc.ntr.caught : 0);
}
function isPublic(npc) {
  return styleScore(npc) >= NPC_NTR.style.publicMin;
}
function ntrPostSkills(city2, npc, skills2) {
  if (ntrPostAbsent({ city: city2 }, npc, city2.world.week, city2.world.worldMetadata.worldSeed)) return void 0;
  if (!npc.ntr.letGo || !onRoute({ city: city2 }, npc)) return skills2;
  return Object.fromEntries(Object.entries(skills2).map(([key, value]) => [key, Math.floor(value * NPC_NTR.letGo.distractedBonusPercent / 100)]));
}

// packages/core/src/data/npc-lipstick-text.json
var npc_lipstick_text_default = {
  scolded: `{name} saw another woman's lips on you. "Go and wash," she said, and looked at you a little too long.`,
  pleased: '{name} saw her own print on you. "That is not mine," she said, and blushed.',
  unanswered: "You never asked {name} about the man. She noticed.",
  allowed: "With {man} while you were away, as you allowed."
};

// packages/core/src/lipstick/rules.ts
var LIPSTICK_TEXT = Object.freeze(npc_lipstick_text_default);
function wornLipstick(session, npc, week = session.city.world.week) {
  const lipstick = npc.condition.lipstick;
  const { equipped } = session.city.society.items, id4 = npc.character.id;
  const mouth = Object.hasOwn(equipped, id4) && equipped[id4].mouth;
  return lipstick && lipstick.untilWeek >= week && !mouth ? lipstick.colour : null;
}
function leavePrint(prints, print) {
  return [...prints, print].slice(-NPC_LIPSTICK.printsMax);
}
function tsundereNotice(session, npc) {
  if (!npc.interaction.tsundere || npc.interaction.noticed !== null) return null;
  const fresh = session.player.prints.filter((row) => row.untilWeek >= session.city.world.week);
  if (fresh.some((row) => row.from !== npc.character.id)) return "scolded";
  return fresh.some((row) => row.from === npc.character.id) ? "pleased" : null;
}
function lipsState(mind, draw) {
  const rules2 = NPC_LIPSTICK.scene, smeared = rules2.smeared.atMind0 + (rules2.smeared.atMind100 - rules2.smeared.atMind0) * mind / 100;
  return draw * 100 < smeared ? "smeared" : draw * 100 < smeared + rules2.forgottenPercent ? "forgotten" : "untouched";
}
function sceneOpen(session, npcId) {
  const scene = session.player.scene;
  return scene !== null && scene.answer === null && (npcId === void 0 || scene.npcId === npcId);
}
function sceneEligible(session, npc) {
  const week = session.city.world.week;
  return NPC_LIPSTICK.scene.enabled && session.player.scene === null && onRoute(session, npc) && !npc.ntr.letGo && npcLevel(npc.ntr).tier !== "pure" && (npc.ntr.lastSceneWeek === null || week - npc.ntr.lastSceneWeek >= NPC_LIPSTICK.scene.cooldownWeeks);
}
function truthPercent(npc, scene) {
  if (scene.lips === "untouched") return 100;
  const rules2 = NPC_LIPSTICK.scene.truth;
  return Math.min(rules2.cap, rules2.base + npc.character.relationshipToPlayer.trust / rules2.trustDivisor + (scene.lips === "smeared" ? rules2.smeared : scene.lips === "forgotten" ? rules2.forgotten : 0));
}
var SCENE_OPEN = Object.freeze({ code: "SCENE_OPEN", message: "Answer the scene with her first." });

// packages/core/src/condition/outfit.ts
var BASIC_PIECES = ["rags", "bra", "panties"];
function npcOutfit(session, npc) {
  const { equipped } = session.city.society.items, { id: id4 } = npc.character, rules2 = NPC_CONDITION.exposure;
  const worn = Object.hasOwn(equipped, id4) ? equipped[id4] : {}, { rags, bra, panties } = npc.condition.basics;
  const pieces = ["set", "top", "bottom", "shoes"].flatMap((slot) => worn[slot] ? [ITEM_CATALOG[worn[slot].defId]] : []);
  const covered = !!worn.set || !!worn.top && !!worn.bottom, partial = !!worn.top || !!worn.bottom;
  const naked = !covered && !rags && !partial, braless = !bra && !worn.bra, pantieless = !panties && !worn.panties;
  const base = covered ? Math.max(...pieces.map((piece) => piece.exposure ?? 0)) : rags ? rules2.rags : partial ? rules2.partial : rules2.naked;
  const score2 = (key) => Math.floor(pieces.reduce((sum2, piece) => sum2 + (piece[key] ?? 0), 0) / (worn.set ? 1 : 3));
  return {
    style: pieces[0]?.style ?? null,
    exposure: Math.min(rules2.cap, base + (braless ? rules2.braless : 0)),
    comfort: score2("comfort"),
    beauty: score2("beauty"),
    naked,
    braless,
    pantieless
  };
}
function outfitWeek(npc, outfit) {
  const { missing, lewd } = NPC_CONDITION, { lightMax, darkMin } = NPC_BONDS.arcs.road, { mind } = npc.life;
  const road2 = mind < lightMax ? "light" : mind < darkMin ? "middle" : "dark";
  const total = { stress: -outfit.comfort, obedience: 0, arousal: 0, trust: 0, affection: 0 };
  const states = outfit.naked ? [missing.naked] : [...outfit.braless ? [missing.braless] : [], ...outfit.pantieless ? [missing.pantieless] : []];
  const effects2 = [
    ...states.map((state) => state[road2]),
    outfit.style === "lewd" && road2 === "light" ? lewd.light : void 0,
    states.length && npc.household.status === "lifelong" ? missing.lifelong : void 0
  ];
  for (const effect of effects2) for (const key of Object.keys(effect ?? {})) total[key] += effect[key];
  return total;
}

// packages/core/src/condition/rules.ts
function freshCondition(lust = 0) {
  const part = () => ({ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null });
  return {
    parts: { hand: part(), mouth: part(), breast: part(), vagina: part(), ass: part() },
    marks: [],
    perfume: null,
    surgeryWeek: null,
    basics: { rags: true, bra: true, panties: true },
    lustOpen: lust,
    pheromoneUntil: null,
    gear: { nipple: null, vagina: null, anus: null, mouth: null },
    doses: { lust: null, love: null, berserker: null, mindbreak: null },
    loveGain: 0,
    berserkUntil: null,
    bookWeek: null,
    lipstick: null,
    prints: [],
    smearWeek: null
  };
}
function conditionFromBody(body, lust = 0) {
  const condition = freshCondition(lust), cap2 = BigInt(NPC_CONDITION.wear.pastCap), factor = BigInt(NPC_CONDITION.wear.pastPerCount);
  for (const key of Object.keys(condition.parts)) {
    const how = body[key]?.how;
    if (!how) continue;
    const wear = (BigInt(how.together) + BigInt(how.cheating) + BigInt(how.shared)) * factor;
    condition.parts[key].wear = Number(wear > cap2 ? cap2 : wear);
  }
  return condition;
}
function wearLevel(wear) {
  const [first, second, third] = NPC_CONDITION.wear.levels;
  return wear < first ? 1 : wear < second ? 2 : wear < third ? 3 : 4;
}
function meanWear(condition) {
  const parts5 = Object.values(condition.parts);
  return parts5.reduce((sum2, part) => sum2 + part.wear, 0) / parts5.length;
}
function npcScent(npc, lewd) {
  const { perfume } = npc.condition, rules2 = NPC_CONDITION.scent, mean = meanWear(npc.condition), { mind } = npc.life;
  if (perfume) return perfume.kind === "rose" ? "alluring" : "pleasant";
  if (mean >= rules2.heavyMean || Object.values(npc.condition.parts).some((part) => part.permanent)) return "heavy";
  if (npc.condition.pheromoneUntil !== null) return "alluring";
  if (mind >= rules2.alluringMind || lewd && mind >= NPC_BONDS.arcs.road.darkMin) return "alluring";
  return mean < rules2.pleasantBelow ? "pleasant" : "neutral";
}
function applyWearWeek(part, harassments, restWeek, longGear = false) {
  const rules2 = NPC_CONDITION.wear, high = rules2.levels[2], touched = part.load > 0 || harassments > 0;
  const rest = restWeek && !longGear && part.load === 0 ? part.wear >= high ? rules2.restWorn : rules2.rest : 0;
  const change = Math.max(0, part.load - rules2.freeLoad) * rules2.perLoad + harassments * rules2.harassment - rest;
  const wear = Math.min(100, Math.max(part.permanent ? high : 0, part.wear + change));
  const worn = touched && wear >= high && !part.permanent ? part.worn + 1 : 0;
  const permanent = part.permanent || worn >= rules2.permanentWeeks;
  const { wear: gain2, wearCap } = NPC_CONDITION.gear;
  return { ...part, wear: longGear && wear < wearCap ? Math.min(wearCap, wear + gain2) : wear, worn: permanent ? 0 : worn, permanent, load: 0 };
}
function treatPart(part, amount, clearsPermanent) {
  const high = NPC_CONDITION.wear.levels[2], permanent = part.permanent && !clearsPermanent;
  const wear = Math.max(permanent ? high : 0, part.wear - amount);
  return { ...part, wear, permanent, worn: wear < high ? 0 : part.worn };
}
function addMark(condition, mark) {
  condition.marks = [...condition.marks, mark].slice(-NPC_CONDITION.marks.max);
}
function harassmentPercent(session, npc, week = session.city.world.week) {
  const rules2 = NPC_CONDITION.harassment, outfit = npcOutfit(session, npc);
  const scent = npcScent(npc, outfit.style === "lewd") === "alluring" ? NPC_CONDITION.scent.alluring.harassmentPercent : 0;
  return Math.min(rules2.capPercent, rules2.basePercent + outfit.exposure * rules2.perExposure + scent + session.city.society.corruption / rules2.corruptionDivisor + (wornLipstick(session, npc, week) === "cherry" ? NPC_LIPSTICK.colours.cherry.harassmentPercent : 0));
}
var isCondom = (defId) => defId === "condom" || Object.hasOwn(NPC_CONDITION.condoms, defId);
function hornyBand(npc) {
  const rules2 = NPC_CONDITION.horny, { affection } = npc.character.relationshipToPlayer;
  if (npc.life.arousal < rules2.arousalMin) return null;
  return affection > rules2.loyalAbove ? "loyal" : affection >= rules2.requestMin ? "asks" : "drifts";
}

// packages/core/src/data/npc-generator.json
var npc_generator_default = {
  cultures: {
    northreach: {
      name: "Northreach",
      given: [
        "Aelwen",
        "Ardis",
        "Belva",
        "Brinna",
        "Caldra",
        "Dagna",
        "Eirwyn",
        "Elvara",
        "Halla",
        "Iseld",
        "Jorva",
        "Kaelin",
        "Nerys",
        "Ragna",
        "Selka",
        "Ysra"
      ],
      epithets: [
        "Ashbrow",
        "Dawnford",
        "Fircrest",
        "Flintvale",
        "Frostmere",
        "Ironbrook",
        "Pineward",
        "Stonewake"
      ]
    },
    saltmere: {
      name: "Saltmere",
      given: [
        "Avelis",
        "Veylathenne",
        "Caedra",
        "Celyne",
        "Delyra",
        "Elvessa",
        "Fara",
        "Ilyne",
        "Inessa",
        "Jessa",
        "Lethra",
        "Marisel",
        "Nerelle",
        "Orielle",
        "Serrin",
        "Velora"
      ],
      epithets: [
        "Brighttide",
        "Gullhaven",
        "Netmender",
        "Pearlreach",
        "Reedquay",
        "Saltglass",
        "Seawick",
        "Ternwatch"
      ]
    },
    greywater: {
      name: "Greywater",
      given: [
        "Alwen",
        "Bressa",
        "Catril",
        "Delyn",
        "Elira",
        "Fennel",
        "Gressa",
        "Henna",
        "Ilwen",
        "Janna",
        "Kella",
        "Linet",
        "Merna",
        "Olyra",
        "Rilla",
        "Vessa"
      ],
      epithets: [
        "Barleyfold",
        "Birchmead",
        "Harvestmere",
        "Hearthbank",
        "Millstream",
        "Mossweir",
        "Oatbridge",
        "Willowfen"
      ]
    },
    ashfield: {
      name: "Ashfield",
      given: [
        "Adrel",
        "Anvara",
        "Berdine",
        "Carwen",
        "Delva",
        "Elsara",
        "Ferra",
        "Galdra",
        "Idrel",
        "Janelle",
        "Keldra",
        "Levara",
        "Merva",
        "Nelda",
        "Orlisse",
        "Tesrin"
      ],
      epithets: [
        "Anvilrow",
        "Brassmark",
        "Cinderlane",
        "Copperwell",
        "Emberloom",
        "Flintpress",
        "Inkstone",
        "Spindlewick"
      ]
    },
    sunroad: {
      name: "Sunroad",
      given: [
        "Aderin",
        "Anelis",
        "Basira",
        "Celara",
        "Dariel",
        "Esrine",
        "Ferya",
        "Galira",
        "Ilara",
        "Jasira",
        "Karessa",
        "Luriel",
        "Maysel",
        "Neraya",
        "Orissa",
        "Savel"
      ],
      epithets: [
        "Ambertrail",
        "Dustlark",
        "Flintgate",
        "Glassroad",
        "Longwater",
        "Rosecairn",
        "Saffronpath",
        "Waylark"
      ]
    }
  },
  originCulture: {
    frontier: "northreach",
    port_town: "saltmere",
    farming_village: "greywater",
    workshop_district: "ashfield",
    scholar_district: "ashfield",
    caravan: "sunroad"
  },
  sources: {
    city: {
      status: "servant",
      age: [30, 49],
      mind: [20, 70],
      skills: [15, 45],
      beauty: [40, 80],
      obedience: [20, 45],
      affection: [10, 25],
      past: [1, 4],
      socialClass: ["common", "skilled"]
    },
    guild: {
      status: "servant",
      mind: [
        30,
        70
      ],
      skills: [
        20,
        45
      ],
      beauty: [
        40,
        70
      ],
      obedience: [
        50,
        70
      ],
      affection: [
        20,
        60
      ],
      past: [
        0,
        3
      ],
      socialClass: [
        "common",
        "skilled"
      ]
    },
    "auction-house": {
      status: "slave",
      mind: [
        5,
        45
      ],
      skills: [
        10,
        30
      ],
      beauty: [
        45,
        75
      ],
      obedience: [
        45,
        65
      ],
      affection: [
        10,
        30
      ],
      past: [
        0,
        2
      ],
      socialClass: [
        "lower"
      ]
    },
    "slave-market": {
      status: "slave",
      mind: [
        55,
        95
      ],
      skills: [
        8,
        28
      ],
      beauty: [
        30,
        65
      ],
      obedience: [
        20,
        45
      ],
      affection: [
        10,
        30
      ],
      past: [
        5,
        12
      ],
      socialClass: [
        "lower"
      ]
    },
    "auction-house-lot": {
      status: "slave",
      mind: [
        5,
        45
      ],
      skills: [
        55,
        85
      ],
      beauty: [
        70,
        95
      ],
      obedience: [
        45,
        65
      ],
      affection: [
        10,
        30
      ],
      past: [
        0,
        3
      ],
      socialClass: [
        "lower"
      ]
    },
    "slave-market-lot": {
      status: "slave",
      mind: [
        55,
        95
      ],
      skills: [
        55,
        85
      ],
      beauty: [
        70,
        95
      ],
      obedience: [
        20,
        45
      ],
      affection: [
        10,
        30
      ],
      past: [
        10,
        20
      ],
      socialClass: [
        "lower"
      ]
    }
  },
  appearance: {
    presentation: [
      "feminine"
    ],
    skinTone: [
      "porcelain",
      "fair",
      "light_olive",
      "olive",
      "tan",
      "brown",
      "deep_brown"
    ],
    eyeColor: [
      "brown",
      "hazel",
      "green",
      "blue",
      "grey",
      "amber"
    ],
    hair: {
      color: [
        "black",
        "dark_brown",
        "brown",
        "auburn",
        "red",
        "blonde",
        "grey",
        "white"
      ],
      length: [
        "cropped",
        "short",
        "shoulder_length",
        "long"
      ],
      texture: [
        "straight",
        "wavy",
        "curly",
        "coily"
      ],
      style: [
        "loose",
        "tied_back",
        "braided",
        "bun"
      ]
    },
    face: {
      shape: [
        "oval",
        "round",
        "square",
        "heart_shaped",
        "long"
      ],
      features: [
        [
          "freckles"
        ],
        [
          "glasses"
        ],
        [
          "high_cheekbones"
        ],
        [
          "strong_jaw"
        ],
        [
          "scar"
        ]
      ]
    },
    build: [
      "very_slim",
      "slim",
      "average",
      "sturdy",
      "broad",
      "heavy_set"
    ],
    outfit: [
      "role_default"
    ]
  },
  figure: {
    heightCm: [
      155,
      180
    ],
    builds: {
      very_slim: {
        bmi10: [
          170,
          184
        ],
        waistCm: [
          56,
          60
        ]
      },
      slim: {
        bmi10: [
          185,
          204
        ],
        waistCm: [
          60,
          65
        ]
      },
      average: {
        bmi10: [
          205,
          234
        ],
        waistCm: [
          66,
          72
        ]
      },
      sturdy: {
        bmi10: [
          235,
          259
        ],
        waistCm: [
          72,
          78
        ]
      },
      broad: {
        bmi10: [
          260,
          289
        ],
        waistCm: [
          78,
          85
        ]
      },
      heavy_set: {
        bmi10: [
          290,
          340
        ],
        waistCm: [
          86,
          98
        ]
      }
    },
    bust: {
      small: {
        share: 30,
        overWaistCm: [
          14,
          17
        ]
      },
      medium: {
        share: 45,
        overWaistCm: [
          19,
          23
        ]
      },
      large: {
        share: 25,
        overWaistCm: [
          26,
          32
        ]
      }
    },
    hips: {
      narrow: {
        share: 30,
        overWaistCm: [
          22,
          24
        ]
      },
      medium: {
        share: 45,
        overWaistCm: [
          26,
          30
        ]
      },
      wide: {
        share: 25,
        overWaistCm: [
          33,
          40
        ]
      }
    }
  },
  originProfile: {
    frontier: {
      birthplaceId: "kestrel_ford",
      regionId: "northreach",
      upbringing: "frontier",
      occupation: "worker",
      guildClass: "common"
    },
    port_town: {
      birthplaceId: "tidewall",
      regionId: "saltmere",
      upbringing: "port_town",
      occupation: "trader",
      guildClass: "common"
    },
    farming_village: {
      birthplaceId: "millbrook",
      regionId: "greywater",
      upbringing: "farmstead",
      occupation: "farmer",
      guildClass: "common"
    },
    workshop_district: {
      birthplaceId: "cinder_hollow",
      regionId: "ashfield",
      upbringing: "city",
      occupation: "technician",
      guildClass: "skilled"
    },
    scholar_district: {
      birthplaceId: "cinder_hollow",
      regionId: "ashfield",
      upbringing: "city",
      occupation: "advisor",
      guildClass: "skilled"
    },
    caravan: {
      birthplaceId: "kestrel_ford",
      regionId: "northreach",
      upbringing: "frontier",
      occupation: "trader",
      guildClass: "common"
    }
  },
  preferences: [
    "privacy",
    "tenderness",
    "novelty",
    "roleplay"
  ],
  flaws: [
    "jealous",
    "lazy",
    "greedy",
    "impatient",
    "proud"
  ],
  price: {
    baseMilli: {
      guild: 6e3,
      "auction-house": 12e3,
      "slave-market": 1e4,
      lot: 4e4
    },
    skillPointBps: 8,
    beautyPointBps: 30,
    sexExpLevelBps: 100,
    levelValue: {
      novice: 0,
      professional: 1,
      expert: 2
    },
    conditionFactor: 1,
    sellShare: 0.6
  },
  P7B_TRIAL: {
    marker: "TRIAL",
    age: [
      18,
      55
    ],
    ageWeightYoung: 0.7,
    youngAge: [
      18,
      35
    ],
    olderAge: [
      36,
      55
    ],
    stockSize: 4,
    startGoldMilli: 12e4,
    npcCap: 100,
    traitCount: [
      1,
      2
    ],
    statRange: [
      0,
      100
    ],
    profileAxisRange: [
      30,
      70
    ],
    contractWeeks: 20,
    household: {
      unpaidAffectionLoss: 5,
      unpaidObedienceLoss: 5,
      mansionObedienceGain: 1,
      stressObedienceLoss: 2,
      unpaidRefusalWeeks: 3,
      stressRefusalHits: 3,
      lifelongAffectionMin: 75,
      lifelongObedienceMin: 50,
      lifelongAskGapWeeks: 10,
      renewalWageMultiplier: 1.25,
      renewalWageStepMilli: 1e3,
      quadrantSplit: 50
    },
    wageMilli: [
      1e3,
      2e3
    ],
    professionalAtCount: 4,
    expertAtCount: 12
  }
};

// packages/core/src/condition/gear.ts
var GEAR_PARTS = Object.freeze({ nipple: "breast", vagina: "vagina", anus: "ass", mouth: "mouth" });
var isGearSlot = (slot) => Object.hasOwn(GEAR_PARTS, slot);
var isLight = (npc) => npc.life.mind < NPC_BONDS.arcs.road.lightMax;
var isDark = (npc) => npc.life.mind >= NPC_BONDS.arcs.road.darkMin;
var felt = (npc, arousal) => isDark(npc) ? arousal : Math.ceil(arousal / 2);
function wornGear(session, npc) {
  const { equipped } = session.city.society.items, { id: id4 } = npc.character;
  return Object.entries(Object.hasOwn(equipped, id4) ? equipped[id4] : {}).flatMap(([slot, item]) => {
    const { intimate } = ITEM_CATALOG[item.defId];
    return intimate ? [{ slot, item, intimate }] : [];
  });
}
function gearWeeks(npc, slot, itemId) {
  const record13 = isGearSlot(slot) ? npc.condition.gear[slot] : null;
  return record13?.itemId === itemId ? Math.min(Number.MAX_SAFE_INTEGER, record13.weeks + 1) : 1;
}
function arousalOf(intimate, weeks) {
  return intimate.type !== "piercing" ? intimate.arousal : Math.min(intimate.max, intimate.arousal + Math.floor((weeks - 1) / NPC_CONDITION.gear.piercingEvery));
}
function underwear(session, npc, worn = wornGear(session, npc)) {
  const pieces = worn.filter((row) => row.intimate.type === "underwear");
  return { pieces: pieces.length, beauty: pieces.reduce((sum2, row) => sum2 + ITEM_CATALOG[row.item.defId].beauty, 0) };
}
function isGagged(session, npc) {
  return wornGear(session, npc).some((row) => row.slot === "mouth");
}
function gearWeek(session, npc, worn = wornGear(session, npc)) {
  const rules2 = NPC_CONDITION.gear, pieces = worn.filter((row) => row.intimate.type !== "underwear");
  const arousal = pieces.reduce((sum2, row) => sum2 + arousalOf(row.intimate, gearWeeks(npc, row.slot, row.item.id)), 0);
  const stress = isLight(npc) ? Math.min(rules2.light.stressCap, pieces.length * rules2.light.stress) + (worn.length - pieces.length) * rules2.light.underwearStress : 0;
  return { arousal: Math.min(rules2.arousalCap, felt(npc, arousal)), stress, obedience: worn.some((row) => row.slot === "mouth") ? rules2.gag.obedience : 0 };
}
function boredomWeek(session, npc, worn) {
  const rules2 = NPC_CONDITION.boredom, none = { stress: 0, obedience: 0, casual: false };
  if (!rules2.enabled || !isDark(npc) || underwear(session, npc, worn).pieces) return none;
  const { style, exposure } = npcOutfit(session, npc);
  return style === "work" ? { ...rules2.work, casual: false } : style === "casual" && exposure === 0 ? { stress: rules2.casual.stress, obedience: 0, casual: true } : none;
}
function takeOffPercent(npc, rule) {
  const { base, perObedience, min: min2 } = rule === "takeOff" ? NPC_CONDITION.gear.takeOff : NPC_CONDITION.boredom.takeOff;
  return Math.floor(Math.max(min2, base - perObedience * npc.household.obedience));
}
function gearPreview(session, npc, defId) {
  const { intimate, slot } = ITEM_CATALOG[defId], rules2 = NPC_CONDITION.gear.light;
  if (!intimate) return { arousal: 0, stress: 0, takeOff: null };
  const same = wornGear(session, npc).find((row) => row.slot === slot && row.item.defId === defId);
  return {
    arousal: felt(npc, arousalOf(intimate, same ? gearWeeks(npc, same.slot, same.item.id) : 1)),
    stress: !isLight(npc) ? 0 : intimate.type === "underwear" ? rules2.underwearStress : rules2.stress,
    takeOff: isLight(npc) ? takeOffPercent(npc, "takeOff") : null
  };
}

// packages/core/src/bonds/rules.ts
var stat2 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
function intentFactors(session, npc) {
  const id4 = npc.character.id, relationship = npc.character.relationshipToPlayer;
  const neighbours = session.bonds.filter((bond) => bond.a === id4 || bond.b === id4);
  const lover = neighbours.find((bond) => bond.lovers);
  const partner = lover && session.npcs.find((row) => row.character.id === (lover.a === id4 ? lover.b : lover.a));
  const lonely = partner !== void 0 && npc.interaction.weeksNeglected >= 2 && partner.interaction.weeksNeglected >= 2;
  const venueOpen = session.city.tiles.some((tile) => {
    const building = tile.building;
    return building !== null && building.enabled && npc.life.hobbies.includes(NPC_BONDS.venues[building.typeId]) && building.workers === buildingWorkerCap(building.typeId, building.level);
  });
  return {
    stress: stat2(npc.life.stress),
    sadness: stat2(npc.character.emotions.sadness),
    arousal: stat2(npc.life.arousal),
    lust: stat2(npc.life.lust),
    affection: stat2(relationship.affection),
    attraction: stat2(relationship.attraction),
    resentment: stat2(relationship.resentment),
    fear: stat2(relationship.fear),
    lowStress: 100 - stat2(npc.life.stress),
    intimacyUnmet: 100 - stat2(npc.character.needs.intimacy),
    recognitionUnmet: 100 - stat2(npc.character.needs.recognition),
    venueOpen: venueOpen ? 100 : 0,
    refusedRecently: npc.interaction.lastRefusedWeek !== null && npc.interaction.lastRefusedWeek >= session.city.world.week - 1 ? 100 : 0,
    loverLonely: lonely ? 100 : 0,
    friends: Math.min(100, neighbours.filter((bond) => bond.closeness >= NPC_BONDS.bonds.bands.friend).length * NPC_BONDS.bonds.friendsFactorPerFriend),
    loverCloseness: lover?.closeness ?? 0,
    loverRivalry: lover?.rivalry ?? 0,
    mind: stat2(npc.life.mind)
  };
}
function intentScores(session, npc) {
  const factors = intentFactors(session, npc);
  return Object.entries(NPC_BONDS.intents).flatMap(([id4, rule]) => {
    if (!rule.enabled || id4 === "seekPlayer" && (npc.interaction.consentLocked || npc.ntr.letGo) || id4 === "seekNpcPartner" && factors.loverLonely === 0) return [];
    const terms = Object.entries(rule.weights).map(([factor, weight], order) => ({
      contribution: Math.trunc(weight * factors[factor] / 100),
      label: NPC_BONDS.factorLabels[factor],
      order
    }));
    const score2 = rule.base + terms.reduce((sum2, term) => sum2 + term.contribution, 0);
    terms.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution) || a.order - b.order);
    return [{ id: id4, score: score2, top: terms.slice(0, 3).map((term) => term.label) }];
  });
}
function bondBand(bond) {
  const bands = NPC_BONDS.bonds.bands;
  if (bond.lovers) return "lovers";
  if (bond.closeness >= bands.friend && bond.rivalry >= bands.rival) return "friendRival";
  if (bond.rivalry >= bands.rival) return "rival";
  if (bond.closeness >= bands.closeFriend) return "closeFriend";
  return bond.closeness >= bands.friend ? "friend" : null;
}
function arcTemplate(npc) {
  return npc.household.status;
}
function arcStageName(npc) {
  if (npc.arc.stage === 0) return "Not started";
  const name2 = NPC_BONDS.arcs.templates[arcTemplate(npc)].stages[npc.arc.stage - 1];
  return name2.includes("|") ? name2.split("|")[npc.arc.road === "dark" ? 1 : 0] : name2;
}
function nextGate(npc, week) {
  const gate = NPC_BONDS.arcs.gates[npc.arc.stage];
  if (!gate) return null;
  return { any: gate.any.map(([key, value]) => [key, value]), weeksLeft: Math.max(0, gate.weeks - (week - npc.arc.stageWeek)), road: gate.road };
}
function arcRoad(npc) {
  const { lightMax, darkMin } = NPC_BONDS.arcs.road;
  return npc.life.mind <= lightMax ? "light" : npc.life.mind >= darkMin ? "dark" : null;
}
function lordTraitTier(session, road2) {
  const trait = session.player.road.trait;
  return trait?.road === road2 ? trait.tier : 0;
}

// packages/core/src/data/npc-interaction.json
var npc_interaction_default = {
  marker: "TRIAL",
  actionPointsPerWeek: 5,
  actionPointsMax: 12,
  actions: {
    talk: { familiarity: 3, trust: 2 },
    gift: { affectionByRarity: { common: 2, rare: 4, epic: 6, legendary: 8 } },
    date: { affection: 5, stress: -10, mind: -1, hobbyMatch: { tavern: "music" }, hobbyMultiplier: 2 },
    intimacy: { lust: 2, sexExp: [5, 10], playerArousal: -25, mindByPart: { hand: 0, mouth: 0, breast: 0, vagina: 1, ass: 2 } },
    praise: { respect: 3, mind: -2 },
    discipline: { fear: 5, resentment: 4, obedience: 3, mind: 2 },
    orderRest: { stress: -15 }
  },
  consent: {
    base: 0,
    clamp: [5, 95],
    status: { slave: 0, servant: 5, lifelong: 10 },
    action: { date: 0, intimacy: -15 },
    bands: { likely: 70, uncertain: 40 },
    acceptRefusalTrust: 2
  },
  force: {
    base: 10,
    clamp: [5, 90],
    success: { fear: 5, resentment: 8, trust: -5, mind: 5, servantAffection: -5 },
    failure: { resentment: 12, trust: -8, obedience: -5 },
    renewalRefusedAt: 2
  },
  requests: { perWeek: 3, refuseAffection: -3, expireAffection: -3 },
  jealousy: { affectionMin: 60, perAction: 2, weeklyCap: 10, decay: 5 },
  traits: {
    privacy: { mansionIntimacy: 10, hallIntimacy: -10, tavernDate: -10 },
    tenderness: { kindMultiplier: 1.5, resentmentMultiplier: 2 },
    novelty: { repeatPenalty: -10 },
    roleplay: { dateMultiplier: 1.5 },
    jealous: { gainMultiplier: 2 },
    lazy: { restMultiplier: 1.5, workStressMultiplier: 1.5 },
    greedy: { giftMultiplier: 2, talkMultiplier: 0.5 },
    impatient: { requestMultiplier: 2 },
    proud: { praiseMultiplier: 1.5, disciplineResentmentMultiplier: 2 }
  },
  history: {
    talk: "You talked with her.",
    gift: "You gave her a gift.",
    date: "You spent time together at the {venue}.",
    intimacy: "You shared a private moment.",
    praise: "You praised her.",
    discipline: "You disciplined her.",
    orderRest: "You ordered her to rest."
  }
};

// packages/core/src/interaction/catalog.ts
var NPC_INTERACTION = deepFreeze(shipped(npc_interaction_default));

// packages/core/src/interaction/rules.ts
function createNpcInteraction(tsundere = false) {
  return { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null, tsundere, noticed: null };
}
function createPlayerActionLog(week, training = false) {
  return { week, entries: training ? [{ seq: 0, action: "training", npcId: null, outcome: "done" }] : [], pending: null };
}
function actionPointsLeft(session) {
  return NPC_INTERACTION.actionPointsPerWeek - session.player.actions.entries.length;
}
function interactionDelta(npc, delta, effects2) {
  return Math.trunc(scaledDelta(npc, delta, effects2, 100));
}
function scaledDelta(npc, delta, effects2, percent) {
  let numerator = delta, denominator = 1;
  for (const [id4, multiplier] of effects2) {
    for (const trait of [npc.household.will.preference, npc.household.will.flaw]) {
      if (trait.id !== id4) continue;
      numerator *= 1e4 + (multiplier * 100 - 100) * trait.strength;
      denominator *= 1e4;
    }
  }
  return numerator * percent / (denominator * 100);
}
function interactionStat(npc, old, delta, effects2, percent) {
  return Math.min(100, Math.max(0, Math.trunc(old + scaledDelta(npc, delta, effects2, percent))));
}
function chance(terms, range) {
  const percent = Math.min(range[1], Math.max(range[0], Math.trunc(terms.reduce((sum2, [, value]) => sum2 + value, 0))));
  const { likely, uncertain } = NPC_INTERACTION.consent.bands;
  return {
    percent,
    band: percent >= likely ? "Likely" : percent >= uncertain ? "Uncertain" : "Unlikely",
    factors: terms.map(([label2, value], index) => ({ label: label2, value, index })).filter((term) => term.value !== 0).sort((a, b) => Math.abs(b.value) - Math.abs(a.value) || a.index - b.index).slice(0, 3).map((term) => term.label)
  };
}
function consentChance(session, npc, action2) {
  const rules2 = NPC_INTERACTION, relationship = npc.character.relationshipToPlayer, emotions = npc.character.emotions;
  let privacy = 0, novelty = 0;
  for (const trait of [npc.household.will.preference, npc.household.will.flaw]) {
    if (trait.id === "privacy") {
      const term = action2 === "date" ? rules2.traits.privacy.tavernDate : npc.household.home === MANSION_TILE_ID ? rules2.traits.privacy.mansionIntimacy : rules2.traits.privacy.hallIntimacy;
      privacy += Math.trunc(term * trait.strength / 100);
    }
    if (trait.id === "novelty" && npc.interaction.lastActionWeek[action2] === session.player.actions.week - 1)
      novelty += Math.trunc(rules2.traits.novelty.repeatPenalty * trait.strength / 100);
  }
  const tier2 = npcLevel(npc.ntr).tier;
  const outside2 = !npc.ntr.letGo && onRoute(session, npc) && tier2 !== "pure" ? NPC_NTR.tierBehaviour[tier2].consent : 0;
  const lewd = npcOutfit(session, npc).style === "lewd", alluring = npcScent(npc, lewd) === "alluring";
  const scent = alluring ? NPC_CONDITION.scent.alluring.consent * (lewd ? NPC_CONDITION.lewd.alluringConsentMultiplier : 1) : 0;
  return chance([
    ["base chance", rules2.consent.base],
    ["affection", relationship.affection],
    ["attraction", relationship.attraction / 2],
    ["Lust", npc.life.lust / 2],
    ["obedience", npc.household.obedience / 4],
    ["Stress", -npc.life.stress / 2],
    ["resentment", -relationship.resentment],
    ["shame", -emotions.shame],
    ["jealousy", -emotions.jealousy / 2],
    ["service status", rules2.consent.status[npc.household.status] + (npc.household.status === "slave" ? NPC_BONDS.lordTraits.dark.slaveConsent * lordTraitTier(session, "dark") : 0)],
    ["Intimacy", rules2.consent.action[action2]],
    ["privacy", privacy],
    ["repeat action", novelty],
    ["outside ties", outside2],
    ["Love Potion", npc.condition.doses.love === session.city.world.week ? NPC_CONDITION.potions["love-potion"].consent : 0],
    ["scent", scent],
    ["outfit", lewd && action2 === "intimacy" ? NPC_CONDITION.lewd.consent : 0],
    ["underwear", action2 === "intimacy" ? NPC_CONDITION.gear.underwearConsent * underwear(session, npc).pieces : 0],
    ["Cherry lipstick", action2 === "date" && wornLipstick(session, npc) === "cherry" ? NPC_LIPSTICK.colours.cherry.dateConsent : 0],
    ["another woman's print", tsundereNotice(session, npc) === "scolded" ? NPC_LIPSTICK.tsundere.consent : 0]
  ], rules2.consent.clamp);
}
function forceChance(npc) {
  const relationship = npc.character.relationshipToPlayer;
  return chance([
    ["base chance", NPC_INTERACTION.force.base],
    ["obedience", npc.household.obedience / 2],
    ["relationship", (relationship.affection + relationship.trust) / 4],
    ["shame", -npc.character.emotions.shame / 2],
    ["resentment", -relationship.resentment / 2],
    ["Stress", -npc.life.stress / 4]
  ], NPC_INTERACTION.force.clamp);
}
function canForce(npc) {
  return npc.household.status === "slave" || npc.household.status === "servant";
}
function actionRoll(seed, week, seq, kind3) {
  return Math.floor(npcLifeRandom(seed, `act:${week}:${seq}:${kind3}`)() * 100);
}

// packages/core/src/world/npc-content.ts
var NPC_MANAGER_BUILDING_TYPES = Object.freeze(["farm", "processor", "logging", "mine", "workshop", "town-hall", "town-market", "quarry", "sheep-pasture", "herb-garden", "weaver", "watch-house", "military-barracks", "smithy", "hospital", "drug-store"]);
var WORLD_TRAITS = deepFreeze2([
  { id: "frugal", name: "Frugal", summary: "Careful with materials. Intended: less waste where she manages. (effect not active yet)" },
  { id: "restless", name: "Restless", summary: "Dislikes staying on one post for long. Intended: stress builds on long single-post duty. (effect not active yet)" },
  { id: "steady_hands", name: "Steady Hands", summary: "Calm, precise hands. Intended: better medical work. (effect not active yet)" },
  { id: "blunt", name: "Blunt", summary: "Says exactly what she thinks. Intended: clear deals, but slower to win trust. (effect not active yet)" }
]);
function deepFreeze2(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze2);
    Object.freeze(value);
  }
  return value;
}

// packages/core/src/data/npc-wander.json
var npc_wander_default = {
  places: {
    market: { building: "town-market", percent: 50, giftsPercent: 80, classWeights: { merchants: 3, makers: 3, free: 1, luminaries: 0, bound: 0 } },
    tavern: { building: "tavern", percent: 45, giftsPercent: 20, classWeights: { merchants: 1, makers: 3, free: 3, luminaries: 0, bound: 0 } },
    streets: { building: null, percent: 30, giftsPercent: 50, classWeights: { merchants: 1, makers: 1, free: 1, luminaries: 1, bound: 1 } }
  },
  emptyBonus: 15,
  bonusCap: 60,
  meetCap: 90,
  emptyStress: -5,
  knownMax: 3,
  actionsPerWeek: 2,
  start: { affection: [10, 25], trust: 10 },
  consentBase: 10,
  likeBonus: 2,
  talk: { affection: 3, trust: 2 },
  intimacyAbove: 50,
  suspicion: { talk: 2, gift: 5, date: 8, intimacy: 10, print: 10, quietWeek: -15, warnAt: 60, cardAt: 100 },
  leaveAfterWeeks: 6,
  husband: {
    pay: { goldByClass: { free: 15, bound: 15, makers: 20, merchants: 40, luminaries: 40 }, stepPercent: 50, suspicion: 50 },
    threaten: { standing: -3, trust: -10, affection: -5, suspicion: 20 },
    backOff: { affection: -10, weeks: 4 }
  },
  persuade: { above: 80, percent: 30, affection: -10, suspicion: 20, waitWeeks: 2 },
  rival: { live: 20, core: 15 },
  families: ["Amberford", "Briarstead", "Cedarvale", "Dawnwick", "Elmbridge", "Ferncrest", "Glenward", "Hazelcombe", "Ivydell", "Juniperhall", "Kestrelwood", "Larkhaven", "Mossbank", "Northcott", "Oakwarden", "Pinefield", "Quillstead", "Rosecombe", "Sagewater", "Thistleford", "Umberhall", "Valecrest", "Willowbank", "Yarrowdale", "Alderwell", "Birchmere", "Clovergate", "Dovecott", "Elderfen", "Foxbridge", "Gorsewood", "Heatherholt", "Irongate", "Laurelstead", "Maplehurst", "Nettlecombe", "Orchardwell", "Primrosehill", "Ravenholt", "Sorrelbank"]
};

// packages/core/src/data/npc-wander-text.json
var npc_wander_text_default = {
  source: "City",
  labels: {
    goOut: "Go out",
    visit: "Visit",
    persuade: "Persuade"
  },
  errors: {
    REFUSAL_OPEN: "Answer the pending refusal first.",
    NO_ACTION_POINTS: "No action points remain this week.",
    NO_ITEM: "Select an item in storage.",
    NO_TAVERN: "An operating Tavern is required for a Date.",
    BAD_PART: "Choose a valid part only for Intimacy.",
    NO_PLACE: "That place is not open. The building must run with full staff.",
    MEETING_OPEN: "Someone is waiting for your answer.",
    NO_MEETING: "Nobody is waiting for your answer.",
    UNKNOWN_WOMAN: "You do not know her.",
    HUSBAND_CARD: "Answer her husband first.",
    NO_HUSBAND_CARD: "Her husband is not at your gate.",
    STAY_AWAY: "You gave your word to stay away through week {week}.",
    VISITS_USED: "You have seen her twice this week.",
    INTIMACY_EARLY: "Her Affection must be above 50.",
    PERSUADE_EARLY: "Her Affection must be above 80.",
    ASK_LATER: "She needs time. Ask again in week {week}.",
    NOT_ENOUGH_MONEY: "There is not enough Money in your Purse."
  },
  warned: "{husband} has asked {name} where she was.",
  husband: "{husband} stands at your gate with his hat in his hand and his jaw set. He knows about {name}.",
  backedOff: "You left {husband} standing at the gate. You will have to stay away from {name} for a while.",
  left: "{name} has stopped looking for you in the crowd.",
  returned: "{name}'s contract is over. {husband} was waiting at the gate, and she went with him.",
  joined: "She left {husband} and came to you."
};

// packages/core/src/wander/catalog.ts
var NPC_WANDER = deepFreeze(shipped(npc_wander_default));
var WANDER_TEXT = deepFreeze(npc_wander_text_default);
var emptyWander = () => ({ bonus: 0, meeting: null, known: [] });

// packages/core/src/world/npc-generator.ts
var NPC_GENERATOR_CATALOG = deepFreeze(shipped(npc_generator_default));
var P7B_TRIAL = NPC_GENERATOR_CATALOG.P7B_TRIAL;
function cityKey(id4) {
  const match = /^npc_w([1-9][0-9]*)_city_(0|[1-9][0-9]*)$/.exec(id4);
  if (match && Number.isSafeInteger(+match[1]) && +match[2] < NPC_INTERACTION.actionPointsMax) return { week: +match[1], slot: +match[2] };
}
function cityNpcName(seed, week, slot, nameSalt) {
  const id4 = `npc_w${week}_city_${slot}`, random = npcLifeRandom(seed, id4), catalog5 = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS)), culture = catalog5.cultures[catalog5.originCulture[origin]];
  const given = drawOne(random, culture.given), families = [...NPC_WANDER.families], index = nameSalt % families.length;
  let family = "";
  for (let salt2 = 0; salt2 <= index; salt2++) family = families.splice(Math.floor(npcLifeRandom(seed, `${id4}:family:${salt2}`)() * families.length), 1)[0];
  return given + " " + family + (nameSalt < NPC_WANDER.families.length ? "" : "-" + nameSalt.toString(36));
}
var drawOne = (random, values) => values[Math.floor(random() * values.length)];
var drawRange = (random, [minimum, maximum]) => minimum + Math.floor(random() * (maximum - minimum + 1));
function drawEpithet(seed, id4, epithets, first, nameSalt) {
  const unused = epithets.filter((epithet2) => epithet2 !== first);
  let epithet = first;
  for (let attempt = 1; attempt <= nameSalt; attempt += 1) {
    const index = Math.floor(npcLifeRandom(seed, id4 + ":name:" + attempt)() * unused.length);
    epithet = unused.splice(index, 1)[0];
  }
  return epithet;
}
function marketNpcName(seed, week, source, slot, nameSalt) {
  const id4 = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id4);
  const catalog5 = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog5.cultures[catalog5.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  const generatorSalt = nameSalt % culture.epithets.length;
  const epithet = drawEpithet(seed, id4, culture.epithets, first, generatorSalt);
  const suffix = nameSalt === generatorSalt ? "" : "-" + nameSalt.toString(36);
  return { name: given + " " + epithet + suffix, generatorSalt };
}
function drawDistinct(random, values, count16) {
  const remaining = [...values];
  return Array.from({ length: count16 }, () => remaining.splice(Math.floor(random() * remaining.length), 1)[0]);
}
function drawSize(random, sizes) {
  const rows = Object.values(sizes);
  let roll = random() * 100;
  const row = rows.find(({ share }) => (roll -= share) < 0) ?? rows[rows.length - 1];
  return drawRange(random, row.overWaistCm);
}
function drawAppearance(random, seed, id4) {
  const { appearance: a, figure } = NPC_GENERATOR_CATALOG;
  const look = {
    presentation: drawOne(random, a.presentation),
    skinTone: drawOne(random, a.skinTone),
    eyeColor: drawOne(random, a.eyeColor),
    hair: {
      color: drawOne(random, a.hair.color),
      length: drawOne(random, a.hair.length),
      texture: drawOne(random, a.hair.texture),
      style: drawOne(random, a.hair.style)
    },
    face: { shape: drawOne(random, a.face.shape), features: [...drawOne(random, a.face.features)] },
    build: drawOne(random, a.build)
  };
  const build = figure.builds[look.build], heightCm = drawRange(random, figure.heightCm);
  const weightKg = Math.round(drawRange(random, build.bmi10) * heightCm ** 2 / 1e5);
  const outfit = drawOne(random, a.outfit), waistCm = drawRange(random, build.waistCm);
  const sizes = npcLifeRandom(seed, id4 + ":figure");
  const chestCm = waistCm + drawSize(sizes, figure.bust), hipsCm = waistCm + drawSize(sizes, figure.hips);
  return { ...look, heightCm, weightKg, outfit, measurements: { chestCm, waistCm, hipsCm, disclosure: "unknown" } };
}
function rollPast(life, random, range) {
  const counters = life.history.counters;
  let partners = 0;
  for (const part of Object.keys(life.sexExp)) {
    const count16 = drawRange(random, range);
    counters[`sex.${part}.outsider`] = count16;
    partners += count16;
    const level2 = count16 >= P7B_TRIAL.expertAtCount ? "expert" : count16 >= P7B_TRIAL.professionalAtCount ? "professional" : "novice";
    life.sexExp[part] = { level: level2, exp: Math.min(count16, P7A_TRIAL.sexExpCaps[level2]) };
  }
  counters["partners.outsider"] = partners;
  for (const key of ["brothel.customers", "act.threesome", "act.withNpc"]) counters[key] = drawRange(random, range);
}
function generateNpc(seed, week, source, slot, nameSalt = 0) {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295 || !Number.isSafeInteger(week) || week <= 0 || !Number.isSafeInteger(nameSalt) || nameSalt < 0 || source !== "guild" && source !== "auction-house" && source !== "slave-market" && source !== "city" || (slot === "lot" ? source === "guild" || source === "city" : !Number.isSafeInteger(slot) || slot < 0 || slot >= (source === "city" ? NPC_INTERACTION.actionPointsMax : P7B_TRIAL.stockSize)))
    throw new RangeError("Invalid NPC generator key.");
  const id4 = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id4);
  const catalog5 = NPC_GENERATOR_CATALOG;
  const sourceId = slot === "lot" && source !== "guild" && source !== "city" ? `${source}-lot` : source;
  const row = catalog5.sources[sourceId];
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog5.cultures[catalog5.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  if (source !== "city" && nameSalt >= culture.epithets.length) throw new RangeError("No more epithets are available for this NPC key.");
  const name2 = source === "city" ? cityNpcName(seed, week, slot, nameSalt) : given + " " + drawEpithet(seed, id4, culture.epithets, first, nameSalt);
  const age = source === "city" ? drawRange(random, row.age) : drawRange(random, random() < P7B_TRIAL.ageWeightYoung ? P7B_TRIAL.youngAge : P7B_TRIAL.olderAge);
  const skills2 = {
    management: drawRange(random, row.skills),
    technical: drawRange(random, row.skills),
    medical: drawRange(random, row.skills),
    combat: drawRange(random, row.skills),
    negotiation: drawRange(random, row.skills)
  };
  const traits = drawDistinct(random, WORLD_TRAITS.map((trait) => trait.id), drawRange(random, P7B_TRIAL.traitCount));
  const background = catalog5.originProfile[origin];
  const allowedClasses = row.socialClass.filter((id5) => source !== "guild" || id5 === background.guildClass);
  const socialClass = drawOne(random, allowedClasses);
  const mind = drawRange(random, row.mind);
  const lustBase = drawRange(random, P7A_TRIAL.lustBase);
  const beauty = drawRange(random, row.beauty);
  const [firstHobby, secondHobby] = drawDistinct(random, Object.keys(NPC_HOBBIES), 2);
  const life = createNpcLifeFromDraws({
    mind,
    lustBase,
    beauty,
    birthWeek: week - age * P7A_TRIAL.weeksPerYear,
    origin,
    hobbies: [firstHobby, secondHobby]
  });
  const obedience = drawRange(random, row.obedience);
  const affection = drawRange(random, row.affection);
  const preference = { id: drawOne(random, catalog5.preferences), strength: drawRange(random, P7B_TRIAL.statRange) };
  const flaw = { id: drawOne(random, catalog5.flaws), strength: drawRange(random, P7B_TRIAL.statRange) };
  const appearance = drawAppearance(random, seed, id4);
  rollPast(life, random, row.past);
  const [minimumWage, maximumWage] = P7B_TRIAL.wageMilli;
  const contract = row.status === "servant" ? {
    weeksLeft: P7B_TRIAL.contractWeeks,
    wageMilli: drawRange(random, [minimumWage / SOCIAL_RESOURCE_SCALE, maximumWage / SOCIAL_RESOURCE_SCALE]) * SOCIAL_RESOURCE_SCALE,
    unpaidWeeks: 0,
    stressHits: 0
  } : null;
  const character = createNamedCharacter({
    id: id4,
    name: name2,
    gender: "female",
    age,
    occupation: background.occupation,
    socialClass,
    legalStatus: row.status === "slave" ? "enslaved" : "contract_bound",
    skills: skills2
  });
  character.relationshipToPlayer.affection = affection;
  const household = {
    home: "estate-2",
    status: row.status,
    obedience,
    contract,
    will: { preference, flaw },
    notice: null,
    lifelongAskWeek: null,
    source,
    boughtWeek: week,
    room: null,
    role: null,
    training: null
  };
  const profile = {
    id: id4,
    identity: {
      birthName: null,
      label: null,
      pronouns: "she",
      birthplaceId: background.birthplaceId,
      origin: { regionId: background.regionId, upbringing: background.upbringing },
      currentLocationId: "haven",
      biography: null
    },
    traits: { attractiveness: life.beauty, learningAptitude: drawRange(random, P7B_TRIAL.profileAxisRange), warmth: drawRange(random, P7B_TRIAL.profileAxisRange) },
    appearance
  };
  const secretId = secretFor(seed, id4);
  const body = bodyFromCounters(life.history.counters);
  return { npc: {
    character,
    traits,
    postTileId: null,
    life,
    household,
    interaction: createNpcInteraction(drawTsundere(seed, id4)),
    intent: null,
    arc: { stage: 0, stageWeek: week, road: null },
    secret: secretId === null ? null : { id: secretId, sinceWeek: week, revealed: false, answer: null },
    ntr: emptyNtr(),
    body,
    condition: conditionFromBody(body, life.lust),
    postLead: false
  }, profile };
}

// packages/core/src/world/npc-household.ts
var keys = ["home", "status", "obedience", "contract", "will", "notice", "lifelongAskWeek", "source", "boughtWeek"];
var [statMinimum, statMaximum] = P7B_TRIAL.statRange;
var count6 = (value) => Number.isSafeInteger(value) && value >= 0;
var positive2 = (value) => count6(value) && value > 0;
var stat3 = (value) => count6(value) && value >= statMinimum && value <= statMaximum;
var axis = (value, ids3) => hasWeeklyKeys(value, ["id", "strength"]) && typeof value.id === "string" && ids3.includes(value.id) && stat3(value.strength);
function isHistoricalNpcHousehold(raw) {
  return validHousehold(raw, true);
}
function isNpcHousehold(raw) {
  return validHousehold(raw, false);
}
function validHousehold(raw, historical) {
  try {
    if (!hasWeeklyKeys(raw, historical ? keys : [...keys, "room", "role", "training"])) return false;
    if (!historical && (!(raw.room === null || typeof raw.room === "string") || !(raw.role === null || isMansionRole(raw.role)) || !(raw.training === null || isSkillKey(raw.training)))) return false;
    if (typeof raw.home !== "string" || !raw.home || raw.home !== raw.home.trim() || !stat3(raw.obedience) || !positive2(raw.boughtWeek) || !hasWeeklyKeys(raw.will, ["preference", "flaw"]) || !axis(raw.will.preference, NPC_GENERATOR_CATALOG.preferences) || !axis(raw.will.flaw, NPC_GENERATOR_CATALOG.flaws)) return false;
    if (raw.source !== "guild" && raw.source !== "auction-house" && raw.source !== "slave-market" && (historical || raw.source !== "city")) return false;
    const noContractNotice = raw.notice === null || !historical && raw.notice === "request";
    if (raw.source !== "guild" && raw.source !== "city") return raw.status === "slave" && raw.contract === null && noContractNotice && raw.lifelongAskWeek === null;
    if (raw.lifelongAskWeek !== null && !positive2(raw.lifelongAskWeek)) return false;
    if (raw.status === "lifelong") return raw.contract === null && noContractNotice;
    if (raw.status !== "servant" || raw.notice !== null && raw.notice !== "renewal" && raw.notice !== "lifelong" && (historical || raw.notice !== "request")) return false;
    const contract = raw.contract;
    return hasWeeklyKeys(contract, ["weeksLeft", "wageMilli", "unpaidWeeks", "stressHits"]) && count6(contract.weeksLeft) && positive2(contract.wageMilli) && count6(contract.unpaidWeeks) && count6(contract.stressHits);
  } catch {
    return false;
  }
}
function homeBeds(city2, tileId) {
  const building = city2.tiles.find((tile) => tile.id === tileId)?.building;
  return building ? npcBeds(building.typeId, building.level) : 0;
}
function homeResidents(npcs, tileId) {
  return npcs.filter((npc) => npc.household.home === tileId).length;
}

// packages/core/src/mansion/rules.ts
var MANSION_TILE_ID = "estate-1";
var MANSION_STAFF_ROLES = ["maid", "head-maid", "guard", "captain", "accountant"];
function isMansionStaffRole(value) {
  return MANSION_STAFF_ROLES.includes(value);
}
function roleContractEnded({ contract, notice }) {
  return notice === "renewal" || contract?.weeksLeft === 0;
}
function npcTrainingSkill(npc) {
  return roleContractEnded(npc.household) ? null : npc.household.training;
}
function npcCityPostActive(npc) {
  return npc.postTileId !== null && npcTrainingSkill(npc) === null && !npc.interaction.orderedRest;
}
function trainingYard(city2) {
  return city2.society?.mansion.rooms.find((room) => MANSION_CATALOG.roomTypes[room.typeId].effects.some((effect) => effect.kind === "trainees"));
}
function trainingLimit(city2) {
  const yard = trainingYard(city2);
  return yard ? MANSION_CATALOG.roomTypes[yard.typeId].effects.reduce((sum2, effect) => sum2 + (effect.kind === "trainees" && effect.level <= yard.level ? effect.amount : 0), 0) : 0;
}
function trainingCount(npcs, playerSkill = null) {
  return Number(playerSkill !== null) + npcs.filter((npc) => npcTrainingSkill(npc) !== null).length;
}
function validTrainingCount(city2, npcs, playerSkill = null) {
  return trainingCount(npcs, playerSkill) <= trainingLimit(city2);
}
var TRAINING_REFUSALS = {
  INVALID_COMMAND: "Renew the contract before assigning training.",
  TRAINEE_LIMIT: "The Training Yard has no free trainee place."
};
function trainingRefusal(city2, npcs, playerSkill, npc, skill) {
  return trainingCandidateRefusal(trainingCount(npcs, playerSkill), trainingLimit(city2), playerSkill, npc, skill);
}
function trainingCandidateRefusal(used, limit, playerSkill, npc, skill) {
  if (skill === null) return null;
  if (npc && roleContractEnded(npc.household)) return "INVALID_COMMAND";
  const current = npc ? npcTrainingSkill(npc) : playerSkill;
  return used + Number(current === null) > limit ? "TRAINEE_LIMIT" : null;
}
function mansionResidentRole(household) {
  return roleContractEnded(household) ? null : household.role;
}
function isIntimateMansionRole(role) {
  return role === "fucktoy" || role === "concubine" || role === "wife";
}
var SUITE_MOVE_REFUSAL = "Only a Fucktoy, Concubine or Wife can move into the Master Suite.";
var MANSION_ROLE_REFUSALS = {
  ROLE_NOT_RESIDENT: "Choose a Mansion resident.",
  ROLE_CAP: "That Mansion role is full.",
  INVALID_COMMAND: "Renew the contract before assigning a role.",
  SUITE_ROLE_ONLY: "Move the resident out of the Master Suite before changing her role.",
  CONCUBINE_SOURCE: "Only a Fucktoy can become a Concubine.",
  WIFE_GATE: "A Wife needs to be a Concubine with Affection 80 and 2 expert parts."
};
function mansionRoleRefusal(city2, npcs, npc, role) {
  const { household } = npc;
  if (household.home !== MANSION_TILE_ID) return "ROLE_NOT_RESIDENT";
  if (role !== null && roleContractEnded(household)) return "INVALID_COMMAND";
  const room = city2.society?.mansion.rooms.find((row) => row.id === household.room);
  const suiteRoles = room && MANSION_CATALOG.roomTypes[room.typeId].suiteRoles;
  if (suiteRoles && (role === null || !suiteRoles.includes(role))) return "SUITE_ROLE_ONLY";
  const current = mansionResidentRole(household);
  if (role !== null && current !== role) {
    if (role === "concubine" && current !== "fucktoy") return "CONCUBINE_SOURCE";
    const cap2 = MANSION_CATALOG.roles[role].cap;
    if (cap2 !== null && npcs.filter((row) => row.household.home === MANSION_TILE_ID && mansionResidentRole(row.household) === role).length >= cap2)
      return "ROLE_CAP";
    if (role === "wife" && (current !== "concubine" || npc.character.relationshipToPlayer.affection < MANSION_CATALOG.wifeAffectionMin || Object.values(npc.life.sexExp).filter((part) => part.level === "expert").length < MANSION_CATALOG.wifeExpertParts))
      return "WIFE_GATE";
  }
  return null;
}
var starterTypes = Object.entries(MANSION_CATALOG.roomTypes).flatMap(([typeId, type]) => type.starter === null ? [] : [{ id: "room-" + type.starter, typeId, seq: type.starter }]).sort((a, b) => a.seq - b.seq);
function createMansionState() {
  return {
    rooms: starterTypes.map(({ id: id4, typeId }) => ({ id: id4, typeId, level: 1, furniture: [] })),
    nextRoomSeq: starterTypes.length + 1
  };
}
function createPlayerNeeds(week) {
  return { lust: 0, arousal: 0, graceEndsWeek: week + MANSION_CATALOG.needsGraceWeeks, trainingSkill: null };
}
function mansionLevel(city2) {
  const building = city2.tiles.find((tile) => tile.id === MANSION_TILE_ID)?.building;
  return building?.typeId === "mansion" ? building.level : void 0;
}
function isMansionBedForRoom(furnitureId, roomTypeId) {
  const piece = MANSION_CATALOG.furniture[furnitureId];
  return piece?.addsBed === true && piece.fitRooms.includes(roomTypeId);
}
function roomBeds(room) {
  const { beds } = MANSION_CATALOG.roomTypes[room.typeId];
  return beds + room.furniture.filter((id4) => isMansionBedForRoom(id4, room.typeId)).length;
}
function mansionResidents(state) {
  return state.npcs.filter((npc) => npc.household.home === MANSION_TILE_ID);
}
function roomOccupancy(npcs, roomId) {
  return npcs.filter((npc) => npc.household.room === roomId).length;
}
function canMoveToMansionRoom(city2, npcs, npc, room) {
  const { suiteRoles } = MANSION_CATALOG.roomTypes[room.typeId];
  const role = mansionResidentRole(npc.household);
  if (suiteRoles && (role === null || !suiteRoles.includes(role))) return "SUITE_ROLE_ONLY";
  if (npc.household.home !== MANSION_TILE_ID && mansionResidents({ npcs }).length >= homeBeds(city2, MANSION_TILE_ID)) return "MANSION_FULL";
  const occupiedByOthers = roomOccupancy(npcs, room.id) - Number(npc.household.room === room.id);
  return occupiedByOthers >= roomBeds(room) ? "ROOM_FULL" : null;
}
function mansionRecruitment(city2, npcs) {
  let firstRoomId = null;
  let free = 0;
  for (const room of city2.society?.mansion.rooms ?? []) {
    if (MANSION_CATALOG.roomTypes[room.typeId].suiteRoles !== null) continue;
    const space = Math.max(0, roomBeds(room) - roomOccupancy(npcs, room.id));
    if (space > 0 && firstRoomId === null) firstRoomId = room.id;
    free += space;
  }
  free = Math.max(0, Math.min(free, homeBeds(city2, MANSION_TILE_ID) - mansionResidents({ npcs }).length));
  return { free, roomId: free > 0 ? firstRoomId : null };
}

// packages/core/src/posts/rules.ts
function freePostPlaces(session, tileId) {
  const b = session.city.tiles.find((t) => t.id === tileId)?.building;
  return b ? Math.max(0, postPlaces(b.typeId, b.level) - session.npcs.reduce((n, npc) => n + Number(npc.postTileId === tileId), 0)) : 0;
}
function settlePostLeads(npcs, city2) {
  const buildings = new Map(city2.tiles.map((t) => [t.id, t.building])), groups4 = /* @__PURE__ */ new Map(), promoted = [];
  for (const npc of npcs) {
    if (npc.postTileId === null) {
      npc.postLead = false;
      continue;
    }
    const team = groups4.get(npc.postTileId) ?? [];
    team.push(npc);
    groups4.set(npc.postTileId, team);
  }
  for (const [tileId, team] of groups4) {
    if (team.some((n) => n.postLead))
      continue;
    const type = buildings.get(tileId)?.typeId, skill = type && NPC_POSTS.skills[type];
    if (!skill)
      continue;
    const lead = team.reduce((a, b) => b.character.skills[skill] > a.character.skills[skill] || b.character.skills[skill] === a.character.skills[skill] && b.character.id < a.character.id ? b : a);
    lead.postLead = true;
    promoted.push(lead.character.id);
  }
  return promoted;
}
function teamBonus(team, part) {
  if (!team)
    return 0;
  const values = new Map(team.members.map((m) => [m.id, Math.max(0, part(m.skills))])), lead = team.members.find((m) => m.lead), helpers = new Set(team.members.filter((m) => !m.lead).map((m) => m.id));
  if (lead)
    for (const [a, b] of team.rivals) {
      if (a === lead.id)
        helpers.delete(b);
      if (b === lead.id)
        helpers.delete(a);
    }
  for (const [a, b] of [...team.rivals].sort((a2, b2) => a2[0] < b2[0] ? -1 : a2[0] > b2[0] ? 1 : a2[1] < b2[1] ? -1 : 1))
    if (helpers.has(a) && helpers.has(b))
      helpers.delete(values.get(a) < values.get(b) ? a : values.get(a) > values.get(b) ? b : a > b ? a : b);
  return Math.floor(((lead ? values.get(lead.id) : 0) * NPC_POSTS.helperDivisor + [...helpers].reduce((sum2, id4) => sum2 + values.get(id4), 0)) / NPC_POSTS.helperDivisor);
}
function buildPostWork(city2, npcs, bonds = []) {
  const tiles = new Map(city2.tiles.map((tile) => [tile.id, tile])), people = /* @__PURE__ */ new Map(), posts = {}, workedAt = /* @__PURE__ */ new Map(), neighbours = /* @__PURE__ */ new Map();
  const equipped = city2.society.items.equipped;
  for (const npc of npcs) {
    const id4 = npc.character.id;
    people.set(id4, npc);
    neighbours.set(id4, { friend: false, rival: false });
    if (!npc.postTileId || !npcCityPostActive(npc) || !npc.life.working)
      continue;
    const b = tiles.get(npc.postTileId)?.building;
    const worn = Object.values(Object.hasOwn(equipped, id4) ? equipped[id4] : {}).map((i) => ITEM_CATALOG[i.defId]);
    const home = tiles.get(npc.household.home);
    const attendanceCity = { ...city2, tiles: home ? [home] : [] };
    const skills2 = ntrPostSkills(attendanceCity, npc, effectiveSkills(npcSkills(npc), worn, npc.character.socialClass, b?.typeId));
    if (!skills2)
      continue;
    const team = posts[npc.postTileId] ??= { members: [], rivals: [], leadTraits: [] };
    team.members.push({ id: id4, lead: npc.postLead, skills: skills2 });
    if (npc.postLead)
      team.leadTraits = worn.filter((d) => isWearable(d) && isOpenItemSlot(d.slot) && (!d.exclusiveClass || d.exclusiveClass === npc.character.socialClass) && d.trait).map((d) => d.trait);
    if (b?.enabled)
      workedAt.set(id4, npc.postTileId);
  }
  for (const bond of bonds) {
    const a = people.get(bond.a), b = people.get(bond.b);
    if (!a || !b)
      continue;
    const samePost = workedAt.has(bond.a) && workedAt.get(bond.a) === workedAt.get(bond.b);
    if (samePost || a.household.home === b.household.home)
      for (const id4 of [bond.a, bond.b]) {
        const row = neighbours.get(id4);
        row.friend ||= bond.closeness >= NPC_POSTS.friendMin;
        row.rival ||= bond.rivalry >= NPC_POSTS.rivalMin;
      }
    if (bond.rivalry >= NPC_POSTS.rivalMin && a.postTileId !== null && a.postTileId === b.postTileId) {
      const team = posts[a.postTileId];
      if (team?.members.some((m) => m.id === bond.a) && team.members.some((m) => m.id === bond.b))
        team.rivals.push([bond.a, bond.b]);
    }
  }
  for (const team of Object.values(posts))
    team.members.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  return { posts, workedAt, neighbours };
}
function buildPostTeams(city2, npcs, bonds = []) {
  return buildPostWork(city2, npcs, bonds).posts;
}

// packages/core/src/data/items.json
var items_default = {
  definitions: {
    "common-weapon": {
      name: "Plain Weapon",
      category: "equipment",
      rarity: "common",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-weapon": {
      name: "Fine Weapon",
      category: "equipment",
      rarity: "rare",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      basePriceMilli: 15e3
    },
    "common-earrings": {
      name: "Plain Earrings",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-earrings": {
      name: "Fine Earrings",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      basePriceMilli: 15e3
    },
    "common-necklace": {
      name: "Plain Necklace",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-necklace": {
      name: "Fine Necklace",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      basePriceMilli: 15e3
    },
    "common-ring": {
      name: "Plain Ring",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-ring": {
      name: "Fine Ring",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 15e3
    },
    "common-hand": {
      name: "Plain Hand",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-hand": {
      name: "Fine Hand",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      basePriceMilli: 15e3
    },
    "common-top": {
      name: "Plain Top",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "top",
      mainStat: "combat",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-top": {
      name: "Fine Top",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "common-bottom": {
      name: "Plain Bottom",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-bottom": {
      name: "Fine Bottom",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "common-shoes": {
      name: "Plain Shoes",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-shoes": {
      name: "Fine Shoes",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "epic-weapon": {
      name: "Masterwork weapon",
      category: "equipment",
      rarity: "epic",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-top": {
      name: "Masterwork top",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "top",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-hand": {
      name: "Masterwork hand",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "hand",
      mainStat: "management",
      secondaryStat: "medical",
      basePriceMilli: 4e4
    },
    "epic-necklace": {
      name: "Masterwork necklace",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "necklace",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 4e4
    },
    "wardens-oath": {
      name: "Warden's Oath",
      category: "equipment",
      rarity: "legendary",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "management",
      trait: "warden",
      basePriceMilli: 0
    },
    "crown-of-embers": {
      name: "Crown of Embers",
      category: "accessory",
      rarity: "legendary",
      kind: "player",
      slot: "earrings",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 5,
      trait: "crown",
      basePriceMilli: 0
    },
    "ironhide-gloves": {
      name: "Ironhide Gloves",
      category: "accessory",
      rarity: "legendary",
      kind: "player",
      slot: "hand",
      mainStat: "medical",
      secondaryStat: "combat",
      regen: 5,
      trait: "ironhide",
      basePriceMilli: 0
    },
    "ledger-of-plenty": {
      name: "Ledger of Plenty",
      category: "accessory",
      rarity: "legendary",
      kind: "npc",
      slot: "necklace",
      mainStat: "technical",
      secondaryStat: "management",
      trait: "ledger",
      basePriceMilli: 0
    },
    "common-set": {
      name: "Travelling Set",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "set",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 15e3
    },
    "rare-set": {
      name: "Steward Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "heal-potion-1": {
      name: "Heal Potion I",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "heal-potion-2": {
      name: "Heal Potion II",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "heal-potion-3": {
      name: "Heal Potion III",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 15e3
    },
    iron: {
      name: "Iron",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    silver: {
      name: "Silver",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    gold: {
      name: "Gold",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    ruby: {
      name: "Ruby",
      category: "material",
      rarity: "legendary",
      basePriceMilli: 0,
      building: [
        "mine"
      ],
      family: "metal"
    },
    glass: {
      name: "Glass",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    nitrate: {
      name: "Nitrate",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    amethyst: {
      name: "Amethyst",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    paper: {
      name: "Paper",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "logging"
      ],
      family: "paper"
    },
    rubber: {
      name: "Rubber",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "logging"
      ],
      family: "paper"
    },
    linen: {
      name: "Linen",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    wool: {
      name: "Wool",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    silk: {
      name: "Silk",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    "green-leaf": {
      name: "Green Leaf",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "red-leaf": {
      name: "Red Leaf",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "purple-leaf": {
      name: "Purple Leaf",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "common-weapon-npc": {
      name: "Retainer's Plain Weapon",
      category: "equipment",
      rarity: "common",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      basePriceMilli: 5e3
    },
    "rare-weapon-player": {
      name: "Lord's Fine Weapon",
      category: "equipment",
      rarity: "rare",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-weapon-npc": {
      name: "Retainer's Masterwork Weapon",
      category: "equipment",
      rarity: "epic",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      basePriceMilli: 4e4
    },
    "common-earrings-npc": {
      name: "Retainer's Plain Earrings",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      basePriceMilli: 5e3
    },
    "rare-earrings-player": {
      name: "Lord's Fine Earrings",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-earrings-player": {
      name: "Lord's Masterwork Earrings",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-earrings-npc": {
      name: "Retainer's Masterwork Earrings",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      basePriceMilli: 4e4
    },
    "common-necklace-npc": {
      name: "Retainer's Plain Necklace",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "necklace",
      mainStat: "management",
      basePriceMilli: 5e3
    },
    "rare-necklace-player": {
      name: "Lord's Fine Necklace",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-necklace-player": {
      name: "Lord's Masterwork Necklace",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "common-ring-npc": {
      name: "Retainer's Plain Ring",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      basePriceMilli: 5e3
    },
    "rare-ring-player": {
      name: "Lord's Fine Ring",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-ring-player": {
      name: "Lord's Masterwork Ring",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-ring-npc": {
      name: "Retainer's Masterwork Ring",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 4e4
    },
    "common-hand-npc": {
      name: "Retainer's Plain Hand",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "hand",
      mainStat: "technical",
      basePriceMilli: 5e3
    },
    "rare-hand-player": {
      name: "Lord's Fine Hand",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-hand-player": {
      name: "Lord's Masterwork Hand",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      regen: 3,
      basePriceMilli: 4e4
    },
    "common-top-npc": {
      name: "Retainer's Plain Top",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-top-player": {
      name: "Lord's Fine Top",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "top",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-top-npc": {
      name: "Retainer's Masterwork Top",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 1,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-bottom-npc": {
      name: "Retainer's Plain Bottom",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-bottom-player": {
      name: "Lord's Fine Bottom",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-bottom-player": {
      name: "Lord's Masterwork Bottom",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-bottom-npc": {
      name: "Retainer's Masterwork Bottom",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 1,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-shoes-npc": {
      name: "Retainer's Plain Shoes",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-shoes-player": {
      name: "Lord's Fine Shoes",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-shoes-player": {
      name: "Lord's Masterwork Shoes",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-shoes-npc": {
      name: "Retainer's Masterwork Shoes",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-set-npc": {
      name: "Retainer's Travelling Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-set-player": {
      name: "Lord's Steward Set",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 45e3
    },
    "epic-set-player": {
      name: "Lord's Noble Set",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 3,
      basePriceMilli: 12e4
    },
    "epic-set-npc": {
      name: "Retainer's Noble Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-labour-set": {
      name: "Plain Labour Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-labour-set": {
      name: "Fine Labour Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "management",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-labour-set": {
      name: "Masterwork Labour Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "management",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-craft-set": {
      name: "Plain Craft Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-craft-set": {
      name: "Fine Craft Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "negotiation",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-craft-set": {
      name: "Masterwork Craft Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "negotiation",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-trade-set": {
      name: "Plain Trade Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-trade-set": {
      name: "Fine Trade Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      secondaryStat: "management",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-trade-set": {
      name: "Masterwork Trade Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      secondaryStat: "management",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-guard-set": {
      name: "Plain Guard Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-guard-set": {
      name: "Fine Guard Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      secondaryStat: "technical",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-guard-set": {
      name: "Masterwork Guard Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      secondaryStat: "technical",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-care-set": {
      name: "Plain Care Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-care-set": {
      name: "Fine Care Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      secondaryStat: "management",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-care-set": {
      name: "Masterwork Care Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      secondaryStat: "management",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-lewd-set": {
      name: "Plain Lewd Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 2,
      basePriceMilli: 15e3
    },
    "rare-lewd-set": {
      name: "Fine Lewd Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 5,
      basePriceMilli: 45e3
    },
    "epic-lewd-set": {
      name: "Masterwork Lewd Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 10,
      basePriceMilli: 12e4
    },
    "ointment-1": {
      name: "Ointment I",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "ointment-2": {
      name: "Ointment II",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "ointment-3": {
      name: "Ointment III",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 15e3
    },
    "fresh-perfume": {
      name: "Fresh Perfume",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "rose-perfume": {
      name: "Rose Perfume",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "nipple-ring": {
      name: "Nipple Ring",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 3
      },
      basePriceMilli: 5e3
    },
    "nipple-barbell": {
      name: "Nipple Barbell",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 4
      },
      basePriceMilli: 15e3
    },
    "gem-barbell": {
      name: "Gem Barbell",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 5
      },
      basePriceMilli: 4e4
    },
    "bullet-vibrator": {
      name: "Bullet Vibrator",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "vagina",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    dildo: {
      name: "Dildo",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "vagina",
      intimate: {
        type: "toy",
        arousal: 3
      },
      basePriceMilli: 15e3
    },
    buttplug: {
      name: "Buttplug",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "anus",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    "gem-buttplug": {
      name: "Gem Buttplug",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "anus",
      intimate: {
        type: "toy",
        arousal: 4
      },
      basePriceMilli: 4e4
    },
    "mouth-gag": {
      name: "Mouth Gag",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "mouth",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    "lace-bra": {
      name: "Lace Bra",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 2,
      basePriceMilli: 5e3
    },
    "satin-bra": {
      name: "Satin Bra",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 4,
      basePriceMilli: 15e3
    },
    "silk-bra": {
      name: "Silk Bra",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 6,
      basePriceMilli: 4e4
    },
    "lace-panties": {
      name: "Lace Panties",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 2,
      basePriceMilli: 5e3
    },
    "satin-panties": {
      name: "Satin Panties",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 4,
      basePriceMilli: 15e3
    },
    "silk-panties": {
      name: "Silk Panties",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 6,
      basePriceMilli: 4e4
    },
    "used-condom": {
      name: "Used Condom",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "necklace",
      intimate: {
        type: "keepsake",
        arousal: 1
      },
      basePriceMilli: 0
    },
    "lust-potion": {
      name: "Lust Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "love-potion": {
      name: "Love Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "berserker-potion": {
      name: "Berserker Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "mindbreak-potion": {
      name: "Mindbreak Potion",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 4e4
    },
    condom: {
      name: "Condom",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "magic-condom": {
      name: "Magic Condom",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "lust-book": {
      name: "Lust Book",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "perverse-book": {
      name: "Perverse Book",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "magic-book": {
      name: "Magic Book",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 3e4
    },
    "rose-quartz": {
      name: "Rose Quartz",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "maiden-pearl": {
      name: "Maiden Pearl",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    steel: {
      name: "Steel",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      family: "metal"
    },
    water: {
      name: "Water",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "purple-powder": {
      name: "Purple Powder",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "black-powder": {
      name: "Black Powder",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "purple-paint": {
      name: "Purple Paint",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "black-paint": {
      name: "Black Paint",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    book: {
      name: "Book",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "lychee-lipstick": {
      name: "Lychee Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "cherry-lipstick": {
      name: "Cherry Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "strawberry-lipstick": {
      name: "Strawberry Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "peach-lipstick": {
      name: "Peach Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "grape-lipstick": {
      name: "Grape Lipstick",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "blackberry-lipstick": {
      name: "Blackberry Lipstick",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    }
  },
  ITEM_TRIAL: {
    marker: "TRIAL",
    bonuses: {
      common: {
        main: 2,
        secondary: 0,
        regen: 1
      },
      rare: {
        main: 4,
        secondary: 1,
        regen: 2
      },
      epic: {
        main: 8,
        secondary: 2,
        regen: 3
      },
      legendary: {
        main: 12,
        secondary: 4,
        regen: 5
      }
    },
    setMultiplier: 3,
    marketCounts: {
      common: 4,
      rare: 2,
      epic: 2
    },
    marketPricesMilli: {
      common: 5e3,
      rare: 15e3,
      epic: 4e4
    },
    resaleBps: 3e3,
    potionPricesMilli: {
      "1": 3e3,
      "2": 8e3,
      "3": 15e3
    },
    potionHeal: {
      "1": 5,
      "2": 10,
      "3": 15
    },
    findOddsBps: {
      common: 2500,
      rare: 1e3,
      epic: 600
    },
    materialOddsBps: {
      common: 2e3,
      rare: 600,
      epic: 200,
      legendary: 50
    },
    stackCap: 999,
    inventoryCap: 50,
    consumableCap: 50,
    storageCap: 20,
    storageWeeks: 3,
    effects: {
      threshold: 50,
      outputStep: 5,
      outputPercent: 1,
      outputCapPercent: 10,
      securityStep: 10,
      securityCap: 5,
      authorityStep: 10,
      marketStep: 5,
      marketCapPercent: 10,
      fatalStep: 5,
      fatalCap: 10,
      woundStep: 10,
      woundFloor: 10,
      wardenSecurity: 3,
      crownAuthority: 3,
      ironhideWoundReduction: 5,
      ledgerOutputPercent: 5
    }
  }
};

// packages/core/src/data/recipes.json
var recipes_default = {
  recipes: {
    "refine-silver": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "iron",
          count: 2
        }
      ],
      output: "silver",
      feeMilli: 1e3
    },
    "refine-gold": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "silver",
          count: 2
        }
      ],
      output: "gold",
      feeMilli: 3e3
    },
    "refine-nitrate": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "glass",
          count: 2
        }
      ],
      output: "nitrate",
      feeMilli: 1e3
    },
    "refine-amethyst": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nitrate",
          count: 2
        }
      ],
      output: "amethyst",
      feeMilli: 3e3
    },
    "refine-wool": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "wool",
      feeMilli: 1e3
    },
    "refine-silk": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "wool",
          count: 2
        }
      ],
      output: "silk",
      feeMilli: 3e3
    },
    "refine-red-leaf": {
      kind: "refine",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "red-leaf",
      feeMilli: 1e3
    },
    "refine-purple-leaf": {
      kind: "refine",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 2
        }
      ],
      output: "purple-leaf",
      feeMilli: 3e3
    },
    "upgrade-rare-weapon-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-weapon",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-weapon-player",
      feeMilli: 3e3
    },
    "upgrade-rare-weapon": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-weapon-npc",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-weapon",
      feeMilli: 3e3
    },
    "upgrade-epic-weapon": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-weapon-player",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-weapon",
      feeMilli: 8e3
    },
    "upgrade-epic-weapon-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-weapon",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-weapon-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-earrings-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-earrings",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-earrings-player",
      feeMilli: 3e3
    },
    "upgrade-rare-earrings": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-earrings-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-earrings",
      feeMilli: 3e3
    },
    "upgrade-epic-earrings-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-earrings-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-earrings-player",
      feeMilli: 8e3
    },
    "upgrade-epic-earrings-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-earrings",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-earrings-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-necklace-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-necklace",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-necklace-player",
      feeMilli: 3e3
    },
    "upgrade-rare-necklace": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-necklace-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-necklace",
      feeMilli: 3e3
    },
    "upgrade-epic-necklace-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-necklace-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-necklace-player",
      feeMilli: 8e3
    },
    "upgrade-epic-necklace": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-necklace",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-necklace",
      feeMilli: 8e3
    },
    "upgrade-rare-ring-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-ring",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-ring-player",
      feeMilli: 3e3
    },
    "upgrade-rare-ring": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-ring-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-ring",
      feeMilli: 3e3
    },
    "upgrade-epic-ring-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-ring-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-ring-player",
      feeMilli: 8e3
    },
    "upgrade-epic-ring-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-ring",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-ring-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-hand-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-hand",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-hand-player",
      feeMilli: 3e3
    },
    "upgrade-rare-hand": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-hand-npc",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-hand",
      feeMilli: 3e3
    },
    "upgrade-epic-hand-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-hand-player",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-hand-player",
      feeMilli: 8e3
    },
    "upgrade-epic-hand": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-hand",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-hand",
      feeMilli: 8e3
    },
    "upgrade-rare-top-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-top",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-top-player",
      feeMilli: 3e3
    },
    "upgrade-rare-top": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-top-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-top",
      feeMilli: 3e3
    },
    "upgrade-epic-top": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-top-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-top",
      feeMilli: 8e3
    },
    "upgrade-epic-top-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-top",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-top-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-bottom-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-bottom",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-bottom-player",
      feeMilli: 3e3
    },
    "upgrade-rare-bottom": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-bottom-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-bottom",
      feeMilli: 3e3
    },
    "upgrade-epic-bottom-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-bottom-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-bottom-player",
      feeMilli: 8e3
    },
    "upgrade-epic-bottom-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-bottom",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-bottom-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-shoes-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-shoes",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-shoes-player",
      feeMilli: 3e3
    },
    "upgrade-rare-shoes": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-shoes-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-shoes",
      feeMilli: 3e3
    },
    "upgrade-epic-shoes-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-shoes-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-shoes-player",
      feeMilli: 8e3
    },
    "upgrade-epic-shoes-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-shoes",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-shoes-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-set-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-set-player",
      feeMilli: 3e3
    },
    "upgrade-rare-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-set-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-set",
      feeMilli: 3e3
    },
    "upgrade-epic-set-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-set-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-set-player",
      feeMilli: 8e3
    },
    "upgrade-epic-set-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-set-npc",
      feeMilli: 8e3
    },
    "upgrade-heal-potion-2": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "heal-potion-1",
          count: 1
        },
        {
          defId: "red-leaf",
          count: 1
        }
      ],
      output: "heal-potion-2",
      feeMilli: 2e3
    },
    "upgrade-heal-potion-3": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "heal-potion-2",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "heal-potion-3",
      feeMilli: 4e3
    },
    "brew-heal-potion-1": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "heal-potion-1",
      feeMilli: 1e3
    },
    "upgrade-rare-labour-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-labour-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-labour-set",
      feeMilli: 3e3
    },
    "upgrade-epic-labour-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-labour-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-labour-set",
      feeMilli: 8e3
    },
    "upgrade-rare-craft-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-craft-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-craft-set",
      feeMilli: 3e3
    },
    "upgrade-epic-craft-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-craft-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-craft-set",
      feeMilli: 8e3
    },
    "upgrade-rare-trade-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-trade-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-trade-set",
      feeMilli: 3e3
    },
    "upgrade-epic-trade-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-trade-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-trade-set",
      feeMilli: 8e3
    },
    "upgrade-rare-guard-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-guard-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-guard-set",
      feeMilli: 3e3
    },
    "upgrade-epic-guard-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-guard-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-guard-set",
      feeMilli: 8e3
    },
    "upgrade-rare-care-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-care-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-care-set",
      feeMilli: 3e3
    },
    "upgrade-epic-care-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-care-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-care-set",
      feeMilli: 8e3
    },
    "upgrade-rare-lewd-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-lewd-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-lewd-set",
      feeMilli: 3e3
    },
    "upgrade-epic-lewd-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-lewd-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-lewd-set",
      feeMilli: 8e3
    },
    "upgrade-ointment-2": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "ointment-1",
          count: 1
        },
        {
          defId: "red-leaf",
          count: 1
        }
      ],
      output: "ointment-2",
      feeMilli: 2e3
    },
    "upgrade-ointment-3": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "ointment-2",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "ointment-3",
      feeMilli: 4e3
    },
    "brew-ointment-1": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "ointment-1",
      feeMilli: 1e3
    },
    "make-condom": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 2
        }
      ],
      output: "condom",
      feeMilli: 1e3
    },
    "make-purple-paint": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "water",
          count: 1
        },
        {
          defId: "purple-powder",
          count: 1
        }
      ],
      output: "purple-paint",
      feeMilli: 1e3
    },
    "make-magic-condom": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "purple-paint",
          count: 1
        },
        {
          defId: "condom",
          count: 1
        }
      ],
      output: "magic-condom",
      feeMilli: 3e3
    },
    "make-dildo": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "steel",
          count: 1
        },
        {
          defId: "rubber",
          count: 1
        }
      ],
      output: "dildo",
      feeMilli: 3e3
    },
    "make-black-paint": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "water",
          count: 1
        },
        {
          defId: "black-powder",
          count: 1
        }
      ],
      output: "black-paint",
      feeMilli: 1e3
    },
    "make-buttplug": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "black-paint",
          count: 1
        },
        {
          defId: "rubber",
          count: 1
        }
      ],
      output: "buttplug",
      feeMilli: 1e3
    },
    "make-gem-buttplug": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "buttplug",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "gem-buttplug",
      feeMilli: 1e4
    },
    "make-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "paper",
          count: 2
        }
      ],
      output: "book",
      feeMilli: 1e3
    },
    "make-magic-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "magic-book",
      feeMilli: 8e3
    },
    "make-lust-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "dildo",
          count: 1
        }
      ],
      output: "lust-book",
      feeMilli: 3e3
    },
    "make-perverse-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "buttplug",
          count: 1
        }
      ],
      output: "perverse-book",
      feeMilli: 3e3
    },
    "make-nipple-ring": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "iron",
          count: 2
        }
      ],
      output: "nipple-ring",
      feeMilli: 1e3
    },
    "upgrade-nipple-barbell": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nipple-ring",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "nipple-barbell",
      feeMilli: 3e3
    },
    "upgrade-gem-barbell": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nipple-barbell",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "gem-barbell",
      feeMilli: 8e3
    },
    "make-mouth-gag": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 1
        },
        {
          defId: "linen",
          count: 1
        }
      ],
      output: "mouth-gag",
      feeMilli: 1e3
    },
    "make-bullet-vibrator": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 1
        },
        {
          defId: "iron",
          count: 1
        }
      ],
      output: "bullet-vibrator",
      feeMilli: 1e3
    },
    "make-lace-bra": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "lace-bra",
      feeMilli: 1e3
    },
    "upgrade-satin-bra": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "lace-bra",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "satin-bra",
      feeMilli: 3e3
    },
    "upgrade-silk-bra": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "satin-bra",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "silk-bra",
      feeMilli: 8e3
    },
    "make-lace-panties": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "lace-panties",
      feeMilli: 1e3
    },
    "upgrade-satin-panties": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "lace-panties",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "satin-panties",
      feeMilli: 3e3
    },
    "upgrade-silk-panties": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "satin-panties",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "silk-panties",
      feeMilli: 8e3
    },
    "make-lust-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 2
        }
      ],
      output: "lust-potion",
      feeMilli: 2e3
    },
    "make-love-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "love-potion",
      feeMilli: 2e3
    },
    "make-berserker-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 1
        },
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "berserker-potion",
      feeMilli: 2e3
    },
    "make-mindbreak-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "purple-leaf",
          count: 2
        }
      ],
      output: "mindbreak-potion",
      feeMilli: 8e3
    }
  },
  CRAFT_TRIAL: {
    marker: "TRIAL",
    queueCap: 6,
    skillSteps: [
      60,
      80
    ],
    drugStoreBase: 1,
    slotFamily: {
      weapon: "metal",
      earrings: "mineral",
      necklace: "mineral",
      ring: "mineral",
      hand: "metal",
      top: "cloth",
      bottom: "cloth",
      shoes: "cloth",
      set: "cloth",
      nipple: "metal",
      vagina: "paper",
      anus: "paper",
      mouth: "paper",
      bra: "cloth",
      panties: "cloth"
    },
    fees: {
      refine: {
        rare: 1e3,
        epic: 3e3
      },
      upgrade: {
        rare: 3e3,
        epic: 8e3
      },
      potion: {
        "1": 1e3,
        "2": 2e3,
        "3": 4e3
      },
      fixed: {
        condom: 1e3,
        "purple-paint": 1e3,
        "magic-condom": 3e3,
        dildo: 3e3,
        "black-paint": 1e3,
        buttplug: 1e3,
        "gem-buttplug": 1e4,
        book: 1e3,
        "magic-book": 8e3,
        "lust-book": 3e3,
        "perverse-book": 3e3,
        "nipple-ring": 1e3,
        "mouth-gag": 1e3,
        "bullet-vibrator": 1e3,
        "lace-bra": 1e3,
        "lace-panties": 1e3,
        "lust-potion": 2e3,
        "love-potion": 2e3,
        "berserker-potion": 2e3,
        "mindbreak-potion": 8e3
      }
    },
    brews: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion"
    ]
  }
};

// packages/core/src/trial/recipes.ts
var data = shipped(recipes_default);
var RECIPES = deepFreeze(data.recipes);
var CRAFT_TRIAL = deepFreeze(data.CRAFT_TRIAL);
function recipeOutputTier(id4) {
  if (!Object.hasOwn(RECIPES, id4)) throw new CatalogError(`recipes.json#${id4}`, "id", "unknown recipe id");
  return ITEM_CATALOG[RECIPES[id4].output].rarity;
}

// packages/core/src/trial/items.ts
var catalog2 = shipped(items_default);
var ITEM_CATALOG = deepFreeze(catalog2.definitions);
var ITEM_TRIAL = deepFreeze(catalog2.ITEM_TRIAL);
var ITEM_GOAL_IDS = Object.freeze(["calm", "authority", "week52", "research"]);
var ITEM_STREAM_SALT = Object.freeze({ market: 1230261553, find: 1230259761, material: 1230261554, legendary: 1230261297, steel: 1230263089, drug: 1230259249 });
function itemRandom(seed, week, stream) {
  return createSeededRandom(mixSeed(mixSeed(seed, week), ITEM_STREAM_SALT[stream]));
}
function drawItemMarket(seed, week) {
  const rng = itemRandom(seed, week, "market");
  const market = [];
  for (const rarity of ["common", "rare", "epic"]) {
    const pool = Object.keys(ITEM_CATALOG).filter((id4) => isMarketItem(ITEM_CATALOG[id4]) && ITEM_CATALOG[id4].rarity === rarity);
    for (let i = 0; i < ITEM_TRIAL.marketCounts[rarity]; i++) market.push({ defId: pool[Math.floor(rng() * pool.length)], priceMilli: ITEM_TRIAL.marketPricesMilli[rarity] });
  }
  return market;
}
var SHELF_RARITIES = ["common", "rare", "epic"];
var DRUG_SHELF_POOL = Object.fromEntries(SHELF_RARITIES.map((rarity) => [rarity, Object.keys(ITEM_CATALOG).filter((id4) => ITEM_CATALOG[id4].rarity === rarity && (Object.hasOwn(NPC_CONDITION.stones, id4) || !!ITEM_CATALOG[id4].intimate && ITEM_CATALOG[id4].intimate.type !== "keepsake"))]));
function drawDrugShelf(seed, week) {
  const rng = itemRandom(seed, week, "drug");
  return SHELF_RARITIES.flatMap((rarity) => Array.from({ length: NPC_CONDITION.drugStore.shelf[rarity] }, () => {
    const pool = DRUG_SHELF_POOL[rarity], defId = pool[Math.floor(rng() * pool.length)];
    return { defId, priceMilli: ITEM_CATALOG[defId].basePriceMilli };
  }));
}
function drawItemRarity(odds, rng) {
  const roll = Math.floor(rng() * 1e4);
  let boundary = 0;
  for (const rarity of ["common", "rare", "epic", "legendary"]) {
    boundary += odds[rarity] ?? 0;
    if (roll < boundary) return rarity;
  }
  return null;
}
function createItemsState(seed) {
  return {
    nextItemId: 1,
    inventory: [],
    consumables: [],
    materials: {},
    storage: [],
    equipped: {},
    market: drawItemMarket(seed, 1),
    goals: { calm: false, authority: false, week52: false, research: false, rebellionSeen: false, authorityStreak: 0 },
    drugShelf: drawDrugShelf(seed, 1)
  };
}
function hasRoomFor(items, count16) {
  return Math.max(0, ITEM_TRIAL.inventoryCap - items.inventory.length) + ITEM_TRIAL.storageCap - items.storage.length >= count16;
}
function returnItems(items, list3, week) {
  const expiresWeek = week + ITEM_TRIAL.storageWeeks;
  if (!hasRoomFor(items, list3.length) || !Number.isSafeInteger(expiresWeek)) return null;
  const next = { ...items, inventory: [...items.inventory], storage: [...items.storage], equipped: { ...items.equipped } };
  for (const { id: id4, defId } of [...list3].sort((a, b) => a.id - b.id)) {
    if (next.inventory.length < ITEM_TRIAL.inventoryCap) next.inventory.push({ id: id4, defId });
    else next.storage.push({ item: { id: id4, defId }, expiresWeek });
  }
  next.inventory.sort((a, b) => a.id - b.id);
  next.storage.sort((a, b) => a.item.id - b.item.id);
  return next;
}
function returnEquippedToStorage(items, characterId, week) {
  const worn = Object.hasOwn(items.equipped, characterId) ? Object.values(items.equipped[characterId]) : [];
  if (!worn.length) return items;
  const next = returnItems(items, worn, week);
  if (!next) return null;
  delete next.equipped[characterId];
  return next;
}
function takeOffItems(items, characterId, slots, week) {
  const worn = Object.entries(items.equipped[characterId]);
  const next = returnItems(items, worn.filter(([slot]) => slots.includes(slot)).map(([, item]) => item), week);
  if (!next) return null;
  next.equipped[characterId] = Object.fromEntries(worn.filter(([slot]) => !slots.includes(slot)));
  const first = (pieces) => Object.values(pieces)[0].id;
  next.equipped = Object.fromEntries(Object.entries(next.equipped).filter(([, pieces]) => Object.keys(pieces).length).sort((a, b) => first(a[1]) - first(b[1])));
  return next;
}
var isWearable = (d) => ["equipment", "accessory", "outfit"].includes(d.category);
var isMarketItem = (d) => isWearable(d) && !d.intimate;
var NPC_ONLY_SLOTS = Object.freeze(["nipple", "vagina", "anus", "mouth", "bra", "panties"]);
var OPEN_SLOTS = /* @__PURE__ */ new Set(["weapon", "earrings", "necklace", "ring", "hand", "top", "bottom", "shoes", "set", ...NPC_ONLY_SLOTS]);
var isOpenItemSlot = (slot) => OPEN_SLOTS.has(slot);
var count7 = (v) => Number.isSafeInteger(v) && v >= 0;
var plain = (v) => !!v && typeof v === "object" && hasWeeklyKeys(v, Object.keys(v));
var orderedKeys = (v, keys2) => hasWeeklyKeys(v, keys2, true);
var INSTANCE_KEYS = ["id", "defId"];
function isItemsState(raw, characterIds) {
  try {
    const keys2 = ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf"];
    if (plain(raw) && Object.hasOwn(raw, "workshops")) keys2.push("workshops");
    if (!orderedKeys(raw, keys2) || !count7(raw.nextItemId) || raw.nextItemId < 1) return false;
    const nextItemId = raw.nextItemId, ids3 = /* @__PURE__ */ new Set();
    const instance = (v, category) => {
      if (!orderedKeys(v, INSTANCE_KEYS) || !count7(v.id) || v.id < 1 || v.id >= nextItemId || ids3.has(v.id) || typeof v.defId !== "string" || !Object.hasOwn(ITEM_CATALOG, v.defId)) return false;
      const d = ITEM_CATALOG[v.defId];
      if (!isWearable(d) && d.category !== "consumable") return false;
      if (category === "wearable" && !isWearable(d) || category === "consumable" && d.category !== "consumable") return false;
      ids3.add(v.id);
      return true;
    };
    const inventory = readDenseArray(raw.inventory), consumables = readDenseArray(raw.consumables), storage = readDenseArray(raw.storage), market = readDenseArray(raw.market), drugShelf = readDenseArray(raw.drugShelf);
    if (!inventory || !consumables || !storage || !market || !drugShelf || drugShelf.length > Object.values(NPC_CONDITION.drugStore.shelf).reduce((a, b) => a + b, 0) || inventory.length > ITEM_TRIAL.inventoryCap || consumables.length > ITEM_TRIAL.consumableCap || storage.length > ITEM_TRIAL.storageCap || market.length > Object.values(ITEM_TRIAL.marketCounts).reduce((a, b) => a + b, 0)) return false;
    for (const [list3, category] of [[inventory, "wearable"], [consumables, "consumable"]]) {
      let previousId = 0;
      for (const item of list3) {
        if (!instance(item, category) || item.id <= previousId) return false;
        previousId = item.id;
      }
    }
    let previousStorageId = 0;
    for (const entry of storage) {
      if (!orderedKeys(entry, ["item", "expiresWeek"]) || !count7(entry.expiresWeek) || entry.expiresWeek < 1 || !instance(entry.item, "any") || entry.item.id <= previousStorageId) return false;
      previousStorageId = entry.item.id;
    }
    if (!plain(raw.materials) || !Object.entries(raw.materials).every(([id4, n]) => Object.hasOwn(ITEM_CATALOG, id4) && ITEM_CATALOG[id4].category === "material" && count7(n) && n >= 1 && n <= ITEM_TRIAL.stackCap)) return false;
    if (!plain(raw.equipped)) return false;
    const known5 = new Set(characterIds);
    const ownerFirstIds = [];
    for (const [characterId, worn] of Object.entries(raw.equipped)) {
      if (!known5.has(characterId) || !plain(worn) || !Object.keys(worn).length) return false;
      if (Object.hasOwn(worn, "set") && ["top", "bottom", "shoes"].some((s) => Object.hasOwn(worn, s))) return false;
      let previousWornId = 0;
      for (const [slot, item] of Object.entries(worn)) {
        if (!isOpenItemSlot(slot) || !instance(item, "wearable") || item.id <= previousWornId) return false;
        if (previousWornId === 0) ownerFirstIds.push([characterId, item.id]);
        previousWornId = item.id;
        const d = ITEM_CATALOG[item.defId];
        if (d.slot !== slot || d.kind !== (characterId === "player" ? "player" : "npc")) return false;
      }
    }
    const ownerKeys = Object.keys(Object.fromEntries(ownerFirstIds.sort((a, b) => a[1] - b[1])));
    if (!Object.keys(raw.equipped).every((key, i) => key === ownerKeys[i])) return false;
    if (!market.every((v) => hasWeeklyKeys(v, ["defId", "priceMilli"]) && typeof v.defId === "string" && Object.hasOwn(ITEM_CATALOG, v.defId) && isMarketItem(ITEM_CATALOG[v.defId]) && ITEM_CATALOG[v.defId].rarity !== "legendary" && count7(v.priceMilli))) return false;
    const tiers3 = drugShelf.map((v) => hasWeeklyKeys(v, ["defId", "priceMilli"]) ? SHELF_RARITIES.findIndex((rarity) => DRUG_SHELF_POOL[rarity].includes(v.defId)) : -1);
    if (!tiers3.every((tier2, i) => tier2 >= (tiers3[i - 1] ?? 0) && drugShelf[i].priceMilli === ITEM_CATALOG[drugShelf[i].defId].basePriceMilli) || SHELF_RARITIES.some((rarity, tier2) => tiers3.filter((t) => t === tier2).length > NPC_CONDITION.drugStore.shelf[rarity])) return false;
    if (!plain(raw.goals)) return false;
    const goals2 = raw.goals, goalKeys = [...ITEM_GOAL_IDS, "rebellionSeen", "authorityStreak"];
    if (!hasWeeklyKeys(goals2, Object.hasOwn(goals2, "pending") ? [...goalKeys, "pending"] : goalKeys) || !count7(goals2.authorityStreak) || [...ITEM_GOAL_IDS, "rebellionSeen"].some((k) => typeof goals2[k] !== "boolean")) return false;
    if (Object.hasOwn(goals2, "pending")) {
      const pending2 = readDenseArray(goals2.pending);
      if (!pending2?.length) return false;
      let previous = -1;
      for (const goal of pending2) {
        const index = ITEM_GOAL_IDS.indexOf(goal);
        if (index <= previous || goals2[goal] !== true) return false;
        previous = index;
      }
    }
    if (Object.hasOwn(raw, "workshops")) {
      if (!plain(raw.workshops) || !Object.keys(raw.workshops).length) return false;
      let previousTile = "";
      for (const [tileId, workshop] of Object.entries(raw.workshops)) {
        if (tileId.trim() !== tileId || tileId <= previousTile || !orderedKeys(workshop, ["orders", "ready"])) return false;
        previousTile = tileId;
        const orders = readDenseArray(workshop.orders), ready2 = readDenseArray(workshop.ready);
        if (!orders || !ready2 || orders.length > CRAFT_TRIAL.queueCap || !orders.length && !ready2.length) return false;
        for (const order of orders) {
          if (!orderedKeys(order, ["recipeId", "items", "materials", "feeMilli"]) || typeof order.recipeId !== "string" || !Object.hasOwn(RECIPES, order.recipeId)) return false;
          const recipe = RECIPES[order.recipeId], held2 = readDenseArray(order.items);
          if (order.feeMilli !== recipe.feeMilli || !held2) return false;
          const materials = Object.fromEntries(Object.keys(ITEM_CATALOG).flatMap((id4) => recipe.inputs.filter((i) => i.defId === id4 && ITEM_CATALOG[id4].category === "material").map((i) => [id4, i.count])));
          if (!orderedKeys(order.materials, Object.keys(materials))) return false;
          for (const [id4, n] of Object.entries(materials)) if (order.materials[id4] !== n) return false;
          const inputs = recipe.inputs.filter((i) => ITEM_CATALOG[i.defId].category !== "material");
          if (held2.length !== inputs.reduce((n, i) => n + i.count, 0)) return false;
          let previousHeldId = 0;
          for (const item of held2) {
            if (!instance(item, "any") || item.id <= previousHeldId) return false;
            previousHeldId = item.id;
          }
          if (inputs.some((input) => held2.filter((item) => item.defId === input.defId).length !== input.count)) return false;
        }
        for (const output of ready2) {
          if (orderedKeys(output, ["item"])) {
            if (!instance(output.item, "any")) return false;
          } else if (!orderedKeys(output, ["material", "count"]) || typeof output.material !== "string" || !Object.hasOwn(ITEM_CATALOG, output.material) || ITEM_CATALOG[output.material].category !== "material" || !count7(output.count) || output.count < 1 || output.count > ITEM_TRIAL.stackCap) return false;
        }
      }
    }
    return true;
  } catch {
    return false;
  }
}
function applies(d, socialClass) {
  return isWearable(d) && isOpenItemSlot(d.slot) && (!d.exclusiveClass || d.exclusiveClass === socialClass);
}
function effectiveSkills(base, worn, socialClass, postTypeId) {
  const result = { ...base };
  for (const d of worn) if (applies(d, socialClass) && (!d.group || postTypeId !== void 0 && NPC_CONDITION.workGroups[d.group].includes(postTypeId))) {
    const bonus = ITEM_TRIAL.bonuses[d.rarity], m = d.slot === "set" ? ITEM_TRIAL.setMultiplier : 1;
    if (d.mainStat) result[d.mainStat] += bonus.main * m;
    if (d.secondaryStat) result[d.secondaryStat] += bonus.secondary * m;
  }
  for (const key of Object.keys(result)) result[key] = Number.isFinite(result[key]) ? Math.min(100, Math.max(0, result[key])) : 0;
  if (worn.some((d) => d.slot === "mouth") && postTypeId !== void 0 && NPC_CONDITION.workGroups.trade.includes(postTypeId)) result.negotiation = Math.max(0, result.negotiation + NPC_CONDITION.gear.gag.negotiation);
  return result;
}
function npcSkills(npc) {
  const { skills: skills2 } = npc.character;
  return npc.condition.berserkUntil === null ? skills2 : { ...skills2, combat: skills2.combat + NPC_CONDITION.potions["berserker-potion"].combat };
}
function buildItemWeekContext(session) {
  const equipped = session.city.society.items.equipped;
  const definitions2 = (id4) => Object.values(Object.hasOwn(equipped, id4) ? equipped[id4] : {}).map((i) => ITEM_CATALOG[i.defId]);
  const player = definitions2(session.player.character.id), work = buildPostWork(session.city, session.npcs, session.bonds);
  const traits = (defs, socialClass) => defs.filter((d) => applies(d, socialClass) && d.trait).map((d) => d.trait);
  return {
    ...work,
    playerSkills: effectiveSkills(session.player.character.skills, player, null),
    playerTraits: traits(player, null),
    playerRegen: player.filter((d) => d.kind === "player" && applies(d, null)).reduce((n, d) => n + (d.regen ?? 0) * (d.slot === "set" ? ITEM_TRIAL.setMultiplier : 1), 0)
  };
}

// packages/core/src/data/npc-acquisition.json
var npc_acquisition_default = {
  AUCTION_TRIAL: {
    marker: "TRIAL",
    rivalCount: [
      2,
      4
    ],
    ceilingBps: [
      8e3,
      13e3
    ],
    steadyBps: 9500,
    keenBps: 11500,
    openingBps: 7e3,
    openingStepMilli: 5e3,
    playerRaisesMilli: [
      5e3,
      25e3
    ],
    rivalStepMilli: 5e3
  },
  CARD_TRIAL: {
    marker: "TRIAL",
    topSkillCount: 2
  },
  rivalNames: [
    "Maevreth Dunfen",
    "Edris Thornwold",
    "Caelvessa Grenmoor",
    "Neralde Siltmere",
    "Ivrayne Copperfen",
    "Thesara Reedmark"
  ]
};

// packages/core/src/world/npc-price.ts
var { price } = NPC_GENERATOR_CATALOG;
var BASIS_POINTS = 1e4;
function npcValueMilli(npc, source, lot) {
  const baseMilli = price.baseMilli[source === "city" ? "guild" : lot ? "lot" : source];
  const skills2 = Object.values(npc.character.skills).reduce((total, value) => total + value, 0);
  const levels = Object.values(npc.life.sexExp).reduce((total, value) => total + price.levelValue[value.level], 0);
  const factorBps = BASIS_POINTS + skills2 * price.skillPointBps + npc.life.beauty * price.beautyPointBps + levels * price.sexExpLevelBps;
  const valueMilli = baseMilli * factorBps * price.conditionFactor / BASIS_POINTS;
  return Math.round(valueMilli / SOCIAL_RESOURCE_SCALE) * SOCIAL_RESOURCE_SCALE;
}
function npcSellMilli(npc) {
  const value = npcValueMilli(npc, npc.household.source, npc.character.id.endsWith("_lot"));
  const { levelBps, pleasantBps, heavyBps } = NPC_CONDITION.sale, scent = npcScent(npc, false);
  const level2 = levelBps[wearLevel(meanWear(npc.condition)) - 1];
  const scentBps = scent === "pleasant" ? pleasantBps : scent === "heavy" ? heavyBps : BASIS_POINTS;
  return Math.round(value * price.sellShare * level2 * scentBps / (BASIS_POINTS * BASIS_POINTS));
}

// packages/core/src/trial/acquisition.ts
var ACQUISITION_SOURCES = ["guild", "auction-house", "slave-market"];
var catalog3 = deepFreeze(shipped(npc_acquisition_default));
var { AUCTION_TRIAL, CARD_TRIAL } = catalog3;
var BPS = 1e4;
var possibleRecruits = ACQUISITION_SOURCES.length * P7B_TRIAL.stockSize + ACQUISITION_SOURCES.filter(isAuctionSource).length;
var departureCap = P7B_TRIAL.npcCap + possibleRecruits + NPC_WANDER.knownMax;
var ACQUISITION_NAME_SALT_MAX = 2 * (P7B_TRIAL.npcCap + possibleRecruits);
var emptyAcquisition = () => ({ week: 0, stock: [], lots: [], departures: [] });
var emptyHouseholdReport = () => ({
  bought: [],
  sold: [],
  released: [],
  left: [],
  lotsToRivals: [],
  wagesPaidMilli: 0,
  unpaid: [],
  notices: []
});
var count8 = (value) => Number.isSafeInteger(value) && value >= 0;
var positive3 = (value) => count8(value) && value > 0;
var salt = (value) => count8(value) && value <= ACQUISITION_NAME_SALT_MAX;
var isAcquisitionSource = (value) => ACQUISITION_SOURCES.some((source) => source === value);
function isAuctionSource(value) {
  return value === "auction-house" || value === "slave-market";
}
function acquisitionEnabled(city2, source) {
  return city2.tiles.some((tile) => tile.building?.typeId === source && tile.building.enabled);
}
function acquisitionNpc(seed, week, source, slot, nameSalt) {
  const { name: name2, generatorSalt } = marketNpcName(seed, week, source, slot, nameSalt);
  const generated = generateNpc(seed, week, source, slot, generatorSalt);
  generated.npc.character.name = name2;
  return generated;
}
function auctionOpeningMilli(value) {
  return Math.ceil(value * AUCTION_TRIAL.openingBps / (BPS * AUCTION_TRIAL.openingStepMilli)) * AUCTION_TRIAL.openingStepMilli;
}
function auctionRivals(seed, week, source, value = npcValueMilli(generateNpc(seed, week, source, "lot").npc, source, true)) {
  const random = npcLifeRandom(seed, `npc_w${week}_${source}_lot:rivals`);
  const [min2, max] = AUCTION_TRIAL.rivalCount;
  const [floor, ceiling] = AUCTION_TRIAL.ceilingBps;
  const names = [...catalog3.rivalNames];
  return Array.from({ length: min2 + Math.floor(random() * (max - min2 + 1)) }, () => {
    const [name2] = names.splice(Math.floor(random() * names.length), 1);
    const ratio2 = floor + Math.floor(random() * (ceiling - floor + 1));
    return {
      name: name2,
      ceilingMilli: Math.floor(value * ratio2 / BPS),
      hint: ratio2 >= AUCTION_TRIAL.keenBps ? "Keen" : ratio2 >= AUCTION_TRIAL.steadyBps ? "Steady" : "Cautious"
    };
  });
}
var playerRaise = (value) => typeof value === "number" && AUCTION_TRIAL.playerRaisesMilli.includes(value);
function isStockOffer(raw) {
  return hasWeeklyKeys(raw, ["source", "slot", "nameSalt", "status"]) && isAcquisitionSource(raw.source) && count8(raw.slot) && raw.slot < P7B_TRIAL.stockSize && salt(raw.nameSalt) && (raw.status === "open" || raw.status === "bought");
}
function isAuctionLot(raw) {
  if (!hasWeeklyKeys(raw, ["source", "nameSalt", "priceMilli", "leader", "out", "status", "raises"]) || !isAuctionSource(raw.source) || !salt(raw.nameSalt) || !positive3(raw.priceMilli)) return false;
  const out = readDenseArray(raw.out), raises = readDenseArray(raw.raises);
  const [min2, max] = AUCTION_TRIAL.rivalCount;
  if (!out || out.length < min2 || out.length > max || !out.every((entry) => typeof entry === "boolean") || !raises || raises.length > raw.priceMilli / AUCTION_TRIAL.playerRaisesMilli[0] || !raises.every((action2) => action2 === "withdraw" || playerRaise(action2))) return false;
  if (raw.status === "won") return raw.leader === "player" && raises.length > 0 && out.every(Boolean);
  const rivalLeads = count8(raw.leader) && raw.leader < out.length && out[raw.leader] === false;
  if (raw.status === "lost" || raw.status === "sold") return rivalLeads;
  return raw.status === "open" && (raises.length ? rivalLeads : raw.leader === null && out.every((flag) => !flag));
}
function isAcquisitionState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["week", "stock", "lots", "departures"]) || !count8(raw.week)) return false;
    const stock = readDenseArray(raw.stock), lots = readDenseArray(raw.lots), departures = readDenseArray(raw.departures);
    if (!stock || !lots || !departures || stock.length + lots.length > possibleRecruits || departures.length > departureCap || !stock.every(isStockOffer) || !lots.every(isAuctionLot) || !departures.every((entry) => hasWeeklyKeys(entry, ["kind", "name", "id"]) && typeof entry.id === "string" && (entry.kind === "sold" || entry.kind === "released" || entry.kind === "died") && typeof entry.name === "string" && !!entry.name && entry.name.trim() === entry.name)) return false;
    if (raw.week === 0) return !stock.length && !lots.length && !departures.length;
    return new Set(stock.map((offer) => `${offer.source}:${offer.slot}`)).size === stock.length && new Set(lots.map((lot) => lot.source)).size === lots.length;
  } catch {
    return false;
  }
}
function bestRival(rivals, out) {
  let winner = null;
  for (const [index, rival] of rivals.entries()) {
    if (!out[index] && (winner === null || rival.ceilingMilli > rivals[winner].ceilingMilli)) winner = index;
  }
  return winner;
}
function auctionRound(priceMilli, raise, out, rivals) {
  const playerBidMilli = priceMilli + raise, counter = playerBidMilli + AUCTION_TRIAL.rivalStepMilli;
  if (!Number.isSafeInteger(counter)) throw Error("Unsafe auction price.");
  const dropped = [];
  const flags = rivals.map((rival, index) => {
    if (out[index]) return true;
    if (rival.ceilingMilli >= counter) return false;
    dropped.push(index);
    return true;
  });
  const nextRival = bestRival(rivals, flags);
  return { priceMilli: nextRival === null ? playerBidMilli : counter, leader: nextRival ?? "player", out: flags, dropped, playerBidMilli };
}

// packages/core/src/mansion/invariants.ts
function isPlayerNeeds(raw) {
  return hasWeeklyKeys(raw, ["lust", "arousal", "graceEndsWeek", "trainingSkill"]) && [raw.lust, raw.arousal].every((value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100) && typeof raw.graceEndsWeek === "number" && Number.isSafeInteger(raw.graceEndsWeek) && raw.graceEndsWeek >= 1 && (raw.trainingSkill === null || isSkillKey(raw.trainingSkill));
}
function isRoom(raw) {
  if (!hasWeeklyKeys(raw, ["id", "typeId", "level", "furniture"]) || typeof raw.id !== "string" || !/^room-[1-9]\d*$/.test(raw.id) || !isMansionRoomType(raw.typeId) || !isRoomLevel(raw.level)) return false;
  const furniture = readDenseArray(raw.furniture);
  if (!furniture || !furniture.every(isMansionFurniture)) return false;
  const typeId = raw.typeId;
  const furnishings = furniture.filter((id4) => !MANSION_CATALOG.furniture[id4].addsBed);
  if (furniture.some((id4) => MANSION_CATALOG.furniture[id4].addsBed && !isMansionBedForRoom(id4, typeId))) return false;
  const type = MANSION_CATALOG.roomTypes[typeId];
  return furniture.length - furnishings.length <= type.maxSingleBeds && furnishings.length <= type.furnitureSlots[raw.level - 1] && furnishings.length === new Set(furnishings).size;
}
function isMansionStructure(raw) {
  if (!hasWeeklyKeys(raw, ["rooms", "nextRoomSeq"]) || typeof raw.nextRoomSeq !== "number" || !Number.isSafeInteger(raw.nextRoomSeq)) return false;
  const rooms = readDenseArray(raw.rooms);
  if (!rooms || !rooms.every(isRoom)) return false;
  const roomsById = /* @__PURE__ */ new Map();
  for (const room of rooms) {
    if (roomsById.has(room.id) || Number(room.id.slice(5)) >= raw.nextRoomSeq) return false;
    roomsById.set(room.id, room);
  }
  return Object.entries(MANSION_CATALOG.roomTypes).every(([typeId, type]) => type.starter === null || roomsById.get("room-" + type.starter)?.typeId === typeId);
}
function isMansionState(raw, city2, npcs) {
  if (!isMansionStructure(raw)) return false;
  const level2 = mansionLevel(city2);
  const roomCountLevel = level2 ?? 1;
  const roomsById = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map();
  for (const room of raw.rooms) {
    const type = MANSION_CATALOG.roomTypes[room.typeId];
    const count16 = (counts.get(room.typeId) ?? 0) + 1;
    if (type.unlockLevel > roomCountLevel || count16 > type.maxCount[roomCountLevel - 1]) return false;
    counts.set(room.typeId, count16);
    roomsById.set(room.id, room);
  }
  const occupants = /* @__PURE__ */ new Map(), roles = /* @__PURE__ */ new Map();
  for (const { household } of npcs) {
    if (household.home !== MANSION_TILE_ID) {
      if (household.room !== null || household.role !== null) return false;
      continue;
    }
    const room = household.room === null ? void 0 : roomsById.get(household.room);
    if (!level2 || !room) return false;
    const used = (occupants.get(room.id) ?? 0) + 1;
    if (used > roomBeds(room)) return false;
    occupants.set(room.id, used);
    const { suiteRoles } = MANSION_CATALOG.roomTypes[room.typeId];
    if (suiteRoles !== null && (household.role === null ? household.status !== "servant" && household.status !== "lifelong" : !suiteRoles.includes(household.role))) return false;
    const role = mansionResidentRole(household);
    if (role !== null) {
      const count16 = (roles.get(role) ?? 0) + 1, cap2 = MANSION_CATALOG.roles[role].cap;
      if (cap2 !== null && count16 > cap2) return false;
      roles.set(role, count16);
    }
  }
  return validTrainingCount(city2, npcs);
}

// packages/core/src/trial/society.ts
var SOCIETY_RULESET = "tile-society-23";
var SOCIETY_TRIAL = deepFreeze(shipped(tuning_default).SOCIETY_TRIAL);
var groups2 = ["makers", "luminaries", "merchants"];
var classes = ["free", ...groups2];
var count9 = (n) => Number.isSafeInteger(n) && n >= 0;
var score = (n) => count9(n) && n <= 100;
function createSocietyState(difficulty = "normal") {
  const state = {
    world: { "week": 1, "worldMetadata": { "worldSeed": 2026, "gameVersion": "0.1.0" }, "activeSettlementId": "settlement_haven_01", "settlements": { "settlement_haven_01": { "id": "settlement_haven_01", "name": "Haven", "status": "active", "foodProcessorOperational": true, "inventory": { "gold": GOODS_STOCK_TRIAL.initialGoldMilli, "wheat": 0, "food": GOODS_STOCK_TRIAL.initialFoodMilli, "wood": TILE_TRIAL_BALANCE.initialWoodMilli, "iron": TILE_TRIAL_BALANCE.initialIronMilli }, "cohorts": [{ "id": "weekly_middle", "occupation": "worker", "socialClass": "common", "legalStatus": "citizen", "count": 100, "averageHealth": 80, "morale": 80, "productivity": 80, "resentment": 0, "loyalty": 80, "livingStandard": "decent" }] } } },
    revision: 0,
    phase: "planning",
    tiles: [{ "id": "field-1", "terrain": "fertile", "building": { "typeId": "farm", "level": 1, "workers": 2, "enabled": true } }, { "id": "plain-1", "terrain": "plain", "building": { "typeId": "processor", "level": 1, "workers": 2, "enabled": true } }, { "id": "forest-1", "terrain": "forest", "building": null }, { "id": "ore-1", "terrain": "ore", "building": null }, { "id": "plain-2", "terrain": "plain", "building": null }, { "id": "plain-3", "terrain": "plain", "building": null }, { "id": "forest-2", "terrain": "forest", "building": null }, { "id": "ore-2", "terrain": "ore", "building": null }, { "id": "field-2", "terrain": "fertile", "building": null }, { "id": "plain-4", "terrain": "plain", "building": null }, { "id": "house-1", "terrain": "town", "building": { "typeId": "common-housing", "level": 3, "workers": 0, "enabled": true } }, { "id": "house-2", "terrain": "town", "building": { "typeId": "makers-rowhouses", "level": 2, "workers": 0, "enabled": true } }, { "id": "house-3", "terrain": "town", "building": { "typeId": "scholars-quarters", "level": 2, "workers": 0, "enabled": true } }, { "id": "house-4", "terrain": "town", "building": { "typeId": "merchant-townhouses", "level": 1, "workers": 0, "enabled": true } }, { "id": "house-5", "terrain": "town", "building": null }, { "id": "house-6", "terrain": "town", "building": null }, { "id": "house-7", "terrain": "town", "building": null }, { "id": "house-8", "terrain": "town", "building": null }, { "id": "house-9", "terrain": "town", "building": null }, { "id": "house-10", "terrain": "town", "building": null }, { "id": "house-11", "terrain": "town", "building": null }, { "id": "service-1", "terrain": "town", "building": null }, { "id": "service-2", "terrain": "town", "building": null }, { "id": "service-3", "terrain": "town", "building": null }, { "id": "service-4", "terrain": "town", "building": null }, { "id": "service-5", "terrain": "town", "building": null }, { "id": "service-6", "terrain": "town", "building": null }, { "id": "spec-1", "terrain": "town", "building": { "typeId": "town-market", "level": 1, "workers": 0, "enabled": true } }, { "id": "spec-2", "terrain": "town", "building": null }, { "id": "spec-3", "terrain": "town", "building": null }, { "id": "spec-4", "terrain": "town", "building": null }, { "id": "spec-5", "terrain": "town", "building": null }, { "id": "spec-6", "terrain": "town", "building": null }, { "id": "spec-7", "terrain": "town", "building": null }, { "id": "spec-8", "terrain": "town", "building": null }, { "id": "spec-9", "terrain": "town", "building": null }, { "id": "spec-10", "terrain": "town", "building": null }, { "id": "slum-1", "terrain": "town", "building": null }, { "id": "slum-2", "terrain": "town", "building": null }, { "id": "slum-3", "terrain": "town", "building": null }, { "id": "slum-4", "terrain": "town", "building": null }, { "id": "slum-5", "terrain": "town", "building": null }, { "id": "slum-6", "terrain": "town", "building": null }, { "id": "house-12", "terrain": "town", "building": null }, { "id": "house-13", "terrain": "town", "building": null }, { "id": "house-14", "terrain": "town", "building": null }, { "id": "service-7", "terrain": "town", "building": null }, { "id": "service-8", "terrain": "town", "building": null }, { "id": "spec-11", "terrain": "town", "building": null }, { "id": "spec-12", "terrain": "town", "building": null }, { "id": "slum-7", "terrain": "town", "building": null }, { "id": "slum-8", "terrain": "town", "building": null }, { "id": "slum-9", "terrain": "town", "building": null }, { "id": "estate-1", "terrain": "town", "building": { "typeId": "mansion", "level": 1, "workers": 0, "enabled": true } }, { "id": "estate-2", "terrain": "town", "building": { "typeId": "retainers-hall", "level": 1, "workers": 0, "enabled": true } }],
    happiness: TILE_TRIAL_BALANCE.initialHappiness,
    goodsStock: { rulesetId: GOODS_STOCK_RULESET, amountMilli: GOODS_STOCK_TRIAL.initialGoodsMilli },
    society: { ...structuredClone(SOCIETY_TRIAL), items: createItemsState(2026), acquisition: emptyAcquisition(), difficulty, mansion: createMansionState(), garrison: {} }
  };
  state.tiles.splice(10, 0, ...OUTSIDE_PLOTS.slice(10).map((p) => ({ id: p.id, terrain: p.terrain, building: null })));
  return state;
}
function isSocietyState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["rulesetId", "difficulty", "standing", "laws", "crisis", "pendingCard", "order", "classes", "satisfaction", "desperation", "tension", "debtPressure", "corruption", "luxuryStockMilli", "training", "wallRing", "stocksMilli", "outside", "research", "items", "acquisition", "mansion", "garrison"]) || raw.difficulty !== "normal" && raw.difficulty !== "easy" || !isAcquisitionState(raw.acquisition) || raw.rulesetId !== SOCIETY_RULESET || !isLawsState(raw.laws) || !hasWeeklyKeys(raw.classes, [...classes, "bound"]) || !count9(raw.classes.free) || !hasWeeklyKeys(raw.classes.bound, classes) || !Object.values(raw.classes.bound).every(count9)) return false;
    for (const group of groups2) {
      const tier2 = raw.classes[group];
      if (!hasWeeklyKeys(tier2, ["common", "elite"]) || !count9(tier2.common) || !count9(tier2.elite)) return false;
    }
    return isGarrisonShape(raw.garrison) && isMansionStructure(raw.mansion) && (hasWeeklyKeys(raw.items, ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf"]) || hasWeeklyKeys(raw.items, ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf", "workshops"])) && raw.items.equipped !== null && typeof raw.items.equipped === "object" && isItemsState(raw.items, ["player", ...Object.keys(raw.items.equipped)]) && hasWeeklyKeys(raw.stocksMilli, ["stone", "wool", "cloth", "herbs"]) && Object.values(raw.stocksMilli).every(count9) && isCrisisState(raw.crisis, raw.pendingCard) && isOrderState(raw.order) && isOutsideState(raw.outside) && isOutsideResearch(raw.research) && hasWeeklyKeys(raw.satisfaction, [...classes, "bound"]) && Object.values(raw.satisfaction).every(score) && hasWeeklyKeys(raw.debtPressure, classes) && Object.values(raw.debtPressure).every(score) && score(raw.standing) && score(raw.desperation) && score(raw.tension) && score(raw.corruption) && count9(raw.luxuryStockMilli) && hasWeeklyKeys(raw.training, ["target", "progressMilli"]) && (raw.training.target === null || groups2.includes(raw.training.target)) && count9(raw.training.progressMilli) && (raw.wallRing === 1 || raw.wallRing === 2 || raw.wallRing === 3 || raw.wallRing === 4);
  } catch {
    return false;
  }
}
function societyPopulation(s) {
  const values = [s.classes.free, ...groups2.flatMap((group) => [s.classes[group].common, s.classes[group].elite]), ...classes.map((key) => s.classes.bound[key])];
  let total = 0;
  for (const value of values) {
    if (!count9(value) || !Number.isSafeInteger(total + value)) throw Error("Unsafe society population.");
    total += value;
  }
  return total;
}

// packages/core/src/trial/acquisition-replay.ts
function replaysLot(seed, week, lot) {
  const { source } = lot;
  const value = npcValueMilli(generateNpc(seed, week, source, "lot").npc, source, true);
  const rivals = auctionRivals(seed, week, source, value);
  let price2 = auctionOpeningMilli(value);
  let leader = null;
  let out = rivals.map(() => false);
  let withdrawn = false;
  for (const action2 of lot.raises) {
    if (withdrawn || leader === "player") return false;
    if (action2 === "withdraw") {
      leader ??= bestRival(rivals, out);
      if (leader === null) return false;
      withdrawn = true;
      continue;
    }
    if (!playerRaise(action2)) return false;
    const round = auctionRound(price2, action2, out, rivals);
    price2 = round.priceMilli;
    leader = round.leader;
    out = round.out;
  }
  const status = withdrawn ? "lost" : leader === "player" ? "won" : "open";
  return lot.priceMilli === price2 && lot.leader === leader && lot.status === status && lot.out.length === out.length && lot.out.every((flag, index) => flag === out[index]);
}
function isAcquisitionReplay(city2) {
  const state = city2.society.acquisition;
  const { week, worldMetadata: { worldSeed } } = city2.world;
  if (state.week !== 0 && state.week !== week) return false;
  const sources = [];
  for (let i = 0; i < state.stock.length; i += P7B_TRIAL.stockSize) {
    const current = state.stock[i].source;
    if (sources.includes(current)) return false;
    sources.push(current);
    for (let slot = 0; slot < P7B_TRIAL.stockSize; slot += 1) {
      const offer = state.stock[i + slot];
      if (!offer || offer.source !== current || offer.slot !== slot) return false;
    }
  }
  const auctions = sources.filter(isAuctionSource);
  return state.lots.length === auctions.length && state.lots.every((lot, index) => lot.source === auctions[index] && replaysLot(worldSeed, week, lot));
}
function acquisitionKey(id4) {
  const match = /^npc_w([1-9][0-9]*)_([a-z-]+)_(lot|0|[1-9][0-9]*)$/.exec(id4);
  if (!match) return;
  const [, weekText, source, slotText] = match;
  const boughtWeek = Number(weekText);
  const slot = slotText === "lot" ? "lot" : Number(slotText);
  if (!Number.isSafeInteger(boughtWeek) || !isAcquisitionSource(source) || (slot === "lot" ? !isAuctionSource(source) : slot >= P7B_TRIAL.stockSize)) return;
  return { boughtWeek, source, slot };
}
function matchesEarlierDeparture({ id: id4, name: name2, kind: kind3 }, seed, week) {
  const key = acquisitionKey(id4);
  if (!key || key.boughtWeek >= week || kind3 === "sold" && key.source === "guild") return false;
  const { boughtWeek, source, slot } = key;
  for (let salt2 = 0; salt2 <= ACQUISITION_NAME_SALT_MAX; salt2 += 1) {
    if (marketNpcName(seed, boughtWeek, source, slot, salt2).name === name2) return true;
  }
  return false;
}
function isImportedDeath({ kind: kind3, id: id4, name: name2 }, week) {
  if (kind3 !== "died" || week <= 1 || id4 === "player" || !id4 || id4.length > 64 || id4.trim() !== id4 || name2.length > 64) return false;
  if (!id4.startsWith("npc_w")) return true;
  const boughtWeek = acquisitionKey(id4)?.boughtWeek;
  return boughtWeek !== void 0 && boughtWeek < week;
}
function hasAcquisitionRosterProof(city2, npcs) {
  const state = city2.society.acquisition;
  const { week, worldMetadata: { worldSeed: seed } } = city2.world;
  if (city2.tiles.some(({ building }) => building?.enabled && isAcquisitionSource(building.typeId) && !state.stock.some((offer) => offer.source === building.typeId))) return false;
  const offers = state.stock.flatMap((offer) => {
    const entry = { source: offer.source, slot: offer.slot, nameSalt: offer.nameSalt, taken: offer.status === "bought" };
    if (offer.slot !== P7B_TRIAL.stockSize - 1) return [entry];
    const lot = state.lots.find((lot2) => lot2.source === offer.source);
    return lot ? [entry, { source: lot.source, slot: "lot", nameSalt: lot.nameSalt, taken: lot.status === "won" }] : [entry];
  }).map((offer) => ({
    ...offer,
    id: `npc_w${state.week}_${offer.source}_${offer.slot}`,
    name: marketNpcName(seed, state.week, offer.source, offer.slot, offer.nameSalt).name
  }));
  const byId3 = new Map(offers.map((offer) => [offer.id, offer]));
  if (new Set(offers.map((offer) => offer.name)).size !== offers.length) return false;
  const reserved = /* @__PURE__ */ new Set();
  const occupiedIds = /* @__PURE__ */ new Set();
  const taken = /* @__PURE__ */ new Set();
  let cityJoined = 0, cityDeparted = 0;
  const cityName = (id4, name2) => {
    const key = cityKey(id4);
    if (!key || key.week > week) return false;
    for (let salt2 = 0; salt2 <= ACQUISITION_NAME_SALT_MAX; salt2++) if (cityNpcName(seed, key.week, key.slot, salt2) === name2) return true;
    return false;
  };
  for (const npc of npcs) {
    const { id: id4, name: name2 } = npc.character;
    occupiedIds.add(id4);
    const offer = byId3.get(id4);
    if (npc.household.source === "city") {
      const key = cityKey(id4);
      if (!key || key.week > npc.household.boughtWeek || !cityName(id4, name2)) return false;
      if (npc.household.boughtWeek === week) cityJoined++;
      reserved.add(name2);
      continue;
    }
    if (id4.startsWith("npc_w")) {
      const key = acquisitionKey(id4);
      if (!key || npc.household.source !== key.source || npc.household.boughtWeek !== key.boughtWeek || key.boughtWeek === week && !offer) return false;
    }
    if (offer) {
      if (!offer.taken || offer.name !== name2) return false;
      taken.add(id4);
    } else reserved.add(name2);
  }
  const hasSlaveMarket = state.stock.some((offer) => offer.source === "slave-market");
  let wifeDeath = false;
  for (const departure of state.departures) {
    const { id: id4, name: name2, kind: kind3 } = departure;
    if (kind3 === "died") {
      if (wifeDeath) return false;
      wifeDeath = true;
    }
    if (occupiedIds.has(id4) || reserved.has(name2) || kind3 === "sold" && !hasSlaveMarket) return false;
    occupiedIds.add(id4);
    if (cityKey(id4)) {
      if (kind3 === "sold" || !cityName(id4, name2)) return false;
      reserved.add(name2);
      cityDeparted++;
      continue;
    }
    const offer = byId3.get(id4);
    if (offer) {
      if (!offer.taken || offer.name !== name2 || kind3 === "sold" && offer.source === "guild") return false;
      taken.add(id4);
    } else {
      if (!matchesEarlierDeparture(departure, seed, state.week) && !isImportedDeath(departure, state.week)) return false;
      reserved.add(name2);
    }
  }
  for (const offer of offers) {
    if (offer.taken !== taken.has(offer.id)) return false;
    for (let salt2 = 0; salt2 < offer.nameSalt; salt2 += 1) {
      if (!reserved.has(marketNpcName(seed, state.week, offer.source, offer.slot, salt2).name)) return false;
    }
    if (reserved.has(offer.name)) return false;
    reserved.add(offer.name);
  }
  const openingCount = npcs.length + state.departures.length - taken.size - cityJoined - cityDeparted;
  return openingCount >= 0 && openingCount <= P7B_TRIAL.npcCap;
}

// packages/core/src/trial/state.ts
var integer = (n) => Number.isSafeInteger(n) && n >= 0;
function isTileTrialState(raw) {
  try {
    if (!hasTileKeys(raw)) return false;
    if (Object.hasOwn(raw, "goodsStock") && !(hasWeeklyKeys(raw.goodsStock, ["rulesetId", "amountMilli"]) && raw.goodsStock.rulesetId === GOODS_STOCK_RULESET && integer(raw.goodsStock.amountMilli))) return false;
    if (!isSocietyState(raw.society)) return false;
    const s = raw;
    if (!isCanonicalGameState(s.world) || !s.world.activeSettlementId || !integer(s.revision) || !["planning", "report"].includes(s.phase) || !Number.isFinite(s.happiness) || s.happiness < 0 || s.happiness > 100 || !Array.isArray(s.tiles)) return false;
    if (s.society) {
      if (s.society.acquisition.week > s.world.week) return false;
      const settlement = s.world.settlements[s.world.activeSettlementId];
      const cohorts = readDenseArray(settlement.cohorts);
      if (!cohorts) return false;
      let population = 0;
      for (const cohort of cohorts) {
        population += cohort.count;
        if (!Number.isSafeInteger(population)) return false;
      }
      if (societyPopulation(s.society) !== population) return false;
    }
    const ids3 = /* @__PURE__ */ new Set();
    let workers = 0;
    const assigned = { basic: 0, makers: 0, luminaries: 0, merchants: 0 };
    if (s.society) {
      for (const p of OUTSIDE_PLOTS) {
        const o = s.society.outside[p.id];
        if (o.clearWorkers > 0 && (!o.wild || p.ring > s.society.wallRing)) return false;
        assigned.basic += o.clearWorkers;
        if (!Number.isSafeInteger(assigned.basic)) return false;
      }
    }
    const tiles = readDenseArray(s.tiles);
    if (!tiles) return false;
    for (const t of tiles) {
      if (!hasWeeklyKeys(t, ["id", "terrain", "building"]) || typeof t.id !== "string" || !t.id.trim() || ids3.has(t.id) || typeof t.terrain !== "string" || !t.terrain.trim()) return false;
      ids3.add(t.id);
      const outside2 = outsidePlot(t.id), o = s.society?.outside[t.id];
      if (outside2 && o) {
        if (o.wild && t.building !== null) return false;
        const exhausted = (outside2.terrain === "ore" || outside2.terrain === "rock") && o.depositMilli === 0;
        if (t.terrain !== (exhausted ? "plain" : outside2.terrain)) return false;
      }
      if (t.building === null) continue;
      const b = t.building;
      if (!hasWeeklyKeys(b, ["typeId", "level", "workers", "enabled"]) || typeof b.typeId !== "string") return false;
      const d = trialBuilding(b.typeId);
      if (!d || !d.terrain.includes(t.terrain) || !integer(b.level) || b.level < 1 || b.level > d.maxLevel || !integer(b.workers) || b.workers > buildingWorkerCap(b.typeId, b.level) || typeof b.enabled !== "boolean" || !b.enabled && b.workers !== 0) return false;
      if (s.society) {
        const outside3 = outsidePlot(t.id);
        if (outside3 && outside3.ring > s.society.wallRing) return false;
        const plot = societyPlot(t.id), info = Object.hasOwn(SOCIETY_BUILDINGS, b.typeId) ? SOCIETY_BUILDINGS[b.typeId] : void 0;
        if (b.typeId === "market" || plot && (t.terrain !== "town" || plot.ring > s.society.wallRing || !info || info.tier !== plot.tier && info.alsoTier !== plot.tier) || !plot && info) return false;
        const staff = societyStaff(b.typeId);
        if (staff) {
          assigned[staff] += b.workers;
          if (!Number.isSafeInteger(assigned[staff])) return false;
        }
      }
      workers += b.workers;
      if (!Number.isSafeInteger(workers)) return false;
    }
    if (s.society) {
      if (!isGarrison(s.society.garrison, s) || !isMansionState(s.society.mansion, s, [])) return false;
      const c = s.society.classes;
      const bound = Object.values(c.bound).reduce((a, b) => a + b, 0);
      return assigned.basic <= Math.floor(c.free / 10) + Math.floor(bound / 10) && ["makers", "luminaries", "merchants"].every((k) => assigned[k] <= Math.floor(c[k].common / 10));
    }
    return false;
  } catch {
    return false;
  }
}
function isTileTrialPlanningState(raw) {
  try {
    if (!hasTileKeys(raw) || raw.phase !== "planning" || !Array.isArray(raw.tiles) || !isSocietyState(raw.society)) return false;
    const tiles = raw.tiles;
    if (Object.getPrototypeOf(tiles) !== Array.prototype || Reflect.ownKeys(tiles).length !== tiles.length + 1) return false;
    const expected = createSocietyState().tiles;
    if (tiles.length !== expected.length) return false;
    for (let i = 0; i < tiles.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(tiles, String(i));
      if (!entry?.enumerable || !("value" in entry) || !hasWeeklyKeys(entry.value, ["id", "terrain", "building"]) || entry.value.id !== expected[i].id) return false;
    }
    for (let i = 0; i < tiles.length; i++) {
      const p = outsidePlot(expected[i].id), society = raw.society;
      const exhausted = p && (p.terrain === "ore" || p.terrain === "rock") && society?.outside?.[expected[i].id]?.depositMilli === 0;
      if (tiles[i].terrain !== (exhausted ? "plain" : expected[i].terrain)) return false;
    }
    for (const [id4, typeId] of Object.entries(ESTATE_BUILDINGS)) {
      const building = tiles.find((tile) => tile.id === id4)?.building;
      if (!building || building.typeId !== typeId || !building.enabled || building.workers !== 0) return false;
    }
    for (const typeId of ["guild", "auction-house", "slave-market"]) {
      if (tiles.filter((tile) => tile.building?.typeId === typeId).length > 1) return false;
    }
    if (tiles.filter((tile) => tile.building?.typeId === "retainers-hall").length > RETAINERS_HALL_TRIAL.maxPerCity) return false;
    return isTileTrialState(raw) && isAcquisitionReplay(raw);
  } catch {
    return false;
  }
}
var TILE_KEYS = ["world", "revision", "phase", "tiles", "happiness"];
function hasTileKeys(raw) {
  return hasWeeklyKeys(raw, [...TILE_KEYS, "goodsStock", "society"]);
}

// packages/core/src/world/generate.ts
var id = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var budget = (value) => Number.isSafeInteger(value) && value >= 0;
var invalid = () => ({ success: false, error: { code: "INVALID_WORLD_CONFIG", message: "Outside world configuration is invalid." } });
function configRecord(raw, keys2) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const prototype = Object.getPrototypeOf(raw);
  if (prototype !== Object.prototype && prototype !== null) return null;
  const captured = Object.create(null, Object.getOwnPropertyDescriptors(raw));
  return hasWeeklyKeys(captured, keys2) ? captured : null;
}
function validateOutsideWorldConfig(raw) {
  try {
    const config = configRecord(raw, ["scenarioId", "generator", "cityRulesetId", "actors", "tiles", "depositBudget", "lootBudget", "depositResources"]);
    if (!config || !id(config.scenarioId) || !id(config.generator) || config.cityRulesetId !== SOCIETY_RULESET) return invalid();
    const actors = readDenseArray(config.actors), tiles = readDenseArray(config.tiles), resources = readDenseArray(config.depositResources);
    if (!actors?.length || !actors.every(id) || new Set(actors).size !== actors.length || !tiles || !resources?.length || !resources.every((r) => r === "wheat" || r === "wood" || r === "iron") || new Set(resources).size !== resources.length) return invalid();
    const ids3 = /* @__PURE__ */ new Set();
    let eligible = 0;
    const capturedTiles = [];
    for (const rawTile of tiles) {
      const tile = configRecord(rawTile, ["id", "owner", "eligible", "knownBy"]);
      if (!tile || !id(tile.id) || ids3.has(tile.id) || !(tile.owner === null || id(tile.owner) && actors.includes(tile.owner)) || typeof tile.eligible !== "boolean") return invalid();
      const known5 = readDenseArray(tile.knownBy);
      if (!known5 || !known5.every(id) || !known5.every((actor) => actors.includes(actor)) || !known5.every((actor, i) => i === 0 || actors.indexOf(known5[i - 1]) < actors.indexOf(actor)) || tile.owner !== null && !known5.includes(tile.owner)) return invalid();
      ids3.add(tile.id);
      if (tile.eligible) eligible++;
      capturedTiles.push({ id: tile.id, owner: tile.owner, eligible: tile.eligible, knownBy: known5 });
    }
    if (!budget(config.depositBudget) || !budget(config.lootBudget) || config.depositBudget > eligible || config.lootBudget > eligible - config.depositBudget) return invalid();
    return { success: true, value: {
      scenarioId: config.scenarioId,
      generator: config.generator,
      cityRulesetId: config.cityRulesetId,
      actors,
      tiles: capturedTiles,
      depositBudget: config.depositBudget,
      lootBudget: config.lootBudget,
      depositResources: resources
    } };
  } catch {
    return invalid();
  }
}
function createOutsideWorld(config, seed) {
  try {
    const checked = validateOutsideWorldConfig(config);
    if (!checked.success) return checked;
    if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295) {
      return { success: false, error: { code: "INVALID_WORLD_SEED", message: "World seed must be a uint32 integer." } };
    }
    const c = checked.value, random = createSeededRandom(seed);
    const eligible = c.tiles.flatMap((tile, i) => tile.eligible ? [i] : []);
    for (let i = eligible.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
    }
    const tiles = c.tiles.map((tile) => ({ id: tile.id, owner: tile.owner, knownBy: [...tile.knownBy], feature: null }));
    for (let i = 0; i < c.depositBudget; i++) tiles[eligible[i]].feature = { kind: "deposit", resource: c.depositResources[Math.floor(random() * c.depositResources.length)] };
    for (let i = c.depositBudget; i < c.depositBudget + c.lootBudget; i++) tiles[eligible[i]].feature = { kind: "loot", claimedBy: null };
    return { success: true, value: { scenarioId: c.scenarioId, generator: c.generator, seed, actors: [...c.actors], tiles } };
  } catch {
    return { success: false, error: { code: "WORLD_GENERATION_FAILED", message: "Could not create the outside world." } };
  }
}

// packages/core/src/world/scenario.ts
var OUTSIDE_TRIAL_SCENARIO = Object.freeze({
  scenarioId: "outside-trial-01",
  generator: "outside-gen-01",
  cityRulesetId: SOCIETY_RULESET,
  actors: Object.freeze(["player", "ai-1", "ai-2"]),
  tiles: Object.freeze(Array.from({ length: 90 }, (_, i) => {
    const owner = i < 5 ? "ai-1" : i < 10 ? "ai-2" : null;
    return Object.freeze({ id: `o${String(i + 1).padStart(2, "0")}`, owner, eligible: i >= 10, knownBy: Object.freeze(owner ? [owner] : []) });
  })),
  depositBudget: 6,
  lootBudget: 12,
  depositResources: Object.freeze(["wheat", "wood", "iron"])
});
var SUPPORTED_OUTSIDE_GENERATORS = Object.freeze(["outside-gen-01"]);
function scenarioById(id4) {
  return id4 === OUTSIDE_TRIAL_SCENARIO.scenarioId ? OUTSIDE_TRIAL_SCENARIO : void 0;
}

// packages/core/src/world/session.ts
var WORLD_SESSION_CITY_RULESET = SOCIETY_RULESET;
var id2 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
function createWorldSession(seed, difficulty = "normal") {
  try {
    const outside2 = createOutsideWorld(OUTSIDE_TRIAL_SCENARIO, seed);
    if (!outside2.success) return outside2;
    const city2 = createSocietyState(difficulty);
    city2.world.worldMetadata.worldSeed = outside2.value.seed;
    city2.society.items = createItemsState(outside2.value.seed);
    return { success: true, value: { city: city2, outside: outside2.value } };
  } catch {
    return { success: false, error: { code: "WORLD_GENERATION_FAILED", message: "Could not create the world session." } };
  }
}
function outsideProvenance(raw) {
  try {
    if (!raw || typeof raw !== "object") return "malformed";
    const generator = Object.getOwnPropertyDescriptor(raw, "generator"), scenario = Object.getOwnPropertyDescriptor(raw, "scenarioId");
    if (!generator?.enumerable || !("value" in generator) || !id2(generator.value) || !scenario?.enumerable || !("value" in scenario) || !id2(scenario.value)) return "malformed";
    return SUPPORTED_OUTSIDE_GENERATORS.includes(generator.value) && scenarioById(scenario.value) ? "supported" : "unsupported";
  } catch {
    return "malformed";
  }
}
function isWorldSessionState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["city", "outside"]) || !isTileTrialPlanningState(raw.city) || !hasWeeklyKeys(raw.outside, ["scenarioId", "generator", "seed", "actors", "tiles"]) || outsideProvenance(raw.outside) !== "supported") return false;
    const o = raw.outside, scenario = scenarioById(o.scenarioId);
    if (scenario.cityRulesetId !== WORLD_SESSION_CITY_RULESET || !Number.isSafeInteger(o.seed) || o.seed < 0 || o.seed > 4294967295) return false;
    const actors = readDenseArray(o.actors), tiles = readDenseArray(o.tiles);
    if (!actors || actors.length !== scenario.actors.length || !actors.every((a, i) => a === scenario.actors[i]) || !tiles || tiles.length !== scenario.tiles.length) return false;
    let deposits = 0, loot = 0;
    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      if (!hasWeeklyKeys(tile, ["id", "owner", "feature", "knownBy"]) || !id2(tile.id) || tile.id !== scenario.tiles[i].id || !(tile.owner === null || actors.includes(tile.owner))) return false;
      const known5 = readDenseArray(tile.knownBy);
      if (!known5 || !known5.every((a) => actors.includes(a)) || !known5.every((a, j) => j === 0 || actors.indexOf(known5[j - 1]) < actors.indexOf(a))) return false;
      const feature = tile.feature;
      if (feature === null) continue;
      if (!scenario.tiles[i].eligible) return false;
      if (hasWeeklyKeys(feature, ["kind", "resource"]) && feature.kind === "deposit" && scenario.depositResources.includes(feature.resource)) deposits++;
      else if (hasWeeklyKeys(feature, ["kind", "claimedBy"]) && feature.kind === "loot" && (feature.claimedBy === null || known5.includes(feature.claimedBy))) loot++;
      else return false;
    }
    return deposits === scenario.depositBudget && loot === scenario.lootBudget;
  } catch {
    return false;
  }
}
function summarizeOutside(outside2, actor) {
  const summary = { total: 0, mine: 0, others: 0, neutral: 0, explored: 0 };
  try {
    for (const tile of outside2.tiles) {
      summary.total++;
      if (tile.owner === null) summary.neutral++;
      else if (tile.owner === actor) summary.mine++;
      else summary.others++;
      if (tile.knownBy.includes(actor)) summary.explored++;
    }
  } catch {
    return { total: 0, mine: 0, others: 0, neutral: 0, explored: 0 };
  }
  return summary;
}

// packages/core/src/bonds/invariants.ts
var count10 = (value) => Number.isSafeInteger(value) && value >= 0;
var stat4 = (value) => count10(value) && value <= 100;
var known3 = (value, catalog5) => typeof value === "string" && Object.hasOwn(catalog5, value);
var road = (value) => value === "light" || value === "dark";
function isNpcIntent(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["id", "week", "hobby", "factors"]) || !known3(raw.id, NPC_BONDS.intents) || !count10(raw.week) || !(raw.hobby === null || known3(raw.hobby, NPC_HOBBIES))) return false;
    const factors = readDenseArray(raw.factors), labels = Object.values(NPC_BONDS.factorLabels);
    return !!factors && factors.length === 3 && factors.every((value) => typeof value === "string" && labels.includes(value));
  } catch {
    return false;
  }
}
function isNpcArc(raw) {
  try {
    return hasWeeklyKeys(raw, ["stage", "stageWeek", "road"]) && count10(raw.stage) && raw.stage <= 5 && count10(raw.stageWeek) && (raw.stage < 4 ? raw.road === null : road(raw.road));
  } catch {
    return false;
  }
}
function isNpcSecret(raw) {
  try {
    return hasWeeklyKeys(raw, ["id", "sinceWeek", "revealed", "answer"]) && known3(raw.id, NPC_BONDS.secrets.answers) && count10(raw.sinceWeek) && typeof raw.revealed === "boolean" && (raw.answer === null || raw.revealed && known3(raw.answer, NPC_BONDS.secrets.answers[raw.id]));
  } catch {
    return false;
  }
}
function isNpcBondList(raw, npcs) {
  try {
    const bonds = readDenseArray(raw);
    if (!bonds) return false;
    const ids3 = new Set(npcs.map((npc) => npc.character.id)), pairs = /* @__PURE__ */ new Set(), degrees = /* @__PURE__ */ new Map(), lovers = /* @__PURE__ */ new Set();
    for (const bond of bonds) {
      if (!hasWeeklyKeys(bond, ["a", "b", "closeness", "rivalry", "lovers", "since"]) || typeof bond.a !== "string" || typeof bond.b !== "string" || bond.a >= bond.b || !ids3.has(bond.a) || !ids3.has(bond.b) || !stat4(bond.closeness) || !stat4(bond.rivalry) || typeof bond.lovers !== "boolean" || !count10(bond.since)) return false;
      const key = JSON.stringify([bond.a, bond.b]);
      if (pairs.has(key)) return false;
      pairs.add(key);
      for (const id4 of [bond.a, bond.b]) {
        const degree = (degrees.get(id4) ?? 0) + 1;
        if (degree > NPC_BONDS.bonds.maxPerNpc || bond.lovers && lovers.has(id4)) return false;
        degrees.set(id4, degree);
        if (bond.lovers) lovers.add(id4);
      }
    }
    return true;
  } catch {
    return false;
  }
}
function isLordRoad(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["light", "dark", "trait"]) || !count10(raw.light) || !count10(raw.dark)) return false;
    if (raw.light === 0 && raw.dark === 0) return raw.trait === null;
    const trait = raw.trait;
    if (!hasWeeklyKeys(trait, ["road", "tier"]) || !road(trait.road)) return false;
    const selected = trait.road === "light" ? raw.light : raw.dark;
    return selected > 0 && trait.tier === Math.min(NPC_BONDS.lordTraits.tierMax, selected);
  } catch {
    return false;
  }
}

// packages/core/src/interaction/types.ts
var INTERACTION_ACTIONS = ["talk", "gift", "date", "intimacy", "praise", "discipline", "orderRest"];

// packages/core/src/interaction/invariants.ts
var count11 = (value) => Number.isSafeInteger(value) && value >= 0;
var id3 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var action = (value) => typeof value === "string" && INTERACTION_ACTIONS.includes(value);
var logAction = (value) => action(value) || ["training", "request", "ntrChoose", "bathe", "sceneFollow", "goOut", "visit", "persuade"].includes(value);
var outcomes = ["done", "refused", "refusalAccepted", "forced", "forceFailed"];
var parts = ["hand", "mouth", "breast", "vagina", "ass"];
function isNpcInteraction(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["weeksNeglected", "consentLocked", "forcedThisTerm", "orderedRest", "lastActionWeek", "lastRefusedWeek", "tsundere", "noticed"]) || typeof raw.tsundere !== "boolean" || !(raw.noticed === null || raw.noticed === "scolded" || raw.noticed === "pleased") || !count11(raw.weeksNeglected) || !count11(raw.forcedThisTerm) || typeof raw.consentLocked !== "boolean" || typeof raw.orderedRest !== "boolean" || !(raw.lastRefusedWeek === null || count11(raw.lastRefusedWeek))) return false;
    const weeks = raw.lastActionWeek;
    return !!weeks && typeof weeks === "object" && hasWeeklyKeys(weeks, Object.keys(weeks)) && Object.entries(weeks).every(([key, value]) => action(key) && count11(value));
  } catch {
    return false;
  }
}
function isPlayerActionLog(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["week", "entries", "pending"]) || !count11(raw.week) || raw.week < 1) return false;
    const entries = readDenseArray(raw.entries);
    if (!entries || entries.length > NPC_INTERACTION.actionPointsPerWeek) return false;
    for (const [index, entry] of entries.entries()) {
      if (!hasWeeklyKeys(entry, ["seq", "action", "npcId", "outcome"]) || entry.seq !== index || !logAction(entry.action) || typeof entry.outcome !== "string" || !outcomes.includes(entry.outcome) || ["ntrChoose", "bathe", "sceneFollow", "goOut"].includes(entry.action) && entry.outcome !== "done" || ["visit", "persuade"].includes(entry.action) && entry.outcome !== "done" && entry.outcome !== "refused" || (["training", "bathe", "goOut"].includes(entry.action) ? entry.npcId !== null : !id3(entry.npcId))) return false;
    }
    const pending2 = raw.pending;
    if (pending2 === null) return true;
    const venueKeys = ["venue", "condom"].filter((key) => pending2 && typeof pending2 === "object" && Object.hasOwn(pending2, key));
    if (!hasWeeklyKeys(pending2, ["seq", "npcId", "action", "part", ...venueKeys]) || !count11(pending2.seq) || !id3(pending2.npcId) || pending2.action !== "date" && pending2.action !== "intimacy" || !(pending2.part === null || typeof pending2.part === "string" && parts.includes(pending2.part))) return false;
    if (venueKeys.includes("condom") && (pending2.action !== "intimacy" || !count11(pending2.condom) || pending2.condom < 1)) return false;
    if (venueKeys.includes("venue") && (pending2.action !== "date" || pending2.venue !== "tavern" && pending2.venue !== "brothel")) return false;
    const last = entries[entries.length - 1];
    return !!last && last.seq === pending2.seq && last.npcId === pending2.npcId && last.action === pending2.action && last.outcome === "refused";
  } catch {
    return false;
  }
}

// packages/core/src/character/catalog.ts
var PLAYER_CHARACTER_ID = "player";
var CHARACTER_LIMITS = deepFreeze3({
  nameMax: 64,
  labelMax: 40,
  biographyMax: 1e3,
  ageMin: 18,
  ageMax: 90,
  heightCm: [140, 210],
  weightKg: [35, 180],
  chestCm: [60, 160],
  waistCm: [45, 150],
  hipsCm: [60, 170],
  faceFeaturesMax: 2
});
var SKIN_TONES = deepFreeze3([
  { id: "porcelain", word: "porcelain" },
  { id: "fair", word: "fair" },
  { id: "light_olive", word: "light olive" },
  { id: "olive", word: "olive" },
  { id: "tan", word: "tan" },
  { id: "brown", word: "brown" },
  { id: "deep_brown", word: "deep brown" }
]);
var EYE_COLORS = deepFreeze3([
  { id: "brown", word: "brown" },
  { id: "hazel", word: "hazel" },
  { id: "green", word: "green" },
  { id: "blue", word: "blue" },
  { id: "grey", word: "grey" },
  { id: "amber", word: "amber" }
]);
var HAIR_COLORS = deepFreeze3([
  { id: "black", word: "black" },
  { id: "dark_brown", word: "dark brown" },
  { id: "brown", word: "brown" },
  { id: "auburn", word: "auburn" },
  { id: "red", word: "red" },
  { id: "blonde", word: "blonde" },
  { id: "grey", word: "grey" },
  { id: "white", word: "white" }
]);
var HAIR_LENGTHS = deepFreeze3([
  { id: "cropped", word: "cropped" },
  { id: "short", word: "short" },
  { id: "shoulder_length", word: "shoulder-length" },
  { id: "long", word: "long" }
]);
var HAIR_TEXTURES = deepFreeze3([
  { id: "straight", word: "" },
  { id: "wavy", word: "wavy" },
  { id: "curly", word: "curly" },
  { id: "coily", word: "coily" }
]);
var HAIR_STYLES = deepFreeze3([
  { id: "loose", word: "" },
  { id: "tied_back", word: " tied back" },
  { id: "braided", word: " in a braid" },
  { id: "bun", word: " in a bun" }
]);
var FACE_SHAPES = deepFreeze3([
  { id: "oval", word: "oval" },
  { id: "round", word: "round" },
  { id: "square", word: "square" },
  { id: "heart_shaped", word: "heart-shaped" },
  { id: "long", word: "long" }
]);
var FACE_FEATURES = deepFreeze3([
  { id: "freckles", word: "is lightly freckled" },
  { id: "glasses", word: "is framed by glasses" },
  { id: "high_cheekbones", word: "has high cheekbones" },
  { id: "strong_jaw", word: "has a strong jaw" },
  { id: "scar", word: "carries a small scar" }
]);
var BUILDS = deepFreeze3([
  { id: "very_slim", short: "very slim", long: "a very slim build" },
  { id: "slim", short: "slim", long: "a slim build" },
  { id: "average", short: "average build", long: "an average build" },
  { id: "sturdy", short: "sturdy", long: "a sturdy build" },
  { id: "broad", short: "broad", long: "a broad build" },
  { id: "heavy_set", short: "heavy-set", long: "a heavy-set build" }
]);
var UPBRINGINGS = deepFreeze3([
  { id: "frontier", word: "on the frontier" },
  { id: "city", word: "in a city" },
  { id: "port_town", word: "in a port town" },
  { id: "farmstead", word: "on a farmstead" }
]);
var REGIONS = deepFreeze3([
  { id: "northreach", name: "Northreach" },
  { id: "saltmere", name: "Saltmere" },
  { id: "ashfield", name: "Ashfield" },
  { id: "greywater", name: "Greywater" }
]);
var PLACES = deepFreeze3([
  { id: "kestrel_ford", name: "Kestrel Ford", regionId: "northreach" },
  { id: "tidewall", name: "Tidewall", regionId: "saltmere" },
  { id: "cinder_hollow", name: "Cinder Hollow", regionId: "ashfield" },
  { id: "millbrook", name: "Millbrook", regionId: "greywater" },
  { id: "haven", name: "Haven", regionId: null }
]);
var PROFESSION_LABELS = deepFreeze3({
  unassigned: "unassigned",
  worker: "worker",
  technician: "technician",
  doctor: "doctor",
  farmer: "farmer",
  security: "security officer",
  manager: "manager",
  trader: "trader",
  advisor: "advisor",
  governor: "governor"
});
var PLAYER_PROFESSIONS = deepFreeze3(["worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor"]);
var OUTFITS = deepFreeze3([
  { id: "work_clothes", phrase: "a wide-brimmed hat and work clothes" },
  { id: "canvas_jacket", phrase: "a canvas work jacket and heavy trousers" },
  { id: "padded_vest", phrase: "a padded vest and heavy boots" },
  { id: "reinforced_jacket", phrase: "a reinforced jacket and a lamp helmet" },
  { id: "leather_apron", phrase: "a leather apron over plain clothes" },
  { id: "ledger_vest", phrase: "a neat vest with a ledger at hand" },
  { id: "buttoned_coat", phrase: "a long buttoned coat over practical clothes" },
  { id: "travelling_coat", phrase: "a neat vest over a travelling coat" },
  { id: "plain_practical", phrase: "plain practical clothes" }
]);
var ROLE_OUTFITS = deepFreeze3({
  farm: "work_clothes",
  processor: "canvas_jacket",
  logging: "padded_vest",
  mine: "reinforced_jacket",
  workshop: "leather_apron",
  market: "ledger_vest"
});
var PROFESSION_OUTFITS = deepFreeze3({
  unassigned: "plain_practical",
  worker: "plain_practical",
  technician: "canvas_jacket",
  doctor: "buttoned_coat",
  farmer: "plain_practical",
  security: "plain_practical",
  manager: "plain_practical",
  trader: "travelling_coat",
  advisor: "plain_practical",
  governor: "plain_practical"
});
function deepFreeze3(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze3);
    Object.freeze(value);
  }
  return value;
}

// packages/core/src/ntr/invariants.ts
var count12 = (value) => Number.isSafeInteger(value) && value >= 0;
var stat5 = (value) => count12(value) && value <= 100;
var text3 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var known4 = (value, values) => typeof value === "string" && values.includes(value);
var map = (value) => !!value && typeof value === "object" && !Array.isArray(value) && hasWeeklyKeys(value, Object.keys(value));
var laneOrder = ["strangers", "r1", "r2", "r3"];
var kind2 = (value) => value === "harassment" || value === "encounter";
var meter = (value) => hasWeeklyKeys(value, ["live", "core"]) && stat5(value.live) && stat5(value.core) && value.live >= value.core;
function isNtrEventPart(kind3, part) {
  const parts5 = kind3 === "harassment" ? NPC_NTR.body.harassmentParts : kind3 === "encounter" ? NPC_NTR.body.intimacyAct : null;
  return parts5 !== null && typeof part === "string" && Object.hasOwn(parts5, part);
}
function isNpcNtr(raw, week) {
  try {
    if (!count12(week) || week < 1 || !hasWeeklyKeys(raw, [
      "lanes",
      "regulars",
      "sharing",
      "pleas",
      "caught",
      "lastView",
      "planned",
      "choice",
      "discovered",
      "confrontations",
      "letGo",
      "boundaries",
      "lastTier",
      "strayed",
      "lastSceneWeek",
      "doorstep"
    ]) || !(raw.lastSceneWeek === null || count12(raw.lastSceneWeek) && raw.lastSceneWeek >= 1 && raw.lastSceneWeek <= week) || !meter(raw.sharing) || !count12(raw.pleas) || !count12(raw.caught) || raw.caught > NPC_NTR.peek.caughtMax || !(raw.lastView === null || typeof raw.lastView === "string" && Object.hasOwn(NPC_NTR.peek.views, raw.lastView)) || typeof raw.letGo !== "boolean" || typeof raw.strayed !== "boolean" || !known4(raw.lastTier, ["pure", "curious", "willing", "corrupted"])) return false;
    const regulars = readDenseArray(raw.regulars), lanes = readDenseArray(raw.lanes);
    if (!regulars || regulars.length > NPC_NTR.regulars.max || !lanes) return false;
    const ids3 = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set();
    for (const regular of regulars) {
      if (!hasWeeklyKeys(regular, ["id", "name", "socialClass"]) || !known4(regular.id, laneOrder.slice(1)) || ids3.has(regular.id) || !text3(regular.name) || names.has(regular.name) || !known4(regular.socialClass, ["free", "makers", "luminaries", "merchants", "bound"])) return false;
      ids3.add(regular.id);
      names.add(regular.name);
    }
    const ordered = laneOrder.filter((id4) => id4 === "strangers" || ids3.has(id4));
    if (raw.doorstep !== null && (!hasWeeklyKeys(raw.doorstep, ["week", "laneId", "colour"]) || raw.doorstep.week !== week - 1 || week < 2 || !known4(raw.doorstep.laneId, ordered) || !(raw.doorstep.colour === null || isLipstickColour(raw.doorstep.colour)))) return false;
    if (lanes.length !== ordered.length || lanes.some((lane, i) => !hasWeeklyKeys(lane, ["id", "live", "core"]) || lane.id !== ordered[i] || !stat5(lane.live) || !stat5(lane.core) || lane.live < lane.core)) return false;
    if (raw.planned !== null) {
      const planned = raw.planned;
      if (!hasWeeklyKeys(planned, ["week", "kind", "laneId", "venue", "part", "absent"]) || planned.week !== week && planned.week !== week + 1 || !kind2(planned.kind) || !known4(planned.laneId, ordered) || !known4(planned.venue, ["post", ...NPC_NTR.venues]) || typeof planned.part !== "string" || !isNtrEventPart(planned.kind, planned.part) || typeof planned.absent !== "boolean") return false;
    }
    if (!(raw.choice === null || raw.planned !== null && known4(raw.choice, ["intervene", "peek"]))) return false;
    const discovered = readDenseArray(raw.discovered), cards = readDenseArray(raw.confrontations);
    if (!discovered || new Set(discovered).size !== discovered.length || !discovered.every((id4) => known4(id4, ordered)) || !cards || cards.length > NPC_NTR.confrontationsMax) return false;
    if (raw.letGo && (raw.choice !== null || cards.length !== 0)) return false;
    const cardIds = /* @__PURE__ */ new Set();
    for (const card of cards) {
      if (!hasWeeklyKeys(card, ["id", "laneId", "kind", "week"]) || !text3(card.id) || cardIds.has(card.id) || !known4(card.laneId, ordered) || !kind2(card.kind) || !count12(card.week) || card.week < 1 || card.week > week) return false;
      cardIds.add(card.id);
    }
    if (!map(raw.boundaries)) return false;
    return Object.entries(raw.boundaries).every(([id4, boundary]) => ordered.includes(id4) && hasWeeklyKeys(boundary, ["harassment", "encounter"]) && typeof boundary.harassment === "boolean" && typeof boundary.encounter === "boolean");
  } catch {
    return false;
  }
}
function isNpcBody(raw) {
  try {
    if (!map(raw)) return false;
    for (const [part, record13] of Object.entries(raw)) {
      if (!Object.hasOwn(NPC_NTR.body.parts, part) || !hasWeeklyKeys(record13, ["acts", "how"]) || !map(record13.acts) || !hasWeeklyKeys(record13.how, ["together", "cheating", "shared"]) || !count12(record13.how.together) || !count12(record13.how.cheating) || !count12(record13.how.shared)) return false;
      let sum2 = 0n;
      for (const [act, partners] of Object.entries(record13.acts)) {
        if (act !== "earlier" && !NPC_NTR.body.parts[part].includes(act) || !map(partners) || !Object.keys(partners).length) return false;
        for (const [partner, total] of Object.entries(partners)) {
          if (!known4(partner, ["player", ...laneOrder]) || !count12(total) || total === 0) return false;
          sum2 += BigInt(total);
        }
      }
      if (sum2 === 0n || sum2 !== BigInt(record13.how.together) + BigInt(record13.how.cheating) + BigInt(record13.how.shared)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

// packages/core/src/condition/invariants.ts
var integer2 = (value, min2, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= min2 && value <= max;
function isNpcCondition(raw, week) {
  try {
    if (!integer2(week, 1) || !hasWeeklyKeys(raw, [
      "parts",
      "marks",
      "perfume",
      "surgeryWeek",
      "basics",
      "lustOpen",
      "pheromoneUntil",
      "gear",
      "doses",
      "loveGain",
      "berserkUntil",
      "bookWeek",
      "lipstick",
      "prints",
      "smearWeek"
    ]) || !hasWeeklyKeys(raw.parts, ["hand", "mouth", "breast", "vagina", "ass"]) || !hasWeeklyKeys(raw.basics, ["rags", "bra", "panties"]) || !hasWeeklyKeys(raw.gear, ["nipple", "vagina", "anus", "mouth"]) || !hasWeeklyKeys(raw.doses, ["lust", "love", "berserker", "mindbreak"])) return false;
    const pastWeek = (value) => value === null || integer2(value, 1, week);
    if (!(raw.smearWeek === null || raw.smearWeek === week) || !isLipPrints(raw.prints, week, NPC_CONDITION.marks.regions) || !(raw.lipstick === null || hasWeeklyKeys(raw.lipstick, ["colour", "untilWeek"]) && isLipstickColour(raw.lipstick.colour) && integer2(raw.lipstick.untilWeek, week) && raw.lipstick.untilWeek - week < (raw.lipstick.colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
    if (!pastWeek(raw.surgeryWeek) || !Object.values(raw.basics).every((value) => typeof value === "boolean")) return false;
    const comingWeek = (value) => value === null || integer2(value, week);
    if (!integer2(raw.lustOpen, 0, 100) || !comingWeek(raw.pheromoneUntil) || !comingWeek(raw.berserkUntil) || !pastWeek(raw.bookWeek) || !Object.values(raw.doses).every(pastWeek) || !integer2(raw.loveGain, 0, NPC_CONDITION.potions["love-potion"].affection) || raw.loveGain > 0 && raw.doses.love !== week) return false;
    for (const worn of Object.values(raw.gear))
      if (worn !== null && (!hasWeeklyKeys(worn, ["itemId", "weeks"]) || !integer2(worn.itemId, 1) || !integer2(worn.weeks, 1))) return false;
    for (const part of Object.values(raw.parts)) {
      if (!hasWeeklyKeys(part, ["wear", "worn", "permanent", "load", "careWeek"]) || !integer2(part.wear, 0, 100) || !integer2(part.worn, 0, NPC_CONDITION.wear.permanentWeeks - 1) || typeof part.permanent !== "boolean" || part.permanent && part.wear < NPC_CONDITION.wear.levels[2] || !integer2(part.load, 0) || !pastWeek(part.careWeek)) return false;
    }
    const marks = readDenseArray(raw.marks);
    if (!marks || marks.length > NPC_CONDITION.marks.max) return false;
    for (const mark of marks) {
      if (!hasWeeklyKeys(mark, ["region", "kind", "untilWeek"]) || !NPC_CONDITION.marks.regions.some((region) => region === mark.region) || !NPC_CONDITION.marks.kinds.some((kind3) => kind3 === mark.kind) || !integer2(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || hasWeeklyKeys(raw.perfume, ["kind", "untilWeek"]) && (raw.perfume.kind === "fresh" || raw.perfume.kind === "rose") && integer2(raw.perfume.untilWeek, week);
  } catch {
    return false;
  }
}

// packages/core/src/world/npc.ts
var CHARACTER_KEYS = ["id", "name", "gender", "age", "occupation", "socialClass", "legalStatus", "needs", "emotions", "relationshipToPlayer", "memories", "skills", "health"];
var GENDERS = ["female", "male", "other"];
var OCCUPATIONS = ["unassigned", "worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor", "governor"];
var SOCIAL_CLASSES = ["lower", "common", "skilled", "administrative", "elite"];
var LEGAL_STATUSES = ["citizen", "free_resident", "contract_bound", "enslaved", "prisoner", "outsider"];
var text4 = (v) => typeof v === "string" && v.length > 0 && v.length <= 64 && v.trim() === v;
var stat6 = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
var stats = (v, keys2) => hasWeeklyKeys(v, keys2) && keys2.every((k) => stat6(v[k]));
var oneOf2 = (v, values) => typeof v === "string" && values.includes(v);
function managerSlotTileIds(city2) {
  return city2.tiles.filter((t) => t.building && NPC_MANAGER_BUILDING_TYPES.includes(t.building.typeId)).map((t) => t.id);
}
function createNpcValidationIndex(city2) {
  const slots = /* @__PURE__ */ new Set(), buildings = /* @__PURE__ */ new Map();
  const beds = /* @__PURE__ */ new Map();
  for (const tile of city2.tiles) {
    const building = tile.building;
    buildings.set(tile.id, building);
    beds.set(tile.id, building ? npcBeds(building.typeId, building.level) : 0);
    if (building && NPC_MANAGER_BUILDING_TYPES.includes(building.typeId)) slots.add(tile.id);
  }
  return { slots, buildings, beds };
}
function isNamedCharacterRecord(c) {
  try {
    if (!hasWeeklyKeys(c, CHARACTER_KEYS) || !text4(c.id) || !text4(c.name) || !oneOf2(c.gender, GENDERS) || !Number.isSafeInteger(c.age) || c.age < 0 || !oneOf2(c.occupation, OCCUPATIONS) || !oneOf2(c.socialClass, SOCIAL_CLASSES) || !oneOf2(c.legalStatus, LEGAL_STATUSES) || !stat6(c.health) || !stats(c.needs, REQUIRED_NEEDS) || !stats(c.emotions, REQUIRED_EMOTIONS) || !stats(c.skills, REQUIRED_SKILLS) || !stats(c.relationshipToPlayer, REQUIRED_RELATIONSHIP)) return false;
    return readDenseArray(c.memories)?.length === 0;
  } catch {
    return false;
  }
}
function isWorldNpcList(raw, city2, index) {
  return validNpcList(raw, city2, false, true, index);
}
function isHistoricalHouseholdNpcList(raw, city2) {
  return validNpcList(raw, city2, true);
}
function isWorldNpcRecord(raw, city2, index) {
  return validNpcList([raw], city2, false, false, index);
}
function firstInvalidWorldNpcId(npcs, city2, index, requireLeads = true) {
  const prefix = [];
  for (const npc of npcs) {
    prefix.push(npc);
    if (!validNpcList(prefix, city2, false, true, index, false)) return npc.character.id;
  }
  if (!requireLeads) return void 0;
  const teams = /* @__PURE__ */ new Map();
  for (const npc of npcs) {
    if (npc.postTileId === null) continue;
    const team = teams.get(npc.postTileId) ?? { first: npc.character.id, leads: 0 };
    team.leads += Number(npc.postLead);
    teams.set(npc.postTileId, team);
  }
  return [...teams.values()].find((team) => team.leads !== 1)?.first ?? npcs[0]?.character.id;
}
function validNpcList(raw, city2, historical, complete = true, index, requireLeads = true) {
  try {
    const list3 = readDenseArray(raw);
    if (!list3 || list3.length > P7B_TRIAL.npcCap) return false;
    const context2 = index ?? createNpcValidationIndex(city2);
    const { slots, buildings, beds } = context2;
    const traitIds = WORLD_TRAITS.map((t) => t.id), ids3 = /* @__PURE__ */ new Set(), posts = /* @__PURE__ */ new Set();
    const names = /* @__PURE__ */ new Set(), residents = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map(), leads = /* @__PURE__ */ new Map();
    for (const npc of list3) {
      const keys2 = ["character", "traits", "postTileId", "life", "household"];
      if (!hasWeeklyKeys(npc, historical ? keys2 : [...keys2, "interaction", "intent", "arc", "secret", "ntr", "body", "condition", "postLead"]) || !isNpcLife(npc.life)) return false;
      if (!historical && (!isNpcInteraction(npc.interaction) || !(npc.interaction.lastRefusedWeek === null || npc.interaction.lastRefusedWeek <= city2.world.week) || !(npc.intent === null || isNpcIntent(npc.intent) && npc.intent.week <= city2.world.week) || !isNpcArc(npc.arc) || npc.arc.stageWeek > city2.world.week || !(npc.secret === null || isNpcSecret(npc.secret) && npc.secret.sinceWeek <= city2.world.week) || !isNpcNtr(npc.ntr, city2.world.week) || !isNpcBody(npc.body) || !isNpcCondition(npc.condition, city2.world.week) || !Object.values(npc.condition.gear).every((worn) => worn === null || worn.itemId < (city2.society?.items.nextItemId ?? 1)))) return false;
      const household = npc.household;
      const validateHousehold = historical ? isHistoricalNpcHousehold : isNpcHousehold;
      if (!validateHousehold(household)) return false;
      const c = npc.character, traits = readDenseArray(npc.traits);
      if (!isNamedCharacterRecord(c) || c.gender !== "female" || c.age < CHARACTER_LIMITS.ageMin || npcAge(npc.life, city2.world.week) < CHARACTER_LIMITS.ageMin || !Number.isInteger(c.relationshipToPlayer.affection) || ids3.has(c.id) || names.has(c.name)) return false;
      const ntr = npc.ntr;
      if (!historical && ntr.planned !== null && (household.home === "estate-1" || !ntr.strayed && Math.floor((c.relationshipToPlayer.affection + c.relationshipToPlayer.attraction) / 2) < NPC_NTR.gate.bondMin)) return false;
      if (c.legalStatus !== (household.status === "slave" ? "enslaved" : "contract_bound") || household.boughtWeek > city2.world.week) return false;
      if (!traits || !traits.every((t) => oneOf2(t, traitIds)) || new Set(traits).size !== traits.length) return false;
      const capacity = beds.get(household.home) ?? 0;
      const used = (residents.get(household.home) ?? 0) + 1;
      if (used > capacity) return false;
      residents.set(household.home, used);
      const post = npc.postTileId;
      if (!historical && (typeof npc.postLead !== "boolean" || post === null && npc.postLead)) return false;
      if (post !== null && (household.home === "estate-1" || typeof post !== "string" || !slots.has(post) || historical && posts.has(post))) return false;
      ids3.add(c.id);
      names.add(c.name);
      if (post !== null) {
        posts.add(post);
        const used2 = (counts.get(post) ?? 0) + 1;
        counts.set(post, used2);
        leads.set(post, (leads.get(post) ?? 0) + Number(npc.postLead));
        const b = buildings.get(post);
        if (!historical && complete && (!b || used2 > postPlaces(b.typeId, b.level))) return false;
      }
    }
    if (!historical && complete && requireLeads && [...posts].some((id4) => leads.get(id4) !== 1)) return false;
    return historical || !complete || isMansionState(city2.society?.mansion, city2, list3);
  } catch {
    return false;
  }
}
function isNpcWorldSessionState(raw) {
  try {
    return hasWeeklyKeys(raw, ["city", "outside", "npcs", "bonds"]) && isWorldSessionState({ city: raw.city, outside: raw.outside }) && isWorldNpcList(raw.npcs, raw.city) && isNpcBondList(raw.bonds, raw.npcs) && raw.bonds.every((bond) => bond.since <= raw.city.world.week);
  } catch {
    return false;
  }
}
function createNpcWorldSession(seed, difficulty = "normal") {
  const base = createWorldSession(seed, difficulty);
  if (!base.success) return base;
  return { success: true, value: { ...base.value, npcs: [], bonds: [] } };
}

// packages/core/src/data/validate.ts
function validateNpcWander(raw) {
  const bad2 = (path, rule) => {
    const error2 = new CatalogError("npc-wander.json#", path, rule);
    error2.message = `npc-wander.json#${path}: ${rule}`;
    throw error2;
  };
  const integer6 = (min2, max) => (value, path) => {
    if (!Number.isSafeInteger(value) || value < min2 || value > max) bad2(path, `expected integer in [${min2}, ${max}]`);
  };
  const percent = integer6(0, 100), positive6 = integer6(1, Number.MAX_SAFE_INTEGER), loss = integer6(-100, 0);
  const literal2 = (expected) => (value, path) => {
    if (value !== expected) bad2(path, `expected ${expected}`);
  };
  const weights = { merchants: percent, makers: percent, free: percent, luminaries: percent, bound: percent };
  const place = (building) => ({ building: literal2(building), percent, giftsPercent: percent, classWeights: weights });
  const schema = {
    places: { market: place("town-market"), tavern: place("tavern"), streets: place(null) },
    emptyBonus: positive6,
    bonusCap: percent,
    meetCap: percent,
    emptyStress: loss,
    knownMax: positive6,
    actionsPerWeek: positive6,
    start: { affection: (value, path) => {
      const list3 = readDenseArray(value);
      if (!list3 || list3.length !== 2) bad2(path, "expected two integer bounds");
      list3.forEach((n, index) => percent(n, path + "." + index));
      if (list3[0] > list3[1]) bad2(path, "expected ascending bounds");
    }, trust: percent },
    consentBase: percent,
    likeBonus: percent,
    talk: { affection: percent, trust: percent },
    intimacyAbove: percent,
    suspicion: { talk: percent, gift: percent, date: percent, intimacy: percent, print: percent, quietWeek: loss, warnAt: percent, cardAt: percent },
    leaveAfterWeeks: positive6,
    husband: {
      pay: { goldByClass: { free: positive6, bound: positive6, makers: positive6, merchants: positive6, luminaries: positive6 }, stepPercent: percent, suspicion: percent },
      threaten: { standing: loss, trust: loss, affection: loss, suspicion: percent },
      backOff: { affection: loss, weeks: positive6 }
    },
    persuade: { above: percent, percent, affection: loss, suspicion: percent, waitWeeks: positive6 },
    rival: { live: percent, core: percent },
    families: (value, path) => {
      const list3 = readDenseArray(value);
      if (!list3 || list3.length !== 40 || new Set(list3).size !== 40) bad2(path, "expected 40 unique family names");
      const used = /* @__PURE__ */ new Set([
        ...Object.values(npc_generator_default.cultures).flatMap((c) => [...c.given, ...c.epithets]),
        ...npc_acquisition_default.rivalNames.flatMap((name2) => name2.split(" ")),
        ...npc_ntr_default.regulars.names
      ]);
      for (const [i, name2] of list3.entries()) if (typeof name2 !== "string" || !/^[A-Z][a-z]+$/.test(name2) || used.has(name2))
        bad2(path + "." + i, "expected distinct family word outside other name catalogs");
    }
  };
  const check = (value, shape, path = "") => {
    if (typeof shape === "function") return shape(value, path);
    if (!hasWeeklyKeys(value, Object.keys(shape))) bad2(path, "expected exact plain data keys");
    for (const [key, rule] of Object.entries(shape)) check(value[key], rule, path ? path + "." + key : key);
  };
  check(raw, schema);
  const data2 = raw;
  if (data2.suspicion.warnAt >= data2.suspicion.cardAt) bad2("suspicion.warnAt", "expected below cardAt");
  if (data2.rival.core > data2.rival.live) bad2("rival.core", "expected at most live");
  return data2;
}
var fail = (ref, field2, rule) => {
  throw new CatalogError(ref, field2, rule);
};
var child = (field2, key) => field2 ? `${field2}.${key}` : key;
var integer3 = (value, ref, field2) => {
  if (!Number.isSafeInteger(value))
    fail(ref, field2, "expected integer");
};
var nonnegative2 = (value, ref, field2) => {
  if (!Number.isSafeInteger(value) || value < 0)
    fail(ref, field2, "expected integer >= 0");
};
var positive4 = (value, ref, field2) => {
  if (!Number.isSafeInteger(value) || value <= 0)
    fail(ref, field2, "expected integer > 0");
};
var integerInRange = (min2, max) => (value, ref, field2) => {
  if (!Number.isSafeInteger(value) || value < min2 || value > max)
    fail(ref, field2, "expected integer in [" + min2 + ", " + max + "]");
};
var probability = (value, ref, field2) => {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1)
    fail(ref, field2, "expected number in [0, 1]");
};
var text5 = (value, ref, field2) => {
  if (typeof value !== "string" || !value.trim())
    fail(ref, field2, "expected nonempty string");
};
var boolean = (value, ref, field2) => {
  if (typeof value !== "boolean")
    fail(ref, field2, "expected boolean");
};
function oneOf3(...values) {
  return (value, ref, field2) => {
    if (!values.includes(value))
      fail(ref, field2, `expected ${values.join(" | ")}`);
  };
}
var literal = (value) => oneOf3(value);
var optional = (rule) => (value, ref, field2) => {
  if (value !== void 0)
    rule(value, ref, field2);
};
function record2(value, ref, field2) {
  if (!value || typeof value !== "object" || Array.isArray(value) || Object.getPrototypeOf(value) !== Object.prototype)
    fail(ref, field2, "expected object");
  return value;
}
function object(shape) {
  return (value, ref, field2) => {
    const fields6 = record2(value, ref, field2);
    for (const key of Object.keys(fields6))
      if (!Object.hasOwn(shape, key))
        fail(ref, child(field2, key), "unexpected field");
    for (const [key, rule] of Object.entries(shape))
      rule(Object.hasOwn(fields6, key) ? fields6[key] : void 0, ref, child(field2, key));
  };
}
function tuple(rules2) {
  return (value, ref, field2) => {
    if (!Array.isArray(value) || value.length !== rules2.length)
      fail(ref, field2, `expected array of length ${rules2.length}`);
    rules2.forEach((rule, i) => rule(value[i], ref, child(field2, String(i))));
  };
}
function list2(rule) {
  return (value, ref, field2) => {
    if (!Array.isArray(value) || value.length === 0)
      fail(ref, field2, "expected nonempty array");
    value.forEach((v, i) => rule(v, ref, child(field2, String(i))));
  };
}
function catalog4(value, file, ids3, rule) {
  const entries = record2(value, `${file}#catalog`, "entries");
  for (const id4 of Object.keys(entries))
    if (!ids3.includes(id4))
      fail(`${file}#${id4}`, "id", "unknown id");
  for (const id4 of ids3)
    rule(entries[id4], `${file}#${id4}`, "");
}
var buildingSchema = object({
  name: text5,
  operation: oneOf3("farm", "processor", "logging", "mine", "goods", "market", "society", "wool", "herbs", "stone", "cloth"),
  terrain: list2(oneOf3("fertile", "pasture", "meadow", "forest", "ore", "rock", "plain", "town")),
  maxLevel: positive4,
  maxWorkers: nonnegative2,
  cost: object({
    gold: nonnegative2,
    wood: nonnegative2,
    iron: nonnegative2
  }),
  upkeepMilli: nonnegative2
});
var tier = oneOf3("housing", "service", "specialist", "slum", "estate");
var societyBuildingSchema = object({
  tier,
  alsoTier: optional(tier),
  staff: oneOf3("basic", "makers", "luminaries", "merchants", null),
  reserved: boolean,
  npcBeds: optional(list2(positive4)),
  housing: optional(object({
    class: oneOf3("free", "makers", "luminaries", "merchants", "elite", "bound"),
    byLevel: list2(nonnegative2)
  }))
});
var stance = oneOf3("for", "against", "neutral");
var classEffects = object({
  free: optional(integer3),
  makers: optional(integer3),
  luminaries: optional(integer3),
  merchants: optional(integer3)
});
var lawSchema = object({
  name: text5,
  tag: oneOf3("light", "dark", null),
  stances: object({
    free: stance,
    makers: stance,
    luminaries: stance,
    merchants: stance
  }),
  effect: object({
    securityTarget: optional(integer3),
    crimeTarget: optional(integer3),
    authorityTarget: optional(integer3),
    satisfaction: optional(classEffects),
    desperation: optional(integer3),
    tension: optional(integer3),
    taxBps: optional(integer3),
    costMilli: optional(nonnegative2),
    incomeMilli: optional(nonnegative2)
  })
});
var lawTrialSchema = object({
  "maxActive": nonnegative2,
  "eliteWeight": nonnegative2,
  "payMilliPerVote": nonnegative2,
  "force": object({
    "satisfaction": integer3,
    "tension": nonnegative2,
    "standing": integer3,
    "minSecurity": nonnegative2
  }),
  "promise": object({
    "weeks": nonnegative2,
    "keptAuthority": nonnegative2,
    "brokenSatisfaction": integer3,
    "brokenTension": nonnegative2
  }),
  "repeal": object({
    "authority": integer3,
    "cooldownWeeks": nonnegative2
  }),
  "corruptionPerTag": nonnegative2
});
var lawMessagesSchema = object({
  CARD_PENDING: text5,
  UNKNOWN_LAW: text5,
  TOWN_HALL_CLOSED: text5,
  VOTE_USED: text5,
  LAW_ACTIVE: text5,
  LAW_SLOTS_FULL: text5,
  LAW_COOLDOWN: text5,
  LOBBY_INVALID: text5,
  VOTE_SHORT: text5,
  LAW_INACTIVE: text5
});
var normalDifficultyBps = (value, ref, field2) => {
  if (value !== 1e4) fail(ref, field2, "must be 10000");
};
var difficultyProfileRule = (bps2, levyMoneyBps = bps2, robberySafeBps = bps2) => object({ taxBps: bps2, goodsPriceBps: bps2, lawPayBps: bps2, upkeepBps: bps2, levyMoneyBps, robberySafeBps });
var tuningSchemas = {
  DIFFICULTY_TRIAL: object({
    marker: literal("TRIAL"),
    profiles: object({ normal: difficultyProfileRule(normalDifficultyBps), easy: difficultyProfileRule(nonnegative2, positive4, integerInRange(1, 1e5)) })
  }),
  PURSE_TRIAL: object({
    marker: literal("TRIAL"),
    levyMaxPercent: literal(20),
    levyFreePercent: literal(2),
    levySatisfactionBpsPerPoint: nonnegative2,
    donateSatisfactionPerGoldMilli: probability,
    donateSatisfactionCapPerWeek: integerInRange(0, 100),
    robberySafeBaseMilli: nonnegative2,
    robberySafePerSecurityMilli: nonnegative2,
    robberyChanceBpsPerGold: integerInRange(1, 1e4),
    robberyChanceCapBps: integerInRange(1, 1e4),
    robberyRansomBps: integerInRange(0, 1e4),
    robberyLossBps: integerInRange(1, 1e4),
    robberyChaseSecurityMin: integerInRange(0, 100),
    robberyChaseSuccessBpsPerSecurity: integerInRange(1, 1e4)
  }),
  "ORDER_TRIAL": object({
    "newGame": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "drift": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "security": object({
      "base": nonnegative2,
      "perWallRing": nonnegative2,
      "watchHouseByLevel": tuple([
        nonnegative2,
        nonnegative2
      ]),
      "slumWatchHouseBonus": nonnegative2,
      "patrolsNumerator": nonnegative2,
      "patrolsDenominator": positive4,
      "barracksPerWorker": nonnegative2,
      "drilledPerWorker": nonnegative2,
      "residentsPerPoint": nonnegative2,
      "slumPenalty": nonnegative2,
      "darkPenalty": nonnegative2
    }),
    "crime": object({
      "base": nonnegative2,
      "perSlum": nonnegative2,
      "desperationDivisor": positive4,
      "dark": nonnegative2,
      "light": integer3,
      "securityDivisor": positive4
    }),
    "authority": object({
      "base": nonnegative2,
      "securityDivisor": positive4,
      "crimeDivisor": positive4,
      "townHall": nonnegative2,
      "satisfactionDivisor": positive4,
      "tensionDivisor": positive4
    }),
    "theft": object({
      "threshold": nonnegative2,
      "bpsPerPoint": nonnegative2
    }),
    "tensionDivisor": positive4,
    "satisfactionLoss": tuple([
      object({
        "crime": nonnegative2,
        "loss": nonnegative2
      }),
      object({
        "crime": nonnegative2,
        "loss": nonnegative2
      })
    ]),
    "tax": object({
      "bpsPerPoint": nonnegative2
    }),
    "immigration": object({
      "halveBelow": nonnegative2,
      "bonusAtOrAbove": nonnegative2
    }),
    "bands": object({
      "lowMax": nonnegative2,
      "fairMax": nonnegative2
    })
  }),
  "GARRISON_TRIAL": object({
    "securityPerStep": positive4,
    "soldiersPerStep": positive4,
    "cap": nonnegative2
  }),
  "CRIME_TRIAL": object({
    "baseChance": nonnegative2,
    "idleWatchHouse": nonnegative2,
    "bands": object({
      "minorMax": nonnegative2,
      "seriousMax": nonnegative2
    }),
    "weights": object({
      "robbery": nonnegative2,
      "smear": nonnegative2,
      "raid": nonnegative2,
      "assassination": nonnegative2
    }),
    "assassinationMinCrime": nonnegative2,
    "robberyBps": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "smear": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "raidDeaths": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "fatal": object({
      "minCrime": nonnegative2,
      "maxSecurity": nonnegative2,
      "chance": probability
    }),
    "wound": object({
      "health": nonnegative2,
      "standing": nonnegative2,
      "authority": nonnegative2
    }),
    "standing": object({
      "newGame": nonnegative2,
      "drift": nonnegative2,
      "authorityDivisor": positive4
    })
  }),
  "CRISIS_TRIAL": object({
    "warningTension": nonnegative2,
    "demandHungerWeeks": nonnegative2,
    "happinessBelow": nonnegative2,
    "protest": object({
      "minWeeks": nonnegative2,
      "tension": nonnegative2
    }),
    "rebellion": object({
      "minWeeks": nonnegative2,
      "tension": nonnegative2
    }),
    "finalWeeks": nonnegative2,
    "calmWeeksToStepDown": nonnegative2,
    "pay": object({
      "demand": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      }),
      "protest": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      }),
      "rebellion": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      })
    }),
    "promise": object({
      "weeks": nonnegative2,
      "kept": object({
        "demand": integer3,
        "protest": integer3,
        "rebellion": integer3
      }),
      "keptAuthority": nonnegative2,
      "brokenTension": nonnegative2,
      "brokenAuthority": integer3
    }),
    "force": object({
      "security": object({
        "demand": nonnegative2,
        "protest": nonnegative2,
        "rebellion": nonnegative2
      }),
      "tension": object({
        "demand": integer3,
        "protest": integer3,
        "rebellion": integer3
      }),
      "authority": nonnegative2,
      "crime": nonnegative2,
      "satisfaction": integer3
    }),
    "refuse": object({
      "tension": nonnegative2
    })
  }),
  "SOCIETY_TRIAL": object({
    "rulesetId": literal("tile-society-23"),
    "standing": nonnegative2,
    "laws": object({
      "active": tuple([]),
      "votedWeek": literal(null),
      "repealedUntil": object({}),
      "promise": literal(null)
    }),
    "order": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "crisis": object({
      "fallCause": literal(null),
      "stage": literal("none"),
      "weeksInStage": nonnegative2,
      "hungerStreak": nonnegative2,
      "calmStreak": nonnegative2,
      "promise": literal(null),
      "lastChoice": literal(null)
    }),
    "pendingCard": literal(null),
    "stocksMilli": object({
      "stone": nonnegative2,
      "wool": nonnegative2,
      "cloth": nonnegative2,
      "herbs": nonnegative2
    }),
    "outside": object({
      "field-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "field-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "forest-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-6": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-7": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      })
    }),
    "research": object({
      "topic": literal(null),
      "progressMilli": object({
        "deep-mining": nonnegative2,
        "watch-patrols": nonnegative2,
        "barracks-drill": nonnegative2
      }),
      "paid": tuple([]),
      "completed": tuple([])
    }),
    "classes": object({
      "free": nonnegative2,
      "makers": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "luminaries": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "merchants": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "bound": object({
        "free": nonnegative2,
        "makers": nonnegative2,
        "luminaries": nonnegative2,
        "merchants": nonnegative2
      })
    }),
    "satisfaction": object({
      "free": nonnegative2,
      "makers": nonnegative2,
      "luminaries": nonnegative2,
      "merchants": nonnegative2,
      "bound": nonnegative2
    }),
    "desperation": nonnegative2,
    "tension": nonnegative2,
    "debtPressure": object({
      "free": nonnegative2,
      "makers": nonnegative2,
      "luminaries": nonnegative2,
      "merchants": nonnegative2
    }),
    "corruption": nonnegative2,
    "luxuryStockMilli": nonnegative2,
    "training": object({
      "target": literal(null),
      "progressMilli": nonnegative2
    }),
    "wallRing": nonnegative2
  }),
  "GOODS_STOCK_TRIAL": object({
    "initialFoodMilli": nonnegative2,
    "initialGoodsMilli": nonnegative2,
    "initialGoldMilli": nonnegative2,
    "woodPerBatchMilli": nonnegative2,
    "goodsPerBatchMilli": nonnegative2,
    "capacityPerLevelMilli": nonnegative2,
    "goldPerGoodsMilli": nonnegative2
  }),
  "TILE_TRIAL_BALANCE": object({
    "initialWoodMilli": nonnegative2,
    "initialIronMilli": nonnegative2,
    "initialHappiness": nonnegative2,
    "loggingWoodPerWorker": nonnegative2,
    "mineIronPerWorker": nonnegative2,
    "goodsDemandPerResident": nonnegative2,
    "taxGoldPerResident": nonnegative2,
    "goldPerServiceMilli": nonnegative2,
    "foodDemandPerResident": nonnegative2
  }),
  "IMMIGRATION_TRIAL_DEFAULTS": object({
    "foodSupportBps": nonnegative2,
    "catchupBps": nonnegative2,
    "weeklyCapBps": nonnegative2
  }),
  "OUTSIDE_TRIAL": object({
    "deposit": object({
      "forest": nonnegative2,
      "ore": nonnegative2,
      "rock": nonnegative2
    }),
    "forestRegrowMilli": nonnegative2,
    "clearWork": object({
      "fertile": nonnegative2,
      "pasture": nonnegative2,
      "meadow": nonnegative2,
      "plain": nonnegative2,
      "forest": nonnegative2,
      "ore": nonnegative2,
      "rock": nonnegative2
    }),
    "clearFeeGoldMilli": nonnegative2,
    "forestClearWoodMilli": nonnegative2,
    "perWorker": object({
      "wool": nonnegative2,
      "herbs": nonnegative2,
      "stone": nonnegative2
    }),
    "weaver": object({
      "woolPerBatchMilli": nonnegative2,
      "clothPerBatchMilli": nonnegative2
    }),
    "workshopClothRecipe": object({
      "woodMilli": nonnegative2,
      "clothMilli": nonnegative2
    }),
    "hospitalHerbsPerLevelMilli": nonnegative2,
    "storage": object({
      "baseMilli": nonnegative2,
      "warehousePerLevelMilli": nonnegative2
    }),
    "research": object({
      "deep-mining": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      }),
      "watch-patrols": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      }),
      "barracks-drill": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      })
    }),
    "deepShaft": object({
      "stoneMilli": nonnegative2,
      "woodMilli": nonnegative2,
      "goldMilli": nonnegative2,
      "depositBonusMilli": nonnegative2,
      "outputBps": nonnegative2
    }),
    "wallRing3StoneMilli": nonnegative2,
    "level3StoneMilli": nonnegative2
  }),
  RING4_TRIAL: object({
    goldMilli: nonnegative2,
    woodMilli: nonnegative2,
    ironMilli: nonnegative2,
    stoneFactor: (value, ref, field2) => {
      if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
        fail(ref, field2, "expected finite number > 0");
    }
  }),
  RETAINERS_HALL_TRIAL: object({ maxPerCity: positive4 }),
  SOCIETY_RING4_PLOTS: object({
    housing: tuple(["house-12", "house-13", "house-14"].map(literal)),
    service: tuple(["service-7", "service-8"].map(literal)),
    specialist: tuple(["spec-11", "spec-12"].map(literal)),
    slum: tuple(["slum-7", "slum-8", "slum-9"].map(literal))
  })
};
var npcSourceIds = ["guild", "auction-house", "slave-market", "auction-house-lot", "slave-market-lot", "city"];
var npcGeneratorFile = "npc-generator.json";
var npcDataKey = (value, ref, field2) => {
  if (typeof value !== "string" || !/^[a-z][a-z0-9_]*$/.test(value)) fail(ref, field2, "expected stable lowercase id");
};
var nameWord = (value, ref, field2) => {
  if (typeof value !== "string" || !/^[A-Z][a-z]+$/.test(value)) fail(ref, field2, "expected one capitalized English word");
};
var within = ([minimum, maximum]) => (value, ref, field2) => {
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum)
    fail(ref, field2, `expected integer in [${minimum}, ${maximum}]`);
};
var ascending = (item) => (value, ref, field2) => {
  tuple([item, item])(value, ref, field2);
  const [min2, max] = value;
  if (min2 > max) fail(ref, field2, "expected an ascending inclusive range");
};
var denseChoices = (item, allowEmpty = false) => (value, ref, field2) => {
  const entries = readDenseArray(value);
  if (entries === null || !allowEmpty && !entries.length) fail(ref, field2, allowEmpty ? "expected dense array" : "expected nonempty dense array");
  const checked = entries;
  const keys2 = checked.map((entry) => JSON.stringify(entry));
  if (new Set(keys2).size !== keys2.length) fail(ref, field2, "expected unique entries");
  checked.forEach((entry, index) => item(entry, ref, child(field2, String(index))));
};
var npcWordIds = (entries) => oneOf3(...entries.map((entry) => entry.id));
function validateNpcGenerator(json) {
  const ref = `${npcGeneratorFile}#catalog`;
  const root = record2(json, ref, "entries");
  if (!hasWeeklyKeys(root, Object.keys(root))) fail(ref, "entries", "expected plain data fields");
  object({
    cultures: () => {
    },
    originCulture: record2,
    originProfile: record2,
    sources: () => {
    },
    appearance: record2,
    figure: ntrMap(() => {
    }),
    preferences: denseChoices(npcDataKey),
    flaws: denseChoices(npcDataKey),
    price: record2,
    P7B_TRIAL: record2
  })(root, ref, "");
  const cultures = record2(root.cultures, ref, "cultures");
  const cultureIds = Object.keys(cultures);
  if (!cultureIds.length) fail(ref, "cultures", "expected at least one culture");
  for (const id4 of cultureIds) {
    npcDataKey(id4, `${npcGeneratorFile}#${id4}`, "id");
    record2(cultures[id4], `${npcGeneratorFile}#cultures`, id4);
  }
  catalog4(cultures, npcGeneratorFile, cultureIds, object({ name: text5, given: denseChoices(nameWord), epithets: denseChoices(nameWord) }));
  const originIds = Object.keys(npc_life_default.origins);
  object(Object.fromEntries(originIds.map((id4) => [id4, oneOf3(...cultureIds)])))(root.originCulture, `${npcGeneratorFile}#originCulture`, "");
  const originRule = object({
    birthplaceId: npcWordIds(PLACES.filter((place) => place.regionId !== null)),
    regionId: npcWordIds(REGIONS),
    upbringing: npcWordIds(UPBRINGINGS),
    occupation: oneOf3(...PLAYER_PROFESSIONS),
    guildClass: oneOf3("common", "skilled")
  });
  object(Object.fromEntries(originIds.map((id4) => [id4, originRule])))(root.originProfile, `${npcGeneratorFile}#originProfile`, "");
  const trialRef = `${npcGeneratorFile}#P7B_TRIAL`;
  const age = ascending(within([CHARACTER_LIMITS.ageMin, CHARACTER_LIMITS.ageMax]));
  const stats2 = within([0, 100]);
  object({
    marker: literal("TRIAL"),
    age,
    ageWeightYoung: probability,
    youngAge: age,
    olderAge: age,
    stockSize: positive4,
    startGoldMilli: literal(tuning_default.GOODS_STOCK_TRIAL.initialGoldMilli),
    npcCap: positive4,
    traitCount: ascending(positive4),
    statRange: ascending(stats2),
    profileAxisRange: ascending(stats2),
    contractWeeks: positive4,
    wageMilli: ascending(positive4),
    professionalAtCount: positive4,
    expertAtCount: positive4,
    household: object({
      unpaidAffectionLoss: stats2,
      unpaidObedienceLoss: stats2,
      mansionObedienceGain: stats2,
      stressObedienceLoss: stats2,
      unpaidRefusalWeeks: positive4,
      stressRefusalHits: positive4,
      lifelongAffectionMin: stats2,
      lifelongObedienceMin: stats2,
      lifelongAskGapWeeks: positive4,
      renewalWageMultiplier: (value, ref2, field2) => {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 1)
          fail(ref2, field2, "expected finite number >= 1");
      },
      renewalWageStepMilli: literal(SOCIAL_RESOURCE_SCALE),
      quadrantSplit: stats2
    })
  })(root.P7B_TRIAL, trialRef, "");
  const trial = root.P7B_TRIAL;
  if (trial.traitCount[1] > WORLD_TRAITS.length)
    fail(trialRef, "traitCount", `expected at most ${WORLD_TRAITS.length} available traits`);
  if (trial.youngAge[0] !== trial.age[0] || trial.youngAge[1] + 1 !== trial.olderAge[0] || trial.olderAge[1] !== trial.age[1])
    fail(trialRef, "age", "expected young and older ranges to partition the adult age range");
  if (trial.professionalAtCount >= trial.expertAtCount)
    fail(trialRef, "expertAtCount", "expected greater than professionalAtCount");
  if (trial.wageMilli.some((wage) => wage % SOCIAL_RESOURCE_SCALE !== 0))
    fail(trialRef, "wageMilli", "expected whole Gold amounts in milli");
  const sourceRange = ascending(stats2);
  const sources = record2(root.sources, ref, "sources");
  for (const id4 of Object.keys(sources)) {
    if (!npcSourceIds.includes(id4)) fail(`${npcGeneratorFile}#${id4}`, "id", "unknown id");
  }
  for (const id4 of npcSourceIds) {
    const guild = id4 === "guild" || id4 === "city";
    record2(sources[id4], `${npcGeneratorFile}#sources`, id4);
    object({
      ...id4 === "city" ? { age } : {},
      status: literal(guild ? "servant" : "slave"),
      mind: sourceRange,
      skills: sourceRange,
      beauty: sourceRange,
      obedience: sourceRange,
      affection: sourceRange,
      past: ascending(nonnegative2),
      socialClass: denseChoices(guild ? oneOf3("common", "skilled") : literal("lower"))
    })(sources[id4], `${npcGeneratorFile}#${id4}`, "");
    const classes3 = sources[id4].socialClass;
    if (guild && (!classes3.includes("common") || !classes3.includes("skilled")))
      fail(`${npcGeneratorFile}#${id4}`, "socialClass", "expected common and skilled");
  }
  object({
    presentation: denseChoices(literal("feminine")),
    skinTone: denseChoices(npcWordIds(SKIN_TONES)),
    eyeColor: denseChoices(npcWordIds(EYE_COLORS)),
    hair: object({
      color: denseChoices(npcWordIds(HAIR_COLORS)),
      length: denseChoices(npcWordIds(HAIR_LENGTHS)),
      texture: denseChoices(npcWordIds(HAIR_TEXTURES)),
      style: denseChoices(npcWordIds(HAIR_STYLES))
    }),
    face: object({ shape: denseChoices(npcWordIds(FACE_SHAPES)), features: denseChoices(denseChoices(npcWordIds(FACE_FEATURES), true)) }),
    build: denseChoices(npcWordIds(BUILDS)),
    outfit: denseChoices(oneOf3("role_default", ...OUTFITS.map((outfit) => outfit.id)))
  })(root.appearance, `${npcGeneratorFile}#appearance`, "");
  const figureRef = `${npcGeneratorFile}#figure`;
  const span = (item) => (value, rowRef, field2) => {
    const entries = readDenseArray(value);
    if (entries?.length !== 2) fail(rowRef, field2, "expected array of length 2");
    ascending(item)(entries, rowRef, field2);
  };
  const size = ntrObject({ share: positive4, overWaistCm: span(positive4) });
  ntrObject({
    heightCm: span(within(CHARACTER_LIMITS.heightCm)),
    builds: ntrObject(Object.fromEntries(BUILDS.map((build) => [build.id, ntrObject({ bmi10: span(positive4), waistCm: span(within(CHARACTER_LIMITS.waistCm)) })]))),
    bust: ntrObject({ small: size, medium: size, large: size }),
    hips: ntrObject({ narrow: size, medium: size, wide: size })
  })(root.figure, figureRef, "");
  const figure = root.figure, waists = Object.values(figure.builds).flatMap((build) => [...build.waistCm]);
  for (const [key, limit] of [["bust", CHARACTER_LIMITS.chestCm], ["hips", CHARACTER_LIMITS.hipsCm]]) {
    const sizes = Object.values(figure[key]);
    if (sizes.reduce((sum2, row) => sum2 + row.share, 0) !== 100) fail(figureRef, key, "expected shares that total 100");
    const over = sizes.flatMap((row) => [...row.overWaistCm]);
    if (Math.min(...waists) + Math.min(...over) < limit[0] || Math.max(...waists) + Math.max(...over) > limit[1])
      fail(figureRef, key, `expected every total in [${limit[0]}, ${limit[1]}]`);
  }
  for (const [id4, { bmi10 }] of Object.entries(figure.builds)) {
    const [least, most] = bmi10.map((bmi, index) => Math.round(bmi * figure.heightCm[index] ** 2 / 1e5));
    if (least < CHARACTER_LIMITS.weightKg[0] || most > CHARACTER_LIMITS.weightKg[1])
      fail(figureRef, `builds.${id4}.bmi10`, `expected every weight in [${CHARACTER_LIMITS.weightKg[0]}, ${CHARACTER_LIMITS.weightKg[1]}]`);
  }
  object({
    baseMilli: object({ guild: positive4, "auction-house": positive4, "slave-market": positive4, lot: positive4 }),
    skillPointBps: positive4,
    beautyPointBps: positive4,
    sexExpLevelBps: positive4,
    levelValue: object({ novice: nonnegative2, professional: positive4, expert: positive4 }),
    conditionFactor: literal(1),
    sellShare: probability
  })(root.price, `${npcGeneratorFile}#price`, "");
  return root;
}
var interactionBad = (path, rule) => {
  const error2 = new CatalogError("npc-interaction.json#", path, rule);
  error2.message = `npc-interaction.json#${path}: ${rule}`;
  throw error2;
};
var interactionNonnegative = (value, path) => {
  if (!Number.isSafeInteger(value) || value < 0) interactionBad(path, "expected integer >= 0");
};
var interactionPositive = (value, path) => {
  if (!Number.isSafeInteger(value) || value <= 0) interactionBad(path, "expected integer > 0");
};
var interactionNonpositive = (value, path) => {
  if (!Number.isSafeInteger(value) || value > 0) interactionBad(path, "expected integer <= 0");
};
var interactionMultiplier = (value, path) => {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) interactionBad(path, "expected finite number >= 0");
};
var interactionLiteral = (expected) => (value, path) => {
  if (value !== expected) interactionBad(path, `expected ${expected}`);
};
var interactionText = (value, path) => {
  if (typeof value !== "string" || !value.length || value.length > 64 || value.trim() !== value)
    interactionBad(path, "expected nonempty trimmed text of at most 64 characters");
};
var interactionDateText = (value, path) => {
  interactionText(value, path);
  if (!value.includes("{venue}")) interactionBad(path, "expected {venue}");
};
var interactionBounds = (percent) => (value, path) => {
  const entries = readDenseArray(value);
  if (!entries || entries.length !== 2 || entries.some((n) => !Number.isSafeInteger(n) || n < 0 || percent && n > 100) || entries[0] >= entries[1])
    interactionBad(path, percent ? "expected ascending integer bounds in [0, 100]" : "expected ascending nonnegative integer bounds");
};
function checkInteractionData(value, schema, path = "") {
  if (typeof schema === "function") return schema(value, path);
  if (!value || typeof value !== "object" || Array.isArray(value)) return interactionBad(path, "expected data object");
  if (!hasWeeklyKeys(value, Object.keys(value))) return interactionBad(path, "expected plain data fields");
  for (const key of Object.keys(schema)) if (!Object.hasOwn(value, key)) interactionBad(path, `missing key ${key}`);
  for (const key of Object.keys(value)) if (!Object.hasOwn(schema, key)) interactionBad(path, `unexpected key ${key}`);
  for (const [key, nested] of Object.entries(schema)) checkInteractionData(value[key], nested, path ? `${path}.${key}` : key);
}
function validateNpcInteraction(value) {
  const n = interactionNonnegative, p = interactionPositive, loss = interactionNonpositive, m = interactionMultiplier;
  checkInteractionData(value, {
    marker: interactionLiteral("TRIAL"),
    actionPointsPerWeek: p,
    actionPointsMax: n,
    actions: {
      talk: { familiarity: n, trust: n },
      gift: { affectionByRarity: { common: n, rare: n, epic: n, legendary: n } },
      date: { affection: n, stress: loss, mind: loss, hobbyMatch: { tavern: interactionLiteral("music") }, hobbyMultiplier: m },
      intimacy: { lust: n, sexExp: interactionBounds(false), playerArousal: loss, mindByPart: { hand: n, mouth: n, breast: n, vagina: n, ass: n } },
      praise: { respect: n, mind: loss },
      discipline: { fear: n, resentment: n, obedience: n, mind: n },
      orderRest: { stress: loss }
    },
    consent: {
      base: n,
      clamp: interactionBounds(true),
      status: { slave: n, servant: n, lifelong: n },
      action: { date: n, intimacy: loss },
      bands: { likely: n, uncertain: n },
      acceptRefusalTrust: n
    },
    force: {
      base: n,
      clamp: interactionBounds(true),
      success: { fear: n, resentment: n, trust: loss, mind: n, servantAffection: loss },
      failure: { resentment: n, trust: loss, obedience: loss },
      renewalRefusedAt: p
    },
    requests: { perWeek: p, refuseAffection: loss, expireAffection: loss },
    jealousy: { affectionMin: n, perAction: n, weeklyCap: n, decay: n },
    traits: {
      privacy: { mansionIntimacy: n, hallIntimacy: loss, tavernDate: loss },
      tenderness: { kindMultiplier: m, resentmentMultiplier: m },
      novelty: { repeatPenalty: loss },
      roleplay: { dateMultiplier: m },
      jealous: { gainMultiplier: m },
      lazy: { restMultiplier: m, workStressMultiplier: m },
      greedy: { giftMultiplier: m, talkMultiplier: m },
      impatient: { requestMultiplier: m },
      proud: { praiseMultiplier: m, disciplineResentmentMultiplier: m }
    },
    history: {
      talk: interactionText,
      gift: interactionText,
      date: interactionDateText,
      intimacy: interactionText,
      praise: interactionText,
      discipline: interactionText,
      orderRest: interactionText
    }
  });
  const data2 = value;
  if (data2.actionPointsMax < data2.actionPointsPerWeek) interactionBad("actionPointsMax", "expected integer >= actionPointsPerWeek");
  const { uncertain, likely } = data2.consent.bands;
  if (uncertain >= likely || likely > 100) interactionBad("consent.bands", "expected uncertain < likely in [0, 100]");
  return data2;
}
var bondsBad = (path, rule) => {
  const error2 = new CatalogError("npc-bonds.json#", path, rule);
  error2.message = `npc-bonds.json#${path}: ${rule}`;
  throw error2;
};
function bondsPlain(value, path) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return bondsBad(path, "expected data object");
  if (!hasWeeklyKeys(value, Object.keys(value))) return bondsBad(path, "expected plain data fields");
  return value;
}
function checkBondsData(value, schema, path = "") {
  if (typeof schema === "function") return schema(value, path);
  const data2 = bondsPlain(value, path);
  for (const key of Object.keys(schema)) if (!Object.hasOwn(data2, key)) bondsBad(path, `missing key ${key}`);
  for (const key of Object.keys(data2)) if (!Object.hasOwn(schema, key)) bondsBad(path, `unexpected key ${key}`);
  for (const [key, nested] of Object.entries(schema)) checkBondsData(data2[key], nested, path ? `${path}.${key}` : key);
}
var bondsInteger = (value, path) => {
  if (!Number.isSafeInteger(value)) bondsBad(path, "expected safe integer");
};
var bondsRange = (min2, max) => (value, path) => {
  if (!Number.isSafeInteger(value) || value < min2 || value > max)
    bondsBad(path, `expected integer in [${min2}, ${max}]`);
};
var bondsPositive = (value, path) => {
  if (!Number.isSafeInteger(value) || value <= 0) bondsBad(path, "expected integer > 0");
};
var bondsChoice = (...values) => (value, path) => {
  if (!values.includes(value)) bondsBad(path, `expected ${values.join(" or ")}`);
};
var bondsText = (value, path) => {
  if (typeof value !== "string" || !value.length || value.trim() !== value || value.length > 80)
    bondsBad(path, "expected nonempty trimmed text of at most 80 characters");
};
var bondsFactors = [
  "stress",
  "sadness",
  "arousal",
  "lowStress",
  "venueOpen",
  "affection",
  "attraction",
  "intimacyUnmet",
  "resentment",
  "fear",
  "refusedRecently",
  "recognitionUnmet",
  "friends",
  "loverLonely",
  "loverCloseness",
  "loverRivalry",
  "lust",
  "mind"
];
var bondsIntentIds = ["rest", "hobby", "seekPlayer", "socialise", "seekNpcPartner", "seekMan"];
var bondsSecretIds = ["spy", "debtor", "noble", "thief"];
var bondsWeights = (value, path) => {
  const data2 = bondsPlain(value, path);
  if (Object.keys(data2).length < 3) bondsBad(path, "expected at least 3 weights");
  for (const [key, weight] of Object.entries(data2)) {
    if (!bondsFactors.includes(key)) bondsBad(`${path}.${key}`, "unknown factor");
    bondsInteger(weight, `${path}.${key}`);
  }
};
var bondsVenues = (value, path) => {
  const data2 = bondsPlain(value, path);
  for (const [id4, hobby] of Object.entries(data2)) {
    if (!Object.hasOwn(buildings_default.trial, id4) && !Object.hasOwn(buildings_default.society, id4))
      bondsBad(`${path}.${id4}`, "unknown building");
    if (typeof hobby !== "string" || !Object.hasOwn(npc_life_default.hobbies, hobby)) bondsBad(`${path}.${id4}`, "unknown hobby");
  }
};
var bondsGateStats = ["familiarity", "trust", "obedience", "affection", "fear"];
var bondsGates = (value, path) => {
  const entries = readDenseArray(value);
  if (!entries || entries.length !== 5) return bondsBad(path, "expected array of length 5");
  entries.forEach((entry, index) => checkBondsData(entry, {
    any: (raw, nested) => {
      const pairs = readDenseArray(raw);
      if (!pairs?.length) return bondsBad(nested, "expected nonempty dense array");
      pairs.forEach((pair, i) => {
        const fields6 = readDenseArray(pair);
        if (!fields6 || fields6.length !== 2) return bondsBad(`${nested}.${i}`, "expected stat and threshold pair");
        bondsChoice(...bondsGateStats)(fields6[0], `${nested}.${i}.0`);
        bondsRange(0, 100)(fields6[1], `${nested}.${i}.1`);
      });
    },
    weeks: bondsPositive,
    road: bondsChoice(true, false)
  }, `${path}.${index}`));
};
var bondsStages = (value, path) => {
  const entries = readDenseArray(value);
  if (!entries || entries.length !== 5) return bondsBad(path, "expected array of length 5");
  entries.forEach((entry, index) => bondsText(entry, `${path}.${index}`));
};
var bondsSecretTypes = (value, path) => {
  const entries = readDenseArray(value);
  if (!entries || entries.length !== bondsSecretIds.length || entries.some((id4, index) => id4 !== bondsSecretIds[index]))
    bondsBad(path, "expected spy, debtor, noble, thief in order");
};
var bondsAnswerEffects = (value, path) => {
  const data2 = bondsPlain(value, path);
  if (!Object.keys(data2).length) bondsBad(path, "expected at least one effect");
  const keys2 = ["trust", "fear", "resentment", "wages", "mind", "affection", "obedience", "respect"];
  for (const [key, delta] of Object.entries(data2)) {
    if (!keys2.includes(key)) bondsBad(path, `unexpected key ${key}`);
    bondsInteger(delta, `${path}.${key}`);
  }
};
function validateNpcBonds(value) {
  const n = bondsRange(0, Number.MAX_SAFE_INTEGER), p = bondsPositive, stat7 = bondsRange(0, 100), signed = bondsInteger;
  const loss = bondsRange(-Number.MAX_SAFE_INTEGER, 0);
  checkBondsData(value, {
    marker: bondsChoice("TRIAL"),
    drives: { needDecay: stat7, emotionEase: stat7, sadnessOnRefusal: stat7 },
    intents: Object.fromEntries(bondsIntentIds.map((id4) => [id4, {
      enabled: id4 === "seekMan" ? bondsChoice(false) : bondsChoice(true, false),
      base: signed,
      weights: bondsWeights
    }])),
    outcomes: { restStress: loss, hobbyStress: loss, hobbyJoy: stat7, socialiseRecognition: stat7, partnerArousalDivisor: p, partnerIntimacy: stat7 },
    factorLabels: Object.fromEntries(bondsFactors.map((id4) => [id4, bondsText])),
    venues: bondsVenues,
    bonds: {
      maxPerNpc: p,
      newPerWeek: p,
      startCloseness: stat7,
      met: n,
      sharedHobby: n,
      notMet: loss,
      rivalJealousy: { jealousyMin: stat7, affectionMin: stat7, add: stat7 },
      rivalMind: { gap: stat7, add: stat7 },
      rivalDecay: loss,
      lovers: { closenessMin: stat7, neglectMin: n, chancePercent: stat7, endBelow: stat7 },
      mindPull: { closenessMin: stat7, step: stat7 },
      home: { friendMin: stat7, friendDivisor: p, rivalMin: stat7, rivalAdd: stat7 },
      jealousyRival: { rivalryMin: stat7, add: stat7 },
      bands: { friend: stat7, closeFriend: stat7, rival: stat7 },
      friendsFactorPerFriend: stat7
    },
    arcs: {
      templates: Object.fromEntries(["slave", "servant", "lifelong"].map((id4) => [id4, { name: bondsText, stages: bondsStages }])),
      gates: bondsGates,
      road: { lightMax: stat7, darkMin: stat7 }
    },
    lordTraits: {
      tierMax: p,
      light: { name: bondsText, newNpcTrust: stat7, newNpcAffection: stat7, slowNeglectAtTier: p, harshResentment: stat7, harshAffectionMin: stat7 },
      dark: { name: bondsText, slaveConsent: stat7, slaveObedience: stat7, jealousyPerTierPercent: n, kindPerTierPercent: loss }
    },
    secrets: {
      sharePercent: stat7,
      types: bondsSecretTypes,
      revealWeeks: p,
      skill: { fromWeek: p, trustMin: stat7, divisor: p },
      reveal: Object.fromEntries(bondsSecretIds.map((id4) => [id4, bondsText])),
      answers: Object.fromEntries(bondsSecretIds.map((id4) => [id4, { accept: bondsAnswerEffects, punish: bondsAnswerEffects, use: bondsAnswerEffects }]))
    }
  });
  const data2 = value;
  if (data2.arcs.road.lightMax >= data2.arcs.road.darkMin) bondsBad("arcs.road", "expected lightMax < darkMin");
  return data2;
}
var ntrObject = (shape) => (value, ref, field2) => {
  const data2 = record2(value, ref, field2);
  if (!hasWeeklyKeys(data2, Object.keys(data2))) fail(ref, field2, "expected plain data fields");
  object(shape)(data2, ref, field2);
};
var ntrMap = (rule) => (value, ref, field2) => {
  const data2 = record2(value, ref, field2);
  if (!hasWeeklyKeys(data2, Object.keys(data2))) fail(ref, field2, "expected plain data fields");
  for (const [key, entry] of Object.entries(data2)) rule(entry, ref, child(field2, key));
};
var ntrNames = (value, ref, field2) => {
  const entries = readDenseArray(value);
  if (!entries || entries.length < 3) return fail(ref, field2, "expected at least 3 names");
  entries.forEach((entry, i) => text5(entry, ref, child(field2, String(i))));
  if (new Set(entries).size !== entries.length) fail(ref, field2, "expected unique names");
};
var ntrPleas = (value, ref, field2) => {
  const entries = readDenseArray(value);
  if (!entries?.length) return fail(ref, field2, "expected nonempty array");
  if (entries.some((entry, i) => !Number.isSafeInteger(entry) || entry <= 0 || i > 0 && entries[i - 1] <= entry))
    fail(ref, field2, "expected descending positive integers");
};
function validateNpcNtr(value) {
  const ref = "npc-ntr.json#", stat7 = integerInRange(0, 100), loss = integerInRange(-Number.MAX_SAFE_INTEGER, 0);
  const parts5 = ["hand", "mouth", "breast", "vagina", "ass"], venues = ["tavern", "brothel", "slum"];
  const spots = ["post", ...venues], tiers3 = ["pure", "curious", "willing", "corrupted"];
  const fields6 = (keys2, rule) => ntrObject(Object.fromEntries(keys2.map((key) => [key, rule])));
  const template = (...tokens) => (raw, file, field2) => {
    text5(raw, file, field2);
    for (const token of tokens) if (!raw.includes(token)) fail(file, field2, "expected " + token);
  };
  const bodyParts = (raw, file, field2) => {
    const data2 = record2(raw, file, field2);
    for (const key of Object.keys(data2)) if (!parts5.includes(key)) fail(file, child(field2, key), "unknown part");
    fields6(parts5, list2(text5))(data2, file, field2);
  };
  const postClassWeights = (raw, file, field2) => {
    fields6(["merchants", "luminaries", "free", "makers", "bound"], nonnegative2)(raw, file, field2);
    if (Object.values(raw).reduce((sum2, weight) => sum2 + weight, 0) <= 0)
      fail(file, field2, "expected positive row sum");
  };
  const views = (raw, file, field2) => {
    ntrMap(ntrObject({ clear: boolean, identifies: boolean, playerArousal: stat7 }))(raw, file, field2);
    if (!Object.values(raw).some((view) => view.clear))
      fail(file, field2, "expected at least one clear view");
  };
  try {
    ntrObject({
      marker: literal("TRIAL"),
      gate: ntrObject({ bondMin: stat7 }),
      tiers: fields6(["curious", "willing", "corrupted"], stat7),
      coreSharePercent: stat7,
      settlePerWeek: nonnegative2,
      neglectThresholds: fields6(["veryClose", "close", "warm"], tuple([stat7, positive4])),
      plan: ntrObject({
        tierPercent: fields6(tiers3, stat7),
        perNeglectWeekPercent: stat7,
        corruptionDivisor: positive4,
        arousalDivisor: positive4,
        capPercent: stat7,
        encounterPercent: fields6(tiers3, stat7),
        laneWeightBonus: nonnegative2
      }),
      regulars: ntrObject({
        max: integerInRange(1, 3),
        familiarFace: ntrObject({ basePercent: stat7, liveDivisor: integerInRange(1, 100), postBonusPercent: stat7, capPercent: stat7 }),
        classWeights: fields6(venues, fields6(["merchants", "luminaries", "free", "makers", "bound"], positive4)),
        postClassWeights: fields6([...NPC_MANAGER_BUILDING_TYPES], postClassWeights),
        names: ntrNames
      }),
      intervene: ntrObject({
        basePercent: stat7,
        perTierPercent: stat7,
        trustDivisor: positive4,
        clamp: tuple([stat7, stat7]),
        successLive: loss
      }),
      outcomes: ntrObject({
        harassment: ntrObject({ live: stat7, neglectLive: stat7, pureStress: stat7, arousal: stat7 }),
        encounter: ntrObject({
          live: stat7,
          sexExp: tuple([stat7, stat7]),
          lightShame: stat7,
          darkCorruption: stat7,
          cityCorruptionCapPerWeek: stat7
        })
      }),
      tierBehaviour: ntrObject({
        curious: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss }),
        willing: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss, jealousyPercent: stat7 }),
        corrupted: ntrObject({ consent: loss, refusePercent: stat7, affectionPerWeek: loss, respectPerWeek: loss, skipPercent: stat7 })
      }),
      letGo: ntrObject({ skipPercent: stat7, distractedBonusPercent: stat7 }),
      style: ntrObject({
        publicMin: stat7,
        preference: fields6(["novelty", "roleplay", "privacy", "tenderness"], integer3),
        flaw: fields6(["proud", "impatient", "greedy", "jealous", "lazy"], integer3),
        coverPercent: stat7,
        showOff: ntrObject({ joy: stat7, stress: loss })
      }),
      gossip: ntrObject({ closenessMin: stat7, percent: stat7 }),
      pleas: ntrPleas,
      confrontationsMax: positive4,
      venues: list2(oneOf3(...venues)),
      body: ntrObject({
        parts: bodyParts,
        intimacyAct: fields6(parts5, text5),
        harassmentParts: fields6(["mouth", "breast", "vagina", "ass"], text5),
        extras: fields6(["mouth", "vagina"], tuple([text5, stat7])),
        labels: ntrMap(text5)
      }),
      text: ntrObject({
        warning: fields6(["harassment", "encounter"], template("{name}")),
        excuse: list2(template("{name}")),
        event: fields6(["harassment", "encounter"], template("{name}")),
        tierUp: fields6(["curious", "willing", "corrupted"], template("{name}")),
        stranger: text5,
        unidentifiedMan: text5,
        confrontation: template("{name}"),
        letGo: template("{name}"),
        peeked: template("{spot}"),
        caught: template("{name}"),
        view: ntrMap(text5)
      }),
      peek: ntrObject({
        caughtPercent: stat7,
        caughtMax: nonnegative2,
        coverPerCatchPercent: stat7,
        stylePerCatch: stat7,
        spots: fields6(spots, text5),
        clearPercent: stat7,
        views,
        spotCover: fields6(spots, text5)
      })
    })(value, ref, "");
    const data2 = value;
    if (!(data2.tiers.curious < data2.tiers.willing && data2.tiers.willing < data2.tiers.corrupted))
      fail(ref, "tiers", "expected ascending thresholds");
    if (data2.intervene.clamp[0] > data2.intervene.clamp[1]) fail(ref, "intervene.clamp", "expected ascending bounds");
    for (const [part, acts] of Object.entries(data2.body.parts)) {
      for (const act of [...acts, "earlier"]) text5(data2.body.labels[act], ref, "body.labels." + act);
      if (!acts.includes(data2.body.intimacyAct[part])) fail(ref, "body.intimacyAct." + part, "expected an act of " + part);
    }
    for (const [part, act] of Object.entries(data2.body.harassmentParts))
      if (!data2.body.parts[part].includes(act)) fail(ref, "body.harassmentParts." + part, "expected an act of " + part);
    for (const [part, [act]] of Object.entries(data2.body.extras))
      if (!data2.body.parts[part].includes(act)) fail(ref, "body.extras." + part, "expected an act of " + part);
    for (const spot of spots) {
      const viewId = data2.peek.spotCover[spot];
      if (!Object.hasOwn(data2.peek.views, viewId) || data2.peek.views[viewId].clear !== false)
        fail(ref, "peek.spotCover." + spot, "expected an obscured view");
    }
    for (const [id4, view] of Object.entries(data2.peek.views))
      template(...view.clear ? view.identifies ? ["{name}", "{man}"] : ["{name}"] : ["{spot}"])(data2.text.view[id4], ref, "text.view." + id4);
    return data2;
  } catch (error2) {
    if (error2 instanceof CatalogError && error2.ref === ref) error2.message = error2.message.replace(ref + ".", ref);
    throw error2;
  }
}
function validateNpcCondition(value) {
  const ref = "npc-condition.json#", stat7 = integerInRange(0, 100);
  const fields6 = (keys2, rule) => ntrObject(Object.fromEntries(keys2.map((key) => [key, rule])));
  const denseTuple = (rules2) => (raw, file, field2) => {
    const entries = readDenseArray(raw);
    if (!entries || entries.length !== rules2.length) fail(file, field2, `expected array of length ${rules2.length}`);
    tuple(rules2)(entries, file, field2);
  };
  const choices = (rule) => (raw, file, field2) => {
    const entries = readDenseArray(raw);
    if (!entries?.length) return fail(file, field2, "expected nonempty dense array");
    entries.forEach((entry, i) => rule(entry, file, child(field2, String(i))));
    if (new Set(entries).size !== entries.length) fail(file, field2, "expected unique values");
  };
  const region = (raw, file, field2) => {
    if (!["hand", "mouth", "breast", "ass", "armpit", "belly", "leg"].includes(raw))
      fail(file, field2, "unknown mark region");
  };
  const template = (...tokens) => (raw, file, field2) => {
    text5(raw, file, field2);
    const source = raw;
    for (const token of tokens)
      if (!source.includes(token)) fail(file, field2, "missing placeholder " + token);
    if (/[{}]/.test(tokens.reduce((rest, token) => rest.replaceAll(token, " "), source)))
      fail(file, field2, "unknown placeholder");
  };
  const group = (raw, file) => {
    const entries = readDenseArray(raw);
    if (!entries?.length || entries.some((entry) => typeof entry !== "string"))
      fail(file, "workGroups", "expected every manager building exactly once");
  };
  const takeOff2 = ntrObject({ base: stat7, perObedience: probability, min: stat7 });
  try {
    ntrObject({
      marker: literal("TRIAL"),
      wear: ntrObject({
        levels: denseTuple([stat7, stat7, stat7]),
        freeLoad: nonnegative2,
        perLoad: nonnegative2,
        actLoad: nonnegative2,
        extraLoad: nonnegative2,
        harassment: nonnegative2,
        rest: nonnegative2,
        restWorn: nonnegative2,
        permanentWeeks: positive4,
        warnAt: positive4,
        pastPerCount: nonnegative2,
        pastCap: stat7
      }),
      marks: ntrObject({
        max: positive4,
        harassmentPercent: stat7,
        weeks: denseTuple([positive4, positive4]),
        kinds: choices(oneOf3("bruise", "scratch")),
        regions: choices(region)
      }),
      scent: ntrObject({
        heavyMean: stat7,
        alluringMind: stat7,
        pleasantBelow: stat7,
        alluring: ntrObject({ consent: stat7, intimacyAffection: stat7, harassmentPercent: stat7 })
      }),
      exposure: fields6(["rags", "partial", "naked", "braless", "cap"], integerInRange(0, 4)),
      lewd: ntrObject({
        consent: stat7,
        alluringConsentMultiplier: positive4,
        light: ntrObject({ stress: stat7, obedience: integer3 })
      }),
      missing: ntrObject({
        naked: ntrObject({
          light: ntrObject({ stress: stat7, obedience: integer3 }),
          middle: ntrObject({ stress: stat7 }),
          dark: ntrObject({ arousal: stat7 })
        }),
        braless: ntrObject({ light: ntrObject({ stress: stat7 }) }),
        pantieless: ntrObject({
          light: ntrObject({ stress: stat7 }),
          middle: ntrObject({ stress: stat7 }),
          dark: ntrObject({ arousal: stat7 })
        }),
        lifelong: ntrObject({ trust: integer3, affection: integer3 })
      }),
      dateBeautyDivisor: positive4,
      harassment: ntrObject({
        basePercent: stat7,
        perExposure: stat7,
        corruptionDivisor: positive4,
        capPercent: stat7,
        stress: stat7,
        darkStress: stat7
      }),
      horny: ntrObject({
        arousalMin: stat7,
        loyalAbove: stat7,
        requestMin: stat7,
        neglectWeeks: positive4,
        strayPercent: stat7,
        perWeekPercent: stat7,
        strayCapPercent: stat7,
        reliefDivisor: positive4
      }),
      care: ntrObject({
        ointment: fields6(["ointment-1", "ointment-2", "ointment-3"], stat7),
        clearsPermanent: choices(oneOf3("ointment-1", "ointment-2", "ointment-3")),
        perfume: ntrObject({ "fresh-perfume": literal("fresh"), "rose-perfume": literal("rose") }),
        perfumeWeeks: positive4,
        surgery: ntrObject({ priceMilli: positive4, stress: stat7 })
      }),
      sale: ntrObject({
        levelBps: denseTuple([nonnegative2, nonnegative2, nonnegative2, nonnegative2]),
        pleasantBps: nonnegative2,
        heavyBps: nonnegative2
      }),
      workGroups: fields6(["field", "labour", "craft", "trade", "guard", "care"], group),
      text: ntrObject({
        harassment: template("{names}"),
        warn: template("{name}", "{part}"),
        permanent: template("{name}", "{part}"),
        exposed: template("{name}", "{state}"),
        stray: template("{venue}"),
        takeOff: template("{name}", "{item}"),
        bored: template("{name}"),
        pheromone: template("{name}"),
        berserk: template("{name}")
      }),
      gear: ntrObject({
        arousalCap: stat7,
        piercingEvery: positive4,
        light: ntrObject({ stress: stat7, stressCap: stat7, underwearStress: stat7 }),
        underwearConsent: stat7,
        gag: ntrObject({ obedience: integer3, negotiation: integerInRange(-100, 0) }),
        longWeek: positive4,
        wear: stat7,
        wearCap: stat7,
        takeOff: takeOff2
      }),
      boredom: ntrObject({
        enabled: boolean,
        work: ntrObject({ stress: stat7, obedience: integer3 }),
        casual: ntrObject({ stress: stat7 }),
        takeOff: takeOff2
      }),
      lust: ntrObject({ longWear: stat7, drift: stat7, riseMin: stat7, percentPerPoint: stat7, capPercent: stat7, pheromoneWeeks: positive4 }),
      potions: ntrObject({
        "lust-potion": fields6(["arousal", "lust"], stat7),
        "love-potion": fields6(["affection", "consent"], stat7),
        "berserker-potion": ntrObject({ combat: stat7, weeks: positive4, stressAfter: stat7 }),
        "mindbreak-potion": fields6(["obedience", "mind", "trust", "resentment", "stress"], integerInRange(-100, 100))
      }),
      books: ntrObject({
        lightStress: stat7,
        "lust-book": ntrObject({ lust: stat7, part: literal("vagina"), sexExp: nonnegative2 }),
        "perverse-book": ntrObject({ mind: stat7, part: literal("ass"), sexExp: nonnegative2 }),
        "magic-book": ntrObject({ skill: positive4 })
      }),
      condoms: ntrObject({ "magic-condom": fields6(["lust", "arousal"], stat7) }),
      stones: fields6(["rose-quartz", "maiden-pearl"], integerInRange(-100, 100)),
      drugStore: ntrObject({
        always: choices(text5),
        hospital: choices(text5),
        lipsticks: choices(text5),
        shelf: fields6(["common", "rare", "epic"], positive4),
        steelBps: integerInRange(0, 1e4)
      })
    })(value, ref, "");
    const data2 = value;
    if (data2.wear.levels.some((level2, i, levels) => i > 0 && levels[i - 1] >= level2))
      fail(ref, "wear.levels", "expected strictly ascending levels");
    if (data2.wear.warnAt >= data2.wear.permanentWeeks) fail(ref, "wear.warnAt", "expected less than permanentWeeks");
    if (data2.marks.weeks[0] > data2.marks.weeks[1]) fail(ref, "marks.weeks", "expected ascending week range");
    if (data2.sale.levelBps.some((bps2, i, levels) => i > 0 && levels[i - 1] < bps2))
      fail(ref, "sale.levelBps", "expected nonincreasing levelBps");
    if (data2.gear.wearCap >= data2.wear.levels[2]) fail(ref, "gear.wearCap", "expected below the last wear level");
    if (data2.drugStore.hospital.some((id4) => !data2.drugStore.always.includes(id4))) fail(ref, "drugStore.hospital", "expected goods of the Drug Store");
    if (data2.drugStore.hospital.some((id4) => !Object.hasOwn(data2.potions, id4))) fail(ref, "drugStore.hospital", "expected potions");
    const managers = Object.values(data2.workGroups).flat();
    if (managers.length !== NPC_MANAGER_BUILDING_TYPES.length || new Set(managers).size !== managers.length || managers.some((id4) => !NPC_MANAGER_BUILDING_TYPES.includes(id4)))
      fail(ref, "workGroups", "expected every manager building exactly once");
    return data2;
  } catch (error2) {
    if (error2 instanceof CatalogError && error2.ref === ref) error2.message = error2.message.replace(ref + ".", ref);
    throw error2;
  }
}
function validateNpcPosts(value) {
  const ref = "npc-posts.json#", stat7 = integerInRange(0, 100);
  const fields6 = (keys2, rule) => ntrObject(Object.fromEntries(keys2.map((key) => [key, rule])));
  const denseTuple = (rules2) => (raw, file, field2) => {
    const values = readDenseArray(raw);
    if (!values || values.length !== rules2.length) return fail(file, field2, "expected dense tuple");
    rules2.forEach((rule, i) => rule(values[i], file, child(field2, String(i))));
  };
  try {
    ntrObject({
      marker: literal("TRIAL"),
      places: ntrObject({ byLevel: denseTuple([positive4, positive4, positive4]), "watch-house": positive4 }),
      skills: fields6([...NPC_MANAGER_BUILDING_TYPES], oneOf3("management", "technical", "medical", "combat", "negotiation")),
      helperDivisor: positive4,
      rivalMin: stat7,
      friendMin: stat7,
      training: ntrObject({ weeks: positive4, volunteers: positive4, goodCombat: stat7, goodWeeks: positive4, goodVolunteers: positive4, soldierSecurity: positive4, soldiersPerLifeSaved: positive4 })
    })(value, ref, "");
    const data2 = value;
    if (data2.friendMin !== npc_bonds_default.bonds.home.friendMin) fail(ref, "friendMin", "expected NPC_BONDS.bonds.home.friendMin");
    if (data2.rivalMin !== npc_bonds_default.bonds.home.rivalMin) fail(ref, "rivalMin", "expected NPC_BONDS.bonds.home.rivalMin");
    if (data2.training.goodWeeks > data2.training.weeks) fail(ref, "training.goodWeeks", "expected no more than training.weeks");
    return data2;
  } catch (error2) {
    if (error2 instanceof CatalogError) error2.message = error2.message.replace(ref + ".", ref);
    throw error2;
  }
}

// packages/core/src/wander/invariants.ts
var count13 = (n) => Number.isSafeInteger(n) && n >= 0;
var meter2 = (n) => count13(n) && n <= 100;
var parts2 = ["hand", "mouth", "breast", "vagina", "ass"];
function isWanderState(raw, { city: city2, npcs }) {
  return validWander(raw, city2.world.week, { city: city2, npcs });
}
function isWanderRecord(raw, week) {
  return validWander(raw, week);
}
function hasWanderLogProof(wander, { city: city2, npcs, actions }) {
  const week = city2.world.week;
  if (actions.week !== week) return wander.known.length === 0 && wander.meeting === null && !actions.entries.some((entry) => entry.action === "goOut" || entry.action === "visit" || entry.action === "persuade");
  const visits = /* @__PURE__ */ new Map();
  for (const entry of actions.entries) {
    if (entry.action !== "visit" && entry.action !== "persuade") continue;
    const key = entry.npcId && cityKey(entry.npcId);
    if (!key || key.week > week) return false;
    const used = (visits.get(entry.npcId) ?? 0) + 1;
    if (used > NPC_WANDER.actionsPerWeek) return false;
    visits.set(entry.npcId, used);
  }
  const rows = [...wander.known, ...wander.meeting ? [wander.meeting] : []];
  const ids3 = [
    ...rows.map((row) => row.id),
    ...npcs.map((npc) => npc.character.id),
    ...city2.society?.acquisition.departures.map((row) => row.id) ?? []
  ];
  for (const id4 of ids3) {
    const key = cityKey(id4);
    if (key?.week === week && actions.entries[key.slot]?.action !== "goOut") return false;
  }
  const husbands = /* @__PURE__ */ new Set();
  for (const row of rows) {
    if (husbands.has(row.husband.name)) return false;
    husbands.add(row.husband.name);
    const key = cityKey(row.id);
    const used = visits.get(row.id) ?? 0;
    if (used && (row.card || row.awayUntil !== null)) return false;
    if (row.card && row.payments >= week - key.week) return false;
    const intimacy = Object.values(row.intimacy).reduce((sum2, value) => sum2 + value, 0);
    if (intimacy > NPC_WANDER.actionsPerWeek * (week - key.week) + used) return false;
  }
  return true;
}
function validWander(raw, week, context2) {
  try {
    if (!hasWeeklyKeys(raw, ["bonus", "meeting", "known"]) || !count13(raw.bonus) || raw.bonus > NPC_WANDER.bonusCap || raw.bonus % NPC_WANDER.emptyBonus) return false;
    const known5 = readDenseArray(raw.known);
    if (!known5 || known5.length > NPC_WANDER.knownMax) return false;
    const rows = [...known5, ...raw.meeting === null ? [] : [raw.meeting]];
    if (raw.meeting !== null && (known5.length >= NPC_WANDER.knownMax || context2 && context2.city.phase !== "planning")) return false;
    if (rows.length === 0) return true;
    const departures = context2?.city.society?.acquisition.departures ?? [];
    const ids3 = /* @__PURE__ */ new Set([...context2?.npcs.map((n) => n.character.id) ?? [], ...departures.map((row) => row.id)]);
    const names = /* @__PURE__ */ new Set([...context2?.npcs.map((n) => n.character.name) ?? [], ...departures.map((row) => row.name)]);
    const husbands = /* @__PURE__ */ new Set();
    for (const row of rows) {
      if (!hasWeeklyKeys(row, [
        "id",
        "place",
        "nameSalt",
        "husband",
        "likes",
        "affection",
        "trust",
        "suspicion",
        "lastMetWeek",
        "awayUntil",
        "askFrom",
        "payments",
        "warned",
        "card",
        "intimacy",
        "lipstick"
      ]) || typeof row.id !== "string" || ids3.has(row.id) || !["market", "tavern", "streets"].includes(row.place) || !count13(row.nameSalt) || row.nameSalt > ACQUISITION_NAME_SALT_MAX || !["gifts", "company"].includes(row.likes) || !meter2(row.affection) || !meter2(row.trust) || !meter2(row.suspicion) || !count13(row.lastMetWeek) || row.lastMetWeek < 1 || row.lastMetWeek > week || row.awayUntil !== null && !count13(row.awayUntil) || row.askFrom !== null && !count13(row.askFrom) || !count13(row.payments) || typeof row.warned !== "boolean" || typeof row.card !== "boolean") return false;
      const key = cityKey(row.id);
      if (!key || key.week > week || row.lastMetWeek < key.week || week - row.lastMetWeek > NPC_WANDER.leaveAfterWeeks || row.payments > week - key.week || row.awayUntil !== null && (row.awayUntil < week || row.awayUntil >= week + NPC_WANDER.husband.backOff.weeks) || row.askFrom !== null && row.askFrom > week + NPC_WANDER.persuade.waitWeeks || row.card && (row.suspicion !== NPC_WANDER.suspicion.cardAt || row.awayUntil !== null)) return false;
      if (!hasWeeklyKeys(row.husband, ["name", "socialClass"]) || typeof row.husband.name !== "string" || !row.husband.name || row.husband.name.length > 64 || row.husband.name.trim() !== row.husband.name || !["free", "makers", "merchants", "luminaries", "bound"].includes(row.husband.socialClass)) return false;
      if (known5.includes(row)) {
        if (husbands.has(row.husband.name)) return false;
        husbands.add(row.husband.name);
      }
      if (!row.intimacy || typeof row.intimacy !== "object" || !hasWeeklyKeys(row.intimacy, Object.keys(row.intimacy)) || !Object.entries(row.intimacy).every(([key2, n]) => parts2.includes(key2) && count13(n))) return false;
      if (Object.values(row.intimacy).reduce((sum2, n) => sum2 + n, 0) > NPC_WANDER.actionsPerWeek * (week - key.week + 1)) return false;
      if (row === raw.meeting && (key.week !== week || row.lastMetWeek !== week || row.affection < NPC_WANDER.start.affection[0] || row.affection > NPC_WANDER.start.affection[1] || row.trust !== NPC_WANDER.start.trust || row.suspicion !== 0 || row.payments !== 0 || row.awayUntil !== null || row.askFrom !== null || row.warned || row.card || Object.keys(row.intimacy).length !== 0 || row.lipstick !== null)) return false;
      if (row.lipstick !== null && (!hasWeeklyKeys(row.lipstick, ["colour", "untilWeek"]) || !isLipstickColour(row.lipstick.colour) || !count13(row.lipstick.untilWeek) || row.lipstick.untilWeek < week || row.lipstick.untilWeek - week >= (row.lipstick.colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
      if (context2) {
        const name2 = cityNpcName(context2.city.world.worldMetadata.worldSeed, key.week, key.slot, row.nameSalt);
        if (names.has(name2)) return false;
        names.add(name2);
      }
      ids3.add(row.id);
    }
    return true;
  } catch {
    return false;
  }
}

// packages/core/src/trial/difficulty.ts
var DIFFICULTY_TRIAL = deepFreeze(shipped(tuning_default).DIFFICULTY_TRIAL);
function difficultyProfile(id4) {
  return DIFFICULTY_TRIAL.profiles[id4];
}
function applyDifficulty(valueMilli, bps2) {
  if (bps2 === 1e4) return valueMilli;
  const product2 = valueMilli * bps2;
  if (Number.isSafeInteger(product2)) return Math.floor(product2 / 1e4);
  const rounded = Number(BigInt(valueMilli) * BigInt(bps2) / 10000n);
  if (!Number.isSafeInteger(rounded)) throw Error("Difficulty arithmetic overflow.");
  return rounded;
}

// packages/core/src/character/purse.ts
var PURSE_TRIAL = deepFreeze(shipped(tuning_default).PURSE_TRIAL);
function levySatisfactionCost(percent, creditedDonationGoldMilli = 0) {
  const excessPercent = Math.max(0, percent - PURSE_TRIAL.levyFreePercent);
  const penalty = applyDifficulty(excessPercent, PURSE_TRIAL.levySatisfactionBpsPerPoint);
  const { donateSatisfactionCapPerWeek: cap2, donateSatisfactionPerGoldMilli: rate } = PURSE_TRIAL;
  const offset = Math.min(cap2, Math.floor(creditedDonationGoldMilli * rate));
  return Math.max(0, penalty - offset);
}
function levyDueMilli(grossIncomeMilli, percent) {
  return Number(BigInt(grossIncomeMilli) * BigInt(percent) / 100n);
}
function donationGoldMilli(amountMilli, difficulty) {
  const { levyMoneyBps } = difficultyProfile(difficulty);
  if (amountMilli === 0 || levyMoneyBps === 1e4) return amountMilli;
  return Number(BigInt(amountMilli) * 10000n / BigInt(levyMoneyBps));
}
var homeRobberySalts = { "home-robbery": 1213353794, "home-robbery-chase": 1213350728 };
function homeRobberyRoll(seed, week, stream) {
  return createSeededRandom(mixSeed(mixSeed(seed, week), homeRobberySalts[stream]))() * 1e4;
}
function safeAmountMilli(security, difficulty, mansion) {
  const base = PURSE_TRIAL.robberySafeBaseMilli + security * PURSE_TRIAL.robberySafePerSecurityMilli;
  const terms = mansion?.safeAmount;
  return applyDifficulty(base, difficultyProfile(difficulty).robberySafeBps) + (terms ? terms.guard + terms.captain + terms.vault + terms.accountant : 0);
}
function canSpendMoney(purse, amountMilli) {
  return purse.moneyMilli - amountMilli >= (purse.robbery?.excessMilli ?? 0);
}
function homeRobberyChanceBps(excessMilli, mansion) {
  if (excessMilli <= 0) return 0;
  const { robberyChanceBpsPerGold: rate, robberyChanceCapBps: cap2 } = PURSE_TRIAL;
  const chance2 = excessMilli >= Math.ceil(cap2 * 1e3 / rate) ? cap2 : Math.floor(excessMilli * rate / 1e3);
  return Math.max(0, chance2 - (mansion?.robberyChanceBps ?? 0));
}
function homeRobberyChaseChanceBps(security, mansion) {
  return Math.min(1e4, security * PURSE_TRIAL.robberyChaseSuccessBpsPerSecurity + (mansion?.chaseSuccessBps ?? 0));
}
function homeRobberyLossMilli(excessMilli, option, mansion) {
  const rate = option === "pay" ? PURSE_TRIAL.robberyRansomBps : PURSE_TRIAL.robberyLossBps;
  return applyDifficulty(excessMilli, Math.min(rate, mansion?.vaultLossCapBps ?? rate));
}

// packages/core/src/character/validate.ts
var ids = (list3) => list3.map((w) => w.id);
var oneOf4 = (v, values) => typeof v === "string" && values.includes(v);
var optText = (v, max) => v === null || typeof v === "string" && v.length > 0 && v.length <= max && v.trim() === v;
var axis2 = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
var int = (v, [min2, max]) => Number.isSafeInteger(v) && v >= min2 && v <= max;
var keysOf = (v, required, optional2 = []) => hasWeeklyKeys(v, [...required, ...optional2.filter((k) => typeof v === "object" && v !== null && Object.hasOwn(v, k))]);
var adult = (c) => c.age >= CHARACTER_LIMITS.ageMin;
var inAgeRange = (c) => c.age >= CHARACTER_LIMITS.ageMin && c.age <= CHARACTER_LIMITS.ageMax;
var { levyMaxPercent } = PURSE_TRIAL;
var balanceRange = [0, Number.MAX_SAFE_INTEGER];
var DISCLOSURES = ["known", "unknown"];
function isCharacterProfile(raw, character) {
  try {
    if (!keysOf(raw, ["id", "identity", "traits", "appearance"], ["private"]) || raw.id !== character.id) return false;
    const { identity: i, traits: t, appearance: a } = raw;
    if (!keysOf(i, ["birthName", "label", "pronouns", "birthplaceId", "origin", "currentLocationId", "biography"]) || !optText(i.birthName, CHARACTER_LIMITS.nameMax) || !optText(i.label, CHARACTER_LIMITS.labelMax) || !optText(i.biography, CHARACTER_LIMITS.biographyMax) || !oneOf4(i.pronouns, ["she", "he", "they"]) || !PLACES.some((p) => p.id === i.birthplaceId && p.regionId !== null) || !oneOf4(i.currentLocationId, ids(PLACES)) || !keysOf(i.origin, ["regionId", "upbringing"]) || !oneOf4(i.origin.regionId, ids(REGIONS)) || !oneOf4(i.origin.upbringing, ids(UPBRINGINGS))) return false;
    if (!keysOf(t, ["attractiveness", "learningAptitude", "warmth"], ["intimacyKnowledge"]) || ![t.attractiveness, t.learningAptitude, t.warmth].every(axis2) || Object.hasOwn(t, "intimacyKnowledge") && !axis2(t.intimacyKnowledge)) return false;
    if (!keysOf(a, ["presentation", "skinTone", "eyeColor", "hair", "face", "build", "heightCm", "weightKg", "outfit"], ["measurements"]) || !oneOf4(a.presentation, ["feminine", "masculine", "androgynous"]) || !oneOf4(a.skinTone, ids(SKIN_TONES)) || !oneOf4(a.eyeColor, ids(EYE_COLORS)) || !oneOf4(a.build, ids(BUILDS)) || !int(a.heightCm, CHARACTER_LIMITS.heightCm) || !int(a.weightKg, CHARACTER_LIMITS.weightKg) || !(a.outfit === "role_default" || oneOf4(a.outfit, ids(OUTFITS)))) return false;
    const h = a.hair, f = a.face;
    if (!keysOf(h, ["color", "length", "texture", "style"]) || !oneOf4(h.color, ids(HAIR_COLORS)) || !oneOf4(h.length, ids(HAIR_LENGTHS)) || !oneOf4(h.texture, ids(HAIR_TEXTURES)) || !oneOf4(h.style, ids(HAIR_STYLES))) return false;
    if (!keysOf(f, ["shape", "features"]) || !oneOf4(f.shape, ids(FACE_SHAPES))) return false;
    const features = readDenseArray(f.features);
    if (!features || features.length > CHARACTER_LIMITS.faceFeaturesMax || !features.every((x) => oneOf4(x, ids(FACE_FEATURES))) || new Set(features).size !== features.length) return false;
    if (Object.hasOwn(a, "measurements")) {
      const m = a.measurements;
      if (!keysOf(m, ["chestCm", "waistCm", "hipsCm", "disclosure"]) || !int(m.chestCm, CHARACTER_LIMITS.chestCm) || !int(m.waistCm, CHARACTER_LIMITS.waistCm) || !int(m.hipsCm, CHARACTER_LIMITS.hipsCm) || !oneOf4(m.disclosure, DISCLOSURES)) return false;
    }
    if (Object.hasOwn(raw, "private")) {
      const p = raw.private;
      if (!keysOf(p, ["intimateHistory"]) || !keysOf(p.intimateHistory, ["value", "disclosure"]) || !oneOf4(p.intimateHistory.value, ["none", "some"]) || !oneOf4(p.intimateHistory.disclosure, DISCLOSURES)) return false;
    }
    return adult(character) || !(Object.hasOwn(t, "intimacyKnowledge") || Object.hasOwn(raw, "private"));
  } catch {
    return false;
  }
}
function hasPlayerIdentity(raw) {
  const c = raw.character;
  if (!isNamedCharacterRecord(c) || c.id !== PLAYER_CHARACTER_ID || !PLAYER_PROFESSIONS.includes(c.occupation) || !inAgeRange(c) || !isCharacterProfile(raw.profile, c)) return false;
  const p = raw.profile;
  return p.appearance.measurements?.disclosure !== "unknown" && p.private?.intimateHistory.disclosure !== "unknown";
}
function isHistoricalPlayerCharacter(raw, withPurse = false) {
  try {
    return keysOf(raw, withPurse ? ["character", "profile", "purse"] : ["character", "profile"]) && hasPlayerIdentity(raw) && (!withPurse || hasValidPurse(raw.purse));
  } catch {
    return false;
  }
}
function isPlayerCharacter(raw) {
  try {
    return keysOf(raw, ["character", "profile", "purse", "needs", "actions", "road", "prints", "scene", "wander"]) && hasPlayerIdentity(raw) && isPlayerNeeds(raw.needs) && hasValidPurse(raw.purse) && isPlayerActionLog(raw.actions) && isLordRoad(raw.road) && isWanderRecord(raw.wander, raw.actions.week) && isLipPrints(raw.prints, raw.actions.week, [.../* @__PURE__ */ new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])]) && isClueSceneRecord(raw.scene, raw.actions.week);
  } catch {
    return false;
  }
}
function hasValidPurse(purse) {
  if (!keysOf(purse, ["moneyMilli", "levyPercent", "donatedThisWeekMilli", "robbery"]) || !int(purse.moneyMilli, balanceRange) || !int(purse.levyPercent, [0, levyMaxPercent]) || !int(purse.donatedThisWeekMilli, balanceRange)) return false;
  const robbery = purse.robbery;
  return robbery === null || keysOf(robbery, ["id", "week", "excessMilli"]) && typeof robbery.id === "string" && robbery.id !== "" && robbery.id.trim() === robbery.id && int(robbery.week, balanceRange) && int(robbery.excessMilli, balanceRange) && robbery.excessMilli <= purse.moneyMilli;
}
function isCharacterLifeSessionState(raw) {
  try {
    if (!keysOf(raw, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !isNpcWorldSessionState({ city: raw.city, outside: raw.outside, npcs: raw.npcs, bonds: raw.bonds })) return false;
    const npcs = raw.npcs;
    if (!hasCharacterLifeProfiles(raw, npcs)) return false;
    const city2 = raw.city;
    if (city2.society && !hasAcquisitionRosterProof(city2, npcs)) return false;
    return !city2.society || Object.keys(city2.society.items.equipped).every((owner) => owner === PLAYER_CHARACTER_ID || npcs.some((npc) => npc.character.id === owner));
  } catch {
    return false;
  }
}
function isLiveCharacterLifeSessionState(raw) {
  try {
    if (!keysOf(raw, ["city", "outside", "npcs", "bonds", "player", "profiles"])) return false;
    const city2 = raw.city;
    if (!keysOf(city2, ["world", "revision", "phase", "tiles", "happiness"], ["goodsStock", "society"]) || readDenseArray(city2.tiles) === null || !isTileTrialState(city2) || !isWorldSessionState({ city: createSocietyState(), outside: raw.outside }) || !isWorldNpcList(raw.npcs, city2) || !isNpcBondList(raw.bonds, raw.npcs) || !raw.bonds.every((bond) => bond.since <= city2.world.week)) return false;
    return hasCharacterLifeProfiles(raw, raw.npcs);
  } catch {
    return false;
  }
}
function hasCharacterLifeProfiles(raw, npcs) {
  if (!isPlayerCharacter(raw.player) || !validTrainingCount(raw.city, npcs, raw.player.needs.trainingSkill)) return false;
  const city2 = raw.city;
  if (!isWanderState(raw.player.wander, { city: city2, npcs }) || !hasWanderLogProof(raw.player.wander, { city: city2, npcs, actions: raw.player.actions })) return false;
  if (!isClueScene(raw.player.scene, { city: city2, npcs }) || !isLipPrints(raw.player.prints, city2.world.week, [.../* @__PURE__ */ new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])])) return false;
  const condom = raw.player.actions.pending?.condom;
  if (condom !== void 0 && condom >= (raw.city.society?.items.nextItemId ?? 1)) return false;
  const profiles = readDenseArray(raw.profiles);
  return !!profiles && profiles.length === npcs.length && npcs.every((n, i) => inAgeRange(n.character) && n.character.id !== PLAYER_CHARACTER_ID && isCharacterProfile(profiles[i], n.character));
}

// packages/core/src/character/describe.ts
var AXIS_BANDS = {
  attractiveness: { edges: [15, 40, 60, 85], bands: [
    { short: "plain-looking", long: "plain-looking" },
    { short: "unremarkable", long: "unremarkable in looks" },
    { short: "attractive", long: "attractive" },
    { short: "striking", long: "striking" }
  ] },
  learningAptitude: { edges: [20, 40, 60, 80], bands: [
    { short: "slow learner", long: "a slow learner" },
    { short: "steady learner", long: "a steady learner" },
    { short: "quick learner", long: "a quick learner" },
    { short: "exceptionally quick learner", long: "an exceptionally quick learner" }
  ] },
  warmth: { edges: [20, 40, 60, 80], bands: [
    { short: "cold", long: "cold toward others" },
    { short: "reserved", long: "reserved with strangers" },
    { short: "friendly", long: "friendly toward most people" },
    { short: "very warm", long: "very warm toward everyone" }
  ] }
};
function axisBand(axis4, value) {
  const { edges: [a, b, c, d], bands } = AXIS_BANDS[axis4];
  if (value < a) return { ...bands[0] };
  if (value < b) return { ...bands[1] };
  if (value <= c) return null;
  return { ...value <= d ? bands[2] : bands[3] };
}
function heightBand(cm) {
  if (cm < 155) return { short: "short", long: "short" };
  if (cm < 170) return { short: "average height", long: "of average height" };
  return cm < 185 ? { short: "tall", long: "tall" } : { short: "very tall", long: "very tall" };
}
var AXES = ["attractiveness", "learningAptitude", "warmth"];
var PRONOUNS = { she: ["she", "her"], he: ["he", "his"], they: ["they", "their"] };
var word = (list3, id4) => list3.find((w) => w.id === id4)?.word ?? id4;
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var article = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s;
var joinList = (items) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
var idWord = (id4) => ({ shoulder_length: "shoulder-length", heart_shaped: "heart-shaped", heavy_set: "heavy-set" })[id4] ?? id4.replace(/_/g, " ");
var regionName = (p) => REGIONS.find((r) => r.id === p.identity.origin.regionId)?.name ?? p.identity.origin.regionId;
var placeName = (id4) => PLACES.find((p) => p.id === id4)?.name ?? id4;
var profession = (c) => c.occupation === "unassigned" ? null : PROFESSION_LABELS[c.occupation];
var hairWords = (p) => [word(HAIR_LENGTHS, p.appearance.hair.length), word(HAIR_TEXTURES, p.appearance.hair.texture), word(HAIR_COLORS, p.appearance.hair.color)].filter(Boolean).join(" ");
function wornOutfitPhrase(session, npc) {
  const { equipped } = session.city.society.items, { id: id4 } = npc.character;
  const worn = Object.hasOwn(equipped, id4) ? equipped[id4] : {};
  const { rags, bra, panties } = npc.condition.basics, dressed = !!worn.set || !!worn.top && !!worn.bottom || rags;
  const under = { top: worn.bra ? `the ${ITEM_CATALOG[worn.bra.defId].name}` : bra && "a bra", bottom: worn.panties ? `the ${ITEM_CATALOG[worn.panties.defId].name}` : panties && "panties" };
  const names = ["set", "top", "bottom", "shoes"].flatMap((slot) => worn[slot] ? [`the ${ITEM_CATALOG[worn[slot].defId].name}`] : !dressed && (slot === "top" || slot === "bottom") ? under[slot] || [] : []);
  if (rags && !worn.set && !(worn.top && worn.bottom)) names.push("rags");
  return names.length ? (dressed ? "" : "only ") + joinList(names) : "nothing";
}
function outfitPhrase(view) {
  if (view.wornOutfit !== void 0) return view.wornOutfit;
  const { outfit } = view.profile.appearance;
  const typeId = Object.keys(TRIAL_BUILDINGS).find((id5) => TRIAL_BUILDINGS[id5].name === view.postBuildingName);
  const id4 = outfit !== "role_default" ? outfit : typeId && ROLE_OUTFITS[typeId] || PROFESSION_OUTFITS[view.character.occupation];
  return OUTFITS.find((o) => o.id === id4)?.phrase ?? id4;
}
function describeShort({ character, profile }) {
  const job = profession(character);
  const a = profile.appearance;
  return [
    character.name,
    String(character.age),
    job ? `${cap(job)} from ${regionName(profile)}` : `from ${regionName(profile)}`,
    `${heightBand(a.heightCm).short}, ${BUILDS.find((b) => b.id === a.build)?.short ?? a.build}`,
    `${word(SKIN_TONES, a.skinTone)} skin`,
    `${hairWords(profile)} hair`,
    `${word(EYE_COLORS, a.eyeColor)} eyes`,
    ...AXES.map((axis4) => axisBand(axis4, profile.traits[axis4])?.short ?? "")
  ].filter(Boolean).join(" \xB7 ");
}
function describeLong(view) {
  const { character, profile, role, postBuildingName } = view;
  const a = profile.appearance;
  const [subject, possessive] = PRONOUNS[profile.identity.pronouns];
  const verb = (singular, plural) => profile.identity.pronouns === "they" ? plural : singular;
  const features = a.face.features.map((f) => word(FACE_FEATURES, f));
  const face = word(FACE_SHAPES, a.face.shape);
  const axes = AXES.map((axis4) => axisBand(axis4, profile.traits[axis4])?.long).filter((s) => !!s);
  const job = profession(character);
  const assignment = postBuildingName === null ? `currently ${verb("holds", "hold")} no post` : `currently ${verb("manages", "manage")} the ${postBuildingName}`;
  const work = role === "player" ? `${cap(subject)} ${job ? `trained as ${article(job)} and now ` : "now "}${verb("leads", "lead")} Haven.` : job ? `Trained as ${article(job)}, ${subject} ${assignment}.` : `${cap(subject)} ${assignment}.`;
  return [
    `${character.name}, ${character.age}, grew up ${word(UPBRINGINGS, profile.identity.origin.upbringing)} in ${regionName(profile)}.`,
    `${cap(subject)} ${verb("is", "are")} ${heightBand(a.heightCm).long} with ${BUILDS.find((b) => b.id === a.build)?.long ?? a.build}, ${word(SKIN_TONES, a.skinTone)} skin and ${hairWords(profile)} hair${word(HAIR_STYLES, a.hair.style)}.`,
    features.length ? `${cap(possessive)} ${face} face ${features.join(" and ")}; ${subject} ${verb("wears", "wear")} ${outfitPhrase(view)}.` : `${cap(possessive)} face is ${face}; ${subject} ${verb("wears", "wear")} ${outfitPhrase(view)}.`,
    axes.length ? `${cap(subject)} ${verb("is", "are")} ${joinList(axes)}.` : "",
    work,
    profile.identity.biography ?? ""
  ].filter(Boolean).join(" ");
}
function profileRows({ character, profile, role, postBuildingName }) {
  const { identity, appearance: a, traits } = profile;
  const m = a.measurements;
  const job = profession(character);
  const rows = [["Name", character.name]];
  if (identity.birthName !== null && identity.birthName !== character.name) rows.push(["Birth name", identity.birthName]);
  if (identity.label !== null) rows.push(["Label", identity.label]);
  rows.push(
    ["Age", String(character.age)],
    ["Profession", job ? cap(job) : "None"],
    ["Current post", role === "player" ? "Leader of Haven" : postBuildingName ?? "None"],
    ["Birthplace", placeName(identity.birthplaceId)],
    ["Origin", `${regionName(profile)} (${idWord(identity.origin.upbringing)})`],
    ["Current location", placeName(identity.currentLocationId)],
    ["Height", `${a.heightCm} cm`],
    ["Weight", `${a.weightKg} kg`],
    ["Build", idWord(a.build)],
    ["Skin", word(SKIN_TONES, a.skinTone)],
    ["Hair", [hairWords(profile), word(HAIR_STYLES, a.hair.style).trim()].filter(Boolean).join(", ")],
    ["Eyes", word(EYE_COLORS, a.eyeColor)],
    ["Face", [word(FACE_SHAPES, a.face.shape), ...a.face.features.map(idWord)].join(", ")],
    ["Measurements", m?.disclosure === "known" ? `${m.chestCm} / ${m.waistCm} / ${m.hipsCm} cm` : "Unknown"],
    ...AXES.map((axis4, i) => {
      const band = axisBand(axis4, traits[axis4]);
      return [["Attractiveness", "Learning Aptitude", "Warmth"][i], band ? `${traits[axis4]} (${band.short})` : String(traits[axis4])];
    })
  );
  return rows.map(([label2, value]) => ({ label: label2, value }));
}

// packages/core/src/character/session.ts
var PLAYER_APPEARANCE_PRESETS = deepFreeze([
  { id: "practical", label: "Practical", appearance: {
    presentation: "androgynous",
    skinTone: "olive",
    eyeColor: "brown",
    hair: { color: "dark_brown", length: "short", texture: "straight", style: "loose" },
    face: { shape: "oval", features: [] },
    build: "average",
    heightCm: "170",
    weightKg: "68",
    measurements: null,
    outfit: "role_default"
  } },
  { id: "scholarly", label: "Scholarly", appearance: {
    presentation: "androgynous",
    skinTone: "fair",
    eyeColor: "blue",
    hair: { color: "auburn", length: "shoulder_length", texture: "wavy", style: "tied_back" },
    face: { shape: "long", features: ["glasses"] },
    build: "slim",
    heightCm: "165",
    weightKg: "56",
    measurements: null,
    outfit: "buttoned_coat"
  } },
  { id: "rugged", label: "Rugged", appearance: {
    presentation: "androgynous",
    skinTone: "tan",
    eyeColor: "hazel",
    hair: { color: "black", length: "cropped", texture: "curly", style: "loose" },
    face: { shape: "square", features: ["scar"] },
    build: "broad",
    heightCm: "180",
    weightKg: "82",
    measurements: null,
    outfit: "padded_vest"
  } }
]);
var DEFAULT_PLAYER_DRAFT = deepFreeze({
  currentName: "",
  birthName: "",
  label: "",
  pronouns: "they",
  gender: "other",
  age: "25",
  profession: "worker",
  birthplaceId: "kestrel_ford",
  regionId: "northreach",
  upbringing: "frontier",
  biography: "",
  traits: { attractiveness: "50", learningAptitude: "50", warmth: "50", intimacyKnowledge: null },
  appearance: structuredClone(PLAYER_APPEARANCE_PRESETS[0].appearance),
  intimateHistory: null
});
var NAME_MESSAGE = "Enter a name of 1\u201364 characters without leading or trailing spaces.";
var AXIS_NAMES = { attractiveness: "Attractiveness", learningAptitude: "Learning Aptitude", warmth: "Warmth", intimacyKnowledge: "Intimacy Knowledge" };
var MEASUREMENTS = [["chestCm", "Chest", CHARACTER_LIMITS.chestCm], ["waistCm", "Waist", CHARACTER_LIMITS.waistCm], ["hipsCm", "Hips", CHARACTER_LIMITS.hipsCm]];
var num = (s) => typeof s === "string" && s !== "" && s.trim() === s ? Number(s) : NaN;
var int2 = (s, [min2, max]) => {
  const n = num(s);
  return Number.isSafeInteger(n) && n >= min2 && n <= max;
};
var axis3 = (s) => {
  const n = num(s);
  return Number.isFinite(n) && n >= 0 && n <= 100;
};
var name = (s) => typeof s === "string" && s.length > 0 && s.length <= CHARACTER_LIMITS.nameMax && s.trim() === s;
var oneOf5 = (v, list3) => typeof v === "string" && list3.some((w) => (typeof w === "string" ? w : w.id) === v);
var optionalText = (s) => s.trim() || null;
function validatePlayerDraft(draft) {
  const errors = {}, { traits: t, appearance: a } = draft;
  const check = (key, ok, message) => {
    if (!ok) errors[key] = message;
  };
  const choose = (key, ok, what) => check(key, ok, `Choose a valid ${what}.`);
  check("currentName", name(draft.currentName), NAME_MESSAGE);
  check("birthName", draft.birthName === "" || name(draft.birthName), NAME_MESSAGE);
  check("label", draft.label.trim().length <= CHARACTER_LIMITS.labelMax, `Label can be at most ${CHARACTER_LIMITS.labelMax} characters.`);
  choose("pronouns", oneOf5(draft.pronouns, ["she", "he", "they"]), "pronoun");
  choose("gender", oneOf5(draft.gender, ["female", "male", "other"]), "gender");
  check("age", int2(draft.age, [CHARACTER_LIMITS.ageMin, CHARACTER_LIMITS.ageMax]), `Age must be a whole number from ${CHARACTER_LIMITS.ageMin} to ${CHARACTER_LIMITS.ageMax}.`);
  choose("profession", oneOf5(draft.profession, PLAYER_PROFESSIONS), "profession");
  choose("birthplaceId", oneOf5(draft.birthplaceId, PLACES.filter((p) => p.regionId !== null)), "birthplace");
  choose("regionId", oneOf5(draft.regionId, REGIONS), "region");
  choose("upbringing", oneOf5(draft.upbringing, UPBRINGINGS), "upbringing");
  check("biography", draft.biography.trim().length <= CHARACTER_LIMITS.biographyMax, `Biography can be at most ${CHARACTER_LIMITS.biographyMax} characters.`);
  for (const key of ["attractiveness", "learningAptitude", "warmth", "intimacyKnowledge"]) {
    check(key, key === "intimacyKnowledge" && t[key] === null || axis3(t[key]), `${AXIS_NAMES[key]} must be a number from 0 to 100.`);
  }
  choose("presentation", oneOf5(a.presentation, ["feminine", "masculine", "androgynous"]), "presentation");
  choose("skinTone", oneOf5(a.skinTone, SKIN_TONES), "skin tone");
  choose("eyeColor", oneOf5(a.eyeColor, EYE_COLORS), "eye color");
  choose("hairColor", oneOf5(a.hair.color, HAIR_COLORS), "hair color");
  choose("hairLength", oneOf5(a.hair.length, HAIR_LENGTHS), "hair length");
  choose("hairTexture", oneOf5(a.hair.texture, HAIR_TEXTURES), "hair texture");
  choose("hairStyle", oneOf5(a.hair.style, HAIR_STYLES), "hair style");
  choose("faceShape", oneOf5(a.face.shape, FACE_SHAPES), "face shape");
  const features = readDenseArray(a.face.features);
  choose("faceFeatures", features !== null && features.length <= CHARACTER_LIMITS.faceFeaturesMax && features.every((f) => oneOf5(f, FACE_FEATURES)) && new Set(features).size === features.length, "set of face features");
  choose("build", oneOf5(a.build, BUILDS), "build");
  check("heightCm", int2(a.heightCm, CHARACTER_LIMITS.heightCm), `Height must be a whole number from ${CHARACTER_LIMITS.heightCm[0]} to ${CHARACTER_LIMITS.heightCm[1]} cm.`);
  check("weightKg", int2(a.weightKg, CHARACTER_LIMITS.weightKg), `Weight must be a whole number from ${CHARACTER_LIMITS.weightKg[0]} to ${CHARACTER_LIMITS.weightKg[1]} kg.`);
  for (const [key, label2, range] of MEASUREMENTS) {
    if (a.measurements) check(key, int2(a.measurements[key], range), `${label2} must be a whole number from ${range[0]} to ${range[1]} cm.`);
  }
  choose("outfit", a.outfit === "role_default" || oneOf5(a.outfit, OUTFITS), "outfit");
  choose("intimateHistory", draft.intimateHistory === null || oneOf5(draft.intimateHistory, ["none", "some"]), "intimate history");
  return errors;
}
function createPlayerCharacter(draft, startWeek = 1) {
  const invalid2 = (message) => ({ success: false, error: { code: "INVALID_PLAYER", message } });
  const errors = validatePlayerDraft(draft);
  if (Object.keys(errors).length > 0) return invalid2(Object.values(errors).join(" "));
  const { traits: t, appearance: a } = draft, m = a.measurements;
  const character = createNamedCharacter({
    id: PLAYER_CHARACTER_ID,
    name: draft.currentName,
    gender: draft.gender,
    age: Number(draft.age),
    occupation: draft.profession,
    socialClass: "common",
    legalStatus: "citizen"
  });
  const value = { character, profile: {
    id: PLAYER_CHARACTER_ID,
    identity: {
      birthName: draft.birthName || null,
      label: optionalText(draft.label),
      pronouns: draft.pronouns,
      birthplaceId: draft.birthplaceId,
      origin: { regionId: draft.regionId, upbringing: draft.upbringing },
      currentLocationId: "haven",
      biography: optionalText(draft.biography)
    },
    traits: {
      attractiveness: Number(t.attractiveness),
      learningAptitude: Number(t.learningAptitude),
      warmth: Number(t.warmth),
      ...t.intimacyKnowledge !== null && { intimacyKnowledge: Number(t.intimacyKnowledge) }
    },
    appearance: {
      presentation: a.presentation,
      skinTone: a.skinTone,
      eyeColor: a.eyeColor,
      hair: { color: a.hair.color, length: a.hair.length, texture: a.hair.texture, style: a.hair.style },
      face: { shape: a.face.shape, features: [...a.face.features] },
      build: a.build,
      heightCm: Number(a.heightCm),
      weightKg: Number(a.weightKg),
      // The Player always knows their own measurements and history.
      ...m && { measurements: { chestCm: Number(m.chestCm), waistCm: Number(m.waistCm), hipsCm: Number(m.hipsCm), disclosure: "known" } },
      outfit: a.outfit
    },
    ...draft.intimateHistory && { private: { intimateHistory: { value: draft.intimateHistory, disclosure: "known" } } }
  }, purse: { moneyMilli: 0, levyPercent: 0, donatedThisWeekMilli: 0, robbery: null }, needs: createPlayerNeeds(startWeek), actions: createPlayerActionLog(startWeek), road: { light: 0, dark: 0, trait: null }, prints: [], scene: null, wander: emptyWander() };
  return isPlayerCharacter(value) ? { success: true, value } : invalid2("The player character could not be created.");
}
function createCharacterLifeSession(seed, draft, difficulty = "normal") {
  const world = createNpcWorldSession(seed, difficulty);
  if (!world.success) return world;
  const player = createPlayerCharacter(draft, world.value.city.world.week);
  if (!player.success) return player;
  const value = { ...world.value, player: player.value, profiles: [] };
  return isCharacterLifeSessionState(value) ? { success: true, value } : { success: false, error: { code: "INVALID_SESSION", message: "Could not create the character life session." } };
}

// packages/core/src/mansion/furniture.ts
var scale = 10000n;
var statKinds = [
  "npcStress",
  "npcMind",
  "npcObedience",
  "npcJoy",
  "npcHope",
  "npcShame",
  "nutrition",
  "skillGrowth:management",
  "skillGrowth:technical",
  "skillGrowth:medical",
  "skillGrowth:combat",
  "skillGrowth:negotiation",
  "sexExpGrowth"
];
var deltas = (amounts) => statKinds.map((kind3) => furnitureDelta(amounts[kind3]));
var FURNITURE_REFUSALS = {
  FURNITURE_LIMIT: "That piece has reached its room limit.",
  SLOT_FULL: "That room has no free furniture slot.",
  BED_IN_USE: "A resident is using that bed.",
  INVALID_COMMAND: "Select a placed piece and a different destination room."
};
function furnitureSlotsUsed(room) {
  return room.furniture.filter((id4) => !MANSION_CATALOG.furniture[id4].addsBed).length;
}
function furniturePlacementRefusal(room, id4) {
  const piece = MANSION_CATALOG.furniture[id4], type = MANSION_CATALOG.roomTypes[room.typeId];
  const count16 = room.furniture.filter((value) => value === id4).length;
  if (piece.addsBed ? !isMansionBedForRoom(id4, room.typeId) || count16 >= type.maxSingleBeds : count16 > 0) return "FURNITURE_LIMIT";
  return !piece.addsBed && furnitureSlotsUsed(room) >= type.furnitureSlots[room.level - 1] ? "SLOT_FULL" : null;
}
function furnitureBedInUse(room, id4, npcs) {
  return isMansionBedForRoom(id4, room.typeId) && roomOccupancy(npcs, room.id) > roomBeds(room) - 1;
}
function furnitureResaleMilli(id4) {
  return Number(BigInt(MANSION_CATALOG.furniture[id4].priceMoneyMilli) * BigInt(MANSION_CATALOG.calibration.furnitureResaleBps) / scale);
}
function furnitureDelta(value) {
  if (!value) return 0;
  const sign = value < 0n ? -1 : 1, magnitude = value < 0n ? -value : value;
  const cap2 = BigInt(MANSION_CATALOG.furnitureStatCap) * scale;
  return sign * Number((magnitude > cap2 ? cap2 : magnitude) / scale);
}
function sumFurniture(room, ids3) {
  const amounts = {}, hobbies = /* @__PURE__ */ new Map();
  for (const id4 of ids3) {
    const piece = MANSION_CATALOG.furniture[id4];
    const fit = BigInt(piece.fitRooms.includes(room.typeId) ? MANSION_CATALOG.furnitureFitMultiplierBps : 1e4);
    for (const effect of piece.effects) {
      const amount = effect.kind === "roleBonusBps" ? Math.max(0, effect.amount - 1e4) : effect.amount;
      amounts[effect.kind] = (amounts[effect.kind] ?? 0n) + BigInt(amount) * fit;
    }
    if (piece.hobby) hobbies.set(piece.hobby, (hobbies.get(piece.hobby) ?? 0) + 1);
  }
  return { amounts, hobbies };
}
function compileFurniture(rooms) {
  return rooms.filter((room) => room.furniture.length).map((room) => {
    const { amounts, hobbies } = sumFurniture(room, room.furniture);
    const type = MANSION_CATALOG.roomTypes[room.typeId];
    const accountant = room.typeId === "vault" && room.furniture.includes("pen-and-quill") ? { room: { ...room, id: room.id + ":pen" }, ...sumFurniture(room, ["pen-and-quill"]), trainees: false, intimate: false, roles: ["accountant"] } : void 0;
    return {
      room,
      amounts,
      hobbies,
      accountant,
      trainees: type.effects.some((e) => e.kind === "trainees"),
      intimate: type.effects.some((e) => e.kind === "npcObedience"),
      roles: type.kind === "function" && room.typeId !== "vault" ? type.fitRoles : []
    };
  });
}
function furnitureForNpc(compiled, npc) {
  const total = {}, role = mansionResidentRole(npc.household);
  for (const source of compiled) {
    const own3 = npc.household.room === source.room.id || source.trainees && npcTrainingSkill(npc) !== null || source.intimate && isIntimateMansionRole(role) || role && source.roles.includes(role);
    const row = own3 ? source : role === "accountant" ? source.accountant : void 0;
    if (!row) continue;
    for (const [key, value] of Object.entries(row.amounts)) {
      const kind3 = key;
      if (kind3 === "roleBonusBps" && role !== "accountant") continue;
      total[kind3] = (total[kind3] ?? 0n) + value;
    }
    for (const hobby of npc.life.hobbies) {
      const matches = BigInt(row.hobbies.get(hobby) ?? 0);
      total.npcJoy = (total.npcJoy ?? 0n) + matches * BigInt(MANSION_CATALOG.calibration.hobbyJoy) * scale;
      total.npcStress = (total.npcStress ?? 0n) - matches * BigInt(MANSION_CATALOG.calibration.hobbyStressRelief) * scale;
    }
  }
  return total;
}
var emptyFurnitureDeltas = statKinds.map(() => 0);
function compileNpcFurniture(compiled, npcs) {
  if (!compiled.length) return () => emptyFurnitureDeltas;
  const byRoom = new Map(compiled.map((row) => [row.room.id, row]));
  const groups4 = /* @__PURE__ */ new Map();
  const combinations = /* @__PURE__ */ new Map();
  const lookup = (npc, training = npcTrainingSkill(npc) !== null) => {
    const role = mansionResidentRole(npc.household), groupKey = (role ?? "") + "/" + Number(training);
    let group = groups4.get(groupKey);
    if (!group) {
      const rows = compiled.flatMap((row) => row.trainees && training || row.intimate && isIntimateMansionRole(role) || role !== null && row.roles.includes(role) ? [row] : role === "accountant" && row.accountant ? [row.accountant] : []);
      group = { rows, key: rows.map((row) => row.room.id).join("/") };
      groups4.set(groupKey, group);
    }
    const common = group.rows;
    const key = (npc.household.room ?? "") + "/" + group.key;
    let combination = combinations.get(key);
    if (!combination) {
      const own3 = npc.household.room === null ? void 0 : byRoom.get(npc.household.room);
      const rows = own3 && !common.includes(own3) ? [own3, ...common] : common;
      const amounts = {}, hobbies = /* @__PURE__ */ new Map();
      for (const row of rows) {
        for (const kind3 of statKinds) if (row.amounts[kind3]) amounts[kind3] = (amounts[kind3] ?? 0n) + row.amounts[kind3];
        for (const [hobby, count16] of row.hobbies) hobbies.set(hobby, (hobbies.get(hobby) ?? 0) + count16);
      }
      combination = { amounts, hobbies, variants: /* @__PURE__ */ new Map() };
      combinations.set(key, combination);
    }
    const matches = npc.life.hobbies.reduce((sum2, hobby) => sum2 + (combination.hobbies.get(hobby) ?? 0), 0);
    let result = combination.variants.get(matches);
    if (!result) {
      const bonus = BigInt(matches);
      result = deltas({
        ...combination.amounts,
        npcJoy: (combination.amounts.npcJoy ?? 0n) + bonus * BigInt(MANSION_CATALOG.calibration.hobbyJoy) * scale,
        npcStress: (combination.amounts.npcStress ?? 0n) - bonus * BigInt(MANSION_CATALOG.calibration.hobbyStressRelief) * scale
      });
      combination.variants.set(matches, result);
    }
    return result;
  };
  for (const npc of npcs) {
    if (npc.household.home !== MANSION_TILE_ID && npcTrainingSkill(npc) === null) continue;
    lookup(npc);
    if (npcTrainingSkill(npc) !== null) lookup(npc, false);
  }
  return (npc) => lookup(npc);
}
var parts3 = ["hand", "mouth", "breast", "vagina", "ass"];
var tiers = ["novice", "professional", "expert"];
function growFurnitureSexExp(life, gain2) {
  if (gain2 <= 0) return;
  const part = [...parts3].sort((a, b) => tiers.indexOf(life.sexExp[a].level) - tiers.indexOf(life.sexExp[b].level) || life.sexExp[a].exp - life.sexExp[b].exp || parts3.indexOf(a) - parts3.indexOf(b))[0];
  const entry = life.sexExp[part];
  entry.exp += gain2;
  while (entry.level !== "expert" && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
    entry.level = tiers[tiers.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
}
var clampFurnitureStat = (value) => Math.min(100, Math.max(0, value));
function applyNpcFurniture(npc, amounts) {
  applyNpcFurnitureDeltas(npc, deltas(amounts));
}
function applyNpcFurnitureDeltas(npc, values) {
  npc.life.stress = clampFurnitureStat(npc.life.stress + values[0]);
  npc.life.mind = clampFurnitureStat(npc.life.mind + values[1]);
  npc.household.obedience = clampFurnitureStat(npc.household.obedience + values[2]);
  npc.character.emotions.joy = clampFurnitureStat(npc.character.emotions.joy + values[3]);
  npc.character.emotions.hope = clampFurnitureStat(npc.character.emotions.hope + values[4]);
  npc.character.emotions.shame = clampFurnitureStat(npc.character.emotions.shame + values[5]);
  npc.character.needs.nutrition = clampFurnitureStat(npc.character.needs.nutrition + values[6]);
  const skills2 = npc.character.skills;
  skills2.management = clampFurnitureStat(skills2.management + values[7]);
  skills2.technical = clampFurnitureStat(skills2.technical + values[8]);
  skills2.medical = clampFurnitureStat(skills2.medical + values[9]);
  skills2.combat = clampFurnitureStat(skills2.combat + values[10]);
  skills2.negotiation = clampFurnitureStat(skills2.negotiation + values[11]);
  growFurnitureSexExp(npc.life, values[12]);
}

// packages/core/src/mansion/effects.ts
var fullBps = 1e4;
function sumEffects(rows, level2) {
  const amounts = {};
  for (const row of rows) if (row.level <= level2) amounts[row.kind] = (amounts[row.kind] ?? 0) + row.amount;
  return amounts;
}
var roomLevels = new Map(Object.entries(MANSION_CATALOG.roomTypes).map(([id4, type]) => [id4, type.upkeepMilli.map((_, index) => sumEffects(type.effects, index + 1))]));
var roleEffects = new Map(MANSION_ROLES.map((role) => [role, sumEffects(MANSION_CATALOG.roles[role].effects, 1)]));
var newStaffCount = () => ({ count: 0, fit: 0 });
function staffWeightBps(staff, paid) {
  return staff.count * fullBps + (paid ? staff.fit * (MANSION_CATALOG.fitMultiplierBps - fullBps) : 0);
}
var bps = BigInt(fullBps);
var leadershipScale = bps ** 3n;
var boostedLeadershipScale = leadershipScale ** 2n;
var roleScale = bps * leadershipScale * boostedLeadershipScale;
var plainRoleScale = leadershipScale * boostedLeadershipScale;
function leadershipExtra(staff, role, roomBonus, paid) {
  const bonus = Math.max(0, (roleEffects.get(role).roleBonusBps ?? fullBps) - fullBps);
  const roomBps = paid ? roomBonus ?? fullBps : fullBps;
  return BigInt(staffWeightBps(staff, paid)) * BigInt(bonus) * BigInt(roomBps);
}
function roleTerm(role, kind3, weight) {
  return weight * BigInt(roleEffects.get(role)[kind3] ?? 0);
}
var floorRoles = (numerator) => Number(numerator / roleScale);
function upkeepWithFactors(milli, factors) {
  const [first, ...rest] = factors;
  if (first === void 0) return milli;
  if (!rest.length) return applyDifficulty(milli, first);
  const numerator = factors.reduce((product2, bps2) => product2 * BigInt(bps2), BigInt(milli));
  const result = Number(numerator / BigInt(fullBps) ** BigInt(factors.length));
  if (!Number.isSafeInteger(result)) throw Error("Mansion upkeep overflow.");
  return result;
}
function mansionRoomUpkeepMilli(room) {
  return MANSION_CATALOG.roomTypes[room.typeId].upkeepMilli[room.level - 1];
}
function mansionTerms({ city: city2, npcs }) {
  const level2 = mansionLevel(city2);
  if (!level2 || !city2.society) return;
  const effectsByRoom = /* @__PURE__ */ new Map();
  const roomTypes = /* @__PURE__ */ new Map();
  const roomBonuses = /* @__PURE__ */ new Map();
  const presentTypes = /* @__PURE__ */ new Set();
  const staff = {
    maid: newStaffCount(),
    "head-maid": newStaffCount(),
    guard: newStaffCount(),
    captain: newStaffCount(),
    accountant: newStaffCount(),
    fucktoy: newStaffCount(),
    concubine: newStaffCount(),
    wife: newStaffCount()
  };
  const upkeepFactors = [];
  const difficultyBps = difficultyProfile(city2.society.difficulty).upkeepBps;
  if (difficultyBps !== fullBps) upkeepFactors.push({ source: "Difficulty", bps: difficultyBps });
  let roomUpkeepMilli = 0, roomComfort = 0, roomAuthority = 0, roomSafe = 0;
  let chaseSuccessBps = 0, robberyChanceBps = 0, roomFatal = 0;
  let roomStressRelief = 0, roomArousalRelief = 0;
  const intimateNpcEffects = { obedience: 0, fear: 0, resentment: 0 };
  let vaultLossCapBps;
  const furniture = compileFurniture(city2.society.mansion.rooms);
  const npcFurniture = compileNpcFurniture(furniture, npcs);
  const playerFurnitureSkills = furniture.length ? REQUIRED_SKILLS.map((skill) => furnitureDelta(furniture.reduce((sum2, row) => sum2 + (row.trainees ? row.amounts[`skillGrowth:${skill}`] ?? 0n : 0n), 0n))) : [];
  let furnitureRegen = 0;
  for (const row of furniture) {
    roomComfort += furnitureDelta(row.amounts.comfort);
    roomArousalRelief += furnitureDelta(row.amounts.playerArousalRelief);
    furnitureRegen += furnitureDelta(row.amounts.playerRegen);
  }
  for (const room of city2.society.mansion.rooms) {
    const effects2 = roomLevels.get(room.typeId)[room.level - 1];
    presentTypes.add(room.typeId);
    effectsByRoom.set(room.id, effects2);
    roomTypes.set(room.id, room.typeId);
    roomUpkeepMilli += mansionRoomUpkeepMilli(room);
    roomComfort += effects2.comfort ?? 0;
    roomAuthority += effects2.authority ?? 0;
    roomSafe += effects2.safeAmountMilli ?? 0;
    roomFatal += effects2.fatalChanceBps ?? 0;
    roomStressRelief += effects2.playerStressRelief ?? 0;
    roomArousalRelief += effects2.playerArousalRelief ?? 0;
    intimateNpcEffects.obedience += effects2.npcObedience ?? 0;
    intimateNpcEffects.fear += effects2.npcFear ?? 0;
    intimateNpcEffects.resentment += effects2.npcResentment ?? 0;
    chaseSuccessBps += effects2.chaseSuccessBps ?? 0;
    robberyChanceBps += effects2.robberyChanceBps ?? 0;
    if (effects2.vaultLossCapBps !== void 0)
      vaultLossCapBps = Math.min(vaultLossCapBps ?? fullBps, effects2.vaultLossCapBps);
    if (effects2.upkeepBps !== void 0)
      upkeepFactors.push({ source: MANSION_CATALOG.roomTypes[room.typeId].name, bps: effects2.upkeepBps });
    if (effects2.roleBonusBps !== void 0) roomBonuses.set(room.typeId, effects2.roleBonusBps);
  }
  let residentCount = 0;
  let wife;
  for (const { household, character } of npcs) {
    if (household.home !== MANSION_TILE_ID) continue;
    residentCount++;
    const role = mansionResidentRole(household);
    if (role === null) continue;
    if (role === "wife") wife = { id: character.id, name: character.name };
    const fitRoom = MANSION_CATALOG.roles[role].fitRoom;
    const count16 = staff[role];
    count16.count++;
    const functionFit = MANSION_CATALOG.roomTypes[fitRoom].kind === "function" && presentTypes.has(fitRoom);
    if (role === "fucktoy" || functionFit || household.room !== null && roomTypes.get(household.room) === fitRoom) count16.fit++;
  }
  const accountant = roleEffects.get("accountant");
  const accountantNpc = npcs.find((npc) => mansionResidentRole(npc.household) === "accountant" && npc.household.home === MANSION_TILE_ID);
  const penExtra = accountantNpc ? (furnitureForNpc(furniture, accountantNpc).roleBonusBps ?? 0n) / bps : 0n;
  const accountantFurnitureBps = bps + penExtra;
  const discount2 = fullBps - (accountant.upkeepBps ?? fullBps);
  if (staff.accountant.count && discount2)
    upkeepFactors.push({ source: MANSION_CATALOG.roles.accountant.name, bps: Math.max(0, fullBps - Number(
      BigInt(staffWeightBps(staff.accountant, true)) * BigInt(discount2) * accountantFurnitureBps / (bps * bps)
    )) });
  const terms = (paid2) => {
    const leadership = (role) => leadershipExtra(staff[role], role, roomBonuses.get(MANSION_CATALOG.roles[role].fitRoom), paid2);
    const wifeBonus = leadershipScale + leadership("wife");
    const staffWeight = (role, leader) => BigInt(staffWeightBps(staff[role], paid2)) * wifeBonus * (boostedLeadershipScale + (leader ? leadership(leader) * wifeBonus : 0n));
    const guardWeight = staffWeight("guard", "captain");
    const captainWeight = staffWeight("captain");
    const accountantWeight = BigInt(staffWeightBps(staff.accountant, paid2)) * plainRoleScale * (paid2 ? accountantFurnitureBps : bps) / bps;
    const concubineWeight = staffWeight("concubine");
    const fucktoyWeight = staffWeight("fucktoy");
    const wifeWeight = BigInt(staffWeightBps(staff.wife, paid2)) * plainRoleScale;
    const comfortSupply = floorRoles(roleTerm("maid", "comfort", staffWeight("maid", "head-maid")) + roleTerm("head-maid", "comfort", staffWeight("head-maid"))) + (paid2 ? roomComfort : 0);
    const fatal = floorRoles(roleTerm("guard", "fatalChanceBps", guardWeight) + roleTerm("captain", "fatalChanceBps", captainWeight));
    const fatalChanceBps = fatal + (paid2 && (staff.guard.count || staff.captain.count) ? roomFatal : 0);
    const relief = (kind3) => floorRoles(
      roleTerm("fucktoy", kind3, fucktoyWeight) + roleTerm("concubine", kind3, concubineWeight) + roleTerm("wife", kind3, wifeWeight)
    );
    return {
      comfortSupply,
      fatalChanceBps,
      authority: floorRoles(roleTerm("accountant", "authority", accountantWeight) + roleTerm("concubine", "authority", concubineWeight)) + (paid2 ? roomAuthority : 0),
      playerStressRelief: relief("playerStressRelief") + (paid2 ? roomStressRelief : 0),
      playerArousalRelief: relief("playerArousalRelief") + (paid2 ? roomArousalRelief : 0),
      playerRegen: staff.concubine.count * MANSION_CATALOG.concubineRegen + (paid2 ? furnitureRegen : 0),
      safeAmount: {
        guard: floorRoles(roleTerm("guard", "safeAmountMilli", guardWeight)),
        captain: floorRoles(roleTerm("captain", "safeAmountMilli", captainWeight)),
        vault: paid2 ? roomSafe : 0,
        accountant: floorRoles(roleTerm("accountant", "safeAmountMilli", accountantWeight))
      },
      chaseSuccessBps: paid2 ? chaseSuccessBps : 0,
      robberyChanceBps: paid2 ? robberyChanceBps : 0,
      vaultLossCapBps: paid2 ? vaultLossCapBps : void 0
    };
  };
  const plain2 = terms(false), paid = terms(true);
  const comfortNeed = residentCount * MANSION_CATALOG.calibration.comfortPerResident;
  if (paid.comfortSupply < comfortNeed)
    upkeepFactors.push({ source: "Comfort shortfall", bps: MANSION_CATALOG.comfortShortUpkeepBps });
  const buildingUpkeepMilli = level2 * trialBuilding("mansion").upkeepMilli;
  return {
    comfortNeed,
    plain: plain2,
    paid,
    buildingUpkeepMilli,
    roomUpkeepMilli,
    upkeepFactors,
    upkeepMilli: upkeepWithFactors(buildingUpkeepMilli + roomUpkeepMilli, upkeepFactors.map((factor) => factor.bps)),
    effectsByRoom,
    intimateNpcEffects,
    wife,
    furniture,
    npcFurniture,
    playerFurnitureSkills,
    trainingRoom: trainingYard(city2)
  };
}
function homeUpkeepMilli(building, difficultyBps) {
  return applyDifficulty(trialBuilding(building.typeId).upkeepMilli * building.level, difficultyBps);
}
function mansionUpkeepFunded(city2, due, gold) {
  const bps2 = difficultyProfile(city2.society.difficulty).upkeepBps;
  for (const { id: id4, building } of city2.tiles) {
    if (id4 === MANSION_TILE_ID) return gold >= due;
    if (!building || !npcBeds(building.typeId, building.level)) continue;
    const earlier = homeUpkeepMilli(building, bps2);
    if (gold >= earlier) gold -= earlier;
  }
  return false;
}
function mansionPlanningEffects(state, terms = mansionTerms(state)) {
  if (!terms) return;
  const { city: city2 } = state, { world } = city2;
  const gold = world.settlements[world.activeSettlementId].inventory.gold;
  return mansionUpkeepFunded(city2, terms.upkeepMilli, gold) ? terms.paid : terms.plain;
}

// packages/core/src/mansion/needs.ts
var clamp2 = (value) => Math.min(100, Math.max(0, value));
var lustDecile = (lust) => Math.floor(lust / 10);
function lustRequirement(lust) {
  return Math.min(MANSION_CATALOG.lustRequirementMax, lustDecile(lust) + 1);
}
function stressPenalty(needs, stress, week) {
  const { stressPenaltyFrom, stressPenaltyMax } = MANSION_CATALOG;
  if (week < needs.graceEndsWeek || stress <= stressPenaltyFrom) return 0;
  return Math.floor(stressPenaltyMax * (stress - stressPenaltyFrom) / (100 - stressPenaltyFrom));
}
function needsWeek(needs, stress, inputs) {
  const { calibration, arousalPerWeek, arousalStressMax } = MANSION_CATALOG;
  const { lustPoints, week } = inputs;
  const { arousal, lust } = needs;
  const graceActive = week < needs.graceEndsWeek;
  const requirement = lustRequirement(lust);
  const arousalGain = graceActive ? 0 : arousalPerWeek + calibration.arousalPerLust * lustDecile(lust);
  const arousalAfter = clamp2(arousal + arousalGain - inputs.arousalRelief);
  const pressure = graceActive ? 0 : calibration.stressPerShortfall * Math.max(0, requirement - lustPoints) + Number(inputs.comfortShort) * calibration.comfortShortStress + Math.floor(arousalStressMax * arousalAfter / 100);
  const relief = lustPoints * calibration.stressReliefPerPoint + inputs.stressRelief + inputs.lightRoles * calibration.lightRoleStressRelief + Number(inputs.tavernOperated) * calibration.tavernStressRelief;
  const stressAfter = clamp2(stress + pressure - relief);
  const penalty = -stressPenalty(needs, stress, week) || 0;
  const report = {
    stress: { before: stress, after: stressAfter },
    arousal: { before: arousal, after: arousalAfter },
    lust,
    lustRequirement: requirement,
    lustPoints,
    graceActive
  };
  return {
    needs: { ...needs, arousal: arousalAfter },
    stress: stressAfter,
    penalty: { authority: penalty, security: penalty },
    report
  };
}

// packages/core/src/wander/rules.ts
function placeOpen(city2, place) {
  const type = NPC_WANDER.places[place].building;
  return type === null || city2.tiles.some(({ building: b }) => b?.typeId === type && b.enabled && b.workers === buildingWorkerCap(type, b.level));
}
function meetPercent(session, place) {
  return session.player.wander.known.length >= NPC_WANDER.knownMax ? 0 : Math.min(NPC_WANDER.meetCap, NPC_WANDER.places[place].percent + session.player.wander.bonus);
}
function wanderNpc(seed, row) {
  const key = cityKey(row.id);
  if (!key) throw new RangeError("Invalid city NPC key.");
  const result = generateNpc(seed, key.week, "city", key.slot, row.nameSalt), relationship = result.npc.character.relationshipToPlayer;
  relationship.affection = row.affection;
  relationship.trust = row.trust;
  result.npc.condition.lipstick = row.lipstick && { ...row.lipstick };
  return result;
}
function visitsLeft(session, id4) {
  return Math.max(0, NPC_WANDER.actionsPerWeek - session.player.actions.entries.filter((entry) => entry.npcId === id4 && (entry.action === "visit" || entry.action === "persuade")).length);
}
function husbandPriceMilli(row) {
  const rules2 = NPC_WANDER.husband.pay, value = Math.ceil(rules2.goldByClass[row.husband.socialClass] * (1 + rules2.stepPercent / 100) ** row.payments) * 1e3;
  return value;
}
function visitChance(session, row, action2) {
  const { npc } = wanderNpc(session.city.world.worldMetadata.worldSeed, row), rules2 = NPC_INTERACTION;
  const privacy = [npc.household.will.preference, npc.household.will.flaw].reduce((sum2, trait) => sum2 + (trait.id === "privacy" ? Math.trunc((action2 === "date" ? rules2.traits.privacy.tavernDate : rules2.traits.privacy.hallIntimacy) * trait.strength / 100) : 0), 0);
  return chance([
    ["she comes by choice", NPC_WANDER.consentBase],
    ["affection", row.affection],
    ["attraction", npc.character.relationshipToPlayer.attraction / 2],
    ["Lust", npc.life.lust / 2],
    ["shame", -npc.character.emotions.shame],
    ["Intimacy", rules2.consent.action[action2]],
    ["privacy", privacy]
  ], rules2.consent.clamp);
}
function joinNpc(session, row, home, room) {
  const seed = session.city.world.worldMetadata.worldSeed, result = wanderNpc(seed, row), { npc } = result;
  npc.household.home = home;
  npc.household.room = room;
  npc.household.boughtWeek = session.city.world.week;
  npc.household.contract.weeksLeft = P7B_TRIAL.contractWeeks;
  const random = npcLifeRandom(seed, "join:" + row.id), [min2, max] = NPC_INTERACTION.actions.intimacy.sexExp;
  for (const part of Object.keys(npc.life.sexExp)) {
    const acts = row.intimacy[part] ?? 0;
    if (acts) npc.life.history.counters["withPlayer." + part] = acts;
    for (let i = 0; i < acts; i++) {
      addSexExp(npc.life, part, min2 + Math.floor(random() * (max - min2 + 1)));
      addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], "player", "together");
    }
  }
  npc.ntr.lanes.push({ id: "r1", live: NPC_WANDER.rival.live, core: NPC_WANDER.rival.core });
  npc.ntr.regulars.push({ id: "r1", ...row.husband });
  npc.ntr.discovered.push("r1");
  addRecent(npc.life, session.city.world.week, WANDER_TEXT.joined.replaceAll("{husband}", row.husband.name));
  return result;
}

// packages/persistence/src/index.ts
var src_exports2 = {};
__export(src_exports2, {
  CHARACTER_LIFE_SAVE_FORMAT: () => CHARACTER_LIFE_SAVE_FORMAT,
  GAME_DB: () => GAME_DB,
  StoreRecordError: () => StoreRecordError,
  TILE_SAVE_MAX_BYTES: () => TILE_SAVE_MAX_BYTES,
  V14_RULESET: () => V14_RULESET,
  V15_RULESET: () => V15_RULESET,
  V16_RULESET: () => V16_RULESET,
  V17_RULESET: () => V17_RULESET,
  V18_RULESET: () => V18_RULESET,
  V19_RULESET: () => V19_RULESET,
  V20_RULESET: () => V20_RULESET,
  V21_RULESET: () => V21_RULESET,
  V22_RULESET: () => V22_RULESET,
  WORLD_SESSION_SAVE_FORMAT: () => WORLD_SESSION_SAVE_FORMAT,
  canMigrateSlot: () => canMigrateSlot,
  captureSaveData: () => captureSaveData,
  createMemoryGameStore: () => createMemoryGameStore,
  deserializeCharacterLifeSave: () => deserializeCharacterLifeSave,
  deserializeWorldSessionSave: () => deserializeWorldSessionSave,
  diffRecords: () => diffRecords,
  isV15PlayerCharacter: () => isV15PlayerCharacter,
  isV16PlayerCharacter: () => isV16PlayerCharacter,
  isV20PlayerCharacter: () => isV20PlayerCharacter,
  isV21PlayerCharacter: () => isV21PlayerCharacter,
  recordsToSession: () => recordsToSession,
  recoverV18NtrPlans: () => recoverV18NtrPlans,
  savedCityRuleset: () => savedCityRuleset,
  savedSessionWeek: () => savedSessionWeek,
  serializeCharacterLifeSave: () => serializeCharacterLifeSave,
  serializeWorldSessionSave: () => serializeWorldSessionSave,
  sessionToRecords: () => sessionToRecords,
  upgradeV14City: () => upgradeV14City,
  upgradeV14NpcWorldSession: () => upgradeV14NpcWorldSession,
  upgradeV14Session: () => upgradeV14Session,
  upgradeV14WorldSession: () => upgradeV14WorldSession,
  upgradeV15City: () => upgradeV15City,
  upgradeV15NpcWorldSession: () => upgradeV15NpcWorldSession,
  upgradeV15Session: () => upgradeV15Session,
  upgradeV15WorldSession: () => upgradeV15WorldSession,
  upgradeV16City: () => upgradeV16City,
  upgradeV16NpcWorldSession: () => upgradeV16NpcWorldSession,
  upgradeV16Session: () => upgradeV16Session,
  upgradeV16WorldSession: () => upgradeV16WorldSession,
  upgradeV17City: () => upgradeV17City,
  upgradeV17NpcWorldSession: () => upgradeV17NpcWorldSession,
  upgradeV17Session: () => upgradeV17Session,
  upgradeV17WorldSession: () => upgradeV17WorldSession,
  upgradeV18City: () => upgradeV18City,
  upgradeV18NpcWorldSession: () => upgradeV18NpcWorldSession,
  upgradeV18Session: () => upgradeV18Session,
  upgradeV18WorldSession: () => upgradeV18WorldSession,
  upgradeV19City: () => upgradeV19City,
  upgradeV19NpcWorldSession: () => upgradeV19NpcWorldSession,
  upgradeV19Session: () => upgradeV19Session,
  upgradeV19WorldSession: () => upgradeV19WorldSession,
  upgradeV20City: () => upgradeV20City,
  upgradeV20NpcWorldSession: () => upgradeV20NpcWorldSession,
  upgradeV20Session: () => upgradeV20Session,
  upgradeV20WorldSession: () => upgradeV20WorldSession,
  upgradeV21City: () => upgradeV21City,
  upgradeV21NpcWorldSession: () => upgradeV21NpcWorldSession,
  upgradeV21Session: () => upgradeV21Session,
  upgradeV21WorldSession: () => upgradeV21WorldSession,
  upgradeV22City: () => upgradeV22City,
  upgradeV22NpcRows: () => upgradeV22NpcRows,
  upgradeV22NpcWorldSession: () => upgradeV22NpcWorldSession,
  upgradeV22Session: () => upgradeV22Session,
  upgradeV22WorldSession: () => upgradeV22WorldSession
});

// packages/persistence/src/tile-trial-save.ts
var TILE_SAVE_MAX_BYTES = 1024 * 1024;

// packages/persistence/src/upgrade-v21.ts
var V21_RULESET = "tile-society-21";
var record3 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
function isV21PlayerCharacter(raw) {
  return hasWeeklyKeys(raw, ["character", "profile", "purse", "needs", "actions", "road", "prints", "scene"]) && record3(raw.actions) && Array.isArray(raw.actions.entries) && raw.actions.entries.every((entry) => record3(entry) && !["goOut", "visit", "persuade"].includes(entry.action)) && isPlayerCharacter({ ...raw, wander: emptyWander() });
}
function cityToV22(raw) {
  if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !record3(raw.society) || raw.society.rulesetId !== V21_RULESET) return false;
  if (!record3(raw.society.acquisition) || !Array.isArray(raw.society.acquisition.departures) || raw.society.acquisition.departures.some((row) => record3(row) && typeof row.id === "string" && /^npc_w[1-9][0-9]*_city_/.test(row.id))) return false;
  raw.society.rulesetId = V22_RULESET;
  return true;
}
function oldNpcs(raw) {
  return Array.isArray(raw) && raw.every((npc) => record3(npc) && record3(npc.household) && npc.household.source !== "city");
}
function hasCityReference(raw) {
  if (!raw || typeof raw !== "object") return false;
  return Object.entries(raw).some(([field2, value]) => (field2 === "id" || field2 === "npcId" || field2 === "from") && typeof value === "string" && !!cityKey(value) || hasCityReference(value));
}
function convert(raw, change, finish) {
  try {
    const copy = structuredClone(captureSaveData(raw));
    return record3(copy) && !hasCityReference(copy) && change(copy) ? finish(copy) : null;
  } catch {
    return null;
  }
}
function upgradeV21City(raw) {
  return convert(raw, cityToV22, upgradeV22City);
}
function upgradeV21WorldSession(raw) {
  return convert(raw, (copy) => hasWeeklyKeys(copy, ["city", "outside"]) && cityToV22(copy.city), upgradeV22WorldSession);
}
function upgradeV21NpcWorldSession(raw) {
  return convert(raw, (copy) => hasWeeklyKeys(copy, ["city", "outside", "npcs", "bonds"]) && oldNpcs(copy.npcs) && cityToV22(copy.city), upgradeV22NpcWorldSession);
}
function upgradeV21Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, (copy) => {
    if (!hasWeeklyKeys(copy, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !isV21PlayerCharacter(copy.player) || !record3(copy.city) || !record3(copy.city.world) || copy.city.world.week !== week || !oldNpcs(copy.npcs) || !cityToV22(copy.city)) return false;
    Object.assign(copy.player, { wander: emptyWander() });
    return true;
  }, (copy) => upgradeV22Session(copy, week));
}

// packages/persistence/src/upgrade-v20.ts
var V20_RULESET = "tile-society-20";
var record4 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
var NEW_ITEMS = new Set(LIPSTICK_COLOURS.map((colour) => colour + "-lipstick"));
var holdsNewItem = (raw) => typeof raw === "string" ? NEW_ITEMS.has(raw) : !!raw && typeof raw === "object" && Object.entries(raw).some(([key, value]) => NEW_ITEMS.has(key) || holdsNewItem(value));
var oldActions = (raw) => record4(raw) && Array.isArray(raw.entries) && raw.entries.every((entry) => record4(entry) && entry.action !== "bathe" && entry.action !== "sceneFollow");
function isV20PlayerCharacter(raw) {
  try {
    return hasWeeklyKeys(raw, ["character", "profile", "purse", "needs", "actions", "road"]) && oldActions(raw.actions) && isV21PlayerCharacter({ ...raw, prints: [], scene: null });
  } catch {
    return false;
  }
}
function cityToV21(raw) {
  if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !record4(raw.society) || raw.society.rulesetId !== V20_RULESET || !record4(raw.society.items) || holdsNewItem(raw.society.items)) return false;
  raw.society.rulesetId = V21_RULESET;
  return true;
}
function npcsToV21(raw, seed) {
  if (!Array.isArray(raw) || !Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295) return false;
  for (const npc of raw) {
    if (!record4(npc) || !record4(npc.character) || typeof npc.character.id !== "string" || !hasWeeklyKeys(npc.condition, [
      "parts",
      "marks",
      "perfume",
      "surgeryWeek",
      "basics",
      "lustOpen",
      "pheromoneUntil",
      "gear",
      "doses",
      "loveGain",
      "berserkUntil",
      "bookWeek"
    ]) || !hasWeeklyKeys(npc.interaction, ["weeksNeglected", "consentLocked", "forcedThisTerm", "orderedRest", "lastActionWeek", "lastRefusedWeek"]) || !hasWeeklyKeys(npc.ntr, [
      "lanes",
      "regulars",
      "sharing",
      "pleas",
      "caught",
      "lastView",
      "planned",
      "choice",
      "discovered",
      "confrontations",
      "letGo",
      "boundaries",
      "lastTier",
      "strayed"
    ])) return false;
    Object.assign(npc.condition, { lipstick: null, prints: [], smearWeek: null });
    Object.assign(npc.interaction, { tsundere: drawTsundere(seed, npc.character.id), noticed: null });
    Object.assign(npc.ntr, { lastSceneWeek: null, doorstep: null });
  }
  return true;
}
function rosterToV21(snapshot) {
  if (!cityToV21(snapshot.city) || !record4(snapshot.city) || !record4(snapshot.city.world) || !record4(snapshot.city.world.worldMetadata)) return false;
  return npcsToV21(snapshot.npcs, snapshot.city.world.worldMetadata.worldSeed);
}
function convert2(raw, change, finish, recover = false) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    if (!record4(snapshot) || !change(snapshot)) return null;
    if (recover && !recoverV18NtrPlans(snapshot, (value) => finish(value) !== null)) return null;
    return finish(snapshot);
  } catch {
    return null;
  }
}
function upgradeV20City(raw) {
  return convert2(raw, cityToV21, upgradeV21City);
}
function upgradeV20WorldSession(raw) {
  return convert2(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside"]) && cityToV21(snapshot.city), upgradeV21WorldSession);
}
function upgradeV20NpcWorldSession(raw) {
  return convert2(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds"]) && rosterToV21(snapshot), upgradeV21NpcWorldSession, true);
}
function upgradeV20Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert2(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !isV20PlayerCharacter(snapshot.player) || !rosterToV21(snapshot) || !record4(snapshot.city) || !record4(snapshot.city.world) || snapshot.city.world.week !== week) return false;
    Object.assign(snapshot.player, { prints: [], scene: null });
    return true;
  }, (snapshot) => upgradeV21Session(snapshot, week), true);
}

// packages/persistence/src/upgrade-v19.ts
var V19_RULESET = "tile-society-19";
var record5 = (value) => !!value && typeof value === "object" && !Array.isArray(value);
var NEW_ITEMS2 = /* @__PURE__ */ new Set([
  "nipple-ring",
  "nipple-barbell",
  "gem-barbell",
  "bullet-vibrator",
  "dildo",
  "buttplug",
  "gem-buttplug",
  "mouth-gag",
  "lace-bra",
  "satin-bra",
  "silk-bra",
  "lace-panties",
  "satin-panties",
  "silk-panties",
  "used-condom",
  "lust-potion",
  "love-potion",
  "berserker-potion",
  "mindbreak-potion",
  "condom",
  "magic-condom",
  "lust-book",
  "perverse-book",
  "magic-book",
  "rose-quartz",
  "maiden-pearl",
  "steel",
  "water",
  "purple-powder",
  "black-powder",
  "purple-paint",
  "black-paint",
  "book"
]);
var V19_STORAGE_CAP = 10;
var holdsNewItem2 = (value) => typeof value === "string" ? NEW_ITEMS2.has(value) : !!value && typeof value === "object" && Object.entries(value).some(([key, entry]) => NEW_ITEMS2.has(key) || holdsNewItem2(entry));
function isV19Items(items) {
  return record5(items) && !Object.hasOwn(items, "drugShelf") && Array.isArray(items.storage) && items.storage.length <= V19_STORAGE_CAP && !holdsNewItem2(items);
}
function cityToV20(raw) {
  if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !record5(raw.society) || raw.society.rulesetId !== V19_RULESET || !record5(raw.world) || !record5(raw.world.worldMetadata)) return false;
  const { worldSeed } = raw.world.worldMetadata, { week } = raw.world, { items } = raw.society;
  if (typeof worldSeed !== "number" || typeof week !== "number" || !isV19Items(items)) return false;
  const { workshops, ...rest } = items;
  raw.society.items = { ...rest, drugShelf: drawDrugShelf(worldSeed, week), ...Object.hasOwn(items, "workshops") ? { workshops } : {} };
  raw.society.rulesetId = V20_RULESET;
  return true;
}
function npcsToV20(raw) {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!record5(npc) || !record5(npc.life) || typeof npc.life.lust !== "number" || !hasWeeklyKeys(npc.condition, ["parts", "marks", "perfume", "surgeryWeek", "basics"])) return false;
    const condition = freshCondition(npc.life.lust);
    for (const key of ["lipstick", "prints", "smearWeek"]) Reflect.deleteProperty(condition, key);
    npc.condition = { ...condition, ...npc.condition };
  }
  return true;
}
function convert3(raw, change, finish) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    if (!record5(snapshot) || !change(snapshot)) return null;
    return finish(snapshot);
  } catch {
    return null;
  }
}
function upgradeV19City(raw) {
  return convert3(raw, cityToV20, upgradeV20City);
}
function upgradeV19WorldSession(raw) {
  return convert3(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside"]) && cityToV20(snapshot.city), upgradeV20WorldSession);
}
function upgradeV19NpcWorldSession(raw) {
  return convert3(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds"]) && cityToV20(snapshot.city) && npcsToV20(snapshot.npcs), upgradeV20NpcWorldSession);
}
function upgradeV19Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert3(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds", "player", "profiles"]) && cityToV20(snapshot.city) && record5(snapshot.city) && record5(snapshot.city.world) && snapshot.city.world.week === week && !(record5(snapshot.player) && record5(snapshot.player.actions) && record5(snapshot.player.actions.pending) && Object.hasOwn(snapshot.player.actions.pending, "condom")) && npcsToV20(snapshot.npcs), (next) => upgradeV20Session(next, week));
}

// packages/persistence/src/upgrade-v18.ts
var V18_RULESET = "tile-society-18";
var record6 = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function freshV19Condition() {
  const part = () => ({ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null });
  return {
    parts: { hand: part(), mouth: part(), breast: part(), vagina: part(), ass: part() },
    marks: [],
    perfume: null,
    surgeryWeek: null,
    basics: { rags: true, bra: true, panties: true }
  };
}
function cityToV19(raw) {
  if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !record6(raw.society) || raw.society.rulesetId !== V18_RULESET) return false;
  raw.society.rulesetId = V19_RULESET;
  return true;
}
function npcsToV19(raw) {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ["character", "traits", "postTileId", "life", "household", "interaction", "intent", "arc", "secret", "ntr", "body"]) || !hasWeeklyKeys(npc.ntr, ["lanes", "regulars", "sharing", "pleas", "caught", "lastView", "planned", "choice", "discovered", "confrontations", "letGo", "boundaries", "lastTier"])) return false;
    Object.assign(npc.ntr, { strayed: false });
    Object.assign(npc, { condition: freshV19Condition() });
  }
  return true;
}
function convert4(raw, change, finish) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    return record6(snapshot) && change(snapshot) ? finish(snapshot) : null;
  } catch {
    return null;
  }
}
function upgradeV18City(raw) {
  return convert4(raw, cityToV19, upgradeV19City);
}
function upgradeV18WorldSession(raw) {
  return convert4(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside"]) && cityToV19(snapshot.city), upgradeV19WorldSession);
}
function upgradeV18NpcWorldSession(raw) {
  return convert4(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds"]) && cityToV19(snapshot.city) && npcsToV19(snapshot.npcs), upgradeV19NpcWorldSession);
}
function upgradeV18Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert4(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !cityToV19(snapshot.city) || !record6(snapshot.city) || !record6(snapshot.city.world) || snapshot.city.world.week !== week) return false;
    return npcsToV19(snapshot.npcs);
  }, (next) => upgradeV19Session(next, week));
}

// packages/persistence/src/upgrade-v17.ts
var V17_RULESET = "tile-society-17";
var record7 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
function emptyV18Ntr() {
  return {
    lanes: [{ id: "strangers", live: 0, core: 0 }],
    regulars: [],
    sharing: { live: 0, core: 0 },
    pleas: 0,
    caught: 0,
    lastView: null,
    planned: null,
    choice: null,
    discovered: [],
    confrontations: [],
    letGo: false,
    boundaries: {},
    lastTier: "pure"
  };
}
function cityToV18(raw) {
  if (!record7(raw) || !record7(raw.society) || raw.society.rulesetId !== V17_RULESET) return false;
  if (!Array.isArray(raw.tiles) || raw.tiles.some((tile) => record7(tile) && record7(tile.building) && tile.building.typeId === "brothel")) return false;
  raw.society.rulesetId = "tile-society-18";
  return true;
}
function npcsToV18(raw) {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ["character", "traits", "postTileId", "life", "household", "interaction", "intent", "arc", "secret"]) || !record7(npc.life) || !record7(npc.life.history) || !record7(npc.life.history.counters)) return false;
    Object.assign(npc, { ntr: emptyV18Ntr(), body: bodyFromCounters(npc.life.history.counters) });
  }
  return true;
}
function convert5(raw, change, finish) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    return record7(snapshot) ? finish(change(snapshot)) : null;
  } catch {
    return null;
  }
}
function upgradeV17City(raw) {
  return convert5(raw, (snapshot) => cityToV18(snapshot) ? snapshot : null, upgradeV18City);
}
function upgradeV17WorldSession(raw) {
  return convert5(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside"]) && cityToV18(snapshot.city) ? snapshot : null, upgradeV18WorldSession);
}
function upgradeV17NpcWorldSession(raw) {
  return convert5(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds"]) || !cityToV18(snapshot.city) || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, upgradeV18NpcWorldSession);
}
function upgradeV17Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert5(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !cityToV18(snapshot.city) || !record7(snapshot.city) || !record7(snapshot.city.world) || snapshot.city.world.week !== week || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, (next) => upgradeV18Session(next, week));
}

// packages/persistence/src/upgrade-v16.ts
var V16_RULESET = "tile-society-16";
var record8 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
function isV16PlayerCharacter(raw) {
  return hasWeeklyKeys(raw, ["character", "profile", "purse", "needs", "actions"]) && isV20PlayerCharacter({ ...raw, road: { light: 0, dark: 0, trait: null } });
}
function cityToV17(raw) {
  if (!record8(raw) || !record8(raw.society) || raw.society.rulesetId !== V16_RULESET) return false;
  raw.society.rulesetId = V17_RULESET;
  return upgradeV17City(raw) !== null;
}
function npcsToV17(raw, city2) {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ["character", "traits", "postTileId", "life", "household", "interaction"]) || !hasWeeklyKeys(npc.interaction, ["weeksNeglected", "consentLocked", "forcedThisTerm", "orderedRest", "lastActionWeek"]) || !record8(npc.character) || typeof npc.character.id !== "string") return false;
    const interaction = { ...npc.interaction, lastRefusedWeek: null };
    if (!isNpcInteraction({ ...interaction, tsundere: false, noticed: null })) return false;
    const id4 = secretFor(city2.world.worldMetadata.worldSeed, npc.character.id), week = city2.world.week;
    npc.interaction = interaction;
    Object.assign(npc, {
      intent: null,
      arc: { stage: 0, stageWeek: week, road: null },
      secret: id4 === null ? null : { id: id4, sinceWeek: week, revealed: false, answer: null }
    });
  }
  return true;
}
function convert6(raw, change, finish) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    if (!record8(snapshot)) return null;
    return finish(change(snapshot));
  } catch {
    return null;
  }
}
function upgradeV16City(raw) {
  return convert6(raw, (snapshot) => cityToV17(snapshot) ? snapshot : null, upgradeV17City);
}
function upgradeV16WorldSession(raw) {
  return convert6(raw, (snapshot) => hasWeeklyKeys(snapshot, ["city", "outside"]) && cityToV17(snapshot.city) ? snapshot : null, upgradeV17WorldSession);
}
function upgradeV16NpcWorldSession(raw) {
  return convert6(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs"]) || !cityToV17(snapshot.city) || !npcsToV17(snapshot.npcs, snapshot.city)) return null;
    return { city: snapshot.city, outside: snapshot.outside, npcs: snapshot.npcs, bonds: [] };
  }, upgradeV17NpcWorldSession);
}
function upgradeV16Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert6(raw, (snapshot) => {
    if (!hasWeeklyKeys(snapshot, ["city", "outside", "npcs", "player", "profiles"]) || !isV16PlayerCharacter(snapshot.player) || !record8(snapshot.player) || !cityToV17(snapshot.city) || snapshot.city.world.week !== week || !npcsToV17(snapshot.npcs, snapshot.city)) return null;
    return {
      city: snapshot.city,
      outside: snapshot.outside,
      npcs: snapshot.npcs,
      bonds: [],
      player: { ...snapshot.player, road: { light: 0, dark: 0, trait: null } },
      profiles: snapshot.profiles
    };
  }, (next) => upgradeV17Session(next, week));
}

// packages/persistence/src/upgrade-v15.ts
var V15_RULESET = "tile-society-15";
var record9 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
function isV15PlayerCharacter(raw) {
  return hasWeeklyKeys(raw, ["character", "profile", "purse", "needs"]) && isV20PlayerCharacter({ ...raw, actions: createPlayerActionLog(1), road: { light: 0, dark: 0, trait: null } });
}
function cityToV16(raw) {
  if (!record9(raw) || !record9(raw.society) || raw.society.rulesetId !== V15_RULESET) return false;
  raw.society.rulesetId = V16_RULESET;
  return true;
}
function npcsToV16(raw) {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ["character", "traits", "postTileId", "life", "household"]) || !record9(npc.household) || npc.household.notice === "request") return false;
    npc.interaction = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
  }
  return true;
}
function convert7(raw, mutate, finish) {
  try {
    const snapshot = structuredClone(captureSaveData(raw));
    return record9(snapshot) && mutate(snapshot) ? finish(snapshot) : null;
  } catch {
    return null;
  }
}
function upgradeV15City(raw) {
  return convert7(raw, cityToV16, upgradeV16City);
}
function upgradeV15WorldSession(raw) {
  return convert7(raw, (snapshot) => cityToV16(snapshot.city), upgradeV16WorldSession);
}
function upgradeV15NpcWorldSession(raw) {
  return convert7(raw, (snapshot) => cityToV16(snapshot.city) && npcsToV16(snapshot.npcs), upgradeV16NpcWorldSession);
}
function upgradeV15Session(raw, week) {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert7(raw, (snapshot) => {
    const player = snapshot.player;
    if (!isV15PlayerCharacter(player) || !record9(player) || !record9(snapshot.city) || !record9(snapshot.city.world) || snapshot.city.world.week !== week || !cityToV16(snapshot.city) || !npcsToV16(snapshot.npcs)) return false;
    const needs = player.needs;
    player.actions = createPlayerActionLog(week, needs.trainingSkill !== null);
    return true;
  }, (snapshot) => upgradeV16Session(snapshot, week));
}

// packages/persistence/src/upgrade-v14.ts
var V14_RULESET = "tile-society-14";
var migrationRoomTypes = Object.entries(MANSION_CATALOG.roomTypes).flatMap(([id4, type]) => type.migrationPriority === null ? [] : [{ id: id4, type, priority: type.migrationPriority }]).sort((a, b) => a.priority - b.priority);
function record10(raw) {
  return raw !== null && typeof raw === "object" && !Array.isArray(raw) ? raw : void 0;
}
function field(raw, key) {
  return raw !== null && typeof raw === "object" ? Object.getOwnPropertyDescriptor(raw, key)?.value : void 0;
}
function savedCityRuleset(raw) {
  return field(field(field(raw, "city"), "society"), "rulesetId");
}
function savedSessionWeek(raw) {
  const week = field(field(field(raw, "city"), "world"), "week");
  return typeof week === "number" ? week : NaN;
}
function convertCity(city2) {
  const society = record10(city2.society);
  if (!society || society.rulesetId !== V14_RULESET || Object.hasOwn(society, "mansion")) return;
  const departures = record10(society.acquisition)?.departures;
  if (!Array.isArray(departures) || departures.some((row) => {
    const kind3 = record10(row)?.kind;
    return kind3 !== "sold" && kind3 !== "released";
  })) return;
  const mansion = createMansionState();
  society.mansion = mansion;
  society.rulesetId = V15_RULESET;
  return mansion;
}
function placeResidents(city2, mansion, rows) {
  if (!Array.isArray(rows) || rows.length > P7B_TRIAL.npcCap) return false;
  const residents = [];
  for (const raw of rows) {
    const npc = record10(raw), household = record10(npc?.household), id4 = record10(npc?.character)?.id;
    if (!household || typeof id4 !== "string" || !isHistoricalNpcHousehold(household)) return false;
    Object.assign(household, { room: null, role: null, training: null });
    if (household.home === MANSION_TILE_ID) residents.push({ id: id4, household });
  }
  const level2 = mansionLevel(city2);
  if (!isRoomLevel(level2) || residents.length > homeBeds(city2, MANSION_TILE_ID)) return false;
  residents.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  let next = 0;
  function fill(typeId) {
    const room = { id: "room-" + mansion.nextRoomSeq++, typeId, level: 1, furniture: [] };
    const { beds, maxSingleBeds } = MANSION_CATALOG.roomTypes[typeId];
    const extra = Math.min(maxSingleBeds, Math.max(0, residents.length - next - beds));
    if (extra) {
      const bed = Object.keys(MANSION_CATALOG.furniture).find((id4) => isMansionBedForRoom(id4, typeId));
      if (!bed) throw Error("Missing migration bed for " + typeId);
      room.furniture = Array(extra).fill(bed);
    }
    mansion.rooms.push(room);
    const end = Math.min(residents.length, next + roomBeds(room));
    while (next < end) residents[next++].household.room = room.id;
  }
  for (const { id: id4, type } of migrationRoomTypes) {
    if (type.unlockLevel > level2) continue;
    for (let count16 = 0; next < residents.length && count16 < type.maxCount[level2 - 1]; count16++) fill(id4);
  }
  return next === residents.length;
}
function convert8(raw, finish, mutate) {
  try {
    const snapshot = record10(structuredClone(captureSaveData(raw)));
    return snapshot && mutate(snapshot) ? finish(snapshot) : null;
  } catch {
    return null;
  }
}
function upgradeV14City(raw) {
  return convert8(raw, upgradeV15City, (city2) => !!convertCity(city2));
}
function upgradeV14WorldSession(raw) {
  return convert8(raw, upgradeV15WorldSession, (snapshot) => {
    const city2 = record10(snapshot.city);
    return !!city2 && !!convertCity(city2);
  });
}
function convertNpcWorld(snapshot) {
  const city2 = record10(snapshot.city);
  if (!city2) return false;
  const mansion = convertCity(city2);
  return !!mansion && placeResidents(city2, mansion, snapshot.npcs);
}
function upgradeV14NpcWorldSession(raw) {
  return convert8(raw, upgradeV15NpcWorldSession, convertNpcWorld);
}
function upgradeV14Session(raw, upgradeWeek) {
  if (!Number.isSafeInteger(upgradeWeek) || upgradeWeek < 1) return null;
  return convert8(raw, (snapshot) => upgradeV15Session(snapshot, upgradeWeek), (snapshot) => {
    const player = record10(snapshot.player);
    if (!player || Object.hasOwn(player, "needs") || !convertNpcWorld(snapshot)) return false;
    player.needs = createPlayerNeeds(upgradeWeek);
    return true;
  });
}

// packages/persistence/src/character-life-save.ts
var CHARACTER_LIFE_SAVE_FORMAT = "haven.character-life-session.save";
var INCOMPATIBLE = "Not a Character Life checkpoint of a supported version. No migration was performed.";
var OLD = "This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.";
var INVALID_STATE = "Checkpoint must contain a valid complete Character Life session in Planning.";
var fail2 = (code, message) => ({ success: false, error: { code, message } });
var tooLarge = (text6) => text6.length > TILE_SAVE_MAX_BYTES || new TextEncoder().encode(text6).byteLength > TILE_SAVE_MAX_BYTES;
function recoverV18NtrPlans(snapshot, validate) {
  const recovered = [];
  const npcs = Array.isArray(snapshot) ? snapshot : snapshot && typeof snapshot === "object" ? Object.getOwnPropertyDescriptor(snapshot, "npcs")?.value : void 0;
  if (Array.isArray(npcs)) for (const npc of npcs) {
    const ntr = npc && typeof npc === "object" ? Object.getOwnPropertyDescriptor(npc, "ntr")?.value : void 0;
    if (!ntr || typeof ntr !== "object" || Array.isArray(ntr)) continue;
    const planned = Object.getOwnPropertyDescriptor(ntr, "planned")?.value;
    if (!hasWeeklyKeys(planned, ["week", "kind", "laneId", "venue", "part", "absent"]) || typeof planned.part !== "string" || !Object.hasOwn(NPC_NTR.body.parts, planned.part)) continue;
    const parts5 = planned.kind === "harassment" ? NPC_NTR.body.harassmentParts : planned.kind === "encounter" ? NPC_NTR.body.intimacyAct : null;
    if (parts5 && !isNtrEventPart(planned.kind, planned.part)) {
      planned.part = Object.keys(parts5)[0];
      recovered.push(ntr);
    }
  }
  if (!validate(snapshot)) return false;
  for (const ntr of recovered) {
    ntr.planned = null;
    ntr.choice = null;
  }
  return true;
}
function serializeCharacterLifeSave(session) {
  try {
    const snapshot = captureSaveData(session);
    const city2 = snapshot && typeof snapshot === "object" ? Object.getOwnPropertyDescriptor(snapshot, "city")?.value : void 0;
    if (city2 && typeof city2 === "object" && (!Object.hasOwn(city2, "society") || Object.getOwnPropertyDescriptor(city2, "society")?.value?.rulesetId !== SOCIETY_RULESET)) return fail2("INCOMPATIBLE_SAVE", OLD);
    if (!isCharacterLifeSessionState(snapshot)) return fail2("INVALID_SAVE_STATE", INVALID_STATE);
    const text6 = JSON.stringify({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: SOCIETY_RULESET, state: snapshot });
    if (tooLarge(text6)) return fail2("SAVE_TOO_LARGE", "Checkpoint exceeds the 1 MiB limit.");
    return { success: true, text: text6 };
  } catch {
    return fail2("SAVE_FAILED", "Could not export this checkpoint. Your game was preserved.");
  }
}
function deserializeCharacterLifeSave(text6) {
  try {
    if (typeof text6 !== "string") return fail2("INVALID_SAVE", "Choose a Character Life checkpoint JSON file.");
    if (tooLarge(text6)) return fail2("SAVE_TOO_LARGE", "Checkpoint exceeds the 1 MiB limit.");
    const value = JSON.parse(text6);
    if (!value || value.format !== CHARACTER_LIFE_SAVE_FORMAT || value.schemaVersion !== 1) {
      return fail2("INCOMPATIBLE_SAVE", INCOMPATIBLE);
    }
    const version = value.cityRulesetId;
    if (!hasWeeklyKeys(value, ["format", "schemaVersion", "cityRulesetId", "state"])) {
      return version === SOCIETY_RULESET ? fail2("INVALID_SAVE_STATE", INVALID_STATE) : fail2("INCOMPATIBLE_SAVE", version === V14_RULESET || version === V15_RULESET || version === V16_RULESET || version === V17_RULESET || version === V18_RULESET || version === V19_RULESET || version === V20_RULESET || version === V21_RULESET || version === V22_RULESET ? OLD : INCOMPATIBLE);
    }
    const state = value.state;
    if (version === V14_RULESET || version === V15_RULESET || version === V16_RULESET || version === V17_RULESET || version === V18_RULESET || version === V19_RULESET || version === V20_RULESET || version === V21_RULESET || version === V22_RULESET) {
      const upgraded = version === V14_RULESET ? upgradeV14Session(state, savedSessionWeek(state)) : version === V15_RULESET ? upgradeV15Session(state, savedSessionWeek(state)) : version === V16_RULESET ? upgradeV16Session(state, savedSessionWeek(state)) : version === V17_RULESET ? upgradeV17Session(state, savedSessionWeek(state)) : version === V18_RULESET ? upgradeV18Session(state, savedSessionWeek(state)) : version === V19_RULESET ? upgradeV19Session(state, savedSessionWeek(state)) : version === V20_RULESET ? upgradeV20Session(state, savedSessionWeek(state)) : version === V21_RULESET ? upgradeV21Session(state, savedSessionWeek(state)) : upgradeV22Session(state, savedSessionWeek(state), true);
      return upgraded ? { success: true, state: upgraded } : fail2("INCOMPATIBLE_SAVE", OLD);
    }
    if (value.cityRulesetId !== SOCIETY_RULESET) return fail2("INCOMPATIBLE_SAVE", OLD);
    const provenance = state && typeof state === "object" ? outsideProvenance(Object.getOwnPropertyDescriptor(state, "outside")?.value) : "malformed";
    if (provenance === "malformed") return fail2("INVALID_SAVE_STATE", "Checkpoint has malformed outside world provenance.");
    if (provenance === "unsupported") return fail2("INCOMPATIBLE_SAVE", "Unsupported outside world generator or scenario. No migration was performed.");
    if (!recoverV18NtrPlans(state, isCharacterLifeSessionState)) return fail2("INVALID_SAVE_STATE", INVALID_STATE);
    return { success: true, state };
  } catch {
    return fail2("INVALID_SAVE", "Could not read a valid checkpoint JSON. Your game was preserved.");
  }
}

// packages/persistence/src/upgrade-v22.ts
var V22_RULESET = "tile-society-22";
var record11 = (raw) => !!raw && typeof raw === "object" && !Array.isArray(raw);
function city(raw) {
  if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !record11(raw.society) || raw.society.rulesetId !== V22_RULESET || Object.hasOwn(raw.society, "garrison"))
    return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  raw.society.garrison = {};
  return true;
}
function upgradeV22NpcRows(raw) {
  if (!Array.isArray(raw))
    return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ["character", "traits", "postTileId", "life", "household", "interaction", "intent", "arc", "secret", "ntr", "body", "condition"]))
      return false;
    npc.postLead = npc.postTileId !== null;
  }
  return true;
}
function convert9(raw, change, valid) {
  try {
    const copy = structuredClone(captureSaveData(raw));
    return record11(copy) && change(copy) && valid(copy) ? copy : null;
  } catch {
    return null;
  }
}
function upgradeV22City(raw) {
  return convert9(raw, city, isTileTrialState);
}
function upgradeV22WorldSession(raw) {
  return convert9(raw, (copy) => hasWeeklyKeys(copy, ["city", "outside"]) && city(copy.city), isWorldSessionState);
}
function upgradeV22NpcWorldSession(raw) {
  return convert9(raw, (copy) => hasWeeklyKeys(copy, ["city", "outside", "npcs", "bonds"]) && city(copy.city) && upgradeV22NpcRows(copy.npcs), isNpcWorldSessionState);
}
function upgradeV22Session(raw, week, recover = false) {
  if (!Number.isSafeInteger(week) || week < 1)
    return null;
  return convert9(
    raw,
    (copy) => hasWeeklyKeys(copy, ["city", "outside", "npcs", "bonds", "player", "profiles"]) && record11(copy.city) && record11(copy.city.world) && copy.city.world.week === week && city(copy.city) && upgradeV22NpcRows(copy.npcs),
    (copy) => recover ? recoverV18NtrPlans(copy, isCharacterLifeSessionState) : isCharacterLifeSessionState(copy)
  );
}

// packages/persistence/src/world-session-save.ts
var WORLD_SESSION_SAVE_FORMAT = "haven.world-session.save";
var fail3 = (code, message) => ({ success: false, error: { code, message } });
var tooLarge2 = (text6) => text6.length > TILE_SAVE_MAX_BYTES || new TextEncoder().encode(text6).byteLength > TILE_SAVE_MAX_BYTES;
function captureSaveData(raw) {
  const ancestors = /* @__PURE__ */ new WeakSet();
  function copy(value) {
    if (value === null || ["string", "boolean", "number"].includes(typeof value)) return value;
    if (typeof value !== "object" || !value || ancestors.has(value)) throw Error("Invalid save data.");
    const array = Array.isArray(value), prototype = Object.getPrototypeOf(value);
    if (array ? prototype !== Array.prototype : prototype !== Object.prototype && prototype !== null) throw Error("Invalid save data.");
    const descriptors = Object.getOwnPropertyDescriptors(value);
    ancestors.add(value);
    try {
      if (array) {
        const length = descriptors.length?.value;
        if (!Number.isSafeInteger(length) || length < 0 || Reflect.ownKeys(descriptors).length !== length + 1) throw Error("Invalid save array.");
        const result2 = [];
        for (let i = 0; i < length; i++) {
          const entry = descriptors[String(i)];
          if (!entry?.enumerable || !("value" in entry)) throw Error("Invalid save array.");
          result2.push(copy(entry.value));
        }
        return result2;
      }
      const result = /* @__PURE__ */ Object.create(null);
      for (const key of Reflect.ownKeys(descriptors)) {
        if (typeof key !== "string") throw Error("Invalid save field.");
        const entry = descriptors[key];
        if (!entry.enumerable || !("value" in entry)) throw Error("Invalid save field.");
        result[key] = copy(entry.value);
      }
      return result;
    } finally {
      ancestors.delete(value);
    }
  }
  try {
    return copy(raw);
  } catch {
    return void 0;
  }
}
function serializeWorldSessionSave(session) {
  try {
    const snapshot = captureSaveData(session);
    const city2 = snapshot && typeof snapshot === "object" ? Object.getOwnPropertyDescriptor(snapshot, "city")?.value : void 0;
    if (city2 && typeof city2 === "object" && (!Object.hasOwn(city2, "society") || Object.getOwnPropertyDescriptor(city2, "society")?.value?.rulesetId !== SOCIETY_RULESET)) return fail3("INCOMPATIBLE_SAVE", "Unsupported city economy.");
    if (!isWorldSessionState(snapshot)) return fail3("INVALID_SAVE_STATE", "Export requires a valid world session in Planning.");
    const text6 = JSON.stringify({ format: WORLD_SESSION_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: SOCIETY_RULESET, state: snapshot });
    if (tooLarge2(text6)) return fail3("SAVE_TOO_LARGE", "Checkpoint exceeds the 1 MiB limit.");
    return { success: true, text: text6 };
  } catch {
    return fail3("SAVE_FAILED", "Could not export this checkpoint. Your game was preserved.");
  }
}
function deserializeWorldSessionSave(text6) {
  try {
    if (typeof text6 !== "string") return fail3("INVALID_SAVE", "Choose a world session checkpoint JSON file.");
    if (tooLarge2(text6)) return fail3("SAVE_TOO_LARGE", "Checkpoint exceeds the 1 MiB limit.");
    const value = JSON.parse(text6);
    if (!hasWeeklyKeys(value, ["format", "schemaVersion", "cityRulesetId", "state"]) || value.format !== WORLD_SESSION_SAVE_FORMAT || value.schemaVersion !== 1 || value.cityRulesetId !== SOCIETY_RULESET && value.cityRulesetId !== V14_RULESET && value.cityRulesetId !== V15_RULESET && value.cityRulesetId !== V16_RULESET && value.cityRulesetId !== V17_RULESET && value.cityRulesetId !== V18_RULESET && value.cityRulesetId !== V19_RULESET && value.cityRulesetId !== V20_RULESET && value.cityRulesetId !== V21_RULESET && value.cityRulesetId !== V22_RULESET) {
      return fail3("INCOMPATIBLE_SAVE", "Unsupported world checkpoint format, version or city ruleset. No migration was performed.");
    }
    const state = value.state;
    if (value.cityRulesetId === V14_RULESET || value.cityRulesetId === V15_RULESET || value.cityRulesetId === V16_RULESET || value.cityRulesetId === V17_RULESET || value.cityRulesetId === V18_RULESET || value.cityRulesetId === V19_RULESET || value.cityRulesetId === V20_RULESET || value.cityRulesetId === V21_RULESET || value.cityRulesetId === V22_RULESET) {
      const upgraded = value.cityRulesetId === V14_RULESET ? upgradeV14WorldSession(state) : value.cityRulesetId === V15_RULESET ? upgradeV15WorldSession(state) : value.cityRulesetId === V16_RULESET ? upgradeV16WorldSession(state) : value.cityRulesetId === V17_RULESET ? upgradeV17WorldSession(state) : value.cityRulesetId === V18_RULESET ? upgradeV18WorldSession(state) : value.cityRulesetId === V19_RULESET ? upgradeV19WorldSession(state) : value.cityRulesetId === V20_RULESET ? upgradeV20WorldSession(state) : value.cityRulesetId === V21_RULESET ? upgradeV21WorldSession(state) : upgradeV22WorldSession(state);
      return upgraded ? { success: true, state: upgraded } : fail3("INCOMPATIBLE_SAVE", "Unsupported city economy.");
    }
    const city2 = state && typeof state === "object" ? Object.getOwnPropertyDescriptor(state, "city")?.value : void 0;
    if (city2 && typeof city2 === "object" && (!Object.hasOwn(city2, "society") || Object.getOwnPropertyDescriptor(city2, "society")?.value?.rulesetId !== SOCIETY_RULESET)) return fail3("INCOMPATIBLE_SAVE", "Unsupported city economy.");
    const provenance = state && typeof state === "object" ? outsideProvenance(Object.getOwnPropertyDescriptor(state, "outside")?.value) : "malformed";
    if (provenance === "malformed") return fail3("INVALID_SAVE_STATE", "Checkpoint has malformed outside world provenance.");
    if (provenance === "unsupported") return fail3("INCOMPATIBLE_SAVE", "Unsupported outside world generator or scenario. No migration was performed.");
    if (!isWorldSessionState(state)) return fail3("INVALID_SAVE_STATE", "Checkpoint must contain a valid complete world session in Planning.");
    return { success: true, state };
  } catch {
    return fail3("INVALID_SAVE", "Could not read a valid checkpoint JSON. Your game was preserved.");
  }
}

// packages/persistence/src/game-store.ts
var GAME_DB = { name: "haven", version: 1, stores: ["meta", "city", "world", "characters", "reports", "history", "items", "system"] };
function canMigrateSlot(current, markerExists) {
  return current.length === 0 && !markerExists;
}
function diffRecords(current, next) {
  const key = (r) => JSON.stringify([r.table, r.id]);
  const old = new Map(current.map((r) => [key(r), r]));
  const put = [];
  let unchanged = 0;
  for (const r of next) {
    const previous = old.get(key(r));
    if (previous && JSON.stringify(previous) === JSON.stringify(r)) unchanged++;
    else put.push(r);
    old.delete(key(r));
  }
  return { put, remove: [...old.values()].map((r) => [r.table, r.id]), unchanged };
}

// packages/persistence/src/session-records.ts
var StoreRecordError = class extends Error {
  constructor(ref) {
    super(`Invalid store record: ${ref}`);
    this.ref = ref;
    this.name = "StoreRecordError";
  }
};
var count14 = (n) => Number.isSafeInteger(n) && n >= 0;
var historicalSocietyRuleset = /^tile-society-(0[1-9]|1[0-4])$/;
var historicalNpcLifeRuleset = /^tile-society-1[0-4]$/;
var historicalHouseholdRuleset = /^tile-society-1[234]$/;
function isStoredCity(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["world", "revision", "phase", "tiles", "happiness", "goodsStock", "society"]) || !raw.society || typeof raw.society !== "object") return false;
    const ruleset = Object.getOwnPropertyDescriptor(raw.society, "rulesetId")?.value;
    if (ruleset === SOCIETY_RULESET) return isTileTrialState(raw);
    if (ruleset === V15_RULESET) return upgradeV15City(raw) !== null;
    if (ruleset === V16_RULESET) return upgradeV16City(raw) !== null;
    if (ruleset === V17_RULESET) return upgradeV17City(raw) !== null;
    if (ruleset === V18_RULESET) return upgradeV18City(raw) !== null;
    if (ruleset === V19_RULESET) return upgradeV19City(raw) !== null;
    if (ruleset === V20_RULESET) return upgradeV20City(raw) !== null;
    if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;
    if (ruleset === V22_RULESET) return upgradeV22City(raw) !== null;
    const version = typeof ruleset === "string" ? historicalSocietyRuleset.exec(ruleset) : null;
    if (!version || !isCanonicalGameState(raw.world) || !raw.world.activeSettlementId || !count14(raw.revision) || !["planning", "report"].includes(raw.phase) || typeof raw.happiness !== "number" || !Number.isFinite(raw.happiness) || raw.happiness < 0 || raw.happiness > 100 || !hasWeeklyKeys(raw.goodsStock, ["rulesetId", "amountMilli"]) || raw.goodsStock.rulesetId !== GOODS_STOCK_RULESET || !count14(raw.goodsStock.amountMilli)) return false;
    const v = Number(version[1]);
    const keys2 = v >= 7 ? ["rulesetId", "standing", "laws", "crisis", "pendingCard", "order", "classes", "satisfaction", "desperation", "tension", "debtPressure", "corruption", "luxuryStockMilli", "training", "wallRing", "stocksMilli", "outside", "research"] : ["rulesetId", "classes", "satisfaction", "desperation", "tension", "debtPressure", "corruption", "luxuryStockMilli", "training", "wallRing"];
    if (v < 7) {
      if (v >= 2) keys2.push("stocksMilli", "outside", "research");
      if (v >= 3) keys2.push("order");
      if (v >= 4) keys2.push("crisis", "pendingCard");
      if (v >= 5) keys2.push("standing");
      if (v >= 6) keys2.push("laws");
    }
    if (v >= 8) keys2.push("items");
    if (v >= 13) keys2.push("acquisition");
    if (v === 14) keys2.push("difficulty");
    if (!hasWeeklyKeys(raw.society, keys2)) return false;
    const defaults = createSocietyState().society;
    const validation = { ...defaults, ...raw.society, rulesetId: SOCIETY_RULESET };
    if (v >= 8) validation.items = withDrugShelf(raw.society.items);
    if (v === 2) {
      const research = raw.society.research;
      if (!hasWeeklyKeys(research, ["topic", "progressMilli", "paid", "completed"]) || !hasWeeklyKeys(research.progressMilli, ["deep-mining"])) return false;
      validation.research = { ...research, progressMilli: { ...defaults.research.progressMilli, ...research.progressMilli } };
    }
    if (v === 4) {
      const crisis = raw.society.crisis;
      if (!hasWeeklyKeys(crisis, ["stage", "weeksInStage", "hungerStreak", "calmStreak", "promise", "lastChoice"])) return false;
      validation.crisis = { fallCause: null, ...crisis };
    }
    if (!isSocietyState(validation) || validation.acquisition.departures.some((entry) => entry.kind === "died")) return false;
    const tiles = raw.tiles;
    if (!Array.isArray(tiles) || Object.getPrototypeOf(tiles) !== Array.prototype || Reflect.ownKeys(tiles).length !== tiles.length + 1) return false;
    const ids3 = /* @__PURE__ */ new Set();
    for (let i = 0; i < tiles.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(tiles, String(i));
      if (!entry?.enumerable || !("value" in entry)) return false;
      const tile = entry.value;
      if (!hasWeeklyKeys(tile, ["id", "terrain", "building"]) || typeof tile.id !== "string" || !tile.id.trim() || ids3.has(tile.id) || typeof tile.terrain !== "string" || !tile.terrain.trim()) return false;
      ids3.add(tile.id);
      const b = tile.building;
      if (b !== null && (!hasWeeklyKeys(b, ["typeId", "level", "workers", "enabled"]) || typeof b.typeId !== "string" || !b.typeId.trim() || !count14(b.level) || b.level < 1 || !count14(b.workers) || typeof b.enabled !== "boolean")) return false;
    }
    return true;
  } catch {
    return false;
  }
}
function withDrugShelf(raw) {
  if (!isV19Items(raw)) return null;
  const { workshops, ...rest } = raw;
  return { ...rest, drugShelf: [], ...Object.hasOwn(raw, "workshops") ? { workshops } : {} };
}
var usesDetachedItems = (ruleset) => ruleset === SOCIETY_RULESET || ruleset === V14_RULESET || ruleset === V15_RULESET || ruleset === V16_RULESET || ruleset === V17_RULESET || ruleset === V18_RULESET || ruleset === V19_RULESET || ruleset === V20_RULESET || ruleset === V21_RULESET || ruleset === V22_RULESET;
function sessionToRecords(slotId, session) {
  const record13 = (table, id4, value) => ({ slotId, id: id4, table, schemaVersion: 1, value });
  const profile = (id4) => ({ profile: session.profiles.find((p) => p.id === id4), profileOrder: session.profiles.findIndex((p) => p.id === id4) });
  const city2 = structuredClone(session.city), itemRecords = [];
  if (city2.society && usesDetachedItems(city2.society.rulesetId)) {
    const items = city2.society.items;
    const add3 = (item, place) => itemRecords.push(record13("items", `item:${item.id}`, { defId: item.defId, place }));
    for (const item of items.inventory) add3(item, "inventory");
    for (const item of items.consumables) add3(item, "consumables");
    for (const { item, expiresWeek } of items.storage) add3(item, `storage:${expiresWeek}`);
    for (const [characterId, worn] of Object.entries(items.equipped)) for (const [slot, item] of Object.entries(worn)) add3(item, `equipped:${characterId}:${slot}`);
    for (const [tileId, workshop] of Object.entries(items.workshops ?? {})) {
      workshop.orders.forEach((order, index) => {
        for (const item of order.items) add3(item, `order:${tileId}:${index}`);
        order.items = [];
      });
      workshop.ready.forEach((output, index) => {
        if ("item" in output) {
          add3(output.item, `ready:${tileId}:${index}`);
          output.item = null;
        }
      });
    }
    const { inventory, consumables, storage, equipped, ...rest } = items;
    city2.society.items = rest;
    itemRecords.sort((a, b) => Number(a.id.slice(5)) - Number(b.id.slice(5)));
  }
  return structuredClone([
    record13("meta", "session", { saveFormat: CHARACTER_LIFE_SAVE_FORMAT, rulesetId: session.city.society?.rulesetId, revision: session.city.revision, phase: session.city.phase }),
    record13("city", "city", city2),
    record13("world", "outside", session.outside),
    ...session.city.society?.rulesetId === SOCIETY_RULESET || session.city.society?.rulesetId === V17_RULESET || session.city.society?.rulesetId === V18_RULESET || session.city.society?.rulesetId === V19_RULESET || session.city.society?.rulesetId === V20_RULESET || session.city.society?.rulesetId === V21_RULESET || session.city.society?.rulesetId === V22_RULESET ? [record13("world", "bonds", session.bonds)] : [],
    record13("characters", session.player.character.id, { kind: "player", player: session.player, profile: session.player.profile }),
    ...session.npcs.map((npc, order) => record13("characters", npc.character.id, { kind: "npc", npc, order, ...profile(npc.character.id) })),
    ...itemRecords
  ]);
}
function recordsToSession(records) {
  const bad2 = (r) => {
    throw new StoreRecordError(`${r.table}:${r.id}`);
  };
  const seen = /* @__PURE__ */ new Set();
  for (const r of records) {
    const k = `${r.table}:${r.id}`;
    if (r.schemaVersion !== 1 || seen.has(k)) bad2(r);
    seen.add(k);
  }
  const get = (table, id4) => {
    const r = records.find((r2) => r2.table === table && r2.id === id4);
    if (!r || !r.value || typeof r.value !== "object") throw new StoreRecordError(`${table}:${id4}`);
    return r.value;
  };
  const meta = get("meta", "session");
  if (!hasWeeklyKeys(meta, ["saveFormat", "rulesetId", "revision", "phase"]) || meta.saveFormat !== CHARACTER_LIFE_SAVE_FORMAT || typeof meta.rulesetId !== "string" || !count14(meta.revision) || !["planning", "report"].includes(meta.phase)) throw new StoreRecordError("meta:session");
  if ((meta.rulesetId === V14_RULESET || meta.rulesetId === V15_RULESET || meta.rulesetId === V16_RULESET) && seen.has("world:bonds"))
    throw new StoreRecordError("world:bonds");
  const city2 = structuredClone(get("city", "city"));
  const storedSociety = Object.getOwnPropertyDescriptor(city2, "society")?.value;
  const storedRuleset = storedSociety && typeof storedSociety === "object" ? Object.getOwnPropertyDescriptor(storedSociety, "rulesetId")?.value : void 0;
  if (typeof storedRuleset === "string" && storedRuleset !== meta.rulesetId) throw new StoreRecordError("meta:session");
  const itemRows = records.filter((r) => r.table === "items");
  const storedItems = storedSociety && typeof storedSociety === "object" ? Object.getOwnPropertyDescriptor(storedSociety, "items")?.value : void 0;
  const hasShelf = meta.rulesetId === SOCIETY_RULESET || meta.rulesetId === V20_RULESET || meta.rulesetId === V21_RULESET || meta.rulesetId === V22_RULESET, itemKeys = ["nextItemId", "materials", "market", "goals", ...hasShelf ? ["drugShelf"] : []];
  const detachedItems = hasWeeklyKeys(storedItems, itemKeys) || hasWeeklyKeys(storedItems, [...itemKeys, "workshops"]);
  if (usesDetachedItems(meta.rulesetId) || historicalNpcLifeRuleset.test(meta.rulesetId) && detachedItems) {
    const society = Object.getOwnPropertyDescriptor(city2, "society")?.value;
    if (!society || typeof society !== "object" || !detachedItems) throw new StoreRecordError("city:city");
    const rest = storedItems;
    const items = { nextItemId: rest.nextItemId, inventory: [], consumables: [], materials: rest.materials, storage: [], equipped: {}, market: rest.market, goals: rest.goals, drugShelf: hasShelf ? rest.drugShelf : [] };
    if (Object.hasOwn(rest, "workshops")) {
      const workshops = rest.workshops;
      const dense = (v) => Array.isArray(v) && Object.getPrototypeOf(v) === Array.prototype && Reflect.ownKeys(v).length === v.length + 1 && Array.from({ length: v.length }, (_, i) => Object.getOwnPropertyDescriptor(v, String(i))).every((d) => d?.enumerable && "value" in d);
      if (!workshops || typeof workshops !== "object" || !hasWeeklyKeys(workshops, Object.keys(workshops))) throw new StoreRecordError("city:city");
      for (const workshop of Object.values(workshops)) {
        if (!hasWeeklyKeys(workshop, ["orders", "ready"]) || !dense(workshop.orders) || !dense(workshop.ready)) throw new StoreRecordError("city:city");
        for (const order of workshop.orders) if (!hasWeeklyKeys(order, ["recipeId", "items", "materials", "feeMilli"]) || !dense(order.items) || order.items.length) throw new StoreRecordError("city:city");
        for (const output of workshop.ready) if (!(hasWeeklyKeys(output, ["item"]) && output.item === null) && !hasWeeklyKeys(output, ["material", "count"])) throw new StoreRecordError("city:city");
      }
      items.workshops = workshops;
    }
    const characterIds = records.filter((r) => r.table === "characters").map((r) => r.id);
    const place = (r) => {
      const value = r.value;
      if (!/^item:[1-9]\d*$/.test(r.id) || !Number.isSafeInteger(Number(r.id.slice(5))) || !hasWeeklyKeys(value, ["defId", "place"]) || typeof value.defId !== "string" || !Object.hasOwn(ITEM_CATALOG, value.defId) || typeof value.place !== "string") bad2(r);
      const v = value, item = { id: Number(r.id.slice(5)), defId: v.defId };
      if (items.workshops && (item.id >= items.nextItemId || !isWearable(ITEM_CATALOG[item.defId]) && ITEM_CATALOG[item.defId].category !== "consumable")) bad2(r);
      if (v.place === "inventory") items.inventory.push(item);
      else if (v.place === "consumables") items.consumables.push(item);
      else if (/^storage:[1-9]\d*$/.test(v.place)) items.storage.push({ item, expiresWeek: Number(v.place.slice(8)) });
      else if (v.place.startsWith("order:") || v.place.startsWith("ready:")) {
        const match = /^(order|ready):(.+):(0|[1-9]\d*)$/.exec(v.place);
        if (!match || !Number.isSafeInteger(Number(match[3])) || !items.workshops || !Object.hasOwn(items.workshops, match[2])) bad2(r);
        const [, place2, tileId, indexText] = match, index = Number(indexText), workshop = items.workshops[tileId];
        if (place2 === "order") {
          const order = workshop.orders[index], recipe = order && Object.hasOwn(RECIPES, order.recipeId) ? RECIPES[order.recipeId] : void 0;
          if (!order || order.items.length || !recipe?.inputs.some((i) => i.defId === item.defId && ITEM_CATALOG[i.defId].category !== "material")) bad2(r);
          order.items.push(item);
        } else {
          const output = workshop.ready[index];
          if (!output || !("item" in output) || output.item !== null) bad2(r);
          workshop.ready[index] = { item };
        }
      } else {
        const match = /^equipped:(.+):([^:]+)$/.exec(v.place);
        if (!match || !characterIds.includes(match[1]) || !isOpenItemSlot(match[2])) bad2(r);
        const [, characterId, slot] = match;
        const worn = Object.hasOwn(items.equipped, characterId) ? items.equipped[characterId] : {};
        Object.defineProperty(items.equipped, characterId, { value: worn, enumerable: true, writable: true, configurable: true });
        if (Object.hasOwn(worn, slot)) bad2(r);
        Object.assign(worn, { [slot]: item });
      }
    };
    const rows = [...itemRows].sort((a, b) => Number(a.id.slice(5)) - Number(b.id.slice(5)));
    let whole2 = true;
    try {
      rows.forEach(place);
      whole2 = !!items.workshops || isItemsState(items, characterIds);
    } catch (error2) {
      if (items.workshops) throw error2;
      whole2 = false;
    }
    if (!whole2) {
      Object.assign(items, { inventory: [], consumables: [], storage: [], equipped: {} });
      for (const r of rows) {
        place(r);
        if (!isItemsState(items, characterIds)) bad2(r);
      }
    }
    if ((!whole2 || items.workshops) && !isItemsState(items, characterIds)) throw new StoreRecordError("city:city");
    if (!hasShelf) delete items.drugShelf;
    society.items = items;
  } else if (itemRows.length) bad2(itemRows[0]);
  const current = meta.rulesetId === SOCIETY_RULESET;
  const v14 = meta.rulesetId === V14_RULESET;
  const v15 = meta.rulesetId === V15_RULESET;
  const v16 = meta.rulesetId === V16_RULESET;
  const v17 = meta.rulesetId === V17_RULESET;
  const v18 = meta.rulesetId === V18_RULESET;
  const v19 = meta.rulesetId === V19_RULESET;
  const v20 = meta.rulesetId === V20_RULESET;
  const v21 = meta.rulesetId === V21_RULESET;
  const v22 = meta.rulesetId === V22_RULESET;
  if (!isStoredCity(city2)) throw new StoreRecordError("city:city");
  if (meta.rulesetId !== city2.society?.rulesetId || meta.revision !== city2.revision || meta.phase !== city2.phase) throw new StoreRecordError("meta:session");
  if (v22) {
    const upgraded = upgradeV22City(city2);
    if (!upgraded) throw new StoreRecordError("city:city");
    Object.assign(city2, upgraded);
  }
  const outside2 = get("world", "outside");
  if (!isWorldSessionState({ city: createSocietyState(), outside: outside2 })) throw new StoreRecordError("world:outside");
  const modern = current || v22;
  const npcIndex = modern ? createNpcValidationIndex(city2) : void 0;
  const oldPosts = /* @__PURE__ */ new Set();
  let player;
  const npcs = [], profiles = [];
  const validPlayer = current || v22 ? isPlayerCharacter : v21 ? isV21PlayerCharacter : v20 || v19 || v18 || v17 ? isV20PlayerCharacter : v16 ? isV16PlayerCharacter : v15 ? isV15PlayerCharacter : (raw) => isHistoricalPlayerCharacter(raw, v14);
  for (const r of records.filter((r2) => r2.table === "characters")) {
    try {
      const v = r.value;
      if (!v || !v.profile || v.profile.id !== r.id) bad2(r);
      if (v.kind === "player") {
        if (player || !validPlayer(v.player) || v.player.character.id !== r.id || !isCharacterProfile(v.profile, v.player.character)) bad2(r);
        player = v.player;
      } else if (v.kind === "npc") {
        const npc = current || v22 || v21 || v20 || v19 || v18 ? captureSaveData(v.npc) : v.npc;
        if (v22 && !upgradeV22NpcRows([npc])) bad2(r);
        const candidate = modern ? [npc] : [...npcs.map((n) => n.npc), npc];
        const validNpcList2 = modern ? recoverV18NtrPlans(candidate, (raw) => Array.isArray(raw) && raw.every((npc2) => isWorldNpcRecord(npc2, city2, npcIndex))) : v21 ? upgradeV21NpcWorldSession({ city: city2, outside: outside2, npcs: candidate, bonds: [] }) !== null : v20 ? upgradeV20NpcWorldSession({ city: city2, outside: outside2, npcs: candidate, bonds: [] }) !== null : v19 ? upgradeV19NpcWorldSession({ city: city2, outside: outside2, npcs: candidate, bonds: [] }) !== null : v18 ? upgradeV18NpcWorldSession({ city: city2, outside: outside2, npcs: candidate, bonds: [] }) !== null : v17 ? upgradeV17NpcWorldSession({ city: city2, outside: outside2, npcs: candidate, bonds: [] }) !== null : v16 ? upgradeV16NpcWorldSession({ city: city2, outside: outside2, npcs: candidate }) !== null : v15 ? upgradeV15NpcWorldSession({ city: city2, outside: outside2, npcs: candidate }) !== null : historicalHouseholdRuleset.test(meta.rulesetId) ? isHistoricalHouseholdNpcList(candidate, city2) : historicalSocietyRuleset.test(meta.rulesetId) && isHistoricalNpcList(candidate, city2, historicalNpcLifeRuleset.test(meta.rulesetId));
        if (!validNpcList2 || npc.character.id !== r.id || !isCharacterProfile(v.profile, npc.character) || !Number.isInteger(v.order) || v.order < 0 || !Number.isInteger(v.profileOrder) || v.profileOrder < 0) bad2(r);
        if (v22 && npc.postTileId !== null) {
          if (oldPosts.has(npc.postTileId)) bad2(r);
          oldPosts.add(npc.postTileId);
        }
        npcs.push({ npc, order: v.order });
      } else bad2(r);
      if (v.kind === "npc") profiles.push({ profile: v.profile, order: v.profileOrder });
    } catch (error2) {
      if (modern) {
        const earlier = firstInvalidWorldNpcId(npcs.map((entry) => entry.npc), city2, npcIndex, false);
        if (earlier) throw new StoreRecordError("characters:" + earlier);
      }
      throw error2;
    }
  }
  const recordOrder = npcs.map((entry) => entry.npc);
  const roster = npcs.sort((a, b) => a.order - b.order).map((v) => v.npc);
  if (modern && !isWorldNpcList(roster, city2, npcIndex)) {
    const id4 = firstInvalidWorldNpcId(recordOrder, city2, npcIndex) ?? "npc";
    throw new StoreRecordError("characters:" + id4);
  }
  if (!player) throw new StoreRecordError("characters:player");
  if (modern && city2.phase === "planning") {
    if (!isAcquisitionReplay(city2) || !hasAcquisitionRosterProof(city2, npcs.map((entry) => entry.npc))) {
      throw new StoreRecordError("city:city");
    }
  }
  const readBonds = () => {
    try {
      const valid = (value2) => isNpcBondList(value2, roster) && value2.every((bond) => bond.since <= city2.world.week);
      const value = get("world", "bonds");
      if (!valid(value)) throw new StoreRecordError("world:bonds");
      const detached = structuredClone(value);
      if (!valid(detached)) throw new StoreRecordError("world:bonds");
      return detached;
    } catch {
      throw new StoreRecordError("world:bonds");
    }
  };
  const state = {
    city: city2,
    outside: outside2,
    npcs: roster,
    ...current || v22 || v21 || v20 || v19 || v18 || v17 ? { bonds: readBonds() } : {},
    player,
    profiles: profiles.sort((a, b) => a.order - b.order).map((v) => v.profile)
  };
  if (v14 || v15 || v16 || v17 || v18 || v19 || v20 || v21) {
    const upgraded = v14 ? upgradeV14Session(state, city2.world.week) : v15 ? upgradeV15Session(state, city2.world.week) : v16 ? upgradeV16Session(state, city2.world.week) : v17 ? upgradeV17Session(state, city2.world.week) : v18 ? upgradeV18Session(state, city2.world.week) : v19 ? upgradeV19Session(state, city2.world.week) : v20 ? upgradeV20Session(state, city2.world.week) : upgradeV21Session(state, city2.world.week);
    if (!upgraded) throw new StoreRecordError("city:city");
    return upgraded;
  }
  if (modern && (!isWanderState(player.wander, { city: city2, npcs: roster }) || !hasWanderLogProof(player.wander, { city: city2, npcs: roster, actions: player.actions }) || !isClueScene(player.scene, { city: city2, npcs: roster }) || !isLipPrints(player.prints, city2.world.week, [.../* @__PURE__ */ new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])]))) throw new StoreRecordError("characters:player");
  const condom = v22 ? player.actions.pending?.condom : void 0;
  if (v22 && (!isWorldSessionState({ city: city2, outside: outside2 }) || !validTrainingCount(city2, roster, player.needs.trainingSkill) || condom !== void 0 && condom >= (city2.society?.items.nextItemId ?? 1) || !roster.every((npc, i) => npc.character.age <= CHARACTER_LIMITS.ageMax && isCharacterProfile(state.profiles[i], npc.character)))) throw new StoreRecordError("city:city");
  return structuredClone(state);
}
function isHistoricalNpcList(raw, city2, hasLife) {
  try {
    if (!Array.isArray(raw) || Object.getPrototypeOf(raw) !== Array.prototype || Reflect.ownKeys(raw).length !== raw.length + 1) return false;
    const slots = managerSlotTileIds(city2), traitIds = WORLD_TRAITS.map((t) => t.id);
    const ids3 = /* @__PURE__ */ new Set(), posts = /* @__PURE__ */ new Set();
    for (let i = 0; i < raw.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(raw, String(i));
      if (!entry?.enumerable || !("value" in entry)) return false;
      const npc = entry.value;
      const keys2 = hasLife ? ["character", "traits", "postTileId", "life"] : ["character", "traits", "postTileId"];
      if (!hasWeeklyKeys(npc, keys2)) return false;
      const c = npc.character, traits = npc.traits;
      if (!isNamedCharacterRecord(c) || ids3.has(c.id) || !Array.isArray(traits) || Object.getPrototypeOf(traits) !== Array.prototype || Reflect.ownKeys(traits).length !== traits.length + 1) return false;
      if (hasLife && (!isNpcLife(npc.life) || c.gender !== "female" || c.age < 18 || npcAge(npc.life, city2.world.week) < 18)) return false;
      const seenTraits = /* @__PURE__ */ new Set();
      for (let j = 0; j < traits.length; j++) {
        const trait = Object.getOwnPropertyDescriptor(traits, String(j));
        if (!trait?.enumerable || !("value" in trait) || typeof trait.value !== "string" || !traitIds.includes(trait.value) || seenTraits.has(trait.value)) return false;
        seenTraits.add(trait.value);
      }
      const post = npc.postTileId;
      if (post !== null && (typeof post !== "string" || !slots.includes(post) || posts.has(post))) return false;
      ids3.add(c.id);
      if (post !== null) posts.add(post);
    }
    return true;
  } catch {
    return false;
  }
}

// packages/persistence/src/memory-store.ts
function createMemoryGameStore(opts = {}) {
  const data2 = /* @__PURE__ */ new Map();
  const key = (r) => JSON.stringify([r.slotId, r.table, r.id]);
  const rows = () => [...data2.values()].map((s) => JSON.parse(s));
  return {
    async read(slotId) {
      const found = rows().filter((r) => r.slotId === slotId && r.table !== "system");
      return found.length ? found : null;
    },
    async replaceSlot(slotId, next, extra = []) {
      if (opts.failWrites) throw Error("Write aborted");
      if (next.some((r) => r.slotId !== slotId || r.table === "system") || extra.some((r) => r.table !== "system")) throw Error("Invalid slot records");
      const diff = diffRecords(rows().filter((r) => r.slotId === slotId && r.table !== "system"), next);
      const copy = new Map(data2);
      for (const [table, id4] of diff.remove) copy.delete(JSON.stringify([slotId, table, id4]));
      for (const r of [...diff.put, ...extra]) copy.set(key(r), JSON.stringify(r));
      data2.clear();
      for (const [k, v] of copy) data2.set(k, v);
      return { put: diff.put.length, deleted: diff.remove.length, unchanged: diff.unchanged };
    },
    async migrateSlot(slotId, candidate, marker) {
      if (candidate !== null && candidate.some((r) => r.slotId !== slotId || r.table === "system") || marker.table !== "system") throw Error("Invalid slot records");
      const current = rows().filter((r) => r.slotId === slotId && r.table !== "system");
      if (!canMigrateSlot(current, data2.has(key(marker)))) return current.length ? current : null;
      if (opts.failWrites) throw Error("Write aborted");
      const pending2 = (candidate ?? []).map((r) => [key(r), JSON.stringify(r)]);
      const encodedMarker = JSON.stringify(marker);
      for (const [id4, value] of pending2) data2.set(id4, value);
      data2.set(key(marker), encodedMarker);
      const result = rows().filter((r) => r.slotId === slotId && r.table !== "system");
      return result.length ? result : null;
    },
    async clear(slotId) {
      if (opts.failWrites) throw Error("Write aborted");
      for (const r of rows()) if (r.slotId === slotId && r.table !== "system") data2.delete(key(r));
    },
    async getSystem(id4) {
      return rows().find((r) => r.table === "system" && r.slotId === "_" && r.id === id4) ?? null;
    }
  };
}

// packages/simulation/src/society-week.ts
var groups3 = ["makers", "luminaries", "merchants"];
var citizens = ["free", ...groups3];
var ids2 = [...citizens, "bound"];
var SOCIETY_WEEK_TRIAL = Object.freeze({
  foodBound: 20,
  foodFree: 40,
  foodCommon: 40,
  foodElite: 60,
  goodsBound: 0,
  goodsFree: 10,
  goodsCommon: 20,
  goodsElite: 40,
  luxuryElite: 50,
  tavernL1: 2,
  tavernL2: 3,
  hospitalL1: 1,
  hospitalL2: 2,
  overcrowding: 5,
  luxuryShortage: 4,
  corruptionStep: 2,
  corruptionBase: 30,
  corruptionSlum: 10,
  light: 40,
  dark: 60,
  trainingPerLevel: 2,
  trainingGoldMilli: 1e3,
  debtUnemployment: 20,
  debtScarcity: 10,
  debtTax: 2,
  debtOvercrowding: 5,
  debtRecovery: 5,
  debtThreshold: 50,
  debtDivisor: 50,
  debtRelief: 20,
  desperationShortage: 12,
  desperationOvercrowding: 5,
  desperationDark: 3,
  desperationLight: 2,
  desperationRecovery: 3,
  tensionShortage: 6,
  tensionDesperationDivisor: 20,
  tensionDecay: 2,
  eliteArrivalsMax: 1,
  eliteLuxuryMinimumBps: 5e3
});
var T = SOCIETY_WEEK_TRIAL;
var integer4 = (n) => {
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Society needs safe nonnegative integers.");
  return BigInt(n);
};
var safe2 = (n) => {
  if (n < 0n || n > BigInt(Number.MAX_SAFE_INTEGER)) throw Error("Society arithmetic overflow.");
  return Number(n);
};
var add = (a, b) => safe2(integer4(a) + integer4(b));
var product = (a, b) => safe2(integer4(a) * integer4(b));
var sum = (values) => safe2(values.reduce((n, v) => n + integer4(v), 0n));
var ratio = (supply, demand) => demand === 0 ? 1e4 : safe2(integer4(supply) * 10000n / integer4(demand));
var record12 = (fn) => Object.fromEntries(ids2.map((id4) => [id4, fn(id4)]));
function societyCounts(s) {
  return { free: s.classes.free, makers: add(s.classes.makers.common, s.classes.makers.elite), luminaries: add(s.classes.luminaries.common, s.classes.luminaries.elite), merchants: add(s.classes.merchants.common, s.classes.merchants.elite), bound: sum(Object.values(s.classes.bound)) };
}
function societyWorkforce(s) {
  const counts = societyCounts(s);
  return record12((id4) => Math.floor((id4 === "free" || id4 === "bound" ? counts[id4] : s.classes[id4].common) / 10));
}
function allocateRequirements(input) {
  const s = input.society, counts = societyCounts(s);
  const foodDemand = record12(() => 0), goodsDemand = record12(() => 0), food = record12(() => 0), goods = record12(() => 0);
  let foodLeft = safe2(integer4(input.foodAvailableMilli)), goodsLeft = safe2(integer4(input.goodsServableMilli));
  let luxuryLeft = add(s.luxuryStockMilli, input.luxuryImportedMilli);
  const luxuryBefore = luxuryLeft;
  const luxury = record12(() => null);
  function fill(id4, count16, foodRate, goodsRate) {
    const fd = product(count16, foodRate), gd = product(count16, goodsRate);
    foodDemand[id4] = add(foodDemand[id4], fd);
    goodsDemand[id4] = add(goodsDemand[id4], gd);
    const f = Math.min(foodLeft, fd), g = Math.min(goodsLeft, gd);
    food[id4] = add(food[id4], f);
    goods[id4] = add(goods[id4], g);
    foodLeft -= f;
    goodsLeft -= g;
  }
  for (const id4 of groups3) {
    fill(id4, s.classes[id4].elite, T.foodElite, T.goodsElite);
    const demand = product(s.classes[id4].elite, T.luxuryElite), consumed = Math.min(demand, luxuryLeft);
    luxuryLeft -= consumed;
    if (demand > 0) luxury[id4] = ratio(consumed, demand);
  }
  for (const id4 of groups3) fill(id4, s.classes[id4].common, T.foodCommon, T.goodsCommon);
  fill("free", counts.free, T.foodFree, T.goodsFree);
  fill("bound", counts.bound, T.foodBound, T.goodsBound);
  return {
    perClass: record12((id4) => ({ foodBps: ratio(food[id4], foodDemand[id4]), goodsBps: ratio(goods[id4], goodsDemand[id4]), luxuryBps: luxury[id4] })),
    foodConsumedMilli: input.foodAvailableMilli - foodLeft,
    goodsConsumedMilli: input.goodsServableMilli - goodsLeft,
    luxuryConsumedMilli: luxuryBefore - luxuryLeft,
    luxuryAfterMilli: luxuryLeft
  };
}
var clamp3 = (n) => Math.max(0, Math.min(100, Math.round(n)));
var levelBonus = (levels, one, two) => sum(levels.map((level2) => {
  if (level2 !== 1 && level2 !== 2) throw Error("Invalid society facility level.");
  return level2 === 1 ? one : two;
}));
function resolveSatisfaction(before, alloc, facilities, classes3) {
  const counts = societyCounts({ classes: classes3 });
  const tavern = levelBonus(facilities.tavernLevels, T.tavernL1, T.tavernL2), hospital = levelBonus(facilities.hospitalLevels, T.hospitalL1, T.hospitalL2);
  return record12((id4) => {
    if (counts[id4] === 0) return before[id4];
    const a = alloc[id4];
    let score2 = before[id4];
    if (a.foodBps < 1e4) score2 -= 12 * (1e4 - a.foodBps) / 1e4;
    else if (score2 < 80) score2 = Math.min(80, score2 + 4);
    score2 = Math.round(Math.max(0, Math.min(100, score2 + 2 * a.goodsBps / 1e4)) * 100) / 100;
    if (id4 !== "free" && id4 !== "bound" && a.luxuryBps !== null) {
      score2 -= safe2(integer4(T.luxuryShortage) * integer4(1e4 - a.luxuryBps) * integer4(classes3[id4].elite) / (10000n * integer4(counts[id4])));
    }
    if (id4 !== "bound") {
      if ((id4 === "free" || id4 === "makers") && a.foodBps === 1e4) score2 += tavern;
      score2 += hospital;
    }
    const housed = id4 === "free" || id4 === "bound" ? counts[id4] : classes3[id4].common;
    if (housed > facilities.housing[id4]) score2 -= T.overcrowding;
    return clamp3(score2);
  });
}
function cityHappiness(values, counts, previous) {
  const population = citizens.reduce((n, id4) => n + integer4(counts[id4]), 0n);
  if (population === 0n) return previous;
  const weighted2 = citizens.reduce((n, id4) => n + integer4(counts[id4]) * integer4(values[id4]), 0n);
  return Number((weighted2 * 200n + population) / (population * 2n)) / 100;
}
function distributeArrivals(budget2, counts, housing, foodBps) {
  const room = Object.fromEntries(citizens.map((id4) => [id4, foodBps[id4] === 1e4 ? Math.max(0, housing[id4] - counts[id4]) : 0]));
  const total = citizens.reduce((n, id4) => n + integer4(room[id4]), 0n);
  const amount = integer4(budget2) < total ? integer4(budget2) : total;
  const result = Object.fromEntries(citizens.map((id4) => [id4, total === 0n ? 0 : safe2(amount * integer4(room[id4]) / total)]));
  let remainder = safe2(amount) - sum(Object.values(result));
  for (const id4 of citizens) {
    if (remainder > 0 && result[id4] < room[id4]) {
      result[id4]++;
      remainder--;
    }
  }
  return result;
}
function eliteArrival(s, housing, luxuryBps) {
  if (sum(groups3.map((id4) => s.classes[id4].elite)) >= housing.elite || luxuryBps < T.eliteLuxuryMinimumBps) return null;
  return s.corruption < T.light ? "luminaries" : s.corruption > T.dark ? "makers" : "merchants";
}
function resolveTraining(before, f, gold) {
  const society = structuredClone(before), target = society.training.target, notes = [];
  if (target === null) return { society, trained: 0, goldSpentMilli: 0, notes };
  const capacity = Math.min(society.classes.free, product(f.academyLevels, T.trainingPerLevel));
  const room = Math.max(0, f.housing[target] - society.classes[target].common);
  const affordable = safe2(integer4(gold) / integer4(T.trainingGoldMilli));
  const trained = Math.min(capacity, room, affordable);
  if (room < capacity) notes.push("training-no-housing");
  if (affordable < Math.min(capacity, room)) notes.push("training-no-gold");
  society.classes.free -= trained;
  society.classes[target].common = add(society.classes[target].common, trained);
  return { society, trained, goldSpentMilli: product(trained, T.trainingGoldMilli), notes };
}
function resolveDebt(before, alloc, f, e) {
  const society = structuredClone(before), notes = record12(() => []), enslaved = record12(() => 0);
  let room = Math.max(0, f.housing.bound - sum(Object.values(society.classes.bound)));
  for (const id4 of citizens) {
    const common = id4 === "free" ? society.classes.free : society.classes[id4].common;
    if (common === 0) continue;
    const workforce = integer4(e.workforce[id4]), assigned = integer4(e.assigned[id4]);
    const unemployed = workforce > assigned ? workforce - assigned : 0n;
    const scarcity = Math.max(1e4 - alloc[id4].foodBps, 1e4 - alloc[id4].goodsBps);
    const crowded = common > f.housing[id4];
    const delta = (workforce === 0n ? 0n : integer4(T.debtUnemployment) * unemployed / workforce) + integer4(T.debtScarcity) * integer4(scarcity) / 10000n + integer4(T.debtTax) * integer4(f.countingHouseLevels) + (crowded ? integer4(T.debtOvercrowding) : 0n);
    if (unemployed > 0n) notes[id4].push("unemployed");
    const increasedPressure = safe2(integer4(society.debtPressure[id4]) + delta);
    const recovery = unemployed === 0n && scarcity === 0 && !crowded ? T.debtRecovery : 0;
    let pressure = clamp3(increasedPressure - recovery);
    if (pressure >= T.debtThreshold) {
      const wanted = Math.floor(common / T.debtDivisor), moved = Math.min(wanted, room);
      if (wanted > room) notes[id4].push("no-slave-room");
      if (moved > 0) {
        if (id4 === "free") society.classes.free -= moved;
        else society.classes[id4].common -= moved;
        society.classes.bound[id4] = add(society.classes.bound[id4], moved);
        room -= moved;
        enslaved[id4] = moved;
        pressure = Math.max(0, pressure - T.debtRelief);
        notes[id4].push("debt-enslavement");
      }
    }
    society.debtPressure[id4] = pressure;
  }
  return { society, notes, enslaved };
}
function resolveDesperation(before, foodBps, overcrowded, corruption, hospitalLevels) {
  return clamp3(before + T.desperationShortage * (1e4 - foodBps) / 1e4 + (overcrowded ? T.desperationOvercrowding : 0) + (corruption > T.dark ? T.desperationDark : corruption < T.light ? -T.desperationLight : 0) - (foodBps === 1e4 && !overcrowded ? T.desperationRecovery : 0) - levelBonus(hospitalLevels, T.hospitalL1, T.hospitalL2));
}
function resolveTension(before, foodBps, desperation) {
  return clamp3(before + T.tensionShortage * (1e4 - foodBps) / 1e4 + Math.floor(desperation / T.tensionDesperationDivisor) - (foodBps === 1e4 ? T.tensionDecay : 0));
}
function resolveCorruption(before, slums, lawTarget = 0) {
  const target = Math.max(0, Math.min(100, add(T.corruptionBase, product(T.corruptionSlum, slums)) + lawTarget));
  return before + Math.sign(target - before) * Math.min(T.corruptionStep, Math.abs(target - before));
}
function validateInput(i) {
  if (!isSocietyState(i.society)) throw Error("Invalid society state.");
  societyPopulation(i.society);
  for (const n of [
    i.foodAvailableMilli,
    i.goodsServableMilli,
    i.luxuryImportedMilli,
    i.arrivalsBudget,
    i.goldAvailableMilli,
    ...Object.values(i.facilities.housing),
    i.facilities.academyLevels,
    i.facilities.countingHouseLevels,
    i.facilities.operatingSlumBuildings,
    ...Object.values(i.employment.workforce),
    ...Object.values(i.employment.assigned)
  ]) integer4(n);
}
function resolveSocietyWeek(i) {
  validateInput(i);
  const before = i.society, f = i.facilities, counts = societyCounts(before), allocation = allocateRequirements(i), a = allocation.perClass, terms = i.lawTerms;
  let society = structuredClone(before);
  society.satisfaction = resolveSatisfaction(before.satisfaction, a, f, before.classes);
  for (const id4 of citizens) society.satisfaction[id4] = clamp3(society.satisfaction[id4] + terms.satisfaction[id4]);
  const commonCounts = { ...counts, ...Object.fromEntries(groups3.map((id4) => [id4, before.classes[id4].common])) };
  const arrivals = distributeArrivals(i.arrivalsBudget, commonCounts, f.housing, record12((id4) => a[id4].foodBps));
  for (const id4 of citizens) {
    if (id4 === "free") society.classes.free = add(society.classes.free, arrivals[id4]);
    else society.classes[id4].common = add(society.classes[id4].common, arrivals[id4]);
  }
  const eliteDemand = sum(groups3.map((id4) => product(before.classes[id4].elite, T.luxuryElite)));
  const eliteBps = ratio(allocation.luxuryConsumedMilli, eliteDemand);
  const elite = eliteArrival(before, f.housing, eliteBps);
  if (elite !== null) society.classes[elite].elite = add(society.classes[elite].elite, T.eliteArrivalsMax);
  const training = resolveTraining(society, f, i.goldAvailableMilli);
  const debt = resolveDebt(training.society, a, f, i.employment);
  society = debt.society;
  society.desperation = clamp3(resolveDesperation(before.desperation, a.bound.foodBps, societyCounts(society).bound > f.housing.bound, before.corruption, f.hospitalLevels) + terms.desperation);
  society.tension = clamp3(resolveTension(before.tension, a.bound.foodBps, society.desperation) + terms.tension);
  society.corruption = resolveCorruption(before.corruption, f.operatingSlumBuildings, terms.corruptionTarget);
  society.luxuryStockMilli = allocation.luxuryAfterMilli;
  if (i.levyPenalty) for (const id4 of citizens) society.satisfaction[id4] = clamp3(society.satisfaction[id4] - i.levyPenalty);
  const reports = record12((id4) => {
    const notes = [...debt.notes[id4]];
    if (counts[id4] > 0) {
      if (a[id4].foodBps < 1e4) notes.push("food-short");
      if (a[id4].goodsBps < 1e4) notes.push("goods-short");
      if (a[id4].luxuryBps !== null && a[id4].luxuryBps < 1e4) notes.push("luxury-short");
      if (commonCounts[id4] > f.housing[id4]) notes.push("overcrowded");
      if (id4 !== "bound" && a[id4].foodBps === 1e4 && commonCounts[id4] >= f.housing[id4]) notes.push("housing-full");
    }
    if (before.training.target === id4) notes.push(...training.notes);
    return {
      ...a[id4],
      satisfactionBefore: before.satisfaction[id4],
      satisfactionAfter: society.satisfaction[id4],
      arrivals: id4 === "bound" ? 0 : arrivals[id4],
      trained: before.training.target === id4 ? training.trained : 0,
      enslaved: debt.enslaved[id4],
      debtBefore: id4 === "bound" ? null : before.debtPressure[id4],
      debtAfter: id4 === "bound" ? null : society.debtPressure[id4],
      notes
    };
  });
  const expected = add(add(societyPopulation(before), sum(Object.values(arrivals))), elite === null ? 0 : T.eliteArrivalsMax);
  if (!isSocietyState(society) || societyPopulation(society) !== expected) throw Error("Society invariant failed.");
  const happiness = cityHappiness(society.satisfaction, societyCounts(society), cityHappiness(before.satisfaction, counts, 0));
  return {
    society,
    foodConsumedMilli: allocation.foodConsumedMilli,
    goodsConsumedMilli: allocation.goodsConsumedMilli,
    luxuryConsumedMilli: allocation.luxuryConsumedMilli,
    goldSpentMilli: training.goldSpentMilli,
    cityHappiness: happiness,
    report: {
      classes: reports,
      eliteArrived: elite,
      desperationBefore: before.desperation,
      desperationAfter: society.desperation,
      tensionBefore: before.tension,
      tensionAfter: society.tension,
      corruptionAfter: society.corruption
    }
  };
}

// packages/simulation/src/order-week.ts
var classes2 = ["free", "makers", "luminaries", "merchants"];
function orderFacts(s, fundedTileIds, terms = lawTerms([])) {
  const society = s.society;
  const facts = {
    lawSecurity: terms.securityTarget,
    lawCrime: terms.crimeTarget,
    lawAuthority: terms.authorityTarget,
    standing: society.standing,
    wallRing: society.wallRing,
    watchHouses: [],
    barracksWorkers: 0,
    soldiers: societySoldiers(s, fundedTileIds),
    population: societyPopulation(society),
    slumOther: 0,
    corruption: society.corruption,
    desperation: society.desperation,
    tension: society.tension,
    meanSatisfaction: Math.trunc(classes2.reduce((sum2, key) => sum2 + society.satisfaction[key], 0) / classes2.length),
    townHallStaffed: false,
    patrols: society.research.completed.includes("watch-patrols"),
    drill: society.research.completed.includes("barracks-drill")
  };
  for (const tile of s.tiles) {
    const b = tile.building;
    if (!b?.enabled || !fundedTileIds.has(tile.id)) continue;
    if (b.typeId === "military-barracks") facts.barracksWorkers += b.workers;
    if (b.typeId === "watch-house") {
      facts.watchHouses.push({ level: b.level, slum: societyPlot(tile.id)?.tier === "slum", workers: b.workers });
      continue;
    }
    if (b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
    else if (SOCIETY_BUILDINGS[b.typeId]?.tier === "slum") facts.slumOther++;
    if (b.typeId === "town-hall") facts.townHallStaffed = true;
  }
  return facts;
}
function authorityTaxBps(authority) {
  return (authority - 50) * ORDER_TRIAL.tax.bpsPerPoint;
}
function authorityArrivals(authority, budget2, hasRoom2) {
  if (authority < ORDER_TRIAL.immigration.halveBelow) return Math.trunc(budget2 / 2);
  if (authority >= ORDER_TRIAL.immigration.bonusAtOrAbove && hasRoom2) {
    if (!Number.isSafeInteger(budget2 + 1)) throw Error("Order arrivals overflow.");
    return budget2 + 1;
  }
  return budget2;
}
function resolveOrderWeek(s, fundedTileIds, partial, terms = lawTerms([]), ctx, mansionAuthority, stressPenalty2 = 0) {
  const facts = orderFacts(s, fundedTileIds, terms), order = s.society.order;
  const effects2 = ITEM_TRIAL.effects;
  let postCombatSecurity = 0, wardenSecurity = 0, townHallNegotiationAuthority = 0;
  for (const tile of s.tiles) {
    const b = tile.building, team = ctx?.posts[tile.id];
    if (!b?.enabled || !fundedTileIds.has(tile.id) || !team) continue;
    if (b.typeId === "watch-house" || b.typeId === "military-barracks") postCombatSecurity += teamBonus(team, (skills2) => Math.min(effects2.securityCap, Math.floor(Math.max(0, skills2.combat - effects2.threshold) / effects2.securityStep)));
    if (b.typeId === "watch-house" && team.leadTraits.includes("warden")) wardenSecurity += effects2.wardenSecurity;
    if (b.typeId === "town-hall") townHallNegotiationAuthority += teamBonus(team, (skills2) => Math.floor(Math.max(0, skills2.negotiation - effects2.threshold) / effects2.authorityStep));
  }
  const playerManagementAuthority = ctx ? Math.floor(Math.max(0, ctx.playerSkills.management - effects2.threshold) / effects2.authorityStep) : 0;
  const crownAuthority = ctx?.playerTraits.includes("crown") ? effects2.crownAuthority : 0;
  facts.lawSecurity += postCombatSecurity + wardenSecurity;
  facts.lawAuthority += townHallNegotiationAuthority + playerManagementAuthority + crownAuthority;
  const security = Math.max(0, securityTarget(facts) - stressPenalty2);
  order.security = driftToward(order.security, security, ORDER_TRIAL.drift.security);
  const crime = crimeTarget(facts, order.security);
  order.crime = driftToward(order.crime, crime, ORDER_TRIAL.drift.crime);
  const society = s.society, stocks = s.world.settlements[s.world.activeSettlementId].inventory;
  const theftMilli = {};
  const bps2 = Math.max(0, order.crime - ORDER_TRIAL.theft.threshold) * ORDER_TRIAL.theft.bpsPerPoint;
  const steal = (key, amount) => {
    const loss = Number(BigInt(amount) * BigInt(bps2) / 10000n);
    if (loss > 0) theftMilli[key] = loss;
    return amount - loss;
  };
  for (const key of ["gold", "food", "wheat", "wood", "iron"]) stocks[key] = steal(key, stocks[key]);
  for (const key of ["stone", "wool", "cloth", "herbs"]) society.stocksMilli[key] = steal(key, society.stocksMilli[key]);
  s.goodsStock.amountMilli = steal("goods", s.goodsStock.amountMilli);
  society.luxuryStockMilli = steal("luxury", society.luxuryStockMilli);
  facts.lawAuthority += mansionAuthority?.() ?? 0;
  const authority = Math.max(0, authorityTarget(facts, order.security, order.crime) - stressPenalty2);
  order.authority = driftToward(order.authority, authority, ORDER_TRIAL.drift.authority);
  const tensionAdded = Math.min(100 - society.tension, Math.trunc(order.crime / ORDER_TRIAL.tensionDivisor));
  society.tension += tensionAdded;
  const satisfactionLost = ORDER_TRIAL.satisfactionLoss.find((entry) => order.crime >= entry.crime)?.loss ?? 0;
  for (const key of classes2) society.satisfaction[key] = Math.max(0, society.satisfaction[key] - satisfactionLost);
  return { ...partial, soldiers: facts.soldiers, garrisonSecurity: garrisonSecurity(facts.soldiers), before: { ...partial.before }, targets: { security, crime, authority }, after: { ...order }, theftMilli, tensionAdded, satisfactionLost };
}

// packages/simulation/src/weekly.ts
var FARM_MAX_BATCHES = 5;
var PROCESSOR_MAX_BATCHES = 5;
var FARM_GOLD_PER_BATCH_MILLI = 1e3;
var FARM_WHEAT_PER_BATCH_MILLI = 2e3;
var PROCESSOR_WHEAT_PER_BATCH_MILLI = 2e3;
var PROCESSOR_FOOD_PER_BATCH_MILLI = 2e3;

// packages/simulation/src/workshop-operation.ts
function postContext(state, context2) {
  return !context2 || "posts" in context2 ? context2 : { posts: buildPostTeams(state, context2) };
}
function trialSafe(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Trial arithmetic exceeds safe nonnegative integer bounds.");
  return n;
}
function scaled(a, b, divisor = 1) {
  const result = BigInt(a) * BigInt(b) / BigInt(divisor);
  if (result > BigInt(Number.MAX_SAFE_INTEGER)) throw Error("Trial arithmetic overflow.");
  return Number(result);
}
function itemOutput(amount, tileId, skill, ctx) {
  const team = ctx?.posts[tileId];
  if (!team) return amount;
  const effects2 = ITEM_TRIAL.effects;
  const skillPercent = teamBonus(team, (skills2) => Math.min(effects2.outputCapPercent, Math.floor(Math.max(0, skills2[skill] - effects2.threshold) / effects2.outputStep) * effects2.outputPercent));
  const ledgerPercent = team.leadTraits.includes("ledger") ? effects2.ledgerOutputPercent : 0;
  return scaled(amount, 100 + skillPercent + ledgerPercent, 100);
}
function resolveWorkshopOperation(input, context2) {
  if (!input.society || !input.goodsStock) throw Error("Invalid society city.");
  const s = { ...input, society: {
    ...input.society,
    stocksMilli: { ...input.society.stocksMilli },
    outside: Object.fromEntries(Object.entries(input.society.outside).map(([id4, plot]) => [id4, { ...plot }]))
  } };
  const ctx = postContext(s, context2);
  const settlement = s.world.settlements[s.world.activeSettlementId];
  const stocks = { ...settlement.inventory };
  const orderBefore = { ...s.society.order };
  const before = { ...stocks };
  const activities = [];
  const outside2 = { producedMilli: { wood: 0, iron: 0, stone: 0, wool: 0, herbs: 0, cloth: 0 }, stocksBefore: { ...s.society.stocksMilli }, stocksAfter: { ...s.society.stocksMilli }, hospitalsIdle: [], cleared: [], researchCompleted: [], exhausted: [], spoiledMilli: {} };
  const newStocks = s.society.stocksMilli;
  const add3 = (key, amount) => {
    stocks[key] = trialSafe(stocks[key] + amount);
  };
  const population = settlement.cohorts.reduce((n, c) => trialSafe(n + c.count), 0);
  const profile = difficultyProfile(s.society.difficulty);
  const baseTaxMilli = scaled(population, TILE_TRIAL_BALANCE.taxGoldPerResident);
  const taxModifierBps = authorityTaxBps(orderBefore.authority) + lawTerms(s.society.laws.active).taxBps;
  const guaranteedTaxMilli = taxModifierBps < 0 ? scaled(baseTaxMilli, 1e4 + taxModifierBps, 1e4) : baseTaxMilli;
  const creditedTaxMilli = applyDifficulty(guaranteedTaxMilli, profile.taxBps);
  add3("gold", creditedTaxMilli);
  const baseLawIncomeMilli = s.society.laws.active.reduce((total, id4) => trialSafe(total + (LAW_CATALOG[id4].effect.incomeMilli ?? 0)), 0);
  const lawIncomeMilli = applyDifficulty(baseLawIncomeMilli, profile.lawPayBps);
  add3("gold", lawIncomeMilli);
  let farmBatchGoldMilli = 0, farmExtraUpkeepMilli = 0, upkeepPaidMilli = 0, unpaidUpkeepMilli = 0;
  const funded = [];
  const fundedTileIds = [];
  let farmBatches = 0, woodProducedMilli = 0, ironProducedMilli = 0, operatingDebitMilli = 0;
  for (const tile of s.tiles) {
    const b = tile.building;
    if (!b || !b.enabled || npcBeds(b.typeId, b.level) > 0) continue;
    const d = trialBuilding(b.typeId);
    const due = applyDifficulty(scaled(d.upkeepMilli, b.level), profile.upkeepBps);
    const batches = d.operation === "farm" ? Math.min(b.workers, FARM_MAX_BATCHES, Math.floor(stocks.gold / FARM_GOLD_PER_BATCH_MILLI)) : 0;
    const batchGold = batches * FARM_GOLD_PER_BATCH_MILLI;
    const extra = Math.max(0, due - batchGold);
    const debit = trialSafe(batchGold + extra);
    if (stocks.gold < debit) {
      unpaidUpkeepMilli = trialSafe(unpaidUpkeepMilli + due);
      activities.push(`${tile.id}: ${d.name} idle; upkeep unfunded.`);
      continue;
    }
    stocks.gold -= debit;
    upkeepPaidMilli = trialSafe(upkeepPaidMilli + due);
    fundedTileIds.push(tile.id);
    operatingDebitMilli = trialSafe(operatingDebitMilli + debit);
    if (d.operation === "farm") {
      farmBatches += batches;
      farmBatchGoldMilli = trialSafe(farmBatchGoldMilli + batchGold);
      farmExtraUpkeepMilli = trialSafe(farmExtraUpkeepMilli + extra);
      add3("wheat", itemOutput(batches * FARM_WHEAT_PER_BATCH_MILLI, tile.id, "management", ctx));
      activities.push(`${tile.id}: Farm ${batches} batches; batch Gold credited against this Farm upkeep.`);
    } else funded.push(tile);
  }
  for (const tile of funded) {
    const b = tile.building, d = trialBuilding(b.typeId), plot = s.society.outside[tile.id];
    if (d.operation === "logging" || d.operation === "mine" || d.operation === "stone") {
      if (d.operation === "stone" && b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
      const good = d.operation === "logging" ? "wood" : d.operation === "mine" ? "iron" : "stone";
      const rate = good === "wood" ? TILE_TRIAL_BALANCE.loggingWoodPerWorker : good === "iron" ? TILE_TRIAL_BALANCE.mineIronPerWorker : OUTSIDE_TRIAL.perWorker.stone;
      const wanted = itemOutput(scaled(scaled(b.workers, rate), plot.deepShaft ? OUTSIDE_TRIAL.deepShaft.outputBps : 1e4, 1e4), tile.id, "technical", ctx);
      const output = Math.min(wanted, plot.depositMilli);
      plot.depositMilli -= output;
      if (good === "stone") newStocks.stone = trialSafe(newStocks.stone + output);
      else add3(good, output);
      outside2.producedMilli[good] = trialSafe(outside2.producedMilli[good] + output);
      if (good === "wood") woodProducedMilli = trialSafe(woodProducedMilli + output);
      if (good === "iron") ironProducedMilli = trialSafe(ironProducedMilli + output);
      activities.push(`${tile.id}: extracted ${good === "wood" ? "Wood" : good === "iron" ? "Iron" : "Stone"}.`);
    }
    if ((d.operation === "wool" || d.operation === "herbs") && b.workers === buildingWorkerCap(b.typeId, b.level)) {
      const good = d.operation, output = itemOutput(scaled(b.workers, OUTSIDE_TRIAL.perWorker[good]), tile.id, "management", ctx);
      newStocks[good] = trialSafe(newStocks[good] + output);
      outside2.producedMilli[good] = trialSafe(outside2.producedMilli[good] + output);
    }
  }
  const operatingIds = new Set(fundedTileIds);
  for (const tile of funded) {
    const b = tile.building;
    if (b.typeId !== "hospital" || b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
    const due = scaled(b.level, OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli);
    if (newStocks.herbs < due) {
      operatingIds.delete(tile.id);
      outside2.hospitalsIdle.push(tile.id);
    } else newStocks.herbs -= due;
  }
  const byTile = {};
  for (const tile of s.tiles) {
    const b = tile.building;
    if (b && npcBeds(b.typeId, b.level) > 0) continue;
    byTile[tile.id] = !b?.enabled ? { operating: false, reason: "disabled" } : !fundedTileIds.includes(tile.id) ? { operating: false, reason: "upkeep" } : b.typeId === "hospital" && b.workers !== buildingWorkerCap(b.typeId, b.level) || b.typeId === "smithy" && b.workers === 0 ? { operating: false, reason: "staff" } : !operatingIds.has(tile.id) ? { operating: false, reason: "herbs" } : { operating: true };
  }
  return {
    byTile,
    operatingIds,
    fundedTileIds,
    fundedNonFarmTileIds: funded.map((tile) => tile.id),
    stocks,
    stocksMilli: newStocks,
    outsidePlots: s.society.outside,
    before,
    orderBefore,
    activities,
    outside: outside2,
    population,
    baseTaxMilli,
    taxModifierBps,
    creditedTaxMilli,
    lawIncomeMilli,
    farmBatchGoldMilli,
    farmExtraUpkeepMilli,
    upkeepPaidMilli,
    unpaidUpkeepMilli,
    farmBatches,
    woodProducedMilli,
    ironProducedMilli,
    operatingDebitMilli
  };
}

// packages/simulation/src/craft-week.ts
function completeCraftOrders(items, input) {
  const result = { crafted: [], workshopsIdle: [] };
  if (!items.workshops) return result;
  const tileIds = Object.keys(items.workshops).sort();
  const deliver = (output) => {
    if ("material" in output) {
      const total = (items.materials[output.material] ?? 0) + output.count;
      if (total > ITEM_TRIAL.stackCap) return;
      items.materials[output.material] = total;
      return "materials";
    }
    const item = output.item, consumable = ITEM_CATALOG[item.defId].category === "consumable";
    const list3 = consumable ? items.consumables : items.inventory;
    if (list3.length < (consumable ? ITEM_TRIAL.consumableCap : ITEM_TRIAL.inventoryCap)) {
      list3.push(item);
      list3.sort((a, b) => a.id - b.id);
      return consumable ? "consumables" : "inventory";
    }
    if (items.storage.length < ITEM_TRIAL.storageCap) {
      const expiresWeek = input.week + ITEM_TRIAL.storageWeeks;
      if (!Number.isSafeInteger(expiresWeek)) throw Error("Unsafe craft storage expiry");
      items.storage.push({ item, expiresWeek });
      items.storage.sort((a, b) => a.item.id - b.item.id);
      return "storage";
    }
  };
  for (const tileId of tileIds) {
    const workshop = items.workshops[tileId];
    workshop.ready = workshop.ready.filter((output) => !deliver(output));
  }
  for (const tileId of tileIds) {
    const workshop = items.workshops[tileId];
    if (!workshop.orders.length) continue;
    const building = input.tiles.find((t) => t.id === tileId)?.building;
    let capacity = 0;
    if (building?.enabled && input.operatingIds.has(tileId)) {
      const type = building.typeId;
      const staffed = type === "drug-store" || building.workers > 0 && (type !== "hospital" || building.workers === buildingWorkerCap(type, building.level));
      if (staffed && ["smithy", "hospital", "drug-store"].includes(type)) {
        capacity = (type === "drug-store" ? CRAFT_TRIAL.drugStoreBase : building.workers) + teamBonus(input.ctx?.posts[tileId], (skills2) => CRAFT_TRIAL.skillSteps.filter((step) => skills2[type === "smithy" ? "technical" : "medical"] >= step).length);
      }
    }
    if (!capacity) {
      result.workshopsIdle.push(tileId);
      continue;
    }
    for (let i = 0; i < capacity && workshop.orders.length; i++) {
      const order = workshop.orders[0], recipe = RECIPES[order.recipeId];
      if (!recipe.workshops.includes(building.typeId)) break;
      let output;
      if (ITEM_CATALOG[recipe.output].category === "material") output = { material: recipe.output, count: 1 };
      else {
        if (!Number.isSafeInteger(items.nextItemId + 1)) throw Error("Unsafe craft item id");
        output = { item: { id: items.nextItemId++, defId: recipe.output } };
      }
      const place = deliver(output) ?? "ready";
      if (place === "ready") workshop.ready.push(output);
      workshop.orders.shift();
      result.crafted.push({ tileId, recipeId: order.recipeId, output: recipe.output, place });
    }
  }
  for (const tileId of tileIds) if (!items.workshops[tileId].orders.length && !items.workshops[tileId].ready.length) delete items.workshops[tileId];
  if (!Object.keys(items.workshops).length) delete items.workshops;
  return result;
}

// packages/simulation/src/law-week.ts
function resolveLawGold(s, stocks) {
  const applied = [], unfunded = [], costs = [];
  let incomeMilli = 0;
  for (const lawId of s.society.laws.active) {
    const effect = LAW_CATALOG[lawId].effect;
    incomeMilli = trialSafe(incomeMilli + (effect.incomeMilli ?? 0));
    const cost = effect.costMilli ?? 0;
    if (stocks.gold < cost) {
      unfunded.push(lawId);
      continue;
    }
    stocks.gold = trialSafe(stocks.gold - cost);
    applied.push(lawId);
    if (cost > 0) costs.push({ lawId, goldMilli: cost });
  }
  return { applied, unfunded, costs, incomeMilli };
}
function resolveLawPromiseWeek(s) {
  const society = s.society, promise = society.laws.promise;
  if (!promise) return null;
  promise.weeksLeft--;
  if (promise.weeksLeft > 0) return null;
  const outcome2 = society.satisfaction[promise.group] >= promise.satisfactionAtVote ? "kept" : "broken";
  const clamp13 = (n) => Math.max(0, Math.min(100, n));
  if (outcome2 === "kept") society.order.authority = clamp13(society.order.authority + LAW_TRIAL.promise.keptAuthority);
  else {
    society.satisfaction[promise.group] = clamp13(society.satisfaction[promise.group] + LAW_TRIAL.promise.brokenSatisfaction);
    society.tension = clamp13(society.tension + LAW_TRIAL.promise.brokenTension);
    s.happiness = cityHappiness(society.satisfaction, societyCounts(society), s.happiness);
  }
  society.laws.promise = null;
  return { group: promise.group, lawId: promise.lawId, outcome: outcome2 };
}

// packages/simulation/src/society-facilities.ts
var add2 = (a, b) => {
  const n = a + b;
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Society facility arithmetic overflow.");
  return n;
};
function societyFacilities(city2, fundedTileIds) {
  const result = { housing: { free: 0, makers: 0, luminaries: 0, merchants: 0, elite: 0, bound: 0 }, tavernLevels: [], hospitalLevels: [], academyLevels: 0, countingHouseLevels: 0, operatingSlumBuildings: 0 };
  const taverns = [], hospitals = [];
  for (const tile of city2.tiles) {
    const b = tile.building;
    if (!b?.enabled || !fundedTileIds.has(tile.id)) continue;
    const d = trialBuilding(b.typeId);
    if (!d || b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
    const info = Object.hasOwn(SOCIETY_BUILDINGS, b.typeId) ? SOCIETY_BUILDINGS[b.typeId] : void 0;
    if (info?.housing) {
      const h = info.housing;
      result.housing[h.class] = add2(result.housing[h.class], h.byLevel[b.level - 1]);
    }
    if (b.typeId === "tavern") taverns.push(b.level);
    if (b.typeId === "hospital") hospitals.push(b.level);
    if (b.typeId === "academy") result.academyLevels = add2(result.academyLevels, b.level);
    if (b.typeId === "counting-house") result.countingHouseLevels = add2(result.countingHouseLevels, b.level);
  }
  result.tavernLevels = taverns;
  result.hospitalLevels = hospitals;
  return result;
}
function societyEmployment(city2) {
  if (!city2.society) throw Error("Society employment requires society state.");
  const workforce = societyWorkforce(city2.society), assigned = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
  let basic = 0;
  for (const tile of city2.tiles) {
    const b = tile.building;
    if (!b?.enabled) continue;
    const staff = societyStaff(b.typeId);
    if (staff === "basic") basic = add2(basic, b.workers);
    else if (staff) assigned[staff] = add2(assigned[staff], b.workers);
  }
  for (const plot of OUTSIDE_PLOTS) basic = add2(basic, city2.society.outside[plot.id].clearWorkers);
  assigned.free = Math.min(basic, workforce.free);
  assigned.bound = basic - assigned.free;
  return { workforce, assigned };
}
function releaseSocietyWorkers(city2) {
  const employment = societyEmployment(city2), activities = [];
  const excess = {
    basic: Math.max(0, employment.assigned.free + employment.assigned.bound - employment.workforce.free - employment.workforce.bound),
    makers: Math.max(0, employment.assigned.makers - employment.workforce.makers),
    luminaries: Math.max(0, employment.assigned.luminaries - employment.workforce.luminaries),
    merchants: Math.max(0, employment.assigned.merchants - employment.workforce.merchants)
  };
  for (let i = city2.tiles.length - 1; i >= 0; i--) {
    const tile = city2.tiles[i], b = tile.building;
    if (!b?.enabled) continue;
    const pool = societyStaff(b.typeId);
    if (!pool) continue;
    const released = Math.min(b.workers, excess[pool]);
    if (released === 0) continue;
    b.workers -= released;
    excess[pool] -= released;
    trimGarrison(city2.society, tile.id, b.workers);
    activities.push(`${tile.id}: released ${released} ${pool} worker(s) after society population changes.`);
  }
  for (let i = OUTSIDE_PLOTS.length - 1; i >= 0 && excess.basic > 0; i--) {
    const id4 = OUTSIDE_PLOTS[i].id, plot = city2.society.outside[id4];
    const released = Math.min(plot.clearWorkers, excess.basic);
    if (released === 0) continue;
    plot.clearWorkers -= released;
    excess.basic -= released;
    activities.push(`${id4}: released ${released} clearing worker(s) after society population changes.`);
  }
  return activities;
}

// packages/simulation/src/crime-week.ts
function prepareCrimeWeek(s, fundedTileIds, rng) {
  const society = s.society, order = society.order;
  const chancePercent = crimeChancePercent(order.crime, idleWatchHouse(s, fundedTileIds));
  const plan = { chancePercent, event: null, goldLossMilli: 0 };
  if (rng() * 100 >= chancePercent) return plan;
  const soldiers = societySoldiers(s);
  const available = ["robbery", "smear", "raid", "assassination"].filter((kind4) => kind4 === "raid" ? soldiers > 0 : kind4 === "assassination" ? order.crime >= CRIME_TRIAL.assassinationMinCrime : true);
  let pick3 = rng() * available.reduce((sum2, kind4) => sum2 + CRIME_TRIAL.weights[kind4], 0);
  const kind3 = available.find((kind4) => {
    pick3 -= CRIME_TRIAL.weights[kind4];
    return pick3 < 0;
  });
  const severity = crimeSeverity(order.crime), event = { kind: kind3, severity };
  plan.event = event;
  if (kind3 === "robbery") {
    const stocks = s.world.settlements[s.world.activeSettlementId].inventory;
    const targets = [];
    for (const key of ["gold", "food", "wheat", "wood", "iron"]) targets.push({ key, get: () => stocks[key], set: (n) => {
      stocks[key] = n;
    } });
    for (const key of ["stone", "wool", "cloth", "herbs"]) targets.push({ key, get: () => society.stocksMilli[key], set: (n) => {
      society.stocksMilli[key] = n;
    } });
    targets.push({ key: "goods", get: () => s.goodsStock.amountMilli, set: (n) => {
      s.goodsStock.amountMilli = n;
    } }, { key: "luxury", get: () => society.luxuryStockMilli, set: (n) => {
      society.luxuryStockMilli = n;
    } });
    const choices = targets.filter((t) => t.key === "gold" || t.get() > 0), target = choices[Math.floor(rng() * choices.length)];
    const loss = Number(BigInt(target.get()) * BigInt(CRIME_TRIAL.robberyBps[severity]) / 10000n);
    event.target = target.key;
    event.lossMilli = loss;
    plan.goldLossMilli = target.key === "gold" ? loss : 0;
    plan.applyRobbery = () => target.set(target.get() - loss);
  } else if (kind3 === "assassination") {
    plan.foiled = rng() * 100 < order.security;
    if (!plan.foiled && order.crime >= CRIME_TRIAL.fatal.minCrime && order.security < CRIME_TRIAL.fatal.maxSecurity) plan.fatalRoll = rng();
  }
  return plan;
}
function resolveCrimeWeek(s, fundedTileIds, rng, ctx, mansionReductionBps = 0, prepared, wife) {
  const society = s.society, order = society.order, standingBefore = society.standing;
  const clamp13 = (n) => Math.max(0, Math.min(100, n));
  society.standing = clamp13(standingBefore + Math.sign(CRIME_TRIAL.standing.newGame - standingBefore) * CRIME_TRIAL.standing.drift);
  const plan = prepared ?? prepareCrimeWeek(s, fundedTileIds, rng ?? crimeRandom(s.world.worldMetadata.worldSeed, s.world.week - 1));
  const { event, chancePercent } = plan;
  const report = { standingBefore, standingAfter: society.standing, chancePercent, event, lordHealthLoss: 0 };
  if (!event) return report;
  const { kind: kind3, severity } = event, effects2 = ITEM_TRIAL.effects;
  const combatFatalReduction = ctx ? Math.min(effects2.fatalCap, Math.floor(Math.max(0, ctx.playerSkills.combat - effects2.threshold) / effects2.fatalStep)) : 0;
  const fatalChance = mansionReductionBps === 0 ? (CRIME_TRIAL.fatal.chance * 100 - combatFatalReduction) / 100 : Math.max(MANSION_CATALOG.calibration.fatalChanceFloorBps, CRIME_TRIAL.fatal.chance * 1e4 - combatFatalReduction * 100 - mansionReductionBps) / 1e4;
  if (kind3 === "robbery") {
    plan.applyRobbery();
  } else if (kind3 === "smear") {
    const before = society.standing;
    society.standing = clamp13(before - CRIME_TRIAL.smear[severity]);
    event.standingLoss = before - society.standing;
  } else if (kind3 === "raid") {
    const barracks = soldierTiles(s), soldiers = societySoldiers(s);
    const deaths = Math.min(soldiers, CRIME_TRIAL.raidDeaths[severity]);
    let left = deaths;
    for (const tile of barracks) {
      const count16 = Math.min(left, tile.building.workers);
      tile.building.workers -= count16;
      left -= count16;
      trimGarrison(society, tile.id, tile.building.workers);
    }
    left = deaths;
    const free = Math.min(left, society.classes.free);
    society.classes.free -= free;
    left -= free;
    for (const key of ["free", "makers", "luminaries", "merchants"]) {
      const count16 = Math.min(left, society.classes.bound[key]);
      society.classes.bound[key] -= count16;
      left -= count16;
    }
    s.world.settlements[s.world.activeSettlementId].cohorts.find((c) => c.id === "weekly_middle").count = societyPopulation(society);
    releaseSocietyWorkers(s);
    event.soldiersKilled = deaths;
  } else if (plan.foiled) {
    event.outcome = "foiled";
  } else if (plan.fatalRoll !== void 0 && plan.fatalRoll < fatalChance) {
    if (wife) {
      event.outcome = "saved";
      report.wifeSaved = wife;
    } else {
      event.outcome = "killed";
      society.crisis.stage = "fallen";
      society.crisis.fallCause = "assassination";
      society.pendingCard = null;
    }
  } else {
    const medicalWoundReduction = ctx ? Math.floor(Math.max(0, ctx.playerSkills.medical - effects2.threshold) / effects2.woundStep) : 0;
    const ironhideWoundReduction = ctx?.playerTraits.includes("ironhide") ? effects2.ironhideWoundReduction : 0;
    event.outcome = "wounded";
    report.lordHealthLoss = Math.max(effects2.woundFloor, CRIME_TRIAL.wound.health - medicalWoundReduction - ironhideWoundReduction);
    event.standingLoss = Math.min(society.standing, CRIME_TRIAL.wound.standing);
    society.standing -= event.standingLoss;
    event.authorityLoss = Math.min(order.authority, CRIME_TRIAL.wound.authority);
    order.authority -= event.authorityLoss;
  }
  report.standingAfter = society.standing;
  return report;
}

// packages/simulation/src/crisis-week.ts
var clamp4 = (n) => Math.max(0, Math.min(100, n));
function resolveCrisisWeek(s, f) {
  const society = s.society;
  const c = society.crisis;
  const stageBefore = c.stage, tensionBefore = society.tension;
  const hungry = f.foodDemandMilli > 0 && f.foodConsumedMilli < f.foodDemandMilli && s.happiness < CRISIS_TRIAL.happinessBelow;
  c.hungerStreak = hungry ? trialSafe(c.hungerStreak + 1) : 0;
  c.calmStreak = hungry ? 0 : trialSafe(c.calmStreak + 1);
  let promise = null;
  if (c.promise) {
    const { stage, weeksLeft } = c.promise;
    const before = society.tension, authority = society.order.authority;
    const result = hungry ? "broken" : weeksLeft === 1 ? "kept" : "pending";
    if (result === "pending") c.promise.weeksLeft = 1;
    else {
      society.tension = clamp4(before + (hungry ? CRISIS_TRIAL.promise.brokenTension : CRISIS_TRIAL.promise.kept[stage]));
      society.order.authority = clamp4(authority + (hungry ? CRISIS_TRIAL.promise.brokenAuthority : CRISIS_TRIAL.promise.keptAuthority));
      c.promise = null;
    }
    promise = { stage, result, tensionDelta: society.tension - before, authorityDelta: society.order.authority - authority };
  }
  c.weeksInStage = trialSafe(c.weeksInStage + 1);
  let next = c.stage;
  let up = false;
  if (c.stage === "none" && (society.tension >= CRISIS_TRIAL.warningTension || hungry)) next = "warning";
  else if (c.stage === "warning" && c.hungerStreak >= CRISIS_TRIAL.demandHungerWeeks) {
    next = "demand";
    up = true;
  } else if (c.stage === "demand" && c.weeksInStage >= CRISIS_TRIAL.protest.minWeeks && hungry && society.tension >= CRISIS_TRIAL.protest.tension) {
    next = "protest";
    up = true;
  } else if (c.stage === "protest" && c.weeksInStage >= CRISIS_TRIAL.rebellion.minWeeks && hungry && society.tension >= CRISIS_TRIAL.rebellion.tension) {
    next = "rebellion";
    up = true;
  } else if (c.stage === "rebellion" && c.weeksInStage === CRISIS_TRIAL.finalWeeks) {
    next = hungry ? "fallen" : "protest";
  } else if (c.calmStreak >= CRISIS_TRIAL.calmWeeksToStepDown) {
    if (c.stage === "rebellion") next = "protest";
    else if (c.stage === "protest") next = "demand";
    else if (c.stage === "demand") next = "warning";
    else if (c.stage === "warning" && society.tension < CRISIS_TRIAL.warningTension) next = "none";
  }
  let cardOpened = null;
  if (next !== c.stage) {
    if (!up && stageBefore !== "none" && next !== "fallen") c.calmStreak = 0;
    c.stage = next;
    if (next === "fallen") c.fallCause = "rebellion";
    c.weeksInStage = 0;
    society.pendingCard = null;
    if (up && (next === "demand" || next === "protest" || next === "rebellion")) {
      cardOpened = next;
      society.pendingCard = { id: cardId("crisis", next, s.world.week), source: "crisis", kind: next, week: s.world.week };
    }
  }
  const lastChoice = c.lastChoice;
  c.lastChoice = null;
  return { stageBefore, stageAfter: c.stage, hungry, hungerStreak: c.hungerStreak, calmStreak: c.calmStreak, weeksInStage: c.weeksInStage, promise, cardOpened, lastChoice, tensionBefore, tensionAfter: society.tension };
}

// packages/simulation/src/outside-week.ts
var safe3 = (n) => {
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Outside arithmetic overflow.");
  return n;
};
function finishOutsideLand(s, operatingIds, report) {
  const society = s.society, stocks = s.world.settlements[s.world.activeSettlementId].inventory;
  for (const p of OUTSIDE_PLOTS) {
    const o = society.outside[p.id];
    if (!o.wild || o.clearWorkers === 0) continue;
    const work = OUTSIDE_TRIAL.clearWork[p.terrain];
    o.clearMilli = safe3(o.clearMilli + Math.min(work - o.clearMilli, safe3(o.clearWorkers * 1e3)));
    if (o.clearMilli < work) continue;
    o.wild = false;
    o.clearWorkers = 0;
    report.cleared.push(p.id);
    if (p.terrain === "forest") stocks.wood = safe3(stocks.wood + OUTSIDE_TRIAL.forestClearWoodMilli);
  }
  const research = society.research, topic = research.topic;
  if (topic !== null) {
    const needed = OUTSIDE_TRIAL.research[topic].workMilli;
    for (const t of s.tiles) {
      const b = t.building;
      if (!b?.enabled || b.typeId !== "library" || !operatingIds.has(t.id) || b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
      research.progressMilli[topic] = safe3(research.progressMilli[topic] + Math.min(Math.max(0, needed - research.progressMilli[topic]), safe3(b.workers * 1e3)));
    }
    if (research.progressMilli[topic] >= needed) {
      research.completed.push(topic);
      research.topic = null;
      report.researchCompleted.push(topic);
    }
  }
  for (const p of OUTSIDE_PLOTS) {
    const o = society.outside[p.id];
    if (p.terrain === "forest") o.depositMilli = safe3(o.depositMilli + Math.min(OUTSIDE_TRIAL.forestRegrowMilli, o.capMilli - o.depositMilli));
    if ((p.terrain === "ore" || p.terrain === "rock") && o.depositMilli === 0) {
      const t = s.tiles.find((t2) => t2.id === p.id);
      if (t.terrain === "plain") continue;
      t.terrain = "plain";
      t.building = null;
      report.exhausted.push(p.id);
    }
  }
}
function spoilOutsideStocks(s, operatingIds, report) {
  let capacity = OUTSIDE_TRIAL.storage.baseMilli;
  for (const t of s.tiles) {
    const b = t.building;
    if (b?.enabled && b.typeId === "warehouse" && operatingIds.has(t.id) && b.workers === buildingWorkerCap(b.typeId, b.level))
      capacity = safe3(capacity + safe3(b.level * OUTSIDE_TRIAL.storage.warehousePerLevelMilli));
  }
  const society = s.society, stocks = s.world.settlements[s.world.activeSettlementId].inventory;
  const cap2 = (good, amount) => {
    if (amount <= capacity) return amount;
    report.spoiledMilli[good] = amount - capacity;
    return capacity;
  };
  for (const good of ["food", "wheat", "wood", "iron"]) stocks[good] = cap2(good, stocks[good]);
  for (const good of ["stone", "wool", "cloth", "herbs"]) society.stocksMilli[good] = cap2(good, society.stocksMilli[good]);
  s.goodsStock.amountMilli = cap2("goods", s.goodsStock.amountMilli);
  society.luxuryStockMilli = cap2("luxury", society.luxuryStockMilli);
}

// packages/simulation/src/tile-trial-immigration.ts
var integer5 = (n) => {
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Immigration needs safe nonnegative integers.");
  return BigInt(n);
};
var number = (n) => {
  if (n < 0n || n > BigInt(Number.MAX_SAFE_INTEGER)) throw Error("Immigration arithmetic overflow.");
  return Number(n);
};
var min = (...values) => values.reduce((a, b) => a < b ? a : b);
var positive5 = (n) => n > 0n ? n : 0n;
function resolveTrialImmigration(state, facts, config = IMMIGRATION_TRIAL_DEFAULTS) {
  if (!state.society || !state.goodsStock) throw Error("Invalid society city.");
  const woodPerBatch = integer5(GOODS_STOCK_TRIAL.woodPerBatchMilli);
  const goodsPerBatch = integer5(GOODS_STOCK_TRIAL.goodsPerBatchMilli);
  const support = integer5(config.foodSupportBps), catchup = integer5(config.catchupBps), cap2 = integer5(config.weeklyCapBps);
  if (support < 10000n || catchup > 10000n || cap2 > 10000n || catchup === 0n || cap2 === 0n) throw Error("Invalid immigration TRIAL configuration.");
  const settlement = state.world.settlements[state.world.activeSettlementId];
  const population = settlement.cohorts.reduce((total, c) => total + integer5(c.count), 0n);
  const populationBefore = number(population);
  const funded = new Set(facts.fundedTileIds);
  let farm = 0n, processor = 0n, logging = 0n, mine = 0n, workshop = 0n, workshopWorkers = 0n, market = 0n;
  for (const t of state.tiles) {
    const b = t.building;
    if (!b?.enabled || !funded.has(t.id)) continue;
    const d = trialBuilding(b.typeId);
    const slots = integer5(buildingWorkerCap(b.typeId, b.level));
    switch (d.operation) {
      case "farm":
        farm += min(slots, integer5(FARM_MAX_BATCHES));
        break;
      case "processor":
        processor += min(slots, integer5(PROCESSOR_MAX_BATCHES));
        break;
      case "logging":
        logging += slots;
        break;
      case "mine":
        mine += slots;
        break;
      case "stone":
      case "wool":
      case "herbs":
      case "cloth":
        mine += slots;
        break;
      case "goods":
        workshop += slots;
        workshopWorkers += integer5(b.workers);
        break;
      case "market":
        market += integer5(b.level) * integer5(GOODS_STOCK_TRIAL.capacityPerLevelMilli);
        break;
    }
  }
  const usefulProcessor = min(processor, farm * integer5(FARM_WHEAT_PER_BATCH_MILLI) / integer5(PROCESSOR_WHEAT_PER_BATCH_MILLI));
  const usefulWorkshop = min(workshop, logging * integer5(TILE_TRIAL_BALANCE.loggingWoodPerWorker) / woodPerBatch, market / goodsPerBatch);
  const usefulWorkerSlots = number(farm + usefulProcessor + logging + mine + usefulWorkshop);
  const renewableFood = min(integer5(facts.processorBatches), integer5(facts.farmBatches) * integer5(FARM_WHEAT_PER_BATCH_MILLI) / integer5(PROCESSOR_WHEAT_PER_BATCH_MILLI)) * integer5(PROCESSOR_FOOD_PER_BATCH_MILLI);
  const renewableFoodMilli = number(renewableFood);
  let target = populationBefore;
  const result = (reason, arrivals2 = 0) => Object.freeze({ populationBefore, arrivals: arrivals2, populationAfter: number(population + integer5(arrivals2)), target, usefulWorkerSlots, renewableFoodMilli, reason });
  if (population === 0n) return result("zero-population");
  const cohort = settlement.cohorts.find((c) => c.id === "weekly_middle" && c.socialClass === "common" && c.legalStatus === "citizen");
  if (!cohort) return result("cohort-unavailable");
  const marginal = integer5(weeklyWorkforceMilli([{ ...cohort, count: 1 }]));
  if (marginal === 0n) return result("cohort-unavailable");
  const workforce = integer5(weeklyWorkforceMilli(settlement.cohorts));
  const jobsTarget = population + positive5(integer5(usefulWorkerSlots) * 1000n - workforce) / marginal;
  const foodTarget = renewableFood * 10000n / (integer5(TILE_TRIAL_BALANCE.foodDemandPerResident) * support);
  target = number(min(jobsTarget, foodTarget));
  if (target <= populationBefore) return result("no-capacity");
  if (integer5(facts.foodConsumedMilli) < integer5(facts.foodDemandMilli)) return result("food-shortage");
  if (integer5(facts.unpaidUpkeepMilli) > 0n) return result("upkeep-unpaid");
  const goodsBatches = min(workshopWorkers, integer5(facts.woodProducedMilli) / woodPerBatch);
  const service = min(integer5(target) * integer5(TILE_TRIAL_BALANCE.goodsDemandPerResident), market, goodsBatches * goodsPerBatch);
  const recurringIncome = integer5(target) * integer5(TILE_TRIAL_BALANCE.taxGoldPerResident) + service * integer5(TILE_TRIAL_BALANCE.goldPerServiceMilli) / 1000n;
  const debit = integer5(facts.operatingDebitMilli);
  if (recurringIncome < debit) return result("target-unfunded");
  if (integer5(settlement.inventory.gold) + population * integer5(TILE_TRIAL_BALANCE.taxGoldPerResident) < debit) return result("liquidity");
  const gap = integer5(target) - population;
  const catchupCount = gap * catchup / 10000n, capCount = population * cap2 / 10000n;
  const arrivals = number(min(gap, catchupCount > 0n ? catchupCount : 1n, capCount > 0n ? capCount : 1n));
  number(integer5(cohort.count) + integer5(arrivals));
  return result("arrivals", arrivals);
}

// packages/simulation/src/tile-trial-week.ts
function runTileTrialWeek(s, ctx, levyPenalty = 0, mansion) {
  if (!s.society || !s.goodsStock) throw Error("Invalid society city.");
  const profile = difficultyProfile(s.society.difficulty);
  const operation = resolveWorkshopOperation(s, ctx);
  const {
    before,
    orderBefore,
    activities,
    outside: outside2,
    population,
    baseTaxMilli,
    taxModifierBps,
    creditedTaxMilli,
    lawIncomeMilli,
    farmBatchGoldMilli,
    farmExtraUpkeepMilli,
    upkeepPaidMilli,
    unpaidUpkeepMilli,
    farmBatches,
    woodProducedMilli,
    ironProducedMilli,
    operatingDebitMilli,
    fundedTileIds,
    operatingIds
  } = operation;
  const settlement = s.world.settlements[s.world.activeSettlementId], stocks = settlement.inventory, newStocks = s.society.stocksMilli;
  Object.assign(stocks, operation.stocks);
  Object.assign(newStocks, operation.stocksMilli);
  for (const [id4, plot] of Object.entries(operation.outsidePlots)) Object.assign(s.society.outside[id4], plot);
  const funded = s.tiles.filter((tile) => operation.fundedNonFarmTileIds.includes(tile.id));
  const add3 = (key, amount) => {
    stocks[key] = trialSafe(stocks[key] + amount);
  };
  let marketCapacity = 0, processorBatches = 0;
  const hospitalOperated = s.tiles.some((t) => t.building?.typeId === "hospital" && operation.byTile[t.id].operating);
  const craftTiles = s.society.items.workshops ? s.tiles.map((t) => ({ ...t, building: t.building ? { ...t.building } : null })) : [];
  const materialPosts = s.tiles.flatMap((tile) => tile.building && ctx?.posts[tile.id] ? [{ tileId: tile.id, typeId: tile.building.typeId }] : []);
  const facilities = societyFacilities(s, operatingIds);
  if (mansion) mansion.tavernOperated = facilities.tavernLevels.length > 0;
  const withCHTaxMilli = scaled(baseTaxMilli, 100 + 10 * facilities.countingHouseLevels, 100);
  const taxMilli = applyDifficulty(scaled(withCHTaxMilli, 1e4 + taxModifierBps, 1e4), profile.taxBps);
  const taxDeltaMilli = taxMilli - applyDifficulty(withCHTaxMilli, profile.taxBps);
  add3("gold", trialSafe(taxMilli - creditedTaxMilli));
  const lawGold = resolveLawGold(s, stocks), terms = lawTerms(lawGold.applied);
  let arrivalsBudgetBefore = 0, arrivalsBudgetAfter = 0;
  let luxuryImportedMilli = 0;
  for (const tile of funded) {
    const b = tile.building;
    if (b.typeId !== "trading-post" || b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
    const cost = scaled(3e3, b.level);
    if (stocks.gold < cost) continue;
    stocks.gold -= cost;
    luxuryImportedMilli = trialSafe(luxuryImportedMilli + scaled(2e3, b.level));
  }
  for (const tile of funded) {
    const b = tile.building;
    const d = trialBuilding(b.typeId);
    if (d.operation === "market" && (b.typeId === "town-market" && b.workers === buildingWorkerCap(b.typeId, b.level))) marketCapacity = trialSafe(marketCapacity + scaled(b.level, GOODS_STOCK_TRIAL.capacityPerLevelMilli));
  }
  for (const tile of funded) {
    const b = tile.building;
    if (trialBuilding(b.typeId).operation !== "processor") continue;
    const batches = Math.min(b.workers, PROCESSOR_MAX_BATCHES, Math.floor(stocks.wheat / PROCESSOR_WHEAT_PER_BATCH_MILLI));
    processorBatches += batches;
    stocks.wheat -= batches * PROCESSOR_WHEAT_PER_BATCH_MILLI;
    add3("food", itemOutput(batches * PROCESSOR_FOOD_PER_BATCH_MILLI, tile.id, "management", ctx));
    activities.push(`${tile.id}: Food Processor ${batches} batches.`);
  }
  for (const tile of funded) {
    const b = tile.building, d = trialBuilding(b.typeId);
    if (d.operation !== "cloth" || b.workers !== buildingWorkerCap(b.typeId, b.level)) continue;
    const batches = Math.min(b.workers, Math.floor(newStocks.wool / OUTSIDE_TRIAL.weaver.woolPerBatchMilli));
    newStocks.wool -= scaled(batches, OUTSIDE_TRIAL.weaver.woolPerBatchMilli);
    const output = itemOutput(scaled(batches, OUTSIDE_TRIAL.weaver.clothPerBatchMilli), tile.id, "technical", ctx);
    newStocks.cloth = trialSafe(newStocks.cloth + output);
    outside2.producedMilli.cloth = trialSafe(outside2.producedMilli.cloth + output);
  }
  const societyDemand = allocateRequirements({ society: s.society, foodAvailableMilli: 0, goodsServableMilli: Number.MAX_SAFE_INTEGER, luxuryImportedMilli: 0 }).goodsConsumedMilli;
  const demandMilli = societyDemand;
  let servedMilli = 0, woodUsed = 0, ironUsed = 0;
  let goodsStock;
  {
    const openingMilli = s.goodsStock.amountMilli;
    let producedMilli = 0;
    for (const tile of funded) {
      const b = tile.building;
      if (trialBuilding(b.typeId).operation !== "goods") continue;
      const clothBatches = population === 0 ? 0 : Math.min(b.workers, Math.floor(newStocks.cloth / OUTSIDE_TRIAL.workshopClothRecipe.clothMilli), Math.floor(stocks.wood / OUTSIDE_TRIAL.workshopClothRecipe.woodMilli));
      const clothWood = scaled(clothBatches, OUTSIDE_TRIAL.workshopClothRecipe.woodMilli);
      const plainBatches = population === 0 ? 0 : Math.min(b.workers - clothBatches, Math.floor((stocks.wood - clothWood) / GOODS_STOCK_TRIAL.woodPerBatchMilli));
      const batches = clothBatches + plainBatches;
      newStocks.cloth -= scaled(clothBatches, OUTSIDE_TRIAL.workshopClothRecipe.clothMilli);
      const wood = trialSafe(clothWood + scaled(plainBatches, GOODS_STOCK_TRIAL.woodPerBatchMilli));
      stocks.wood -= wood;
      woodUsed = trialSafe(woodUsed + wood);
      producedMilli = trialSafe(producedMilli + itemOutput(scaled(batches, GOODS_STOCK_TRIAL.goodsPerBatchMilli), tile.id, "technical", ctx));
      activities.push(`${tile.id}: Goods Workshop ${batches} batches; Goods stored, Wood charged once.`);
    }
    const available = trialSafe(openingMilli + producedMilli);
    servedMilli = Math.min(available, demandMilli, marketCapacity);
    const closingMilli = available - servedMilli, unmetMilli = demandMilli - servedMilli;
    s.goodsStock.amountMilli = closingMilli;
    goodsStock = Object.freeze({
      openingMilli,
      producedMilli,
      distributedMilli: servedMilli,
      closingMilli,
      demandMilli,
      unmetMilli,
      capacityMilli: marketCapacity,
      limitedBy: unmetMilli === 0 ? "none" : marketCapacity <= available ? "capacity" : "stock"
    });
  }
  const fulfillmentBps = demandMilli === 0 ? 1e4 : scaled(servedMilli, 1e4, demandMilli);
  const revenueMilli = applyDifficulty(scaled(servedMilli, GOODS_STOCK_TRIAL.goldPerGoodsMilli, 1e3), profile.goodsPriceBps);
  add3("gold", revenueMilli);
  const happinessBefore = s.happiness;
  let foodDemandMilli, foodConsumedMilli;
  let immigration;
  let societyReport;
  let trainingGoldMilli = 0;
  {
    const allocated = allocateRequirements({ society: s.society, foodAvailableMilli: stocks.food, goodsServableMilli: servedMilli, luxuryImportedMilli });
    foodDemandMilli = allocateRequirements({ society: s.society, foodAvailableMilli: Number.MAX_SAFE_INTEGER, goodsServableMilli: 0, luxuryImportedMilli: 0 }).foodConsumedMilli;
    foodConsumedMilli = allocated.foodConsumedMilli;
    immigration = resolveTrialImmigration(s, { fundedTileIds, farmBatches, processorBatches, woodProducedMilli, ironProducedMilli, operatingDebitMilli, foodDemandMilli, foodConsumedMilli, unpaidUpkeepMilli });
    arrivalsBudgetBefore = immigration.arrivals;
    arrivalsBudgetAfter = authorityArrivals(orderBefore.authority, arrivalsBudgetBefore, immigration.reason === "arrivals" && immigration.target > immigration.populationAfter);
    const resolved = resolveSocietyWeek({ lawTerms: terms, society: s.society, foodAvailableMilli: stocks.food, goodsServableMilli: servedMilli, luxuryImportedMilli, facilities, employment: societyEmployment(s), arrivalsBudget: arrivalsBudgetAfter, goldAvailableMilli: stocks.gold, levyPenalty });
    stocks.food -= resolved.foodConsumedMilli;
    stocks.gold -= resolved.goldSpentMilli;
    trainingGoldMilli = resolved.goldSpentMilli;
    s.society = resolved.society;
    s.happiness = resolved.cityHappiness;
    societyReport = resolved.report;
    settlement.cohorts.find((c) => c.id === "weekly_middle").count = societyPopulation(resolved.society);
    finishOutsideLand(s, operatingIds, outside2);
    activities.push(...releaseSocietyWorkers(s));
    const arrivals = Object.values(resolved.report.classes).reduce((total, c) => trialSafe(total + c.arrivals), 0);
    immigration = Object.freeze({ ...immigration, arrivals: trialSafe(arrivals + (resolved.report.eliteArrived === null ? 0 : 1)), populationAfter: societyPopulation(resolved.society) });
  }
  s.world.week = trialSafe(s.world.week + 1);
  s.phase = "report";
  let preparedCrime;
  let fundedAfterTheft;
  let fatalReduction = mansion?.terms.plain.fatalChanceBps ?? 0;
  const mansionAuthority = mansion && (() => {
    const { plain: plain2, paid, upkeepMilli } = mansion.terms;
    if (plain2.authority === paid.authority && plain2.fatalChanceBps === paid.fatalChanceBps) return plain2.authority;
    preparedCrime = prepareCrimeWeek(s, operatingIds, crimeRandom(s.world.worldMetadata.worldSeed, s.world.week - 1));
    fundedAfterTheft = mansionUpkeepFunded(s, upkeepMilli, stocks.gold - preparedCrime.goldLossMilli);
    const effects2 = fundedAfterTheft ? paid : plain2;
    fatalReduction = effects2.fatalChanceBps;
    return effects2.authority;
  });
  const order = resolveOrderWeek(s, operatingIds, { before: orderBefore, taxModifierBps, taxDeltaMilli, arrivalsBudgetBefore, arrivalsBudgetAfter }, terms, ctx, mansionAuthority, mansion?.stressPenalty);
  if (order.tensionAdded > 0) societyReport.tensionAfter = s.society.tension;
  if (order.satisfactionLost > 0) {
    s.happiness = cityHappiness(s.society.satisfaction, societyCounts(s.society), happinessBefore);
    for (const key of ["free", "makers", "luminaries", "merchants"]) societyReport.classes[key].satisfactionAfter = s.society.satisfaction[key];
  }
  const lawPromise = resolveLawPromiseWeek(s);
  if (lawPromise?.outcome === "broken") societyReport.classes[lawPromise.group].satisfactionAfter = s.society.satisfaction[lawPromise.group];
  const laws = { inForce: [...s.society.laws.active], costs: lawGold.costs, unfunded: lawGold.unfunded, incomeMilli: lawIncomeMilli, promise: lawPromise };
  const crimeEvent = resolveCrimeWeek(s, operatingIds, void 0, ctx, fatalReduction, preparedCrime, mansion?.terms.wife);
  if (immigration && crimeEvent.event?.soldiersKilled) immigration = Object.freeze({ ...immigration, populationAfter: societyPopulation(s.society) });
  const crisis = s.society.crisis.fallCause === "assassination" ? void 0 : resolveCrisisWeek(s, { foodDemandMilli, foodConsumedMilli });
  const items = resolveItemWeek(s, ctx, hospitalOperated, crisis?.stageBefore === "rebellion", materialPosts);
  const crafting = completeCraftOrders(s.society.items, { tiles: craftTiles, operatingIds, week: s.world.week - 1, ctx });
  if (crafting.crafted.length) items.crafted = crafting.crafted;
  if (crafting.workshopsIdle.length) items.workshopsIdle = crafting.workshopsIdle;
  societyReport.tensionAfter = s.society.tension;
  order.after.authority = s.society.order.authority;
  spoilOutsideStocks(s, operatingIds, outside2);
  if (goodsStock) goodsStock = Object.freeze({ ...goodsStock, closingMilli: s.goodsStock.amountMilli });
  outside2.stocksAfter = { ...s.society.stocksMilli };
  let householdUpkeep;
  for (const { id: id4, building } of s.tiles) {
    if (!building || npcBeds(building.typeId, building.level) === 0) continue;
    householdUpkeep ??= { paidMilli: 0, unpaidMilli: 0 };
    const charge = id4 === MANSION_TILE_ID ? mansion : void 0;
    const due = charge?.terms.upkeepMilli ?? homeUpkeepMilli(building, profile.upkeepBps);
    if (charge) {
      charge.paid = stocks.gold >= due;
      if (fundedAfterTheft !== void 0 && charge.paid !== fundedAfterTheft) throw Error("Mansion funding changed before upkeep.");
    }
    if (stocks.gold < due) {
      householdUpkeep.unpaidMilli = trialSafe(householdUpkeep.unpaidMilli + due);
      continue;
    }
    stocks.gold -= due;
    householdUpkeep.paidMilli = trialSafe(householdUpkeep.paidMilli + due);
  }
  const goods = Object.freeze({ demandMilli, servedMilli, fulfillmentBps, woodUsed, ironUsed, revenueMilli });
  return Object.freeze({ items, laws, crimeEvent, ...crisis ? { crisis } : {}, order, outside: outside2, week: s.world.week - 1, before: Object.freeze(before), after: Object.freeze({ ...stocks }), taxMilli, farmBatchGoldMilli, farmExtraUpkeepMilli, upkeepPaidMilli, unpaidUpkeepMilli, foodDemandMilli, foodConsumedMilli, happinessBefore, happinessAfter: s.happiness, goods, ...goodsStock ? { goodsStock } : {}, ...societyReport ? { society: societyReport, luxuryImportedMilli, trainingGoldMilli } : {}, activities: Object.freeze(activities), ...immigration ? { immigration } : {}, ...householdUpkeep ? { householdUpkeep: Object.freeze(householdUpkeep) } : {} });
}
function resolveItemWeek(s, ctx, hospitalOperated, wasRebellion, materialPosts) {
  const society = s.society, items = society.items, week = s.world.week - 1, seed = s.world.worldMetadata.worldSeed;
  const report = { materials: [], found: null, expired: [], legendary: null, hospitalOperated, regen: 1 + Number(hospitalOperated) + (ctx?.playerRegen ?? 0) };
  const materialRng = itemRandom(seed, week, "material");
  for (const post of materialPosts) {
    const pool = Object.keys(ITEM_CATALOG).filter((id4) => ITEM_CATALOG[id4].category === "material" && !!ITEM_CATALOG[id4].building?.includes(post.typeId));
    if (!pool.length) continue;
    const rarity2 = drawItemRarity(ITEM_TRIAL.materialOddsBps, materialRng);
    const materialId = pool.find((id4) => ITEM_CATALOG[id4].rarity === rarity2);
    if (!materialId) continue;
    const count16 = items.materials[materialId] ?? 0, lost = count16 >= ITEM_TRIAL.stackCap;
    if (!lost) items.materials[materialId] = count16 + 1;
    report.materials.push({ tileId: post.tileId, materialId, lost });
  }
  const steelRng = itemRandom(seed, week, "steel");
  for (const post of materialPosts) if (post.typeId === "mine" && steelRng() * 1e4 < NPC_CONDITION.drugStore.steelBps) {
    const count16 = items.materials.steel ?? 0, lost = count16 >= ITEM_TRIAL.stackCap;
    if (!lost) items.materials.steel = count16 + 1;
    report.materials.push({ tileId: post.tileId, materialId: "steel", lost });
  }
  const grant = (defId) => {
    if (items.inventory.length < ITEM_TRIAL.inventoryCap) {
      items.inventory.push({ id: items.nextItemId++, defId });
      return { stored: false, lost: false };
    }
    if (items.storage.length < ITEM_TRIAL.storageCap) {
      items.storage.push({ item: { id: items.nextItemId++, defId }, expiresWeek: week + ITEM_TRIAL.storageWeeks });
      return { stored: true, lost: false };
    }
    return { stored: false, lost: true };
  };
  const findRng = itemRandom(seed, week, "find"), rarity = drawItemRarity(ITEM_TRIAL.findOddsBps, findRng);
  if (rarity) {
    const pool = Object.keys(ITEM_CATALOG).filter((id4) => isMarketItem(ITEM_CATALOG[id4]) && ITEM_CATALOG[id4].rarity === rarity);
    const defId = pool[Math.floor(findRng() * pool.length)];
    report.found = { defId, ...grant(defId) };
  }
  report.expired = items.storage.filter((entry) => entry.expiresWeek <= week).map((entry) => entry.item.defId);
  items.storage = items.storage.filter((entry) => entry.expiresWeek > week);
  const goals2 = items.goals;
  goals2.rebellionSeen ||= wasRebellion || society.crisis.stage === "rebellion";
  goals2.authorityStreak = society.order.authority >= 90 ? trialSafe(goals2.authorityStreak + 1) : 0;
  const candidates = { calm: goals2.rebellionSeen && society.crisis.stage === "none", authority: goals2.authorityStreak >= 4, week52: week >= 52, research: RESEARCH_TOPICS.every((topic) => society.research.completed.includes(topic)) };
  const pending2 = [...goals2.pending ?? []];
  for (const goal of ITEM_GOAL_IDS) if (!goals2[goal] && candidates[goal]) {
    goals2[goal] = true;
    pending2.push(goal);
  }
  pending2.sort((a, b) => ITEM_GOAL_IDS.indexOf(a) - ITEM_GOAL_IDS.indexOf(b));
  const legendaryRng = itemRandom(seed, week, "legendary");
  let delivered = 0;
  for (const goal of pending2) {
    if (items.inventory.length >= ITEM_TRIAL.inventoryCap && items.storage.length >= ITEM_TRIAL.storageCap) break;
    const owned = new Set([...items.inventory, ...items.consumables, ...items.storage.map((entry) => entry.item), ...Object.values(items.equipped).flatMap((worn) => Object.values(worn))].map((item) => item.defId));
    const pool = Object.keys(ITEM_CATALOG).filter((id4) => isMarketItem(ITEM_CATALOG[id4]) && ITEM_CATALOG[id4].rarity === "legendary" && !owned.has(id4));
    if (!pool.length) break;
    const defId = pool[Math.floor(legendaryRng() * pool.length)];
    if (grant(defId).lost) break;
    report.legendary ??= { goal, defId };
    delivered++;
  }
  const waiting = pending2.slice(delivered);
  if (waiting.length) {
    goals2.pending = waiting;
    report.pendingLegendary = [...waiting];
  } else delete goals2.pending;
  items.market = drawItemMarket(seed, s.world.week);
  items.drugShelf = drawDrugShelf(seed, s.world.week);
  let marketNegotiationPercent = 0;
  for (const tile of s.tiles) if (tile.building?.enabled && tile.building.typeId === "town-market" && ctx?.posts[tile.id]) {
    const effect = ITEM_TRIAL.effects;
    marketNegotiationPercent = Math.max(marketNegotiationPercent, teamBonus(ctx.posts[tile.id], (skills2) => Math.min(effect.marketCapPercent, Math.floor(Math.max(0, skills2.negotiation - effect.threshold) / effect.marketStep))));
  }
  if (marketNegotiationPercent) items.market = items.market.map((offer) => ({ ...offer, priceMilli: scaled(offer.priceMilli, 100 - marketNegotiationPercent, 100) }));
  return report;
}

// packages/simulation/src/tile-trial-apply.ts
function applyTileTrialCommand(state, raw, ctx, occupiedHomeTileIds, levyPenalty, mansion) {
  const fail15 = (code, message) => ({ success: false, state, error: { code, message } });
  try {
    if (!state.society || !state.goodsStock) return fail15("INVALID_STATE", "Trial state is invalid; nothing was changed.");
    if (state.society.crisis.stage === "fallen") return fail15("CITY_FALLEN", "The city has fallen. Start a New Game.");
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw))) return fail15("INVALID_COMMAND", "Command must contain plain data fields.");
    const c = { ...raw };
    if (c.expectedRevision !== state.revision) return fail15("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (c.type === "END_WEEK" && state.society.pendingCard) return fail15("CARD_PENDING", "Answer the crisis first.");
    if (state.phase === "report" && c.type !== "NEXT_WEEK" && c.type !== "CHOOSE_CARD_OPTION") return fail15("FORBIDDEN", "Read the report, then choose Plan next week.");
    if (state.phase === "planning" && c.type === "NEXT_WEEK") return fail15("FORBIDDEN", "Finish this week before planning the next one.");
    const keys2 = {
      ENACT_LAW: ["lawId", "lobby"],
      REPEAL_LAW: ["lawId"],
      CHOOSE_CARD_OPTION: ["cardId", "option"],
      CLEAR: ["tileId", "workers"],
      SET_RESEARCH: ["topic"],
      BUILD_DEEP_SHAFT: ["tileId"],
      EXTEND_WALL: [],
      SET_TRAINING: ["target"],
      END_WEEK: ["expectedWeek"],
      NEXT_WEEK: [],
      LOAD_TRIAL: ["snapshot"],
      BUILD: ["tileId", "typeId"],
      REPLACE: ["tileId", "typeId"],
      UPGRADE: ["tileId"],
      SET_WORKERS: ["tileId", "workers"],
      SET_ENABLED: ["tileId", "enabled"]
    };
    if (typeof c.type !== "string" || !Object.hasOwn(keys2, c.type) || !hasWeeklyKeys(c, ["type", "expectedRevision", ...keys2[c.type]])) return fail15("INVALID_COMMAND", "Unknown command or fields.");
    if (["EXTEND_WALL", "SET_TRAINING"].includes(c.type) && !state.society) return fail15("UNSUPPORTED_RULESET", "This command requires a society city.");
    let next = structuredClone(state);
    let report;
    if (c.type === "ENACT_LAW") {
      const view = previewLawVote(next, c.lawId, c.lobby);
      if (view.refusal) return fail15(view.refusal.code, view.refusal.message);
      const society = next.society, laws = society.laws, lawId = c.lawId;
      const clamp13 = (n) => Math.max(0, Math.min(100, n));
      next.world.settlements[next.world.activeSettlementId].inventory.gold -= view.goldMilli;
      for (const group of view.groups) if (group.lobby === "force") {
        society.satisfaction[group.group] = clamp13(society.satisfaction[group.group] + LAW_TRIAL.force.satisfaction);
        society.tension = clamp13(society.tension + LAW_TRIAL.force.tension);
        society.standing = clamp13(society.standing + LAW_TRIAL.force.standing);
      }
      if (view.groups.some((group) => group.lobby === "force")) next.happiness = cityHappiness(society.satisfaction, societyCounts(society), next.happiness);
      for (const group of view.groups) if (group.lobby === "promise") laws.promise = { group: group.group, lawId, satisfactionAtVote: society.satisfaction[group.group], weeksLeft: LAW_TRIAL.promise.weeks };
      laws.active.push(lawId);
      laws.votedWeek = next.world.week;
      delete laws.repealedUntil[lawId];
    } else if (c.type === "REPEAL_LAW") {
      if (!LAW_IDS.includes(c.lawId)) return fail15("UNKNOWN_LAW", LAW_MESSAGES.UNKNOWN_LAW);
      const society = next.society, lawId = c.lawId;
      if (!society.laws.active.includes(lawId)) return fail15("LAW_INACTIVE", LAW_MESSAGES.LAW_INACTIVE);
      society.laws.active = society.laws.active.filter((id4) => id4 !== lawId);
      society.order.authority = Math.max(0, society.order.authority + LAW_TRIAL.repeal.authority);
      society.laws.repealedUntil[lawId] = trialSafe(next.world.week + LAW_TRIAL.repeal.cooldownWeeks);
    } else if (c.type === "CHOOSE_CARD_OPTION") {
      const society = next.society, card = society.pendingCard;
      if (!card || c.cardId !== card.id) return fail15("UNKNOWN_CARD", "This card is no longer waiting for an answer.");
      if (!CARD_OPTIONS.includes(c.option)) return fail15("UNKNOWN_OPTION", "Choose Pay, Promise, Force or Refuse.");
      const inventory = next.world.settlements[next.world.activeSettlementId].inventory;
      const population = societyPopulation(society);
      trialSafe(population * CRISIS_TRIAL.pay[card.kind].milliPerResident);
      const view = crisisOptions(card.kind, { population, goldMilli: inventory.gold, security: society.order.security, promisePending: society.crisis.promise !== null }).find((v) => v.option === c.option);
      if (!view.available) return fail15("OPTION_UNAVAILABLE", view.reason);
      const clamp13 = (n) => Math.max(0, Math.min(100, n));
      inventory.gold -= view.goldMilli;
      society.tension = clamp13(society.tension + view.tensionDelta);
      if (view.option === "promise") society.crisis.promise = { stage: card.kind, weeksLeft: CRISIS_TRIAL.promise.weeks };
      if (view.option === "force") {
        society.order.authority = clamp13(society.order.authority + CRISIS_TRIAL.force.authority);
        society.order.crime = clamp13(society.order.crime + CRISIS_TRIAL.force.crime);
        for (const key of ["free", "makers", "luminaries", "merchants", "bound"]) society.satisfaction[key] = clamp13(society.satisfaction[key] + CRISIS_TRIAL.force.satisfaction);
        next.happiness = cityHappiness(society.satisfaction, societyCounts(society), next.happiness);
      }
      society.crisis.lastChoice = { stage: card.kind, option: view.option, goldMilli: view.goldMilli };
      society.pendingCard = null;
    } else if (c.type === "SET_RESEARCH") {
      const research = next.society.research, topic = c.topic;
      if (topic !== null && !RESEARCH_TOPICS.includes(topic)) return fail15("UNKNOWN_TOPIC", "Choose a supported research topic.");
      if (topic !== null) {
        if (research.completed.includes(topic)) return fail15("ALREADY_RESEARCHED", "This topic is already completed.");
        if (!research.paid.includes(topic)) {
          const inventory = next.world.settlements[next.world.activeSettlementId].inventory;
          const cost = OUTSIDE_TRIAL.research[topic].goldMilli;
          if (inventory.gold < cost) return fail15("INSUFFICIENT_RESOURCES", "Not enough Gold for research.");
          inventory.gold -= cost;
          research.paid.push(topic);
        }
      }
      research.topic = topic;
    } else if (c.type === "SET_TRAINING") {
      if (c.target !== null && !["makers", "luminaries", "merchants"].includes(c.target)) return fail15("INVALID_COMMAND", "Choose a training group.");
      next.society.training.target = c.target;
    } else if (c.type === "EXTEND_WALL") {
      const ring = next.society.wallRing;
      if (ring === 4) return fail15("WALL_COMPLETE", "All wall rings are open.");
      const prerequisite = ring === 1 ? "builders-yard" : ring === 2 ? "town-hall" : "counting-house";
      if (!next.tiles.some((t) => t.building?.typeId === prerequisite && t.building.enabled && t.building.workers === buildingWorkerCap(prerequisite, t.building.level))) return fail15("PREREQUISITE_MISSING", "An operating prerequisite building is required.");
      const inventory = next.world.settlements[next.world.activeSettlementId].inventory;
      const costs = ring === 1 ? { gold: 3e4, wood: 2e4, iron: 1e4 } : ring === 2 ? { gold: 6e4, wood: 4e4, iron: 2e4 } : { gold: RING4_TRIAL.goldMilli, wood: RING4_TRIAL.woodMilli, iron: RING4_TRIAL.ironMilli };
      for (const key of ["gold", "wood", "iron"]) if (inventory[key] < costs[key]) return fail15("INSUFFICIENT_RESOURCES", "Not enough resources to extend the wall.");
      const stone = ring === 3 ? OUTSIDE_TRIAL.wallRing3StoneMilli * RING4_TRIAL.stoneFactor : ring === 2 ? OUTSIDE_TRIAL.wallRing3StoneMilli : 0;
      if (next.society.stocksMilli.stone < stone) return fail15("INSUFFICIENT_RESOURCES", "Not enough Stone to extend the wall.");
      for (const key of ["gold", "wood", "iron"]) inventory[key] -= costs[key];
      next.society.stocksMilli.stone -= stone;
      next.society.wallRing = ring === 1 ? 2 : ring === 2 ? 3 : 4;
    } else if (c.type === "LOAD_TRIAL") {
      if (c.snapshot && typeof c.snapshot === "object" && !Object.hasOwn(c.snapshot, "society")) return fail15("INVALID_STATE", "Checkpoint economy is incompatible with this society city.");
      if (!isTileTrialPlanningState(c.snapshot) || !c.snapshot.society) return fail15("INVALID_SAVE_STATE", "Checkpoint must contain a valid society Planning state.");
      next = structuredClone(c.snapshot);
      next.revision = Math.max(state.revision, next.revision);
    } else if (c.type === "END_WEEK") {
      if (c.expectedWeek !== state.world.week) return fail15("WEEK_MISMATCH", "The week changed; this command was not applied.");
      report = runTileTrialWeek(next, ctx, levyPenalty, mansion);
    } else if (c.type === "NEXT_WEEK") next.phase = "planning";
    else {
      const tile = next.tiles.find((t) => t.id === c.tileId);
      if (!tile) return fail15("INVALID_TILE", "Select a valid tile.");
      const plot = societyPlot(tile.id);
      if (plot?.tier === "estate" && c.type !== "UPGRADE") return fail15("FIXED_BUILDING", "This estate is fixed. You can only upgrade its building.");
      if (c.type === "REPLACE" && occupiedHomeTileIds?.has(tile.id)) return fail15("HOME_OCCUPIED", "Move all residents out before replacing this home.");
      if (c.type === "REPLACE" && next.society.items.workshops && Object.hasOwn(next.society.items.workshops, tile.id)) return fail15("WORKSHOP_BUSY", "Cancel workshop orders and make room for ready outputs before replacing this building.");
      const outside2 = outsidePlot(tile.id), plotState = next.society.outside[tile.id];
      if (["CLEAR", "BUILD", "REPLACE", "UPGRADE", "BUILD_DEEP_SHAFT"].includes(c.type) && outside2) {
        if (outside2.ring > next.society.wallRing) return fail15("LOCKED_PLOT", "Extend the wall first.");
        if (c.type !== "CLEAR" && plotState.wild) return fail15("WILD_PLOT", "Clear this plot before building.");
      }
      if (c.type === "CLEAR") {
        if (!outside2) return fail15("NOT_OUTSIDE", "Choose an outside plot.");
        if (!plotState.wild) return fail15("NOT_WILD", "This plot is already cleared.");
        if (!Number.isSafeInteger(c.workers) || c.workers < 0) return fail15("INVALID_WORKFORCE", "Use whole nonnegative clearing workers.");
        const inventory = next.world.settlements[next.world.activeSettlementId].inventory;
        if (c.workers > 0 && !plotState.clearPaid) {
          if (inventory.gold < OUTSIDE_TRIAL.clearFeeGoldMilli) return fail15("INSUFFICIENT_RESOURCES", "Not enough Gold to start clearing.");
          inventory.gold -= OUTSIDE_TRIAL.clearFeeGoldMilli;
          plotState.clearPaid = true;
        }
        plotState.clearWorkers = c.workers;
      } else if (c.type === "BUILD_DEEP_SHAFT") {
        if (!next.society.research.completed.includes("deep-mining")) return fail15("RESEARCH_REQUIRED", "Complete Deep Mining first.");
        if (!outside2 || outside2.terrain !== "ore" && outside2.terrain !== "rock") return fail15("NOT_A_MINE", "Choose an Iron Mine or Quarry.");
        if (plotState.depositMilli === 0) return fail15("DEPOSIT_EXHAUSTED", "This deposit is exhausted.");
        if (tile.building?.typeId !== "mine" && tile.building?.typeId !== "quarry") return fail15("NOT_A_MINE", "Choose an Iron Mine or Quarry.");
        if (plotState.deepShaft) return fail15("ALREADY_DEEP", "This plot already has a Deep Shaft.");
        const inventory = next.world.settlements[next.world.activeSettlementId].inventory, discount2 = constructionDiscount(state);
        const cost = OUTSIDE_TRIAL.deepShaft;
        const gold = discounted(cost.goldMilli, discount2), wood = discounted(cost.woodMilli, discount2), stone = discounted(cost.stoneMilli, discount2);
        if (inventory.gold < gold || inventory.wood < wood || next.society.stocksMilli.stone < stone) return fail15("INSUFFICIENT_RESOURCES", "Not enough resources for a Deep Shaft.");
        const cap2 = trialSafe(plotState.capMilli + cost.depositBonusMilli), deposit = trialSafe(plotState.depositMilli + cost.depositBonusMilli);
        inventory.gold -= gold;
        inventory.wood -= wood;
        next.society.stocksMilli.stone -= stone;
        plotState.capMilli = cap2;
        plotState.depositMilli = deposit;
        plotState.deepShaft = true;
      } else if (["BUILD", "REPLACE", "UPGRADE"].includes(c.type)) {
        const typeId = c.type === "UPGRADE" ? tile.building?.typeId : c.typeId;
        if (state.society) {
          const info = typeof typeId === "string" && Object.hasOwn(SOCIETY_BUILDINGS, typeId) ? SOCIETY_BUILDINGS[typeId] : void 0;
          if (plot && plot.ring > state.society.wallRing) return fail15("LOCKED_PLOT", "Extend the wall first.");
          if (info?.reserved) return fail15("NOT_AVAILABLE", "This building is reserved.");
          if (plot && info && plot.tier !== info.tier && plot.tier !== info.alsoTier) return fail15("WRONG_TIER", "Choose the matching plot tier.");
          if (typeId === "market" || info && !plot || plot && !info) return fail15("INVALID_PLACEMENT", "Choose a supported plot.");
        }
        const d = typeof typeId === "string" ? trialBuilding(typeId) : void 0;
        if (!d || typeof typeId !== "string") return fail15("INVALID_BUILDING", "Select a known building type.");
        if (!d.terrain.includes(tile.terrain)) return fail15("INVALID_PLACEMENT", `${d.name} requires ${d.terrain.join(" or ")} terrain.`);
        if (c.type === "BUILD" && tile.building) return fail15("OCCUPIED", "This tile is occupied; use Replace or Upgrade.");
        if (c.type !== "BUILD" && !tile.building) return fail15("EMPTY_TILE", "Build a building on this tile first.");
        if (c.type !== "UPGRADE" && ["guild", "auction-house", "slave-market"].includes(typeId) && next.tiles.some((other) => other.id !== tile.id && other.building?.typeId === typeId))
          return fail15("ONE_PER_CITY", `Only one ${d.name} may be built per city.`);
        if (c.type !== "UPGRADE" && typeId === "retainers-hall" && tile.building?.typeId !== typeId && next.tiles.filter((other) => other.building?.typeId === typeId).length >= RETAINERS_HALL_TRIAL.maxPerCity)
          return fail15("HALL_LIMIT", "Only two Retainers' Halls may be built per city.");
        const level2 = c.type === "UPGRADE" ? tile.building.level + 1 : 1;
        if (level2 > d.maxLevel) return fail15("MAX_LEVEL", "This building is at its trial maximum level.");
        const inventory = next.world.settlements[next.world.activeSettlementId].inventory;
        const homeConstruction = npcBeds(typeId, level2) > 0;
        const discount2 = homeConstruction ? 0 : constructionDiscount(state);
        const costLevel = homeConstruction ? 1 : level2;
        const costs = { gold: trialSafe(d.cost.gold * costLevel), wood: trialSafe(d.cost.wood * costLevel), iron: trialSafe(d.cost.iron * costLevel) };
        for (const key of ["gold", "wood", "iron"]) costs[key] = discounted(costs[key], discount2);
        for (const key of ["gold", "wood", "iron"]) if (inventory[key] < costs[key]) return fail15("INSUFFICIENT_RESOURCES", `Not enough ${key} for this action.`);
        for (const key of ["gold", "wood", "iron"]) inventory[key] -= costs[key];
        const stone = level2 === 3 && !homeConstruction ? discounted(OUTSIDE_TRIAL.level3StoneMilli, discount2) : 0;
        if (next.society.stocksMilli.stone < stone) return fail15("INSUFFICIENT_RESOURCES", "Not enough Stone for level three.");
        next.society.stocksMilli.stone -= stone;
        if (c.type === "REPLACE") delete next.society.garrison[tile.id];
        tile.building = { typeId, level: level2, workers: c.type === "UPGRADE" ? tile.building.workers : 0, enabled: c.type === "UPGRADE" ? tile.building.enabled : true };
      } else {
        if (!tile.building) return fail15("EMPTY_TILE", "Build a building on this tile first.");
        if (c.type === "SET_WORKERS") {
          if (!tile.building.enabled || !Number.isSafeInteger(c.workers) || c.workers < 0) return fail15("INVALID_WORKFORCE", "Use whole nonnegative workers on an active building.");
          tile.building.workers = c.workers;
          trimGarrison(next.society, tile.id, tile.building.workers);
        } else {
          if (typeof c.enabled !== "boolean") return fail15("INVALID_COMMAND", "Active must be true or false.");
          tile.building.enabled = c.enabled;
          if (!c.enabled) {
            tile.building.workers = 0;
            delete next.society.garrison[tile.id];
          }
        }
      }
    }
    next.revision = trialSafe(next.revision + 1);
    if (!isTileTrialState(next)) return fail15("INVALID_PLAN", "The action exceeds building capacity or the shared workforce pool.");
    return { success: true, nextState: next, ...report ? { report } : {} };
  } catch {
    return fail15("EXECUTION_ERROR", "The action failed validation or safe arithmetic; the original state was preserved.");
  }
}
function constructionDiscount(state) {
  let discount2 = 0;
  for (const { building: b } of state.tiles) if (b?.typeId === "builders-yard" && b.enabled && b.workers === buildingWorkerCap(b.typeId, b.level)) discount2 = Math.max(discount2, b.level * 10);
  return discount2;
}
var discounted = (cost, discount2) => trialSafe(Number(BigInt(cost) * BigInt(100 - discount2) / 100n));

// packages/simulation/src/world-npc-apply.ts
function applyWorldNpcCityCommand(session, raw, ctx, levyPenalty, mansion) {
  const fail15 = (code, message) => ({ success: false, error: { code, message } });
  try {
    const type = raw && typeof raw === "object" ? Object.getOwnPropertyDescriptor(raw, "type")?.value : void 0;
    if (type === "LOAD_TRIAL") return fail15("INVALID_COMMAND", "Load an NPC world checkpoint through Continue or Import.");
    const occupiedHomes = new Set(session.npcs.map((npc) => npc.household.home));
    const result = applyTileTrialCommand(session.city, raw, ctx, occupiedHomes, levyPenalty, mansion);
    if (!result.success) return fail15(result.error.code, result.error.message);
    const city2 = result.nextState, slots = managerSlotTileIds(city2);
    const replaced = type === "REPLACE" ? Object.getOwnPropertyDescriptor(raw, "tileId")?.value : void 0;
    const npcs = session.npcs.map((npc) => structuredClone(npc)), bonds = structuredClone(session.bonds);
    for (const npc of npcs) if (npc.postTileId !== null && (!slots.includes(npc.postTileId) || npc.postTileId === replaced)) npc.postTileId = null;
    const promoted = settlePostLeads(npcs, city2);
    const report = result.report && promoted.length ? Object.freeze({ ...result.report, newLeads: promoted.map((npcId) => ({ npcId, tileId: npcs.find((npc) => npc.character.id === npcId).postTileId })) }) : result.report;
    return { success: true, next: { city: city2, outside: structuredClone(session.outside), npcs, bonds }, ...report ? { report } : {} };
  } catch {
    return fail15("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
  }
}

// packages/simulation/src/mansion-command.ts
var MANSION_COMMAND_TYPES = ["BUILD_ROOM", "UPGRADE_ROOM", "MOVE_TO_ROOM", "SET_ROLE", "BUY_FURNITURE", "MOVE_FURNITURE", "SELL_FURNITURE", "SET_TRAINING"];
var moveMessages = {
  SUITE_ROLE_ONLY: SUITE_MOVE_REFUSAL,
  MANSION_FULL: "The Mansion has no free bed.",
  ROOM_FULL: "That room has no free bed."
};
var fail4 = (code, message) => ({ success: false, error: { code, message } });
function moveNpcToMansionRoom(state, npc, roomId) {
  const room = state.city.society?.mansion.rooms.find((row) => row.id === roomId);
  if (!room) return { code: "INVALID_COMMAND", message: "Select a Mansion room." };
  const code = canMoveToMansionRoom(state.city, state.npcs, npc, room);
  if (code) return { code, message: moveMessages[code] };
  if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
  npc.household.home = MANSION_TILE_ID;
  npc.household.room = room.id;
  npc.postTileId = null;
  npc.ntr.planned = null;
  npc.ntr.choice = null;
  return null;
}
var fields = {
  BUILD_ROOM: ["typeId"],
  UPGRADE_ROOM: ["roomId"],
  MOVE_TO_ROOM: ["npcId", "roomId"],
  SET_ROLE: ["npcId", "role"],
  BUY_FURNITURE: ["roomId", "furnitureId"],
  MOVE_FURNITURE: ["fromRoomId", "furnitureId", "toRoomId"],
  SELL_FURNITURE: ["roomId", "furnitureId"],
  SET_TRAINING: ["npcId", "skill"]
};
function executeMansionCommand(state, type, raw) {
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", ...fields[type]])) return fail4("INVALID_COMMAND", "Unknown Mansion command fields.");
  if (raw.expectedRevision !== state.city.revision) return fail4("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  if (state.city.phase !== "planning") return fail4("FORBIDDEN", "Read the report, then choose Plan next week.");
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    const { city: city2 } = next, mansion = city2.society.mansion;
    if (type === "SET_TRAINING") {
      const { npcId, skill } = raw;
      if (typeof npcId !== "string" || skill !== null && !isSkillKey(skill)) return fail4("INVALID_COMMAND", "Choose a known trainee and skill.");
      const npc = npcId === "player" ? null : next.npcs.find((row) => row.character.id === npcId);
      if (npc === void 0) return fail4("UNKNOWN_NPC", "Select a known NPC.");
      if (npc && next.player.actions.pending?.npcId === npc.character.id) return fail4("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (npc && sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      const joining = npc === null && skill !== null && next.player.needs.trainingSkill === null;
      if (joining && next.player.actions.pending) return fail4("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (joining && actionPointsLeft(next) === 0) return fail4("NO_ACTION_POINTS", "No action points remain this week.");
      const code = trainingRefusal(city2, next.npcs, next.player.needs.trainingSkill, npc, skill);
      if (code) return fail4(code, TRAINING_REFUSALS[code]);
      if (npc) npc.household.training = skill;
      else {
        if (joining) next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: "training", npcId: null, outcome: "done" });
        next.player.needs.trainingSkill = skill;
      }
    } else if (type === "BUY_FURNITURE" || type === "MOVE_FURNITURE" || type === "SELL_FURNITURE") {
      const { furnitureId } = raw;
      const source = mansion.rooms.find((row) => row.id === (type === "MOVE_FURNITURE" ? raw.fromRoomId : raw.roomId));
      if (!source || !isMansionFurniture(furnitureId)) return fail4("INVALID_COMMAND", FURNITURE_REFUSALS.INVALID_COMMAND);
      if (type !== "BUY_FURNITURE" && !source.furniture.includes(furnitureId)) return fail4("INVALID_COMMAND", FURNITURE_REFUSALS.INVALID_COMMAND);
      const destination = type === "MOVE_FURNITURE" ? mansion.rooms.find((row) => row.id === raw.toRoomId) : source;
      if (type === "MOVE_FURNITURE" && (!destination || source === destination)) return fail4("INVALID_COMMAND", FURNITURE_REFUSALS.INVALID_COMMAND);
      if (type !== "BUY_FURNITURE" && furnitureBedInUse(source, furnitureId, next.npcs)) return fail4("BED_IN_USE", FURNITURE_REFUSALS.BED_IN_USE);
      if (type !== "SELL_FURNITURE") {
        const refusal2 = furniturePlacementRefusal(destination, furnitureId);
        if (refusal2) return fail4(refusal2, FURNITURE_REFUSALS[refusal2]);
      }
      const purse = next.player.purse, price2 = MANSION_CATALOG.furniture[furnitureId].priceMoneyMilli;
      if (type === "BUY_FURNITURE") {
        if (!canSpendMoney(purse, price2)) return fail4("NOT_ENOUGH_MONEY", "Not enough Money.");
        purse.moneyMilli -= price2;
      } else source.furniture.splice(source.furniture.indexOf(furnitureId), 1);
      if (type === "SELL_FURNITURE") purse.moneyMilli = trialSafe(purse.moneyMilli + furnitureResaleMilli(furnitureId));
      else destination.furniture.push(furnitureId);
    } else if (type === "SET_ROLE") {
      const { npcId, role } = raw;
      if (typeof npcId !== "string" || role !== null && !isMansionRole(role))
        return fail4("INVALID_COMMAND", "Choose a Mansion staff role.");
      const npc = next.npcs.find((row) => row.character.id === npcId);
      if (!npc) return fail4("UNKNOWN_NPC", "Select a known NPC.");
      if (next.player.actions.pending?.npcId === npc.character.id) return fail4("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      const refusal2 = mansionRoleRefusal(city2, next.npcs, npc, role);
      if (refusal2) return fail4(refusal2 === "CONCUBINE_SOURCE" ? "INVALID_COMMAND" : refusal2, MANSION_ROLE_REFUSALS[refusal2]);
      const pendingNpc = next.npcs.find((row) => row.character.id === next.player.actions.pending?.npcId);
      if (pendingNpc && pendingNpc.household.role !== mansionResidentRole(pendingNpc.household))
        return fail4("REFUSAL_OPEN", "Answer the pending refusal first.");
      for (const { household } of next.npcs) household.role = mansionResidentRole(household);
      npc.household.role = role;
      if (role === "wife" && npc.household.status === "servant") {
        npc.household.status = "lifelong";
        npc.household.contract = null;
        npc.household.notice = null;
      }
    } else if (type === "MOVE_TO_ROOM") {
      const npc = next.npcs.find((row) => row.character.id === raw.npcId);
      if (typeof raw.roomId !== "string" || typeof raw.npcId !== "string") return fail4("INVALID_COMMAND", "Select an NPC and Mansion room.");
      if (!npc) return fail4("UNKNOWN_NPC", "Select a known NPC.");
      if (next.player.actions.pending?.npcId === npc.character.id) return fail4("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      if (npc.household.home !== MANSION_TILE_ID) return fail4("NOT_A_HOME", "Choose a Mansion resident.");
      const failure2 = moveNpcToMansionRoom(next, npc, raw.roomId);
      if (failure2) return { success: false, error: failure2 };
    } else {
      const room = type === "UPGRADE_ROOM" ? mansion.rooms.find((row) => row.id === raw.roomId) : void 0;
      const level2 = mansionLevel(city2);
      const typeId = room?.typeId ?? raw.typeId;
      if (!level2 || !isMansionRoomType(typeId) || type === "UPGRADE_ROOM" && !room) return fail4("INVALID_COMMAND", "Select a Mansion room type or room.");
      const config = MANSION_CATALOG.roomTypes[typeId];
      if (room?.level === 3) return fail4("ROOM_MAX_LEVEL", "That room is already level 3.");
      if (!room && config.unlockLevel > level2) return fail4("ROOM_LOCKED", "Needs Mansion level " + config.unlockLevel + ".");
      if (!room && mansion.rooms.filter((row) => row.typeId === typeId).length >= config.maxCount[level2 - 1]) {
        return fail4("ROOM_LIMIT", "The Mansion has reached the limit for this room type.");
      }
      const nextLevel = room ? room.level + 1 : 1;
      const inventory = city2.world.settlements[city2.world.activeSettlementId].inventory;
      const { gold, wood, iron } = config.cost[nextLevel - 1];
      if (inventory.gold < gold) return fail4("NOT_ENOUGH_GOLD", "There is not enough Gold for that room.");
      if (inventory.wood < wood || inventory.iron < iron) return fail4("INSUFFICIENT_RESOURCES", "There is not enough Wood or Iron for that room.");
      inventory.gold -= gold;
      inventory.wood -= wood;
      inventory.iron -= iron;
      if (room) room.level = nextLevel;
      else {
        mansion.rooms.push({ id: "room-" + mansion.nextRoomSeq, typeId, level: nextLevel, furniture: [] });
        mansion.nextRoomSeq = trialSafe(mansion.nextRoomSeq + 1);
      }
    }
    settlePostLeads(next.npcs, city2);
    city2.revision = trialSafe(city2.revision + 1);
    return { success: true, next };
  } catch {
    return fail4("EXECUTION_ERROR", "The Mansion action failed; the original session was preserved.");
  }
}

// packages/simulation/src/world-npc.ts
function executeWorldNpcCommand(session, raw, pendingNpcId) {
  const fail15 = (code, message) => ({ success: false, error: { code, message } });
  try {
    if (!hasWeeklyKeys(session, ["city", "outside", "npcs", "bonds"]) || !isTileTrialState(session.city)) return fail15("INVALID_STATE", "World session is invalid; nothing was changed.");
    const keys2 = { ASSIGN_NPC: ["npcId", "tileId"], UNASSIGN_NPC: ["npcId"], SET_POST_LEAD: ["npcId"], MOVE_NPC_HOME: ["npcId", "homeTileId"] };
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw)) || typeof raw.type !== "string" || !Object.hasOwn(keys2, raw.type)) {
      return fail15("INVALID_COMMAND", "Unknown NPC command or fields.");
    }
    const mansion = raw.type === "MOVE_NPC_HOME" && raw.homeTileId === MANSION_TILE_ID;
    const expected = ["type", "expectedRevision", ...keys2[raw.type], ...mansion ? ["roomId"] : []];
    if (!hasWeeklyKeys(raw, expected) || typeof raw.npcId !== "string" || raw.type === "ASSIGN_NPC" && typeof raw.tileId !== "string" || raw.type === "MOVE_NPC_HOME" && typeof raw.homeTileId !== "string" || mansion && typeof raw.roomId !== "string") {
      return fail15("INVALID_COMMAND", "Unknown NPC command or fields.");
    }
    const c = { ...raw };
    if (raw.expectedRevision !== session.city.revision) return fail15("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (session.city.phase === "report") return fail15("FORBIDDEN", "Read the report, then choose Plan next week.");
    if (!isNpcWorldSessionState(session)) return fail15("INVALID_STATE", "World session is invalid; nothing was changed.");
    const next = structuredClone(session);
    next.npcs = next.npcs.map((npc2) => structuredClone(npc2));
    const npc = next.npcs.find((n) => n.character.id === c.npcId);
    if (!npc) return fail15("UNKNOWN_NPC", "Select a known NPC.");
    if (npc.character.id === pendingNpcId) return fail15("REFUSAL_OPEN", "Answer the pending refusal first.");
    if (c.type === "SET_POST_LEAD") {
      if (npc.postTileId === null) return fail15("NO_CITY_POST", "Select an NPC with a city post.");
      if (npc.postLead) return fail15("ALREADY_LEAD", "She already leads that team.");
      for (const member of next.npcs) if (member.postTileId === npc.postTileId) member.postLead = member === npc;
    } else if (c.type === "MOVE_NPC_HOME") {
      const home = c.homeTileId, capacity = homeBeds(next.city, home);
      if (!capacity) return fail15("NOT_A_HOME", "Select the Mansion or a Retainers' Hall.");
      if (mansion) {
        const failure2 = moveNpcToMansionRoom(next, npc, c.roomId);
        if (failure2) return { success: false, error: failure2 };
      } else if (home !== npc.household.home) {
        if (homeResidents(next.npcs, home) >= capacity) return fail15("NO_BED", "That home has no free bed.");
        if (npc.household.home === MANSION_TILE_ID) Object.assign(npc.household, { room: null, role: null, training: null });
        npc.household.training = null;
        npc.household.home = home;
      }
    } else if (c.type === "ASSIGN_NPC") {
      if (npc.household.home === "estate-1") return fail15("NOT_IN_HALL", "Only Retainers' Hall residents can hold a city post.");
      if (!managerSlotTileIds(next.city).includes(c.tileId)) return fail15("LOCKED_POST", "That post is not unlocked. Build a supported building there first.");
      if (npc.postTileId !== c.tileId) {
        if (npc.postTileId !== null) return fail15("ALREADY_ASSIGNED", `${npc.character.name} already holds a post. Unassign her first.`);
        if (freePostPlaces(next, c.tileId) === 0) return fail15("POST_OCCUPIED", "Every place there is taken.");
        npc.postTileId = c.tileId;
      }
    } else npc.postTileId = null;
    settlePostLeads(next.npcs, next.city);
    next.city.revision = trialSafe(next.city.revision + 1);
    return { success: true, next };
  } catch {
    return fail15("INVALID_STATE", "The NPC action failed validation; the original session was preserved.");
  }
}

// packages/simulation/src/item-command.ts
var ITEM_COMMAND_TYPES = ["BUY_ITEM", "SELL_ITEM", "SELL_MATERIAL", "DESTROY_ITEM", "EQUIP_ITEM", "UNEQUIP_ITEM", "USE_CONSUMABLE", "BUY_POTION", "CLAIM_STORED_ITEM", "PLACE_CRAFT_ORDER", "CANCEL_CRAFT_ORDER"];
var fields2 = { BUY_ITEM: ["offerIndex"], SELL_ITEM: ["itemId"], SELL_MATERIAL: ["materialId", "count"], DESTROY_ITEM: ["itemId"], EQUIP_ITEM: ["itemId", "characterId"], UNEQUIP_ITEM: ["characterId", "slot"], USE_CONSUMABLE: ["itemId"], BUY_POTION: ["tileId", "potion"], CLAIM_STORED_ITEM: ["itemId"], PLACE_CRAFT_ORDER: ["tileId", "recipeId"], CANCEL_CRAFT_ORDER: ["tileId", "index"] };
var fail5 = (code, message = code) => ({ success: false, error: { code, message } });
var count15 = (v) => Number.isSafeInteger(v) && v >= 0;
var safe4 = (v) => {
  if (!Number.isSafeInteger(v) || v < 0) throw Error("Unsafe item arithmetic");
  return v;
};
function executeItemCommand(session, raw) {
  try {
    if (!isLiveCharacterLifeSessionState(session) || !session.city.society) return fail5("FORBIDDEN");
    const characterIds = [session.player.character.id, ...session.npcs.map((n) => n.character.id)];
    if (!isItemsState(session.city.society.items, characterIds)) return fail5("FORBIDDEN");
    if (session.city.society.crisis.stage === "fallen" || session.city.phase !== "planning") return fail5("FORBIDDEN");
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw))) return fail5("FORBIDDEN");
    const type = raw.type;
    if (!ITEM_COMMAND_TYPES.includes(type)) return fail5("FORBIDDEN");
    if (!count15(raw.expectedRevision) || raw.expectedRevision !== session.city.revision) return fail5("STALE_COMMAND");
    if (type === "EQUIP_ITEM" && Object.hasOwn(raw, "slot")) return fail5("SLOT_MISMATCH");
    if (type === "USE_CONSUMABLE" && Object.hasOwn(raw, "characterId")) return fail5("FORBIDDEN");
    const optionalItem = type === "PLACE_CRAFT_ORDER" && Object.hasOwn(raw, "itemId") ? ["itemId"] : [];
    if (!hasWeeklyKeys(raw, ["type", "expectedRevision", ...fields2[type], ...optionalItem])) return fail5("FORBIDDEN");
    if ((type === "EQUIP_ITEM" || type === "UNEQUIP_ITEM") && session.player.actions.pending && session.player.actions.pending.npcId === raw.characterId && session.npcs.some((npc) => npc.character.id === raw.characterId))
      return fail5("REFUSAL_OPEN", "Answer the pending refusal first.");
    if ((type === "EQUIP_ITEM" || type === "UNEQUIP_ITEM") && typeof raw.characterId === "string" && sceneOpen(session, raw.characterId)) return { success: false, error: SCENE_OPEN };
    const next = structuredClone(session), s = next.city.society.items;
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    const purse = next.player.purse;
    const stock = next.city.world.settlements[next.city.world.activeSettlementId].inventory;
    const locate = (id4) => [s.inventory, s.consumables].map((list3) => ({ list: list3, index: list3.findIndex((i) => i.id === id4) })).find((p) => p.index >= 0);
    const receive = (item) => {
      const list3 = ITEM_CATALOG[item.defId].category === "consumable" ? s.consumables : s.inventory;
      if (list3.length >= (list3 === s.inventory ? ITEM_TRIAL.inventoryCap : ITEM_TRIAL.consumableCap)) return false;
      list3.push(item);
      list3.sort((a, b) => a.id - b.id);
      return true;
    };
    const purchase = (defId, price2) => {
      if (!canSpendMoney(purse, price2)) return fail5("NOT_ENOUGH_MONEY");
      if (!receive({ id: s.nextItemId, defId })) return fail5("INVENTORY_FULL");
      s.nextItemId = safe4(s.nextItemId + 1);
      purse.moneyMilli -= price2;
      return null;
    };
    if (type === "BUY_ITEM" || type === "SELL_ITEM" || type === "SELL_MATERIAL") {
      if (!next.city.tiles.some((t) => t.building?.typeId === "town-market" && t.building.enabled)) return fail5("NO_SHOP");
    }
    if (type === "PLACE_CRAFT_ORDER") {
      if (typeof raw.recipeId !== "string" || !Object.hasOwn(RECIPES, raw.recipeId)) return fail5("RECIPE_UNKNOWN");
      const recipe = RECIPES[raw.recipeId], tileId = raw.tileId;
      const building = typeof tileId === "string" ? next.city.tiles.find((t) => t.id === tileId)?.building : void 0;
      if (!building?.enabled || !recipe.workshops.includes(building.typeId)) return fail5("NO_WORKSHOP");
      const heldItems = [], materials = {};
      for (const input of recipe.inputs) {
        if (ITEM_CATALOG[input.defId].category === "material") {
          if ((s.materials[input.defId] ?? 0) < input.count) return fail5("MISSING_INPUT");
          materials[input.defId] = input.count;
        } else {
          const found = locate(raw.itemId);
          if (input.count !== 1 || !found || found.list[found.index].defId !== input.defId) return fail5("MISSING_INPUT");
          heldItems.push(found.list[found.index]);
        }
      }
      const workshop = s.workshops && Object.hasOwn(s.workshops, tileId) ? s.workshops[tileId] : { orders: [], ready: [] };
      if (workshop.orders.length >= CRAFT_TRIAL.queueCap) return fail5("QUEUE_FULL");
      if (!canSpendMoney(purse, recipe.feeMilli)) return fail5("NOT_ENOUGH_MONEY");
      for (const item of heldItems) {
        const found = locate(item.id);
        found.list.splice(found.index, 1);
      }
      for (const [id4, n] of Object.entries(materials)) {
        s.materials[id4] -= n;
        if (!s.materials[id4]) delete s.materials[id4];
      }
      purse.moneyMilli -= recipe.feeMilli;
      workshop.orders.push({ recipeId: raw.recipeId, items: heldItems, materials: Object.fromEntries(Object.keys(ITEM_CATALOG).filter((id4) => Object.hasOwn(materials, id4)).map((id4) => [id4, materials[id4]])), feeMilli: recipe.feeMilli });
      s.workshops = Object.fromEntries([...Object.entries(s.workshops ?? {}).filter(([id4]) => id4 !== tileId), [tileId, workshop]].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    } else if (type === "CANCEL_CRAFT_ORDER") {
      const tileId = raw.tileId;
      const workshop = typeof tileId === "string" && s.workshops && Object.hasOwn(s.workshops, tileId) ? s.workshops[tileId] : void 0;
      if (!workshop || !count15(raw.index) || !workshop.orders[raw.index]) return fail5("ORDER_UNKNOWN");
      const order = workshop.orders[raw.index];
      for (const item of order.items) if (!receive(item)) return fail5("INVENTORY_FULL");
      for (const [id4, n] of Object.entries(order.materials)) {
        const total = safe4((s.materials[id4] ?? 0) + n);
        if (total > ITEM_TRIAL.stackCap) return fail5("INVENTORY_FULL");
        s.materials[id4] = total;
      }
      purse.moneyMilli = safe4(purse.moneyMilli + order.feeMilli);
      workshop.orders.splice(raw.index, 1);
      if (!workshop.orders.length && !workshop.ready.length) delete s.workshops[tileId];
      if (!Object.keys(s.workshops).length) delete s.workshops;
    } else if (type === "BUY_ITEM") {
      if (!count15(raw.offerIndex) || !s.market[raw.offerIndex]) return fail5("ITEM_UNKNOWN");
      const offer = s.market[raw.offerIndex], error2 = purchase(offer.defId, offer.priceMilli);
      if (error2) return error2;
      s.market.splice(raw.offerIndex, 1);
    } else if (type === "BUY_POTION") {
      if (![1, 2, 3].includes(raw.potion)) return fail5("ITEM_UNKNOWN");
      const b = next.city.tiles.find((t) => t.id === raw.tileId)?.building;
      if (!b?.enabled || !["hospital", "drug-store"].includes(b.typeId)) return fail5("NO_SHOP");
      if (b.typeId === "hospital" && (b.workers !== buildingWorkerCap(b.typeId, b.level) || stock.gold < safe4(trialBuilding(b.typeId).upkeepMilli * b.level) || next.city.society.stocksMilli.herbs < safe4(OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli * b.level))) return fail5("NO_SHOP");
      const tier2 = String(raw.potion), error2 = purchase(`heal-potion-${tier2}`, ITEM_TRIAL.potionPricesMilli[tier2]);
      if (error2) return error2;
    } else if (type === "SELL_MATERIAL") {
      const id4 = raw.materialId;
      if (typeof id4 !== "string" || !Object.hasOwn(ITEM_CATALOG, id4) || ITEM_CATALOG[id4].category !== "material" || !count15(raw.count) || raw.count < 1 || !s.materials[id4] || s.materials[id4] < raw.count) return fail5("ITEM_UNKNOWN");
      const d = ITEM_CATALOG[id4];
      if (d.rarity === "legendary") return fail5("NOT_SELLABLE");
      purse.moneyMilli = safe4(purse.moneyMilli + safe4(Math.floor(safe4(d.basePriceMilli * ITEM_TRIAL.resaleBps) / 1e4) * raw.count));
      s.materials[id4] -= raw.count;
      if (s.materials[id4] === 0) delete s.materials[id4];
    } else if (type === "CLAIM_STORED_ITEM") {
      const index = s.storage.findIndex((v) => v.item.id === raw.itemId);
      if (index < 0) return fail5("ITEM_UNKNOWN");
      if (!receive(s.storage[index].item)) return fail5("INVENTORY_FULL");
      s.storage.splice(index, 1);
    } else if (type === "UNEQUIP_ITEM") {
      if (typeof raw.characterId !== "string" || !characterIds.includes(raw.characterId)) return fail5("ITEM_UNKNOWN");
      if (!isOpenItemSlot(raw.slot)) return fail5("SLOT_MISMATCH");
      const worn = Object.hasOwn(s.equipped, raw.characterId) ? s.equipped[raw.characterId] : void 0, item = worn?.[raw.slot];
      if (!worn || !item) return fail5("ITEM_UNKNOWN");
      if (!receive(item)) return fail5("INVENTORY_FULL");
      delete worn[raw.slot];
      if (!Object.keys(worn).length) delete s.equipped[raw.characterId];
    } else {
      if (type === "EQUIP_ITEM" && typeof raw.itemId === "string" && Object.hasOwn(ITEM_CATALOG, raw.itemId) && !isWearable(ITEM_CATALOG[raw.itemId])) return fail5("SLOT_MISMATCH");
      const found = locate(raw.itemId);
      if (!found) return fail5("ITEM_UNKNOWN");
      const item = found.list[found.index], d = ITEM_CATALOG[item.defId];
      if (type === "SELL_ITEM") {
        if (d.rarity === "legendary") return fail5("NOT_SELLABLE");
        purse.moneyMilli = safe4(purse.moneyMilli + Math.floor(safe4(d.basePriceMilli * ITEM_TRIAL.resaleBps) / 1e4));
        found.list.splice(found.index, 1);
      } else if (type === "DESTROY_ITEM") found.list.splice(found.index, 1);
      else if (type === "USE_CONSUMABLE") {
        if (found.list !== s.consumables) return fail5("SLOT_MISMATCH");
        const tier2 = item.defId.replace("heal-potion-", "");
        if (!Object.hasOwn(ITEM_TRIAL.potionHeal, tier2)) return fail5("ITEM_UNKNOWN");
        next.player.character.health = Math.min(100, next.player.character.health + ITEM_TRIAL.potionHeal[tier2]);
        found.list.splice(found.index, 1);
      } else if (type === "EQUIP_ITEM") {
        if (!isWearable(d) || !isOpenItemSlot(d.slot)) return fail5("SLOT_MISMATCH");
        if (typeof raw.characterId !== "string" || !characterIds.includes(raw.characterId)) return fail5("ITEM_UNKNOWN");
        if (d.kind !== (raw.characterId === session.player.character.id ? "player" : "npc")) return fail5("KIND_MISMATCH");
        const worn = Object.hasOwn(s.equipped, raw.characterId) ? s.equipped[raw.characterId] : {}, slots = d.slot === "set" ? ["set", "top", "bottom", "shoes"] : ["top", "bottom", "shoes"].includes(d.slot) ? [d.slot, "set"] : [d.slot];
        const displaced = slots.flatMap((slot) => worn[slot] ? [worn[slot]] : []);
        if (s.inventory.length - 1 + displaced.length > ITEM_TRIAL.inventoryCap) return fail5("INVENTORY_FULL");
        found.list.splice(found.index, 1);
        for (const slot of slots) delete worn[slot];
        for (const old of displaced) receive(old);
        worn[d.slot] = item;
        Object.defineProperty(s.equipped, raw.characterId, { value: worn, enumerable: true, writable: true, configurable: true });
      }
    }
    const firstId = (worn) => Math.min(...Object.values(worn).map((i) => i.id));
    s.equipped = Object.fromEntries(Object.entries(s.equipped).sort((a, b) => firstId(a[1]) - firstId(b[1])).map(([id4, worn]) => [id4, Object.fromEntries(Object.entries(worn).sort((a, b) => a[1].id - b[1].id))]));
    next.city.revision = safe4(next.city.revision + 1);
    if (!isItemsState(s, characterIds) || !isLiveCharacterLifeSessionState(next)) return fail5("FORBIDDEN");
    return { success: true, next };
  } catch {
    return fail5("FORBIDDEN");
  }
}

// packages/simulation/src/npc-life-week.ts
function recordNpcLifeEvent(life, week, kind3, closing = kind3 !== "post-assigned" && kind3 !== "post-cleared") {
  const previous = Object.hasOwn(life.history.counters, kind3) ? life.history.counters[kind3] : 0;
  const count16 = previous + 1;
  if (!Number.isSafeInteger(count16)) throw Error("NPC history counter overflow.");
  life.history.counters = { ...life.history.counters, [kind3]: count16 };
  addRecent(life, week, kind3, closing ? week - 1 : week);
}
function runNpcLifeWeek(npcs, input) {
  const next = npcs.map((npc) => ({ ...npc, life: structuredClone(npc.life) }));
  const report = { exhausted: [], recovered: [], birthdays: [] };
  const residents = new Map(npcs.map((npc) => [npc.character.id, npc]));
  const neighbours = input.neighbours ?? new Map(npcs.map((npc) => [npc.character.id, { friend: false, rival: false }]));
  if (!input.neighbours) for (const bond of input.bonds ?? []) {
    const a = residents.get(bond.a), b = residents.get(bond.b);
    if (!a || !b || !(a.household.home === b.household.home || input.workedAt?.has(bond.a) && input.workedAt.get(bond.a) === input.workedAt.get(bond.b))) continue;
    for (const id4 of [bond.a, bond.b]) {
      const flags = neighbours.get(id4);
      flags.friend ||= bond.closeness >= NPC_BONDS.bonds.home.friendMin;
      flags.rival ||= bond.rivalry >= NPC_BONDS.bonds.home.rivalMin;
    }
  }
  for (const npc of next) {
    const life = npc.life, wasWorking = life.working;
    const halved = input.authority >= P7A_TRIAL.stressHalveAuthority && npc.character.relationshipToPlayer.affection >= P7A_TRIAL.stressHalveAffection;
    const work = halved ? P7A_TRIAL.stressWork / 2 : P7A_TRIAL.stressWork;
    let delta = -P7A_TRIAL.stressRest;
    if (npcCityPostActive(npc)) {
      let numerator = work, denominator = 1;
      for (const trait of [npc.household.will.preference, npc.household.will.flaw]) if (trait.id === "lazy") {
        numerator *= 1e4 + (NPC_INTERACTION.traits.lazy.workStressMultiplier * 100 - 100) * trait.strength;
        denominator *= 1e4;
      }
      const home = NPC_BONDS.bonds.home;
      const flags = neighbours.get(npc.character.id);
      if (flags?.friend) denominator *= home.friendDivisor;
      if (flags?.rival) numerator += home.rivalAdd * denominator;
      delta = numerator / denominator;
    }
    life.stress = Math.max(0, Math.min(100, Math.trunc(life.stress + delta)));
    if (life.stress === 100) life.working = false;
    else if (!life.working && life.stress <= P7A_TRIAL.stressResume) life.working = true;
    life.arousal = Math.max(0, Math.min(100, life.arousal + Math.floor(life.lust / P7A_TRIAL.arousalDivisor)));
    if (wasWorking && !life.working) {
      report.exhausted.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, "exhausted");
    } else if (!wasWorking && life.working) {
      report.recovered.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, "recovered");
    }
    if ((input.week - life.birthWeek) % P7A_TRIAL.weeksPerYear === 0) {
      report.birthdays.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, "birthday");
    }
  }
  report.exhausted.sort();
  report.recovered.sort();
  return { npcs: next, report };
}

// packages/simulation/src/npc-auction.ts
function closeAuctionLot(lot, rivals, status) {
  const winner = typeof lot.leader === "number" ? lot.leader : bestRival(rivals, lot.out);
  if (winner === null) throw Error("Auction has no remaining rival.");
  lot.leader = winner;
  lot.status = status;
  if (status === "lost") lot.raises.push("withdraw");
}

// packages/simulation/src/npc-bonds-week.ts
var clamp5 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
var byId = (a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0;
function runNpcDrives(session) {
  for (const npc of [...session.npcs].sort(byId)) {
    npc.character.needs.intimacy = clamp5(npc.character.needs.intimacy - NPC_BONDS.drives.needDecay);
    npc.character.needs.recognition = clamp5(npc.character.needs.recognition - NPC_BONDS.drives.needDecay);
    npc.character.emotions.joy = clamp5(npc.character.emotions.joy - NPC_BONDS.drives.emotionEase);
    npc.character.emotions.sadness = clamp5(npc.character.emotions.sadness - NPC_BONDS.drives.emotionEase);
  }
}
function runIntentStep(session, input) {
  const candidates = [];
  for (const npc of [...session.npcs].sort(byId)) {
    const scores = intentScores(session, npc);
    const band = npc.household.home === "estate-1" ? null : hornyBand(npc), rank = band === "loyal" ? 2 : band === "asks" ? 1 : 0;
    const highest = Math.max(...scores.map((row) => row.score));
    const tied = scores.filter((row) => row.score === highest);
    const chosen = !npc.life.working ? scores.find((row) => row.id === "rest") : tied.length === 1 ? tied[0] : tied[Math.floor(npcLifeRandom(input.seed, `intent:${input.week}:${npc.character.id}`)() * tied.length)];
    const venueHobby = npc.life.hobbies.find((hobby2) => session.city.tiles.some(({ building }) => building !== null && building.enabled && NPC_BONDS.venues[building.typeId] === hobby2 && building.workers === buildingWorkerCap(building.typeId, building.level)));
    const hobby = chosen.id === "hobby" ? venueHobby ?? npc.life.hobbies[input.week % npc.life.hobbies.length] : null;
    npc.intent = { id: chosen.id, week: input.week, hobby, factors: chosen.top };
    const outcomes2 = NPC_BONDS.outcomes;
    switch (chosen.id) {
      case "rest":
        npc.life.stress = clamp5(npc.life.stress + outcomes2.restStress);
        break;
      case "hobby":
        npc.life.stress = clamp5(npc.life.stress + outcomes2.hobbyStress);
        npc.character.emotions.joy = clamp5(npc.character.emotions.joy + outcomes2.hobbyJoy);
        break;
      case "socialise":
        npc.character.needs.recognition = clamp5(npc.character.needs.recognition + outcomes2.socialiseRecognition);
        break;
      case "seekNpcPartner":
        npc.life.arousal = clamp5(npc.life.arousal / outcomes2.partnerArousalDivisor);
        npc.character.needs.intimacy = clamp5(npc.character.needs.intimacy + outcomes2.partnerIntimacy);
        break;
    }
    const seek = scores.find((row) => row.id === "seekPlayer");
    if (seek && (rank > 0 || chosen === seek) && npc.household.notice === null) candidates.push({ npc, rank, score: seek.score });
  }
  candidates.sort((a, b) => b.rank - a.rank || b.score - a.score || byId(a.npc, b.npc));
  const requests = candidates.slice(0, NPC_INTERACTION.requests.perWeek).map(({ npc }) => {
    npc.household.notice = "request";
    return npc.character.id;
  });
  return { requests, unasked: candidates.slice(NPC_INTERACTION.requests.perWeek).map(({ npc }) => npc.character.id) };
}
function dropNpcBonds(session, id4) {
  session.bonds = session.bonds.filter((bond) => bond.a !== id4 && bond.b !== id4);
}
function met(a, b, week, workedAt) {
  return a.household.home === b.household.home || workedAt?.has(a.character.id) && workedAt.get(a.character.id) === workedAt.get(b.character.id) || a.intent?.week === week && b.intent?.week === week && a.intent.id === "hobby" && b.intent.id === "hobby" && a.intent.hobby !== null && a.intent.hobby === b.intent.hobby;
}
var pairOrder = (a, b) => a.a < b.a ? -1 : a.a > b.a ? 1 : a.b < b.b ? -1 : a.b > b.b ? 1 : 0;
var pairKey = (a, b) => JSON.stringify([a, b]);
function runBondStep(session, input) {
  const rules2 = NPC_BONDS.bonds, ordered = [...session.npcs].sort(byId);
  const npcs = new Map(ordered.map((npc) => [npc.character.id, npc]));
  const minds = new Map(ordered.map((npc) => [npc.character.id, npc.life.mind]));
  const before = new Map(session.bonds.map((bond) => [pairKey(bond.a, bond.b), { ...bond }]));
  const degree = new Map(ordered.map((npc) => [npc.character.id, 0]));
  for (const bond of session.bonds) {
    degree.set(bond.a, degree.get(bond.a) + 1);
    degree.set(bond.b, degree.get(bond.b) + 1);
  }
  const pairs = [];
  for (let i = 0; i < ordered.length; i++) for (let j = i + 1; j < ordered.length; j++) {
    const a = ordered[i], b = ordered[j];
    if (!before.has(pairKey(a.character.id, b.character.id)) && met(a, b, input.week, input.workedAt)) pairs.push([a.character.id, b.character.id]);
  }
  const random = npcLifeRandom(input.seed, `bond-meet:${input.week}`);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  const added = /* @__PURE__ */ new Map();
  for (const [a, b] of pairs) {
    if (degree.get(a) >= rules2.maxPerNpc || degree.get(b) >= rules2.maxPerNpc || (added.get(a) ?? 0) >= rules2.newPerWeek || (added.get(b) ?? 0) >= rules2.newPerWeek) continue;
    session.bonds.push({ a, b, closeness: rules2.startCloseness, rivalry: 0, lovers: false, since: input.week });
    degree.set(a, degree.get(a) + 1);
    degree.set(b, degree.get(b) + 1);
    added.set(a, (added.get(a) ?? 0) + 1);
    added.set(b, (added.get(b) ?? 0) + 1);
  }
  for (const bond of session.bonds) {
    const a = npcs.get(bond.a), b = npcs.get(bond.b);
    const lychee = [a, b].some((npc) => wornLipstick(session, npc, input.week - 1) === "lychee") ? NPC_LIPSTICK.colours.lychee.closeness : 0;
    if (!before.has(pairKey(bond.a, bond.b))) {
      if (lychee) bond.closeness = clamp5(bond.closeness + lychee);
      continue;
    }
    const shared = a.life.hobbies.some((hobby) => b.life.hobbies.includes(hobby));
    bond.closeness = clamp5(bond.closeness + lychee + (met(a, b, input.week, input.workedAt) ? rules2.met + (shared ? rules2.sharedHobby : 0) : rules2.notMet));
    const jealous = [a, b].every((npc) => !npc.ntr.letGo && npc.character.emotions.jealousy >= rules2.rivalJealousy.jealousyMin && npc.character.relationshipToPlayer.affection >= rules2.rivalJealousy.affectionMin);
    const gap = Math.abs(minds.get(bond.a) - minds.get(bond.b)) >= rules2.rivalMind.gap;
    const rise = (jealous ? rules2.rivalJealousy.add : 0) + (gap ? rules2.rivalMind.add : 0);
    bond.rivalry = clamp5(bond.rivalry + (rise > 0 ? rise : rules2.rivalDecay));
    if (bond.lovers && bond.closeness < rules2.lovers.endBelow) bond.lovers = false;
  }
  const paired = new Set(session.bonds.filter((bond) => bond.lovers).flatMap((bond) => [bond.a, bond.b]));
  const canonical = [...session.bonds].sort(pairOrder);
  for (const bond of canonical) {
    if (bond.lovers || bond.closeness < rules2.lovers.closenessMin || paired.has(bond.a) || paired.has(bond.b) || npcs.get(bond.a).interaction.weeksNeglected < rules2.lovers.neglectMin || npcs.get(bond.b).interaction.weeksNeglected < rules2.lovers.neglectMin) continue;
    if (npcLifeRandom(input.seed, `lovers:${input.week}:${bond.a}:${bond.b}`)() < rules2.lovers.chancePercent / 100) {
      bond.lovers = true;
      paired.add(bond.a);
      paired.add(bond.b);
    }
  }
  const events = [];
  for (const bond of canonical) {
    const old = before.get(pairKey(bond.a, bond.b));
    const add3 = (kind3) => events.push({ a: bond.a, b: bond.b, kind: kind3 });
    if ((old?.closeness ?? 0) < rules2.bands.friend && bond.closeness >= rules2.bands.friend) add3("friend");
    if ((old?.closeness ?? 0) < rules2.bands.closeFriend && bond.closeness >= rules2.bands.closeFriend) add3("closeFriend");
    if ((old?.rivalry ?? 0) < rules2.bands.rival && bond.rivalry >= rules2.bands.rival) add3("rival");
    if (!old?.lovers && bond.lovers) add3("lovers");
    else if (old?.lovers && !bond.lovers) add3("loversEnded");
  }
  session.bonds = session.bonds.filter((bond) => bond.closeness !== 0 || bond.rivalry !== 0);
  for (const bond of canonical) if (bond.lovers) {
    const a = npcs.get(bond.a), b = npcs.get(bond.b);
    for (const [from, to] of [[a, b], [b, a]]) {
      const colour = wornLipstick(session, from, input.week - 1);
      if (colour === null) continue;
      const regions = NPC_CONDITION.marks.regions, draw = npcLifeRandom(input.seed, `print-npc:${input.week - 1}:${from.character.id}:${to.character.id}`)();
      to.condition.prints = leavePrint(to.condition.prints, {
        from: from.character.id,
        name: from.character.name,
        colour,
        region: regions[Math.floor(draw * regions.length)],
        untilWeek: input.week + (colour === "peach" ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1
      });
    }
  }
  const pull = /* @__PURE__ */ new Map();
  for (const bond of session.bonds) {
    if (bond.closeness < rules2.mindPull.closenessMin) continue;
    const delta = Math.sign(minds.get(bond.b) - minds.get(bond.a)) * rules2.mindPull.step;
    pull.set(bond.a, (pull.get(bond.a) ?? 0) + delta);
    pull.set(bond.b, (pull.get(bond.b) ?? 0) - delta);
  }
  for (const npc of ordered) {
    const delta = pull.get(npc.character.id);
    if (delta !== void 0) npc.life.mind = clamp5(minds.get(npc.character.id) + delta);
  }
  return events;
}

// packages/simulation/src/npc-acquisition.ts
var fields3 = {
  BUY_NPC: ["source", "slot", "homeTileId"],
  BID_NPC: ["source", "raise", "homeTileId"],
  WITHDRAW_BID: ["source"],
  SELL_NPC: ["npcId"],
  RELEASE_NPC: ["npcId"]
};
var isAcquisitionCommand = (value) => Object.hasOwn(fields3, value);
var ACQUISITION_MESSAGES = Object.freeze({
  NO_BUILDING: "An enabled acquisition building is required.",
  OFFER_GONE: "That offer is no longer available.",
  NOT_ENOUGH_GOLD: "There is not enough Gold.",
  NO_BED: "That home has no free bed.",
  NPC_CAP: "The NPC roster is full.",
  STALE_COMMAND: "The plan changed. Refresh the action before retrying.",
  NOT_A_SLAVE: "Only slaves can be sold.",
  STORAGE_FULL: "Make room in storage for her equipped items."
});
function chooseName(seed, week, source, slot, used) {
  for (let nameSalt = 0; ; nameSalt += 1) {
    const { name: name2 } = marketNpcName(seed, week, source, slot, nameSalt);
    if (!used.has(name2)) {
      used.add(name2);
      return nameSalt;
    }
  }
}
function drawAcquisition(seed, week, city2, npcs = [], died) {
  const previous = city2.society.acquisition;
  const sources = ACQUISITION_SOURCES.filter((source) => acquisitionEnabled(city2, source));
  if (previous.week !== week && !sources.length && !died) return previous.week === 0 ? previous : emptyAcquisition();
  const next = previous.week === week ? structuredClone(previous) : { ...emptyAcquisition(), week };
  if (died) next.departures.push(died);
  const added = sources.filter((source) => !next.stock.some((offer) => offer.source === source));
  if (!added.length) return next;
  const used = new Set(npcs.map((npc) => npc.character.name));
  for (const { name: name2 } of next.departures) used.add(name2);
  for (const { source, slot, nameSalt } of next.stock) used.add(marketNpcName(seed, week, source, slot, nameSalt).name);
  for (const { source, nameSalt } of next.lots) used.add(marketNpcName(seed, week, source, "lot", nameSalt).name);
  for (const source of added) {
    for (let slot = 0; slot < P7B_TRIAL.stockSize; slot += 1) {
      next.stock.push({ source, slot, nameSalt: chooseName(seed, week, source, slot, used), status: "open" });
    }
    if (!isAuctionSource(source)) continue;
    const nameSalt = chooseName(seed, week, source, "lot", used);
    const value = npcValueMilli(generateNpc(seed, week, source, "lot").npc, source, true);
    const out = auctionRivals(seed, week, source, value).map(() => false);
    next.lots.push({ source, nameSalt, priceMilli: auctionOpeningMilli(value), leader: null, out, status: "open", raises: [] });
  }
  return next;
}
function acquisitionWeekReport(seed, previous, week) {
  if (previous.week !== week) return;
  const result = emptyHouseholdReport();
  for (const offer of previous.stock) if (offer.status === "bought") {
    result.bought.push(marketNpcName(seed, week, offer.source, offer.slot, offer.nameSalt).name);
  }
  for (const lot of previous.lots) {
    const { source, nameSalt } = lot;
    if (lot.status === "won") result.bought.push(marketNpcName(seed, week, source, "lot", nameSalt).name);
    else {
      const closed = structuredClone(lot);
      if (closed.status === "open") closeAuctionLot(closed, auctionRivals(seed, week, source), "sold");
      result.lotsToRivals.push({ source, priceMilli: closed.priceMilli });
    }
  }
  for (const entry of previous.departures) if (entry.kind !== "died") result[entry.kind].push(entry.name);
  if (result.bought.length || result.sold.length || result.released.length || result.lotsToRivals.length) {
    Object.freeze(result.bought);
    Object.freeze(result.sold);
    Object.freeze(result.released);
    Object.freeze(result.left);
    for (const row of result.lotsToRivals) Object.freeze(row);
    Object.freeze(result.lotsToRivals);
    Object.freeze(result.unpaid);
    Object.freeze(result.notices);
    return Object.freeze(result);
  }
}
var fail6 = (code, message) => ({ success: false, error: { code, message } });
var refusal = (code) => fail6(code, ACQUISITION_MESSAGES[code]);
function recruitmentSpace({ city: city2, npcs }, home) {
  return home === MANSION_TILE_ID ? mansionRecruitment(city2, npcs) : { free: homeBeds(city2, home) - homeResidents(npcs, home), roomId: null };
}
function recruitCheck(session, home, price2) {
  const { city: city2, npcs } = session;
  if (city2.world.settlements[city2.world.activeSettlementId].inventory.gold < price2) return { error: "NOT_ENOUGH_GOLD" };
  const space = recruitmentSpace(session, home);
  if (space.free <= 0) return { error: "NO_BED" };
  if (npcs.length >= P7B_TRIAL.npcCap) return { error: "NPC_CAP" };
  return { roomId: space.roomId };
}
function admit(next, generated, home, roomId) {
  const tier2 = lordTraitTier(next, "light"), relationship = generated.npc.character.relationshipToPlayer, rules2 = NPC_BONDS.lordTraits.light;
  if (tier2 > 0) {
    relationship.trust = Math.min(100, Math.max(0, Math.trunc(relationship.trust + rules2.newNpcTrust * tier2)));
    relationship.affection = Math.min(100, Math.max(0, Math.trunc(relationship.affection + rules2.newNpcAffection * tier2)));
  }
  generated.npc.household.home = home;
  generated.npc.household.room = roomId;
  next.npcs.push(generated.npc);
  next.profiles.push(generated.profile);
}
function executeAcquisitionCommand(session, type, raw) {
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", ...fields3[type]])) return fail6("INVALID_COMMAND", "Unknown acquisition fields.");
  if (raw.expectedRevision !== session.city.revision) return refusal("STALE_COMMAND");
  if (session.city.phase !== "planning") return fail6("FORBIDDEN", "Read the report, then choose Plan next week.");
  try {
    const next = structuredClone(session), { city: city2 } = next, society = city2.society;
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    const { week, worldMetadata: { worldSeed: seed } } = city2.world;
    const gold = city2.world.settlements[city2.world.activeSettlementId].inventory;
    if (type === "SELL_NPC" || type === "RELEASE_NPC") {
      if (typeof raw.npcId !== "string") return fail6("INVALID_COMMAND", "Select a known NPC.");
      const index = next.npcs.findIndex((npc2) => npc2.character.id === raw.npcId);
      const npc = next.npcs[index];
      if (!npc) return fail6("UNKNOWN_NPC", "Select a known NPC.");
      if (next.player.actions.pending?.npcId === npc.character.id) return fail6("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      if (type === "SELL_NPC") {
        if (!acquisitionEnabled(city2, "slave-market")) return refusal("NO_BUILDING");
        if (npc.household.status !== "slave") return refusal("NOT_A_SLAVE");
      }
      const items = returnEquippedToStorage(society.items, npc.character.id, week);
      if (!items) return refusal("STORAGE_FULL");
      society.items = items;
      if (type === "SELL_NPC") gold.gold = trialSafe(gold.gold + npcSellMilli(npc));
      if (society.acquisition.week !== week) society.acquisition = { ...emptyAcquisition(), week };
      society.acquisition.departures.push({ kind: type === "SELL_NPC" ? "sold" : "released", name: npc.character.name, id: npc.character.id });
      next.npcs.splice(index, 1);
      dropNpcBonds(next, npc.character.id);
      next.profiles.splice(index, 1);
    } else {
      if (!isAcquisitionSource(raw.source)) return fail6("INVALID_COMMAND", "Unknown acquisition building.");
      const source = raw.source, acquisition = society.acquisition;
      if (!acquisitionEnabled(city2, source)) return refusal("NO_BUILDING");
      if (acquisition.week !== week) return refusal("OFFER_GONE");
      if (type === "BUY_NPC") {
        if (!Number.isSafeInteger(raw.slot) || typeof raw.homeTileId !== "string") return fail6("INVALID_COMMAND", "Select an offer and home.");
        const offer = acquisition.stock.find((row) => row.source === source && row.slot === raw.slot && row.status === "open");
        if (!offer) return refusal("OFFER_GONE");
        const generated = acquisitionNpc(seed, week, source, offer.slot, offer.nameSalt);
        if (next.player.actions.pending?.npcId === generated.npc.character.id) return fail6("REFUSAL_OPEN", "Answer the pending refusal first.");
        if (sceneOpen(next, generated.npc.character.id)) return { success: false, error: SCENE_OPEN };
        const price2 = npcValueMilli(generated.npc, source, false);
        const admission = recruitCheck(next, raw.homeTileId, price2);
        if ("error" in admission) return refusal(admission.error);
        gold.gold -= price2;
        admit(next, generated, raw.homeTileId, admission.roomId);
        offer.status = "bought";
      } else {
        if (!isAuctionSource(source)) return fail6("INVALID_COMMAND", "This building has no auction.");
        const lot = acquisition.lots.find((row) => row.source === source && row.status === "open");
        if (!lot || lot.leader === "player") return refusal("OFFER_GONE");
        const rivals = auctionRivals(seed, week, source);
        if (type === "WITHDRAW_BID") closeAuctionLot(lot, rivals, "lost");
        else {
          if (!playerRaise(raw.raise) || typeof raw.homeTileId !== "string") return fail6("INVALID_COMMAND", "Select a bid and home.");
          const round = auctionRound(lot.priceMilli, raw.raise, lot.out, rivals);
          const admission = recruitCheck(next, raw.homeTileId, round.playerBidMilli);
          if ("error" in admission) return refusal(admission.error);
          lot.raises.push(raw.raise);
          lot.out = round.out;
          lot.leader = round.leader;
          lot.priceMilli = round.priceMilli;
          if (round.leader === "player") {
            const generated = acquisitionNpc(seed, week, source, "lot", lot.nameSalt);
            if (next.player.actions.pending?.npcId === generated.npc.character.id) return fail6("REFUSAL_OPEN", "Answer the pending refusal first.");
            if (sceneOpen(next, generated.npc.character.id)) return { success: false, error: SCENE_OPEN };
            gold.gold -= round.playerBidMilli;
            admit(next, generated, raw.homeTileId, admission.roomId);
            lot.status = "won";
          }
        }
      }
    }
    settlePostLeads(next.npcs, city2);
    city2.revision = trialSafe(city2.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail6("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/purse-command.ts
var PURSE_COMMAND_TYPES = ["SET_LEVY", "DONATE_MONEY", "ANSWER_ROBBERY"];
var fields4 = { SET_LEVY: "percent", DONATE_MONEY: "amountMilli", ANSWER_ROBBERY: "option" };
var fail7 = (code, message) => ({ success: false, error: { code, message } });
var whole = (n) => typeof n === "number" && Number.isSafeInteger(n);
function executePurseCommand(session, type, raw) {
  if (session.city.phase !== "planning")
    return type === "ANSWER_ROBBERY" ? fail7("FORBIDDEN", "Choose Plan next week to answer.") : fail7("FORBIDDEN", "Plan next week before changing the purse.");
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", fields4[type]]))
    return fail7("INVALID_COMMAND", "Command must contain plain data fields.");
  if (raw.expectedRevision !== session.city.revision)
    return fail7("STALE_COMMAND", "The purse changed. Try again.");
  const next = structuredClone(session);
  next.npcs = next.npcs.map((npc) => structuredClone(npc));
  const purse = next.player.purse;
  let robberyResolution;
  if (type === "ANSWER_ROBBERY") {
    const { option } = raw;
    if (option !== "pay" && option !== "chase" && option !== "let-go")
      return fail7("UNKNOWN_OPTION", "Choose Pay, Chase or Let go.");
    const card = purse.robbery;
    if (!card) return fail7("UNKNOWN_CARD", "No home robbery is pending.");
    const { society, world } = next.city;
    if (society.pendingCard) return fail7("CARD_PENDING", "Answer the crisis first.");
    const { security } = society.order;
    if (option === "chase" && security < PURSE_TRIAL.robberyChaseSecurityMin)
      return fail7("CHASE_UNAVAILABLE", "Needs Security " + PURSE_TRIAL.robberyChaseSecurityMin + ".");
    const mansion = mansionPlanningEffects(next);
    const chased = option === "chase" && homeRobberyRoll(world.worldMetadata.worldSeed, card.week, "home-robbery-chase") < homeRobberyChaseChanceBps(security, mansion);
    const lossMilli = chased ? 0 : homeRobberyLossMilli(card.excessMilli, option === "pay" ? "pay" : "let-go", mansion);
    purse.moneyMilli -= lossMilli;
    purse.robbery = null;
    robberyResolution = Object.freeze({
      week: card.week,
      excessMilli: card.excessMilli,
      lossMilli,
      outcome: option === "chase" ? chased ? "chase-success" : "chase-failure" : option
    });
  } else if (type === "SET_LEVY") {
    const percent = raw.percent;
    if (!whole(percent) || percent < 0 || percent > PURSE_TRIAL.levyMaxPercent)
      return fail7("INVALID_AMOUNT", "Enter a whole levy percent from 0 to " + PURSE_TRIAL.levyMaxPercent + ".");
    purse.levyPercent = percent === 0 ? 0 : percent;
  } else {
    const amount = raw.amountMilli;
    if (!whole(amount) || amount <= 0 || amount % 1e3 !== 0)
      return fail7("INVALID_AMOUNT", "Enter a positive whole amount.");
    if (!canSpendMoney(purse, amount)) return fail7("NOT_ENOUGH_MONEY", "Not enough Money.");
    const { world, society } = next.city;
    const stock = world.settlements[world.activeSettlementId].inventory;
    const gold = donationGoldMilli(amount, society.difficulty);
    if (!whole(stock.gold + gold) || !whole(purse.donatedThisWeekMilli + amount))
      return fail7("INVALID_AMOUNT", "This donation is too large.");
    purse.moneyMilli -= amount;
    stock.gold += gold;
    purse.donatedThisWeekMilli += amount;
  }
  next.city.revision++;
  if (!isLiveCharacterLifeSessionState(next))
    return fail7("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
  return { success: true, next, ...robberyResolution ? { robberyResolution } : {} };
}

// packages/simulation/src/purse-week.ts
function runLevyWeek(session, grossIncomeMilli) {
  const purse = session.player.purse;
  const { world, society } = session.city;
  const stock = world.settlements[world.activeSettlementId].inventory;
  const due = purse.levyPercent === 0 ? 0 : levyDueMilli(trialSafe(grossIncomeMilli), purse.levyPercent);
  const paid = Math.min(stock.gold, due);
  const money = applyDifficulty(paid, difficultyProfile(society.difficulty).levyMoneyBps);
  const moneyAfterMilli = trialSafe(purse.moneyMilli + money);
  stock.gold -= paid;
  purse.moneyMilli = moneyAfterMilli;
  return Object.freeze({
    levyPercent: purse.levyPercent,
    levyDueMilli: due,
    levyPaidMilli: paid,
    donationsMilli: purse.donatedThisWeekMilli,
    donationGoldMilli: donationGoldMilli(purse.donatedThisWeekMilli, society.difficulty),
    moneyAfterMilli
  });
}
function runHomeRobberyCheck(session, week, mansion) {
  const { world, society } = session.city;
  const purse = session.player.purse;
  if (society.crisis.stage === "fallen") return;
  const excessMilli = purse.moneyMilli - safeAmountMilli(society.order.security, society.difficulty, mansion);
  if (excessMilli <= 0) return;
  const chanceBps = homeRobberyChanceBps(excessMilli, mansion);
  if (chanceBps === 0 || homeRobberyRoll(world.worldMetadata.worldSeed, week, "home-robbery") >= chanceBps) return;
  purse.robbery = { id: "home-robbery-w" + week, week, excessMilli };
  return Object.freeze({ outcome: "pending", excessMilli });
}

// packages/simulation/src/npc-ntr-week.ts
var clamp6 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
var laneOrder2 = ["strangers", "r1", "r2", "r3"];
function gain(meter3, amount) {
  meter3.live = clamp6(meter3.live + amount);
  meter3.core = clamp6(meter3.core + Math.floor(amount * NPC_NTR.coreSharePercent / 100));
}
function venueName(session, npc, venue) {
  if (venue === "post") {
    const post = session.city.tiles.find((tile) => tile.id === npc.postTileId)?.building;
    return TRIAL_BUILDINGS[post?.typeId ?? "retainers-hall"].name;
  }
  return venue === "slum" ? venue[0].toUpperCase() + venue.slice(1) : TRIAL_BUILDINGS[venue].name;
}
function neglected(npc) {
  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
  const thresholds = NPC_NTR.neglectThresholds;
  const weeks = bond >= thresholds.veryClose[0] ? thresholds.veryClose[1] : bond >= thresholds.close[0] ? thresholds.close[1] : thresholds.warm[1];
  return npc.interaction.weeksNeglected >= weeks;
}
function regularLane(session, npc, event, seed) {
  if (event.kind !== "harassment" || event.laneId !== "strangers" || npc.ntr.regulars.length >= NPC_NTR.regulars.max) return event.laneId;
  const draw = npcLifeRandom(seed, `ntr-regular:${event.week}:${npc.character.id}`);
  const face = draw(), socialClass = draw(), name2 = draw();
  const rules2 = NPC_NTR.regulars.familiarFace;
  const post = event.venue === "post" ? session.city.tiles.find((tile) => tile.id === npc.postTileId)?.building?.typeId : void 0;
  const bonus = post !== void 0 && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? rules2.postBonusPercent : 0;
  const live = npc.ntr.lanes.find((lane) => lane.id === "strangers").live;
  const percent = Math.min(rules2.capPercent, rules2.basePercent + live / rules2.liveDivisor + bonus);
  if (face >= percent / 100) return event.laneId;
  const regular = chooseNtrRegular(session, npc, event.venue, socialClass, name2);
  if (!regular) return event.laneId;
  npc.ntr.regulars = [...npc.ntr.regulars, regular];
  npc.ntr.lanes = [...npc.ntr.lanes, { id: regular.id, live: 0, core: 0 }].sort((a, b) => laneOrder2.indexOf(a.id) - laneOrder2.indexOf(b.id));
  return regular.id;
}
function addPartLoad(npc, part, amount) {
  const { parts: parts5 } = npc.condition;
  npc.condition = { ...npc.condition, parts: { ...parts5, [part]: { ...parts5[part], load: trialSafe(parts5[part].load + amount) } } };
}
function experience(npc, event, amount) {
  const entry = { ...npc.life.sexExp[event.part] }, tiers3 = ["novice", "professional", "expert"];
  entry.exp += amount;
  while (entry.level !== "expert" && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
    entry.level = tiers3[tiers3.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
  npc.life.sexExp = { ...npc.life.sexExp, [event.part]: entry };
}
function stopped(npc, event, seed) {
  if (npc.ntr.choice !== "intervene") return false;
  const tiers3 = ["pure", "curious", "willing", "corrupted"], rules2 = NPC_NTR.intervene;
  const percent = Math.min(rules2.clamp[1], Math.max(rules2.clamp[0], rules2.basePercent - rules2.perTierPercent * tiers3.indexOf(npcLevel(npc.ntr).tier) + npc.character.relationshipToPlayer.trust / rules2.trustDivisor));
  if (npcLifeRandom(seed, `ntr-intervene:${event.week}:${npc.character.id}`)() >= percent / 100) return false;
  const lane = npc.ntr.lanes.find((row) => row.id === event.laneId);
  lane.live = Math.max(lane.core, clamp6(lane.live + rules2.successLive));
  return true;
}
function encounter(session, npc, part, laneId, meter3, how, xp, both, tally) {
  const rules2 = NPC_NTR.outcomes.encounter, [min2, max] = rules2.sexExp, wear = NPC_CONDITION.wear, extra = NPC_NTR.body.extras[part];
  gain(meter3, rules2.live);
  npc.life.arousal = 0;
  npc.character.needs.intimacy = 100;
  experience(npc, { part }, min2 + Math.floor(xp * (max - min2 + 1)));
  const key = "sex." + part + ".outsider", counters = npc.life.history.counters;
  npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
  addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], laneId, how);
  if (both && extra) addBody(npc.body, part, extra[0], laneId, how);
  addPartLoad(npc, part, wear.actLoad + (both ? wear.extraLoad : 0));
  if (npc.life.mind < NPC_NTR.style.publicMin) npc.character.emotions.shame = clamp6(npc.character.emotions.shame + rules2.lightShame);
  else {
    const amount = Math.min(rules2.darkCorruption, rules2.cityCorruptionCapPerWeek - tally.cityGain);
    session.city.society.corruption = clamp6(session.city.society.corruption + amount);
    tally.cityGain += amount;
  }
}
function runStray(session, npc, week, percent, seed, tally) {
  const draw = npcLifeRandom(seed, `stray:${week}:${npc.character.id}`), happens = draw(), venueDraw = draw(), partDraw = draw(), xp = draw();
  if (happens >= percent / 100) return;
  const venues = ntrVenues(session), venue = venues[Math.floor(venueDraw * venues.length)];
  const parts5 = Object.keys(NPC_NTR.body.intimacyAct), part = parts5[Math.floor(partDraw * parts5.length)];
  npc.body = { ...npc.body };
  encounter(session, npc, part, "strangers", npc.ntr.lanes.find((row) => row.id === "strangers"), "cheating", xp, false, tally);
  npc.ntr.strayed = true;
  const { counters } = npc.life.history;
  npc.life.history.counters = { ...counters, strayed: trialSafe((counters.strayed ?? 0) + 1) };
  addRecent(npc.life, week, NPC_CONDITION.text.stray.replaceAll("{venue}", venueName(session, npc, venue)));
}
function outcome(session, npc, event, seed, tally) {
  const tier2 = npcLevel(npc.ntr).tier;
  const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find((row) => row.id === laneId);
  const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
  if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
  const meter3 = approved ? npc.ntr.sharing : lane;
  npc.body = { ...npc.body };
  const how = approved ? "shared" : "cheating";
  if (event.kind === "harassment") {
    const rules2 = NPC_NTR.outcomes.harassment;
    gain(meter3, rules2.live + (neglected(npc) ? rules2.neglectLive : 0) + (wornLipstick(session, npc, event.week) === "lychee" ? NPC_LIPSTICK.colours.lychee.live : 0));
    if (tier2 === "pure") npc.life.stress = clamp6(npc.life.stress + rules2.pureStress);
    npc.life.arousal = clamp6(npc.life.arousal + rules2.arousal);
    addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
    tally.harassed.set(npc.character.id, event.part);
  } else {
    const draw = npcLifeRandom(seed, `ntr-extra:${event.week}:${npc.character.id}`), xp = draw(), extraDraw = draw();
    const extra = NPC_NTR.body.extras[event.part];
    encounter(session, npc, event.part, laneId, meter3, how, xp, extra !== void 0 && extraDraw < extra[1] / 100, tally);
    if (wornLipstick(session, npc, event.week) === "lychee") meter3.live = clamp6(meter3.live + NPC_LIPSTICK.colours.lychee.live);
    tally.encounters.add(npc.character.id);
  }
  return { laneId, approved };
}
var tiers2 = ["pure", "curious", "willing", "corrupted"];
function reportEvent(session, npc, event, laneId, approved, seed, hasFriend, lines) {
  const ntr = npc.ntr, publicEvent = isPublic(npc), peek = ntr.choice === "peek";
  const row = (line, text6) => lines.push({ npcId: npc.character.id, line, text: text6 });
  const fill = (text6, identified2) => text6.replaceAll("{name}", npc.character.name).replaceAll("{venue}", venueName(session, npc, event.venue)).replaceAll("{spot}", NPC_NTR.peek.spots[event.venue]).replaceAll("{man}", identified2 ? ntr.regulars.find((man) => man.id === laneId)?.name ?? NPC_NTR.text.stranger : NPC_NTR.text.unidentifiedMan);
  let discovered = approved || ntr.letGo || publicEvent, identified = discovered, covered = false, caught = false;
  ntr.lastView = null;
  if (peek) {
    if (!approved && !ntr.letGo && !publicEvent) {
      const percent = NPC_NTR.style.coverPercent + (npc.life.mind < NPC_NTR.style.publicMin ? ntr.caught * NPC_NTR.peek.coverPerCatchPercent : 0);
      covered = npcLifeRandom(seed, "ntr-cover:" + event.week + ":" + npc.character.id)() < percent / 100;
      caught = npcLifeRandom(seed, "ntr-caught:" + event.week + ":" + npc.character.id)() < NPC_NTR.peek.caughtPercent / 100;
      if (caught) ntr.caught = Math.min(NPC_NTR.peek.caughtMax, ntr.caught + 1);
    }
    if (!covered) {
      const draw = npcLifeRandom(seed, "ntr-view:" + event.week + ":" + npc.character.id), clearDraw = draw(), partDraw = draw();
      const clear = Object.keys(NPC_NTR.peek.views).filter((id5) => NPC_NTR.peek.views[id5].clear);
      ntr.lastView = publicEvent || clearDraw < NPC_NTR.peek.clearPercent / 100 ? clear[Math.floor(partDraw * clear.length)] : NPC_NTR.peek.spotCover[event.venue];
      const view = NPC_NTR.peek.views[ntr.lastView];
      discovered = true;
      identified = view.identifies;
      session.player.needs.arousal = clamp6(session.player.needs.arousal + view.playerArousal);
      if (publicEvent) {
        npc.character.emotions.joy = clamp6(npc.character.emotions.joy + NPC_NTR.style.showOff.joy);
        npc.life.stress = clamp6(npc.life.stress + NPC_NTR.style.showOff.stress);
      }
    }
  }
  if (!discovered && !approved && !ntr.letGo && hasFriend && npcLifeRandom(seed, "ntr-gossip:" + event.week + ":" + npc.character.id)() < NPC_NTR.gossip.percent / 100) {
    discovered = true;
    identified = true;
  }
  if (ntr.lastView !== null) {
    row("peeked", fill(NPC_NTR.text.peeked, identified));
    row("event", fill(NPC_NTR.text.view[ntr.lastView], identified));
  } else if (discovered) row("event", fill(NPC_NTR.text.event[event.kind], true));
  else {
    const draw = npcLifeRandom(seed, "ntr-excuse:" + event.week + ":" + npc.character.id)();
    row("excuse", fill(NPC_NTR.text.excuse[Math.floor(draw * NPC_NTR.text.excuse.length)], false));
  }
  if (caught) row("caught", fill(NPC_NTR.text.caught, identified));
  if (!discovered && event.kind === "encounter" && !approved && !ntr.letGo)
    ntr.doorstep = { week: event.week, laneId, colour: wornLipstick(session, npc, event.week) };
  if (!discovered || approved || ntr.letGo) return;
  if (identified && !ntr.discovered.includes(laneId)) ntr.discovered = [...ntr.discovered, laneId];
  if (ntr.confrontations.some((card) => card.week === event.week && !card.id.startsWith("scene-"))) return;
  const used = new Set(ntr.confrontations.map((card) => card.id));
  let id4 = "ntr-" + event.week;
  for (let n = 2; used.has(id4); n++) id4 = "ntr-" + event.week + "-" + n;
  openConfrontation(npc, laneId, event.kind, event.week, id4);
  row("confrontation", fill(NPC_NTR.text.confrontation, identified));
}
function openConfrontation(npc, laneId, kind3, week, id4) {
  const ntr = npc.ntr;
  if (ntr.confrontations.some((card) => card.id === id4)) return;
  const cards = [...ntr.confrontations, { id: id4, laneId, kind: kind3, week }];
  if (cards.length > NPC_NTR.confrontationsMax) {
    const oldest = cards.reduce((index, card, i) => card.week < cards[index].week ? i : index, 0);
    cards.splice(oldest, 1);
  }
  ntr.confrontations = cards;
}
function tierBehaviour(npc) {
  const tier2 = npcLevel(npc.ntr).tier;
  if (tier2 === "pure" || npc.ntr.letGo) return;
  const rules2 = NPC_NTR.tierBehaviour[tier2], bond = npc.character.relationshipToPlayer;
  const floor = Math.min(bond.affection, Math.max(0, Math.ceil(2 * NPC_NTR.gate.bondMin - bond.attraction)));
  bond.affection = Math.max(floor, clamp6(bond.affection + rules2.affectionPerWeek));
  bond.respect = clamp6(bond.respect + rules2.respectPerWeek);
}
function runNtrStep(session, input, tally = { cityGain: 0, harassed: /* @__PURE__ */ new Map(), encounters: /* @__PURE__ */ new Set() }) {
  const lines = [], eventWeek = input.week - 1;
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const residents = new Set(session.npcs.map((npc) => npc.character.id)), friends = /* @__PURE__ */ new Set();
  for (const bond of session.bonds) if (bond.closeness >= NPC_NTR.gossip.closenessMin && residents.has(bond.a) && residents.has(bond.b)) {
    friends.add(bond.a);
    friends.add(bond.b);
  }
  const loyal = new Set(ordered.filter((npc) => npc.character.relationshipToPlayer.affection > NPC_CONDITION.horny.loyalAbove).map((npc) => npc.character.id));
  for (const npc of ordered) {
    const ntr = npc.ntr, eligible = onRoute(session, npc);
    ntr.doorstep = null;
    let eventLane;
    if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) {
      ntr.planned = null;
      ntr.choice = null;
    } else if (ntr.planned?.week === eventWeek) {
      const event = ntr.planned;
      if (stopped(npc, event, input.seed)) eventLane = event.laneId;
      else {
        const resolved = outcome(session, npc, event, input.seed, tally);
        eventLane = resolved.laneId;
        reportEvent(session, npc, event, eventLane, resolved.approved, input.seed, friends.has(npc.character.id), lines);
      }
      ntr.planned = null;
      ntr.choice = null;
    }
    if (eligible) tierBehaviour(npc);
    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
    if (eligible) {
      const tier2 = npcLevel(ntr).tier;
      if (tier2 !== "pure" && tiers2.indexOf(tier2) > tiers2.indexOf(ntr.lastTier))
        lines.push({ npcId: npc.character.id, line: "tierUp", text: NPC_NTR.text.tierUp[tier2].replaceAll("{name}", npc.character.name) });
      ntr.lastTier = tier2;
    }
  }
  for (const npc of ordered) {
    const ntr = npc.ntr;
    if (!onRoute(session, npc) || ntr.planned !== null) continue;
    const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
    ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()], loyal.has(npc.character.id));
    if (ntr.planned) {
      ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
      lines.push({ npcId: npc.character.id, line: "warning", text: NPC_NTR.text.warning[ntr.planned.kind].replaceAll("{name}", npc.character.name).replaceAll("{venue}", venueName(session, npc, ntr.planned.venue)) });
    }
  }
  return lines.length ? lines : void 0;
}

// packages/simulation/src/npc-body-week.ts
var PARTS2 = ["hand", "mouth", "breast", "vagina", "ass"];
var HARASSED = ["mouth", "breast", "vagina", "ass"];
var pick = (rows, draw) => rows[Math.floor(draw * rows.length)];
var markRegion = (part) => part === "vagina" ? "leg" : part;
var joinNames = (names) => names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names.at(-1);
function markNpc(npc, region, week, kindDraw, weeksDraw) {
  const { kinds, weeks: [min2, max] } = NPC_CONDITION.marks;
  npc.condition = { ...npc.condition };
  addMark(npc.condition, { region, kind: pick(kinds, kindDraw), untilWeek: week + min2 + Math.floor(weeksDraw * (max - min2 + 1)) - 1 });
}
function markForcedAction(npc, week, seq, seed) {
  const draw = npcLifeRandom(seed, `mark-forced:${week}:${seq}`);
  markNpc(npc, pick(NPC_CONDITION.marks.regions, draw()), week, draw(), draw());
}
function exposedState(outfit) {
  if (outfit.naked) return "naked";
  return outfit.braless ? outfit.pantieless ? "without a bra or panties" : "without a bra" : outfit.pantieless ? "without panties" : null;
}
function settleOutfit(session, npc, worn) {
  const outfit = npcOutfit(session, npc), effect = outfitWeek(npc, outfit), relationship = npc.character.relationshipToPlayer;
  const gear = gearWeek(session, npc, worn), boredom = boredomWeek(session, npc, worn);
  const add3 = (value, delta) => delta ? Math.min(100, Math.max(0, Math.trunc(value + delta))) : value;
  npc.life.stress = add3(npc.life.stress, effect.stress + gear.stress + boredom.stress);
  npc.life.arousal = add3(npc.life.arousal, effect.arousal + gear.arousal);
  npc.household.obedience = add3(npc.household.obedience, effect.obedience + gear.obedience + boredom.obedience);
  relationship.trust = add3(relationship.trust, effect.trust);
  relationship.affection = add3(relationship.affection, effect.affection);
  return { state: exposedState(outfit), bored: boredom.casual };
}
function closedGear(npc, worn) {
  const gear = { nipple: null, vagina: null, anus: null, mouth: null };
  for (const { slot, item } of worn) if (Object.hasOwn(gear, slot))
    gear[slot] = { itemId: item.id, weeks: gearWeeks(npc, slot, item.id) };
  return gear;
}
function settleLust(npc, worn, gear, week, grape = false) {
  const rules2 = NPC_CONDITION.lust, { life } = npc;
  const stimulated = npc.interaction.lastActionWeek.intimacy === week || npc.condition.doses.lust === week || npc.condition.bookWeek === week && npc.life.history.recent.some((row) => row.week === week && row.kind === `Read the ${ITEM_CATALOG["lust-book"].name}`) || worn.some((row) => row.intimate.type !== "underwear");
  if (Object.values(gear).some((row) => row !== null && row.weeks >= NPC_CONDITION.gear.longWeek)) life.lust = Math.min(100, Math.trunc(life.lust + rules2.longWear));
  else if (!stimulated && !grape && life.lust > life.lustBase) life.lust = Math.max(life.lustBase, Math.trunc(life.lust - rules2.drift));
}
function takeOff(session, npc, worn, bored, week, seed) {
  const society = session.city.society, { id: id4, name: name2 } = npc.character, light = npc.life.mind < NPC_BONDS.arcs.road.lightMax;
  const pieces = light ? worn : [], line = pieces.length ? "takeOff" : bored && npc.condition.basics.rags ? "bored" : null;
  if (line === null) return null;
  const draw = npcLifeRandom(seed, `${line === "bored" ? "bored" : "takeoff"}:${week}:${id4}`);
  if (draw() >= takeOffPercent(npc, line === "bored" ? "boredom" : "takeOff") / 100) return null;
  const piece = line === "takeOff" ? pick(pieces, draw()) : null, casual = ["top", "bottom", "shoes"];
  const items = takeOffItems(society.items, id4, piece ? [piece.slot] : casual, week);
  if (!items) return null;
  society.items = items;
  return { line, text: NPC_CONDITION.text[line].replaceAll("{name}", name2).replaceAll("{item}", piece ? ITEM_CATALOG[piece.item.defId].name : "") };
}
function runHornyRule(session, npc, week, input, tally) {
  const { id: id4 } = npc.character, rules2 = NPC_CONDITION.horny, band = hornyBand(npc);
  if (npc.ntr.strayed && input.attended?.has(id4) && npcLevel(npc.ntr).tier === "pure") npc.ntr.strayed = false;
  if (band === null || npc.ntr.letGo || npc.household.home === "estate-1") return;
  if (band === "loyal") {
    const { counters } = npc.life.history;
    npc.life.arousal = Math.floor(npc.life.arousal / rules2.reliefDivisor);
    npc.life.history.counters = { ...counters, "self-relief": trialSafe((counters["self-relief"] ?? 0) + 1) };
  } else if (npc.interaction.weeksNeglected >= rules2.neglectWeeks && !tally.encounters.has(id4)) {
    const percent = Math.min(rules2.strayCapPercent, rules2.strayPercent + rules2.perWeekPercent * (npc.interaction.weeksNeglected - rules2.neglectWeeks));
    runStray(session, npc, week, percent, input.seed, tally);
  }
}
function runBodyStep(session, input, tally) {
  const week = input.week - 1, chance2 = NPC_CONDITION.marks.harassmentPercent / 100;
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const bothered = [], rows = [];
  for (const npc of ordered) runHornyRule(session, npc, week, input, tally);
  for (const npc of ordered) {
    const { id: id4, name: name2 } = npc.character;
    let harassed = tally.harassed.get(id4);
    if (harassed) {
      const draw = npcLifeRandom(input.seed, `mark:${week}:${id4}`), marked = draw() < chance2, kind3 = draw(), weeks = draw();
      if (marked) markNpc(npc, markRegion(harassed), week, kind3, weeks);
    } else if (input.worked?.has(id4) && npc.household.home !== "estate-1") {
      const draw = npcLifeRandom(input.seed, `harass:${week}:${id4}`);
      const happens = draw(), part = draw(), mark = draw(), _region = draw(), kind3 = draw(), weeks = draw();
      if (happens < harassmentPercent(session, npc, week) / 100) {
        harassed = pick(HARASSED, part);
        const { stress, darkStress } = NPC_CONDITION.harassment, key = "harassed-" + harassed, { counters } = npc.life.history;
        npc.life.stress = Math.min(100, npc.life.stress + (npc.life.mind >= NPC_BONDS.arcs.road.darkMin ? darkStress : stress));
        npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
        if (mark < chance2) markNpc(npc, markRegion(harassed), week, kind3, weeks);
        bothered.push(name2);
      }
    }
    const parts5 = { ...npc.condition.parts }, worn = wornGear(session, npc), gear = closedGear(npc, worn);
    const long = new Set(Object.keys(gear).filter((slot) => (gear[slot]?.weeks ?? 0) >= NPC_CONDITION.gear.longWeek).map((slot) => GEAR_PARTS[slot]));
    for (const key of PARTS2) {
      const before = parts5[key], after = parts5[key] = applyWearWeek(before, key === harassed ? 1 : 0, harassed === void 0, long.has(key));
      const line = after.permanent && !before.permanent ? "permanent" : after.worn === NPC_CONDITION.wear.warnAt ? "warn" : null;
      if (line) rows.push({ npcId: id4, line, text: NPC_CONDITION.text[line].replaceAll("{name}", name2).replaceAll("{part}", key) });
    }
    const { state, bored } = settleOutfit(session, npc, worn);
    if (state) rows.push({ npcId: id4, line: "exposed", text: NPC_CONDITION.text.exposed.replaceAll("{name}", name2).replaceAll("{state}", state) });
    const lipstick = wornLipstick(session, npc, week), colours = NPC_LIPSTICK.colours;
    if (lipstick === "peach") npc.life.stress = Math.max(0, Math.trunc(npc.life.stress + colours.peach.stress));
    if (lipstick === "grape") {
      npc.life.lust = Math.min(100, Math.trunc(npc.life.lust + colours.grape.lust));
      if (npc.life.mind < NPC_BONDS.arcs.road.lightMax) npc.life.stress = Math.min(100, Math.trunc(npc.life.stress + colours.grape.lightStress));
    }
    if (lipstick === "blackberry") npc.household.obedience = Math.min(100, Math.trunc(npc.household.obedience + colours.blackberry.obedience));
    settleLust(npc, worn, gear, week, lipstick === "grape");
    const rise = npc.life.lust - npc.condition.lustOpen, lust = NPC_CONDITION.lust;
    const smells = rise >= lust.riseMin && npcLifeRandom(input.seed, `pheromone:${week}:${id4}`)() < Math.min(lust.capPercent, rise * lust.percentPerPoint) / 100;
    const off = takeOff(session, npc, worn, bored, week, input.seed);
    if (off) rows.push({ npcId: id4, ...off });
    if (npc.condition.berserkUntil !== null && npc.condition.berserkUntil < input.week) {
      npc.life.stress = Math.min(100, npc.life.stress + NPC_CONDITION.potions["berserker-potion"].stressAfter);
      rows.push({ npcId: id4, line: "potion", text: NPC_CONDITION.text.berserk.replaceAll("{name}", name2) });
    }
    if (smells) rows.push({ npcId: id4, line: "pheromone", text: NPC_CONDITION.text.pheromone.replaceAll("{name}", name2) });
    const { perfume, marks, pheromoneUntil, berserkUntil } = npc.condition, lasting = (until) => until !== null && until >= input.week ? until : null;
    npc.condition = {
      ...npc.condition,
      parts: parts5,
      marks: marks.filter((row) => row.untilWeek >= input.week),
      lipstick: npc.condition.lipstick && npc.condition.lipstick.untilWeek >= input.week ? npc.condition.lipstick : null,
      prints: npc.condition.prints.filter((row) => row.untilWeek >= input.week),
      smearWeek: null,
      perfume: perfume && perfume.untilWeek >= input.week ? perfume : null,
      gear,
      lustOpen: Math.trunc(npc.life.lust),
      loveGain: 0,
      pheromoneUntil: smells ? week + lust.pheromoneWeeks : lasting(pheromoneUntil),
      berserkUntil: lasting(berserkUntil)
    };
  }
  return bothered.length ? [{ npcId: null, line: "harassment", text: NPC_CONDITION.text.harassment.replaceAll("{names}", joinNames(bothered)) }, ...rows] : rows;
}

// packages/simulation/src/npc-care-command.ts
var CARE_COMMAND_TYPES = ["BUY_CARE", "APPLY_CARE", "SURGERY"];
var FIELDS = { BUY_CARE: ["tileId", "defId"], APPLY_CARE: ["itemId", "npcId", "part"], SURGERY: ["tileId", "npcId", "part"] };
var PARTS3 = ["hand", "mouth", "breast", "vagina", "ass"];
var own = (values, key) => typeof key === "string" && Object.hasOwn(values, key);
function openShops(state) {
  const { gold } = state.city.world.settlements[state.city.world.activeSettlementId].inventory;
  return state.city.tiles.flatMap(({ id: id4, building }) => {
    if (!building?.enabled) return [];
    const { typeId, level: level2, workers } = building;
    if (typeId === "drug-store") return [{ id: id4, typeId, herbsMilli: 0 }];
    return typeId === "hospital" && workers === buildingWorkerCap(typeId, level2) && gold >= trialSafe(trialBuilding(typeId).upkeepMilli * level2) ? [{ id: id4, typeId, herbsMilli: trialSafe(OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli * level2) }] : [];
  });
}
var refuse = (code, message) => ({ code, message });
var FAILED = refuse("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
function plainFields(raw) {
  try {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const prototype = Object.getPrototypeOf(raw), fields6 = /* @__PURE__ */ Object.create(null);
    if (prototype !== Object.prototype && prototype !== null) return null;
    for (const key of Reflect.ownKeys(raw)) {
      const field2 = Object.getOwnPropertyDescriptor(raw, key);
      if (typeof key !== "string" || !field2?.enumerable || !("value" in field2)) return null;
      fields6[key] = field2.value;
    }
    return fields6;
  } catch {
    return null;
  }
}
var countable = (...values) => values.every(Number.isSafeInteger) ? null : FAILED;
function buyRefusal(state, { defId, tileId }) {
  const { care } = NPC_CONDITION, { herbs } = state.city.society.stocksMilli;
  if (!own(care.ointment, defId) && !own(care.perfume, defId)) return refuse("ITEM_UNKNOWN", "This item is no longer available.");
  if (!openShops(state).some((shop) => shop.id === tileId && herbs >= shop.herbsMilli)) return refuse("NO_SHOP", "This shop is not operating.");
  if (!canSpendMoney(state.player.purse, ITEM_CATALOG[defId].basePriceMilli)) return refuse("NOT_ENOUGH_MONEY", "Not enough Money.");
  const { consumables, nextItemId } = state.city.society.items;
  return consumables.length >= ITEM_TRIAL.consumableCap ? refuse("INVENTORY_FULL", "There is no room in the inventory.") : countable(nextItemId + 1);
}
function surgeryRefusal(state, raw, condition) {
  const { week } = state.city.world, { herbs } = state.city.society.stocksMilli;
  const key = raw.part, target = key && condition.parts[key];
  if (!target) return refuse("INVALID_COMMAND", "Choose a body part.");
  const hospitals = openShops(state).filter((shop) => shop.herbsMilli > 0);
  if (!hospitals.some((shop) => shop.id === raw.tileId)) return refuse("NO_SHOP", "This Hospital is not operating.");
  let left = herbs;
  const supplied = hospitals.filter((shop) => left >= shop.herbsMilli && (left -= shop.herbsMilli, true));
  if (!supplied.some((shop) => shop.id === raw.tileId)) return refuse("NO_HERBS", "Surgery failed: this Hospital is short of Herbs.");
  if (condition.surgeryWeek === week) return refuse("CARE_USED", "She already had surgery this week.");
  if (state.npcs.filter((row) => row.condition.surgeryWeek === week).length >= supplied.length) return refuse("HOSPITAL_FULL", "Every Hospital with Herbs has a patient this week.");
  if (target.wear === 0 && !target.permanent) return refuse("NO_NEED", "This part does not need care.");
  return canSpendMoney(state.player.purse, NPC_CONDITION.care.surgery.priceMilli) ? null : refuse("NOT_ENOUGH_MONEY", "Not enough Money.");
}
var ointment = (part, defId) => treatPart(part, NPC_CONDITION.care.ointment[defId], NPC_CONDITION.care.clearsPermanent.some((id4) => id4 === defId));
function applyRefusal(state, raw, condition) {
  const { care } = NPC_CONDITION, key = raw.part, target = key && condition.parts[key];
  const defId = state.city.society.items.consumables.find((item) => item.id === raw.itemId)?.defId;
  if (own(care.perfume, defId)) return key === null ? countable(state.city.world.week + (care.perfumeWeeks - 1)) : refuse("INVALID_COMMAND", "Perfume is not used on one body part.");
  if (!own(care.ointment, defId)) return refuse("ITEM_UNKNOWN", "This item is no longer available.");
  if (!target) return refuse("INVALID_COMMAND", "Choose a body part.");
  if (target.careWeek === state.city.world.week) return refuse("CARE_USED", "This part was already treated this week.");
  const treated = ointment(target, defId);
  return treated.wear === target.wear && treated.permanent === target.permanent ? refuse("NO_NEED", "This ointment would not help here.") : null;
}
function careAvailability(state, type, command) {
  const raw = plainFields(command);
  try {
    if (state.city.society.crisis.stage === "fallen") return refuse("CITY_FALLEN", "The city has fallen. Start a New Game.");
    if (!hasWeeklyKeys(raw, ["type", "expectedRevision", ...FIELDS[type]]) || raw.type !== type) return refuse("INVALID_COMMAND", "Choose the item, the person and the body part.");
    if (raw.expectedRevision !== state.city.revision) return refuse("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (state.city.phase !== "planning") return refuse("FORBIDDEN", "Read the report, then choose Plan next week.");
    if (type === "BUY_CARE") return buyRefusal(state, raw) ?? countable(state.city.revision + 1);
    if (raw.part !== null && !PARTS3.includes(raw.part)) return refuse("INVALID_COMMAND", "Choose a body part.");
    const npc = state.npcs.find((row) => row.character.id === raw.npcId);
    if (!npc) return refuse("UNKNOWN_NPC", "Select a known NPC.");
    if (state.player.actions.pending?.npcId === raw.npcId) return refuse("REFUSAL_OPEN", "Answer the pending refusal first.");
    if (sceneOpen(state, npc.character.id)) return SCENE_OPEN;
    return (type === "SURGERY" ? surgeryRefusal(state, raw, npc.condition) : applyRefusal(state, raw, npc.condition)) ?? countable(state.city.revision + 1);
  } catch {
    return FAILED;
  }
}
function executeCareCommand(state, type, command) {
  const raw = plainFields(command);
  const refusal2 = careAvailability(state, type, raw);
  if (refusal2) return { success: false, error: refusal2 };
  try {
    const { defId: bought, itemId, npcId, part } = raw;
    const { care } = NPC_CONDITION, { week } = state.city.world;
    const next = structuredClone(state), { items } = next.city.society, { purse } = next.player;
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    if (type === "BUY_CARE") {
      items.consumables.push({ id: items.nextItemId, defId: bought });
      items.nextItemId = trialSafe(items.nextItemId + 1);
      purse.moneyMilli -= ITEM_CATALOG[bought].basePriceMilli;
    } else {
      const { condition, life } = next.npcs.find((row) => row.character.id === npcId);
      if (type === "SURGERY") {
        condition.parts[part] = treatPart(condition.parts[part], condition.parts[part].wear, true);
        condition.surgeryWeek = week;
        life.stress = Math.min(100, life.stress + care.surgery.stress);
        purse.moneyMilli -= care.surgery.priceMilli;
      } else {
        const index = items.consumables.findIndex((item) => item.id === itemId), { defId } = items.consumables[index];
        if (own(care.ointment, defId)) condition.parts[part] = { ...ointment(condition.parts[part], defId), careWeek: week };
        else condition.perfume = { kind: care.perfume[defId], untilWeek: trialSafe(week + (care.perfumeWeeks - 1)) };
        items.consumables.splice(index, 1);
      }
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return { success: false, error: FAILED };
}

// packages/simulation/src/npc-lipstick-command.ts
var LIPSTICK_COMMAND_TYPES = ["APPLY_LIPSTICK", "BATHE", "ANSWER_SCENE"];
var refuse2 = (code, message) => ({ code, message });
var failed = () => refuse2("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
var clamp7 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
function openScene(session, npc, scene) {
  session.player.scene = scene;
  npc.ntr.lastSceneWeek = session.city.world.week;
  if (scene.lips === "smeared") npc.condition.smearWeek = session.city.world.week;
}
function mood(npc) {
  return npc.life.mind < NPC_BONDS.arcs.road.lightMax ? "light" : npc.life.mind >= NPC_BONDS.arcs.road.darkMin ? "dark" : "middle";
}
function maybeDoorScene(session, npc, _seq) {
  if (!NPC_LIPSTICK.scene.enabled) return;
  const memory = npc.ntr.doorstep;
  if (!memory || memory.week !== session.city.world.week - 1) return;
  npc.ntr.doorstep = null;
  if (!sceneEligible(session, npc)) return;
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-door:${session.city.world.week}:${npc.character.id}`);
  if (draw() * 100 >= NPC_LIPSTICK.scene.doorPercent) return;
  openScene(session, npc, {
    npcId: npc.character.id,
    kind: "door",
    laneId: memory.laneId,
    week: memory.week,
    mood: mood(npc),
    colour: memory.colour,
    lips: memory.colour === null ? null : lipsState(npc.life.mind, draw()),
    act: null,
    answer: null,
    view: null
  });
}
function awayLane(npc, draw) {
  const weights = npc.ntr.lanes.map((lane) => lane.live + NPC_NTR.plan.laneWeightBonus);
  let ticket = draw * weights.reduce((sum2, weight) => sum2 + weight, 0);
  for (const [i, weight] of weights.entries()) {
    ticket -= weight;
    if (ticket < 0) return npc.ntr.lanes[i].id;
  }
  return npc.ntr.lanes.at(-1).id;
}
function maybeAwayScene(session, npc, seq, before) {
  if (!sceneEligible(session, npc) || before.tier === "pure" || isGagged(session, npc)) return;
  const week = session.city.world.week, rules2 = NPC_LIPSTICK.scene;
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-away:${week}:${seq}`);
  if (draw() * 100 >= rules2.awayPercent[before.tier]) return;
  const laneId = awayLane(npc, draw()), allowed = npc.ntr.boundaries[laneId]?.encounter === true;
  if (before.affection > NPC_CONDITION.horny.loyalAbove && !allowed) return;
  const act = draw() * 100 < rules2.kissingPercent ? "kissing" : "oral", colour = wornLipstick(session, npc), lips = colour === null ? null : lipsState(npc.life.mind, draw());
  const meter3 = allowed ? npc.ntr.sharing : npc.ntr.lanes.find((row) => row.id === laneId);
  meter3.live = clamp7(meter3.live + rules2.awayLive);
  addBody(npc.body, "mouth", act, laneId, allowed ? "shared" : "cheating");
  if (allowed) {
    addRecent(npc.life, week, LIPSTICK_TEXT.allowed.replaceAll("{man}", npc.ntr.discovered.includes(laneId) ? npc.ntr.regulars.find((man) => man.id === laneId)?.name ?? "a stranger" : "a stranger"));
    return;
  }
  openScene(session, npc, { npcId: npc.character.id, kind: "away", laneId, week, mood: mood(npc), colour, lips, act, answer: null, view: null });
}
function answerSceneAvailability(state, input) {
  const raw = plainFields(input);
  if (!raw || raw.type !== "ANSWER_SCENE" || !hasWeeklyKeys(raw, ["type", "expectedRevision", "answer"]) || !["ask", "silent", "follow"].includes(raw.answer))
    return refuse2("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  if (raw.expectedRevision !== state.city.revision) return refuse2("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  if (state.city.phase !== "planning") return refuse2("FORBIDDEN", "Read the report, then choose Plan next week.");
  if (!sceneOpen(state)) return refuse2("NO_SCENE", "There is no unanswered scene.");
  if (raw.answer === "follow" && state.player.actions.pending) return refuse2("REFUSAL_OPEN", "Answer the pending refusal first.");
  return raw.answer === "follow" && actionPointsLeft(state) === 0 ? refuse2("NO_ACTION_POINTS", "No action points remain this week.") : null;
}
function answerScene(session, answer) {
  const scene = session.player.scene, npc = session.npcs.find((n) => n.character.id === scene.npcId);
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-answer:${session.city.world.week}:${npc.character.id}`);
  const truth = draw() * 100 < truthPercent(npc, scene);
  if (answer === "silent") {
    const lane = npc.ntr.lanes.find((l) => l.id === scene.laneId);
    lane.live = clamp7(lane.live + NPC_LIPSTICK.scene.silentLive);
    scene.answer = "silent";
  } else if (answer === "ask") {
    scene.answer = truth ? "truth" : "excuse";
    if (!truth) npc.character.relationshipToPlayer.trust = clamp7(npc.character.relationshipToPlayer.trust + NPC_LIPSTICK.scene.excuseTrust);
  } else {
    const clear = Object.keys(NPC_NTR.peek.views).filter((id4) => NPC_NTR.peek.views[id4].clear), clearDraw = draw(), partDraw = draw();
    scene.view = clearDraw * 100 < NPC_NTR.peek.clearPercent ? clear[Math.floor(partDraw * clear.length)] : scene.kind === "door" ? NPC_NTR.peek.spotCover.post : NPC_NTR.peek.spotCover.tavern;
    const noticed = draw() * 100 < NPC_NTR.peek.caughtPercent;
    scene.answer = noticed ? "noticed" : "followed";
    if (noticed) npc.ntr.caught = Math.min(NPC_NTR.peek.caughtMax, npc.ntr.caught + 1);
    session.player.needs.arousal = clamp7(session.player.needs.arousal + NPC_NTR.peek.views[scene.view].playerArousal);
    session.player.actions.entries.push({ seq: session.player.actions.entries.length, action: "sceneFollow", npcId: npc.character.id, outcome: "done" });
  }
  const discovered = scene.answer === "truth" || answer === "follow";
  if ((discovered || scene.lips === "forgotten" && scene.laneId !== "strangers") && !npc.ntr.discovered.includes(scene.laneId)) npc.ntr.discovered.push(scene.laneId);
  if (discovered) openConfrontation(npc, scene.laneId, "encounter", scene.week, "scene-" + scene.week);
}
function closeOpenScene(session) {
  if (session.player.scene === null) return { session, lines: [] };
  const next = structuredClone(session), lines = [];
  next.npcs = next.npcs.map((n) => structuredClone(n));
  if (sceneOpen(next)) {
    const npc = next.npcs.find((n) => n.character.id === next.player.scene.npcId);
    answerScene(next, "silent");
    lines.push({ npcId: npc.character.id, line: "scene", text: LIPSTICK_TEXT.unanswered.replaceAll("{name}", npc.character.name) });
  }
  next.player.scene = null;
  return { session: next, lines };
}
function batheAvailability(state, input) {
  const raw = plainFields(input);
  if (!raw || raw.type !== "BATHE" || !hasWeeklyKeys(raw, ["type", "expectedRevision"])) return refuse2("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  if (raw.expectedRevision !== state.city.revision) return refuse2("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  if (state.city.phase !== "planning") return refuse2("FORBIDDEN", "Read the report, then choose Plan next week.");
  if (state.player.actions.pending) return refuse2("REFUSAL_OPEN", "Answer the pending refusal first.");
  if (!state.player.prints.length) return refuse2("NO_PRINTS", "There are no lip prints to wash off.");
  return actionPointsLeft(state) === 0 ? refuse2("NO_ACTION_POINTS", "No action points remain this week.") : null;
}
function applyLipstickAvailability(state, input) {
  const raw = plainFields(input);
  if (!raw || !hasWeeklyKeys(raw, ["type", "expectedRevision", "npcId", "itemId"]) || raw.type !== "APPLY_LIPSTICK")
    return refuse2("INVALID_COMMAND", "Choose the item and the shop or the person.");
  if (raw.expectedRevision !== state.city.revision) return refuse2("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  if (state.city.phase !== "planning") return refuse2("FORBIDDEN", "Read the report, then choose Plan next week.");
  const npc = state.npcs.find((n) => n.character.id === raw.npcId);
  if (!npc) return refuse2("UNKNOWN_NPC", "Select a known NPC.");
  if (state.player.actions.pending?.npcId === raw.npcId) return refuse2("REFUSAL_OPEN", "Answer the pending refusal first.");
  if (sceneOpen(state, npc.character.id)) return SCENE_OPEN;
  if (isGagged(state, npc)) return refuse2("GAGGED", "Take off her mouth gag before applying lipstick.");
  const item = state.city.society.items.consumables.find((row) => row.id === raw.itemId);
  return item && lipstickColour(item.defId) !== null ? null : refuse2("ITEM_UNKNOWN", "This item is no longer available.");
}
function executeLipstickCommand(state, input) {
  const raw = plainFields(input), refusal2 = raw?.type === "BATHE" ? batheAvailability(state, raw) : raw?.type === "ANSWER_SCENE" ? answerSceneAvailability(state, raw) : applyLipstickAvailability(state, raw);
  if (refusal2) return { success: false, error: refusal2 };
  try {
    const next = structuredClone(state), items = next.city.society.items;
    next.npcs = next.npcs.map((n) => structuredClone(n));
    if (raw.type === "BATHE") {
      next.player.prints = [];
      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: "bathe", npcId: null, outcome: "done" });
    } else if (raw.type === "ANSWER_SCENE") answerScene(next, raw.answer);
    else {
      const npc = next.npcs.find((n) => n.character.id === raw.npcId);
      const index = items.consumables.findIndex((row) => row.id === raw.itemId), colour = lipstickColour(items.consumables[index].defId);
      npc.condition.lipstick = { colour, untilWeek: trialSafe(next.city.world.week + (colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1) };
      items.consumables.splice(index, 1);
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return { success: false, error: failed() };
}

// packages/simulation/src/npc-interaction-command.ts
var fail8 = (code, message) => ({ success: false, error: { code, message } });
var unavailable = (code, message) => ({ code, message });
var GAGGED = unavailable("GAGGED", "She cannot answer with the gag on.");
var NO_CONDOM = unavailable("NO_CONDOM", "Select a condom in the inventory.");
function heldCondom(session, itemId) {
  return session.city.society.items.consumables.find((item) => item.id === itemId && isCondom(item.defId));
}
var clamp8 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
function noticePrint(session, npc, notice = tsundereNotice(session, npc)) {
  if (notice === null) return;
  const relationship = npc.character.relationshipToPlayer, rules2 = NPC_LIPSTICK.tsundere;
  if (notice === "scolded") {
    relationship.resentment = clamp8(relationship.resentment + rules2.resentment);
    relationship.attraction = clamp8(relationship.attraction + rules2.attraction);
  } else relationship.affection = clamp8(relationship.affection + rules2.affection);
  npc.interaction.noticed = notice;
}
function harshResentment(session, opening, targetId) {
  const tier2 = lordTraitTier(opening, "light");
  if (tier2 === 0) return;
  const rules2 = NPC_BONDS.lordTraits.light;
  const eligible = new Set(opening.npcs.filter((npc) => npc.character.id !== targetId && npc.character.relationshipToPlayer.affection >= rules2.harshAffectionMin).map((npc) => npc.character.id));
  for (const npc of session.npcs) {
    if (!eligible.has(npc.character.id)) continue;
    npc.character = { ...npc.character, relationshipToPlayer: { ...npc.character.relationshipToPlayer } };
    const relationship = npc.character.relationshipToPlayer;
    relationship.resentment = clamp8(relationship.resentment + rules2.harshResentment * tier2);
  }
}
function isInteractionPart(part) {
  return typeof part === "string" && Object.hasOwn(NPC_INTERACTION.actions.intimacy.mindByPart, part);
}
function useCondom(session, npc, condom) {
  const { items } = session.city.society, effects2 = NPC_CONDITION.condoms;
  items.consumables = items.consumables.filter((item) => item !== condom);
  if (Object.hasOwn(effects2, condom.defId)) {
    const effect = effects2[condom.defId];
    npc.life.lust = clamp8(npc.life.lust + effect.lust);
    npc.life.arousal = effect.arousal;
  }
  if (items.inventory.length >= ITEM_TRIAL.inventoryCap) return;
  items.inventory.push({ id: items.nextItemId, defId: "used-condom" });
  items.nextItemId = trialSafe(items.nextItemId + 1);
}
function incrementHistory(npc, key) {
  const counters = npc.life.history.counters;
  const previous = Object.hasOwn(counters, key) ? counters[key] : 0;
  npc.life.history.counters = { ...counters, [key]: trialSafe(previous + 1) };
}
function history(npc, action2, week, venue = "tavern") {
  incrementHistory(npc, "player." + action2);
  addRecent(npc.life, week, NPC_INTERACTION.history[action2].replaceAll("{venue}", venue === "brothel" ? "Brothel" : "Tavern"));
}
function completeConsentAction(session, npc, action2, part, seq, forced = false, venue = "tavern", condomId) {
  const rules2 = NPC_INTERACTION, { week } = session.player.actions, relationship = npc.character.relationshipToPlayer;
  const notice = forced ? null : tsundereNotice(session, npc);
  const before = { tier: npcLevel(npc.ntr).tier, affection: relationship.affection };
  const outfit = npcOutfit(session, npc);
  if (action2 === "date") {
    const date = rules2.actions.date;
    const match = venue === "tavern" && npc.life.hobbies.includes(date.hobbyMatch.tavern);
    const delta = interactionDelta(npc, date.affection * (match ? date.hobbyMultiplier : 1), [["roleplay", rules2.traits.roleplay.dateMultiplier]]);
    const lipstick = wornLipstick(session, npc);
    if (lipstick === "blackberry") relationship.affection = clamp8(relationship.affection + Math.max(0, delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor) + NPC_LIPSTICK.colours.blackberry.affection));
    else relationship.affection = clamp8(relationship.affection + delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor));
    npc.life.stress = clamp8(npc.life.stress + date.stress);
    npc.life.mind = clamp8(npc.life.mind + date.mind);
  } else {
    if (part === null) throw Error("Intimacy completion requires a part.");
    if (!forced && npcScent(npc, outfit.style === "lewd") === "alluring")
      relationship.affection = clamp8(relationship.affection + NPC_CONDITION.scent.alluring.intimacyAffection);
    const intimacy = rules2.actions.intimacy, [min2, max] = intimacy.sexExp;
    const gain2 = min2 + Math.floor(npcLifeRandom(session.city.world.worldMetadata.worldSeed, `act:${week}:${seq}:sexExp`)() * (max - min2 + 1));
    addSexExp(npc.life, part, gain2);
    npc.life.arousal = 0;
    npc.life.lust = clamp8(npc.life.lust + intimacy.lust);
    npc.life.mind = clamp8(npc.life.mind + intimacy.mindByPart[part]);
    session.player.needs.arousal = clamp8(session.player.needs.arousal + intimacy.playerArousal);
    incrementHistory(npc, "withPlayer." + part);
    addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], "player", "together");
    const extra = NPC_NTR.body.extras[part], wear = NPC_CONDITION.wear;
    let load = wear.actLoad;
    if (extra) {
      const random = npcLifeRandom(session.city.world.worldMetadata.worldSeed, "ntr-extra:" + week + ":" + npc.character.id);
      random();
      if (random() < extra[1] / 100) {
        addBody(npc.body, part, extra[0], "player", "together");
        load += wear.extraLoad;
      }
    }
    const condom = condomId === void 0 ? void 0 : heldCondom(session, condomId);
    if (condom) useCondom(session, npc, condom);
    else addPartLoad(npc, part, load);
  }
  npc.character.needs.intimacy = 100;
  npc.interaction.lastActionWeek[action2] = week;
  if (forced) {
    incrementHistory(npc, "forcedByPlayer");
    markForcedAction(npc, week, seq, session.city.world.worldMetadata.worldSeed);
  }
  history(npc, action2, week, venue);
  noticePrint(session, npc, notice);
  const colour = forced ? null : wornLipstick(session, npc);
  if (colour !== null) {
    const regions = NPC_LIPSTICK.regions[action2], draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `print:${week}:${seq}`)();
    session.player.prints = leavePrint(session.player.prints, {
      from: npc.character.id,
      name: npc.character.name,
      colour,
      region: regions[Math.floor(draw * regions.length)],
      untilWeek: trialSafe(week + (colour === "peach" ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1)
    });
  }
  if (action2 === "date" && !forced) maybeAwayScene(session, npc, seq, before);
}
function acceptPendingRefusal(session) {
  const pending2 = session.player.actions.pending;
  if (!pending2) return;
  const npc = session.npcs.find((row) => row.character.id === pending2.npcId);
  if (npc) npc.character.relationshipToPlayer.trust = clamp8(npc.character.relationshipToPlayer.trust + NPC_INTERACTION.consent.acceptRefusalTrust);
  session.player.actions.entries[pending2.seq].outcome = "refusalAccepted";
  session.player.actions.pending = null;
}
function refusalAnswerAvailability(state, choice) {
  if (state.city.phase !== "planning") return unavailable("FORBIDDEN", "Read the report, then choose Plan next week.");
  const pending2 = state.player.actions.pending;
  if (!pending2) return unavailable("NO_REFUSAL", "There is no pending refusal.");
  const source = state.npcs.find((npc) => npc.character.id === pending2.npcId);
  if (choice === "force") {
    if (!source) return unavailable("UNKNOWN_NPC", "Select a known NPC.");
    if (source.ntr.letGo) return unavailable("LET_GO", "She is no longer your partner.");
    if (source.interaction.consentLocked) return unavailable("NPC_LOCKED", "She refuses you until the week ends");
    if (pending2.action === "intimacy" && !isInteractionPart(pending2.part)) return unavailable("BAD_PART", "Choose a valid part only for Intimacy.");
    if (pending2.part === "mouth" && isGagged(state, source)) return GAGGED;
    if (!canForce(source)) return unavailable("CANNOT_FORCE", "Only a Slave or Servant can be forced.");
  }
  return null;
}
function giftItem(session, itemId) {
  const { inventory, consumables, storage } = session.city.society.items;
  return [...inventory, ...consumables, ...storage.map((row) => row.item)].find((item) => item.id === itemId);
}
function npcActionAvailability(state, npcId, action2, itemId, venue = "tavern", part, condom) {
  if (state.city.phase !== "planning") return unavailable("FORBIDDEN", "Read the report, then choose Plan next week.");
  if (state.player.actions.pending) return unavailable("REFUSAL_OPEN", "Answer the pending refusal first.");
  const index = state.npcs.findIndex((npc) => npc.character.id === npcId);
  if (index < 0) return unavailable("UNKNOWN_NPC", "Select a known NPC.");
  const source = state.npcs[index];
  if (sceneOpen(state, source.character.id)) return SCENE_OPEN;
  if ((action2 === "date" || action2 === "intimacy") && source.ntr.letGo)
    return unavailable("LET_GO", "She is no longer your partner.");
  if ((action2 === "date" || action2 === "intimacy") && source.interaction.consentLocked)
    return unavailable("NPC_LOCKED", "She refuses you until the week ends");
  if ((action2 === "talk" || action2 === "intimacy" && part === "mouth") && isGagged(state, source)) return GAGGED;
  if (actionPointsLeft(state) === 0) return unavailable("NO_ACTION_POINTS", "No action points remain this week.");
  if (action2 === "date" && venue === "brothel" && !state.city.tiles.some((tile) => tile.building?.typeId === "brothel"))
    return unavailable("NO_VENUE", "A built Brothel is required for a Date.");
  if (action2 === "date" && venue === "tavern" && !state.city.tiles.some((tile) => tile.building?.typeId === "tavern" && tile.building.enabled && tile.building.workers === buildingWorkerCap("tavern", tile.building.level)))
    return unavailable("NO_TAVERN", "An operating Tavern is required for a Date.");
  if (action2 === "orderRest") {
    if (source.interaction.orderedRest) return unavailable("REST_USED", "This NPC is already resting this week.");
    if (source.postTileId === null) return unavailable("NO_CITY_POST", "This NPC has no city post.");
  }
  if (condom !== void 0 && !heldCondom(state, condom)) return NO_CONDOM;
  if (action2 === "gift" && !giftItem(state, itemId)) return unavailable("NO_ITEM", "Select an item in storage.");
  return null;
}
function answerRefusal(state, raw) {
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", "choice"]) || !["accept", "force"].includes(raw.choice))
    return fail8("INVALID_COMMAND", "Choose Accept or Force for the pending refusal.");
  if (raw.expectedRevision !== state.city.revision) return fail8("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  const refusal2 = refusalAnswerAvailability(state, raw.choice);
  if (refusal2) return { success: false, error: refusal2 };
  const pending2 = state.player.actions.pending;
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    if (raw.choice === "accept") acceptPendingRefusal(next);
    else {
      const npc = next.npcs.find((row) => row.character.id === pending2.npcId), relationship = npc.character.relationshipToPlayer;
      const success = actionRoll(next.city.world.worldMetadata.worldSeed, next.player.actions.week, pending2.seq, "force") < forceChance(npc).percent;
      const force = NPC_INTERACTION.force;
      const effects2 = [["tenderness", NPC_INTERACTION.traits.tenderness.resentmentMultiplier]];
      if (success) {
        completeConsentAction(next, npc, pending2.action, pending2.part, pending2.seq, true, pending2.venue ?? "tavern", pending2.condom);
        relationship.fear = clamp8(relationship.fear + force.success.fear);
        relationship.resentment = clamp8(relationship.resentment + interactionDelta(npc, force.success.resentment, effects2));
        relationship.trust = clamp8(relationship.trust + force.success.trust);
        npc.life.mind = clamp8(npc.life.mind + force.success.mind);
        if (npc.household.status === "servant") {
          relationship.affection = clamp8(relationship.affection + force.success.servantAffection);
          npc.interaction.forcedThisTerm = trialSafe(npc.interaction.forcedThisTerm + 1);
        }
        harshResentment(next, state, npc.character.id);
      } else {
        relationship.resentment = clamp8(relationship.resentment + interactionDelta(npc, force.failure.resentment, effects2));
        relationship.trust = clamp8(relationship.trust + force.failure.trust);
        npc.household.obedience = clamp8(npc.household.obedience + force.failure.obedience);
        npc.interaction.consentLocked = true;
      }
      next.player.actions.entries[pending2.seq].outcome = success ? "forced" : "forceFailed";
      next.player.actions.pending = null;
    }
    const target = next.npcs.find((npc) => npc.character.id === pending2.npcId);
    if (target) clearNtrPlanOutsideRoute(next, target);
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail8("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}
function executeNpcInteractionCommand(state, raw) {
  const { action: action2 } = raw;
  const keys2 = ["type", "expectedRevision", "npcId", "action", ...action2 === "gift" ? ["itemId"] : [], ...Object.hasOwn(raw, "part") ? ["part"] : [], ...Object.hasOwn(raw, "venue") ? ["venue"] : [], ...action2 === "intimacy" && Object.hasOwn(raw, "condom") ? ["condom"] : []];
  if (typeof action2 !== "string" || !INTERACTION_ACTIONS.includes(action2) || !hasWeeklyKeys(raw, keys2))
    return fail8("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  if (Object.hasOwn(raw, "venue") && (action2 !== "date" || raw.venue !== "tavern" && raw.venue !== "brothel"))
    return fail8("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  const venue = raw.venue === "brothel" ? "brothel" : "tavern";
  const selectedPart = action2 === "intimacy" ? raw.part : void 0;
  if (action2 === "intimacy" ? !isInteractionPart(selectedPart) : Object.hasOwn(raw, "part"))
    return fail8("BAD_PART", "Choose a valid part only for Intimacy.");
  if (raw.expectedRevision !== state.city.revision) return fail8("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  const { npcId, itemId } = raw, condom = Object.hasOwn(raw, "condom") ? raw.condom ?? null : void 0;
  const refusal2 = npcActionAvailability(state, npcId, action2, itemId, venue, selectedPart, condom);
  if (refusal2) return { success: false, error: refusal2 };
  const index = state.npcs.findIndex((npc) => npc.character.id === npcId);
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc2) => structuredClone(npc2));
    const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
    const rules2 = NPC_INTERACTION, kind3 = rules2.traits.tenderness.kindMultiplier;
    const darkTier = lordTraitTier(next, "dark"), kindPercent = 100 + NPC_BONDS.lordTraits.dark.kindPerTierPercent * darkTier;
    const scale2 = (delta, effects2) => interactionDelta(npc, delta, effects2);
    const seq = next.player.actions.entries.length, week = next.player.actions.week;
    const notice = action2 === "talk" || action2 === "date" || action2 === "intimacy" ? tsundereNotice(next, npc) : null;
    if (action2 === "date" || action2 === "intimacy") {
      const part = action2 === "intimacy" ? selectedPart : null;
      const outright = action2 === "intimacy" && !npc.ntr.letGo && onRoute(next, npc) && npcLevel(npc.ntr).tier === "corrupted" && npcLifeRandom(next.city.world.worldMetadata.worldSeed, "ntr-refuse:" + week + ":" + npc.character.id + ":" + seq)() < NPC_NTR.tierBehaviour.corrupted.refusePercent / 100;
      const success = !outright && actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, "consent") < consentChance(next, npc, action2).percent;
      next.player.actions.entries.push({ seq, action: action2, npcId: npc.character.id, outcome: success ? "done" : "refused" });
      if (success) completeConsentAction(next, npc, action2, part, seq, false, venue, condom);
      else next.player.actions.pending = { seq, npcId: npc.character.id, action: action2, part, ...action2 === "date" && venue === "brothel" ? { venue } : {}, ...condom === void 0 ? {} : { condom } };
    } else {
      if (action2 === "talk") {
        const effects2 = [["tenderness", kind3], ["greedy", rules2.traits.greedy.talkMultiplier]];
        relationship.familiarity = clamp8(relationship.familiarity + scale2(rules2.actions.talk.familiarity, effects2));
        relationship.trust = clamp8(relationship.trust + scale2(rules2.actions.talk.trust, effects2));
        if (wornLipstick(next, npc) === "strawberry") relationship.affection = clamp8(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);
      } else if (action2 === "gift") {
        const items = next.city.society.items, { defId } = giftItem(next, itemId), { rarity } = ITEM_CATALOG[defId], { stones } = NPC_CONDITION;
        const affection = rules2.actions.gift.affectionByRarity[rarity];
        const effects2 = [["greedy", rules2.traits.greedy.giftMultiplier]];
        relationship.affection = darkTier > 0 ? interactionStat(npc, relationship.affection, affection, effects2, kindPercent) : clamp8(relationship.affection + scale2(affection, effects2));
        if (wornLipstick(next, npc) === "strawberry") relationship.affection = clamp8(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);
        if (Object.hasOwn(stones, defId)) npc.life.mind = clamp8(npc.life.mind + stones[defId]);
        items.inventory = items.inventory.filter((item) => item.id !== itemId);
        items.consumables = items.consumables.filter((item) => item.id !== itemId);
        items.storage = items.storage.filter((row) => row.item.id !== itemId);
      } else if (action2 === "praise") {
        const effects2 = [["tenderness", kind3], ["proud", rules2.traits.proud.praiseMultiplier]];
        relationship.respect = darkTier > 0 ? interactionStat(npc, relationship.respect, rules2.actions.praise.respect, effects2, kindPercent) : clamp8(relationship.respect + scale2(rules2.actions.praise.respect, effects2));
        npc.life.mind = clamp8(npc.life.mind + scale2(rules2.actions.praise.mind, effects2));
        npc.character.needs.recognition = 100;
      } else if (action2 === "discipline") {
        const effects2 = [["tenderness", rules2.traits.tenderness.resentmentMultiplier], ["proud", rules2.traits.proud.disciplineResentmentMultiplier]];
        relationship.fear = clamp8(relationship.fear + rules2.actions.discipline.fear);
        relationship.resentment = clamp8(relationship.resentment + scale2(rules2.actions.discipline.resentment, effects2));
        npc.household.obedience = clamp8(npc.household.obedience + rules2.actions.discipline.obedience);
        npc.life.mind = clamp8(npc.life.mind + rules2.actions.discipline.mind);
        harshResentment(next, state, npc.character.id);
      } else npc.interaction.orderedRest = true;
      const completed = action2;
      npc.interaction.lastActionWeek[completed] = week;
      history(npc, completed, week);
      next.player.actions.entries.push({ seq, action: completed, npcId: npc.character.id, outcome: "done" });
      if (action2 === "talk" || action2 === "gift" || action2 === "orderRest") maybeDoorScene(next, npc, seq);
    }
    if (npc.interaction.noticed === null) noticePrint(next, npc, notice);
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail8("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/household-week.ts
var rules = P7B_TRIAL.household;
var [statMin, statMax] = P7B_TRIAL.statRange;
var clampStat = (value) => Math.min(statMax, Math.max(statMin, value));
function payNpcWages(session) {
  const report = { wagesPaidMilli: 0, unpaid: [] };
  if (!session.npcs.length) return { session, report };
  const { city: city2 } = session, { world } = city2;
  const id4 = world.activeSettlementId, settlement = world.settlements[id4];
  const opening = settlement.inventory.gold;
  let gold = opening, npcs = session.npcs;
  for (const [index, npc] of session.npcs.entries()) {
    const { household, character } = npc;
    const contract = household.contract;
    if (household.status !== "servant" || !contract) continue;
    if (gold >= contract.wageMilli) {
      gold -= contract.wageMilli;
      continue;
    }
    report.unpaid.push(character.name);
    if (npcs === session.npcs) npcs = session.npcs.slice();
    npcs[index] = {
      ...npc,
      household: {
        ...household,
        contract: { ...contract, unpaidWeeks: trialSafe(contract.unpaidWeeks + 1) },
        obedience: clampStat(household.obedience - rules.unpaidObedienceLoss)
      },
      character: { ...character, relationshipToPlayer: {
        ...character.relationshipToPlayer,
        affection: clampStat(character.relationshipToPlayer.affection - rules.unpaidAffectionLoss)
      } }
    };
  }
  report.wagesPaidMilli = opening - gold;
  if (gold === opening) return { session: npcs === session.npcs ? session : { ...session, npcs }, report };
  const settlements = { ...world.settlements, [id4]: { ...settlement, inventory: { ...settlement.inventory, gold } } };
  return { session: { ...session, city: { ...city2, world: { ...world, settlements } }, npcs }, report };
}
function settleLove(session) {
  if (!session.npcs.some((npc) => npc.condition.loveGain > 0)) return session;
  return { ...session, npcs: session.npcs.map((npc) => {
    const { character, condition } = npc, relationship = character.relationshipToPlayer;
    return condition.loveGain > 0 ? { ...npc, condition: { ...condition, loveGain: 0 }, character: {
      ...character,
      relationshipToPlayer: { ...relationship, affection: Math.max(0, relationship.affection - condition.loveGain) }
    } } : npc;
  }) };
}
function runHouseholdWeek(npcs, input) {
  const report = { notices: [], left: [] };
  const leftIds = /* @__PURE__ */ new Set();
  const returned = [];
  for (const [index, npc] of npcs.entries()) {
    const { household, character, life } = npc, { contract } = household;
    if (household.notice === "renewal") {
      leftIds.add(character.id);
      report.left.push(character.name);
      continue;
    }
    if (household.notice === "lifelong") {
      household.notice = null;
      household.lifelongAskWeek = input.week;
    }
    const atStressLimit = life.stress === statMax;
    household.obedience = clampStat(household.obedience + (household.home === "estate-1" ? rules.mansionObedienceGain : 0) - (atStressLimit ? rules.stressObedienceLoss : 0));
    if (household.status !== "servant" || !contract) continue;
    if (atStressLimit && input.opening[index].life.stress < statMax) contract.stressHits = trialSafe(contract.stressHits + 1);
    contract.weeksLeft = Math.max(0, contract.weeksLeft - 1);
    if (contract.weeksLeft === 0) {
      household.role = mansionResidentRole(household);
      household.training = null;
      if (contract.unpaidWeeks >= rules.unpaidRefusalWeeks || contract.stressHits >= rules.stressRefusalHits || npc.interaction.forcedThisTerm >= NPC_INTERACTION.force.renewalRefusedAt) {
        leftIds.add(character.id);
        report.left.push(character.name);
        continue;
      }
      const level2 = npcLevel(npc.ntr);
      if (household.source === "city" && household.home !== "estate-1" && level2.laneId === "r1" && (level2.tier === "willing" || level2.tier === "corrupted")) {
        leftIds.add(character.id);
        report.left.push(character.name);
        returned.push({ line: "returned", text: WANDER_TEXT.returned.replaceAll("{name}", character.name).replaceAll("{husband}", npc.ntr.regulars.find((row) => row.id === "r1").name) });
        continue;
      }
      household.notice = "renewal";
    } else if (character.relationshipToPlayer.affection >= rules.lifelongAffectionMin && household.obedience >= rules.lifelongObedienceMin && (household.lifelongAskWeek === null || household.lifelongAskWeek <= input.week - rules.lifelongAskGapWeeks)) {
      household.notice = "lifelong";
    }
    if (household.notice !== null && household.notice !== "request") report.notices.push(character.name);
  }
  return { npcs: leftIds.size ? npcs.filter((npc) => !leftIds.has(npc.character.id)) : npcs, report, leftIds, returned };
}
function settleDepartingEquipment(session, ids3) {
  const society = session.city.society;
  const week = session.city.world.week;
  for (const id4 of ids3) {
    if (!Object.hasOwn(society.items.equipped, id4)) continue;
    const returned = returnEquippedToStorage(society.items, id4, week);
    if (returned) society.items = returned;
    else delete society.items.equipped[id4];
  }
}
var fail9 = (code, message) => ({ success: false, error: { code, message } });
var unavailable2 = (code, message) => ({ code, message });
function requestAnswerAvailability(session, npcId, choice, part, hasPart = part !== void 0, condom) {
  if (session.city.phase !== "planning") return unavailable2("FORBIDDEN", "Read the report, then choose Plan next week.");
  const index = session.npcs.findIndex((npc) => npc.character.id === npcId);
  const notice = session.npcs[index]?.household.notice;
  if (!notice) return unavailable2("NOTICE_MISSING", "That NPC has no pending notice.");
  if (session.player.actions.pending && (session.player.actions.pending.npcId === npcId || notice === "request" && choice === "accept"))
    return unavailable2("REFUSAL_OPEN", "Answer the pending refusal first.");
  if (sceneOpen(session, npcId)) return SCENE_OPEN;
  if (notice !== "request") return null;
  if (choice !== "accept" && choice !== "decline") return unavailable2("WRONG_NOTICE", "Choose Accept or Decline for this request.");
  if (choice === "accept") {
    if (session.npcs[index].ntr.letGo) return unavailable2("LET_GO", "She is no longer your partner.");
    if (session.npcs[index].interaction.consentLocked) return unavailable2("NPC_LOCKED", "She refuses you until the week ends");
    if (actionPointsLeft(session) === 0) return unavailable2("NO_ACTION_POINTS", "No action points remain this week.");
    if (!isInteractionPart(part)) return unavailable2("BAD_PART", "Choose a valid part only for Intimacy.");
    if (part === "mouth" && isGagged(session, session.npcs[index])) return GAGGED;
    if (condom !== void 0 && !heldCondom(session, condom)) return NO_CONDOM;
  } else if (hasPart) return unavailable2("BAD_PART", "Choose a valid part only for Intimacy.");
  return null;
}
function answerNotice(session, raw) {
  if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, ["type", "npcId", "choice", "expectedRevision", ...Object.hasOwn(raw, "part") ? ["part"] : [], ...Object.hasOwn(raw, "condom") ? ["condom"] : []]))
    return fail9("INVALID_COMMAND", "Select an NPC and a notice response.");
  const npcId = raw.npcId, choice = typeof npcId === "string" ? raw.choice : void 0;
  if (typeof npcId !== "string" || typeof choice !== "string") return fail9("INVALID_COMMAND", "Select an NPC and a notice response.");
  if (raw.expectedRevision !== session.city.revision) return fail9("STALE_COMMAND", ACQUISITION_MESSAGES.STALE_COMMAND);
  const part = raw.part, condom = Object.hasOwn(raw, "condom") ? raw.condom ?? null : void 0;
  const refusal2 = requestAnswerAvailability(session, npcId, choice, part, Object.hasOwn(raw, "part"), condom);
  if (!refusal2 && condom !== void 0 && (choice !== "accept" || session.npcs.find((npc) => npc.character.id === npcId).household.notice !== "request"))
    return fail9("INVALID_COMMAND", "A condom is only for Intimacy.");
  if (refusal2) return { success: false, error: refusal2 };
  const index = session.npcs.findIndex((npc) => npc.character.id === npcId);
  const notice = session.npcs[index].household.notice;
  if (notice === "request") {
    try {
      const next = structuredClone(session);
      next.npcs = next.npcs.map((npc2) => structuredClone(npc2));
      const npc = next.npcs[index];
      if (choice === "accept") {
        const seq = next.player.actions.entries.length;
        completeConsentAction(next, npc, "intimacy", part, seq, false, "tavern", condom);
        next.player.actions.entries.push({ seq, action: "request", npcId: npc.character.id, outcome: "done" });
      } else if (!npc.ntr.letGo) {
        const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection, [["impatient", NPC_INTERACTION.traits.impatient.requestMultiplier]]);
        npc.character.relationshipToPlayer.affection = clampStat(Math.trunc(npc.character.relationshipToPlayer.affection + delta));
        npc.interaction.lastRefusedWeek = next.city.world.week;
        npc.character.emotions.sadness = clampStat(Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal));
      }
      if (!npc.ntr.letGo) clearNtrPlanOutsideRoute(next, npc);
      npc.household.notice = null;
      next.city.revision = trialSafe(next.city.revision + 1);
      if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
    } catch {
    }
    return fail9("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
  }
  if (Object.hasOwn(raw, "part")) return fail9("BAD_PART", "Choose a valid part only for Intimacy.");
  const allowed = notice === "renewal" ? ["renew", "release"] : ["accept", "decline"];
  if (!allowed.includes(choice)) return fail9("NOTICE_CHOICE", "Choose a response for this notice.");
  if (choice === "release") return executeAcquisitionCommand(
    session,
    "RELEASE_NPC",
    { type: "RELEASE_NPC", npcId, expectedRevision: raw.expectedRevision }
  );
  try {
    const next = structuredClone(session);
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    const household = next.npcs[index].household;
    household.role = mansionResidentRole(household);
    if (roleContractEnded(household)) household.training = null;
    household.notice = null;
    if (choice === "renew") {
      const step = rules.renewalWageStepMilli;
      const wageMilli = trialSafe(Math.ceil(household.contract.wageMilli * rules.renewalWageMultiplier / step) * step);
      household.contract = { weeksLeft: P7B_TRIAL.contractWeeks, wageMilli, unpaidWeeks: 0, stressHits: 0 };
      next.npcs[index].interaction.forcedThisTerm = 0;
    } else if (choice === "accept") {
      household.status = "lifelong";
      household.contract = null;
    } else {
      household.lifelongAskWeek = next.city.world.week;
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail9("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/mansion-week.ts
var clamp9 = (value) => Math.min(100, Math.max(0, value));
function runMansionWeek(npcs, player, week, { terms, paid, tavernOperated = false }, closingTerms = terms) {
  if (paid === void 0) throw Error("Mansion upkeep was not resolved.");
  let lustPoints = 0, lightRoles = 0;
  const training = [];
  const yard = terms.trainingRoom;
  const gain2 = yard?.level === 3 ? MANSION_CATALOG.calibration.trainingLevelThreeGain : MANSION_CATALOG.calibration.trainingGainPerWeek;
  for (const npc of npcs) {
    const skill = npcTrainingSkill(npc), before = skill ? npc.character.skills[skill] : 0;
    if (paid && closingTerms.furniture.length && (npc.household.home === MANSION_TILE_ID || skill !== null)) applyNpcFurnitureDeltas(npc, closingTerms.npcFurniture(npc));
    if (paid && yard && skill) {
      npc.character.skills[skill] = clamp9(npc.character.skills[skill] + gain2);
      training.push({ id: npc.character.id, skill, gain: npc.character.skills[skill] - before });
    }
    if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
    if (npc.household.home !== MANSION_TILE_ID) continue;
    const effects3 = !paid || npc.household.room === null ? void 0 : terms.effectsByRoom.get(npc.household.room);
    const relationship = npc.character.relationshipToPlayer;
    if (effects3?.npcStress) npc.life.stress = clamp9(npc.life.stress + effects3.npcStress);
    if (effects3?.npcAffection) relationship.affection = clamp9(relationship.affection + effects3.npcAffection);
    const role = mansionResidentRole(npc.household);
    if (!isIntimateMansionRole(role)) continue;
    lustPoints += MANSION_CATALOG.lustPoints[role];
    if (paid) {
      const { obedience, fear, resentment } = terms.intimateNpcEffects;
      npc.household.obedience = clamp9(npc.household.obedience + obedience);
      relationship.fear = clamp9(relationship.fear + fear);
      relationship.resentment = clamp9(relationship.resentment + resentment);
    }
    if ((role === "concubine" || role === "wife") && relationship.affection >= MANSION_CATALOG.calibration.lightReliefAffectionMin) lightRoles++;
  }
  const effects2 = paid ? terms.paid : terms.plain;
  const closing = paid ? closingTerms.paid : closingTerms.plain;
  const needs = needsWeek(player.needs, player.character.emotions.stress, {
    week,
    lustPoints,
    lightRoles,
    tavernOperated,
    comfortShort: closing.comfortSupply < closingTerms.comfortNeed,
    stressRelief: closing.playerStressRelief,
    arousalRelief: closing.playerArousalRelief
  });
  player.needs = needs.needs;
  player.character.emotions.stress = needs.stress;
  if (paid && yard && player.needs.trainingSkill) {
    const skill = player.needs.trainingSkill, before = player.character.skills[skill];
    if (closingTerms.furniture.length) {
      for (const [index, key] of REQUIRED_SKILLS.entries()) {
        player.character.skills[key] = clamp9(player.character.skills[key] + closingTerms.playerFurnitureSkills[index] + (key === skill ? gain2 : 0));
      }
    } else {
      const next = clamp9(before + gain2);
      if (next !== before) player.character.skills[skill] = next;
    }
    training.push({ id: "player", skill, gain: player.character.skills[skill] - before });
  }
  return Object.freeze({
    comfortSupply: effects2.comfortSupply,
    comfortNeed: terms.comfortNeed,
    upkeepMilli: terms.upkeepMilli,
    upkeepPaid: paid,
    authority: effects2.authority,
    ...needs.report,
    training
  });
}

// packages/simulation/src/npc-secret-command.ts
var fail10 = (code, message) => ({ success: false, error: { code, message } });
var clamp10 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
function answerSecret(state, raw) {
  try {
    if (!hasWeeklyKeys(raw, ["type", "expectedRevision", "npcId", "answer"]))
      return fail10("INVALID_COMMAND", "Choose Accept, Punish or Use for a revealed secret.");
    const { npcId, answer, expectedRevision } = raw;
    if (typeof npcId !== "string" || answer !== "accept" && answer !== "punish" && answer !== "use")
      return fail10("INVALID_COMMAND", "Choose Accept, Punish or Use for a revealed secret.");
    if (expectedRevision !== state.city.revision) return fail10("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (state.city.phase !== "planning") return fail10("FORBIDDEN", "Read the report, then choose Plan next week.");
    const index = state.npcs.findIndex((npc2) => npc2.character.id === npcId);
    if (index < 0) return fail10("UNKNOWN_NPC", "Select a known NPC.");
    if (state.player.actions.pending?.npcId === npcId) return fail10("REFUSAL_OPEN", "Answer the pending refusal first.");
    if (sceneOpen(state, npcId)) return { success: false, error: SCENE_OPEN };
    const secret = state.npcs[index].secret;
    if (!secret || !secret.revealed) return fail10("NO_SECRET", "This NPC has no revealed secret.");
    if (secret.answer !== null) return fail10("ALREADY_ANSWERED", "This secret has already been answered.");
    const effects2 = NPC_BONDS.secrets.answers[secret.id][answer];
    const money = (effects2.wages ?? 0) * P7B_TRIAL.wageMilli[0];
    if (money < 0 && !canSpendMoney(state.player.purse, -money)) return fail10("NO_MONEY", "Not enough Money.");
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc2) => structuredClone(npc2));
    const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
    npc.life.history.counters = { ...npc.life.history.counters };
    for (const [key, delta] of Object.entries(effects2)) {
      if (key === "wages") next.player.purse.moneyMilli = trialSafe(next.player.purse.moneyMilli + money);
      else if (key === "mind") npc.life.mind = clamp10(npc.life.mind + delta);
      else if (key === "obedience") npc.household.obedience = clamp10(npc.household.obedience + delta);
      else {
        const stat7 = key;
        relationship[stat7] = clamp10(relationship[stat7] + delta);
      }
    }
    npc.secret.answer = answer;
    const counter = "secret." + answer, counters = npc.life.history.counters;
    npc.life.history.counters = { ...counters, [counter]: trialSafe((counters[counter] ?? 0) + 1) };
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail10("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/npc-basics-command.ts
var fail11 = (code, message) => ({ success: false, error: { code, message } });
function setBasic(state, raw) {
  try {
    if (!hasWeeklyKeys(raw, ["type", "expectedRevision", "npcId", "piece", "on"]))
      return fail11("INVALID_COMMAND", "Choose rags, bra or panties, on or off.");
    const { npcId, piece, on, expectedRevision } = raw;
    if (typeof npcId !== "string" || !BASIC_PIECES.includes(piece) || typeof on !== "boolean")
      return fail11("INVALID_COMMAND", "Choose rags, bra or panties, on or off.");
    if (expectedRevision !== state.city.revision) return fail11("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (state.city.phase !== "planning") return fail11("FORBIDDEN", "Read the report, then choose Plan next week.");
    const index = state.npcs.findIndex((npc) => npc.character.id === npcId);
    if (index < 0) return fail11("UNKNOWN_NPC", "Select a known NPC.");
    if (state.player.actions.pending?.npcId === npcId) return fail11("REFUSAL_OPEN", "Answer the pending refusal first.");
    if (sceneOpen(state, npcId)) return { success: false, error: SCENE_OPEN };
    if (state.npcs[index].condition.basics[piece] === on) return fail11("NO_CHANGE", on ? "She already wears it." : "She already goes without it.");
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    next.npcs[index].condition.basics[piece] = on;
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail11("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/npc-gift-command.ts
var GIFT_COMMAND_TYPES = ["BUY_DRUG", "BUY_SHELF", "GIVE_ITEM"];
var FIELDS2 = { BUY_DRUG: ["tileId", "defId"], BUY_SHELF: ["tileId", "offerIndex"], GIVE_ITEM: ["itemId", "npcId"] };
var POTIONS = { "lust-potion": "lust", "love-potion": "love", "berserker-potion": "berserker", "mindbreak-potion": "mindbreak" };
var refuse3 = (code, message) => ({ code, message });
var FAILED2 = refuse3("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
var own2 = (values, key) => typeof key === "string" && Object.hasOwn(values, key);
var clamp11 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
function hasRoom(items, defId) {
  const { category } = ITEM_CATALOG[defId];
  return category === "material" ? (items.materials[defId] ?? 0) < ITEM_TRIAL.stackCap : category === "consumable" ? items.consumables.length < ITEM_TRIAL.consumableCap : items.inventory.length < ITEM_TRIAL.inventoryCap;
}
function buyRefusal2(state, raw) {
  const { items, stocksMilli: { herbs } } = state.city.society, { always, hospital, lipsticks } = NPC_CONDITION.drugStore;
  const shop = openShops(state).find((row) => row.id === raw.tileId && herbs >= row.herbsMilli && (raw.type === "BUY_DRUG" || row.typeId === "drug-store"));
  const offer = raw.type === "BUY_SHELF" ? Number.isSafeInteger(raw.offerIndex) ? items.drugShelf[raw.offerIndex] : void 0 : [...always, ...lipsticks].includes(raw.defId) ? { defId: raw.defId, priceMilli: ITEM_CATALOG[raw.defId].basePriceMilli } : void 0;
  if (!offer) return refuse3("ITEM_UNKNOWN", "This item is no longer available.");
  if (!shop) return refuse3("NO_SHOP", "This shop is not operating.");
  if (shop.typeId === "hospital" && !hospital.includes(offer.defId)) return refuse3("ITEM_UNKNOWN", "The Hospital does not sell this.");
  if (!canSpendMoney(state.player.purse, offer.priceMilli)) return refuse3("NOT_ENOUGH_MONEY", "Not enough Money.");
  if (!hasRoom(items, offer.defId)) return refuse3("INVENTORY_FULL", "There is no room in the inventory.");
  return ITEM_CATALOG[offer.defId].category === "material" ? null : countable(items.nextItemId + 1);
}
function giveRefusal(state, raw) {
  const { week } = state.city.world, { condition, character } = state.npcs.find((row) => row.character.id === raw.npcId) ?? {};
  if (!condition || !character) return refuse3("UNKNOWN_NPC", "Select a known NPC.");
  if (state.player.actions.pending?.npcId === raw.npcId) return refuse3("REFUSAL_OPEN", "Answer the pending refusal first.");
  if (sceneOpen(state, character.id)) return SCENE_OPEN;
  const defId = state.city.society.items.consumables.find((item) => item.id === raw.itemId)?.defId;
  const potion = own2(POTIONS, defId) ? POTIONS[defId] : null, book = own2(NPC_CONDITION.books, defId);
  if (!potion && !book) return refuse3("ITEM_UNKNOWN", "This item is no longer available.");
  if (defId === "magic-book" !== Object.hasOwn(raw, "skill") || defId === "magic-book" && !own2(character.skills, raw.skill))
    return refuse3("INVALID_COMMAND", "Choose a skill only for the Magic Book.");
  if (book) {
    if (condition.bookWeek === week) return refuse3("BOOK_USED", "She already read a book this week.");
    return defId === "magic-book" && character.skills[raw.skill] >= 100 ? refuse3("NO_NEED", "She cannot learn more of this skill.") : null;
  }
  if (potion === "berserker" && condition.berserkUntil !== null) return refuse3("STILL_ACTIVE", "The last Berserker Potion still works.");
  if (condition.doses[potion] === week) return refuse3("DOSE_USED", "She already drank this potion this week.");
  if (potion === "mindbreak" && !canForce(state.npcs.find((row) => row.character.id === raw.npcId))) return refuse3("LIFELONG", "She serves you by choice. She will not drink this.");
  return potion === "berserker" ? countable(week + (NPC_CONDITION.potions["berserker-potion"].weeks - 1)) : null;
}
function giftAvailability(state, command) {
  const raw = plainFields(command);
  try {
    if (state.city.society.crisis.stage === "fallen") return refuse3("CITY_FALLEN", "The city has fallen. Start a New Game.");
    const type = raw?.type;
    if (!own2(FIELDS2, type) || !hasWeeklyKeys(raw, ["type", "expectedRevision", ...FIELDS2[type], ...type === "GIVE_ITEM" && Object.hasOwn(raw, "skill") ? ["skill"] : []]))
      return refuse3("INVALID_COMMAND", "Choose the item and the shop or the person.");
    if (raw.expectedRevision !== state.city.revision) return refuse3("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (state.city.phase !== "planning") return refuse3("FORBIDDEN", "Read the report, then choose Plan next week.");
    return (type === "GIVE_ITEM" ? giveRefusal(state, raw) : buyRefusal2(state, raw)) ?? countable(state.city.revision + 1);
  } catch {
    return FAILED2;
  }
}
function drink(npc, kind3, week) {
  const rules2 = NPC_CONDITION.potions, { life, condition } = npc, relationship = npc.character.relationshipToPlayer;
  condition.doses[kind3] = week;
  if (kind3 === "lust") {
    life.arousal = clamp11(life.arousal + rules2["lust-potion"].arousal);
    life.lust = clamp11(life.lust + rules2["lust-potion"].lust);
  } else if (kind3 === "love") {
    condition.loveGain = Math.min(rules2["love-potion"].affection, Math.floor(100 - relationship.affection));
    relationship.affection += condition.loveGain;
  } else if (kind3 === "berserker") condition.berserkUntil = trialSafe(week + (rules2["berserker-potion"].weeks - 1));
  else {
    const effect = rules2["mindbreak-potion"];
    npc.household.obedience = clamp11(npc.household.obedience + effect.obedience);
    life.mind = clamp11(life.mind + effect.mind);
    relationship.trust = clamp11(relationship.trust + effect.trust);
    relationship.resentment = clamp11(relationship.resentment + effect.resentment);
    life.stress = clamp11(life.stress + effect.stress);
  }
}
function read(npc, defId, skill, week) {
  const rules2 = NPC_CONDITION.books, { life, character } = npc;
  npc.condition.bookWeek = week;
  if (defId === "magic-book") character.skills[skill] = Math.min(100, character.skills[skill] + rules2["magic-book"].skill);
  else {
    if (life.mind < NPC_BONDS.arcs.road.lightMax) life.stress = clamp11(life.stress + rules2.lightStress);
    if (defId === "lust-book") life.lust = clamp11(life.lust + rules2["lust-book"].lust);
    else life.mind = clamp11(life.mind + rules2["perverse-book"].mind);
    const { part, sexExp } = rules2[defId];
    addSexExp(life, part, sexExp);
  }
  addRecent(life, week, `Read the ${ITEM_CATALOG[defId].name}`);
}
function executeGiftCommand(state, input) {
  const raw = plainFields(input);
  const refusal2 = giftAvailability(state, raw);
  if (refusal2) return { success: false, error: refusal2 };
  try {
    const command = raw;
    const next = structuredClone(state), { items } = next.city.society, { week } = next.city.world;
    next.npcs = next.npcs.map((npc) => structuredClone(npc));
    if (command.type === "GIVE_ITEM") {
      const index = items.consumables.findIndex((item) => item.id === command.itemId), { defId } = items.consumables[index];
      const npc = next.npcs.find((row) => row.character.id === command.npcId);
      if (own2(POTIONS, defId)) drink(npc, POTIONS[defId], week);
      else read(npc, defId, command.skill, week);
      items.consumables.splice(index, 1);
    } else {
      const shelf = command.type === "BUY_SHELF", defId = shelf ? items.drugShelf[command.offerIndex].defId : command.defId, definition = ITEM_CATALOG[defId];
      next.player.purse.moneyMilli -= shelf ? items.drugShelf[command.offerIndex].priceMilli : definition.basePriceMilli;
      if (shelf) items.drugShelf.splice(command.offerIndex, 1);
      if (definition.category === "material") items.materials[defId] = (items.materials[defId] ?? 0) + 1;
      else {
        (isWearable(definition) ? items.inventory : items.consumables).push({ id: items.nextItemId, defId });
        items.nextItemId = trialSafe(items.nextItemId + 1);
      }
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return { success: false, error: FAILED2 };
}

// packages/simulation/src/npc-ntr-command.ts
var NTR_COMMAND_TYPES = ["NTR_CHOOSE", "NTR_CONFRONT", "NTR_BOUNDARY", "NTR_LET_GO"];
var fail12 = (code, message) => ({ success: false, error: { code, message } });
var pending = () => fail12("PENDING", "Answer the pending refusal or notice first.");
function executeNtrCommand(state, raw) {
  const type = raw.type;
  const fields6 = type === "NTR_CHOOSE" ? ["choice"] : type === "NTR_CONFRONT" ? ["confrontationId", "answer"] : type === "NTR_BOUNDARY" ? ["laneId", "kind", "allowed"] : [];
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", "npcId", ...fields6]) || typeof raw.npcId !== "string" || type === "NTR_CHOOSE" && raw.choice !== "intervene" && raw.choice !== "peek" || type === "NTR_CONFRONT" && (typeof raw.confrontationId !== "string" || raw.answer !== "plead" && raw.answer !== "allow") || type === "NTR_BOUNDARY" && (typeof raw.laneId !== "string" || raw.kind !== "harassment" && raw.kind !== "encounter" || typeof raw.allowed !== "boolean"))
    return fail12("INVALID_COMMAND", "Choose a supported NTR command and its fields.");
  if (raw.expectedRevision !== state.city.revision) return fail12("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
  if (state.city.phase !== "planning") return fail12("FORBIDDEN", "Read the report, then choose Plan next week.");
  const index = state.npcs.findIndex((npc) => npc.character.id === raw.npcId);
  if (index < 0) return fail12("UNKNOWN_NPC", "Select a known NPC.");
  const source = state.npcs[index], ntr = source.ntr;
  if (sceneOpen(state, source.character.id)) return { success: false, error: SCENE_OPEN };
  if (type === "NTR_LET_GO") {
    if (ntr.letGo) return fail12("ALREADY_LET_GO", "She has already been let go.");
    if (state.player.actions.pending?.npcId === raw.npcId) return pending();
    if (npcLevel(ntr).tier !== "corrupted") return fail12("NOT_CORRUPTED", "Let her go is available only at Corrupted.");
  } else {
    if (ntr.letGo) return fail12("LET_GO", "She is no longer your partner.");
    if (type === "NTR_CHOOSE") {
      if (state.player.actions.pending) return fail12("REFUSAL_OPEN", "Answer the pending refusal first.");
      if (!ntr.planned || ntr.planned.week !== state.player.actions.week) return fail12("NO_EVENT", "There is no warned event.");
      if (ntr.choice !== null) return fail12("ALREADY_CHOSEN", "This event already has a choice.");
      if (actionPointsLeft(state) === 0) return fail12("NO_ACTION_POINTS", "No action points remain this week.");
    }
    if ((type === "NTR_BOUNDARY" || type === "NTR_CONFRONT" && raw.answer === "allow") && (state.player.actions.pending || source.household.notice !== null)) return pending();
    if (type === "NTR_CONFRONT" && !ntr.confrontations.some((card) => card.id === raw.confrontationId))
      return fail12("NO_CONFRONTATION", "Select an unanswered confrontation.");
    if (type === "NTR_BOUNDARY" && !ntr.lanes.some((lane) => lane.id === raw.laneId))
      return fail12("UNKNOWN_LANE", "Select a known lane.");
  }
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map((npc2) => structuredClone(npc2));
    const npc = next.npcs[index], owned = npc.ntr;
    const allow = (laneId, kind3, allowed) => {
      owned.boundaries[laneId] = { ...owned.boundaries[laneId] ?? { harassment: false, encounter: false }, [kind3]: allowed };
    };
    if (type === "NTR_CHOOSE") {
      owned.choice = raw.choice;
      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: "ntrChoose", npcId: npc.character.id, outcome: "done" });
    } else if (type === "NTR_CONFRONT") {
      const card = owned.confrontations.find((row) => row.id === raw.confrontationId);
      if (raw.answer === "allow") allow(card.laneId, card.kind, true);
      else {
        const lane = owned.lanes.find((row) => row.id === card.laneId);
        lane.live = Math.max(lane.core, lane.live - NPC_NTR.pleas[Math.min(owned.pleas, NPC_NTR.pleas.length - 1)]);
        owned.pleas = trialSafe(owned.pleas + 1);
      }
      owned.confrontations = owned.confrontations.filter((row) => row.id !== card.id);
    } else if (type === "NTR_BOUNDARY") allow(raw.laneId, raw.kind, raw.allowed);
    else {
      owned.letGo = true;
      owned.choice = null;
      owned.confrontations = [];
      if (npc.household.notice === "request") npc.household.notice = null;
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail12("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/npc-arcs-week.ts
var byId2 = (a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0;
function runArcStep(session, input) {
  const arcs = [], road2 = session.player.road;
  const beforeRoad = road2.trait?.road, beforeTier = road2.trait?.tier;
  for (const npc of [...session.npcs].sort(byId2)) {
    if (npc.ntr.letGo) continue;
    const gate = nextGate(npc, input.week);
    if (!gate || gate.weeksLeft > 0 || !gate.any.some(([key, minimum]) => (key === "obedience" ? npc.household.obedience : npc.character.relationshipToPlayer[key]) >= minimum)) continue;
    const candidateRoad = arcRoad(npc);
    if (gate.road && (candidateRoad === null || npc.arc.stage >= 4 && candidateRoad !== npc.arc.road)) continue;
    npc.arc.stage = npc.arc.stage + 1;
    npc.arc.stageWeek = input.week;
    if (gate.road) npc.arc.road = candidateRoad;
    arcs.push({ npcId: npc.character.id, stage: npc.arc.stage, road: npc.arc.road });
    if (npc.arc.stage === 5 && npc.arc.road !== null) {
      const completed = npc.arc.road;
      road2[completed] = trialSafe(road2[completed] + 1);
      road2.trait = { road: completed, tier: Math.min(NPC_BONDS.lordTraits.tierMax, road2[completed]) };
    }
  }
  const trait = road2.trait && (road2.trait.road !== beforeRoad || road2.trait.tier !== beforeTier) ? { ...road2.trait } : void 0;
  return { arcs, trait };
}
function runSecretStep(session, input) {
  const revealed = [], rules2 = NPC_BONDS.secrets;
  for (const npc of [...session.npcs].sort(byId2)) {
    const secret = npc.secret;
    if (!secret || secret.revealed || secret.answer !== null) continue;
    const age = input.week - secret.sinceWeek;
    if (age < rules2.revealWeeks) {
      if (age < rules2.skill.fromWeek || npc.character.relationshipToPlayer.trust < rules2.skill.trustMin) continue;
      const chance2 = session.player.character.skills.negotiation / rules2.skill.divisor;
      if (chance2 <= 0 || npcLifeRandom(input.seed, `secret-reveal:${input.week}:${npc.character.id}`)() * 100 >= chance2) continue;
    }
    secret.revealed = true;
    revealed.push(npc.character.id);
  }
  return revealed;
}

// packages/simulation/src/npc-wander-week.ts
function runWanderWeek(session, { week }) {
  const closed = session.player.actions.week, state = session.player.wander;
  const lines = [], kept = [];
  state.meeting = null;
  for (const row of [...state.known].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)) {
    const name2 = wanderNpc(session.city.world.worldMetadata.worldSeed, row).npc.character.name;
    const line = (kind3) => lines.push({
      line: kind3,
      text: WANDER_TEXT[kind3].replaceAll("{name}", name2).replaceAll("{husband}", row.husband.name)
    });
    const card = row.card;
    if (card) {
      row.card = false;
      row.awayUntil = Math.min(Number.MAX_SAFE_INTEGER, closed + NPC_WANDER.husband.backOff.weeks);
      row.affection = Math.max(0, row.affection + NPC_WANDER.husband.backOff.affection);
      line("backedOff");
    }
    if (session.player.prints.some((print) => print.from === row.id && print.untilWeek >= closed))
      row.suspicion = Math.min(100, row.suspicion + NPC_WANDER.suspicion.print);
    const met2 = session.player.actions.entries.some((entry) => entry.npcId === row.id && (entry.action === "visit" || entry.action === "persuade"));
    if (!met2) row.suspicion = Math.max(0, row.suspicion + NPC_WANDER.suspicion.quietWeek);
    if (row.suspicion >= NPC_WANDER.suspicion.cardAt) {
      if (!card) {
        row.card = true;
        line("husband");
      }
    } else if (row.suspicion >= NPC_WANDER.suspicion.warnAt) {
      if (!row.warned) {
        row.warned = true;
        line("warned");
      }
    } else row.warned = false;
    if (met2) row.lastMetWeek = closed;
    else if (card || row.awayUntil !== null && row.awayUntil >= closed) row.lastMetWeek++;
    if (row.awayUntil !== null && row.awayUntil < week) row.awayUntil = null;
    if (row.lipstick && row.lipstick.untilWeek < week) row.lipstick = null;
    if (closed - row.lastMetWeek >= NPC_WANDER.leaveAfterWeeks) line("left");
    else kept.push(row);
  }
  state.known = state.known.filter((row) => kept.includes(row));
  return lines;
}

// packages/simulation/src/npc-interaction-week.ts
function runInteractionWeek(session, input) {
  const wander = runWanderWeek(session, input);
  const darkTier = lordTraitTier(session, "dark"), lightTier = lordTraitTier(session, "light");
  acceptPendingRefusal(session);
  const actions = [];
  const recovered = [], expired = [];
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const attention = /* @__PURE__ */ new Map();
  const letGo = new Set(ordered.filter((npc) => npc.ntr.letGo).map((npc) => npc.character.id));
  for (const { npcId, action: action2, outcome: outcome2 } of session.player.actions.entries) {
    if (npcId !== null && !letGo.has(npcId) && (outcome2 === "done" || outcome2 === "forced") && ["talk", "gift", "date", "intimacy", "praise", "request"].includes(action2))
      attention.set(npcId, (attention.get(npcId) ?? 0) + 1);
  }
  for (const { npcId, action: action2, outcome: outcome2 } of session.player.actions.entries) {
    if (npcId !== null && !["training", "ntrChoose", "bathe", "sceneFollow", "goOut", "visit", "persuade"].includes(action2)) actions.push({ npcId, action: action2, outcome: outcome2 });
  }
  if (darkTier > 0) for (const npc of ordered) {
    if (npc.household.status === "slave") npc.household.obedience = Math.min(100, Math.max(
      0,
      Math.trunc(npc.household.obedience + NPC_BONDS.lordTraits.dark.slaveObedience * darkTier)
    ));
  }
  for (const npc of ordered) {
    if (!npc.interaction.orderedRest) continue;
    const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [["lazy", NPC_INTERACTION.traits.lazy.restMultiplier]]);
    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
      npc.life.working = true;
      recordNpcLifeEvent(npc.life, input.week, "recovered");
      recovered.push(npc.character.id);
    }
    npc.interaction.orderedRest = false;
  }
  const attentionTotal = [...attention.values()].reduce((sum2, count16) => sum2 + count16, 0);
  for (const npc of ordered) {
    if (npc.ntr.letGo || npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;
    const own3 = attention.get(npc.character.id) ?? 0, others = attentionTotal - own3;
    const rivalAttention = session.bonds.some((bond) => bond.rivalry >= NPC_BONDS.bonds.jealousyRival.rivalryMin && (bond.a === npc.character.id && attention.has(bond.b) || bond.b === npc.character.id && attention.has(bond.a)));
    const base = Math.min(NPC_INTERACTION.jealousy.weeklyCap, NPC_INTERACTION.jealousy.perAction * others + (rivalAttention ? NPC_BONDS.bonds.jealousyRival.add : 0));
    const delta = others > 0 ? interactionDelta(npc, base / (own3 > 0 ? 2 : 1), [["jealous", NPC_INTERACTION.traits.jealous.gainMultiplier]]) : -NPC_INTERACTION.jealousy.decay;
    const current = npc.character.emotions.jealousy;
    const next = others > 0 && darkTier > 0 ? interactionStat(npc, npc.character.emotions.jealousy, base / (own3 > 0 ? 2 : 1), [["jealous", NPC_INTERACTION.traits.jealous.gainMultiplier]], 100 + NPC_BONDS.lordTraits.dark.jealousyPerTierPercent * darkTier) : Math.min(100, Math.max(0, Math.trunc(current + delta)));
    npc.character.emotions.jealousy = next > current && !npc.ntr.letGo && onRoute(session, npc) && npcLevel(npc.ntr).tier === "willing" ? current + Math.trunc((next - current) * NPC_NTR.tierBehaviour.willing.jealousyPercent / 100) : next;
  }
  for (const npc of ordered) {
    if (npc.ntr.letGo) continue;
    npc.interaction.weeksNeglected = attention.has(npc.character.id) ? 0 : lightTier >= NPC_BONDS.lordTraits.light.slowNeglectAtTier && input.week % 2 !== 0 ? npc.interaction.weeksNeglected : trialSafe(npc.interaction.weeksNeglected + 1);
  }
  for (const npc of ordered) {
    if (npc.household.notice !== "request") continue;
    if (npc.ntr.letGo) {
      npc.household.notice = null;
      continue;
    }
    const delta = interactionDelta(npc, NPC_INTERACTION.requests.expireAffection, [["impatient", NPC_INTERACTION.traits.impatient.requestMultiplier]]);
    npc.character.relationshipToPlayer.affection = Math.min(100, Math.max(0, Math.trunc(npc.character.relationshipToPlayer.affection + delta)));
    npc.character.emotions.sadness = Math.min(100, Math.max(0, Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal)));
    npc.household.notice = null;
    expired.push(npc.character.id);
  }
  runNpcDrives(session);
  const { requests, unasked } = runIntentStep(session, input);
  for (const npc of ordered) {
    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
      npc.life.working = true;
      recordNpcLifeEvent(npc.life, input.week, "recovered");
      recovered.push(npc.character.id);
    }
  }
  const bonds = runBondStep(session, input);
  const { arcs, trait } = runArcStep(session, input);
  const secrets = runSecretStep(session, input);
  const tally = { cityGain: 0, harassed: /* @__PURE__ */ new Map(), encounters: /* @__PURE__ */ new Set() };
  const ntrLines = runNtrStep(session, input, tally);
  const body = runBodyStep(session, { ...input, attended: new Set(attention.keys()) }, tally);
  for (const npc of ordered) {
    const notice = npc.interaction.noticed;
    if (notice) body.push({ npcId: npc.character.id, line: "tsundere", text: LIPSTICK_TEXT[notice].replaceAll("{name}", npc.character.name) });
    npc.interaction.noticed = null;
  }
  session.player.prints = session.player.prints.filter((row) => row.untilWeek >= input.week);
  const cancelled = /* @__PURE__ */ new Set();
  for (const npc of ordered) if (npc.ntr.planned) {
    clearNtrPlanOutsideRoute(session, npc);
    if (!npc.ntr.planned) cancelled.add(npc.character.id);
  }
  const ntr = ntrLines?.filter((row) => row.line !== "warning" || !cancelled.has(row.npcId));
  for (const npc of ordered) npc.interaction.consentLocked = false;
  session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
  if (!wander.length && !actions.length && !requests.length && !expired.length && !unasked.length && !bonds.length && !arcs.length && !trait && !secrets.length && !ntr?.length && !body.length) return { session, report: void 0, recovered };
  const report = {
    actions,
    requests,
    expired,
    ...wander.length ? { wander } : {},
    ...unasked.length ? { unasked } : {},
    ...bonds.length ? { bonds } : {},
    ...arcs.length ? { arcs } : {},
    ...trait ? { trait } : {},
    ...secrets.length ? { secrets } : {},
    ...ntr?.length ? { ntr } : {},
    ...body.length ? { body } : {}
  };
  for (const row of actions) Object.freeze(row);
  Object.freeze(actions);
  Object.freeze(report.requests);
  Object.freeze(report.expired);
  if (report.wander) {
    for (const row of report.wander) Object.freeze(row);
    Object.freeze(report.wander);
  }
  if (report.unasked) Object.freeze(report.unasked);
  if (report.bonds) {
    for (const row of report.bonds) Object.freeze(row);
    Object.freeze(report.bonds);
  }
  if (report.arcs) {
    for (const row of report.arcs) Object.freeze(row);
    Object.freeze(report.arcs);
  }
  if (report.trait) Object.freeze(report.trait);
  if (report.secrets) Object.freeze(report.secrets);
  if (report.ntr) {
    for (const row of report.ntr) Object.freeze(row);
    Object.freeze(report.ntr);
  }
  if (report.body) {
    for (const row of report.body) Object.freeze(row);
    Object.freeze(report.body);
  }
  Object.freeze(report);
  return { session, report, recovered };
}

// packages/simulation/src/npc-wander-command.ts
var WANDER_COMMAND_TYPES = ["GO_OUT", "ANSWER_MEETING", "VISIT", "ANSWER_HUSBAND", "PERSUADE"];
var FIELDS3 = {
  GO_OUT: ["place"],
  ANSWER_MEETING: ["choice"],
  VISIT: ["id", "action"],
  ANSWER_HUSBAND: ["id", "choice"],
  PERSUADE: ["id", "homeTileId"]
};
var clamp12 = (value) => Math.min(100, Math.max(0, Math.trunc(value)));
var fail13 = (code, message) => ({ success: false, error: { code, message } });
var error = (code, week) => ({ code, message: WANDER_TEXT.errors[code].replaceAll("{week}", String(week)) });
function planning(state, point = true) {
  if (state.city.phase !== "planning") return { code: "FORBIDDEN", message: "Read the report, then choose Plan next week." };
  if (state.player.actions.week !== state.city.world.week) return { code: "STALE_COMMAND", message: ACQUISITION_MESSAGES.STALE_COMMAND };
  if (point && state.player.actions.pending) return error("REFUSAL_OPEN");
  return point && actionPointsLeft(state) <= 0 ? error("NO_ACTION_POINTS") : null;
}
function goOutAvailability(state, place) {
  return planning(state) ?? (!placeOpen(state.city, place) ? error("NO_PLACE") : state.player.wander.meeting ? error("MEETING_OPEN") : null);
}
function meetingAvailability(state) {
  return planning(state, false) ?? (!state.player.wander.meeting ? error("NO_MEETING") : null);
}
function held(state, id4) {
  const items = state.city.society.items;
  return [...items.inventory, ...items.consumables, ...items.storage.map((row) => row.item)].find((item) => item.id === id4);
}
function visitAvailability(state, id4, action2, itemId, part) {
  const base = planning(state);
  if (base) return base;
  const row = state.player.wander.known.find((row2) => row2.id === id4), week = state.city.world.week;
  if (!row) return error("UNKNOWN_WOMAN");
  if (row.card) return error("HUSBAND_CARD");
  if (row.awayUntil !== null && row.awayUntil >= week) return error("STAY_AWAY", row.awayUntil);
  if (visitsLeft(state, id4) === 0) return error("VISITS_USED");
  if (action2 === "gift" && !held(state, itemId)) return error("NO_ITEM");
  if (action2 === "date" && !placeOpen(state.city, "tavern")) return error("NO_TAVERN");
  if (action2 === "intimacy" && row.affection <= NPC_WANDER.intimacyAbove)
    return { ...error("INTIMACY_EARLY"), code: "TOO_EARLY" };
  if (action2 === "intimacy" && (typeof part !== "string" || !Object.hasOwn(NPC_INTERACTION.actions.intimacy.mindByPart, part)))
    return error("BAD_PART");
  return null;
}
function husbandAvailability(state, id4, choice) {
  const base = planning(state, false);
  if (base) return base;
  const row = state.player.wander.known.find((row2) => row2.id === id4);
  if (!row?.card) return error("NO_HUSBAND_CARD");
  return choice === "pay" && !canSpendMoney(state.player.purse, husbandPriceMilli(row)) ? error("NOT_ENOUGH_MONEY") : null;
}
function persuadeAvailability(state, id4, home) {
  const base = visitAvailability(state, id4, "persuade");
  if (base) return base;
  const row = state.player.wander.known.find((row2) => row2.id === id4);
  if (row.affection <= NPC_WANDER.persuade.above) return { ...error("PERSUADE_EARLY"), code: "TOO_EARLY" };
  if (row.askFrom !== null && state.city.world.week < row.askFrom) return error("ASK_LATER", row.askFrom);
  const check = recruitCheck(state, home, 0);
  return "error" in check ? { code: check.error, message: ACQUISITION_MESSAGES[check.error] } : null;
}
function meeting(state, place, seq) {
  const { week, worldMetadata: { worldSeed: seed } } = state.city.world;
  const random = npcLifeRandom(seed, `outing:${week}:${seq}`);
  if (random() >= meetPercent(state, place) / 100) return null;
  const classes3 = state.city.society.classes;
  const population = {
    free: classes3.free,
    makers: classes3.makers.common + classes3.makers.elite,
    merchants: classes3.merchants.common + classes3.merchants.elite,
    luminaries: classes3.luminaries.common + classes3.luminaries.elite,
    bound: Object.values(classes3.bound).reduce((sum2, value) => sum2 + value, 0)
  };
  const weights = NPC_WANDER.places[place].classWeights;
  const keys2 = Object.keys(weights);
  let roll = random() * keys2.reduce((sum2, key) => sum2 + weights[key] * population[key], 0);
  const socialClass = keys2.find((key) => (roll -= weights[key] * population[key]) < 0) ?? "free";
  const likes = random() < NPC_WANDER.places[place].giftsPercent / 100 ? "gifts" : "company";
  const names = NPC_NTR.regulars.names.filter((name3) => !state.player.wander.known.some((row) => row.husband.name === name3));
  const name2 = names[Math.floor(random() * names.length)], [min2, max] = NPC_WANDER.start.affection;
  const affection = min2 + Math.floor(random() * (max - min2 + 1));
  const used = /* @__PURE__ */ new Set([
    ...state.npcs.map((npc) => npc.character.name),
    ...state.player.wander.known.map((row) => wanderNpc(seed, row).npc.character.name),
    ...state.city.society.acquisition.departures.map((row) => row.name)
  ]);
  let nameSalt = 0;
  while (nameSalt <= ACQUISITION_NAME_SALT_MAX && used.has(cityNpcName(seed, week, seq, nameSalt))) nameSalt++;
  if (nameSalt > ACQUISITION_NAME_SALT_MAX) throw Error("City name salt exhausted.");
  return {
    id: `npc_w${week}_city_${seq}`,
    place,
    nameSalt,
    husband: { name: name2, socialClass },
    likes,
    affection,
    trust: NPC_WANDER.start.trust,
    suspicion: 0,
    lastMetWeek: week,
    awayUntil: null,
    askFrom: null,
    payments: 0,
    warned: false,
    card: false,
    intimacy: {},
    lipstick: null
  };
}
function visit(state, row, action2, itemId, part, seq) {
  const { worldSeed: seed } = state.city.world.worldMetadata, week = state.city.world.week;
  const { npc } = wanderNpc(seed, row), rules2 = NPC_INTERACTION;
  const agreed = action2 !== "date" && action2 !== "intimacy" || npcLifeRandom(seed, `visit:${week}:${seq}`)() * 100 < visitChance(state, row, action2).percent;
  row.suspicion = clamp12(row.suspicion + NPC_WANDER.suspicion[action2]);
  row.lastMetWeek = week;
  if (!agreed) return false;
  if (action2 === "talk") {
    const effects2 = [["tenderness", rules2.traits.tenderness.kindMultiplier], ["greedy", rules2.traits.greedy.talkMultiplier]];
    row.affection = clamp12(row.affection + interactionDelta(npc, NPC_WANDER.talk.affection, effects2));
    row.trust = clamp12(row.trust + interactionDelta(npc, NPC_WANDER.talk.trust, effects2));
  } else if (action2 === "gift") {
    const item = held(state, itemId), items = state.city.society.items, definition = ITEM_CATALOG[item.defId];
    const delta = interactionDelta(
      npc,
      rules2.actions.gift.affectionByRarity[definition.rarity],
      [["greedy", rules2.traits.greedy.giftMultiplier]]
    );
    row.affection = clamp12(row.affection + delta + (row.likes === "gifts" ? NPC_WANDER.likeBonus : 0));
    const colour = item.defId.replace("-lipstick", "");
    if (Object.hasOwn(NPC_LIPSTICK.colours, colour)) {
      row.lipstick = {
        colour,
        untilWeek: Math.min(Number.MAX_SAFE_INTEGER, week + (colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1)
      };
    }
    items.inventory = items.inventory.filter((item2) => item2.id !== itemId);
    items.consumables = items.consumables.filter((item2) => item2.id !== itemId);
    items.storage = items.storage.filter((item2) => item2.item.id !== itemId);
  } else {
    if (action2 === "date") {
      const hobby = npc.life.hobbies.includes(rules2.actions.date.hobbyMatch.tavern) ? rules2.actions.date.hobbyMultiplier : 1;
      const delta = interactionDelta(npc, rules2.actions.date.affection * hobby, [["roleplay", rules2.traits.roleplay.dateMultiplier]]);
      row.affection = clamp12(row.affection + delta + (row.likes === "company" ? NPC_WANDER.likeBonus : 0));
    } else {
      row.intimacy[part] = trialSafe((row.intimacy[part] ?? 0) + 1);
      state.player.needs.arousal = clamp12(state.player.needs.arousal + rules2.actions.intimacy.playerArousal);
    }
    if (row.lipstick && row.lipstick.untilWeek >= week) {
      const { colour } = row.lipstick, regions = NPC_LIPSTICK.regions[action2];
      const draw = npcLifeRandom(seed, `print:${week}:${seq}`)();
      state.player.prints = leavePrint(state.player.prints, {
        from: row.id,
        name: npc.character.name,
        colour,
        region: regions[Math.floor(draw * regions.length)],
        untilWeek: Math.min(Number.MAX_SAFE_INTEGER, week + (colour === "peach" ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1)
      });
    }
  }
  return true;
}
function executeGoOut(state, raw) {
  const wander = state.player.wander;
  wander.meeting = meeting(state, raw.place, state.player.actions.entries.length);
  if (wander.meeting) wander.bonus = 0;
  else {
    if (wander.known.length < NPC_WANDER.knownMax) wander.bonus = Math.min(NPC_WANDER.bonusCap, wander.bonus + NPC_WANDER.emptyBonus);
    state.player.character.emotions.stress = clamp12(state.player.character.emotions.stress + NPC_WANDER.emptyStress);
  }
  return "done";
}
function executeMeeting(state, raw) {
  if (raw.choice === "introduce") state.player.wander.known.push(state.player.wander.meeting);
  state.player.wander.meeting = null;
  return "done";
}
function executeVisit(state, raw) {
  const row = state.player.wander.known.find((row2) => row2.id === raw.id);
  return visit(
    state,
    row,
    raw.action,
    raw.itemId,
    raw.part,
    state.player.actions.entries.length
  ) ? "done" : "refused";
}
function executeHusband(state, raw) {
  const row = state.player.wander.known.find((row2) => row2.id === raw.id);
  if (raw.choice === "pay") {
    state.player.purse.moneyMilli -= husbandPriceMilli(row);
    row.payments = trialSafe(row.payments + 1);
    row.suspicion = NPC_WANDER.husband.pay.suspicion;
  } else if (raw.choice === "threaten") {
    const rule = NPC_WANDER.husband.threaten;
    state.city.society.standing = Math.max(0, state.city.society.standing + rule.standing);
    row.trust = clamp12(row.trust + rule.trust);
    row.affection = clamp12(row.affection + rule.affection);
    row.suspicion = rule.suspicion;
  } else {
    row.affection = clamp12(row.affection + NPC_WANDER.husband.backOff.affection);
    row.awayUntil = Math.min(Number.MAX_SAFE_INTEGER, state.city.world.week + NPC_WANDER.husband.backOff.weeks - 1);
  }
  row.card = false;
  return "done";
}
function executePersuade(state, raw) {
  const row = state.player.wander.known.find((row2) => row2.id === raw.id);
  const { week, worldMetadata: { worldSeed: seed } } = state.city.world, seq = state.player.actions.entries.length;
  const agreed = npcLifeRandom(seed, `persuade:${week}:${seq}`)() * 100 < NPC_WANDER.persuade.percent;
  row.lastMetWeek = week;
  if (agreed) {
    const check = recruitCheck(state, raw.homeTileId, 0);
    if ("error" in check) throw Error("Recruitment changed.");
    const generated = joinNpc(state, row, raw.homeTileId, check.roomId);
    state.npcs.push(generated.npc);
    state.profiles.push(generated.profile);
    state.player.wander.known = state.player.wander.known.filter((woman) => woman !== row);
  } else {
    row.affection = clamp12(row.affection + NPC_WANDER.persuade.affection);
    row.suspicion = clamp12(row.suspicion + NPC_WANDER.persuade.suspicion);
    row.askFrom = Math.min(Number.MAX_SAFE_INTEGER, week + NPC_WANDER.persuade.waitWeeks);
  }
  return agreed ? "done" : "refused";
}
var EXECUTORS = {
  GO_OUT: executeGoOut,
  ANSWER_MEETING: executeMeeting,
  VISIT: executeVisit,
  ANSWER_HUSBAND: executeHusband,
  PERSUADE: executePersuade
};
function validFields(raw, type) {
  const optional2 = type === "VISIT" ? ["itemId", "part"].filter((key) => Object.hasOwn(raw, key)) : [];
  if (!hasWeeklyKeys(raw, ["type", "expectedRevision", ...FIELDS3[type], ...optional2])) return false;
  if (type === "GO_OUT") return ["market", "tavern", "streets"].includes(raw.place);
  if (type === "ANSWER_MEETING") return ["introduce", "walk"].includes(raw.choice);
  if (typeof raw.id !== "string") return false;
  if (type === "VISIT") return ["talk", "gift", "date", "intimacy"].includes(raw.action);
  if (type === "ANSWER_HUSBAND") return ["pay", "threaten", "backOff"].includes(raw.choice);
  return typeof raw.homeTileId === "string";
}
function commandRefusal(state, raw) {
  if (raw.type === "GO_OUT") return goOutAvailability(state, raw.place);
  if (raw.type === "VISIT") return visitAvailability(state, raw.id, raw.action, raw.itemId, raw.part);
  if (raw.type === "ANSWER_HUSBAND") return husbandAvailability(state, raw.id, raw.choice);
  if (raw.type === "PERSUADE") return persuadeAvailability(state, raw.id, raw.homeTileId);
  return meetingAvailability(state);
}
function executeWanderCommand(state, raw) {
  const type = raw.type;
  if (!WANDER_COMMAND_TYPES.includes(type) || !validFields(raw, type))
    return fail13("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  if (raw.expectedRevision !== state.city.revision) return fail13("STALE_COMMAND", ACQUISITION_MESSAGES.STALE_COMMAND);
  const blocked = commandRefusal(state, raw);
  if (blocked) return { success: false, error: blocked };
  if (type === "VISIT" && raw.action !== "intimacy" && Object.hasOwn(raw, "part"))
    return { success: false, error: error("BAD_PART") };
  if (type === "VISIT" && raw.action !== "gift" && Object.hasOwn(raw, "itemId"))
    return fail13("INVALID_COMMAND", "Choose a supported NPC action and its fields.");
  try {
    const next = structuredClone(state), seq = next.player.actions.entries.length;
    const outcome2 = EXECUTORS[type](next, raw);
    if (type === "GO_OUT" || type === "VISIT" || type === "PERSUADE") {
      next.player.actions.entries.push({
        seq,
        action: type === "GO_OUT" ? "goOut" : type === "VISIT" ? "visit" : "persuade",
        npcId: type === "GO_OUT" ? null : raw.id,
        outcome: outcome2
      });
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch {
  }
  return fail13("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/character-life-command.ts
var fail14 = (code, message) => ({ success: false, error: { code, message } });
function executeCharacterLifeCommand(session, command) {
  const live = isLiveCharacterLifeSessionState(session);
  if (live && session.city.society?.crisis.stage === "fallen") return fail14("CITY_FALLEN", "The city has fallen. Start a New Game.");
  const raw = plainFields(command), type = raw?.type;
  if (!raw || typeof type !== "string") return fail14("INVALID_COMMAND", "Command must contain plain data fields.");
  if (type === "ENACT_LAW" && Object.hasOwn(raw, "lobby")) raw.lobby = plainFields(raw.lobby);
  if (type === "LOAD_TRIAL") return fail14("INVALID_COMMAND", "Load an NPC world checkpoint through Continue or Import.");
  if (WANDER_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeWanderCommand(session, raw);
  }
  if (LIPSTICK_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeLipstickCommand(session, raw);
  }
  if (type === "ANSWER_SECRET" || type === "SET_BASIC") {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return type === "SET_BASIC" ? setBasic(session, raw) : answerSecret(session, raw);
  }
  if (type === "NPC_ACTION" || type === "ANSWER_REFUSAL") {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return type === "ANSWER_REFUSAL" ? answerRefusal(session, raw) : executeNpcInteractionCommand(session, raw);
  }
  if (CARE_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeCareCommand(session, type, raw);
  }
  if (GIFT_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeGiftCommand(session, raw);
  }
  if (NTR_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeNtrCommand(session, raw);
  }
  if (ITEM_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeItemCommand(session, raw);
  }
  if (PURSE_COMMAND_TYPES.includes(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executePurseCommand(session, type, raw);
  }
  if (MANSION_COMMAND_TYPES.includes(type) && !(type === "SET_TRAINING" && hasWeeklyKeys(raw, ["type", "expectedRevision", "target"]))) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeMansionCommand(session, type, raw);
  }
  if (isAcquisitionCommand(type)) {
    if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
    return executeAcquisitionCommand(session, type, raw);
  }
  const societyAction = ["ENACT_LAW", "REPEAL_LAW", "CHOOSE_CARD_OPTION", "EXTEND_WALL", "SET_TRAINING", "CLEAR", "SET_RESEARCH", "BUILD_DEEP_SHAFT"].includes(type) && live && !!session.city.society;
  if (!["BUILD", "REPLACE", "UPGRADE", "SET_WORKERS", "SET_ENABLED", "END_WEEK", "NEXT_WEEK", "ASSIGN_NPC", "UNASSIGN_NPC", "SET_POST_LEAD", "MOVE_NPC_HOME", "ANSWER_NOTICE"].includes(type) && !societyAction) {
    return fail14("UNSUPPORTED_ACTION", "This action is not supported in Character Life.");
  }
  if (!live) return fail14("INVALID_STATE", "World session is invalid; nothing was changed.");
  if (type === "ANSWER_NOTICE") return answerNotice(session, raw);
  if (session.city.phase === "planning" && raw.expectedRevision === session.city.revision) {
    const postFields = type === "ASSIGN_NPC" ? ["npcId", "tileId"] : type === "UNASSIGN_NPC" || type === "SET_POST_LEAD" ? ["npcId"] : type === "MOVE_NPC_HOME" ? ["npcId", "homeTileId", ...raw.homeTileId === "estate-1" ? ["roomId"] : []] : null;
    if (postFields && hasWeeklyKeys(raw, ["type", "expectedRevision", ...postFields]) && typeof raw.npcId === "string" && sceneOpen(session, raw.npcId))
      return { success: false, error: SCENE_OPEN };
    if (type === "REPLACE" && hasWeeklyKeys(raw, ["type", "expectedRevision", "tileId", "typeId"]) && session.npcs.some((npc) => sceneOpen(session, npc.character.id) && npc.postTileId !== null && npc.postTileId === raw.tileId)) return { success: false, error: SCENE_OPEN };
  }
  if (type === "REPLACE" && session.player.actions.pending && hasWeeklyKeys(raw, ["type", "expectedRevision", "tileId", "typeId"]) && raw.expectedRevision === session.city.revision && session.city.phase === "planning" && session.npcs.some((npc) => npc.character.id === session.player.actions.pending.npcId && npc.postTileId !== null && npc.postTileId === raw.tileId))
    return fail14("REFUSAL_OPEN", "Answer the pending refusal first.");
  if (type === "END_WEEK" && session.player.purse.robbery && Object.getOwnPropertyDescriptor(raw, "expectedRevision")?.value === session.city.revision) {
    return fail14("CARD_PENDING", session.city.society?.pendingCard ? "Answer the crisis first." : "Answer the robbery first.");
  }
  try {
    const closedScene = type === "END_WEEK" && session.city.phase === "planning" && !session.city.society?.pendingCard && !session.player.purse.robbery ? closeOpenScene(session) : { session, lines: [] };
    const wages = type === "END_WEEK" && session.city.phase === "planning" && !session.city.society?.pendingCard && !session.player.purse.robbery ? payNpcWages(settleLove(closedScene.session)) : void 0;
    const opening = wages?.session ?? closedScene.session;
    const world = { city: opening.city, outside: opening.outside, npcs: opening.npcs, bonds: opening.bonds };
    const terms = type === "END_WEEK" ? mansionTerms(world) : void 0;
    const mansion = terms ? { terms, stressPenalty: stressPenalty(opening.player.needs, opening.player.character.emotions.stress, opening.city.world.week) } : void 0;
    const context2 = type === "END_WEEK" ? buildItemWeekContext(opening) : void 0;
    const workedAt = context2?.workedAt;
    const worked = workedAt && new Set(workedAt.keys());
    const result = type === "ASSIGN_NPC" || type === "UNASSIGN_NPC" || type === "SET_POST_LEAD" || type === "MOVE_NPC_HOME" ? session.player.actions.pending ? executeWorldNpcCommand(world, raw, session.player.actions.pending.npcId) : executeWorldNpcCommand(world, raw) : type === "END_WEEK" ? applyWorldNpcCityCommand(
      world,
      raw,
      context2,
      levySatisfactionCost(
        opening.player.purse.levyPercent,
        donationGoldMilli(opening.player.purse.donatedThisWeekMilli, opening.city.society.difficulty)
      ),
      mansion
    ) : applyWorldNpcCityCommand(world, raw, void 0, 0, void 0);
    if (!result.success) return result;
    const next = {
      city: result.next.city,
      outside: result.next.outside,
      npcs: result.next.npcs,
      bonds: result.next.bonds,
      player: structuredClone(opening.player),
      profiles: structuredClone(session.profiles)
    };
    const posts = new Map(session.npcs.map((npc) => [npc.character.id, npc.postTileId]));
    for (const npc of next.npcs) {
      const previous = posts.get(npc.character.id);
      if (previous !== void 0 && previous !== npc.postTileId) {
        if (previous !== null) recordNpcLifeEvent(npc.life, next.city.world.week, "post-cleared", type === "END_WEEK");
        if (npc.postTileId !== null) recordNpcLifeEvent(npc.life, next.city.world.week, "post-assigned", type === "END_WEEK");
      }
    }
    let report = result.report;
    const lordHealthLoss = report?.crimeEvent?.lordHealthLoss ?? 0;
    if (type === "END_WEEK") {
      if (!report) throw Error("End Week did not produce a report.");
      const wifeSaved = report.crimeEvent?.wifeSaved;
      const health = next.player.character.health - lordHealthLoss;
      const householdOpening = wifeSaved ? session.npcs.filter((npc) => npc.character.id !== wifeSaved.id) : session.npcs;
      if (wifeSaved) {
        next.player.character.health = Math.min(100, health + MANSION_CATALOG.wifeSaveHealth);
        report.items.regen = 0;
        const index = next.npcs.findIndex((npc) => npc.character.id === wifeSaved.id);
        if (index < 0) throw Error("The Wife was absent from the roster.");
        next.npcs.splice(index, 1);
        dropNpcBonds(next, wifeSaved.id);
        next.profiles.splice(index, 1);
        settleDepartingEquipment(next, /* @__PURE__ */ new Set([wifeSaved.id]));
      } else if (health <= 0) {
        next.player.character.health = 0;
        next.city.society.crisis.stage = "fallen";
        next.city.society.crisis.fallCause = "wounds";
        next.city.society.pendingCard = null;
        report.items.regen = 0;
      } else {
        if (report.crimeEvent?.event?.outcome !== "killed") report.items.regen += (mansion?.paid ? mansion.terms.paid : mansion?.terms.plain)?.playerRegen ?? 0;
        next.player.character.health = Math.min(100, health + report.items.regen);
      }
      const lifeWeek = runNpcLifeWeek(next.npcs, { week: next.city.world.week, authority: next.city.society.order.authority, bonds: next.bonds, workedAt, neighbours: context2?.neighbours });
      next.npcs = lifeWeek.npcs;
      if (lifeWeek.report.exhausted.length || lifeWeek.report.recovered.length || lifeWeek.report.birthdays.length) {
        Object.freeze(lifeWeek.report.exhausted);
        Object.freeze(lifeWeek.report.recovered);
        Object.freeze(lifeWeek.report.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(lifeWeek.report) });
      }
      const { week, worldMetadata: { worldSeed } } = next.city.world;
      const householdWeek = runHouseholdWeek(next.npcs, { week, opening: householdOpening });
      next.npcs = householdWeek.npcs;
      if (householdWeek.leftIds.size) {
        for (const id4 of householdWeek.leftIds) dropNpcBonds(next, id4);
        next.profiles = next.profiles.filter((profile) => !householdWeek.leftIds.has(profile.id));
        settleDepartingEquipment(next, householdWeek.leftIds);
      }
      const promoted = settlePostLeads(next.npcs, next.city);
      if (promoted.length) report = Object.freeze({ ...report, newLeads: [...report.newLeads ?? [], ...promoted.map((npcId) => ({ npcId, tileId: next.npcs.find((npc) => npc.character.id === npcId).postTileId }))] });
      const interactionWeek = runInteractionWeek(next, { week, seed: worldSeed, worked, workedAt });
      if (interactionWeek.recovered.length) {
        const npcLife = {
          ...report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] },
          recovered: [.../* @__PURE__ */ new Set([...report.npcLife?.recovered ?? [], ...interactionWeek.recovered])].sort()
        };
        Object.freeze(npcLife.exhausted);
        Object.freeze(npcLife.recovered);
        Object.freeze(npcLife.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
      }
      if (interactionWeek.report) report = Object.freeze({ ...report, interactions: interactionWeek.report });
      if (householdWeek.returned.length) {
        const base = report.interactions ?? { actions: [], requests: [], expired: [] };
        const wander = [...base.wander ?? [], ...householdWeek.returned];
        for (const row of wander) Object.freeze(row);
        Object.freeze(wander);
        Object.freeze(base.actions);
        Object.freeze(base.requests);
        Object.freeze(base.expired);
        report = Object.freeze({ ...report, interactions: Object.freeze({ ...base, wander }) });
      }
      if (closedScene.lines.length) {
        const body = [...closedScene.lines, ...report.interactions?.body ?? []];
        for (const row of body) Object.freeze(row);
        Object.freeze(body);
        report = Object.freeze({ ...report, interactions: Object.freeze({ ...report.interactions ?? { actions: [], requests: [], expired: [] }, body }) });
      }
      const market = acquisitionWeekReport(worldSeed, session.city.society.acquisition, report.week);
      const { left, notices } = householdWeek.report;
      const { wagesPaidMilli, unpaid } = wages.report;
      if (wagesPaidMilli || unpaid.length || notices.length || left.length) {
        Object.freeze(left);
        Object.freeze(notices);
        Object.freeze(unpaid);
        const before = wagesPaidMilli ? Object.freeze({ ...report.before, gold: report.before.gold + wagesPaidMilli }) : report.before;
        report = Object.freeze({ ...report, before, household: Object.freeze({
          ...market ?? emptyHouseholdReport(),
          left,
          wagesPaidMilli,
          unpaid,
          notices
        }) });
        Object.freeze(report.household.bought);
        Object.freeze(report.household.sold);
        Object.freeze(report.household.released);
        Object.freeze(report.household.lotsToRivals);
      } else if (market) report = Object.freeze({ ...report, household: market });
      const rosterChanged = wifeSaved || householdWeek.leftIds.size > 0 || next.npcs.some((npc, index) => npc.household.role !== opening.npcs[index].household.role);
      const closingTerms = rosterChanged ? mansionTerms(next) : mansion?.terms;
      if (mansion) report = Object.freeze({ ...report, mansion: runMansionWeek(next.npcs, next.player, report.week, mansion, closingTerms) });
      const mansionRecovered = next.npcs.filter((npc) => !npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume).sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
      for (const npc of mansionRecovered) {
        npc.life.working = true;
        recordNpcLifeEvent(npc.life, week, "recovered");
      }
      if (mansionRecovered.length) {
        const npcLife = {
          ...report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] },
          recovered: [.../* @__PURE__ */ new Set([...report.npcLife?.recovered ?? [], ...mansionRecovered.map((npc) => npc.character.id)])].sort()
        };
        Object.freeze(npcLife.exhausted);
        Object.freeze(npcLife.recovered);
        Object.freeze(npcLife.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
      }
      const purse = runLevyWeek(next, report.taxMilli + report.goods.revenueMilli + (report.laws?.incomeMilli ?? 0));
      const robbery = runHomeRobberyCheck(next, report.week, mansion?.paid ? closingTerms?.paid : closingTerms?.plain);
      next.player.purse.donatedThisWeekMilli = 0;
      const after = purse.levyPaidMilli > 0 ? Object.freeze({ ...report.after, gold: report.after.gold - purse.levyPaidMilli }) : report.after;
      report = Object.freeze({ ...report, after, purse: robbery ? Object.freeze({ ...purse, robbery }) : purse });
      next.city.society.acquisition = drawAcquisition(
        worldSeed,
        week,
        next.city,
        next.npcs,
        wifeSaved ? { kind: "died", id: wifeSaved.id, name: wifeSaved.name } : void 0
      );
      if (wifeSaved && !hasAcquisitionRosterProof(next.city, next.npcs)) throw Error("The Wife departure could not be recorded.");
    } else if (type === "BUILD" || type === "REPLACE" || type === "SET_ENABLED") {
      const { week, worldMetadata: { worldSeed } } = next.city.world;
      next.city.society.acquisition = drawAcquisition(worldSeed, week, next.city, next.npcs);
    }
    if (isLiveCharacterLifeSessionState(next)) return { ...result, next, ...report ? { report } : {} };
  } catch {
    return fail14("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
  }
  return fail14("EXECUTION_ERROR", "The action failed validation; the original session was preserved.");
}

// packages/simulation/src/__tests__/guard-bot/commands.ts
var ALL_COMMAND_TYPES = [
  "BUILD",
  "REPLACE",
  "UPGRADE",
  "NPC_ACTION",
  "ANSWER_REFUSAL",
  "ANSWER_SECRET",
  "SET_BASIC",
  "APPLY_LIPSTICK",
  "BATHE",
  "ANSWER_SCENE",
  "GO_OUT",
  "ANSWER_MEETING",
  "VISIT",
  "ANSWER_HUSBAND",
  "PERSUADE",
  "NTR_CHOOSE",
  "NTR_CONFRONT",
  "NTR_BOUNDARY",
  "NTR_LET_GO",
  "SET_WORKERS",
  "SET_ENABLED",
  "END_WEEK",
  "NEXT_WEEK",
  "ENACT_LAW",
  "REPEAL_LAW",
  "CHOOSE_CARD_OPTION",
  "ASSIGN_NPC",
  "UNASSIGN_NPC",
  "SET_POST_LEAD",
  "MOVE_NPC_HOME",
  "ANSWER_NOTICE",
  "EXTEND_WALL",
  "SET_TRAINING",
  "CLEAR",
  "SET_RESEARCH",
  "BUILD_DEEP_SHAFT",
  "BUY_ITEM",
  "SELL_ITEM",
  "SELL_MATERIAL",
  "DESTROY_ITEM",
  "EQUIP_ITEM",
  "UNEQUIP_ITEM",
  "USE_CONSUMABLE",
  "BUY_POTION",
  "BUY_CARE",
  "APPLY_CARE",
  "SURGERY",
  "BUY_DRUG",
  "BUY_SHELF",
  "GIVE_ITEM",
  "CLAIM_STORED_ITEM",
  "PLACE_CRAFT_ORDER",
  "CANCEL_CRAFT_ORDER",
  "BUY_NPC",
  "BID_NPC",
  "WITHDRAW_BID",
  "SELL_NPC",
  "RELEASE_NPC",
  "SET_LEVY",
  "DONATE_MONEY",
  "ANSWER_ROBBERY",
  "BUILD_ROOM",
  "UPGRADE_ROOM",
  "MOVE_TO_ROOM",
  "SET_ROLE",
  "BUY_FURNITURE",
  "MOVE_FURNITURE",
  "SELL_FURNITURE"
];
var pick2 = (values, random, fallback) => values.length ? values[Math.floor(random() * values.length)] : fallback;
var skills = ["management", "technical", "medical", "combat", "negotiation"];
var parts4 = ["hand", "mouth", "breast", "vagina", "ass"];
var careItems = ["ointment-1", "ointment-2", "ointment-3", "fresh-perfume", "rose-perfume"];
var gifts = [...Object.keys(NPC_CONDITION.potions), "lust-book", "perverse-book", "magic-book"];
function context(s) {
  const city2 = s.city, society = city2.society, items = society.items;
  const stock = city2.world.settlements[city2.world.activeSettlementId].inventory;
  const available = city2.tiles.filter((tile) => {
    const plot = societyPlot(tile.id), outside2 = outsidePlot(tile.id);
    return plot?.tier !== "estate" && (!plot || plot.ring <= society.wallRing) && (!outside2 || outside2.ring <= society.wallRing && !society.outside[tile.id].wild);
  });
  const buildings = available.filter((tile) => tile.building !== null);
  const homes = city2.tiles.filter((tile) => tile.building && ["mansion", "retainers-hall"].includes(tile.building.typeId));
  const rooms = society.mansion.rooms;
  const slots = managerSlotTileIds(city2).filter((id4) => freePostPlaces(s, id4) > 0);
  const worn = Object.entries(items.equipped).flatMap(([characterId, equipment]) => Object.keys(equipment).map((slot) => ({ characterId, slot })));
  const workshops = Object.entries(items.workshops ?? {}).filter(([, row]) => row.orders.length > 0);
  return { city: city2, society, items, stock, available, buildings, homes, rooms, slots, worn, workshops };
}
var condoms = (c) => c.items.consumables.filter((row) => row.defId.endsWith("condom"));
function discount(c) {
  return c.buildings.reduce((best, tile) => {
    const b = tile.building;
    return b.typeId === "builders-yard" && b.enabled && b.workers === buildingWorkerCap(b.typeId, b.level) ? Math.max(best, b.level * 10) : best;
  }, 0);
}
var discounted2 = (cost, percent) => Number(BigInt(cost) * BigInt(100 - percent) / 100n);
function workerRoom(c, tile) {
  const group = tile?.building ? societyStaff(tile.building.typeId) : "basic";
  if (!group) return 0;
  const classes3 = c.society.classes;
  const limit = group === "basic" ? Math.floor(classes3.free / 10) + Math.floor(Object.values(classes3.bound).reduce((a, b) => a + b, 0) / 10) : Math.floor(classes3[group].common / 10);
  const used = c.city.tiles.reduce((sum2, row) => sum2 + (row.building && societyStaff(row.building.typeId) === group ? row.building.workers : 0), 0) + (group === "basic" ? Object.values(c.society.outside).reduce((sum2, row) => sum2 + row.clearWorkers, 0) : 0);
  return Math.max(0, limit - used + (tile?.building?.workers ?? 0));
}
function wallPlan(c) {
  const ring = c.society.wallRing;
  const prerequisite = ring === 1 ? "builders-yard" : ring === 2 ? "town-hall" : "counting-house";
  const cost = ring === 1 ? { gold: 3e4, wood: 2e4, iron: 1e4 } : ring === 2 ? { gold: 6e4, wood: 4e4, iron: 2e4 } : { gold: RING4_TRIAL.goldMilli, wood: RING4_TRIAL.woodMilli, iron: RING4_TRIAL.ironMilli };
  const stone = ring === 1 ? 0 : OUTSIDE_TRIAL.wallRing3StoneMilli * (ring === 3 ? RING4_TRIAL.stoneFactor : 1);
  const operating = c.buildings.some(({ building: b }) => b.typeId === prerequisite && b.enabled && b.workers === buildingWorkerCap(b.typeId, b.level));
  return { prerequisite, cost, ready: ring < 4 && operating && c.society.stocksMilli.stone >= stone && ["gold", "wood", "iron"].every((key) => c.stock[key] >= cost[key]) };
}
function goals(c) {
  const wall = wallPlan(c);
  return [.../* @__PURE__ */ new Set([
    ...workshopFocus(c),
    ...c.society.wallRing < 4 ? [wall.prerequisite] : [],
    ...c.stock.wood < wall.cost.wood + OUTSIDE_TRIAL.deepShaft.woodMilli ? ["logging"] : [],
    ...c.stock.iron < wall.cost.iron ? ["mine"] : [],
    "town-hall",
    "guild",
    ...!c.society.research.completed.includes("deep-mining") ? ["library"] : [],
    ...c.society.stocksMilli.stone < OUTSIDE_TRIAL.deepShaft.stoneMilli ? ["quarry"] : [],
    "smithy",
    "drug-store"
  ])];
}
function buildChoices(s, c, replace) {
  return c.available.flatMap((tile) => {
    if (replace ? !tile.building || s.npcs.some((n) => n.household.home === tile.id) || c.items.workshops?.[tile.id] : tile.building !== null) return [];
    const plot = societyPlot(tile.id);
    return Object.keys(TRIAL_BUILDINGS).filter((typeId) => {
      const definition = TRIAL_BUILDINGS[typeId], info = SOCIETY_BUILDINGS[typeId];
      if (typeId === "market" || !definition.terrain.includes(tile.terrain) || info?.reserved || (plot ? !info || info.tier !== plot.tier && info.alsoTier !== plot.tier : !!info)) return false;
      if (["guild", "auction-house", "slave-market"].includes(typeId) && c.city.tiles.some((t) => t.id !== tile.id && t.building?.typeId === typeId)) return false;
      if (typeId === "retainers-hall" && tile.building?.typeId !== typeId && c.homes.filter((t) => t.building?.typeId === typeId).length >= RETAINERS_HALL_TRIAL.maxPerCity) return false;
      const percent = npcBeds(typeId, 1) ? 0 : discount(c);
      return ["gold", "wood", "iron"].every((key) => c.stock[key] >= discounted2(definition.cost[key], percent));
    }).map((typeId) => ({ tileId: tile.id, typeId }));
  });
}
function preferredBuild(s, c, replace, random) {
  const choices = buildChoices(s, c, replace), priorities = goals(c);
  for (const typeId of priorities) {
    if (c.buildings.some((tile) => tile.building.typeId === typeId)) continue;
    const matches = choices.filter((row) => row.typeId === typeId && (!replace || !["farm", "processor", ...priorities].includes(c.city.tiles.find((tile) => tile.id === row.tileId).building.typeId)));
    if (matches.length) return pick2(matches, random, matches[0]);
  }
  return choices.length ? pick2(choices, random, choices[0]) : null;
}
function preferredWorkers(c) {
  const priorities = goals(c);
  for (const typeId of priorities) for (const tile of c.buildings) {
    const b = tile.building;
    if (b.typeId !== typeId || !b.enabled) continue;
    const cap2 = buildingWorkerCap(typeId, b.level), room = workerRoom(c, tile);
    if (b.workers >= cap2) continue;
    if (room >= cap2) return { tileId: tile.id, workers: cap2 };
    const keep = (other) => ["farm", "processor"].includes(other.building.typeId) ? 1 : 0;
    const donor = c.buildings.find((other) => other.id !== tile.id && other.building.workers > keep(other) && societyStaff(other.building.typeId) === societyStaff(typeId) && (priorities.indexOf(other.building.typeId) < 0 || priorities.indexOf(other.building.typeId) > priorities.indexOf(typeId)));
    if (donor) return { tileId: donor.id, workers: Math.max(keep(donor), donor.building.workers - (cap2 - room)) };
    if (room > b.workers) return { tileId: tile.id, workers: Math.min(cap2, room) };
  }
  return null;
}
function canPayShaft(c) {
  const cost = OUTSIDE_TRIAL.deepShaft, percent = discount(c);
  return c.stock.gold >= discounted2(cost.goldMilli, percent) && c.stock.wood >= discounted2(cost.woodMilli, percent) && c.society.stocksMilli.stone >= discounted2(cost.stoneMilli, percent);
}
function shaftChoices(c) {
  if (!c.society.research.completed.includes("deep-mining") || !canPayShaft(c)) return [];
  return c.buildings.filter((tile) => {
    const plot = outsidePlot(tile.id), land = c.society.outside[tile.id];
    return plot && ["ore", "rock"].includes(plot.terrain) && ["mine", "quarry"].includes(tile.building.typeId) && !land.wild && land.depositMilli !== null && land.depositMilli > 0 && !land.deepShaft;
  });
}
function lawChoices(c) {
  const choices = [];
  for (const lawId of LAW_IDS) {
    const natural = previewLawVote(c.city, lawId, {});
    if (!natural.refusal) {
      choices.push({ lawId, lobby: {} });
      continue;
    }
    if (natural.refusal.code !== "VOTE_SHORT") continue;
    const groups4 = natural.groups.filter((group) => group.weight > 0 && group.stance !== "for").map((group) => group.group);
    const candidates = groups4.flatMap((group) => ["pay", "promise", "force"].map((option) => ({ [group]: option })));
    for (const option of ["pay", "force"]) candidates.push(Object.fromEntries(groups4.map((group) => [group, option])));
    for (const promised of groups4) candidates.push(Object.fromEntries(groups4.map((group) => [group, group === promised ? "promise" : "pay"])));
    for (const lobby of candidates) if (!previewLawVote(c.city, lawId, lobby).refusal) choices.push({ lawId, lobby });
  }
  return choices;
}
function heldRecipeChoices(c) {
  const held2 = [...c.items.inventory, ...c.items.consumables];
  return Object.entries(RECIPES).flatMap(([recipeId, recipe]) => {
    if (!recipe.inputs.every((input2) => ITEM_CATALOG[input2.defId].category === "material" ? (c.items.materials[input2.defId] ?? 0) >= input2.count : input2.count === 1 && held2.some((item2) => item2.defId === input2.defId))) return [];
    const input = recipe.inputs.find((row) => ITEM_CATALOG[row.defId].category !== "material");
    const item = input && held2.find((row) => row.defId === input.defId);
    return [{ recipeId, ...item ? { itemId: item.id } : {} }];
  });
}
function workshopFocus(c) {
  const held2 = heldRecipeChoices(c);
  const types = [...new Set(held2.length ? held2.flatMap((row) => RECIPES[row.recipeId].workshops) : ["smithy", "drug-store", "hospital"])];
  const enabled = c.buildings.filter((tile) => tile.building.enabled && types.includes(tile.building.typeId));
  if (enabled.length) {
    if (enabled.some((tile) => tile.building.workers === buildingWorkerCap(tile.building.typeId, tile.building.level))) return [];
    return [enabled[0].building.typeId];
  }
  const disabled = c.buildings.find((tile) => types.includes(tile.building.typeId));
  return disabled ? [disabled.building.typeId] : types;
}
function craftChoices(s, c) {
  const choices = [];
  const held2 = heldRecipeChoices(c);
  for (const tile of c.buildings) {
    const b = tile.building;
    if (!b.enabled || !["smithy", "hospital", "drug-store"].includes(b.typeId) || (c.items.workshops?.[tile.id]?.orders.length ?? 0) >= CRAFT_TRIAL.queueCap) continue;
    for (const candidate of held2) {
      const { recipeId } = candidate, recipe = RECIPES[recipeId];
      if (!recipe.workshops.includes(b.typeId) || !canSpendMoney(s.player.purse, recipe.feeMilli)) continue;
      choices.push({ tileId: tile.id, ...candidate });
    }
  }
  return choices;
}
function mansionMoves(s, c, resident) {
  return s.npcs.filter((npc) => npc.household.home === "estate-1" === resident && s.player.actions.pending?.npcId !== npc.character.id).flatMap((npc) => c.rooms.filter((room) => !canMoveToMansionRoom(c.city, s.npcs, npc, room)).map((room) => ({ npcId: npc.character.id, homeTileId: "estate-1", roomId: room.id })));
}
function roleChoices(s, c) {
  const roles = [...MANSION_ROLES, null];
  return s.npcs.filter((npc) => npc.household.home === "estate-1" && s.player.actions.pending?.npcId !== npc.character.id).flatMap((npc) => roles.filter((role) => !mansionRoleRefusal(c.city, s.npcs, npc, role)).map((role) => ({ npcId: npc.character.id, role })));
}
function remainingFields(s, c, type, random, npcId, roomId) {
  switch (type) {
    case "GO_OUT":
      return { place: pick2(["market", "tavern", "streets"], random, "streets") };
    case "ANSWER_MEETING":
      return { choice: random() < 0.8 ? "introduce" : "walk" };
    case "VISIT": {
      const row = pick2(s.player.wander.known, random, s.player.wander.known[0]);
      const action2 = pick2(["talk", "gift", "date", "intimacy"], random, "talk");
      const items = [...c.items.inventory, ...c.items.consumables, ...c.items.storage.map((r) => r.item)];
      return {
        id: row?.id ?? "missing-woman",
        action: action2,
        ...action2 === "gift" ? { itemId: pick2(items, random, items[0])?.id ?? 0 } : {},
        ...action2 === "intimacy" ? { part: pick2(parts4, random, "hand") } : {}
      };
    }
    case "ANSWER_HUSBAND":
      return {
        id: pick2(s.player.wander.known.filter((r) => r.card), random, s.player.wander.known[0])?.id ?? "missing-woman",
        choice: pick2(["pay", "threaten", "backOff"], random, "backOff")
      };
    case "PERSUADE":
      return {
        id: pick2(s.player.wander.known.filter((r) => r.affection > 80), random, s.player.wander.known[0])?.id ?? "missing-woman",
        homeTileId: pick2(c.homes, random, c.homes[0])?.id ?? "estate-2"
      };
    case "PLACE_CRAFT_ORDER": {
      const legal = craftChoices(s, c);
      if (legal.length) return pick2(legal, random, legal[0]);
      const held2 = heldRecipeChoices(c), candidate = pick2(held2, random, held2[0]);
      if (!candidate) return { tileId: "missing-workshop", recipeId: "missing-recipe" };
      const recipe = RECIPES[candidate.recipeId];
      const compatible = c.buildings.filter((tile2) => recipe.workshops.includes(tile2.building.typeId));
      const enabled = compatible.filter((tile2) => tile2.building.enabled);
      const tile = pick2(enabled.length ? enabled : compatible, random, compatible[0]);
      return { tileId: tile?.id ?? "missing-workshop", ...candidate };
    }
    case "CANCEL_CRAFT_ORDER": {
      const entry = pick2(c.workshops, random, c.workshops[0]);
      return { tileId: entry?.[0] ?? "missing-workshop", index: entry ? Math.floor(random() * entry[1].orders.length) : 0 };
    }
    case "BUY_NPC": {
      const offers = c.society.acquisition.stock.filter((row) => row.status === "open" && c.city.tiles.some((t) => t.building?.typeId === row.source && t.building.enabled));
      const offer = pick2(offers, random, offers[0]);
      return {
        source: offer?.source ?? "guild",
        slot: offer?.slot ?? 0,
        homeTileId: pick2(c.homes.filter((t) => t.id !== "estate-1"), random, c.homes[0])?.id ?? "estate-2"
      };
    }
    case "BID_NPC":
    case "WITHDRAW_BID": {
      const lots = c.society.acquisition.lots.filter((row) => row.status === "open" && row.leader !== "player");
      const lot = pick2(lots, random, lots[0]);
      return { source: lot?.source ?? "auction-house", ...type === "BID_NPC" ? {
        raise: pick2([5e3, 25e3], random, 5e3),
        homeTileId: pick2(c.homes.filter((t) => t.id !== "estate-1"), random, c.homes[0])?.id ?? "estate-2"
      } : {} };
    }
    case "SELL_NPC":
      return { npcId: pick2(s.npcs.filter((n) => n.household.status === "slave"), random, s.npcs[0])?.character.id ?? npcId };
    case "RELEASE_NPC":
      return { npcId };
    case "SET_LEVY":
      return { percent: Math.floor(random() * (PURSE_TRIAL.levyMaxPercent + 1)) };
    case "DONATE_MONEY": {
      const available = s.player.purse.moneyMilli - (s.player.purse.robbery?.excessMilli ?? 0);
      return { amountMilli: Math.max(1, Math.floor(random() * Math.floor(available / 1e3)) + 1) * 1e3 };
    }
    case "ANSWER_ROBBERY":
      return { option: pick2(["pay", "chase", "let-go"], random, "let-go") };
    case "BUILD_ROOM": {
      const level2 = c.city.tiles.find((t) => t.id === "estate-1").building.level;
      const types = Object.keys(MANSION_CATALOG.roomTypes).filter((id4) => MANSION_CATALOG.roomTypes[id4].unlockLevel <= level2 && c.rooms.filter((room) => room.typeId === id4).length < MANSION_CATALOG.roomTypes[id4].maxCount[level2 - 1]);
      return { typeId: pick2(types, random, "bedroom") };
    }
    case "UPGRADE_ROOM":
      return { roomId: pick2(c.rooms.filter((room) => room.level < 3), random, c.rooms[0])?.id ?? roomId };
    case "MOVE_TO_ROOM": {
      const legal = mansionMoves(s, c, true), move = pick2(legal, random, legal[0]);
      return { npcId: move?.npcId ?? npcId, roomId: move?.roomId ?? roomId };
    }
    case "SET_ROLE": {
      const legal = roleChoices(s, c);
      return legal.length ? pick2(legal, random, legal[0]) : { npcId, role: null };
    }
    case "BUY_FURNITURE":
      return { roomId, furnitureId: pick2(Object.keys(MANSION_CATALOG.furniture), random, "missing-furniture") };
    case "MOVE_FURNITURE":
    case "SELL_FURNITURE": {
      const room = pick2(c.rooms.filter((row) => row.furniture.length > 0), random, c.rooms[0]);
      const furnitureId = pick2(room?.furniture ?? [], random, "missing-furniture");
      return type === "MOVE_FURNITURE" ? { fromRoomId: room?.id ?? roomId, furnitureId, toRoomId: pick2(c.rooms.filter((row) => row.id !== room?.id), random, c.rooms[0])?.id ?? roomId } : { roomId: room?.id ?? roomId, furnitureId };
    }
    default:
      throw Error("Missing guard command shape: " + type);
  }
}
function fields5(s, c, type, random) {
  const anyNpc = pick2(s.npcs, random, s.npcs[0]);
  const npcId = anyNpc?.character.id ?? "missing-npc";
  const room = pick2(c.rooms, random, c.rooms[0]);
  const roomId = room?.id ?? "missing-room";
  const held2 = [...c.items.inventory, ...c.items.consumables];
  const itemId = pick2(held2, random, held2[0])?.id ?? 0;
  const emptyPosts = c.slots.filter((id4) => !s.npcs.some((npc) => npc.postTileId === id4));
  const residents = s.npcs.filter((n) => n.household.home !== "estate-1" && (emptyPosts.length > 0 || n.postTileId === null));
  const posted = pick2(residents, random, anyNpc);
  const home = pick2(c.homes.filter((t) => t.id !== "estate-1"), random, c.homes[0]);
  switch (type) {
    case "BUILD":
    case "REPLACE": {
      const preferred = preferredBuild(s, c, type === "REPLACE", random);
      if (preferred) return preferred;
      const options = c.available.filter((tile2) => type === "BUILD" ? !tile2.building : tile2.building && !s.npcs.some((n) => n.household.home === tile2.id) && !c.items.workshops?.[tile2.id]);
      const tile = pick2(options, random, c.available[0] ?? c.city.tiles[0]);
      const plot = societyPlot(tile.id);
      const types = Object.keys(TRIAL_BUILDINGS).filter((id4) => {
        const definition = TRIAL_BUILDINGS[id4], info = SOCIETY_BUILDINGS[id4];
        return id4 !== "market" && definition.terrain.includes(tile.terrain) && !info?.reserved && (plot ? !!info && (info.tier === plot.tier || info.alsoTier === plot.tier) : !info) && (!["guild", "auction-house", "slave-market"].includes(id4) || !c.city.tiles.some((t) => t.id !== tile.id && t.building?.typeId === id4));
      });
      return { tileId: tile.id, typeId: pick2(types, random, "farm") };
    }
    case "UPGRADE": {
      const options = c.city.tiles.filter((t) => t.building && t.building.level < TRIAL_BUILDINGS[t.building.typeId].maxLevel);
      return { tileId: pick2(options, random, c.buildings[0] ?? c.city.tiles[0]).id };
    }
    case "SET_WORKERS": {
      const preferred = preferredWorkers(c);
      if (preferred) return preferred;
      const tile = pick2(c.buildings.filter((t) => t.building.enabled), random, c.buildings[0] ?? c.city.tiles[0]);
      const cap2 = tile.building ? Math.min(buildingWorkerCap(tile.building.typeId, tile.building.level), workerRoom(c, tile)) : 0;
      return { tileId: tile.id, workers: Math.floor(random() * (cap2 + 1)) };
    }
    case "SET_ENABLED": {
      const disabled = c.buildings.filter((tile) => !tile.building.enabled && goals(c).includes(tile.building.typeId));
      if (disabled.length) return { tileId: pick2(disabled, random, disabled[0]).id, enabled: true };
      return { tileId: pick2(c.buildings, random, c.city.tiles[0]).id, enabled: random() < 0.75 };
    }
    case "END_WEEK":
      return { expectedWeek: c.city.world.week };
    case "NEXT_WEEK":
    case "EXTEND_WALL":
      return {};
    case "BATHE":
      return {};
    case "ANSWER_SCENE":
      return { answer: pick2(actionPointsLeft(s) > 0 ? ["ask", "silent", "follow"] : ["ask", "silent"], random, "silent") };
    case "APPLY_LIPSTICK": {
      const lipstick = pick2(c.items.consumables.filter((row) => NPC_CONDITION.drugStore.lipsticks.includes(row.defId)), random, c.items.consumables[0]);
      return { npcId, itemId: lipstick?.id ?? 0 };
    }
    case "CHOOSE_CARD_OPTION": {
      const card = c.society.pendingCard;
      const options = card ? crisisOptions(card.kind, {
        population: societyPopulation(c.society),
        goldMilli: c.stock.gold,
        security: c.society.order.security,
        promisePending: c.society.crisis.promise !== null
      }).filter((option) => option.available) : [];
      return { cardId: card?.id ?? "missing-card", option: pick2(options.map((row) => row.option), random, "refuse") };
    }
    case "ENACT_LAW": {
      const legal = lawChoices(c);
      return legal.length ? pick2(legal, random, legal[0]) : { lawId: pick2(LAW_IDS.filter((id4) => !c.society.laws.active.includes(id4)), random, LAW_IDS[0]), lobby: {} };
    }
    case "REPEAL_LAW":
      return { lawId: pick2(c.society.laws.active, random, LAW_IDS[0]) };
    case "ASSIGN_NPC":
      return {
        npcId: posted?.character.id ?? npcId,
        tileId: pick2(emptyPosts.length ? emptyPosts : c.slots, random, "field-1")
      };
    case "UNASSIGN_NPC":
      return { npcId };
    case "SET_POST_LEAD": {
      const helpers = s.npcs.filter((n) => n.postTileId !== null && !n.postLead && s.player.actions.pending?.npcId !== n.character.id && !sceneOpen(s, n.character.id));
      return { npcId: pick2(helpers, random, anyNpc)?.character.id ?? npcId };
    }
    case "MOVE_NPC_HOME": {
      const legal = mansionMoves(s, c, false);
      if (legal.length) return pick2(legal, random, legal[0]);
      const target = home?.id ?? "estate-2";
      return { npcId, homeTileId: target, ...target === "estate-1" ? { roomId } : {} };
    }
    case "NPC_ACTION": {
      const venues = [
        ...c.buildings.some((t) => t.building?.typeId === "tavern" && t.building.enabled && t.building.workers === buildingWorkerCap("tavern", t.building.level)) ? ["tavern"] : [],
        ...c.buildings.some((t) => t.building?.typeId === "brothel") ? ["brothel"] : []
      ];
      const actions = [
        "talk",
        "praise",
        "discipline",
        "intimacy",
        ...c.items.storage.length || c.items.inventory.length || c.items.consumables.length ? ["gift"] : [],
        ...anyNpc?.postTileId !== null && anyNpc ? ["orderRest"] : [],
        ...venues.length ? ["date"] : []
      ];
      const action2 = pick2(actions, random, "talk"), present = [...c.items.storage.map((row) => row.item), ...c.items.inventory, ...c.items.consumables], held3 = condoms(c);
      return {
        npcId,
        action: action2,
        ...action2 === "gift" ? { itemId: pick2(present, random, present[0])?.id ?? 0 } : {},
        ...action2 === "intimacy" ? { part: pick2(parts4, random, "hand"), ...held3.length ? { condom: pick2(held3, random, held3[0]).id } : {} } : {},
        ...action2 === "date" ? { venue: pick2(venues, random, "tavern") } : {}
      };
    }
    case "ANSWER_REFUSAL":
      return { choice: random() < 0.8 ? "accept" : "force" };
    case "ANSWER_SECRET": {
      const target = pick2(s.npcs.filter((n) => n.secret?.revealed && n.secret.answer === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, answer: pick2(["accept", "punish", "use"], random, "accept") };
    }
    case "NTR_CHOOSE": {
      const target = pick2(s.npcs.filter((n) => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, choice: pick2(["intervene", "peek"], random, "intervene") };
    }
    case "NTR_CONFRONT": {
      const target = pick2(s.npcs.filter((n) => !n.ntr.letGo && n.ntr.confrontations.length), random, anyNpc);
      const card = pick2(target?.ntr.confrontations ?? [], random, target?.ntr.confrontations[0]);
      return { npcId: target?.character.id ?? npcId, confrontationId: card?.id ?? "missing-card", answer: pick2(["plead", "allow"], random, "plead") };
    }
    case "NTR_BOUNDARY": {
      const target = pick2(s.npcs.filter((n) => !n.ntr.letGo && n.household.notice === null), random, anyNpc);
      const lane = pick2(target?.ntr.lanes ?? [], random, target?.ntr.lanes[0]);
      return { npcId: target?.character.id ?? npcId, laneId: lane?.id ?? "strangers", kind: pick2(["harassment", "encounter"], random, "harassment"), allowed: random() < 0.5 };
    }
    case "NTR_LET_GO": {
      const target = pick2(s.npcs.filter((n) => !n.ntr.letGo && npcLevel(n.ntr).tier === "corrupted" && s.player.actions.pending?.npcId !== n.character.id), random, anyNpc);
      return { npcId: target?.character.id ?? npcId };
    }
    case "ANSWER_NOTICE": {
      const target = pick2(s.npcs.filter((n) => n.household.notice !== null), random, anyNpc);
      const notice = target?.household.notice;
      const choice = notice === "renewal" ? pick2(["renew", "release"], random, "renew") : pick2(["accept", "decline"], random, "accept");
      const held3 = condoms(c);
      return {
        npcId: target?.character.id ?? npcId,
        choice,
        ...notice === "request" && choice === "accept" ? { part: pick2(parts4, random, "hand"), ...held3.length ? { condom: pick2(held3, random, held3[0]).id } : {} } : {}
      };
    }
    case "SET_TRAINING":
      return random() < 0.5 ? { target: pick2(["makers", "luminaries", "merchants", null], random, null) } : { npcId: random() < 0.5 ? "player" : npcId, skill: random() < 0.5 ? null : pick2(skills, random, "management") };
    case "CLEAR": {
      const plots2 = Object.entries(c.society.outside).filter(([id4, row]) => row.wild && outsidePlot(id4).ring <= c.society.wallRing);
      const stone = plots2.filter(([id4]) => outsidePlot(id4).terrain === "rock");
      const preferred = c.society.stocksMilli.stone < OUTSIDE_TRIAL.deepShaft.stoneMilli && stone.length ? stone : plots2;
      return { tileId: pick2(preferred.map(([id4]) => id4), random, "field-3"), workers: Math.min(2, workerRoom(c)) };
    }
    case "SET_RESEARCH": {
      const topic = "deep-mining";
      if (!c.society.research.completed.includes(topic)) return { topic };
      return { topic: random() < 0.25 ? null : pick2(RESEARCH_TOPICS.filter((id4) => !c.society.research.completed.includes(id4)), random, RESEARCH_TOPICS[0]) };
    }
    case "BUILD_DEEP_SHAFT": {
      const legal = shaftChoices(c);
      return { tileId: pick2(legal.length ? legal : c.buildings.filter((t) => ["mine", "quarry"].includes(t.building.typeId)), random, c.city.tiles[0]).id };
    }
    case "BUY_ITEM":
      return { offerIndex: c.items.market.length ? Math.floor(random() * c.items.market.length) : 0 };
    case "SELL_ITEM":
    case "DESTROY_ITEM":
      return { itemId };
    case "SELL_MATERIAL": {
      const materialId = pick2(Object.keys(c.items.materials), random, "missing-material");
      return { materialId, count: Math.max(1, Math.floor(random() * (c.items.materials[materialId] ?? 1)) + 1) };
    }
    case "EQUIP_ITEM": {
      const item = pick2(c.items.inventory, random, c.items.inventory[0]);
      return { itemId: item?.id ?? 0, characterId: item && ITEM_CATALOG[item.defId].kind === "npc" ? npcId : "player" };
    }
    case "SET_BASIC": {
      const piece = pick2(["rags", "bra", "panties"], random, "rags");
      return { npcId, piece, on: !(s.npcs.find((npc) => npc.character.id === npcId)?.condition.basics[piece] ?? false) };
    }
    case "UNEQUIP_ITEM":
      return pick2(c.worn, random, { characterId: "player", slot: "weapon" });
    case "USE_CONSUMABLE":
      return { itemId: pick2(c.items.consumables, random, c.items.consumables[0])?.id ?? 0 };
    case "BUY_POTION":
      return { tileId: pick2(c.buildings.filter((t) => ["hospital", "drug-store"].includes(t.building.typeId)), random, c.city.tiles[0]).id, potion: pick2([1, 2, 3], random, 1) };
    case "BUY_CARE":
      return { tileId: pick2(c.buildings.filter((t) => ["hospital", "drug-store"].includes(t.building.typeId)), random, c.city.tiles[0]).id, defId: pick2(careItems, random, careItems[0]) };
    case "APPLY_CARE": {
      const item = pick2(c.items.consumables.filter((row) => careItems.includes(row.defId)), random, c.items.consumables[0]);
      return { itemId: item?.id ?? 0, npcId, part: item?.defId.endsWith("perfume") ? null : pick2(parts4, random, "hand") };
    }
    case "SURGERY":
      return { tileId: pick2(c.buildings.filter((t) => t.building.typeId === "hospital"), random, c.city.tiles[0]).id, npcId, part: pick2(parts4, random, "hand") };
    case "BUY_DRUG":
      return { tileId: pick2(c.buildings.filter((t) => ["hospital", "drug-store"].includes(t.building.typeId)), random, c.city.tiles[0]).id, defId: pick2([...NPC_CONDITION.drugStore.always, ...NPC_CONDITION.drugStore.lipsticks], random, "condom") };
    case "BUY_SHELF":
      return { tileId: pick2(c.buildings.filter((t) => t.building.typeId === "drug-store"), random, c.city.tiles[0]).id, offerIndex: c.items.drugShelf.length ? Math.floor(random() * c.items.drugShelf.length) : 0 };
    case "GIVE_ITEM": {
      const item = pick2(c.items.consumables.filter((row) => gifts.includes(row.defId)), random, c.items.consumables[0]);
      return { itemId: item?.id ?? 0, npcId, ...item?.defId === "magic-book" ? { skill: pick2(skills, random, "combat") } : {} };
    }
    case "CLAIM_STORED_ITEM":
      return { itemId: pick2(c.items.storage, random, c.items.storage[0])?.item.id ?? 0 };
    default:
      return remainingFields(s, c, type, random, npcId, roomId);
  }
}
function ready(s, c, type) {
  if (s.city.phase === "report") return type === "NEXT_WEEK" || type === "CHOOSE_CARD_OPTION" && c.society.pendingCard !== null;
  const npc = s.npcs.length > 0, money = s.player.purse.moneyMilli;
  switch (type) {
    case "GO_OUT":
      return !goOutAvailability(s, "streets");
    case "ANSWER_MEETING":
      return s.player.wander.meeting !== null;
    case "VISIT":
      return s.player.wander.known.some((row) => !visitAvailability(s, row.id, "talk"));
    case "ANSWER_HUSBAND":
      return s.player.wander.known.some((row) => !husbandAvailability(s, row.id, "backOff"));
    case "PERSUADE":
      return s.player.wander.known.some((row) => c.homes.some((home) => !persuadeAvailability(s, row.id, home.id)));
    case "NEXT_WEEK":
      return false;
    case "BUILD":
      return c.available.some((tile) => tile.building === null);
    case "REPLACE":
    case "UPGRADE":
    case "SET_WORKERS":
    case "SET_ENABLED":
      return c.buildings.length > 0;
    case "END_WEEK":
      return !c.society.pendingCard && !s.player.purse.robbery;
    case "CHOOSE_CARD_OPTION":
      return c.society.pendingCard !== null;
    case "ANSWER_ROBBERY":
      return s.player.purse.robbery !== null && !c.society.pendingCard;
    case "ANSWER_REFUSAL":
      return s.player.actions.pending !== null;
    case "APPLY_LIPSTICK":
      return npc && c.items.consumables.some((row) => NPC_CONDITION.drugStore.lipsticks.includes(row.defId));
    case "BATHE":
      return s.player.prints.length > 0 && actionPointsLeft(s) > 0;
    case "ANSWER_SCENE":
      return s.player.scene !== null && s.player.scene.answer === null;
    case "ANSWER_SECRET":
      return s.npcs.some((n) => n.secret?.revealed && n.secret.answer === null);
    case "NTR_CHOOSE":
      return !s.player.actions.pending && actionPointsLeft(s) > 0 && s.npcs.some((n) => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null);
    case "NTR_CONFRONT":
      return s.npcs.some((n) => !n.ntr.letGo && n.ntr.confrontations.length > 0);
    case "NTR_BOUNDARY":
      return !s.player.actions.pending && s.npcs.some((n) => !n.ntr.letGo && n.household.notice === null);
    case "NTR_LET_GO":
      return s.npcs.some((n) => !n.ntr.letGo && npcLevel(n.ntr).tier === "corrupted" && s.player.actions.pending?.npcId !== n.character.id);
    case "ANSWER_NOTICE":
      return s.npcs.some((n) => n.household.notice !== null);
    case "SET_POST_LEAD":
      return s.npcs.some((n) => n.postTileId !== null && !n.postLead && s.player.actions.pending?.npcId !== n.character.id && !sceneOpen(s, n.character.id));
    case "ASSIGN_NPC":
      return c.slots.length > 0 && s.npcs.some((n) => n.household.home !== "estate-1" && n.postTileId === null);
    case "NPC_ACTION":
    case "SET_BASIC":
    case "UNASSIGN_NPC":
    case "RELEASE_NPC":
      return npc;
    case "MOVE_NPC_HOME":
      return mansionMoves(s, c, false).length > 0;
    case "SELL_NPC":
      return s.npcs.some((n) => n.household.status === "slave") && c.buildings.some((t) => t.building?.typeId === "slave-market" && t.building.enabled);
    case "BUY_NPC":
      return c.society.acquisition.stock.some((row) => row.status === "open") && c.homes.length > 0 && c.stock.gold > 0;
    case "BID_NPC":
    case "WITHDRAW_BID":
      return c.society.acquisition.lots.some((row) => row.status === "open" && row.leader !== "player");
    case "BUY_ITEM":
      return c.items.market.some((offer) => offer.priceMilli <= money);
    case "SELL_ITEM":
    case "DESTROY_ITEM":
    case "EQUIP_ITEM":
      return c.items.inventory.length > 0;
    case "SELL_MATERIAL":
      return Object.keys(c.items.materials).length > 0;
    case "UNEQUIP_ITEM":
      return c.worn.length > 0;
    case "USE_CONSUMABLE":
      return c.items.consumables.length > 0;
    case "CLAIM_STORED_ITEM":
      return c.items.storage.length > 0;
    case "CANCEL_CRAFT_ORDER":
      return c.workshops.length > 0;
    case "BUY_POTION":
    case "BUY_CARE":
      return money >= 3e3 && c.buildings.some((t) => ["hospital", "drug-store"].includes(t.building.typeId));
    case "BUY_DRUG":
      return money >= 1e3 && c.buildings.some((t) => ["hospital", "drug-store"].includes(t.building.typeId));
    case "BUY_SHELF":
      return c.items.drugShelf.some((offer) => offer.priceMilli <= money) && c.buildings.some((t) => t.building.typeId === "drug-store");
    case "GIVE_ITEM":
      return npc && c.items.consumables.some((row) => gifts.includes(row.defId));
    case "APPLY_CARE":
      return npc && c.items.consumables.some((row) => careItems.includes(row.defId));
    case "SURGERY":
      return npc && money >= 2e4 && c.buildings.some((t) => t.building.typeId === "hospital" && t.building.enabled);
    case "PLACE_CRAFT_ORDER":
      return craftChoices(s, c).length > 0;
    case "DONATE_MONEY":
      return money - (s.player.purse.robbery?.excessMilli ?? 0) >= 1e3;
    case "MOVE_TO_ROOM":
      return mansionMoves(s, c, true).length > 0;
    case "SET_ROLE":
      return roleChoices(s, c).length > 0;
    case "UPGRADE_ROOM":
      return c.rooms.some((room) => room.level < 3);
    case "BUY_FURNITURE":
      return money > 0 && c.rooms.length > 0;
    case "MOVE_FURNITURE":
    case "SELL_FURNITURE":
      return c.rooms.some((room) => room.furniture.length > 0);
    case "CLEAR":
      return Object.entries(c.society.outside).some(([id4, row]) => row.wild && outsidePlot(id4).ring <= c.society.wallRing);
    case "BUILD_DEEP_SHAFT":
      return shaftChoices(c).length > 0;
    case "ENACT_LAW":
      return lawChoices(c).length > 0;
    case "REPEAL_LAW":
      return c.society.laws.active.length > 0;
    case "EXTEND_WALL":
      return wallPlan(c).ready;
    default:
      return true;
  }
}
function plausible(s, random) {
  const c = context(s);
  const types = ALL_COMMAND_TYPES.filter((type2) => type2 !== "SET_POST_LEAD" || ready(s, c, type2));
  const weights = types.map((type2) => ready(s, c, type2) ? 3 : 1);
  let ticket = random() * weights.reduce((sum2, weight) => sum2 + weight, 0), index = 0;
  while (index < weights.length - 1 && ticket >= weights[index]) {
    ticket -= weights[index];
    index++;
  }
  const type = types[index];
  return { type, expectedRevision: s.city.revision, ...fields5(s, c, type, random) };
}
function drawMalformed(s, random) {
  const command = plausible(s, random), kind3 = Math.floor(random() * 15);
  const numberKey = Object.keys(command).find((key) => key !== "expectedRevision" && typeof command[key] === "number") ?? "expectedRevision";
  switch (kind3) {
    case 0:
      return { ...command, expectedRevision: s.city.revision - 1 };
    case 1:
      return { ...command, expectedRevision: s.city.revision + 1 };
    case 2:
      return { type: "BUILD", expectedRevision: s.city.revision, tileId: "missing-tile", typeId: "farm" };
    case 3:
      return { type: "BUILD", expectedRevision: s.city.revision, tileId: s.npcs[0]?.character.id ?? "player", typeId: "farm" };
    case 4:
      return { ...command, [numberKey]: -1 };
    case 5:
      return { ...command, [numberKey]: 0.5 };
    case 6:
      return { ...command, [numberKey]: 1e9 };
    case 7:
      return { ...command, [numberKey]: null };
    case 8:
      return { ...command, [numberKey]: "1" };
    case 9: {
      const copy = { ...command };
      delete copy[pick2(Object.keys(copy), random, "type")];
      return copy;
    }
    case 10:
      return { ...command, extra: true };
    case 11:
      return { ...command, type: "GUARD_BOT_UNKNOWN" };
    case 12:
      return null;
    case 13:
      return [];
    default:
      return JSON.parse(JSON.stringify(command).slice(0, -1) + ',"__proto__":{"guard":true}}');
  }
}
function drawCommand(s, random) {
  return random() < 0.8 ? plausible(s, random) : drawMalformed(s, random);
}

// packages/simulation/src/__tests__/guard-bot/properties.ts
var import_node_crypto = require("node:crypto");

// packages/simulation/src/character-life-observation.ts
function numbers(source, keys2) {
  return Object.fromEntries(keys2.map((key) => [key, source[key]]));
}
function visibleCharacter(view, traitIds) {
  const c = view.character, history2 = view.profile.private?.intimateHistory;
  return {
    id: c.id,
    name: c.name,
    shortDescription: describeShort(view),
    longDescription: describeLong(view),
    profileRows: profileRows(view),
    stats: {
      skills: numbers(c.skills, REQUIRED_SKILLS),
      health: c.health,
      needs: numbers(c.needs, REQUIRED_NEEDS),
      emotions: numbers(c.emotions, REQUIRED_EMOTIONS)
    },
    traits: traitIds.map((id4) => {
      const trait = WORLD_TRAITS.find((t) => t.id === id4);
      return { id: trait.id, name: trait.name, summary: trait.summary };
    }),
    relationship: view.role === "player" ? null : numbers(c.relationshipToPlayer, REQUIRED_RELATIONSHIP),
    adult: {
      intimacyKnowledge: view.profile.traits.intimacyKnowledge ?? null,
      intimateHistory: !history2 ? "Not recorded" : history2.disclosure === "unknown" ? "Unknown" : history2.value === "none" ? "None" : "Some"
    }
  };
}
function visibleReport(r) {
  const report = {
    week: r.week,
    before: numbers(r.before, WEEKLY_RESOURCE_KEYS),
    after: numbers(r.after, WEEKLY_RESOURCE_KEYS),
    taxMilli: r.taxMilli,
    farmBatchGoldMilli: r.farmBatchGoldMilli,
    farmExtraUpkeepMilli: r.farmExtraUpkeepMilli,
    upkeepPaidMilli: r.upkeepPaidMilli,
    unpaidUpkeepMilli: r.unpaidUpkeepMilli,
    foodDemandMilli: r.foodDemandMilli,
    foodConsumedMilli: r.foodConsumedMilli,
    happinessBefore: r.happinessBefore,
    happinessAfter: r.happinessAfter,
    goods: {
      demandMilli: r.goods.demandMilli,
      servedMilli: r.goods.servedMilli,
      fulfillmentBps: r.goods.fulfillmentBps,
      woodUsed: r.goods.woodUsed,
      ironUsed: r.goods.ironUsed,
      revenueMilli: r.goods.revenueMilli
    },
    activities: [...r.activities]
  };
  if (r.purse) report.purse = { ...r.purse };
  if (r.household) report.household = structuredClone(r.household);
  if (r.goodsStock) report.goodsStock = { ...r.goodsStock };
  if (r.immigration) report.immigration = {
    populationBefore: r.immigration.populationBefore,
    arrivals: r.immigration.arrivals,
    populationAfter: r.immigration.populationAfter
  };
  return report;
}
function observeCharacterLife(session, lastReport) {
  const city2 = session.city, settlement = city2.world.settlements[city2.world.activeSettlementId];
  const postName = (tileId) => TRIAL_BUILDINGS[city2.tiles.find((t) => t.id === tileId).building.typeId].name;
  const slotLabel = (tileId) => `Manager \u2014 ${postName(tileId)} (${tileId})`;
  const freeManagerSlots = managerSlotTileIds(city2).filter((id4) => freePostPlaces(session, id4) > 0).map((tileId) => ({ tileId, label: slotLabel(tileId) }));
  const disabledReasons = [];
  const crisis = city2.society?.pendingCard;
  const robbery = session.player.purse.robbery;
  if (crisis || robbery) disabledReasons.push(crisis ? "Answer the crisis first." : "Answer the robbery first.");
  if (city2.phase === "report") disabledReasons.push("Choose Plan next week before saving, continuing, exporting or importing.");
  if (freeManagerSlots.length === 0 && session.npcs.some((n) => n.postTileId === null)) {
    disabledReasons.push("No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market.");
  }
  return {
    week: city2.world.week,
    phase: city2.phase,
    revision: city2.revision,
    actionTypes: city2.phase === "report" ? ["NEXT_WEEK", ...crisis ? ["CHOOSE_CARD_OPTION"] : []] : [
      "BUILD",
      "REPLACE",
      "UPGRADE",
      "SET_WORKERS",
      "SET_ENABLED",
      ...crisis || robbery ? [] : ["END_WEEK"],
      "ASSIGN_NPC",
      "UNASSIGN_NPC",
      ...city2.society ? ["EXTEND_WALL", "SET_TRAINING", ...PURSE_COMMAND_TYPES.filter((type) => type !== "ANSWER_ROBBERY" || robbery && !crisis)] : [],
      ...crisis ? ["CHOOSE_CARD_OPTION"] : [],
      ...acquisitionEnabled(city2, "guild") || acquisitionEnabled(city2, "auction-house") || acquisitionEnabled(city2, "slave-market") ? ["BUY_NPC"] : [],
      ...acquisitionEnabled(city2, "auction-house") || acquisitionEnabled(city2, "slave-market") ? ["BID_NPC", "WITHDRAW_BID"] : [],
      ...acquisitionEnabled(city2, "slave-market") && session.npcs.length ? ["SELL_NPC"] : [],
      ...session.npcs.length ? ["RELEASE_NPC"] : [],
      ...session.npcs.length ? ["NPC_ACTION"] : [],
      ...session.player.actions.pending ? ["ANSWER_REFUSAL"] : [],
      ...session.npcs.some((npc) => npc.household.notice !== null) ? ["ANSWER_NOTICE"] : [],
      ...session.npcs.some((npc) => npc.secret?.revealed && npc.secret.answer === null) ? ["ANSWER_SECRET"] : []
    ],
    disabledReasons,
    settlement: {
      stocks: numbers(settlement.inventory, WEEKLY_RESOURCE_KEYS),
      ...city2.goodsStock ? { goodsStock: { ...city2.goodsStock } } : {},
      residents: settlement.cohorts.reduce((sum2, c) => sum2 + c.count, 0),
      workforceMilli: weeklyWorkforceMilli(settlement.cohorts),
      assignedWorkers: city2.tiles.reduce((sum2, t) => sum2 + (t.building?.workers ?? 0), 0),
      happiness: city2.happiness
    },
    tiles: city2.tiles.map((t) => ({ id: t.id, terrain: t.terrain, building: t.building ? {
      typeId: t.building.typeId,
      level: t.building.level,
      workers: t.building.workers,
      enabled: t.building.enabled
    } : null })),
    buildings: Object.entries(TRIAL_BUILDINGS).map(([typeId, d]) => ({
      typeId,
      name: d.name,
      cost: { gold: d.cost.gold, wood: d.cost.wood, iron: d.cost.iron },
      terrain: [...d.terrain],
      maxLevel: d.maxLevel,
      maxWorkers: d.maxWorkers,
      upkeepMilli: d.upkeepMilli
    })),
    player: visibleCharacter({
      character: session.player.character,
      profile: session.player.profile,
      role: "player",
      postBuildingName: null
    }, []),
    npcs: session.npcs.map((n, i) => ({
      ...visibleCharacter({
        character: n.character,
        profile: session.profiles[i],
        role: "npc",
        postBuildingName: n.postTileId === null ? null : postName(n.postTileId),
        wornOutfit: wornOutfitPhrase(session, n)
      }, n.traits),
      age: n.character.age,
      occupation: n.character.occupation,
      socialClass: n.character.socialClass,
      legalStatus: n.character.legalStatus,
      postTileId: n.postTileId,
      postLabel: n.postTileId === null ? "Unassigned" : slotLabel(n.postTileId)
    })),
    freeManagerSlots,
    outside: summarizeOutside(session.outside, "player"),
    lastReport: lastReport === null ? null : visibleReport(lastReport)
  };
}

// packages/simulation/src/__tests__/guard-bot/properties.ts
function saveText(session) {
  const result = serializeCharacterLifeSave(session);
  if (!result.success) throw Error(result.error.code + ": " + result.error.message);
  return result.text;
}
function saveHash(session) {
  return (0, import_node_crypto.createHash)("sha256").update(JSON.stringify(session), "utf8").digest("hex");
}
function failure(property, message) {
  return { property, step: 0, message };
}
function headcount(state) {
  const settlement = state.city.world.settlements[state.city.world.activeSettlementId];
  return {
    cohorts: settlement.cohorts.reduce((sum2, cohort) => sum2 + cohort.count, 0),
    npcs: new Set(state.npcs.map((npc) => npc.character.id)).size
  };
}
function checkHeadcount(before, raw, result) {
  const command = raw !== null && typeof raw === "object" ? raw : {};
  const type = typeof command.type === "string" ? command.type : "MALFORMED";
  let allowedCohorts = 0, allowedNpcs = 0;
  if (type === "BUY_NPC") allowedNpcs = 1;
  else if (type === "PERSUADE") {
    const entry = result.next.player.actions.entries[before.player.actions.entries.length];
    if (entry?.action === "persuade" && entry.outcome === "done") allowedNpcs = 1;
  } else if (type === "SELL_NPC" || type === "RELEASE_NPC" || type === "ANSWER_NOTICE" && command.choice === "release") allowedNpcs = -1;
  else if (type === "BID_NPC") {
    const opening2 = before.city.society.acquisition.lots.find((lot) => lot.source === command.source);
    const closing2 = result.next.city.society.acquisition.lots.find((lot) => lot.source === command.source);
    if (opening2?.status === "open" && closing2?.status === "won") allowedNpcs = 1;
  } else if (type === "END_WEEK") {
    const report = result.report;
    allowedCohorts = (report?.immigration?.arrivals ?? 0) - (report?.crimeEvent?.event?.soldiersKilled ?? 0);
    allowedNpcs = -(report?.household?.left.length ?? 0) - (report?.crimeEvent?.wifeSaved ? 1 : 0);
  }
  const opening = headcount(before), closing = headcount(result.next);
  const cohorts = closing.cohorts - opening.cohorts, npcs = closing.npcs - opening.npcs;
  const actual = cohorts + npcs, allowed = allowedCohorts + allowedNpcs;
  if (actual !== allowed) return failure("P1", `Headcount changed by ${actual}; ${type} allows ${allowed}.`);
  return cohorts === allowedCohorts && npcs === allowedNpcs ? null : failure("P1", `Headcount components disagree with ${type} budget.`);
}
function checkGear(before, next) {
  const slots = ["nipple", "vagina", "anus", "mouth"], items = next.city.society.items;
  const free = new Set([...items.inventory, ...items.storage.map((row) => row.item)].map((item) => item.id));
  for (const npc of next.npcs) {
    const id4 = npc.character.id, old = before.npcs.find((row) => row.character.id === id4);
    const worn = before.city.society.items.equipped[id4] ?? {}, kept = new Set(Object.values(items.equipped[id4] ?? {}).map((item) => item.id));
    if (!old) return failure("P1", "An NPC arrived during End Week.");
    for (const slot of slots) {
      const item = worn[slot], record13 = old.condition.gear[slot], closed = npc.condition.gear[slot];
      if (item ? closed?.itemId !== item.id || closed.weeks !== (record13?.itemId === item.id ? Math.min(Number.MAX_SAFE_INTEGER, record13.weeks + 1) : 1) : closed !== null)
        return failure("P1", "NPC gear weeks do not follow what she wore.");
    }
    if (Object.values(worn).some((item) => !kept.has(item.id) && !free.has(item.id)) || [...kept].some((item) => !Object.values(worn).some((row) => row.id === item)))
      return failure("P1", "An NPC lost or gained a worn piece at End Week.");
    if (npc.condition.lustOpen !== npc.life.lust) return failure("P1", "NPC opening Lust was not recorded at End Week.");
  }
  return null;
}
function checkStep(before, beforeText, result, observe) {
  if (!("thrown" in result) && result.success) {
    if (!isLiveCharacterLifeSessionState(result.next))
      return failure("P1", "Successful command returned an invalid live session.");
    const postFailure = checkPostTeams(result.next);
    if (postFailure) return postFailure;
    const ntrFailure = checkNtrInvariants(result.next);
    if (ntrFailure) return ntrFailure;
    const wanderFailure = checkWander(result.next);
    if (wanderFailure) return wanderFailure;
    const lipstickFailure = checkLipstick(before, result.next);
    if (lipstickFailure) return lipstickFailure;
    const gearFailure = result.next.city.world.week === before.city.world.week + 1 ? checkGear(before, result.next) : null;
    if (gearFailure) return gearFailure;
    if (result.next.city.phase === "planning") {
      try {
        const decoded = deserializeCharacterLifeSave(saveText(result.next));
        if (!decoded.success || !isLiveCharacterLifeSessionState(decoded.state))
          return failure("P1", "Successful command returned a checkpoint that could not be loaded.");
      } catch (error2) {
        return failure("P1", "Successful command could not be saved: " + String(error2));
      }
    }
  }
  if (JSON.stringify(before) !== beforeText) return failure("P2", "Command changed its input.");
  if ("thrown" in result) {
    if (result.thrown instanceof TypeError && /read.?only|frozen|not extensible/i.test(result.thrown.message))
      return failure("P2", "Command attempted to write frozen input.");
    return failure("P6", "Command threw: " + String(result.thrown));
  }
  if (!result.success) {
    if (typeof result.error?.code !== "string" || !result.error.code.trim() || typeof result.error?.message !== "string" || !result.error.message.trim())
      return failure("P3", "Refusal must contain a non-empty code and message.");
    return null;
  }
  if (observe) {
    try {
      observeCharacterLife(result.next, result.report ?? null);
    } catch (error2) {
      return failure("P6", "Observation threw: " + String(error2));
    }
  }
  return null;
}
function checkWander(s) {
  const rows = s.player.wander.known, ids3 = new Set(s.npcs.map((n) => n.character.id)), visits = /* @__PURE__ */ new Map();
  if (rows.length > 3 || rows.some((row) => ids3.has(row.id) || [row.affection, row.trust, row.suspicion].some((n) => !Number.isInteger(n) || n < 0 || n > 100)) || !Number.isSafeInteger(s.player.purse.moneyMilli) || s.player.purse.moneyMilli < 0) return failure("P1", "Wander meters, roster or Purse invariant failed.");
  for (const entry of s.player.actions.entries) if (entry.npcId && (entry.action === "visit" || entry.action === "persuade")) {
    const count16 = (visits.get(entry.npcId) ?? 0) + 1;
    visits.set(entry.npcId, count16);
    if (count16 > 2) return failure("P1", "A city woman received more than two weekly visits.");
  }
  return null;
}
function checkLipstick(before, next) {
  const week = next.city.world.week, invalid2 = () => failure("P1", "Lipstick invariant failed.");
  for (const prints of [next.player.prints, ...next.npcs.map((npc) => npc.condition.prints)]) {
    if (prints.length > 6 || prints.some((print) => !Number.isSafeInteger(print.untilWeek) || print.untilWeek < week || print.untilWeek > week + (print.colour === "peach" ? 1 : 0))) return invalid2();
  }
  const scene = next.player.scene;
  if (scene && scene.answer === null && before.player.scene === null) {
    const npc = next.npcs.find((npc2) => npc2.character.id === scene.npcId);
    const home = npc && next.city.tiles.find((tile) => tile.id === npc.household.home)?.building?.typeId;
    if (!npc || npc.ntr.letGo || home !== "retainers-hall" || Math.max(...npc.ntr.lanes.map((lane) => lane.live)) < 25) return invalid2();
  }
  return null;
}
function validCondition(raw, week) {
  const keys2 = (v, names) => {
    if (!v || typeof v !== "object" || Array.isArray(v) || ![Object.prototype, null].includes(Object.getPrototypeOf(v))) return false;
    const fields6 = Object.getOwnPropertyDescriptors(v);
    return Reflect.ownKeys(fields6).length === names.length && names.every((k) => Object.hasOwn(fields6, k) && fields6[k].enumerable && "value" in fields6[k]);
  };
  const integer6 = (v, min2, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= min2 && v <= max;
  const previous = (v) => v === null || integer6(v, 1, week);
  try {
    if (!integer6(week, 1) || !keys2(raw, [
      "parts",
      "marks",
      "perfume",
      "surgeryWeek",
      "basics",
      "lustOpen",
      "pheromoneUntil",
      "gear",
      "doses",
      "loveGain",
      "berserkUntil",
      "bookWeek",
      "lipstick",
      "prints",
      "smearWeek"
    ]) || !keys2(raw.parts, ["hand", "mouth", "breast", "vagina", "ass"]) || !previous(raw.surgeryWeek) || !keys2(raw.basics, ["rags", "bra", "panties"]) || !Object.values(raw.basics).every((v) => typeof v === "boolean")) return false;
    const colours = ["lychee", "cherry", "strawberry", "peach", "grape", "blackberry"];
    if (!(raw.smearWeek === null || raw.smearWeek === week) || !(raw.lipstick === null || keys2(raw.lipstick, ["colour", "untilWeek"]) && colours.includes(raw.lipstick.colour) && integer6(raw.lipstick.untilWeek, week, week + (raw.lipstick.colour === "strawberry" ? 2 : 4) - 1))) return false;
    const prints = raw.prints;
    if (!Array.isArray(prints) || Object.getPrototypeOf(prints) !== Array.prototype || prints.length > 6 || Reflect.ownKeys(prints).length !== prints.length + 1) return false;
    for (let i = 0; i < prints.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(prints, String(i));
      if (!entry?.enumerable || !("value" in entry) || !keys2(entry.value, ["from", "name", "colour", "region", "untilWeek"])) return false;
      const print = entry.value;
      if (![print.from, print.name].every((value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value) || !colours.includes(print.colour) || !["hand", "mouth", "breast", "ass", "armpit", "belly", "leg"].includes(print.region) || !integer6(print.untilWeek, week, week + (print.colour === "peach" ? 2 : 1) - 1)) return false;
    }
    if (!keys2(raw.gear, ["nipple", "vagina", "anus", "mouth"]) || !keys2(raw.doses, ["lust", "love", "berserker", "mindbreak"]) || !integer6(raw.lustOpen, 0, 100) || !integer6(raw.loveGain, 0, 10) || raw.loveGain > 0 && raw.doses.love !== week || !Object.values(raw.doses).every(previous) || !previous(raw.bookWeek) || ![raw.pheromoneUntil, raw.berserkUntil].every((v) => v === null || integer6(v, week)) || !Object.values(raw.gear).every((v) => v === null || keys2(v, ["itemId", "weeks"]) && integer6(v.itemId, 1) && integer6(v.weeks, 1))) return false;
    for (const part of Object.values(raw.parts)) if (!keys2(part, ["wear", "worn", "permanent", "load", "careWeek"]) || !integer6(part.wear, 0, 100) || !integer6(part.worn, 0, 3) || typeof part.permanent !== "boolean" || part.permanent && part.wear < 75 || !integer6(part.load, 0) || !previous(part.careWeek)) return false;
    const marks = raw.marks;
    if (!Array.isArray(marks) || Object.getPrototypeOf(marks) !== Array.prototype || marks.length > 5 || Reflect.ownKeys(marks).length !== marks.length + 1) return false;
    for (let i = 0; i < marks.length; i++) {
      const field2 = Object.getOwnPropertyDescriptor(marks, String(i));
      if (!field2?.enumerable || !("value" in field2)) return false;
      const mark = field2.value;
      if (!keys2(mark, ["region", "kind", "untilWeek"]) || !["hand", "mouth", "breast", "ass", "armpit", "belly", "leg"].includes(mark.region) || !["bruise", "scratch"].includes(mark.kind) || !integer6(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || keys2(raw.perfume, ["kind", "untilWeek"]) && ["fresh", "rose"].includes(raw.perfume.kind) && integer6(raw.perfume.untilWeek, week);
  } catch {
    return false;
  }
}
function checkNtrInvariants(state) {
  const count16 = (value) => Number.isSafeInteger(value) && value >= 0;
  const stat7 = (value) => count16(value) && value <= 100;
  const meter3 = (value) => stat7(value.live) && stat7(value.core) && value.live >= value.core;
  const invalid2 = () => failure("P1", "NTR invariant failed.");
  try {
    for (const npc of state.npcs) {
      const ntr = npc.ntr, week = state.city.world.week;
      const regularIds = ntr.regulars.map((man) => man.id), laneIds = ntr.lanes.map((lane) => lane.id);
      const expected = ["strangers", "r1", "r2", "r3"].filter((id4) => id4 === "strangers" || regularIds.includes(id4));
      if (ntr.regulars.length > NPC_NTR.regulars.max || new Set(regularIds).size !== regularIds.length || new Set(ntr.regulars.map((man) => man.name)).size !== ntr.regulars.length || ntr.regulars.some((man) => !["r1", "r2", "r3"].includes(man.id) || !man.name.trim() || man.name.length > 64 || !["free", "makers", "luminaries", "merchants", "bound"].includes(man.socialClass)) || laneIds.join(",") !== expected.join(",") || ntr.lanes.some((lane) => !meter3(lane)) || !meter3(ntr.sharing) || !count16(ntr.pleas) || !count16(ntr.caught) || ntr.caught > NPC_NTR.peek.caughtMax || ntr.lastView !== null && !Object.hasOwn(NPC_NTR.peek.views, ntr.lastView) || !["pure", "curious", "willing", "corrupted"].includes(ntr.lastTier) || typeof ntr.letGo !== "boolean" || typeof ntr.strayed !== "boolean") return invalid2();
      if (!(ntr.lastSceneWeek === null || count16(ntr.lastSceneWeek) && ntr.lastSceneWeek >= 1 && ntr.lastSceneWeek <= week) || ntr.doorstep !== null && (ntr.doorstep.week !== week - 1 || week < 2 || !laneIds.includes(ntr.doorstep.laneId) || !(ntr.doorstep.colour === null || ["lychee", "cherry", "strawberry", "peach", "grape", "blackberry"].includes(ntr.doorstep.colour)))) return invalid2();
      const planned = ntr.planned;
      if (planned) {
        const home = state.city.tiles.find((tile) => tile.id === npc.household.home)?.building?.typeId;
        const relation = npc.character.relationshipToPlayer;
        const parts5 = planned.kind === "harassment" ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct;
        if (home !== "retainers-hall" || !ntr.strayed && Math.floor((relation.affection + relation.attraction) / 2) < NPC_NTR.gate.bondMin || planned.week !== week && planned.week !== week + 1 || !["harassment", "encounter"].includes(planned.kind) || !laneIds.includes(planned.laneId) || !["post", ...NPC_NTR.venues].includes(planned.venue) || !Object.hasOwn(parts5, planned.part) || typeof planned.absent !== "boolean") return invalid2();
      }
      if (ntr.choice !== null && (!planned || !["intervene", "peek"].includes(ntr.choice)) || new Set(ntr.discovered).size !== ntr.discovered.length || ntr.discovered.some((id4) => !laneIds.includes(id4)) || ntr.confrontations.length > NPC_NTR.confrontationsMax || ntr.letGo && (ntr.choice !== null || ntr.confrontations.length > 0) || new Set(ntr.confrontations.map((card) => card.id)).size !== ntr.confrontations.length || ntr.confrontations.some((card) => !card.id.trim() || card.id.length > 64 || !laneIds.includes(card.laneId) || !["harassment", "encounter"].includes(card.kind) || !count16(card.week) || card.week < 1 || card.week > week) || Object.entries(ntr.boundaries).some(([id4, value]) => !laneIds.includes(id4) || !value || typeof value.harassment !== "boolean" || typeof value.encounter !== "boolean")) return invalid2();
      if (!validCondition(npc.condition, week) || !isNpcCondition(npc.condition, week)) return failure("P1", "NPC condition invariant failed.");
      for (const [part, record13] of Object.entries(npc.body)) {
        const bodyFailure = () => failure("P1", "NTR body invariant failed.");
        if (!Object.hasOwn(NPC_NTR.body.parts, part) || !record13 || !record13.acts || !record13.how || !["together", "cheating", "shared"].every((key) => count16(record13.how[key]))) return bodyFailure();
        let sum2 = 0n;
        for (const [act, partners] of Object.entries(record13.acts)) {
          if (act !== "earlier" && !NPC_NTR.body.parts[part].includes(act) || !partners || !Object.keys(partners).length) return bodyFailure();
          for (const [partner, value] of Object.entries(partners)) {
            if (!count16(value) || value === 0) return bodyFailure();
            if (partner !== "player" && !laneIds.includes(partner)) return failure("P1", "NTR body partner has no lane.");
            sum2 += BigInt(value);
          }
        }
        if (sum2 === 0n || sum2 !== BigInt(record13.how.together) + BigInt(record13.how.cheating) + BigInt(record13.how.shared)) return bodyFailure();
      }
    }
    return null;
  } catch {
    return invalid2();
  }
}
function checkPostTeams(state) {
  const buildings = new Map(state.city.tiles.map((tile) => [tile.id, tile.building]));
  const teams = /* @__PURE__ */ new Map();
  for (const npc of state.npcs) {
    if (npc.postTileId === null) {
      if (npc.postLead) return failure("P1", "A postless NPC leads a team.");
      continue;
    }
    const team = teams.get(npc.postTileId) ?? { count: 0, leads: 0 };
    team.count++;
    team.leads += Number(npc.postLead);
    teams.set(npc.postTileId, team);
  }
  for (const [id4, team] of teams) {
    const building = buildings.get(id4);
    const places = building && Object.hasOwn(NPC_POSTS.skills, building.typeId) ? building.typeId === "watch-house" ? NPC_POSTS.places["watch-house"] : NPC_POSTS.places.byLevel[building.level - 1] : 0;
    if (!places || team.count > places || team.leads !== 1)
      return failure("P1", "Post places or the single-lead rule failed.");
  }
  for (const [id4, row] of Object.entries(state.city.society.garrison)) {
    const building = buildings.get(id4);
    const count16 = row.soldiers + row.recruits.reduce((sum2, n) => sum2 + n, 0);
    if (!building?.enabled || building.typeId !== "military-barracks" || count16 <= 0 || count16 > building.workers)
      return failure("P1", "Garrison labels exceed the workers of an enabled Barracks.");
  }
  return null;
}

// packages/simulation/src/__tests__/guard-bot/run.ts
function startSession(run) {
  if (!Number.isSafeInteger(run.seed) || run.seed < 0 || run.seed > 4294967295 || !Number.isSafeInteger(run.weeks) || run.weeks < 1 || !["normal", "easy"].includes(run.difficulty))
    throw Error("Invalid guard run.");
  const result = createCharacterLifeSession(run.seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: "Guard Keeper" }, run.difficulty);
  if (!result.success) throw Error("Guard start failed: " + result.error.code + ": " + result.error.message);
  return result.value;
}
function typeOf(raw) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return "MALFORMED";
  const type = Object.getOwnPropertyDescriptor(raw, "type")?.value;
  return typeof type === "string" && ALL_COMMAND_TYPES.includes(type) ? type : "MALFORMED";
}
function finishWeek(state) {
  const society = state.city.society, card = society.pendingCard;
  const base = { expectedRevision: state.city.revision };
  if (card) {
    const stock = state.city.world.settlements[state.city.world.activeSettlementId].inventory;
    const option = crisisOptions(card.kind, {
      population: societyPopulation(society),
      goldMilli: stock.gold,
      security: society.order.security,
      promisePending: society.crisis.promise !== null
    }).find((row) => row.available);
    if (!option) throw Error("Pending crisis has no enabled answer.");
    return { type: "CHOOSE_CARD_OPTION", ...base, cardId: card.id, option: option.option };
  }
  if (state.player.purse.robbery) return { type: "ANSWER_ROBBERY", ...base, option: "let-go" };
  if (state.player.actions.pending) return { type: "ANSWER_REFUSAL", ...base, choice: "accept" };
  return { type: "END_WEEK", ...base, expectedWeek: state.city.world.week };
}
function forcedCommand(state, actions) {
  if (state.city.phase === "report") return { type: "NEXT_WEEK", expectedRevision: state.city.revision };
  return actions >= 12 ? finishWeek(state) : null;
}
function matchesForced(raw, expected) {
  if (!expected || raw === null || typeof raw !== "object" || Array.isArray(raw)) return false;
  const keys2 = Object.keys(expected);
  return Object.keys(raw).length === keys2.length && keys2.every((key) => Object.hasOwn(raw, key) && Object.getOwnPropertyDescriptor(raw, key)?.value === expected[key]);
}
function advanced(before, next, type) {
  if (type === "END_WEEK") return next.city.phase === "report" && next.city.world.week === before.city.world.week + 1;
  if (type === "NEXT_WEEK") return next.city.phase === "planning" && next.city.world.week === before.city.world.week;
  if (type === "CHOOSE_CARD_OPTION") return next.city.society.pendingCard === null;
  if (type === "ANSWER_ROBBERY") return next.player.purse.robbery === null;
  if (type === "ANSWER_REFUSAL") return next.player.actions.pending === null;
  return false;
}
function refusalProbe(before, raw, execute) {
  const probe = structuredClone(before), hash = saveHash(probe);
  let thrown;
  try {
    execute(probe, structuredClone(raw));
  } catch (error2) {
    thrown = { value: error2 };
  }
  if (saveHash(probe) !== hash)
    return { property: "P2", step: 0, message: "refusal changed its unfrozen input" };
  return thrown ? { property: "P6", step: 0, message: "Command threw: " + String(thrown.value) } : null;
}
function workshopReason(state, raw) {
  if (raw === null || typeof raw !== "object") return "invalid-command";
  const id4 = Object.getOwnPropertyDescriptor(raw, "tileId")?.value;
  const recipeId = Object.getOwnPropertyDescriptor(raw, "recipeId")?.value;
  if (typeof id4 !== "string") return "invalid-tile-id";
  const tile = state.city.tiles.find((row) => row.id === id4);
  if (!tile) return "unknown-tile";
  const b = tile.building;
  if (!b) return "no-building";
  if (!b.enabled) return "disabled:" + b.typeId;
  const recipe = typeof recipeId === "string" && Object.hasOwn(RECIPES, recipeId) ? RECIPES[recipeId] : void 0;
  if (!recipe) return "unknown-recipe";
  return recipe.workshops.includes(b.typeId) ? "enabled-compatible" : "wrong-kind:" + b.typeId;
}
function createNtrTierTracker() {
  const reached = { curious: /* @__PURE__ */ new Set(), willing: /* @__PURE__ */ new Set(), corrupted: /* @__PURE__ */ new Set() };
  let observedThroughWeek = 0;
  return {
    observe(npcs, workWeek) {
      if (!Number.isSafeInteger(workWeek) || workWeek < 0 || workWeek > 40) return;
      observedThroughWeek = Math.max(observedThroughWeek, workWeek);
      for (const npc of npcs) {
        const live = Math.max(...npc.ntr.lanes.map((lane) => lane.live));
        for (const tier2 of ["curious", "willing", "corrupted"])
          if (live >= NPC_NTR.tiers[tier2]) reached[tier2].add(npc.character.id);
      }
    },
    snapshot() {
      return {
        targetWeek: 40,
        observedThroughWeek,
        reached: { curious: reached.curious.size, willing: reached.willing.size, corrupted: reached.corrupted.size }
      };
    }
  };
}
function runGuard(run, opts = {}) {
  let state = startSession(run), actions = 0, reportDrawn = false, mustProbeFall = false;
  const stalledAttempts = /* @__PURE__ */ new Map();
  const ntrTiers = run.weeks >= 40 ? createNtrTierTracker() : void 0;
  const random = createSeededRandom(run.seed), execute = opts.execute ?? executeCharacterLifeCommand;
  const result = {
    commands: [],
    hashes: [],
    coverage: Object.fromEntries(
      [...ALL_COMMAND_TYPES, "MALFORMED"].map((type) => [type, { tried: 0, accepted: 0 }])
    ),
    weeksPlayed: 0,
    fallen: false,
    failure: null
  };
  if (opts.reloadAt !== void 0 && (!Number.isSafeInteger(opts.reloadAt) || opts.reloadAt < 1))
    throw Error("reloadAt must be a positive step.");
  while (mustProbeFall || result.weeksPlayed < run.weeks) {
    if (opts.commands && result.commands.length >= opts.commands.length) break;
    let raw;
    if (opts.commands) raw = structuredClone(opts.commands[result.commands.length]);
    else if (mustProbeFall) raw = drawCommand(state, random);
    else if (state.city.phase === "report") {
      if (!reportDrawn && random() < 0.25) raw = drawMalformed(state, random);
      else raw = { type: "NEXT_WEEK", expectedRevision: state.city.revision };
      reportDrawn = true;
    } else raw = actions >= 12 ? finishWeek(state) : drawCommand(state, random);
    const before = deepFreeze(structuredClone(state)), beforeText = JSON.stringify(before);
    const wasFallen = before.city.society.crisis.stage === "fallen";
    const forced = wasFallen ? null : forcedCommand(before, actions);
    result.commands.push(structuredClone(raw));
    const step = result.commands.length, type = typeOf(raw);
    result.coverage[type].tried++;
    const forcedAttempt = matchesForced(result.commands[step - 1], forced);
    let outcome2;
    try {
      outcome2 = execute(before, raw);
    } catch (error2) {
      outcome2 = { thrown: error2 };
    }
    let failure2 = checkStep(before, beforeText, outcome2, true);
    if (!("thrown" in outcome2) && !outcome2.success) {
      const error2 = outcome2.error;
      if (typeof error2?.code === "string" && error2.code.trim() && typeof error2?.message === "string" && error2.message.trim()) {
        const detail = opts.onRefusal && type === "PLACE_CRAFT_ORDER" && error2.code === "NO_WORKSHOP" ? workshopReason(before, raw) : void 0;
        opts.onRefusal?.(type, error2.code, error2.message, step, detail);
      }
      const probe = refusalProbe(before, raw, execute);
      if (probe && (probe.property === "P2" || !failure2)) failure2 = probe;
    }
    const fallenRefusal = !("thrown" in outcome2) && !outcome2.success && outcome2.error?.code === "CITY_FALLEN";
    if (!failure2 && wasFallen !== fallenRefusal) failure2 = {
      property: "P6",
      step,
      message: wasFallen ? "Fallen input must refuse with CITY_FALLEN." : "CITY_FALLEN refusal from a live city."
    };
    if (!failure2 && !("thrown" in outcome2) && outcome2.success)
      failure2 = checkHeadcount(before, raw, outcome2);
    const progressed = !failure2 && !("thrown" in outcome2) && outcome2.success && advanced(before, outcome2.next, type);
    if (progressed) stalledAttempts.delete(type);
    else if (forcedAttempt) {
      const attempts = (stalledAttempts.get(type) ?? 0) + 1;
      stalledAttempts.set(type, attempts);
      if (!failure2 && attempts >= 3) failure2 = {
        property: "P6",
        step,
        message: `Forced ${type} did not advance after 3 attempts.`
      };
    }
    if (!("thrown" in outcome2) && outcome2.success) result.coverage[type].accepted++;
    if (!failure2 && !("thrown" in outcome2) && outcome2.success) state = outcome2.next;
    result.hashes.push(saveHash(state));
    if (failure2) {
      result.failure = { ...failure2, step };
      break;
    }
    if (wasFallen && fallenRefusal) {
      result.fallen = true;
      break;
    }
    if (type === "END_WEEK" && progressed) {
      result.weeksPlayed++;
      ntrTiers?.observe(state.npcs, before.city.world.week);
      actions = 0;
      reportDrawn = false;
    } else if (before.city.phase === "planning") actions++;
    if (type === "NEXT_WEEK" && progressed) reportDrawn = false;
    mustProbeFall = state.city.society.crisis.stage === "fallen";
    if (mustProbeFall) result.fallen = true;
    if (step === opts.reloadAt) {
      if (state.city.phase !== "planning") throw Error("reloadAt must end in Planning.");
      const decoded = deserializeCharacterLifeSave(saveText(state));
      if (!decoded.success) throw Error("Guard reload failed: " + decoded.error.code);
      state = decoded.state;
      result.reloadAt = step;
    }
  }
  if (ntrTiers) {
    result.ntrTiers = ntrTiers.snapshot();
    if (!opts.commands && !opts.execute) console.log("GUARD_NTR_TIERS " + JSON.stringify({ run, ...result.ntrTiers }));
  }
  if (result.failure && !opts.commands && !opts.execute)
    console.error("GUARD_BOT_REPLAY " + JSON.stringify(toReplay(run, result)));
  return result;
}
function toReplay(run, result, reference) {
  if (!result.failure) throw Error("Only a failed result can become a failure replay.");
  const { step, property, message } = result.failure;
  if (property === "P5" && result.reloadAt === void 0) throw Error("P5 replay requires a Planning reload step.");
  const paired = property === "P4" && reference !== void 0;
  return {
    version: paired ? 2 : 1,
    ...run,
    commands: structuredClone(result.commands),
    failingStep: step,
    property,
    message,
    saveHashBefore: step === 1 ? saveHash(startSession(run)) : result.hashes[step - 2],
    ...result.reloadAt === void 0 ? {} : { reloadAt: result.reloadAt },
    ...paired ? { hashes: structuredClone(result.hashes), reference: {
      commands: structuredClone(reference.commands),
      hashes: structuredClone(reference.hashes),
      ...reference.reloadAt === void 0 ? {} : { reloadAt: reference.reloadAt }
    } } : {}
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  core,
  execute,
  persistence,
  runGuard
});
