// ==================== 刀法体系（外功·进阶） ====================
const SkillsBlade = {
  skills: [
    {
      id: "kuangfeng_blade",
      name: "狂风刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["combo","crit"],
      styleBonus: 12,
      desc: "风无常势，刀无定式。狂风过境，寸草不生。",
      attrReward: { str: 20, agi: 15, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_kf_kuangfengzhan","trick_kf_pofengzhan","trick_kf_juexizhan","passive_kf_fengzhi"]
    },
    {
      id: "xuemo_blade",
      name: "血魔刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","lifesteal"],
      styleBonus: 14,
      desc: "以血养刀，以刀饮血。越是濒死，刀锋越利。",
      attrReward: { str: 15, critDamage: 20, lifesteal: 12 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_xm_xuesha","trick_xm_shixue","trick_xm_xuebao","passive_xm_xuemojiangshi"]
    },
    {
      id: "xuanxu_blade",
      name: "玄虚刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","tank"],
      styleBonus: 11,
      desc: "玄之又玄，虚实难辨。刀在有无之间，斩在虚实之际。",
      attrReward: { str: 18, foc: 12, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_xx_zhuixing","trick_xx_ganyue","trick_xx_zhanxu","passive_xx_xukongdaoying"]
    },
    {
      id: "xiuluo_blade",
      name: "修罗刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit"],
      styleBonus: 15,
      desc: "修罗降世，杀意滔天。一刀既出，不死不休。",
      attrReward: { str: 22, critRate: 12, critDamage: 18 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_xl_xiuluosha","trick_xl_xueshaying","trick_xl_lianyuzhan","passive_xl_xiuluojianglin"]
    },
    {
      id: "tulong_blade",
      name: "屠龙刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["pierce","crit"],
      styleBonus: 13,
      desc: "屠龙之刀，无坚不摧。龙鳞可破，龙骨可断。",
      attrReward: { str: 22, pierce: 18, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_tl_polong","trick_tl_duanlong","trick_tl_tulong","passive_tl_shixuelongying"]
    },
    {
      id: "yinyang_blade",
      name: "阴阳刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","counter"],
      styleBonus: 12,
      desc: "阴刀索命，阳刀断魂。阴阳双刀，一刀生一刀死。",
      attrReward: { str: 18, critRate: 10, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_yy_yinzhan","trick_yy_yangsha","trick_yy_yinsiyangsheng","passive_yy_baguadaoyi"]
    },
    {
      id: "pojie_blade",
      name: "破戒刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["counter","pierce"],
      styleBonus: 11,
      desc: "佛门亦有金刚怒，为护苍生可破戒。",
      attrReward: { str: 18, foc: 15, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_pj_jiedaoduannian","trick_pj_jingangpo","trick_pj_pojiezhan","passive_pj_fonu"]
    },
    {
      id: "ranmu_blade",
      name: "燃木刀法",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","pierce"],
      styleBonus: 12,
      desc: "以刀生火，火借刀势。烈焰焚林，万物成灰。",
      attrReward: { str: 18, critDamage: 15, pierce: 10 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_rm_lieyanzhan","trick_rm_fentianzhan","trick_rm_ranmufenlin","passive_rm_xinhuo"]
    },
    {
      id: "wuhu_blade",
      name: "五虎断门刀",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","pierce"],
      styleBonus: 13,
      desc: "五虎断门，一刀两断。霸道绝伦，不留余地。",
      attrReward: { str: 22, critRate: 12, pierce: 10 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_wh_huxiao","trick_wh_duanmenzhan","trick_wh_wuhuduanmen","passive_wh_hudan"]
    },
    {
      id: "yidao_blade",
      name: "一刀流",
      type: "blade",
      category: "advanced",
      weaponRequired: "blade",
      style: ["crit","pierce"],
      styleBonus: 16,
      desc: "一刀决生死。万事皆可一刀了，不留后手，不求第二刀。",
      attrReward: { str: 25, critDamage: 22, pierce: 10 },
      breakthrough: {
        requireSkill: "basic_blade",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "blade_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "blade_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "blade_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "blade_seal": 10 } }
        ]
      },
      skills: ["trick_yd_juhe","trick_yd_badaozhan","trick_yd_yidaoliangduan","passive_yd_wuerdao"]
    }
  ],

  // ---------- 刀法技能池 ----------
  tricks: [
    // ===== 狂风刀法 =====
    { id: "trick_kf_kuangfengzhan", skillId: "kuangfeng_blade", stage: 1, name: "狂风斩", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，本回合自身速度+30%。若本回合先手攻击，伤害提升至1.8倍。",
      tags: ["speed","conditional"] },
    { id: "trick_kf_pofengzhan", skillId: "kuangfeng_blade", stage: 2, name: "破风斩", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，无视敌人闪避。若敌人本回合使用了防御技能，本次伤害+40%。",
      tags: ["unmissable","conditional"] },
    { id: "trick_kf_juexizhan", skillId: "kuangfeng_blade", stage: 3, name: "绝息斩", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害。若累计先手攻击3次以上，本次必定暴击。命中后下回合自身必定先手。",
      tags: ["burst","crit","initiative"] },
    { id: "passive_kf_fengzhi", skillId: "kuangfeng_blade", stage: 4, name: "风止", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "先手攻击时伤害+20%。每累计先手攻击3次，下一次攻击无视敌人20%防御。敌人速度被降低时自身下回合先手权+10%。",
      tags: ["passive","initiative","pierce"] },

    // ===== 血魔刀法 =====
    { id: "trick_xm_xuesha", skillId: "xuemo_blade", stage: 1, name: "血杀", type: "active",
      mpCost: 0, hpCostPercent: 8, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.8,
      effectDesc: "消耗8%当前HP，造成1.8倍伤害，附加血痕（每回合损失2%最大HP持续3回合可叠3层）。",
      tags: ["selfDamage","dot"] },
    { id: "trick_xm_shixue", skillId: "xuemo_blade", stage: 2, name: "嗜血", type: "active",
      mpCost: 0, hpCostPercent: 12, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "消耗12%当前HP，造成2.0倍伤害，伤害80%转回复。敌人每层血痕额外回复自身最大HP5%。",
      tags: ["selfDamage","lifesteal"] },
    { id: "trick_xm_xuebao", skillId: "xuemo_blade", stage: 3, name: "血爆", type: "active",
      mpCost: 0, hpCostPercent: 20, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "消耗20%当前HP，造成2.8倍伤害，引爆所有血痕每层造成最大HP4%真伤(上限20%)。引爆后获得血沸（伤害+30%持续2回合）。",
      tags: ["selfDamage","detonate","trueDamage"] },
    { id: "passive_xm_xuemojiangshi", skillId: "xuemo_blade", stage: 4, name: "血魔降世", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每损失10%HP伤害+4%、吸血+5%。HP<30%时所有攻击附带血痕。首次HP<20%时立即获得血沸状态。",
      tags: ["passive","lowHp","lifesteal"] },

    // ===== 玄虚刀法 =====
    { id: "trick_xx_zhuixing", skillId: "xuanxu_blade", stage: 1, name: "追星", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，获得1层玄虚（每层使下一次虚空刀影伤害+15%，最多5层整场有效）。",
      tags: ["stacking"] },
    { id: "trick_xx_ganyue", skillId: "xuanxu_blade", stage: 2, name: "赶月", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，获得1层玄虚。若本回合受到伤害额外获得1层。",
      tags: ["stacking","conditional"] },
    { id: "trick_xx_zhanxu", skillId: "xuanxu_blade", stage: 3, name: "斩虚", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，消耗一半玄虚层数（向下取整），每消耗1层伤害+20%。剩余层数翻倍。",
      tags: ["burst","stacking"] },
    { id: "passive_xx_xukongdaoying", skillId: "xuanxu_blade", stage: 4, name: "虚空刀影", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每累计5回合自动释放虚空刀影（不耗MP不占回合）：造成（1.5+玄虚层数×0.3）倍伤害不可闪避。释放后层数不减。",
      tags: ["passive","autoAttack","unmissable"] },

    // ===== 修罗刀法 =====
    { id: "trick_xl_xiuluosha", skillId: "xiuluo_blade", stage: 1, name: "修罗杀", type: "active",
      mpCost: 40, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，暴击率+25%。若暴击获得1层修罗印（暴伤+15%最多3层整场有效）。",
      tags: ["crit","stacking"] },
    { id: "trick_xl_xueshaying", skillId: "xiuluo_blade", stage: 2, name: "血煞影", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，消耗所有修罗印每层+25%暴伤。若消耗≥2层必定暴击。",
      tags: ["crit","burst"] },
    { id: "trick_xl_lianyuzhan", skillId: "xiuluo_blade", stage: 3, name: "炼狱斩", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击，暴伤额外+100%。使用后自身防御归零持续1回合。",
      tags: ["crit","burst","selfDebuff"] },
    { id: "passive_xl_xiuluojianglin", skillId: "xiuluo_blade", stage: 4, name: "修罗降临", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "暴伤永久+30%。暴击时恢复最大HP10%（每3回合最多1次）。暴击后下一次攻击暴击率+25%。无法被降低暴击率。",
      tags: ["passive","crit","heal"] },

    // ===== 屠龙刀法 =====
    { id: "trick_tl_polong", skillId: "tulong_blade", stage: 1, name: "破龙", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，无视敌人30%防御。附加破甲状态（防御-15%持续3回合可叠2层）。",
      tags: ["pierce","debuff"] },
    { id: "trick_tl_duanlong", skillId: "tulong_blade", stage: 2, name: "断龙", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，若带破甲提升至2.5倍。对HP>60%敌人额外造成最大HP8%真伤。",
      tags: ["conditional","trueDamage"] },
    { id: "trick_tl_tulong", skillId: "tulong_blade", stage: 3, name: "屠龙", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害无视50%防御。敌HP<40%时提升至4.0倍必定暴击。命中后附加重创（受疗-50%持续3回合）。",
      tags: ["burst","armorBreak","execute"] },
    { id: "passive_tl_shixuelongying", skillId: "tulong_blade", stage: 4, name: "嗜血龙影", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "对HP>50%敌人伤害+20%。敌人首次HP<50%时自身获得猎杀（伤害+25%持续3回合）。攻击无视敌人10%防御。",
      tags: ["passive","amplify","pierce"] },

    // ===== 阴阳刀法 =====
    { id: "trick_yy_yinzhan", skillId: "yinyang_blade", stage: 1, name: "阴斩", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，附加阴伤（每回合损失2%最大HP持续3回合可叠2层）。使用后下一个刀法技能切换为阳性。",
      tags: ["dot","toggle"] },
    { id: "trick_yy_yangsha", skillId: "yinyang_blade", stage: 2, name: "阳杀", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，若敌人带阴伤每层+20%伤害。使用后下一个刀法技能切换为阴性。",
      tags: ["amplify","toggle"] },
    { id: "trick_yy_yinsiyangsheng", skillId: "yinyang_blade", stage: 3, name: "阴死阳生", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有阴伤每层造成最大HP4%真伤。引爆≥2层附加阴阳乱（防御-25%受疗-50%持续3回合），自身回复最大HP25%。",
      tags: ["detonate","trueDamage","heal"] },
    { id: "passive_yy_baguadaoyi", skillId: "yinyang_blade", stage: 4, name: "八卦刀意", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "阳性技能暴击率+15%，阴性技能暴伤+25%。每次切换阴阳后下一次刀法冷却-1回合。阴阳负面可同时存在。",
      tags: ["passive","cdReduction","crit"] },

    // ===== 破戒刀法 =====
    { id: "trick_pj_jiedaoduannian", skillId: "pojie_blade", stage: 1, name: "戒刀断念", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，清除敌人1个增益状态。若清除了增益本次伤害+30%。",
      tags: ["cleanse","conditional"] },
    { id: "trick_pj_jingangpo", skillId: "pojie_blade", stage: 2, name: "金刚破", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，无视敌人格挡与减伤。若敌人本回合使用防御技能伤害提升至2.5倍。",
      tags: ["armorBreak","conditional"] },
    { id: "trick_pj_pojiezhan", skillId: "pojie_blade", stage: 3, name: "破戒斩", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害，若敌HP高于自身提升至3.5倍。命中后自身获得戒律状态（减伤30%持续2回合）。",
      tags: ["burst","defense","conditional"] },
    { id: "passive_pj_fonu", skillId: "pojie_blade", stage: 4, name: "佛怒", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "受击时获得1层佛怒（暴击率+5%最多4层持续整场）。佛怒满层时下一次攻击无视40%防御并清空层数。",
      tags: ["passive","stacking","armorBreak"] },

    // ===== 燃木刀法 =====
    { id: "trick_rm_lieyanzhan", skillId: "ranmu_blade", stage: 1, name: "烈焰斩", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，附加灼烧（每回合损失2%最大HP持续3回合可叠3层）。每层使敌人受疗-10%。",
      tags: ["dot","healReduction"] },
    { id: "trick_rm_fentianzhan", skillId: "ranmu_blade", stage: 2, name: "焚天斩", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，若敌人带灼烧每层+15%伤害。命中后灼烧层数+1（不超过3层）。",
      tags: ["amplify","stacking"] },
    { id: "trick_rm_ranmufenlin", skillId: "ranmu_blade", stage: 3, name: "燃木焚林", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有灼烧每层造成最大HP5%真伤(上限25%)。引爆后敌人获得焦痕（防御-20%持续3回合）。",
      tags: ["detonate","trueDamage","debuff"] },
    { id: "passive_rm_xinhuo", skillId: "ranmu_blade", stage: 4, name: "薪火", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "暴击时附加1层灼烧。灼烧被引爆后敌HP<30%时额外受到攻击力80%真伤。免疫灼烧类负面效果。",
      tags: ["passive","immunity","trueDamage"] },

    // ===== 五虎断门刀 =====
    { id: "trick_wh_huxiao", skillId: "wuhu_blade", stage: 1, name: "虎啸", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，降低敌人防御15%持续2回合。若敌HP<50%额外造成最大HP3%真伤。",
      tags: ["debuff","trueDamage"] },
    { id: "trick_wh_duanmenzhan", skillId: "wuhu_blade", stage: 2, name: "断门斩", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害无视30%防御。若敌HP<40%提升至2.8倍不可闪避。",
      tags: ["pierce","execute"] },
    { id: "trick_wh_wuhuduanmen", skillId: "wuhu_blade", stage: 3, name: "五虎断门", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.2,
      effectDesc: "造成3.2倍伤害无视40%防御。敌HP<30%提升至4.5倍必定暴击。若未击杀获得虎威（下回合必定先手伤害+50%）。",
      tags: ["burst","armorBreak","execute"] },
    { id: "passive_wh_hudan", skillId: "wuhu_blade", stage: 4, name: "虎胆", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "对HP<50%敌人伤害+25%。自身HP>80%时伤害+15%。自身HP<30%时暴伤+30%。",
      tags: ["passive","amplify","lowHp"] },

    // ===== 一刀流 =====
    { id: "trick_yd_juhe", skillId: "yidao_blade", stage: 1, name: "居合", type: "buff",
      mpCost: 40, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "本回合不攻击进入居合状态（下回合必定先手攻击伤害+80%）。若居合时受击格挡50%伤害并维持居合。",
      tags: ["buff","initiative"] },
    { id: "trick_yd_badaozhan", skillId: "yidao_blade", stage: 2, name: "拔刀斩", type: "active",
      mpCost: 20, cooldown: 2, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.2,
      effectDesc: "造成1.2倍伤害。若上回合处于居合状态伤害提升至2.5倍且必定暴击。此技能不受冷却增减影响。",
      tags: ["conditional","crit"] },
    { id: "trick_yd_yidaoliangduan", skillId: "yidao_blade", stage: 3, name: "一刀两断", type: "active",
      mpCost: 100, cooldown: 12, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 4.0,
      effectDesc: "造成4.0倍伤害无视50%防御必定暴击。使用后进入虚脱（下回合无法行动防御-50%）。命中后敌HP<20%额外追加最大HP15%真伤。",
      tags: ["burst","armorBreak","selfDebuff"] },
    { id: "passive_yd_wuerdao", skillId: "yidao_blade", stage: 4, name: "无二刀", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每次战斗第一次攻击伤害+40%。自身HP满时暴伤+50%。一刀两断冷却期间每次暴击使冷却缩减1回合。",
      tags: ["passive","burst","cdReduction"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsBlade;
}