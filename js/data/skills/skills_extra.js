// ==================== 支线秘传武学（最小定义） ====================
// 这些武学通过支线任务奖励获得，仅有基础定义无完整招式树
const SkillsExtra = {
  skills: [
    {
      id: "xiami_fist", name: "虾米拳法", type: "fist", category: "advanced",
      weaponRequired: "fist", style: [], styleBonus: 5,
      desc: "天池怪侠所创的古怪拳法，乱拳之中暗藏章法。",
      attrReward: { str: 15, critRate: 5 }
    },
    {
      id: "shazhu_blade", name: "杀猪刀法", type: "blade", category: "advanced",
      weaponRequired: "blade", style: [], styleBonus: 5,
      desc: "胡屠夫祖传的刀法，一刀下去骨肉分离。",
      attrReward: { str: 15, pierce: 5 }
    },
    {
      id: "liumang_staff", name: "流氓棍法", type: "staff", category: "advanced",
      weaponRequired: "staff", style: [], styleBonus: 5,
      desc: "街头混混打架用的棍法，毫无章法但颇实用。",
      attrReward: { str: 15, counterRate: 5 }
    },
    {
      id: "caihua_sword", name: "采花剑法", type: "sword", category: "advanced",
      weaponRequired: "sword", style: [], styleBonus: 5,
      desc: "采花贼所使的轻灵剑法，剑走偏锋。",
      attrReward: { agi: 15, dodgeRate: 5 }
    },
    {
      id: "toushi_dart", name: "投石术", type: "dart", category: "advanced",
      weaponRequired: "dart", style: [], styleBonus: 5,
      desc: "最原始的暗器手法，飞石打鸟练就的本领。",
      attrReward: { agi: 10, hitRate: 5 }
    },
    {
      id: "caoshangfei_lightfoot", name: "草上飞", type: "lightfoot", category: "advanced",
      style: [], styleBonus: 5,
      desc: "轻功入门之法，踏草而行不留痕迹。",
      attrReward: { agi: 15, dodgeRate: 8 }
    },
    {
      id: "tangshi_sword", name: "唐诗剑法", type: "sword", category: "advanced",
      weaponRequired: "sword", style: [], styleBonus: 5,
      desc: "李白醉后以诗入剑，每一式都是一句唐诗。",
      attrReward: { str: 10, foc: 10, critRate: 5 }
    },
    {
      id: "nvwang_whip", name: "女王鞭法", type: "fist", category: "advanced",
      weaponRequired: "fist", style: [], styleBonus: 5,
      desc: "镇长夫人私下修炼的鞭法，凌厉如女王之怒。",
      attrReward: { str: 10, agi: 10, counterRate: 5 }
    },
    {
      id: "fuai_whip", name: "父爱鞭法", type: "fist", category: "advanced",
      weaponRequired: "fist", style: [], styleBonus: 5,
      desc: "潘小莲父亲留下的鞭法，一鞭一教诲。",
      attrReward: { str: 15, hitRate: 5 }
    },
    {
      id: "literacy", name: "读书识字", type: "knowledge", category: "special",
      maxLevel: 500,
      desc: "顾炎武亲授的经史子集。定·杀·生·死，四字真言暗合兵法，文人亦可退敌。",
      attrReward: {}
    }
  ],

  tricks: [
    { id: "trick_xiami_luanquan", skillId: "xiami_fist", stage: 1, name: "乱拳", type: "active", damageMultiplier: 1.4, mpCost: 18, cooldown: 3, effectDesc: "胡乱出拳毫无章法，对敌人造成 1.4 倍伤害。" },
    { id: "trick_shazhu_jiegu", skillId: "shazhu_blade", stage: 1, name: "庖丁解骨", type: "active", damageMultiplier: 1.5, mpCost: 22, cooldown: 4, effectDesc: "一刀下去骨肉分离，对敌人造成 1.5 倍伤害并附加 1 层流血。" },
    { id: "trick_liumang_touxue", skillId: "liumang_staff", stage: 1, name: "当头棒喝", type: "active", damageMultiplier: 1.3, mpCost: 16, cooldown: 3, effectDesc: "一棍敲在头上，对敌人造成 1.3 倍伤害并有 10% 概率眩晕 1 回合。" },
    { id: "trick_caihua_pianfeng", skillId: "caihua_sword", stage: 1, name: "剑走偏锋", type: "active", damageMultiplier: 1.35, mpCost: 20, cooldown: 3, effectDesc: "剑尖偏出刁钻角度，造成 1.35 倍伤害，无视 10% 闪避。" },
    { id: "trick_toushi_feishi", skillId: "toushi_dart", stage: 1, name: "飞石贯脑", type: "active", damageMultiplier: 1.25, mpCost: 15, cooldown: 2, effectDesc: "精准投石击打对方要害，造成 1.25 倍伤害。暗器攻击不会被反击。" },
    { id: "trick_caoshangfei_taxing", skillId: "caoshangfei_lightfoot", stage: 1, name: "踏草无痕", type: "active", damageMultiplier: 0, mpCost: 25, cooldown: 5, effectDesc: "踏草而行速度骤增，本回合闪避率提升 20%，持续 2 回合。" },
    { id: "trick_tangshi_jianyin", skillId: "tangshi_sword", stage: 1, name: "剑吟成诗", type: "active", damageMultiplier: 1.5, mpCost: 25, cooldown: 4, effectDesc: "以诗入剑，剑气化作诗句斩出，造成 1.5 倍伤害。" },
    { id: "trick_tangshi_jiujian", skillId: "tangshi_sword", stage: 1, name: "醉里挑灯", type: "active", damageMultiplier: 1.2, mpCost: 30, cooldown: 5, effectDesc: "醉后剑招忽快忽慢不可捉摸，造成 1.2 倍伤害且本次攻击必中。" },
    { id: "trick_nvwang_lingli", skillId: "nvwang_whip", stage: 1, name: "凌厉如怒", type: "active", damageMultiplier: 1.45, mpCost: 22, cooldown: 4, effectDesc: "一鞭抽下势如女王之怒，造成 1.45 倍伤害。" },
    { id: "trick_fuai_jiaohui", skillId: "fuai_whip", stage: 1, name: "一鞭教诲", type: "active", damageMultiplier: 1.3, mpCost: 18, cooldown: 3, effectDesc: "鞭中带着严父的教诲，造成 1.3 倍伤害并有 15% 概率降低敌人攻击力 10%，持续 2 回合。" },

    // ===== 读书识字·四字真言 =====
    { id: "trick_lit_ding", skillId: "literacy", stage: 1, name: "定", type: "active",
      mpCost: 40, cooldown: 5, initCooldown: 1, damageMultiplier: 0,
      effectDesc: "一言既出如律令，强制敌人无法行动 1 回合。开局冷却1回合。",
      tags: ["freeze","control"] },
    { id: "trick_lit_sha", skillId: "literacy", stage: 1, name: "杀", type: "active",
      mpCost: 30, cooldown: 3, initCooldown: 0, damageMultiplier: 0,
      effectDesc: "杀气凝于笔锋，下一次攻击必定命中且附加 悟性×3 的额外伤害。",
      tags: ["buff","sureHit"] },
    { id: "trick_lit_sheng", skillId: "literacy", stage: 1, name: "生", type: "active",
      mpCost: 35, cooldown: 5, initCooldown: 5, damageMultiplier: 0,
      effectDesc: "生生不息之气流转全身，恢复最大生命值 10% 和最大内力值 20%。",
      tags: ["heal"] },
    { id: "trick_lit_si", skillId: "literacy", stage: 1, name: "死", type: "active",
      mpCost: 45, cooldown: 5, initCooldown: 5, damageMultiplier: 0,
      effectDesc: "判官笔落定生死，下一次攻击必定额外造成 对方最大生命值 10% 的伤害。",
      tags: ["buff","trueDamage"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsExtra;
}
