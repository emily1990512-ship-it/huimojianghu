// ==================== 数值基准表 ====================
const BalanceData = {
  // K值 = 50 + 目标等级 * 5
  getK(level) {
    return 50 + level * 5;
  },

  // 减伤率计算
  getDamageReduction(defense, level) {
    const K = this.getK(level);
    return Math.max(0, defense / (defense + K));
  },

  // 属性点价值
  attrValues: {
str: { attack: 2, parryChance: 0.2 },
agi: { hitRate: 1.0, dodgeRate: 0.3, initiative: 1 },
vit: { defense: 1.5, maxHp: 10, maxMp: 6, breakthrough: 1 },
int: { critRate: 0.1, cultivateCostReduction: 0.8, skillLevelBonus: 1 },
luck: { eventRate: 0.8, dropRate: 0.4 }
  },

  // 装备数值基准 (以100级为例)
  equipBase100: {
    white:  { attack: 20, defense: 15, affixCount: 0, affixRange: [0, 0] },
    green:  { attack: 35, defense: 25, affixCount: 1, affixRange: [3, 6] },
    blue:   { attack: 55, defense: 40, affixCount: 2, affixRange: [8, 12] },
    purple: { attack: 80, defense: 60, affixCount: 3, affixRange: [15, 22] },
    orange: { attack: 110, defense: 85, affixCount: 4, affixRange: [25, 35] },
    red:    { attack: 150, defense: 115, affixCount: 5, affixRange: [40, 55] }
  },

  getEquipBase(quality, level) {
    const base = this.equipBase100[quality];
    if (!base) return null;
    const scale = Math.pow(level / 100, 0.8);
    return {
      attack: Math.floor(base.attack * scale),
      defense: Math.floor(base.defense * scale),
      affixCount: base.affixCount,
      affixRange: [Math.floor(base.affixRange[0] * scale), Math.floor(base.affixRange[1] * scale)]
    };
  },

  skillGrowth: {
    basic: 0.3,
    jianghu_basic: 1.0,
    jianghu_advanced: 1.6,
    advanced: 1.8,
    ultimate: 3.0,
    ultimate_jianghu: 3.5
  },

  monsterBase: {
    level1: { attack: 13, defense: 6, hp: 100 }
  },

  getMonsterBase(level) {
    const att = Math.floor(10 * Math.pow(level, 0.8));
    const def = Math.floor(5 * Math.pow(level, 0.8));
    const hp = Math.floor(75 * Math.pow(level, 0.85));   // 150 → 75 血量减半
    return { attack: att, defense: def, hp: hp };
  },

  // 暴击抗性：怪物随等级自然获得（公式：level*0.25，上限40%）
  // 修复 P3：原上限60%过度压制暴击流，降低为40%使暴击流派在高等级仍可发挥作用
  getCritResist(level) {
    return Math.min(40, Math.floor(level * 0.25));
  },

  // 暴击伤害抗性：降低受到的暴击额外伤害（公式：level*0.1，上限25%）
  getCritDmgResist(level) {
    return Math.min(25, Math.floor(level * 0.1));
  },

  // 怪物等级过高时的属性衰减
  getMonsterLevelPenalty(monsterLevel, playerLevel) {
    const diff = monsterLevel - playerLevel;
    if (diff <= 5) return 1.0;
    if (diff <= 10) return 0.9;
    if (diff <= 20) return 0.75;
    return 0.6;
  },

  // ==================== 删除轮回后的属性补偿 ====================
  levelAttributeBonus: [
    { level: 50, points: 5 }, { level: 100, points: 5 },
    { level: 150, points: 5 }, { level: 200, points: 5 },
    { level: 250, points: 5 }, { level: 300, points: 5 },
    { level: 350, points: 5 }, { level: 400, points: 5 },
    { level: 450, points: 5 }, { level: 500, points: 5 }
  ],


  // ==================== 副本动态等级上限 ====================
  dungeonLevelCap: {
    weihu: 60,
    hala: 100,
    langhuan: 300,
    fengmo: 200,
    dragon_lair: 300
  },

  // ==================== 强化石掉落配置 ====================
  enhanceStoneDrop: {
    normal: { stoneId: 'enhance_stone_low', prob: 8 },
    elite:  { stoneId: 'enhance_stone_mid', prob: 15 },
    boss:   { stoneId: 'enhance_stone_high', prob: 30 },
    worldboss: { stoneId: 'enhance_stone_super', prob: 50 },
    qinglong:  { stoneId: 'enhance_stone_top', prob: 80 },
    langhuan50: { stoneId: 'enhance_stone_top', prob: 30 },
    langhuan60: { stoneId: 'enhance_stone_top', prob: 15, extraDrop: { id: 'enhance_stone_god', prob: 5 } },
    langhuan70: { stoneId: 'enhance_stone_god', prob: 100, count: 1 }
  },

  // ==================== 琅嬛福地首次通关奖励 ====================
  langhuanFirstRewards: {
    10: [{ id: 'gold', count: 5 }],
    20: [{ id: 'equip_green_choice', count: 1 }],
    30: [{ id: 'shard_choice', count: 1 }],
    40: [{ id: 'enhance_stone_top', count: 2 }],
    50: [{ id: 'gold', count: 15 }],
    60: [{ id: 'shard_choice', count: 2 }],
     70: [{ id: 'enhance_stone_god', count: 1 }],
     71: [{ id: 'gold', count: 30 }, { id: 'shard_choice', count: 3 }, { id: 'enhance_stone_god', count: 2 }]
  },
calcMaxHp(player) {
  let base = 150 + (player.attributes.vit || 10) * 15;
  const armor = player.equipment && player.equipment.armor;
  if (armor && armor.baseHp) {
    const enhanceLv = armor.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += armor.baseHp * multiplier;
  }
  return Math.floor(base);
},

calcMaxMp(player) {
  let base = 80 + (player.attributes.vit || 10) * 8;
  const pants = player.equipment && player.equipment.pants;
  if (pants && pants.baseMp) {
    const enhanceLv = pants.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += pants.baseMp * multiplier;
  }
  return Math.floor(base);
},

calcAttack(player) {
  let base = 15 + (player.attributes.str || 10) * 2;
  const weapon = player.equipment && player.equipment.weapon;
  if (weapon && weapon.baseAttack) {
    const enhanceLv = weapon.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += weapon.baseAttack * multiplier;
  }
  const necklace = player.equipment && player.equipment.necklace;
  if (necklace && necklace.baseAttack) {
    const enhanceLv = necklace.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += necklace.baseAttack * multiplier;
  }
  return Math.floor(base);
},

calcDefense(player) {
  let base = 8 + (player.attributes.vit || 10) * 1.5;
  const armor = player.equipment && player.equipment.armor;
  const pants = player.equipment && player.equipment.pants;
  const shoes = player.equipment && player.equipment.shoes;
  const parts = [armor, pants, shoes];
  for (const part of parts) {
    if (part && part.baseDefense) {
      const enhanceLv = part.enhanceLevel || 0;
      const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
      base += part.baseDefense * multiplier;
    }
  }
  return Math.floor(base);
},

calcHitRate(player) {
  let base = 80 + (player.attributes.str || 10) * 0.3 + (player.attributes.agi || 10) * 0.5;
  const necklace = player.equipment && player.equipment.necklace;
  if (necklace && necklace.baseHitRate) {
    const enhanceLv = necklace.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += necklace.baseHitRate * multiplier;
  }
  return Math.min(200, Math.max(15, Math.floor(base)));
},

calcDodgeRate(player) {
  let base = 3 + (player.attributes.agi || 10) * 0.4;
  const shoes = player.equipment && player.equipment.shoes;
  if (shoes && shoes.baseDodgeRate) {
    const enhanceLv = shoes.enhanceLevel || 0;
    const multiplier = (CoreData.enhance && CoreData.enhance.attrMultiplier && CoreData.enhance.attrMultiplier[enhanceLv]) || 1.0;
    base += shoes.baseDodgeRate * multiplier;
  }
  return Math.min(80, Math.floor(base));
},

comprehensionCost(lvl) {
  return lvl * 50;
},

fortuneCost(lvl) {
  return lvl * 80;
},

maxTalent: 100,

skillStages: [
  { min: 1, max: 99, name: "入门菜鸟" },
  { min: 100, max: 299, name: "融会贯通" },
  { min: 300, max: 499, name: "炉火纯青" },
  { min: 500, max: 500, name: "绝世风采" }
]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = BalanceData;
}