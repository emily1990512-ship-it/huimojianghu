// ==================== 内功体系 ====================
const SkillsInternal = {
  skills: [
    {
      id: "taibai_internal",
      name: "太白仙经",
      type: "internal",
      category: "advanced",
      desc: "诗仙太白所创，以诗入武，以酒入道。剑气纵横，诗酒狂歌。",
      attrRewardPerLevel: { swordDamage: 0.06, str: 0.6, foc: 0.6, comboRate: 0.06 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_tb_shijiantongyuan","passive_tb_doujiubaipian","passive_tb_jianqichanghong","passive_tb_qinglianjiange"]
    },
    {
      id: "taiji_internal",
      name: "太极神功",
      type: "internal",
      category: "advanced",
      desc: "张三丰百年悟道所创，阴阳相济，生生不息。",
      attrRewardPerLevel: { defensePercent: 0.08, vit: 0.6, foc: 0.6, counterRate: 0.04 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_tj_yinyanghuji","passive_tj_jielidali","passive_tj_yuanzhuanbuduan","passive_tj_wujiersheng"]
    },
    {
      id: "sihai_internal",
      name: "四海经",
      type: "internal",
      category: "advanced",
      desc: "四海为家，胸怀天下。内力如海，浩瀚无垠。",
      attrRewardPerLevel: { mpPercent: 0.1, vit: 0.7, foc: 0.5, mpRegen: 0.04 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_sh_qitunsihai","passive_sh_bolanbujing","passive_sh_jingtaohailang","passive_sh_hainabaichuan"]
    },
    {
      id: "bingxin_internal",
      name: "冰心诀",
      type: "internal",
      category: "advanced",
      desc: "心若冰清，天塌不惊。冰心一片，万邪不侵。",
      attrRewardPerLevel: { controlResist: 0.08, foc: 0.7, vit: 0.5, freezeRate: 0.04 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_bx_bingqingyujie","passive_bx_hanbingzhenqi","passive_bx_bingxinwuchen","passive_bx_wanlibingfeng"]
    },
    {
      id: "shixue_internal",
      name: "嗜血经",
      type: "internal",
      category: "advanced",
      desc: "以血为引，以杀证道。越是濒死，战力越强。",
      attrRewardPerLevel: { lifesteal: 0.05, str: 0.7, critDamage: 0.06, vit: 0.4 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_sx_shixueruming","passive_sx_xuezhanbuxiu","passive_sx_xuefei","passive_sx_busixuemo"]
    },
    {
      id: "xiaowuxiang_internal",
      name: "小无相功",
      type: "internal",
      category: "advanced",
      desc: "不着形相，无迹可寻。天下武学，皆可为用。",
      attrRewardPerLevel: { allStat: 0.3, agi: 0.6, hitRate: 0.04, critRate: 0.03 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_xx_wuxiangwuxing","passive_xx_wanfaguizong","passive_xx_wuzhaowushi","passive_xx_zhufakongxiang"]
    },
    {
      id: "jiuyang_internal",
      name: "九阳神功",
      type: "internal",
      category: "advanced",
      desc: "至阳至刚，九阳在天。内力生生不息，诸邪不侵。",
      attrRewardPerLevel: { hpRegen: 0.06, vit: 0.7, foc: 0.5, defensePercent: 0.05 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_jy_jiuyangchuxian","passive_jy_chunyangwuji","passive_jy_jiuyangpuzhao","passive_jy_jiuyangzaitian"]
    },
    {
      id: "jiuyin_internal",
      name: "九阴真经",
      type: "internal",
      category: "advanced",
      desc: "至阴至柔，九阴入体。阴毒诡谲，防不胜防。",
      attrRewardPerLevel: { critDamage: 0.07, agi: 0.6, str: 0.5, dodgeRate: 0.03 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_jy_yinfengrugu","passive_jy_jiuyincuixin","passive_jy_baiguliuchen","passive_jy_jiuyindacheng"]
    },
    {
      id: "yijin_internal",
      name: "易筋经",
      type: "internal",
      category: "advanced",
      desc: "少林镇寺之宝，洗髓易筋，脱胎换骨。",
      attrRewardPerLevel: { allStat: 0.2, vit: 0.8, defensePercent: 0.06, controlResist: 0.05 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_yj_xisui","passive_yj_yijin","passive_yj_jingangbuhuai","passive_yj_tuotaichungu"]
    },
    {
      id: "longxiang_internal",
      name: "龙象般若功",
      type: "internal",
      category: "advanced",
      desc: "密宗无上神功，十三层龙象之力。力大无穷，无坚不摧。",
      attrRewardPerLevel: { str: 0.9, critDamage: 0.08, pierce: 0.04, vit: 0.3 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_lx_longxiangchuxing","passive_lx_shilongshixiang","passive_lx_longxiangbanruo","passive_lx_shisanlongxiang"]
    },
    {
      id: "beiming_internal",
      name: "北冥神功",
      type: "internal",
      category: "advanced",
      desc: "北冥有鱼，其名为鲲。吸人内力，化为己用。",
      attrRewardPerLevel: { mpAbsorb: 0.05, vit: 0.6, foc: 0.6, mpPercent: 0.08 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_bm_beimingzhixi","passive_bm_huagongweiyong","passive_bm_xixingdafa","passive_bm_beimingzhenti"]
    },
    {
      id: "tiangang_internal",
      name: "天罡正气诀",
      type: "internal",
      category: "advanced",
      desc: "浩然正气，天地长存。天罡护体，万邪辟易。",
      attrRewardPerLevel: { controlResist: 0.07, foc: 0.7, vit: 0.5, defensePercent: 0.04 },
      upgrade: {
        maxLevel: 500,
        costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 5 }
      },
      breakthrough: {
        stages: [
          { stage: 1, level: 1,   itemCost: { "internal_seal": 0 } },
          { stage: 2, level: 100, itemCost: { "internal_seal": 3 } },
          { stage: 3, level: 200, itemCost: { "internal_seal": 5 } },
          { stage: 4, level: 300, itemCost: { "internal_seal": 10 } }
        ]
      },
      skills: ["passive_tg_zhengqihuti","passive_tg_tiangangzhao","passive_tg_haoqichangcun","passive_tg_tiandizhengqi"]
    }
  ],

  tricks: [
    // ===== 太白仙经 =====
    { id: "passive_tb_shijiantongyuan", skillId: "taibai_internal", stage: 1, name: "诗剑同源", type: "passive",
      mpCost: 0, cooldown: 0,
      effectDesc: "使用剑法技能时，回复本次消耗MP的20%。每回合限1次。",
      tags: ["mpRegen","sword"] },
    { id: "passive_tb_doujiubaipian", skillId: "taibai_internal", stage: 2, name: "斗酒百篇", type: "passive",
      mpCost: 0, cooldown: 0,
      effectDesc: "每使用3次剑法技能获得1层酒意（伤害+10%最多3层整场）。满层时剑法冷却-1回合。",
      tags: ["stacking","cdReduction","sword"] },
    { id: "passive_tb_jianqichanghong", skillId: "taibai_internal", stage: 3, name: "剑气长虹", type: "passive",
      mpCost: 0, cooldown: 0,
      effectDesc: "连击触发时每段伤害+8%。连击段数达到3段时最后一段附加最大HP3%真伤。",
      tags: ["combo","trueDamage"] },
    { id: "passive_tb_qinglianjiange", skillId: "taibai_internal", stage: 4, name: "青莲剑歌", type: "passive",
      mpCost: 0, cooldown: 0,
      effectDesc: "自身MP<50%时所有剑法伤害+25%连击率+15%。MP<30%时效果翻倍。",
      tags: ["lowMp","amplify","sword"] },
    // ===== 太极神功 =====
    { id: "passive_tj_yinyanghuji", skillId: "taiji_internal", stage: 1, name: "阴阳互济", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合结束时，若本回合受到伤害，回复自身最大HP的4%。", tags: ["heal","conditional"] },
    { id: "passive_tj_jielidali", skillId: "taiji_internal", stage: 2, name: "借力打力", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "格挡或反击成功时，将受击伤害30%转化为太极劲（下次攻击附加，不超过攻击力100%）。", tags: ["counter","amplify"] },
    { id: "passive_tj_yuanzhuanbuduan", skillId: "taiji_internal", stage: 3, name: "圆转不断", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "太极劲存在时受伤-15%。太极劲被消耗时回复消耗值30%的HP。", tags: ["reduce","heal"] },
    { id: "passive_tj_wujiersheng", skillId: "taiji_internal", stage: 4, name: "无极而生", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受到致命伤害时消耗所有太极劲HP锁为1点获得无极（免疫死亡2回合每场限1次）。触发后太极劲重新累积加倍（上限200%攻击力）。", tags: ["save","amplify"] },
    // ===== 四海经 =====
    { id: "passive_sh_qitunsihai", skillId: "sihai_internal", stage: 1, name: "气吞四海", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "MP上限+25%。每回合开始回复最大MP的5%。", tags: ["mpRegen"] },
    { id: "passive_sh_bolanbujing", skillId: "sihai_internal", stage: 2, name: "波澜不惊", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "MP>70%时伤害+18%。MP>90%时伤害额外+12%。", tags: ["highMp","amplify"] },
    { id: "passive_sh_jingtaohailang", skillId: "sihai_internal", stage: 3, name: "惊涛骇浪", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗MP的40%转化为浪劲（每1点+0.1%下次伤害上限+80%）。MP<50%时自动释放。", tags: ["amp","burst"] },
    { id: "passive_sh_hainabaichuan", skillId: "sihai_internal", stage: 4, name: "海纳百川", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受MP消耗类攻击时吸收其消耗MP50%回复自身。自身MP每高于敌人MP10%伤害+4%(上限+24%)。", tags: ["mpSteal","amplify"] },
    // ===== 冰心诀 =====
    { id: "passive_bx_bingqingyujie", skillId: "bingxin_internal", stage: 1, name: "冰清玉洁", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "免疫冰冻霜寒负面。受到控制效果时持续时间-1回合（最少1回合）。", tags: ["immunity","controlResist"] },
    { id: "passive_bx_hanbingzhenqi", skillId: "bingxin_internal", stage: 2, name: "寒冰真气", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "攻击时30%概率附加寒气1层（速度-5%最多4层持续3回合）。满层时40%概率触发冰冻。", tags: ["slow","freeze"] },
    { id: "passive_bx_bingxinwuchen", skillId: "bingxin_internal", stage: 3, name: "冰心无尘", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "无负面状态时伤害+25%暴伤+20%。每清除一个自身负面回复最大HP8%。", tags: ["amplify","cleanse"] },
    { id: "passive_bx_wanlibingfeng", skillId: "bingxin_internal", stage: 4, name: "万里冰封", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "敌人处于冰冻时对其伤害+35%。冰冻结束时敌人获得2层寒气并速度-20%持续2回合。", tags: ["amplify","freeze"] },
    // ===== 嗜血经 =====
    { id: "passive_sx_shixueruming", skillId: "shixue_internal", stage: 1, name: "嗜血如命", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "吸血+15%。造成伤害使敌HP降低超15%时额外回复自身最大HP5%。", tags: ["lifesteal","heal"] },
    { id: "passive_sx_xuezhanbuxiu", skillId: "shixue_internal", stage: 2, name: "血战不休", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "自身HP每降低10%伤害+5%吸血+4%(上限HP<30%时+35%伤害+28%吸血)。", tags: ["lowHp","amplify","lifesteal"] },
    { id: "passive_sx_xuefei", skillId: "shixue_internal", stage: 3, name: "血沸", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "HP<40%时暴击率+25%速度+15%。HP<20%时效果翻倍。", tags: ["lowHp","crit","speed"] },
    { id: "passive_sx_busixuemo", skillId: "shixue_internal", stage: 4, name: "不死血魔", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受致命伤害时回40%HP获血魔（伤害+40%吸血+30%持续2回合每场限1次）。接下来3回合每回合损失5%HP。", tags: ["save","amplify","selfDamage"] },
    // ===== 小无相功 =====
    { id: "passive_xx_wuxiangwuxing", skillId: "xiaowuxiang_internal", stage: 1, name: "无相无形", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "不受武器限制的内功加成惩罚。使用非本门派武器外功时伤害只降低15%（原本降低40%）。", tags: ["multiWeapon"] },
    { id: "passive_xx_wanfaguizong", skillId: "xiaowuxiang_internal", stage: 2, name: "万法归宗", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每使用不同外功技能获1层万象（伤害+8%最多4层整场）。切换外功不清空层数。", tags: ["stacking","multiWeapon"] },
    { id: "passive_xx_wuzhaowushi", skillId: "xiaowuxiang_internal", stage: 3, name: "无招无式", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "敌人无法洞察属性弱点。暴击伤害不会被降低。攻击时10%概率无视敌人全部防御。", tags: ["resistance","crit","pierce"] },
    { id: "passive_xx_zhufakongxiang", skillId: "xiaowuxiang_internal", stage: 4, name: "诸法空相", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "万象满层时所有外功冷却-2回合。每消耗4层万象对敌人造成攻击力×2.0真伤并重新叠层。", tags: ["cdReduction","trueDamage","burst"] },
    // ===== 九阳神功 =====
    { id: "passive_jy_jiuyangchuxian", skillId: "jiuyang_internal", stage: 1, name: "九阳初现", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合结束回复最大HP5%。自身HP满时伤害+15%。", tags: ["heal","amplify"] },
    { id: "passive_jy_chunyangwuji", skillId: "jiuyang_internal", stage: 2, name: "纯阳无极", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "免疫中毒内伤流血负面。每免疫一个回复最大HP3%。", tags: ["immunity","heal"] },
    { id: "passive_jy_jiuyangpuzhao", skillId: "jiuyang_internal", stage: 3, name: "九阳普照", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "HP>70%时受伤-20%。受到伤害时反弹伤害量30%的真伤给敌人（上限自身最大HP10%）。", tags: ["reduce","reflect"] },
    { id: "passive_jy_jiuyangzaitian", skillId: "jiuyang_internal", stage: 4, name: "九阳在天", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "前5回合每回合额外回3%HP。第5回合结束时清除全部负面获九阳（伤害+30%减伤+20%持续3回合）。", tags: ["heal","cleanse","amplify"] },
    // ===== 九阴真经 =====
    { id: "passive_jy_yinfengrugu", skillId: "jiuyin_internal", stage: 1, name: "阴风入骨", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "攻击时附加阴毒1层（每回合损失1.5%HP最多5层持续3回合）。暴击时附加2层。", tags: ["dot","stacking"] },
    { id: "passive_jy_jiuyincuixin", skillId: "jiuyin_internal", stage: 2, name: "九阴催心", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "敌人每层阴毒对其伤害+6%(上限+30%)。阴毒被引爆时伤害+20%。", tags: ["amplify","detonate"] },
    { id: "passive_jy_baiguliuchen", skillId: "jiuyin_internal", stage: 3, name: "白骨留痕", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "阴毒被引爆后敌人获白骨痕（受疗-40%持续3回合）。攻击带白骨痕的敌人时吸血+20%。", tags: ["healReduction","lifesteal"] },
    { id: "passive_jy_jiuyindacheng", skillId: "jiuyin_internal", stage: 4, name: "九阴大成", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "HP<30%时获九阴真体（伤害+35%闪避+25%攻击附加3层阴毒持续3回合每场限1次）。触发后被攻击时敌人也受阴毒1层。", tags: ["save","amplify","dodge"] },
    // ===== 易筋经 =====
    { id: "passive_yj_xisui", skillId: "yijin_internal", stage: 1, name: "洗髓", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合清除自身1个负面状态。清除成功时回复最大HP3%。", tags: ["cleanse","heal"] },
    { id: "passive_yj_yijin", skillId: "yijin_internal", stage: 2, name: "易筋", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "永久减伤12%。受到暴击伤害-30%。自身防御力不会被降低。", tags: ["reduce","critResist"] },
    { id: "passive_yj_jingangbuhuai", skillId: "yijin_internal", stage: 3, name: "金刚不坏", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受击时20%概率格挡全部伤害（与装备格挡叠加）。格挡成功后下回合伤害+25%。", tags: ["block","amplify"] },
    { id: "passive_yj_tuotaichungu", skillId: "yijin_internal", stage: 4, name: "脱胎换骨", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "开场获金刚体（HP+25%防御+25%持续整场）。首次HP<30%时回复50%HP并清除所有负面（每场限1次）。", tags: ["save","heal","cleanse"] },
    // ===== 龙象般若功 =====
    { id: "passive_lx_longxiangchuxing", skillId: "longxiang_internal", stage: 1, name: "龙象初醒", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "攻击力+20%。每次攻击附加自身攻击力10%的额外伤害（独立计算）。", tags: ["amplify","bonusDamage"] },
    { id: "passive_lx_shilongshixiang", skillId: "longxiang_internal", stage: 2, name: "十龙十象", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "暴击时无视敌人30%防御。对HP>60%的敌人伤害+25%。", tags: ["pierce","amplify"] },
    { id: "passive_lx_longxiangbanruo", skillId: "longxiang_internal", stage: 3, name: "龙象般若", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每暴击一次获1层龙象劲（攻击力+8%最多5层整场）。满层时下一次攻击伤害翻倍并清空层数。", tags: ["stacking","burst"] },
    { id: "passive_lx_shisanlongxiang", skillId: "longxiang_internal", stage: 4, name: "十三龙象", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "龙象劲上限提升至8层。满层时额外获龙象真体（伤害+40%暴伤+50%持续2回合）。触发后重新叠层冷却10回合。", tags: ["stacking","burst","amplify"] },
    // ===== 北冥神功 =====
    { id: "passive_bm_beimingzhixi", skillId: "beiming_internal", stage: 1, name: "北冥之吸", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "造成伤害时吸收伤害量15%的MP。敌人使用技能时你回复其消耗MP的20%。", tags: ["mpSteal","mpRegen"] },
    { id: "passive_bm_huagongweiyong", skillId: "beiming_internal", stage: 2, name: "化功为用", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "吸收MP溢出部分转化为北冥真气（每1点溢出MP+0.05%伤害上限+50%）。使用技能后清空。", tags: ["mpToDamage","amplify"] },
    { id: "passive_bm_xixingdafa", skillId: "beiming_internal", stage: 3, name: "吸星大法", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合开始吸取敌人最大MP8%（上限自身MP15%）。敌人MP<30%时吸取翻倍。", tags: ["mpDrain"] },
    { id: "passive_bm_beimingzhenti", skillId: "beiming_internal", stage: 4, name: "北冥真体", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "MP上限+30%。北冥真气上限提升至+100%。敌人MP为0时无法使用技能且受你攻击额外承伤30%。", tags: ["amplify","control"] },
    // ===== 天罡正气诀 =====
    { id: "passive_tg_zhengqihuti", skillId: "tiangang_internal", stage: 1, name: "正气护体", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受控制效果时持续时间减半（向上取整）。每次抵抗控制回复最大HP5%。", tags: ["controlResist","heal"] },
    { id: "passive_tg_tiangangzhao", skillId: "tiangang_internal", stage: 2, name: "天罡罩", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每3回合自动获天罡罩（吸收最大HP15%伤害不可叠加）。存在时免疫负面状态。", tags: ["shield","immunity"] },
    { id: "passive_tg_haoqichangcun", skillId: "tiangang_internal", stage: 3, name: "浩气长存", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "天罡罩被击破时对敌人造成吸收伤害量80%真伤反弹。自身获浩气（伤害+20%持续2回合）。", tags: ["reflect","amplify"] },
    { id: "passive_tg_tiandizhengqi", skillId: "tiangang_internal", stage: 4, name: "天地正气", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "开场获得天罡罩。免疫封脉沉默。自身每带有一个增益状态伤害+5%(上限+25%)。", tags: ["shield","immunity","amplify"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsInternal;
}