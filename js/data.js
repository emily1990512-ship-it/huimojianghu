// ==================== 组装 GameData ====================
const GameData = {
  version: CoreData.version,
  constants: CoreData.constants,
  meridians: CoreData.meridians,
  reborn: CoreData.reborn,
  reforge: CoreData.reforge,
  lifeSkillEffects: CoreData.lifeSkillEffects,
  lifeSkillExp: CoreData.lifeSkillExp,
  offline: CoreData.offline,
  signInRewards: CoreData.signInRewards,
  signInStreakRewards: CoreData.signInStreakRewards || [],
  growthFunds: CoreData.growthFunds,
  notebookAccelerate: CoreData.notebookAccelerate,
  autoBattlePriorities: CoreData.autoBattlePriorities,
  controlWeights: CoreData.controlWeights,
  
// data.js 中替换原有的技能相关引用
skills: [].concat(
    SkillsBasic.skills,
    SkillsSword.skills,
    SkillsFist.skills,
    SkillsBlade.skills,
    SkillsStaff.skills,
    SkillsSpear.skills,
    SkillsDart.skills,
    SkillsInternal.skills,
    SkillsLightfoot.skills,
    SkillsExtra.skills
),

tricks: [].concat(
    SkillsBasic.tricks,
    SkillsSword.tricks,
    SkillsFist.tricks,
    SkillsBlade.tricks,
    SkillsStaff.tricks,
    SkillsSpear.tricks,
    SkillsDart.tricks,
    SkillsInternal.tricks,
    SkillsLightfoot.tricks,
    SkillsExtra.tricks
),
  
  items: ItemsData.items,
  equipmentTemplates: ItemsData.equipmentTemplates,
  equipmentBase: ItemsData.equipmentBase || [],
  affixPool: CoreData.affixPool || {},
  gemPool: ItemsData.gemPool,
  sets: ItemsData.sets || [],
  recipes: ItemsData.recipes,
  
  monsters: MonstersData.monsters,
  dropTables: MonstersData.dropTables,
  bossQinglongStages: MonstersData.bossQinglongStages,
  bossRebornCoeff: MonstersData.bossRebornCoeff,
  dungeonSweep: MonstersData.dungeonSweep,
  
  maps: MapsData.maps,
  resources: MapsData.resources,
  
  npcs: NpcsData.npcs,
  favorLevels: NpcsData.favorLevels,
  sectRanks: NpcsData.sectRanks,
  sectDonate: NpcsData.sectDonate,
  partners: NpcsData.partners,
  
  quests: QuestsData.quests,
  dailyTasks: QuestsData.dailyTasks,
  activityChests: QuestsData.activityChests,
  
  shops: ShopsData.shops,
  beggarShardPool: ShopsData.beggarShardPool,
  blackMarketPool: ShopsData.blackMarketPool,
  blackMarketRefresh: ShopsData.blackMarketRefresh,
  
  events: EventsData.events,
  luckEffect: EventsData.luckEffect,
  moralityRanges: EventsData.moralityRanges,
  moralityActions: EventsData.moralityActions,
  
  titles: TitlesData.titles,
  
textPools: Object.assign({},
  TextPoolsBattle,
  TextPoolsEvent,
  TextPoolsQuest,
  TextPoolsNpc,
  TextPoolsMap,
  TextPoolsSystem
),
skillTexts: Object.assign({},
  SkillTextSword,
  SkillTextFist,
  SkillTextBlade,
  SkillTextStaff,
  SkillTextSpear,
  SkillTextDart
),
  spiritEyes: SpiritEyesData.eyes,
  sectLore: SectLoreData,
  combatStyles: CombatStyles,
  roguelikeBuffs: RoguelikeBuffs.buffs,
  acupointData: AcupointData,
  spiritTrials: SpiritTrialsData,
  combatStyleAffinities: CombatStyles.skillAffinities,
  monsterAffinities: CombatStyles.monsterAffinities,

  // P3修复：挂载每日目标数据到 GameData.goals
  goals: GoalsData,

  // P4修复：挂载社交好感里程碑数据到 GameData.socialData
  socialData: typeof SocialData !== 'undefined' ? SocialData : null,
};


// v3.0：合并新数据
if(typeof V3Data!=="undefined"){GameData.npcs=GameData.npcs.concat(V3Data.npcs);GameData.items=GameData.items.concat(V3Data.items);Object.assign(GameData.dropTables,V3Data.dropTables);GameData.tournamentBackupPool=V3Data.tournamentBackupPool;GameData.worldEventPool=V3Data.worldEventPool;}

window.GameData = GameData;