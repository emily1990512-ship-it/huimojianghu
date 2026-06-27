// ==================== 暗器体系（外功·进阶） ====================
const SkillsDart = {
  skills: [
    {
      id: "baoyu_dart",
      name: "暴雨梨花",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["combo","pierce"],
      styleBonus: 14,
      desc: "暴雨倾盆，梨花漫天。唐门绝技，见之即亡。",
      attrReward: { agi: 20, critRate: 10, comboRate: 15 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_by_baoyuzhen","trick_by_lihuasan","trick_by_baoyulihua","passive_by_qianzhenjueying"]
    },
    {
      id: "kongque_dart",
      name: "孔雀翎",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["poison","crit"],
      styleBonus: 13,
      desc: "孔雀开屏，华美致命。七种暗器，同时绽放。",
      attrReward: { agi: 18, critDamage: 15, freezeRate: 10 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_kq_kongquenlan","trick_kq_kongquejin","trick_kq_kongqueling","passive_kq_baidubuqin"]
    },
    {
      id: "xiaoli_dart",
      name: "小李飞刀",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["crit"],
      styleBonus: 16,
      desc: "例不虚发，一刀封喉。天下第一飞刀。",
      attrReward: { str: 20, critRate: 15, critDamage: 18 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_xl_feidaoshi","trick_xl_zhuihunshi","trick_xl_libuxufa","passive_xl_daoshen"]
    },
    {
      id: "shengsi_dart",
      name: "生死符",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["ice","crit"],
      styleBonus: 13,
      desc: "以水化冰，以冰为符。生死符出，求生不得求死不能。",
      attrReward: { agi: 18, freezeRate: 15, critDamage: 12 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_ss_hanbingfu","trick_ss_duanchangfu","trick_ss_shengsifu","passive_ss_bingfuhanti"]
    },
    {
      id: "hansha_dart",
      name: "含沙射影",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["dodge","pierce"],
      styleBonus: 12,
      desc: "含沙射影，鬼蜮伎俩。暗箭难防，无影无形。",
      attrReward: { agi: 20, dodgeRate: 15, pierce: 10 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_hs_hansha","trick_hs_sheying","trick_hs_wuyingzhen","passive_hs_guiguijiliang"]
    },
    {
      id: "bingpo_dart",
      name: "冰魄银针",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["ice","crit"],
      styleBonus: 12,
      desc: "冰魄铸针，寒气透骨。中针者血脉凝结，行动迟缓。",
      attrReward: { agi: 18, freezeRate: 14, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_bp_bingzhen","trick_bp_yinzhensuoming","trick_bp_bingpochuanxin","passive_bp_hanpo"]
    },
    {
      id: "zhuihun_dart",
      name: "追魂钉",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["crit","pierce"],
      styleBonus: 11,
      desc: "追魂夺命，钉下无生。一钉入体，如蛆附骨。",
      attrReward: { agi: 18, critRate: 12, hitRate: 15 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_zh_zhuihundingbiao","trick_zh_zhuihundingzhui","trick_zh_zhuihundingjue","passive_zh_ruqufugu"]
    },
    {
      id: "yanwang_dart",
      name: "阎王令",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["crit"],
      styleBonus: 15,
      desc: "阎王要你三更死，谁敢留人到五更。",
      attrReward: { str: 20, critDamage: 20, critRate: 12 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_yw_panguanbi","trick_yw_suominglian","trick_yw_yanwangling","passive_yw_yanwangnu"]
    },
    {
      id: "xiuli_dart",
      name: "袖里箭",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["combo","crit"],
      styleBonus: 12,
      desc: "袖中藏箭，抬手即发。防不胜防，暗箭难防。",
      attrReward: { agi: 20, hitRate: 15, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_xl_xiujian","trick_xl_lianhuanjian","trick_xl_pohoujian","passive_xl_xiuzhongqiankun"]
    },
    {
      id: "tianluo_dart",
      name: "天罗地网",
      type: "dart",
      category: "advanced",
      weaponRequired: "dart",
      style: ["ice","tank"],
      styleBonus: 11,
      desc: "天罗地网，无处可逃。暗器布阵，封锁战场。",
      attrReward: { foc: 20, defensePercent: 12, freezeRate: 10 },
      breakthrough: {
        requireSkill: "basic_dart",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "dart_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "dart_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "dart_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "dart_seal": 10 } }
        ]
      },
      skills: ["trick_tl_tianluoshi","trick_tl_diwangshi","trick_tl_tianluodiwang","passive_tl_bubushaji"]
    }
  ],

  tricks: [
    // ===== 暴雨梨花 =====
    { id: "trick_by_baoyuzhen", skillId: "baoyu_dart", stage: 1, name: "暴雨针", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0.7,
      effectDesc: "发动3连击(70%×3固定不递减)，每段命中附加针伤1层（每回合损失1.5%最大HP最多5层持续3回合）。",
      tags: ["combo","dot"] },
    { id: "trick_by_lihuasan", skillId: "baoyu_dart", stage: 2, name: "梨花散", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.6,
      effectDesc: "发动4连击(60%×4固定不递减)，每层针伤使连击段数+1(最多+2段)。",
      tags: ["combo","scaling"] },
    { id: "trick_by_baoyulihua", skillId: "baoyu_dart", stage: 3, name: "暴雨梨花", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 0.7,
      effectDesc: "发动5连击(70%×5)不可闪避。引爆所有针伤每层造成最大HP3%真伤(上限18%)。",
      tags: ["combo","unmissable","detonate"] },
    { id: "passive_by_qianzhenjueying", skillId: "baoyu_dart", stage: 4, name: "千针绝影", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "连击段数上限+1。每次连击命中30%概率附加1层针伤。针伤被引爆后敌人闪避率-20%持续2回合。",
      tags: ["passive","combo","debuff"] },

    // ===== 孔雀翎 =====
    { id: "trick_kq_kongquenlan", skillId: "kongque_dart", stage: 1, name: "孔雀蓝", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加孔雀毒1层（每回合损失2%最大HP持续3回合最多5层）。",
      tags: ["dot","stacking"] },
    { id: "trick_kq_kongquejin", skillId: "kongque_dart", stage: 2, name: "孔雀金", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，每层孔雀毒额外附加3%最大HP真伤。命中后孔雀毒层数+1。",
      tags: ["trueDamage","stacking"] },
    { id: "trick_kq_kongqueling", skillId: "kongque_dart", stage: 3, name: "孔雀翎", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有孔雀毒每层造成最大HP5%真伤(上限25%)。引爆后附加七色毒瘴（受疗-60%持续3回合）。",
      tags: ["detonate","trueDamage","healReduction"] },
    { id: "passive_kq_baidubuqin", skillId: "kongque_dart", stage: 4, name: "百毒不侵", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "免疫中毒类负面。敌人每层孔雀毒对其伤害+8%(上限40%)。孔雀毒被引爆后敌人获得1层孔雀毒。",
      tags: ["passive","immunity","amplify"] },

    // ===== 小李飞刀 =====
    { id: "trick_xl_feidaoshi", skillId: "xiaoli_dart", stage: 1, name: "飞刀式", type: "active",
      mpCost: 25, cooldown: 2, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害必定命中。命中后自身获得1层刀意（暴击率+8%最多5层整场有效）。",
      tags: ["unmissable","stacking"] },
    { id: "trick_xl_zhuihunshi", skillId: "xiaoli_dart", stage: 2, name: "追魂式", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，消耗一半刀意层数（向下取整）每层+15%伤害。消耗≥2层时不可闪避。",
      tags: ["burst","unmissable"] },
    { id: "trick_xl_libuxufa", skillId: "xiaoli_dart", stage: 3, name: "例不虚发", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.2,
      effectDesc: "造成3.2倍伤害必定命中不可闪避，暴伤+80%。若敌HP<35%伤害提升至4.5倍。",
      tags: ["crit","burst","execute"] },
    { id: "passive_xl_daoshen", skillId: "xiaoli_dart", stage: 4, name: "刀神", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "命中率+25%。攻击被闪避时获得1层刀意且下次攻击必定命中。刀意满层时飞刀类技能冷却-1回合。",
      tags: ["passive","hit","cdReduction"] },

    // ===== 生死符 =====
    { id: "trick_ss_hanbingfu", skillId: "shengsi_dart", stage: 1, name: "寒冰符", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加符冰1层（每层-5%速度-3%攻击，最多4层整场有效）。30%概率附加冰冻。",
      tags: ["debuff","freeze"] },
    { id: "trick_ss_duanchangfu", skillId: "shengsi_dart", stage: 2, name: "断肠符", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，每层符冰+12%伤害。若敌人处于冰冻则必定暴击。",
      tags: ["amplify","crit"] },
    { id: "trick_ss_shengsifu", skillId: "shengsi_dart", stage: 3, name: "生死符", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有符冰每层造成最大HP4%真伤(上限20%)。引爆后附加求生不得（每回合随机封印1个技能持续3回合）。",
      tags: ["detonate","trueDamage","control"] },
    { id: "passive_ss_bingfuhanti", skillId: "shengsi_dart", stage: 4, name: "冰符寒体", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "免疫冰冻负面。每次附加符冰时回复自身最大MP5%。符冰满4层时敌人受到的所有伤害+15%。",
      tags: ["passive","immunity","regen"] },

    // ===== 含沙射影 =====
    { id: "trick_hs_hansha", skillId: "hansha_dart", stage: 1, name: "含沙", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.2,
      effectDesc: "造成1.2倍伤害，降低敌人命中率20%持续2回合。若本回合成功闪避敌人攻击额外附加1层沙毒（每回合损失2%最大HP持续3回合可叠3层）。",
      tags: ["debuff","dot"] },
    { id: "trick_hs_sheying", skillId: "hansha_dart", stage: 2, name: "射影", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，若敌人命中率被降低伤害提升至2.2倍。无视敌人30%防御。",
      tags: ["conditional","pierce"] },
    { id: "trick_hs_wuyingzhen", skillId: "hansha_dart", stage: 3, name: "无影针", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害不可闪避。引爆所有沙毒每层造成最大HP4%真伤。若本回合先手攻击伤害+30%。",
      tags: ["unmissable","detonate","initiative"] },
    { id: "passive_hs_guiguijiliang", skillId: "hansha_dart", stage: 4, name: "鬼蜮伎俩", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "先手攻击时敌人命中率-15%持续2回合。闪避成功后获得1层隐匿（下次攻击伤害+20%）。自身闪避率+12%。",
      tags: ["passive","dodge","amplify"] },

    // ===== 冰魄银针 =====
    { id: "trick_bp_bingzhen", skillId: "bingpo_dart", stage: 1, name: "冰针", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加冰针入体1层（速度-8%可叠4层持续3回合）。25%概率附加冰冻。",
      tags: ["slow","freeze"] },
    { id: "trick_bp_yinzhensuoming", skillId: "bingpo_dart", stage: 2, name: "银针索命", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.7,
      effectDesc: "造成1.7倍伤害，每层冰针入体+15%伤害。层数≥2时40%概率附加冰冻。",
      tags: ["amplify","freeze"] },
    { id: "trick_bp_bingpochuanxin", skillId: "bingpo_dart", stage: 3, name: "冰魄穿心", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害必定暴击。引爆所有冰针入体每层造成最大HP3%真伤。引爆后敌人速度-40%持续2回合。",
      tags: ["crit","detonate","slow"] },
    { id: "passive_bp_hanpo", skillId: "bingpo_dart", stage: 4, name: "寒魄", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "冰控成功率+20%。敌人速度每降低10%对其伤害+6%(上限30%)。附加冰冻时回复自身最大MP8%。",
      tags: ["passive","amplify","regen"] },

    // ===== 追魂钉 =====
    { id: "trick_zh_zhuihundingbiao", skillId: "zhuihun_dart", stage: 1, name: "追魂钉·标", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加追魂标记（你对该敌人命中率+20%持续3回合不可叠加）。",
      tags: ["mark","hit"] },
    { id: "trick_zh_zhuihundingzhui", skillId: "zhuihun_dart", stage: 2, name: "追魂钉·追", type: "active",
      mpCost: 40, cooldown: 3, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，若敌人带追魂标记伤害提升至2.2倍且不可闪避。使用后清除标记。",
      tags: ["conditional","unmissable"] },
    { id: "trick_zh_zhuihundingjue", skillId: "zhuihun_dart", stage: 3, name: "追魂钉·绝", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害不可闪避无视防御30%。若前2回合内触发过追魂标记伤害提升至3.5倍。",
      tags: ["burst","pierce","unmissable"] },
    { id: "passive_zh_ruqufugu", skillId: "zhuihun_dart", stage: 4, name: "如蛆附骨", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人闪避后自动附加追魂标记（每3回合最多1次）。攻击带标记的敌人时吸血+20%。标记被清除时敌人下回合命中率-25%。",
      tags: ["passive","mark","lifesteal"] },

    // ===== 阎王令 =====
    { id: "trick_yw_panguanbi", skillId: "yanwang_dart", stage: 1, name: "判官笔", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，附加生死簿（3回合后引爆造成敌人最大HP15%真伤不可清除）。",
      tags: ["delayedDamage","trueDamage"] },
    { id: "trick_yw_suominglian", skillId: "yanwang_dart", stage: 2, name: "索命链", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，若敌人带生死簿则引爆倒计时-1回合。若减至0回合立即引爆。",
      tags: ["accelerate","conditional"] },
    { id: "trick_yw_yanwangling", skillId: "yanwang_dart", stage: 3, name: "阎王令", type: "active",
      mpCost: 80, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击。立即引爆生死簿并使其伤害翻倍(30%最大HP真伤)。引爆后附加阎王令下（受疗-80%持续3回合）。",
      tags: ["crit","detonate","healReduction"] },
    { id: "passive_yw_yanwangnu", skillId: "yanwang_dart", stage: 4, name: "阎王怒", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "战斗开始时敌人获得1层生死簿(倒计时5回合)。生死簿引爆后敌人重新获得1层(倒计时4回合)。生死簿引爆伤害无视减伤。",
      tags: ["passive","delayedDamage","autoMark"] },

    // ===== 袖里箭 =====
    { id: "trick_xl_xiujian", skillId: "xiuli_dart", stage: 1, name: "袖箭", type: "active",
      mpCost: 20, cooldown: 2, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.2,
      effectDesc: "造成1.2倍伤害必定先手。打断敌人本回合技能（技能失效进入冷却）。",
      tags: ["initiative","interrupt"] },
    { id: "trick_xl_lianhuanjian", skillId: "xiuli_dart", stage: 2, name: "连环箭", type: "active",
      mpCost: 40, cooldown: 3, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0.8,
      effectDesc: "发动3连击(80%×3固定不递减)。若第一段打断敌人技能后续两段伤害翻倍。",
      tags: ["combo","interrupt"] },
    { id: "trick_xl_pohoujian", skillId: "xiuli_dart", stage: 3, name: "破喉箭", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害不可闪避。若敌人本回合使用了技能伤害提升至3.8倍且附加失声（无法使用技能持续2回合）。",
      tags: ["burst","unmissable","control"] },
    { id: "passive_xl_xiuzhongqiankun", skillId: "xiuli_dart", stage: 4, name: "袖中乾坤", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "冷却缩减20%。敌人使用技能时20%概率自动触发一次袖箭打断（每4回合最多1次）。打断成功后自身获得先机（下回合必定先手）。",
      tags: ["passive","cdReduction","interrupt"] },

    // ===== 天罗地网 =====
    { id: "trick_tl_tianluoshi", skillId: "tianluo_dart", stage: 1, name: "天罗式", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，布下天罗（持续4回合敌人速度-15%闪避率-15%）。",
      tags: ["field","debuff"] },
    { id: "trick_tl_diwangshi", skillId: "tianluo_dart", stage: 2, name: "地网式", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，若天罗生效中额外附加地网（敌人无法闪避持续2回合）。",
      tags: ["conditional","unmissable"] },
    { id: "trick_tl_tianluodiwang", skillId: "tianluo_dart", stage: 3, name: "天罗地网", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆天罗地网造成最大HP15%真伤。引爆后附加网缚（无法行动1回合不可闪避2回合）。",
      tags: ["detonate","trueDamage","stun"] },
    { id: "passive_tl_bubushaji", skillId: "tianluo_dart", stage: 4, name: "步步杀机", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人在天罗中每行动1回合受到最大HP2%真伤。自身在天罗中获得减伤15%。天罗被引爆后冷却中的暗器技能冷却-2回合。",
      tags: ["passive","field","cdReduction"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsDart;
}