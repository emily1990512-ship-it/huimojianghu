// ==================== 棍法体系（外功·进阶） ====================
const SkillsStaff = {
  skills: [
    {
      id: "qimei_staff",
      name: "齐眉棍法",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["tank","counter"],
      styleBonus: 10,
      desc: "棍与眉齐，心与棍合。大巧若拙，返璞归真。",
      attrReward: { str: 15, defensePercent: 15, blockRate: 15 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_qm_qimeisao","trick_qm_dangtoubang","trick_qm_dianxinchuo","passive_qm_gunyingchongchong"]
    },
    {
      id: "dagou_staff",
      name: "打狗棍法",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["counter","dodge"],
      styleBonus: 12,
      desc: "丐帮镇帮之宝，专打恶犬。巧中藏拙，拙中带巧。",
      attrReward: { agi: 18, blockRate: 12, counterRate: 12 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_dg_luoyesao","trick_dg_zhenda","trick_dg_ligunji","passive_dg_dagoudazhen"]
    },
    {
      id: "fumo_staff",
      name: "伏魔棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["crit","tank"],
      styleBonus: 11,
      desc: "降妖伏魔，金刚怒目。佛门棍法，以恶制恶。",
      attrReward: { str: 18, foc: 15, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_fm_jiangyao","trick_fm_fumo","trick_fm_rumo","passive_fm_yaoguangmoying"]
    },
    {
      id: "wuji_staff",
      name: "无极棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["tank","counter"],
      styleBonus: 12,
      desc: "无极生太极，棍出无形。大巧不工，以意驭棍。",
      attrReward: { foc: 22, defensePercent: 15, blockRate: 10 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_wj_henggunshi","trick_wj_pigunshi","trick_wj_guagunshi","passive_wj_wujihuti"]
    },
    {
      id: "fanjiang_staff",
      name: "翻江棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["pierce","counter"],
      styleBonus: 11,
      desc: "翻江倒海，棍扫乾坤。势大力沉，无可阻挡。",
      attrReward: { str: 20, critDamage: 15, blockRate: 10 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_fj_fanjiangshi","trick_fj_daohaishi","trick_fj_fanjiangdaohai","passive_fj_gunyaqiankun"]
    },
    {
      id: "jingangchu_staff",
      name: "金刚杵",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["tank","reflect"],
      styleBonus: 13,
      desc: "佛门护法，金刚怒目。金刚杵下，万邪不侵。",
      attrReward: { vit: 20, defensePercent: 18, counterRate: 8 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_jc_jingangshi","trick_jc_chuji","trick_jc_jingangchuluo","passive_jc_budongjingang"]
    },
    {
      id: "pozhen_staff",
      name: "破阵棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["pierce","crit"],
      styleBonus: 12,
      desc: "万军之中，一棍破阵。专破甲胄，专碎阵法。",
      attrReward: { str: 20, pierce: 20, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_pz_pozhenchu","trick_pz_suijiashi","trick_pz_pozhenyiji","passive_pz_zhenpo"]
    },
    {
      id: "liuhe_staff",
      name: "六合棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["tank","ice"],
      styleBonus: 11,
      desc: "天地四方为六合，棍合六合，无处可逃。",
      attrReward: { foc: 20, defensePercent: 12, blockRate: 12 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_lh_liuhedi","trick_lh_liuhetian","trick_lh_liuheguiyi","passive_lh_liuhegunyu"]
    },
    {
      id: "fengmo_staff",
      name: "疯魔棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["combo","crit"],
      styleBonus: 14,
      desc: "疯魔乱舞，棍出无章。不疯魔不成活。",
      attrReward: { str: 20, critRate: 15, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_fm_luanpifeng","trick_fm_fengmowu","trick_fm_fengmoruti","passive_fm_bufengmobuchenghuo"]
    },
    {
      id: "liangtian_staff",
      name: "量天棍",
      type: "staff",
      category: "advanced",
      weaponRequired: "staff",
      style: ["dodge","crit"],
      styleBonus: 12,
      desc: "以棍量天，以意为尺。丈量天地，丈量人心。",
      attrReward: { agi: 20, hitRate: 18, critRate: 10 },
      breakthrough: {
        requireSkill: "basic_staff",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "staff_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "staff_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "staff_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "staff_seal": 10 } }
        ]
      },
      skills: ["trick_lt_liangtianchi","trick_lt_dinghaizhen","trick_lt_liangtianyiji","passive_lt_ruyisuixing"]
    }
  ],

  tricks: [
    // ===== 齐眉棍法 =====
    { id: "trick_qm_qimeisao", skillId: "qimei_staff", stage: 1, name: "齐眉扫", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，降低敌人命中率15%持续2回合。若本回合格挡成功，伤害+30%。",
      tags: ["debuff","conditional"] },
    { id: "trick_qm_dangtoubang", skillId: "qimei_staff", stage: 2, name: "当头棒", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，若敌人上回合使用了技能则附加眩晕1回合。命中后降低敌人攻击力15%持续2回合。",
      tags: ["stun","debuff"] },
    { id: "trick_qm_dianxinchuo", skillId: "qimei_staff", stage: 3, name: "点心戳", type: "active",
      mpCost: 55, cooldown: 5, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.2,
      effectDesc: "造成2.2倍伤害，无视敌人30%防御。若本场累计格挡成功3次以上，本次必定暴击。",
      tags: ["pierce","crit"] },
    { id: "passive_qm_gunyingchongchong", skillId: "qimei_staff", stage: 4, name: "棍影重重", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "格挡率+20%。格挡成功后下一次攻击伤害+25%。每成功格挡3次，自身防御力+10%（最多30%持续整场）。",
      tags: ["passive","block","stacking"] },

    // ===== 打狗棍法 =====
    { id: "trick_dg_luoyesao", skillId: "dagou_staff", stage: 1, name: "落叶扫", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，降低敌人速度20%持续2回合。若敌人速度高于自身，伤害提升至1.8倍。",
      tags: ["slow","conditional"] },
    { id: "trick_dg_zhenda", skillId: "dagou_staff", stage: 2, name: "阵打", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，若敌人带有减速状态附加绊倒（下回合无法行动，每场限1次）。",
      tags: ["stun","conditional"] },
    { id: "trick_dg_ligunji", skillId: "dagou_staff", stage: 3, name: "立棍击", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，本回合格挡率+40%。格挡成功后伤害翻倍至4.0倍。",
      tags: ["block","burst"] },
    { id: "passive_dg_dagoudazhen", skillId: "dagou_staff", stage: 4, name: "打狗大阵", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人速度高于自身时格挡率+25%。格挡成功后降低敌人速度15%（持续2回合可叠2层）。敌人速度每降低10%你对他的伤害+5%。",
      tags: ["passive","block","slow"] },

    // ===== 伏魔棍 =====
    { id: "trick_fm_jiangyao", skillId: "fumo_staff", stage: 1, name: "降妖", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，附加伏魔印1层（每层降低敌人暴击率8%、暴伤10%，最多3层整场有效）。",
      tags: ["debuff","stacking"] },
    { id: "trick_fm_fumo", skillId: "fumo_staff", stage: 2, name: "伏魔", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，每层伏魔印+15%伤害。层数≥2时40%概率附加封魔（无法使用技能持续1回合）。",
      tags: ["amplify","control"] },
    { id: "trick_fm_rumo", skillId: "fumo_staff", stage: 3, name: "入魔", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害，消耗所有伏魔印每层造成最大HP5%真伤(上限20%)。自身获得魔劲（伤害+35%持续2回合，结束后防御-20%持续1回合）。",
      tags: ["detonate","trueDamage","selfDebuff"] },
    { id: "passive_fm_yaoguangmoying", skillId: "fumo_staff", stage: 4, name: "妖光魔影", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人暴击率-15%。敌人暴击时自动附加1层伏魔印。自身受到暴击伤害-25%。魔劲状态下攻击回复伤害量15%的HP。",
      tags: ["passive","debuff","lifesteal"] },

    // ===== 无极棍 =====
    { id: "trick_wj_henggunshi", skillId: "wuji_staff", stage: 1, name: "横棍式", type: "defense",
      mpCost: 25, cooldown: 2, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "进入横棍姿态：受到伤害-30%，受击后获得1层无极劲（每层防御+6%，最多5层整场有效）。",
      tags: ["defense","stacking"] },
    { id: "trick_wj_pigunshi", skillId: "wuji_staff", stage: 2, name: "劈棍式", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，消耗所有无极劲每层+12%伤害。消耗≥3层附加眩晕1回合。",
      tags: ["burst","stun"] },
    { id: "trick_wj_guagunshi", skillId: "wuji_staff", stage: 3, name: "挂棍式", type: "active",
      mpCost: 55, cooldown: 5, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，本回合格挡率+35%。格挡成功后将被格挡伤害100%附加到本次攻击中（上限自身攻击力120%）。",
      tags: ["block","counter"] },
    { id: "passive_wj_wujihuti", skillId: "wuji_staff", stage: 4, name: "无极护体", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "战斗开始时获得2层无极劲。每回合结束时若本回合未受伤害获得1层无极劲。无极劲满层时受到的所有伤害-15%。",
      tags: ["passive","stacking","reduce"] },

    // ===== 翻江棍 =====
    { id: "trick_fj_fanjiangshi", skillId: "fanjiang_staff", stage: 1, name: "翻江式", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害，降低敌人格挡率20%持续2回合。若敌人本回合使用防御技能则格挡率降低效果翻倍。",
      tags: ["debuff","conditional"] },
    { id: "trick_fj_daohaishi", skillId: "fanjiang_staff", stage: 2, name: "倒海式", type: "active",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 2.0,
      effectDesc: "造成2.0倍伤害，无视敌人格挡。若敌人处于格挡率降低状态伤害提升至2.6倍。",
      tags: ["armorBreak","conditional"] },
    { id: "trick_fj_fanjiangdaohai", skillId: "fanjiang_staff", stage: 3, name: "翻江倒海", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害，附加溃防（防御-25%格挡-30%持续3回合）。若敌HP<40%伤害提升至3.5倍。",
      tags: ["burst","debuff","execute"] },
    { id: "passive_fj_gunyaqiankun", skillId: "fanjiang_staff", stage: 4, name: "棍压乾坤", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击时无视敌人15%格挡率。敌人格挡成功后下一次攻击对其伤害+25%。自身格挡成功时降低敌人攻击力10%持续2回合。",
      tags: ["passive","armorBreak","debuff"] },

    // ===== 金刚杵 =====
    { id: "trick_jc_jingangshi", skillId: "jingangchu_staff", stage: 1, name: "金刚式", type: "defense",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "本回合受到伤害-35%，将减免伤害的60%反弹给敌人（真伤，上限自身最大HP12%）。",
      tags: ["defense","reflect"] },
    { id: "trick_jc_chuji", skillId: "jingangchu_staff", stage: 2, name: "杵击", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，附加自身最大HP6%真伤。若本回合受到过伤害附加真伤翻倍至12%。",
      tags: ["hpDamage","conditional"] },
    { id: "trick_jc_jingangchuluo", skillId: "jingangchu_staff", stage: 3, name: "金刚杵落", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害不可闪避，附加自身最大HP15%真伤。命中后获得金刚不坏（受到伤害-40%持续2回合）。",
      tags: ["burst","unmissable","defense"] },
    { id: "passive_jc_budongjingang", skillId: "jingangchu_staff", stage: 4, name: "不动金刚", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "永久减伤8%。每次受到伤害回复自身最大HP3%。自身HP<40%时减伤效果翻倍至16%。",
      tags: ["passive","reduce","heal"] },

    // ===== 破阵棍 =====
    { id: "trick_pz_pozhenchu", skillId: "pozhen_staff", stage: 1, name: "破阵杵", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.4,
      effectDesc: "造成1.4倍伤害，无视敌人20%防御。附加破甲1层（防御-10%可叠3层持续3回合）。",
      tags: ["pierce","stacking"] },
    { id: "trick_pz_suijiashi", skillId: "pozhen_staff", stage: 2, name: "碎甲式", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，无视敌人30%防御。每层破甲使额外无视防御10%。",
      tags: ["pierce","amplify"] },
    { id: "trick_pz_pozhenyiji", skillId: "pozhen_staff", stage: 3, name: "破阵一击", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害无视防御50%。引爆所有破甲层数每层造成最大HP3%真伤。引爆后敌人防御-30%持续3回合。",
      tags: ["burst","armorBreak","detonate"] },
    { id: "passive_pz_zhenpo", skillId: "pozhen_staff", stage: 4, name: "阵破", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "攻击永久无视敌人10%防御。敌人使用防御技能时自身获得破阵状态（下次攻击无视额外20%防御）。暴击时附加1层破甲。",
      tags: ["passive","pierce","stacking"] },

    // ===== 六合棍 =====
    { id: "trick_lh_liuhedi", skillId: "liuhe_staff", stage: 1, name: "六合·地", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，附加地缚（速度-15%持续3回合可叠2层）。",
      tags: ["slow","stacking"] },
    { id: "trick_lh_liuhetian", skillId: "liuhe_staff", stage: 2, name: "六合·天", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.6,
      effectDesc: "造成1.6倍伤害，附加天压（攻击力-12%持续3回合可叠2层）。",
      tags: ["debuff","stacking"] },
    { id: "trick_lh_liuheguiyi", skillId: "liuhe_staff", stage: 3, name: "六合归一", type: "active",
      mpCost: 65, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，引爆所有地缚与天压层数每层造成最大HP3%真伤。引爆≥3层附加六合封（无法使用技能持续2回合）。",
      tags: ["detonate","trueDamage","control"] },
    { id: "passive_lh_liuhegunyu", skillId: "liuhe_staff", stage: 4, name: "六合棍域", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人每带有一个减速或降攻负面状态，你对他的伤害+10%(上限30%)。每次附加减速或降攻状态时回复自身最大MP5%。",
      tags: ["passive","amplify","regen"] },

    // ===== 疯魔棍 =====
    { id: "trick_fm_luanpifeng", skillId: "fengmo_staff", stage: 1, name: "乱披风", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0.8,
      effectDesc: "发动3连击(80→70→60%)，每段独立判定命中。每命中一段获得1层疯魔劲（暴击率+6%最多5层整场有效）。",
      tags: ["combo","stacking"] },
    { id: "trick_fm_fengmowu", skillId: "fengmo_staff", stage: 2, name: "疯魔舞", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.8,
      effectDesc: "造成1.8倍伤害，消耗一半疯魔劲层数（向下取整）每层+15%伤害。消耗后剩余层数翻倍。",
      tags: ["burst","stacking"] },
    { id: "trick_fm_fengmoruti", skillId: "fengmo_staff", stage: 3, name: "疯魔入体", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害必定暴击。消耗所有疯魔劲每层+20%暴伤。使用后防御力归零1回合。",
      tags: ["crit","burst","selfDebuff"] },
    { id: "passive_fm_bufengmobuchenghuo", skillId: "fengmo_staff", stage: 4, name: "不疯魔不成活", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "受击时获得1层疯魔劲。疯魔劲满层时所有攻击吸血+25%。自身HP<30%时每回合自动获得1层疯魔劲。",
      tags: ["passive","lifesteal","lowHp"] },

    // ===== 量天棍 =====
    { id: "trick_lt_liangtianchi", skillId: "liangtian_staff", stage: 1, name: "量天尺", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.3,
      effectDesc: "造成1.3倍伤害，命中率+30%。命中后标记敌人尺量（闪避率-20%持续3回合）。",
      tags: ["hit","debuff"] },
    { id: "trick_lt_dinghaizhen", skillId: "liangtian_staff", stage: 2, name: "定海针", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "造成1.5倍伤害不可闪避。若敌人带有尺量伤害提升至2.2倍并清除尺量标记。",
      tags: ["unmissable","conditional"] },
    { id: "trick_lt_liangtianyiji", skillId: "liangtian_staff", stage: 3, name: "量天一击", type: "active",
      mpCost: 65, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.8,
      effectDesc: "造成2.8倍伤害必定命中不可闪避，无视防御25%。若敌HP>50%额外造成最大HP10%真伤。",
      tags: ["burst","trueDamage","unmissable"] },
    { id: "passive_lt_ruyisuixing", skillId: "liangtian_staff", stage: 4, name: "如意随行", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "命中率+25%。攻击被闪避时下次攻击伤害+30%且必定命中。敌人闪避率每高于自身5%自身暴击率+3%(上限+18%)。",
      tags: ["passive","hit","crit"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsStaff;
}