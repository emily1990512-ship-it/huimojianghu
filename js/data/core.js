// ==================== 核心配置数据 ====================
const CoreData = {
  version: "2.0.0",

  constants: {
    maxLevel: 500,
    maxInventorySlots: 200,
    baseBagSlots: 30,
    minHitRate: 0,
    maxHitRate: 999,
    maxDodgeRate: 999,
    baseCritDamage: 1.5,
    maxCritDamage: 2.0,
    minDamageRatio: 0.15,
    damageFluctuation: [0.95, 1.05],
    cultivationCostBase: 4,
    breakthroughBaseRate: 50,
    breakthroughVitFactor: 0.3,
    maxBreakthroughRate: 80,
    silverCarryLimit: 9999999,
    offlineMaxHours: 12
  },

  meridians: {
    types: [
      { id: "ren", name: "任脉", effectPerLevel: { weaponDamage: 1 } },
      { id: "du", name: "督脉", effectPerLevel: { fistDamage: 1 } },
      { id: "chong", name: "冲脉", effectPerLevel: { defense: 3, hpMp: 2 } },
      { id: "dai", name: "带脉", effectPerLevel: { expPotential: 3 } }
    ],
    costTable: [
      { level: 1, cost: 3 }, { level: 2, cost: 6 }, { level: 3, cost: 10 },
      { level: 4, cost: 18 }, { level: 5, cost: 30 }, { level: 6, cost: 50 },
      { level: 7, cost: 80 }, { level: 8, cost: 130 }, { level: 9, cost: 200 }
    ],
    restrictions: {
      maxLevelDiff: 2,
      chongDiffFormula: "abs((ren + du)/2 - chong) <= 1"
    }
  },

  lifeSkillEffects: {
    gatherSuccessBase: 70, successPerLevel: 0.5,
    baseCountPer10Level: 1, maxCount: 5,
    rareProbPer20Level: [1, 2, 3, 4, 5, 6]
  },

  lifeSkillExp: [
    { level: 1, exp: 0 }, { level: 2, exp: 20 }, { level: 3, exp: 50 },
    { level: 4, exp: 90 }, { level: 5, exp: 140 }, { level: 6, exp: 200 },
    { level: 7, exp: 270 }, { level: 8, exp: 350 }, { level: 9, exp: 440 },
    { level: 10, exp: 540 }
  ],

  offline: {
    maxHours: 12,
    potentialPerHour: { base: 0.5, factor: "intelligence" },
    gatherPerHour: { base: 0.2, factor: "lifeSkillLevel" },
    silverPerHour: { base: 2, factor: "level" },
    dangerMapTeleport: true
  },

  signInRewards: [
    { day: 1, rewards: [{ itemId: "silver", count: 1000 }, { itemId: "potion_hp_m", count: 5 }, { itemId: "potential", count: 200 }] },
    { day: 2, rewards: [{ itemId: "silver", count: 1500 }, { itemId: "potion_mp_m", count: 5 }, { itemId: "token_weihu", count: 1 }] },
    { day: 3, rewards: [{ itemId: "gold", count: 5 }, { itemId: "equip_green_weapon_box", count: 1 }] },
    { day: 4, rewards: [{ itemId: "silver", count: 2000 }, { itemId: "mat_purple_choice", count: 2 }] },
    { day: 5, rewards: [{ itemId: "gold", count: 10 }, { itemId: "equip_blue_choice", count: 1 }] },
    { day: 6, rewards: [{ itemId: "silver", count: 3000 }, { itemId: "shard_choice", count: 1 }] },
    { day: 7, rewards: [{ itemId: "gold", count: 20 }, { itemId: "equip_orange_newbie_ring", count: 1 }] }
  ],

  signInStreakRewards: [
    { days: 3, rewards: [{ itemId: "gold", count: 10 }, { itemId: "enhance_stone_super", count: 3 }], name: "三日坚守" },
    { days: 7, rewards: [{ itemId: "gold", count: 30 }, { itemId: "shard_choice", count: 3 }], name: "七日之约" },
    { days: 14, rewards: [{ itemId: "gold", count: 60 }, { itemId: "equip_purple_choice", count: 1 }], name: "半月苦修" },
    { days: 30, rewards: [{ itemId: "gold", count: 150 }, { itemId: "equip_orange_choice", count: 1 }, { itemId: "title_senior", count: 1 }], name: "一月风雨" }
  ],

  growthFunds: [
    { id: "fund_basic", name: "初级基金", price: 50, milestones: [10, 20, 30, 40, 50], totalReturn: 100 },
    { id: "fund_advanced", name: "高级基金", price: 200, milestones: [60, 80, 100, 150, 200], totalReturn: 500 },
    { id: "fund_ultimate", name: "终极基金", price: 500, milestones: [250, 300, 350, 400, 500], totalReturn: 1500 }
  ],

  notebookAccelerate: { dailyCostPerDay: 2, totalCostFormula: "remainingDays * 2" },

  // ========== Phase 1: 掉落系统双轨 + 运气系统 ==========
  dropSystem: {
    // 碎片系统：普通怪物稳定掉落碎片，10个合成1件装备
    fragmentShardDrop: {
      probability: 0.5,           // 50%概率掉落碎片
      countPerDrop: 1,            // 每次掉落1个
      fragmentId: "item_equipment_fragment",
      fragmentsPerCraft: 10,      // 10个碎片合成1件装备
      craftRewardQuality: "green" // 合成装备品质
    },
    // 直接掉装备（保留惊喜感）
    directEquipDrop: {
      bossProbability: 0.05,      // Boss 5%
      eliteProbability: 0.03,     // 精英 3%
      normalProbability: 0.01     // 普通 1%
    },
    // 运气系统：累计战斗次数触发好运
    luckSystem: {
      battlesPerLuck: 10,         // 每10场战斗+1好运
      luckDropMultiplier: 2,      // 好运触发时掉落率×2
      luckPityIncrease: 3         // 失败保底+3
    }
  },

  // ========== Phase 2: 怪物词条系统 ==========
  monsterAffixSystem: {
    // 词条效果配置
    affixes: {
      "tough": { name: "坚韧", effect: { defense: 1.3 }, description: "防御力+30%" },
      "aggressive": { name: "狂暴", effect: { attack: 1.4 }, description: "攻击力+40%" },
      "swift": { name: "迅捷", effect: { dodge: 1.5, agi: 1.2 }, description: "闪避+50%, 敏捷+20%" },
      "weak_fire": { name: "易燃", effect: { vulnerability: 1.2, tags: ["fire_weak"] }, description: "火系伤害+20%" },
      "weak_ice": { name: "易冻", effect: { vulnerability: 1.2, tags: ["ice_weak"] }, description: "冰系伤害+20%" },
      "shield": { name: "护盾", effect: { shield: 0.2 }, description: "获得最大生命值20%的护盾" },
      "parry": { name: "格挡", effect: { blockRate: 0.25 }, description: "格挡率+25%" },
      "regeneration": { name: "再生", effect: { hpRegen: 0.05 }, description: "每回合回复最大生命值5%" },
      "chaos": { name: "混乱", effect: { randomAction: true }, description: "行动变得不可预测" }
    },
    // 词条组合池（按怪物类型）
    affixPools: {
      wolf: ["tough", "aggressive", "weak_fire"],
      bandit: ["aggressive", "swift", "parry"],
      cultist: ["regeneration", "shield", "weak_ice"],
      beast: ["tough", "aggressive", "regeneration"],
      elemental: ["weak_fire", "weak_ice", "shield"],
      undead: ["regeneration", "parry", "chaos"],
      default: ["tough", "aggressive", "swift"]
    },
    // 词条选择概率
    affixesPerMonster: { min: 1, max: 2 }
  },

  // ========== Phase 2: 环境系统 ==========
  environmentSystem: {
    environments: {
      "rainstorm": { name: "暴雨", effect: { speedReduction: 0.7, hitReduction: 0.85 }, description: "命中率↓, 速度↓" },
      "heatwave": { name: "高温", effect: { fireDamage: 1.3, iceDamage: 0.7 }, description: "火系+30%, 冰系-30%" },
      "snowstorm": { name: "暴雪", effect: { iceDamage: 1.3, fireDamage: 0.7 }, description: "冰系+30%, 火系-30%" },
      "twilight": { name: "暮色", effect: { dodgeBonus: 1.2 }, description: "闪避+20%" },
      "moonlight": { name: "月光", effect: { magicBonus: 1.2 }, description: "魔法伤害+20%" },
      "normal": { name: "平常", effect: {}, description: "无特殊效果" }
    },
    probability: 0.4,  // 40%概率触发特殊环境
    durationTurns: 999 // 整个战斗维持
  },

  // ========== Phase 3: 江湖事件标签效果 ==========
  jianghuTagEffects: {
    "dragon_slayer": { name: "屠龙者", effect: { dragonDamage: 1.2, dragonExpBonus: 1.1 }, condition: "killedBosses.includes('boss_qinglong')" },
    "black_wind_terror": { name: "黑风克星", effect: { heifengAreaDamage: 1.15, heifengKillBonus: 1.05 }, condition: "killedBosses.includes('boss_heifeng')" },
    "cultist_annihilator": { name: "邪教克星", effect: { cultistDamage: 1.1 }, condition: "killedBosses.includes('boss_hala')" },
    "legendary_warrior": { name: "传奇战士", effect: { allDamage: 1.05 }, condition: "totalKills > 1000" },
    "kind_hero": { name: "善良侠客", effect: { npcDiscountRate: 0.9, shopPrice: 0.9 }, condition: "morality > 200" },
    "death_god": { name: "死神", effect: { allDamage: 1.08 }, condition: "totalKills > 3000" }
  },

  // ========== Phase 4: 技能组合系统 ==========
  skillCombinationSystem: {
    combinations: {
      "explosive_damage": {
        name: "单体爆发",
        skills: ["skill_type_sword", "skill_type_internal", "skill_type_lightfoot"],
        effects: { attackBonus: 1.5, damageMultiplier: 1.3, mpCost: 1.2 },
        description: "伤害+50%, 消耗蓝+20%"
      },
      "crowd_control": {
        name: "群体控制",
        skills: ["skill_type_staff", "skill_type_lightfoot"],
        effects: { stunRate: 2.0, knockdownRate: 1.5, damageMultiplier: 0.8 },
        description: "控制率×2, 伤害-20%"
      },
      "survival_sustain": {
        name: "续航生存",
        skills: ["skill_type_fist", "skill_type_lightfoot"],
        effects: { healingEfficiency: 1.5, defenseBonus: 1.2, damageMultiplier: 0.9 },
        description: "回复效率+50%, 防御+20%"
      }
    }
  },

  autoBattlePriorities: {
    taiji: [
      { trickId: "trick_tj_xianrenzhilu", condition: "enemy.dodge >= 30" },
      { trickId: "trick_tj_banlanchui", condition: "player.taiChiStacks >= 5" },
      { trickId: "trick_tj_yuanzhuanruyi", condition: "player.mp < player.maxMp * 0.3" },
      { trickId: "trick_tj_yunshou", condition: "player.taiChiStacks >= 3" },
      { trickId: "trick_tj_zhidongdaxi", condition: "enemy.hit >= 70" },
      { trickId: "trick_tj_lanquewei", condition: "always" }
    ],
    gaibang: [
      { trickId: "trick_gb_lishe", condition: "enemy.hp < enemy.maxHp * 0.3" },
      { trickId: "trick_gb_jianlong", condition: "enemy.defense > player.attack * 0.6" },
      { trickId: "trick_gb_kanglong", condition: "player.mp >= player.maxMp * 0.5" },
      { trickId: "trick_gb_tianxiawugou", condition: "enemy.count >= 2" },
      { trickId: "trick_gb_bangdashuangquan", condition: "always" }
    ],
    xueshan: [
      { trickId: "trick_xs_xuebeng", condition: "enemy.frostStacks >= 3" },
      { trickId: "trick_xs_bingfengdiche", condition: "!enemy.hasStatus('freeze')" },
      { trickId: "trick_xs_fengxuemanian", condition: "enemy.frostStacks < 2" },
      { trickId: "trick_xs_bingfengsanchi", condition: "always" }
    ],
    xuedao: [
      { trickId: "trick_xd_xuemojiangshi", condition: "player.hp < player.maxHp * 0.5" },
      { trickId: "trick_xd_xuerenzhan", condition: "enemy.hp > enemy.maxHp * 0.5" },
      { trickId: "trick_xd_xueshazhang", condition: "enemy.hp < enemy.maxHp * 0.3" },
      { trickId: "trick_xd_xueguangyishan", condition: "player.hp >= player.maxHp * 0.7" },
      { trickId: "trick_xd_xueshouyin", condition: "always" }
    ],
    yunv: [
      { trickId: "trick_yn_caidiezhuorenyi", condition: "player.dodgedLastTurn" },
      { trickId: "trick_yn_queshangxintou", condition: "player.hp < player.maxHp * 0.5" },
      { trickId: "trick_yn_liuyesuirenxiao", condition: "enemy.hit >= 70" },
      { trickId: "trick_yn_chunfengfurenzui", condition: "always" }
    ],
    xiaoyao: [
      { trickId: "trick_ts_yangchunbaixue", condition: "enemy.mp < enemy.maxMp * 0.3" },
      { trickId: "trick_xy_shangfeijue", condition: "!enemy.hasStatus('internal_injury')" },
      { trickId: "trick_ts_yangguansandie", condition: "always" }
    ]
  },

  controlWeights: {
    hard: { name: "硬控（无法行动）", weight: 100, examples: ["freeze", "stun", "bind"] },
    soft: { name: "软控（行动限制）", weight: 60, examples: ["disarm", "silence"] },
    weak: { name: "弱控（属性削弱）", weight: 30, examples: ["hitDown", "dodgeDown", "defenseDown"] },
    none: { name: "无控制", weight: 0 }
  },

  // ========== 强化规则 ==========
enhance: {
    qualityMaxLevel: {
      white: 3, green: 6, blue: 9, purple: 12, orange: 15, red: 18
    },
    failPityIncrease: 5,
    qualityMap: {
      0: "white", 1: "white", 2: "white",
      3: "green", 4: "green", 5: "green",
      6: "blue", 7: "blue", 8: "blue",
      9: "purple", 10: "purple", 11: "purple",
      12: "orange", 13: "orange", 14: "orange",
      15: "red", 16: "red", 17: "red", 18: "red"
    },
    attrMultiplier: {
      0: 1.0, 1: 1.0, 2: 1.0,
      3: 1.15, 4: 1.15, 5: 1.15,
      6: 1.3, 7: 1.3, 8: 1.3,
      9: 1.5, 10: 1.5, 11: 1.5,
      12: 1.7, 13: 1.7, 14: 1.7,
      15: 2.2, 16: 2.2, 17: 2.2, 18: 2.5
    },
    stages: [
      { from: 1, to: 3, successRate: 100, penalty: 0, bonusPerLevel: 0.05 },
      { from: 4, to: 6, successRate: 85, penalty: 0, bonusPerLevel: 0.05 },
      { from: 7, to: 9, successRate: 70, penalty: 0, bonusPerLevel: 0.05 },
      { from: 10, to: 12, successRate: 55, penalty: 1, bonusPerLevel: 0.07 },
      { from: 13, to: 15, successRate: 40, penalty: 1, bonusPerLevel: 0.17 },
      { from: 16, to: 18, successRate: 25, penalty: 1, bonusPerLevel: 0.10 }
    ]
  },

  decompose: {
    baseStone: {
      white: 'enhance_stone_low',
      green: 'enhance_stone_low',
      blue: 'enhance_stone_mid',
      purple: 'enhance_stone_high',
      orange: 'enhance_stone_super',
      red: 'enhance_stone_top'
    },
    baseStoneCount: {
      white: 1, green: 2, blue: 3, purple: 4, orange: 5, red: 6
    }
  },

  // ========== 宝石与孔位规则 ==========
  gem: {
    unlockSlotCost: [
      { from: 2, to: 3, gold: 8 },
      { from: 3, to: 4, gold: 15 }
    ],
    safeRemoveCost: 3
  },

  // 门派与武器类型映射（学习限制用）
  sectWeaponMap: {
    sword:  { sectId: 'sword',  weaponType: 'sword', weaponName: '剑' },
    blade:  { sectId: 'blade',  weaponType: 'blade', weaponName: '刀' },
    staff:  { sectId: 'staff',  weaponType: 'staff', weaponName: '棍' },
    spear:  { sectId: 'spear',  weaponType: 'spear', weaponName: '枪' },
    dart:   { sectId: 'dart',   weaponType: 'dart',  weaponName: '暗器' },
    fist:   { sectId: 'fist',   weaponType: 'fist',  weaponName: '拳脚' }
  },

  // 武器类型到门派的映射
  weaponTypeToSect: {
    sword: 'sword',
    blade: 'blade',
    staff: 'staff',
    spear: 'spear',
    dart:  'dart',
    fist:  'fist'
  },

  SPECIAL_STATS: [
    "critRate", "critDamage", "comboRate", "lifesteal", "bleed",
    "pierce", "trueDamage", "counterRate", "reflectRate",
    "freezeRate", "regenHp", "regenMp"
  ],

  WEAPON_BASIC_SKILL: {
    sword: "basic_sword",
    blade: "basic_blade",
    staff: "basic_staff",
    spear: "basic_spear",
    dart:  "basic_dart",
    fist:  "basic_fist"
  },

  SKILL_STAGE_NAMES: {
    1:   "入门菜鸟",
    100: "融会贯通",
    300: "炉火纯青",
    500: "绝世风采"
  },

  // ========== Phase 4: 副本分支系统 ==========
  dungeonBranches: {
    branchTypes: {
      "hard": { name: "深渊路线", difficulty: 1.5, dropRate: 1.3, description: "敌人强悍，但掉落丰厚" },
      "normal": { name: "常规路线", difficulty: 1.0, dropRate: 1.0, description: "平衡难度和收益" },
      "hidden": { name: "隐藏路线", difficulty: 1.2, dropRate: 1.5, description: "需要特殊条件解锁，奖励独特" }
    },
    unlockedConditions: {
      hidden: { requiresEquip: true, requiresSkillLevel: 200, description: "穿戴蓝色以上装备，技能等级200+" }
    }
  },

  // ========== Phase 5: 事件副本周期系统 ==========
  eventDungeonSystem: {
    generatePerWeek: 2,  // 每周生成2个限时副本
    eventDungeons: [
      { id: "event_bandit_siege", name: "山寨聚义", enemies: ["mob_bandit_sword", "mob_bandit_sword", "mob_bandit_elite"], reward: "event_loot_1" },
      { id: "event_secret_realm", name: "秘境探险", enemies: ["mob_stone_beast", "mob_ancient_guardian"], reward: "event_loot_2" },
      { id: "event_merchant_invasion", name: "奸商来袭", enemies: ["mob_maskman", "mob_flower_thief"], reward: "event_loot_3" }
    ]
  },

  // ========== Phase 5: NPC故事线系统 ==========
  npcStorylineSystem: {
    storyMilestones: [50, 100, 150, 200],
    storyRewards: {
      50: { description: "NPC邀请冒险", reward: { adventure: true } },
      100: { description: "获得好感装备", reward: { equipment: true } },
      150: { description: "获得独占技能书", reward: { skillBook: true } },
      200: { description: "NPC加入队伍", reward: { companion: true } }
    }
  },

  // ========== Phase 5: 传奇Boss系统 ==========
  legendaryBossSystem: {
    unlockCondition: 100,  // 击杀同一Boss 100次
    legendaryProperties: {
      hp: 2.0,            // HP×2
      damage: 1.5,        // 伤害×1.5
      dropQuality: "blue" // 掉落蓝装
    }
  },

affixPool: {
  attributes: [
    { id: "affix_str", name: "臂力", type: "fixed", stat: "str", valueRange: [20, 60], slots: ["weapon","necklace","ring"] },
    { id: "affix_agi", name: "身法", type: "fixed", stat: "agi", valueRange: [20, 60], slots: ["necklace","ring","shoes"] },
    { id: "affix_vit", name: "根骨", type: "fixed", stat: "vit", valueRange: [20, 60], slots: ["armor","pants","shoes"] },
    { id: "affix_foc", name: "定力", type: "fixed", stat: "foc", valueRange: [20, 60], slots: ["armor","pants","necklace"] }
  ],
  percent: [
    { id: "affix_atk_pct", name: "攻击力%", type: "percent", stat: "attack", valueRange: [3, 10], slots: ["weapon","necklace","ring"] },
    { id: "affix_def_pct", name: "防御力%", type: "percent", stat: "defense", valueRange: [3, 15], slots: ["armor","pants","necklace","ring","shoes"] },
    { id: "affix_hp_pct", name: "生命值%", type: "percent", stat: "maxHp", valueRange: [3, 15], slots: ["armor","pants","shoes"] },
    { id: "affix_dodge_pct", name: "闪避率%", type: "percent", stat: "dodgeRate", valueRange: [5, 15], slots: ["necklace","shoes"] },
    { id: "affix_hit_pct", name: "命中率%", type: "percent", stat: "hitRate", valueRange: [5, 15], slots: ["weapon","necklace","ring","shoes"] }
  ],
  special: [
    { id: "affix_crit_rate", name: "暴击率%", type: "percent", stat: "critRate", valueRange: [3, 10], slots: ["weapon","ring"] },
    { id: "affix_crit_dmg", name: "暴击伤害%", type: "percent", stat: "critDamage", valueRange: [10, 50], slots: ["weapon","ring"] },
    { id: "affix_counter_rate", name: "反击率%", type: "percent", stat: "counterRate", valueRange: [5, 15], slots: ["weapon","necklace","shoes"] },
    { id: "affix_reflect_rate", name: "反伤率%", type: "percent", stat: "reflectRate", valueRange: [5, 15], slots: ["armor","pants"] },
    { id: "affix_combo_rate", name: "连击率%", type: "percent", stat: "comboRate", valueRange: [3, 8], slots: ["weapon","shoes"] },
    { id: "affix_pierce_rate", name: "穿甲率%", type: "percent", stat: "pierce", valueRange: [3, 8], slots: ["weapon","ring"] },
    { id: "affix_lifesteal_rate", name: "吸血率%", type: "percent", stat: "lifesteal", valueRange: [2, 8], slots: ["weapon","necklace","ring"] },
    { id: "affix_true_dmg_rate", name: "真伤率%", type: "percent", stat: "trueDamage", valueRange: [2, 8], slots: ["weapon","ring"] },
    { id: "affix_dmg_reduce_rate", name: "减伤率%", type: "percent", stat: "damageReduction", valueRange: [4, 10], slots: ["armor","pants","shoes"] },
    { id: "affix_block_rate", name: "格挡率%", type: "percent", stat: "blockRate", valueRange: [5, 15], slots: ["weapon","armor"] },
    { id: "affix_freeze_rate", name: "冰控率%", type: "percent", stat: "freezeRate", valueRange: [3, 10], slots: ["weapon","necklace"] },
    { id: "affix_regen_hp_rate", name: "回血%/回合", type: "percent", stat: "regenHp", valueRange: [1, 5], slots: ["armor","pants","necklace"] },
    { id: "affix_regen_mp_rate", name: "回内%/回合", type: "percent", stat: "regenMp", valueRange: [1, 5], slots: ["armor","pants","necklace"] },
    { id: "affix_crit_dmg_reduce", name: "受暴伤降低%", type: "percent", stat: "critDamageReduce", valueRange: [20, 40], slots: ["armor","pants","shoes"] },
    { id: "affix_ignore_dodge", name: "无视闪避率%", type: "percent", stat: "ignoreDodge", valueRange: [5, 15], slots: ["shoes"] },
    { id: "affix_counter_on_dodge", name: "闪避后反击率%", type: "percent", stat: "counterOnDodge", valueRange: [15, 30], slots: ["necklace","shoes"] },
    { id: "affix_surehit", name: "必中概率%", type: "percent", stat: "sureHit", valueRange: [1, 5], slots: ["weapon"] }
  ]
}

};

// 统一颜色常量
const COLORS = {
  // 品质
  qualityWhite:  '#8c8c8c',
  qualityGreen:  '#2d7d2d',
  qualityBlue:   '#2d5f8c',
  qualityPurple: '#7d2d8c',
  qualityOrange: '#cc7a2d',
  qualityRed:    '#cc3232',

  // 战斗
  battlePlayerLog: '#4a8ad4',
  battleEnemyLog:  '#cc3232',
  battleSystemLog: '#8a7a52',
  battleCritDmg:   '#ff6b2b',
  battleNormalDmg: '#b53434',
  battleTrueDmg:   '#ffffff',
  battleHeal:      '#6bff6b',
  battleHpBar:     '#b53434',
  battleMpBar:     '#4a8ad4',
  battleShield:    '#c8960c',

  // 状态
  statusFreeze: '#5bc0de',
  statusPoison: '#6b8e23',
  statusBleed:  '#8b0000',
  statusBurn:   '#ff4500',
  statusStun:   '#9932cc',
  statusBuff:   '#ffd700',
  statusDebuff: '#a52a2a',

  // 对话
  dialogueSpeaker: '#c8960c',
  dialogueText:    '#f5eedc',
  dialogueSkill:   '#5bc0de',
  dialoguePlace:   '#6b8e23',
  dialogueNumber:  '#ffd700',
  dialoguePlayer:  '#87ceeb',
  dialogueFavor:   '#ff69b4',

  // 提示
  toastSuccess: '#6bff6b',
  toastWarning: '#ffa500',
  toastError:   '#ff6b6b',
  toastInfo:    '#ffffff',
  toastEvent:   '#ffd700',

  // 按钮
  btnPrimary:  '#3d2b18',
  btnDanger:   '#a52a2a',
  btnDisabled: '#808080'
};
window.COLORS = COLORS;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CoreData;
}