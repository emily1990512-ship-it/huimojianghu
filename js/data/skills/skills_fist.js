// ==================== 拳脚体系（外功·进阶） ====================
const SkillsFist = {
  // ---------- 外功武学定义 ----------
  skills: [
    {
      id: "liuxing_fist",
      name: "流星拳",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["combo"],
      styleBonus: 13,
      desc: "拳如流星雨，百拳穿心。不求一拳毙命，但求出拳如电。",
      attrReward: { str: 20, agi: 15, comboRate: 12 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_lx_liuxingchong","trick_lx_xingbao","trick_lx_liuxingyun","passive_lx_xinghen"]
    },
    {
      id: "taiji_fist",
      name: "太极拳",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["counter","tank"],
      styleBonus: 12,
      desc: "以柔克刚，借力打力。后发制人，四两拨千斤。",
      attrReward: { foc: 25, defensePercent: 12, counterRate: 12 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_tj_lanquewei","trick_tj_yunshou","trick_tj_banlanchui","passive_tj_taijiyuanzhuan"]
    },
    {
      id: "rulai_fist",
      name: "如来神掌",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["crit","tank"],
      styleBonus: 14,
      desc: "佛门正宗，大开大合。以无上佛法降伏外道。",
      attrReward: { str: 20, vit: 15, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_rl_foguangpuzhao","trick_rl_wanfochaozong","trick_rl_rulai","passive_rl_foxin"]
    },
    {
      id: "xianglong_fist",
      name: "降龙十八掌",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["crit","pierce"],
      styleBonus: 15,
      desc: "至刚至猛，天下第一掌法。龙吟震天，无坚不摧。",
      attrReward: { str: 25, critRate: 10, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_xl_xianglongshi","trick_xl_longzhanyuyie","trick_xl_kanglongyouhui","passive_xl_longyin"]
    },
    {
      id: "hanbing_fist",
      name: "寒冰绵掌",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["ice","tank"],
      styleBonus: 11,
      desc: "阴寒彻骨，中掌如坠冰窟。寒劲随血脉蔓延，最终冻结心脏。",
      attrReward: { str: 15, freezeRate: 12, vit: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_hb_hanbingzhang","trick_hb_mianzhangbingfeng","trick_hb_bingpozhang","passive_hb_hansui"]
    },
    {
      id: "qishang_fist",
      name: "七伤拳",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["crit","lifesteal"],
      styleBonus: 13,
      desc: "伤人先伤己，七伤拳劲，损心伤肺摧肝肠。",
      attrReward: { str: 15, critDamage: 20, vit: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_qs_sunming","trick_qs_huiming","trick_qs_qishang","passive_qs_shangmai"]
    },
    {
      id: "tiancan_fist",
      name: "天残脚",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["pierce","crit"],
      styleBonus: 12,
      desc: "身残志坚，以一脚破万法。天残一脚，踏碎山河。",
      attrReward: { str: 20, pierce: 15, critDamage: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_tc_tiancanta","trick_tc_canyinglianhuan","trick_tc_tianbengdilie","passive_tc_canzhi"]
    },
    {
      id: "qianshou_fist",
      name: "千手如来",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["combo","dodge"],
      styleBonus: 12,
      desc: "千手千眼，观音降世。以繁化简，千掌归一。",
      attrReward: { agi: 20, hitRate: 12, comboRate: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_qs_qianshoutanhua","trick_qs_huanyingqianzhang","trick_qs_qianshouheyi","passive_qs_qianshouqianyan"]
    },
    {
      id: "jiuyin_fist",
      name: "九阴白骨爪",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["poison","pierce"],
      styleBonus: 13,
      desc: "阴狠毒辣，爪风透骨。九阴催心，白骨留痕。",
      attrReward: { str: 15, agi: 15, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_jy_cuijin","trick_jy_baiguhen","trick_jy_jiuyincuixin","passive_jy_yinfeng"]
    },
    {
      id: "jingang_fist",
      name: "金刚不坏功",
      type: "fist",
      category: "advanced",
      weaponRequired: "fist",
      style: ["tank","reflect"],
      styleBonus: 12,
      desc: "少林七十二绝技之首，金身不坏，万法不侵。",
      attrReward: { vit: 20, foc: 20, defensePercent: 10, hpPercent: 10 },
      breakthrough: {
        requireSkill: "basic_fist",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "fist_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "fist_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "fist_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "fist_seal": 10 } }
        ]
      },
      skills: ["trick_jg_jingangti","trick_jg_jingangnu","trick_jg_jingangbuhuai","passive_jg_jinzhongzhao"]
    }
  ],

  // ---------- 拳脚技能池 ----------
  tricks: [
    // ===== 流星拳 =====
    { id: "trick_lx_liuxingchong", skillId: "liuxing_fist", stage: 1, name: "流星冲", type: "active",
      mpCost: 25, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0.8,
      effectDesc: "发动3连击(80→70→60%)，每段命中敌人破绽+1层(最多3层，每层使下次连击伤害+10%，被连击命中后清空)。",
      tags: ["combo","stacking"] },
    { id: "trick_lx_xingbao", skillId: "liuxing_fist", stage: 2, name: "星爆", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.8,
      effectDesc: "发动4连击(80→70→60→50%)，敌人每层破绽使连击段数+1(最多+2段)，最后一段必定命中。",
      tags: ["combo","unmissable"] },
    { id: "trick_lx_liuxingyun", skillId: "liuxing_fist", stage: 3, name: "流星陨", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害。本场每累计命中10段连击，本次伤害+20%(上限+100%)。",
      tags: ["burst","scaling"] },
    { id: "passive_lx_xinghen", skillId: "liuxing_fist", stage: 4, name: "星痕", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "连击段数上限+1。连击命中时20%概率不消耗连击计数。",
      tags: ["passive","combo"] },

    // ===== 太极拳 =====
    { id: "trick_tj_lanquewei", skillId: "taiji_fist", stage: 1, name: "揽雀尾", type: "defense",
      mpCost: 20, cooldown: 2, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "格挡敌人攻击，成功则将受击伤害80%转为借力状态（下回合附加，上限自身攻击力150%）。",
      tags: ["defense","counter"] },
    { id: "trick_tj_yunshou", skillId: "taiji_fist", stage: 2, name: "云手", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，清除自身所有负面状态。每清除一个负面，本次伤害+15%。",
      tags: ["cleanse","amplify"] },
    { id: "trick_tj_banlanchui", skillId: "taiji_fist", stage: 3, name: "搬拦锤", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害。若累计格挡3次以上，提升至3.0倍并附加内伤（每回合损失3%HP，持续3回合）。",
      tags: ["burst","dot"] },
    { id: "passive_tj_taijiyuanzhuan", skillId: "taiji_fist", stage: 4, name: "太极圆转", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "反击率+15%。格挡成功获得1层圆转(防御+5%可叠6层持续整场)。借力攻击无视敌人30%防御。",
      tags: ["passive","counter","stacking"] },

    // ===== 如来神掌 =====
    { id: "trick_rl_foguangpuzhao", skillId: "rulai_fist", stage: 1, name: "佛光普照", type: "active",
      mpCost: 35, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，获得佛光状态3回合（伤害吸收10%，受击回3%最大HP）。",
      tags: ["buff","heal"] },
    { id: "trick_rl_wanfochaozong", skillId: "rulai_fist", stage: 2, name: "万佛朝宗", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.2,
      effectDesc: "造成2.2倍伤害。若处于佛光状态则消耗并提升至2.8倍，附加封穴（无法使用技能1回合）。",
      tags: ["burst","control"] },
    { id: "trick_rl_rulai", skillId: "rulai_fist", stage: 3, name: "如来", type: "active",
      mpCost: 100, cooldown: 10, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.5,
      effectDesc: "造成3.5倍伤害，不可闪避，无视防御30%。若击杀则回复最大HP与MP各30%。",
      tags: ["burst","unmissable","armorBreak"] },
    { id: "passive_rl_foxin", skillId: "rulai_fist", stage: 4, name: "佛心", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "首次致命伤时HP锁为1点并获得佛佑（免疫伤害1回合，每场1次）。击杀敌人时重置佛光普照冷却。",
      tags: ["passive","save"] },

    // ===== 降龙十八掌 =====
    { id: "trick_xl_xianglongshi", skillId: "xianglong_fist", stage: 1, name: "降龙式", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，敌人防御-20%持续2回合。命中后获得龙威1层（暴击率+8%，最多3层，持续整场）。",
      tags: ["debuff","stacking"] },
    { id: "trick_xl_longzhanyuyie", skillId: "xianglong_fist", stage: 2, name: "龙战于野", type: "active",
      mpCost: 55, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.9,
      effectDesc: "发动3连击(90→80→70%)，每段独立判定暴击。若至少两段暴击，追加一次普攻。",
      tags: ["combo","crit"] },
    { id: "trick_xl_kanglongyouhui", skillId: "xianglong_fist", stage: 3, name: "亢龙有悔", type: "active",
      mpCost: 85, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击。消耗所有龙威层数每层+20%暴伤。敌人HP<30%时提升至4.0倍。",
      tags: ["burst","crit","execute"] },
    { id: "passive_xl_longyin", skillId: "xianglong_fist", stage: 4, name: "龙吟", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "暴击时敌人防御-10%(可叠3层持续2回合)。免疫攻击力降低。每次暴击回复最大MP5%。",
      tags: ["passive","amplify","regen"] },

    // ===== 寒冰绵掌 =====
    { id: "trick_hb_hanbingzhang", skillId: "hanbing_fist", stage: 1, name: "寒冰掌", type: "active",
      mpCost: 35, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加寒劲1层(每层-3%速度攻击最多5层)。25%概率附加冰冻(无法行动1回合)。",
      tags: ["freeze","debuff"] },
    { id: "trick_hb_mianzhangbingfeng", skillId: "hanbing_fist", stage: 2, name: "绵掌冰封", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，敌人每层寒劲+15%伤害。寒劲≥3层时40%概率附加冰冻。",
      tags: ["amplify","freeze"] },
    { id: "trick_hb_bingpozhang", skillId: "hanbing_fist", stage: 3, name: "冰魄掌", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有寒劲转为冰爆，每层造成最大HP3%真伤(上限15%)。若冰冻则翻倍并清除冰冻。",
      tags: ["detonate","trueDamage"] },
    { id: "passive_hb_hansui", skillId: "hanbing_fist", stage: 4, name: "寒髓", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "免疫冰冻。敌人每层寒劲额外-3%命中。寒劲被引爆后敌人获得寒气入体（每回合损失3%最大MP持续3回合）。",
      tags: ["passive","immunity","manaDrain"] },

    // ===== 七伤拳 =====
    { id: "trick_qs_sunming", skillId: "qishang_fist", stage: 1, name: "损命", type: "active",
      mpCost: 0, hpCostPercent: 15, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 2.0,
      effectDesc: "消耗15%当前HP，造成2.0倍伤害。暴击率+20%，附加内伤（每回合损失2%最大HP持续3回合）。",
      tags: ["selfDamage","crit","dot"] },
    { id: "trick_qs_huiming", skillId: "qishang_fist", stage: 2, name: "回命", type: "active",
      mpCost: 0, hpCostPercent: 10, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "消耗10%当前HP，造成1.8倍伤害，伤害60%转回复自身HP。清除自身1个负面状态。",
      tags: ["selfDamage","lifesteal","cleanse"] },
    { id: "trick_qs_qishang", skillId: "qishang_fist", stage: 3, name: "七伤", type: "active",
      mpCost: 0, hpCostPercent: 25, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.5,
      effectDesc: "消耗25%当前HP，造成3.5倍伤害不可闪避无视防御40%。附加七伤状态（每回合损失4%最大HP持续3回合不可清除）。",
      tags: ["selfDamage","burst","dot"] },
    { id: "passive_qs_shangmai", skillId: "qishang_fist", stage: 4, name: "伤脉", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "自身HP<50%时伤害+25%。HP<30%时暴伤+40%。附加的内伤持续时间+1回合。",
      tags: ["passive","lowHp"] },

    // ===== 天残脚 =====
    { id: "trick_tc_tiancanta", skillId: "tiancan_fist", stage: 1, name: "天残踏", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，无视防御20%。命中后降低敌人闪避15%持续2回合。",
      tags: ["pierce","debuff"] },
    { id: "trick_tc_canyinglianhuan", skillId: "tiancan_fist", stage: 2, name: "残影连环", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.9,
      effectDesc: "发动3连击(90→80→70%)，每段命中后自身闪避+10%(可叠加持续2回合)。",
      tags: ["combo","dodge"] },
    { id: "trick_tc_tianbengdilie", skillId: "tiancan_fist", stage: 3, name: "天崩地裂", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害无视防御40%，附加骨折（防御-25%闪避-20%持续3回合）。敌人HP<50%时提升至3.5倍。",
      tags: ["burst","armorBreak","execute"] },
    { id: "passive_tc_canzhi", skillId: "tiancan_fist", stage: 4, name: "残志", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每损失10%HP伤害+4%(上限+40%)。免疫减速。HP<30%时攻击无视敌人20%防御。",
      tags: ["passive","lowHp","pierce"] },

    // ===== 千手如来 =====
    { id: "trick_qs_qianshoutanhua", skillId: "qianshou_fist", stage: 1, name: "千手探花", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "发动2连击(100→70%)，第一段命中后第二段敌人闪避-30%。两段全中追加一段50%伤害虚招（不可闪避）。",
      tags: ["combo","dodgeDown"] },
    { id: "trick_qs_huanyingqianzhang", skillId: "qianshou_fist", stage: 2, name: "幻影千掌", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.7,
      effectDesc: "发动4连击(70%×4固定不递减)，每段命中敌人迷惑+1层(每层-5%命中最多5层持续2回合)。",
      tags: ["combo","debuff"] },
    { id: "trick_qs_qianshouheyi", skillId: "qianshou_fist", stage: 3, name: "千手归一", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有迷惑层数每层造成最大HP2%真伤。若引爆≥4层附加眩晕1回合。",
      tags: ["detonate","trueDamage","stun"] },
    { id: "passive_qs_qianshouqianyan", skillId: "qianshou_fist", stage: 4, name: "千手千眼", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "命中率+20%。敌人每层迷惑额外-3%闪避。攻击带迷惑的敌人时20%概率追加一段50%伤害虚招。",
      tags: ["passive","hit","combo"] },

    // ===== 九阴白骨爪 =====
    { id: "trick_jy_cuijin", skillId: "jiuyin_fist", stage: 1, name: "摧筋", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加摧筋（敌人攻击-10%持续3回合可叠加2层）。",
      tags: ["debuff","stacking"] },
    { id: "trick_jy_baiguhen", skillId: "jiuyin_fist", stage: 2, name: "白骨痕", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，附加白骨痕（每回合损失2%最大HP持续4回合可叠3层）。每层使敌人受治疗效果-15%。",
      tags: ["dot","healReduction"] },
    { id: "trick_jy_jiuyincuixin", skillId: "jiuyin_fist", stage: 3, name: "九阴摧心", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有白骨痕层数每层造成最大HP4%真伤(上限20%)。若同时有摧筋眩晕1回合。",
      tags: ["detonate","trueDamage","stun"] },
    { id: "passive_jy_yinfeng", skillId: "jiuyin_fist", stage: 4, name: "阴风", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击时无视敌人10%防御。白骨痕被引爆后敌人获得阴毒入体（攻击-15%受疗-30%持续3回合）。免疫中毒。",
      tags: ["passive","pierce","immunity"] },

    // ===== 金刚不坏功 =====
    { id: "trick_jg_jingangti", skillId: "jingang_fist", stage: 1, name: "金刚体", type: "defense",
      mpCost: 30, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "本回合受伤-40%。受击时将减免伤害50%反弹给敌人（真伤，上限自身最大HP15%）。",
      tags: ["defense","reflect"] },
    { id: "trick_jg_jingangnu", skillId: "jingang_fist", stage: 2, name: "金刚怒", type: "active",
      mpCost: 40, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，额外附加自身最大HP8%的真伤。若本回合受过攻击，伤害+30%。",
      tags: ["hpDamage","conditional"] },
    { id: "trick_jg_jingangbuhuai", skillId: "jingang_fist", stage: 3, name: "金刚不坏", type: "buff",
      mpCost: 70, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 0,
      effectDesc: "持续2回合：受伤-60%，免疫所有负面状态，每回合结束时反弹期间累计受击伤害80%给敌人（上限自身最大HP30%）。",
      tags: ["defense","immunity","reflect"] },
    { id: "passive_jg_jinzhongzhao", skillId: "jingang_fist", stage: 4, name: "金钟罩", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "永久减伤10%。每回合受击获得1层金钟(防御+5%最多6层持续整场)。金钟满层时30%概率格挡全部伤害。",
      tags: ["passive","reduce","stacking"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsFist;
}