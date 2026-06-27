// ==================== 剑法体系（外功·进阶） ====================
const SkillsSword = {
  // ---------- 外功武学定义 ----------
  skills: [
    {
      id: "qinglian_sword",
      name: "青莲剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["combo","crit"],
      styleBonus: 12,
      desc: "诗酒江湖，狂放不羁。以酒入剑，剑出如诗。",
      // 属性总加成（阶段四全部获得）
      attrReward: { str: 25, critRate: 8, comboRate: 10 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_ql_jiangjinjiu","trick_ql_changxiangsi","trick_ql_xiakexing","passive_ql_shijiukuangge"]
    },
    {
      id: "qiushui_sword",
      name: "秋水剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["counter","ice"],
      styleBonus: 10,
      desc: "道法自然，上善若水。以静制动，以柔克刚。",
      attrReward: { foc: 25, defensePercent: 10, counterRate: 10 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_qs_qiushuishizhi","trick_qs_wangyangxingtan","trick_qs_qiuyishuizhongying","passive_qs_shangshanruoshui"]
    },
    {
      id: "luoyan_sword",
      name: "落雁剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["crit","pierce"],
      styleBonus: 11,
      desc: "大漠孤烟，长河落日。质朴肃杀，征雁过天。",
      attrReward: { str: 20, critRate: 10, pierce: 15 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_ly_yanfei","trick_ly_yanhui","trick_ly_yanluo","passive_ly_changheluori"]
    },
    {
      id: "dugu_sword",
      name: "独孤九剑",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["crit","counter"],
      styleBonus: 14,
      desc: "剑魔所创，无招胜有招。破尽天下武学。",
      attrReward: { agi: 20, hitRate: 10, critDamage: 15 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_dg_jianyimantian","trick_dg_jianqizongheng","trick_dg_wanjiangguiyi","passive_dg_wuzhaoshengyouzhao"]
    },
    {
      id: "taiji_sword",
      name: "太极剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["counter","tank"],
      styleBonus: 12,
      desc: "张三丰所创，以意驭剑，后发制人。",
      attrReward: { foc: 25, defensePercent: 15, counterRate: 5 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_tj_siliangboqianjin","trick_tj_hunyuanheyi","trick_tj_xianrenzhilu","passive_tj_shengchengbuyi"]
    },
    {
      id: "bingxin_sword",
      name: "冰心剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["ice","crit"],
      styleBonus: 11,
      desc: "冰川雪谷，冻结万物。",
      attrReward: { str: 15, freezeRate: 12, critDamage: 10 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_bx_bingfengtiandi","trick_bx_fengxuemanian","trick_bx_xueyingbenglie","passive_bx_bingxinyujie"]
    },
    {
      id: "xiaoyao_sword",
      name: "逍遥剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["dodge","counter"],
      styleBonus: 12,
      desc: "轻灵潇洒，如舞如蹈。美到极致中暗藏杀机。",
      attrReward: { agi: 25, dodgeRate: 12, counterRate: 8 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_xy_chunfengfurenzui","trick_xy_liuyesuirenxiao","trick_xy_caidiezhuorenyi","passive_xy_zizaisuyao"]
    },
    {
      id: "junzi_sword",
      name: "君子剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["tank","regen"],
      styleBonus: 10,
      desc: "儒门剑法，中正平和，以德服人。",
      attrReward: { vit: 20, foc: 20, hpPercent: 10, defensePercent: 5 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_jz_ruqieruchuo","trick_jz_ruzuoruzhuo","trick_jz_wenrunruyu","passive_jz_haoranzhengqi"]
    },
    {
      id: "liangyi_sword",
      name: "两仪剑法",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["counter","crit"],
      styleBonus: 12,
      desc: "太极生两仪，阴阳相济，刚柔互用。",
      attrReward: { foc: 20, counterRate: 8, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_ly_yin","trick_ly_yang","trick_ly_yinyangnizhuan","passive_ly_liangyixiangsheng"]
    },
    {
      id: "liuxing_sword",
      name: "流星蝴蝶剑",
      type: "sword",
      category: "advanced",
      weaponRequired: "sword",
      style: ["dodge","combo"],
      styleBonus: 13,
      desc: "极致的速度与死亡的浪漫。流星一瞬，蝴蝶翩跹。",
      attrReward: { agi: 25, dodgeRate: 10, critRate: 8 },
      breakthrough: {
        requireSkill: "basic_sword",
        stages: [
          { stage: 1, basicLevel: 1,   itemCost: { "sword_seal": 0 } },
          { stage: 2, basicLevel: 100, itemCost: { "sword_seal": 3 } },
          { stage: 3, basicLevel: 200, itemCost: { "sword_seal": 5 } },
          { stage: 4, basicLevel: 300, itemCost: { "sword_seal": 10 } }
        ]
      },
      skills: ["trick_lx_liuxingganyue","trick_lx_hudiechuanhua","trick_lx_liuxinghudieluo","passive_lx_diemengzhuangzhou"]
    }
  ],

  // ---------- 剑法技能池（每个剑法4个） ----------
  tricks: [
    // ===== 青莲剑法 =====
    { id: "trick_ql_jiangjinjiu", skillId: "qinglian_sword", stage: 1, name: "将进酒", type: "active",
      mpCost: 35, cooldown: 5, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "发动2连击（100%→80%），命中+20%。第二击附带敌人最大HP3%真伤。侠客行状态下提升为3连击。",
      tags: ["combo","trueDamage"] },
    { id: "trick_ql_changxiangsi", skillId: "qinglian_sword", stage: 2, name: "长相思", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.0,
      effectDesc: "发动3连击（100→80→70%），不可闪避。每一击附带敌人最大HP3%真伤。",
      tags: ["combo","unmissable","trueDamage"] },
    { id: "trick_ql_xiakexing", skillId: "qinglian_sword", stage: 3, name: "侠客行", type: "buff",
      mpCost: 100, cooldown: 10, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 0,
      effectDesc: "进入侠客行状态5回合：所有连击必定触发且为3连击，每击伤害固定100%。将进酒提升为3连击。",
      tags: ["combo","state"] },
    { id: "passive_ql_shijiukuangge", skillId: "qinglian_sword", stage: 4, name: "诗酒狂歌", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "所有技能冷却-2(最低1)。连击每击伤害+15%。每次造成伤害额外附带3%最大HP真伤。MP<30%时真伤翻倍。",
      tags: ["passive","cdReduction","trueDamage"] },

    // ===== 秋水剑法 =====
    { id: "trick_qs_qiushuishizhi", skillId: "qiushui_sword", stage: 1, name: "秋水时至", type: "active",
      mpCost: 30, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害，附加「秋水」标记3回合：敌人攻击-10%，每次攻击你时有30%概率触发你的反击。",
      tags: ["debuff","counter"] },
    { id: "trick_qs_wangyangxingtan", skillId: "qiushui_sword", stage: 2, name: "望洋兴叹", type: "defense",
      mpCost: 45, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0,
      effectDesc: "本回合进入格挡姿态，受伤-40%。格挡成功则敌人命中-20%、攻击-15%，持续2回合。",
      tags: ["defense","debuff"] },
    { id: "trick_qs_qiuyishuizhongying", skillId: "qiushui_sword", stage: 3, name: "秋意水中影", type: "active",
      mpCost: 55, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 0,
      effectDesc: "造成真伤（防御力×2.5）。若目标有秋水标记，附加虚弱（攻击-20%），持续2回合。",
      tags: ["trueDamage","debuff"] },
    { id: "passive_qs_shangshanruoshui", skillId: "qiushui_sword", stage: 4, name: "上善若水", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每受到3次攻击自动触发一次秋水时至反击（不耗MP，不冷却）。自身反击伤害+20%。",
      tags: ["passive","autoCounter"] },

    // ===== 落雁剑法 =====
    { id: "trick_ly_yanfei", skillId: "luoyan_sword", stage: 1, name: "雁飞", type: "active",
      mpCost: 25, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "本回合命中+30%，下一击暴击率+15%。",
      tags: ["buff","crit"] },
    { id: "trick_ly_yanhui", skillId: "luoyan_sword", stage: 2, name: "雁回", type: "counter",
      mpCost: 40, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.0,
      effectDesc: "本回合格挡40%伤害，然后立即反击（100%伤害）。若反击暴击则眩晕敌人1回合。",
      tags: ["counter","stun"] },
    { id: "trick_ly_yanluo", skillId: "luoyan_sword", stage: 3, name: "雁落", type: "active",
      mpCost: 70, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害。敌人HP<40%时必定暴击且伤害提升至3.0倍。",
      tags: ["execute","crit"] },
    { id: "passive_ly_changheluori", skillId: "luoyan_sword", stage: 4, name: "长河落日", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每5回合获1层落日(最多3层)，每层+25%下次伤害。3层时可消耗全部层数使本次攻击必定暴击。",
      tags: ["passive","stacking"] },

    // ===== 独孤九剑 =====
    { id: "trick_dg_jianyimantian", skillId: "dugu_sword", stage: 1, name: "剑意漫天", type: "buff",
      mpCost: 40, cooldown: 5, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "释放剑意笼罩自身3回合。期间每次使用技能暴伤+20%(可叠60%)；敌人每次用技能，你对其普攻追击一次。",
      tags: ["buff","counter"] },
    { id: "trick_dg_jianqizongheng", skillId: "dugu_sword", stage: 2, name: "剑气纵横", type: "active",
      mpCost: 55, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.5,
      effectDesc: "根据剑意层数造成伤害(基础1.5倍，每层+0.5倍)，结算后清空剑意。",
      tags: ["burst"] },
    { id: "trick_dg_wanjiangguiyi", skillId: "dugu_sword", stage: 3, name: "万剑归一", type: "active",
      mpCost: 90, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "无视防御/格挡/减伤，造成攻击力×3.0固定伤害。若敌人本回合使用防御/格挡，伤害翻倍。",
      tags: ["trueDamage","armorBreak"] },
    { id: "passive_dg_wuzhaoshengyouzhao", skillId: "dugu_sword", stage: 4, name: "无招胜有招", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "敌人对你的暴击加成与破防效果减半。自身攻击10%概率无视闪避。",
      tags: ["passive","resistance"] },

    // ===== 太极剑法 =====
    { id: "trick_tj_siliangboqianjin", skillId: "taiji_sword", stage: 1, name: "四两拨千斤", type: "defense",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 0,
      effectDesc: "伤害转移至下回合(上限最大HP30%)。下回合反击伤害+50%。",
      tags: ["defense","counter"] },
    { id: "trick_tj_hunyuanheyi", skillId: "taiji_sword", stage: 2, name: "混元归一", type: "buff",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0,
      effectDesc: "展开太极气场3回合：受伤-20%，每回合结束回复最大MP10%。",
      tags: ["buff","regen"] },
    { id: "trick_tj_xianrenzhilu", skillId: "taiji_sword", stage: 3, name: "仙人指路", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.5,
      effectDesc: "造成2.5倍伤害，无视闪避。若敌人本回合尝试闪避，则必定暴击。",
      tags: ["unmissable","crit"] },
    { id: "passive_tj_shengchengbuyi", skillId: "taiji_sword", stage: 4, name: "生生不息", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每回合受击回5%HP。成功反击时回3%MP，并降低攻击者速度10%持续2回合。",
      tags: ["passive","heal","slow"] },

    // ===== 冰心剑法 =====
    { id: "trick_bx_bingfengtiandi", skillId: "bingxin_sword", stage: 1, name: "冰封天地", type: "active",
      mpCost: 45, cooldown: 5, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害，40%概率附加「冰冻」(无法行动1回合)。",
      tags: ["freeze","control"] },
    { id: "trick_bx_fengxuemanian", skillId: "bingxin_sword", stage: 2, name: "风雪漫天", type: "active",
      mpCost: 50, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.0,
      effectDesc: "造成伤害+2层霜寒(每层-5%攻击与命中，最多5层)。若敌人已冰冻，层数翻倍。",
      tags: ["frost","debuff"] },
    { id: "trick_bx_xueyingbenglie", skillId: "bingxin_sword", stage: 3, name: "雪影崩裂", type: "active",
      mpCost: 80, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 1.0,
      effectDesc: "引爆所有霜寒层数，每层造成最大HP3%伤害(上限25%)。若冰冻则翻倍并清除冰冻。",
      tags: ["detonate","trueDamage"] },
    { id: "passive_bx_bingxinyujie", skillId: "bingxin_sword", stage: 4, name: "冰心玉洁", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "免疫冰冻与霜寒。冰控成功率+20%。附加冰冻时回复最大MP8%。",
      tags: ["passive","immunity","regen"] },

    // ===== 逍遥剑法 =====
    { id: "trick_xy_chunfengfurenzui", skillId: "xiaoyao_sword", stage: 1, name: "春风拂人醉", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害。若上一回合成功闪避，本次伤害+50%。",
      tags: ["dodge","conditional"] },
    { id: "trick_xy_liuyesuirenxiao", skillId: "xiaoyao_sword", stage: 2, name: "柳叶随人笑", type: "buff",
      mpCost: 40, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0,
      effectDesc: "本回合闪避+40%。每成功闪避一次反击一次(60%伤害)，最多3次。",
      tags: ["dodge","counter"] },
    { id: "trick_xy_caidiezhuorenyi", skillId: "xiaoyao_sword", stage: 3, name: "彩蝶灼人衣", type: "active",
      mpCost: 60, cooldown: 6, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 2.2,
      effectDesc: "造成2.2倍伤害。每1%闪避率+1%伤害(上限100%)。命中后降低敌人闪避20%持续2回合。",
      tags: ["burst","debuff"] },
    { id: "passive_xy_zizaisuyao", skillId: "xiaoyao_sword", stage: 4, name: "自在逍遥", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "永久+15%闪避率。每次成功闪避后下一次攻击+20%伤害(可叠3层，攻击后清空)。",
      tags: ["passive","dodge","stacking"] },

    // ===== 君子剑法 =====
    { id: "trick_jz_ruqieruchuo", skillId: "junzi_sword", stage: 1, name: "如切如磋", type: "active",
      mpCost: 30, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害，附加切磋标记(可叠5层)。每层使你对敌人伤害+8%。",
      tags: ["stacking","amplify"] },
    { id: "trick_jz_ruzuoruzhuo", skillId: "junzi_sword", stage: 2, name: "如琢如磨", type: "buff",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0,
      effectDesc: "清除自身全部负面状态，获得温润(3回合免疫负面状态)。",
      tags: ["cleanse","immunity"] },
    { id: "trick_jz_wenrunruyu", skillId: "junzi_sword", stage: 3, name: "温润如玉", type: "active",
      mpCost: 70, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 1.0,
      effectDesc: "造成伤害。若可击杀，可选择留1HP并封脉(无法用技能3回合)并自回20%HP。标记满5层时额外沉默2回合。",
      tags: ["execute","control"] },
    { id: "passive_jz_haoranzhengqi", skillId: "junzi_sword", stage: 4, name: "浩然正气", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "战斗开始时敌人获得3层切磋标记。控制抗性+30%。每回合自动回复3%最大HP。",
      tags: ["passive","controlResist","regen"] },

    // ===== 两仪剑法 =====
    { id: "trick_ly_yin", skillId: "liangyi_sword", stage: 1, name: "两仪·阴", type: "active",
      mpCost: 40, cooldown: 4, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害，附加阴状态(降低敌人10%闪避，可叠3层，持续3回合)。",
      tags: ["debuff","stacking"] },
    { id: "trick_ly_yang", skillId: "liangyi_sword", stage: 2, name: "两仪·阳", type: "active",
      mpCost: 45, cooldown: 4, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 1.0,
      effectDesc: "造成伤害，附加阳状态(降低敌人10%防御，可叠3层，持续3回合)。",
      tags: ["debuff","armorBreak"] },
    { id: "trick_ly_yinyangnizhuan", skillId: "liangyi_sword", stage: 3, name: "阴阳逆转", type: "active",
      mpCost: 75, cooldown: 7, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 1.2,
      effectDesc: "引爆所有阴阳层数，每层1.2倍伤害。引爆后阴转阳、阳转阴，层数不变。若同时有阴阳负面，附加10%HP真伤并眩晕1回合。",
      tags: ["detonate","trueDamage"] },
    { id: "passive_ly_liangyixiangsheng", skillId: "liangyi_sword", stage: 4, name: "两仪相生", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "阴后下一次阳伤害+30%。阳后下一次阴附加减速(闪避-15%)。阴阳可同时存在。",
      tags: ["passive","amplify"] },

    // ===== 流星蝴蝶剑 =====
    { id: "trick_lx_liuxingganyue", skillId: "liuxing_sword", stage: 1, name: "流星赶月", type: "active",
      mpCost: 35, cooldown: 3, basicSkillLevel: 1, sealCost: 0, damageMultiplier: 1.0,
      effectDesc: "造成伤害，本回合闪避+30%。若上一回合成功闪避，则本次攻击优先行动且必定命中。",
      tags: ["dodge","unmissable"] },
    { id: "trick_lx_hudiechuanhua", skillId: "liuxing_sword", stage: 2, name: "蝴蝶穿花", type: "buff",
      mpCost: 50, cooldown: 5, basicSkillLevel: 100, sealCost: 3, damageMultiplier: 0,
      effectDesc: "持续2回合，闪避+50%。每成功闪避一次回复最大MP10%。",
      tags: ["dodge","regen"] },
    { id: "trick_lx_liuxinghudieluo", skillId: "liuxing_sword", stage: 3, name: "流星·蝴蝶落", type: "active",
      mpCost: 85, cooldown: 8, basicSkillLevel: 200, sealCost: 5, damageMultiplier: 3.0,
      effectDesc: "造成3.0倍伤害。每1%闪避率+1%伤害(上限100%)。不可闪避，无视防御20%。",
      tags: ["burst","armorBreak","unmissable"] },
    { id: "passive_lx_diemengzhuangzhou", skillId: "liuxing_sword", stage: 4, name: "蝶梦庄周", type: "passive",
      mpCost: 0, cooldown: 0, basicSkillLevel: 300, sealCost: 10, damageMultiplier: 0,
      effectDesc: "每次成功闪避获得1层蝶梦(最多5层)。每层+10%闪避率、+5%暴击率。闪避失败层数减半。5层时下一次攻击100%触发连击且+30%伤害。",
      tags: ["passive","dodge","combo"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsSword;
}