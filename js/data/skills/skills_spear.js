// ==================== 枪法体系（外功·进阶） ====================
const SkillsSpear = {
  skills: [
    {
      id: "bawang_spear",
      name: "霸王枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["pierce","crit"],
      styleBonus: 14,
      desc: "力拔山兮气盖世，一枪既出，山河变色。",
      attrReward: { str: 25, pierce: 18, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_bw_bawangliqiang","trick_bw_bawangjuding","trick_bw_bawanghuimou","passive_bw_bawangxiangyu"]
    },
    {
      id: "yuejia_spear",
      name: "岳家枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["counter","crit"],
      styleBonus: 12,
      desc: "精忠报国，枪出如岳。不动如山，动如雷霆。",
      attrReward: { str: 20, foc: 15, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_yj_damoguyan","trick_yj_changheluori","trick_yj_meihuaqirui","passive_yj_yuefeifuti"]
    },
    {
      id: "bagua_spear",
      name: "八卦枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["dodge","counter"],
      styleBonus: 12,
      desc: "八卦游身，枪走九宫。虚实难测，神鬼难防。",
      attrReward: { agi: 20, dodgeRate: 12, counterRate: 12 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_bg_toulianghuanzhu","trick_bg_huaizhongbaoyue","trick_bg_huimaqiang","passive_bg_baguayoulong"]
    },
    {
      id: "baji_spear",
      name: "八极枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["crit"],
      styleBonus: 15,
      desc: "八极崩天，枪出山裂。至刚至猛，无坚不摧。",
      attrReward: { str: 22, critRate: 15, critDamage: 18 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_bj_bengqiang","trick_bj_jiqiang","trick_bj_baoqiang","passive_bj_bajiti"]
    },
    {
      id: "pojun_spear",
      name: "破军枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["pierce","crit"],
      styleBonus: 13,
      desc: "贪狼破军，七杀为枪。一枪既出，千军辟易。",
      attrReward: { str: 22, pierce: 18, critDamage: 10 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_pj_pojuntu","trick_pj_qishaqiang","trick_pj_tanlangshi","passive_pj_pojunxing"]
    },
    {
      id: "liaoyuan_spear",
      name: "燎原枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["crit","pierce"],
      styleBonus: 12,
      desc: "星星之火，可以燎原。枪出如火，焚尽八荒。",
      attrReward: { str: 18, critDamage: 15, pierce: 12 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_ly_xinghuo","trick_ly_liaoyuanshi","trick_ly_fentianqiang","passive_ly_lieyanzhenjin"]
    },
    {
      id: "benlei_spear",
      name: "奔雷枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["crit","combo"],
      styleBonus: 13,
      desc: "雷动九霄，枪出如电。迅雷不及掩耳。",
      attrReward: { agi: 20, critRate: 12, critDamage: 12 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_bl_benleici","trick_bl_leitingguan","trick_bl_tianleiluo","passive_bl_leiji"]
    },
    {
      id: "lietian_spear",
      name: "裂天枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["pierce"],
      styleBonus: 15,
      desc: "一枪裂天，苍穹可破。霸道无双。",
      attrReward: { str: 25, pierce: 22, critDamage: 10 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_lt_lieshi","trick_lt_chuanyun","trick_lt_lietian","passive_lt_tianlie"]
    },
    {
      id: "jingshen_spear",
      name: "惊神枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["crit","counter"],
      styleBonus: 11,
      desc: "一枪惊神，鬼神辟易。枪出则鬼神皆惊。",
      attrReward: { str: 20, foc: 18, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_js_jingzhe","trick_js_zhenyue","trick_js_jingshen","passive_js_shenwei"]
    },
    {
      id: "xuezhan_spear",
      name: "血战枪法",
      type: "spear",
      category: "advanced",
      weaponRequired: "spear",
      style: ["crit","lifesteal"],
      styleBonus: 14,
      desc: "血战八荒，不死不休。越是绝境，枪锋越厉。",
      attrReward: { str: 20, critDamage: 20, lifesteal: 12 },
      breakthrough: {
        requireSkill: "basic_spear",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "spear_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "spear_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "spear_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "spear_seal": 10 } }
        ]
      },
      skills: ["trick_xz_xuezhanshi","trick_xz_yuxue","trick_xz_xuezhandaodi","passive_xz_busibuxiu"]
    }
  ],

  tricks: [
    // ===== 霸王枪法 =====
    { id: "trick_bw_bawangliqiang", skillId: "bawang_spear", stage: 1, name: "霸王立枪", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，本回合必定先手。若敌人本回合也使用攻击技能则本次伤害+30%。",
      tags: ["initiative","conditional"] },
    { id: "trick_bw_bawangjuding", skillId: "bawang_spear", stage: 2, name: "霸王举鼎", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，无视敌人30%防御。命中后敌人陷入胆寒（攻击-15%、速度-20%持续2回合）。",
      tags: ["pierce","debuff"] },
    { id: "trick_bw_bawanghuimou", skillId: "bawang_spear", stage: 3, name: "霸王回眸", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害，若敌人本回合使用防御/格挡技能则提升至3.5倍且无视格挡。命中后敌人防御-25%持续3回合。",
      tags: ["burst","armorBreak"] },
    { id: "passive_bw_bawangxiangyu", skillId: "bawang_spear", stage: 4, name: "霸王项羽", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "战斗开始前3回合伤害+25%且速度+20%。HP首次低于50%时获得破釜沉舟（伤害+35%防御-20%持续至战斗结束）。",
      tags: ["passive","lowHp"] },

    // ===== 岳家枪法 =====
    { id: "trick_yj_damoguyan", skillId: "yuejia_spear", stage: 1, name: "大漠孤烟", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，获得1层岳魂（每层伤害+8%最多5层整场有效）。若本回合受到伤害额外获得1层。",
      tags: ["stacking","conditional"] },
    { id: "trick_yj_changheluori", skillId: "yuejia_spear", stage: 2, name: "长河落日", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，消耗所有岳魂层数每层+12%伤害。消耗≥3层附加敌人最大HP10%真伤。",
      tags: ["burst","trueDamage"] },
    { id: "trick_yj_meihuaqirui", skillId: "yuejia_spear", stage: 3, name: "梅花七蕊", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害不可闪避。若本场累计受击5次以上本次必定暴击。命中后降低敌人暴击率20%持续3回合。",
      tags: ["unmissable","crit"] },
    { id: "passive_yj_yuefeifuti", skillId: "yuejia_spear", stage: 4, name: "岳飞附体", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "受击时获得1层岳魂。每层岳魂额外提升防御力5%。岳魂满层时受击伤害-20%且反击伤害+30%。",
      tags: ["passive","stacking","reduce"] },

    // ===== 八卦枪法 =====
    { id: "trick_bg_toulianghuanzhu", skillId: "bagua_spear", stage: 1, name: "偷梁换柱", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，本回合闪避率+25%。若本回合成功闪避敌人下回合命中率-30%。",
      tags: ["dodge","debuff"] },
    { id: "trick_bg_huaizhongbaoyue", skillId: "bagua_spear", stage: 2, name: "怀中抱月", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，本回合格挡率+30%。若格挡成功立即追加一次反击（100%伤害）并使敌人失衡（下回合无法使用防御技能）。",
      tags: ["block","counter"] },
    { id: "trick_bg_huimaqiang", skillId: "bagua_spear", stage: 3, name: "回马枪", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击。若本回合不是先手伤害提升至3.8倍。命中后降低敌人速度30%持续3回合。",
      tags: ["crit","slow"] },
    { id: "passive_bg_baguayoulong", skillId: "bagua_spear", stage: 4, name: "八卦游龙", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "闪避率+15%。每次闪避或格挡成功获得1层八卦步（速度+5%最多4层持续整场）。八卦步满层时下一次攻击无视敌人25%防御。",
      tags: ["passive","dodge","pierce"] },

    // ===== 八极枪法 =====
    { id: "trick_bj_bengqiang", skillId: "baji_spear", stage: 1, name: "崩枪", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，无视敌人15%防御。命中后附加崩劲（敌人防御-10%可叠3层持续3回合）。",
      tags: ["pierce","stacking"] },
    { id: "trick_bj_jiqiang", skillId: "baji_spear", stage: 2, name: "击枪", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，每层崩劲+15%伤害。本次攻击暴击率+20%。",
      tags: ["amplify","crit"] },
    { id: "trick_bj_baoqiang", skillId: "baji_spear", stage: 3, name: "爆枪", type: "active",
      mpCost: 80, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.2,
      effectDesc: "造成3.2倍伤害，引爆所有崩劲每层造成攻击力×0.5的真伤。引爆3层时必定暴击且暴伤+80%。",
      tags: ["detonate","trueDamage","crit"] },
    { id: "passive_bj_bajiti", skillId: "baji_spear", stage: 4, name: "八极体", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击力+15%。暴击时附加1层崩劲。崩劲被引爆后自身获得八极劲（下次攻击伤害+40%持续1回合）。",
      tags: ["passive","amplify"] },

    // ===== 破军枪法 =====
    { id: "trick_pj_pojuntu", skillId: "pojun_spear", stage: 1, name: "破军突", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，无视敌人20%防御。命中后降低敌人速度10%持续2回合。",
      tags: ["pierce","slow"] },
    { id: "trick_pj_qishaqiang", skillId: "pojun_spear", stage: 2, name: "七杀枪", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，无视敌人30%防御。若敌HP>50%额外造成最大HP6%真伤。附加流血（每回合损失2%最大HP持续3回合）。",
      tags: ["pierce","trueDamage","dot"] },
    { id: "trick_pj_tanlangshi", skillId: "pojun_spear", stage: 3, name: "贪狼噬", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害无视防御40%。引爆所有流血层数每层造成最大HP3%真伤。引爆后敌人获得血崩（受疗-50%持续3回合）。",
      tags: ["burst","detonate","healReduction"] },
    { id: "passive_pj_pojunxing", skillId: "pojun_spear", stage: 4, name: "破军星", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击无视敌人10%防御。敌人每带有一个负面状态你对他的伤害+6%(上限30%)。自身速度每高于敌人10%伤害+5%。",
      tags: ["passive","pierce","amplify"] },

    // ===== 燎原枪法 =====
    { id: "trick_ly_xinghuo", skillId: "liaoyuan_spear", stage: 1, name: "星火", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加星火状态（每回合损失2%最大HP持续3回合可叠3层）。",
      tags: ["dot","stacking"] },
    { id: "trick_ly_liaoyuanshi", skillId: "liaoyuan_spear", stage: 2, name: "燎原式", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，每层星火+15%伤害，并将星火扩散为燎原（每回合损失3%最大HP持续3回合不可叠加）。",
      tags: ["amplify","dot"] },
    { id: "trick_ly_fentianqiang", skillId: "liaoyuan_spear", stage: 3, name: "焚天枪", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害，引爆燎原造成敌人当前HP20%真伤（上限攻击力×3）。引爆后附加焦土（防御-25%持续3回合）。",
      tags: ["detonate","trueDamage","debuff"] },
    { id: "passive_ly_lieyanzhenjin", skillId: "liaoyuan_spear", stage: 4, name: "烈焰真劲", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击时40%概率附加1层星火。星火或燎原被引爆时自身回复引爆伤害30%的HP。免疫灼烧类负面。",
      tags: ["passive","heal","immunity"] },

    // ===== 奔雷枪法 =====
    { id: "trick_bl_benleici", skillId: "benlei_spear", stage: 1, name: "奔雷刺", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，本回合速度+30%。若本回合先手伤害提升至1.7倍。",
      tags: ["speed","initiative"] },
    { id: "trick_bl_leitingguan", skillId: "benlei_spear", stage: 2, name: "雷霆贯", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，无视敌人25%防御。若本场累计先手3次以上附加敌人最大HP8%真伤。",
      tags: ["pierce","trueDamage"] },
    { id: "trick_bl_tianleiluo", skillId: "benlei_spear", stage: 3, name: "天雷落", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击。若本场累计先手5次以上暴伤额外+80%。命中后敌人陷入雷殛（速度-30%无法闪避持续2回合）。",
      tags: ["crit","burst","control"] },
    { id: "passive_bl_leiji", skillId: "benlei_spear", stage: 4, name: "雷亟", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "先手攻击时暴击率+20%。暴击时降低敌人速度10%（持续2回合可叠2层）。自身速度不会被降低。",
      tags: ["passive","crit","immunity"] },

    // ===== 裂天枪法 =====
    { id: "trick_lt_lieshi", skillId: "lietian_spear", stage: 1, name: "裂石", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，无视敌人25%防御。命中后附加裂痕（防御-10%可叠3层持续3回合）。",
      tags: ["pierce","stacking"] },
    { id: "trick_lt_chuanyun", skillId: "lietian_spear", stage: 2, name: "穿云", type: "active",
      mpCost: 55, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，无视敌人35%防御。每层裂痕额外无视10%防御。",
      tags: ["pierce","amplify"] },
    { id: "trick_lt_lietian", skillId: "lietian_spear", stage: 3, name: "裂天", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.5,
      effectDesc: "造成3.5倍伤害无视防御50%。若裂痕满3层额外造成攻击力×1.5的真伤并清空裂痕。",
      tags: ["burst","armorBreak","trueDamage"] },
    { id: "passive_lt_tianlie", skillId: "lietian_spear", stage: 4, name: "天裂", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击永久无视敌人15%防御。敌人HP>70%时伤害+25%。敌人HP<30%时无视防御效果翻倍。",
      tags: ["passive","pierce","amplify"] },

    // ===== 惊神枪法 =====
    { id: "trick_js_jingzhe", skillId: "jingshen_spear", stage: 1, name: "惊蛰", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，打断敌人本回合技能（技能失效并进入冷却）。打断成功后下回合自身必定先手。",
      tags: ["interrupt","initiative"] },
    { id: "trick_js_zhenyue", skillId: "jingshen_spear", stage: 2, name: "镇岳", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，若敌人上回合使用过技能伤害提升至2.5倍。命中后敌人陷入震慑（无法使用技能持续1回合）。",
      tags: ["control","conditional"] },
    { id: "trick_js_jingshen", skillId: "jingshen_spear", stage: 3, name: "惊神", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害不可闪避。若敌人处于震慑状态提升至4.0倍且必定暴击。命中后清除敌人所有增益状态。",
      tags: ["unmissable","crit","cleanse"] },
    { id: "passive_js_shenwei", skillId: "jingshen_spear", stage: 4, name: "神威", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人使用技能时20%概率触发神威：自动打断该技能并使其冷却+2回合（每5回合最多1次）。打断成功后自身伤害+20%持续2回合。",
      tags: ["passive","interrupt","amplify"] },

    // ===== 血战枪法 =====
    { id: "trick_xz_xuezhanshi", skillId: "xuezhan_spear", stage: 1, name: "血战式", type: "active",
      mpCost: 0, hpCostPercent: 10, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.8,
      effectDesc: "消耗10%当前HP，造成1.8倍伤害。本次伤害50%转化为自身HP回复。",
      tags: ["selfDamage","lifesteal"] },
    { id: "trick_xz_yuxue", skillId: "xuezhan_spear", stage: 2, name: "浴血", type: "active",
      mpCost: 0, hpCostPercent: 15, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.2,
      effectDesc: "消耗15%当前HP，造成2.2倍伤害，获得浴血状态（伤害+20%吸血+15%持续2回合）。",
      tags: ["selfDamage","buff"] },
    { id: "trick_xz_xuezhandaodi", skillId: "xuezhan_spear", stage: 3, name: "血战到底", type: "active",
      mpCost: 0, hpCostPercent: 25, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.5,
      effectDesc: "消耗25%当前HP，造成3.5倍伤害必定暴击。自身HP每低于最大值10%暴伤额外+15%(上限+75%)。",
      tags: ["crit","burst","selfDamage"] },
    { id: "passive_xz_busibuxiu", skillId: "xuezhan_spear", stage: 4, name: "不死不休", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "HP<50%时伤害+30%吸血+20%。HP<20%时每回合开始回复最大HP8%。受到致命伤时HP锁为1点并获得不死（免疫死亡持续1回合每场限1次）。",
      tags: ["passive","lowHp","save"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsSpear;
}