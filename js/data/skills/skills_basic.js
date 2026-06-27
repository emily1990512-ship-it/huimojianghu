// ==================== 基础武学 ====================
const SkillsBasic = {
  skills: [
    // -------- 基础外功（6门） --------
    {
      id: "basic_sword",
      name: "基础剑法",
      type: "sword",
      category: "basic",
      maxLevel: 500,
      desc: "剑法基本功，修习后可提升臂力与剑法伤害。",
      attrRewardPer10Lv: { str: 1 },
      damageGrowthPerLv: 0.03,          // 平均每级 +0.03% 基础伤害，满级 +15%
      milestones: [
        { level: 1,   unlock: "passive_basic_sword_1" },
        { level: 100, unlock: "passive_basic_sword_2" },
        { level: 200, unlock: "passive_basic_sword_3" },
        { level: 300, unlock: "passive_basic_sword_4" }
      ]
    },
    {
      id: "basic_blade",
      name: "基础刀法",
      type: "blade",
      category: "basic",
      maxLevel: 500,
      desc: "刀法基本功，修习后可提升臂力与刀法伤害。",
      attrRewardPer10Lv: { str: 1 },
      damageGrowthPerLv: 0.03,
      milestones: [
        { level: 1,   unlock: "passive_basic_blade_1" },
        { level: 100, unlock: "passive_basic_blade_2" },
        { level: 200, unlock: "passive_basic_blade_3" },
        { level: 300, unlock: "passive_basic_blade_4" }
      ]
    },
    {
      id: "basic_fist",
      name: "基本拳脚",
      type: "fist",
      category: "basic",
      maxLevel: 500,
      desc: "拳脚基本功，修习后可提升臂力与拳脚伤害。",
      attrRewardPer10Lv: { str: 1 },
      damageGrowthPerLv: 0.03,
      milestones: [
        { level: 1,   unlock: "passive_basic_fist_1" },
        { level: 100, unlock: "passive_basic_fist_2" },
        { level: 200, unlock: "passive_basic_fist_3" },
        { level: 300, unlock: "passive_basic_fist_4" }
      ]
    },
    {
      id: "basic_staff",
      name: "基础棍法",
      type: "staff",
      category: "basic",
      maxLevel: 500,
      desc: "棍法基本功，修习后可提升臂力与棍法伤害。",
      attrRewardPer10Lv: { str: 1 },
      damageGrowthPerLv: 0.03,
      milestones: [
        { level: 1,   unlock: "passive_basic_staff_1" },
        { level: 100, unlock: "passive_basic_staff_2" },
        { level: 200, unlock: "passive_basic_staff_3" },
        { level: 300, unlock: "passive_basic_staff_4" }
      ]
    },
    {
      id: "basic_spear",
      name: "基础枪法",
      type: "spear",
      category: "basic",
      maxLevel: 500,
      desc: "枪法基本功，修习后可提升臂力与枪法伤害。",
      attrRewardPer10Lv: { str: 1 },
      damageGrowthPerLv: 0.03,
      milestones: [
        { level: 1,   unlock: "passive_basic_spear_1" },
        { level: 100, unlock: "passive_basic_spear_2" },
        { level: 200, unlock: "passive_basic_spear_3" },
        { level: 300, unlock: "passive_basic_spear_4" }
      ]
    },
    {
      id: "basic_dart",
      name: "基础暗器",
      type: "dart",
      category: "basic",
      maxLevel: 500,
      desc: "暗器基本功，修习后可提升身法与暗器伤害。",
      attrRewardPer10Lv: { agi: 1 },
      damageGrowthPerLv: 0.03,
      milestones: [
        { level: 1,   unlock: "passive_basic_dart_1" },
        { level: 100, unlock: "passive_basic_dart_2" },
        { level: 200, unlock: "passive_basic_dart_3" },
        { level: 300, unlock: "passive_basic_dart_4" }
      ]
    },

    // -------- 基础内功 --------
    {
      id: "basic_internal",
      name: "基础内功",
      type: "internal",
      category: "basic",
      maxLevel: 500,
      desc: "内功根基，修习后可提升根骨、定力与防御。等级即为主等级。",
      attrRewardPer10Lv: { vit: 1, foc: 1 },   // 每10级根骨+1、定力+1
      defenseGrowthPerLv: 0.03,                // 平均每级 +0.03% 防御，满级 +15%
      milestones: [
        { level: 1,   unlock: "passive_basic_internal_1" },
        { level: 100, unlock: "passive_basic_internal_2" },
        { level: 200, unlock: "passive_basic_internal_3" },
        { level: 300, unlock: "passive_basic_internal_4" }
      ]
    },

    // -------- 基础轻功 --------
    {
      id: "basic_lightfoot",
      name: "基础轻功",
      type: "lightfoot",
      category: "basic",
      maxLevel: 500,
      desc: "轻功根基，修习后可提升身法、闪避与命中。",
      attrRewardPer10Lv: { agi: 1 },           // 每10级身法+1
      dodgeGrowthPerLv: 0.03,                  // 平均每级 +0.03% 闪避，满级 +15%
      hitGrowthPerLv: 0.03,                    // 平均每级 +0.03% 命中，满级 +15%
      milestones: [
        { level: 1,   unlock: "passive_basic_lightfoot_1" },
        { level: 100, unlock: "passive_basic_lightfoot_2" },
        { level: 200, unlock: "passive_basic_lightfoot_3" },
        { level: 300, unlock: "passive_basic_lightfoot_4" }
      ]
    }
  ],

  // -------- 被动效果定义 --------
  passives: {
    // 基础外功阶段被动（6门外功通用，效果相同）
    passive_basic_sword_1:   { name: "剑术入门", desc: "使用剑法时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_sword_2:   { name: "剑气初现", desc: "使用剑法时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_sword_3:   { name: "剑心通明", desc: "使用剑法时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_sword_4:   { name: "剑道至尊", desc: "使用剑法时，所有伤害 +15%", effect: { damagePercent: 15 } },

    passive_basic_blade_1:   { name: "刀术入门", desc: "使用刀法时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_blade_2:   { name: "刀气纵横", desc: "使用刀法时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_blade_3:   { name: "刀意汹涌", desc: "使用刀法时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_blade_4:   { name: "刀霸天下", desc: "使用刀法时，所有伤害 +15%", effect: { damagePercent: 15 } },

    passive_basic_fist_1:    { name: "拳术入门", desc: "使用拳脚时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_fist_2:    { name: "拳劲贯通", desc: "使用拳脚时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_fist_3:    { name: "拳意撼天", desc: "使用拳脚时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_fist_4:    { name: "拳破山河", desc: "使用拳脚时，所有伤害 +15%", effect: { damagePercent: 15 } },

    passive_basic_staff_1:   { name: "棍术入门", desc: "使用棍法时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_staff_2:   { name: "棍势如山", desc: "使用棍法时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_staff_3:   { name: "棍意弥天", desc: "使用棍法时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_staff_4:   { name: "棍定乾坤", desc: "使用棍法时，所有伤害 +15%", effect: { damagePercent: 15 } },

    passive_basic_spear_1:   { name: "枪术入门", desc: "使用枪法时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_spear_2:   { name: "枪出如龙", desc: "使用枪法时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_spear_3:   { name: "枪意破空", desc: "使用枪法时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_spear_4:   { name: "枪扫六合", desc: "使用枪法时，所有伤害 +15%", effect: { damagePercent: 15 } },

    passive_basic_dart_1:    { name: "暗器入门", desc: "使用暗器时，命中率 +5%", effect: { hitRate: 5 } },
    passive_basic_dart_2:    { name: "暗劲藏锋", desc: "使用暗器时，攻击力 +10%", effect: { attackPercent: 10 } },
    passive_basic_dart_3:    { name: "暗影杀机", desc: "使用暗器时，暴击率 +5%", effect: { critRate: 5 } },
    passive_basic_dart_4:    { name: "暗破苍穹", desc: "使用暗器时，所有伤害 +15%", effect: { damagePercent: 15 } },

    // 基础内功阶段被动
    passive_basic_internal_1:  { name: "内息调息", desc: "受到攻击时 10% 概率格挡，减少30%伤害", effect: { blockChance: 10 } },
    passive_basic_internal_2:  { name: "真气护体", desc: "战斗开始时获得护盾，值为生命上限的 5%", effect: { shieldOnStart: 5 } },
    passive_basic_internal_3:  { name: "罡气贯身", desc: "自身受到的所有伤害 -10%", effect: { damageReduction: 10 } },
    passive_basic_internal_4:  { name: "不灭金身", desc: "护盾值翻倍，且护盾存在时免疫流血", effect: { shieldDouble: true, immuneBleedWhenShield: true } },

    // 基础轻功阶段被动
    passive_basic_lightfoot_1: { name: "灵燕回风", desc: "闪避成功后，下一次攻击伤害 +20%", effect: { dodgeCounterDamage: 20 } },
    passive_basic_lightfoot_2: { name: "疾风劲走", desc: "所有技能冷却时间 -1 回合（最低1回合）", effect: { cooldownReduce: 1 } },
    passive_basic_lightfoot_3: { name: "踏雪无痕", desc: "闪避率 +5%", effect: { dodgeRate: 5 } },
    passive_basic_lightfoot_4: { name: "鸿飞冥冥", desc: "闪避成功后，免疫控制效果 1 回合", effect: { immuneControlOnDodge: true } }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsBasic;
}