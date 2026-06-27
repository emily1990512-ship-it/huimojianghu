// ==================== 轻功体系 ====================
const SkillsLightfoot = {
  skills: [
    {
      id: "xiaoyao_lightfoot", name: "逍遥游", type: "lightfoot", category: "advanced",
      desc: "北冥有鱼，化而为鹏。扶摇直上九万里，逍遥天地间。",
      attrRewardPerLevel: { agi: 0.84, dodgeRate: 0.05, speed: 0.04, comboRate: 0.024 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_xy_fuyaoershang","passive_xy_pengchengwanli","passive_xy_xiaoyaotiandi","passive_xy_wudaiwuqiu"]
    },
    {
      id: "tiyun_lightfoot", name: "梯云纵", type: "lightfoot", category: "advanced",
      desc: "武当绝学，梯云而上。借力使力，步步登高。",
      attrRewardPerLevel: { agi: 0.7, dodgeRate: 0.036, defensePercent: 0.036, blockRate: 0.024 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_ty_yuntibu","passive_ty_jielidengyun","passive_ty_zongshenyunhai","passive_ty_jiuxiaolingyun"]
    },
    {
      id: "taxue_lightfoot", name: "踏雪无痕", type: "lightfoot", category: "advanced",
      desc: "踏雪无痕，落地无声。轻功绝顶，来去无影。",
      attrRewardPerLevel: { agi: 0.8, dodgeRate: 0.044, freezeRate: 0.03, hitRate: 0.03 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_tx_xueshangpiao","passive_tx_taxuewuhen","passive_tx_xueyingmizong","passive_tx_bingxuecongming"]
    },
    {
      id: "xueying_lightfoot", name: "血影步", type: "lightfoot", category: "advanced",
      desc: "血光一闪，人已远去。以血催动，越是濒死身形越快。",
      attrRewardPerLevel: { agi: 0.7, lifesteal: 0.03, critRate: 0.024, str: 0.4 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_xy_xueguangzhaxian","passive_xy_xueyingjichi","passive_xy_xuedun","passive_xy_xuemozhiying"]
    },
    {
      id: "feidie_lightfoot", name: "飞蝶舞步", type: "lightfoot", category: "advanced",
      desc: "蝶舞花间，翩翩若仙。身形飘忽，真假难辨。",
      attrRewardPerLevel: { agi: 0.76, dodgeRate: 0.04, critRate: 0.03, comboRate: 0.024 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_fd_dieyingchongchong","passive_fd_chuanhuahudie","passive_fd_diemengmizong","passive_fd_zhuangzhoumengdie"]
    },
    {
      id: "lingbo_lightfoot", name: "凌波微步", type: "lightfoot", category: "advanced",
      desc: "洛神凌波，微步生尘。动无常则，若危若安。",
      attrRewardPerLevel: { agi: 0.88, dodgeRate: 0.056, speed: 0.04, hitRate: 0.024 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_lb_lingbotalang","passive_lb_weibushenglian","passive_lb_luoshenyixian","passive_lb_piaopiaoruoxian"]
    },
    {
      id: "yiwei_lightfoot", name: "一苇渡江", type: "lightfoot", category: "advanced",
      desc: "达摩一苇渡江，佛法无边。以心御气，以气凌空。",
      attrRewardPerLevel: { agi: 0.72, foc: 0.5, defensePercent: 0.04, blockRate: 0.03 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_yw_yiweifuchen","passive_yw_damodujiang","passive_yw_foguangdue","passive_yw_mingjingfeitai"]
    },
    {
      id: "babu_lightfoot", name: "八步赶蝉", type: "lightfoot", category: "advanced",
      desc: "八步之内，追风赶月。疾如奔雷，快如闪电。",
      attrRewardPerLevel: { agi: 0.8, speed: 0.05, critRate: 0.036, str: 0.4 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_bb_zhuifeng","passive_bb_zhuri","passive_bb_zhuixingganyue","passive_bb_dianguangshihuo"]
    },
    {
      id: "shenxing_lightfoot", name: "神行百变", type: "lightfoot", category: "advanced",
      desc: "神行无影，百变无踪。千变万化，鬼神莫测。",
      attrRewardPerLevel: { agi: 0.76, dodgeRate: 0.048, hitRate: 0.03, comboRate: 0.02 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_sx_shenxingwuzong","passive_sx_qianbianhuanxing","passive_sx_baiwianwuding","passive_sx_shenjibaibian"]
    },
    {
      id: "guiying_lightfoot", name: "鬼影迷踪", type: "lightfoot", category: "advanced",
      desc: "鬼影重重，迷踪无迹。如鬼似魅，防不胜防。",
      attrRewardPerLevel: { agi: 0.78, dodgeRate: 0.04, critDamage: 0.04, lifesteal: 0.02 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_gy_guiyingbu","passive_gy_baiguiyexing","passive_gy_guiyingchongchong","passive_gy_liguisuoming"]
    },
    {
      id: "yanxing_lightfoot", name: "雁行功", type: "lightfoot", category: "advanced",
      desc: "雁阵惊寒，鱼跃于渊。以气御身，滑翔千里。",
      attrRewardPerLevel: { agi: 0.74, dodgeRate: 0.04, defensePercent: 0.03, vit: 0.4 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_yx_yannanfei","passive_yx_yanzhenhengkong","passive_yx_yanluopingsha","passive_yx_changkongyanjiao"]
    },
    {
      id: "tianluo_lightfoot", name: "天罗步", type: "lightfoot", category: "advanced",
      desc: "天罗地网，步步杀机。以步法布阵，踩位封穴。",
      attrRewardPerLevel: { agi: 0.72, foc: 0.56, controlResist: 0.05, hitRate: 0.036 },
      upgrade: { maxLevel: 500, costPerLevel: { "1-100": 2, "101-300": 3, "301-500": 4 } },
      breakthrough: { stages: [
        { stage: 1, level: 1,   itemCost: { "lightfoot_seal": 0 } },
        { stage: 2, level: 100, itemCost: { "lightfoot_seal": 3 } },
        { stage: 3, level: 200, itemCost: { "lightfoot_seal": 5 } },
        { stage: 4, level: 300, itemCost: { "lightfoot_seal": 10 } }
      ]},
      skills: ["passive_tl_tagangboudou","passive_tl_qixingbu","passive_tl_tianluodiwang","passive_tl_bubushaji"]
    }
  ],

  tricks: [
    { id: "passive_xy_fuyaoershang", skillId: "xiaoyao_lightfoot", stage: 1, name: "扶摇而上", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每连续闪避2次获得1层扶摇（速度+8%最多3层整场）。扶摇存在时每次闪避回复最大MP5%。", tags: ["dodge","stacking","mpRegen"] },
    { id: "passive_xy_pengchengwanli", skillId: "xiaoyao_lightfoot", stage: 2, name: "鹏程万里", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "扶摇3层时消耗全部层数本回合获得鹏程：可行动2次（额外行动限普攻或外功技能，每场限2次）。", tags: ["extraTurn"] },
    { id: "passive_xy_xiaoyaotiandi", skillId: "xiaoyao_lightfoot", stage: 3, name: "逍遥天地", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "鹏程状态下第一次攻击伤害+40%。鹏程结束后自身闪避率+30%持续1回合。", tags: ["amplify","dodge"] },
    { id: "passive_xy_wudaiwuqiu", skillId: "xiaoyao_lightfoot", stage: 4, name: "无待无求", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "速度永久+15%。每次触发鹏程后获得逍遥（免疫减速免疫封脉持续2回合）。闪避失败时减伤20%。", tags: ["immunity","reduce"] },
    { id: "passive_ty_yuntibu", skillId: "tiyun_lightfoot", stage: 1, name: "云梯步", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "受击时闪避率+15%（独立计算）。若本回合未受伤害下回合速度+25%。", tags: ["dodge","speed"] },
    { id: "passive_ty_jielidengyun", skillId: "tiyun_lightfoot", stage: 2, name: "借力登云", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "格挡成功后获得1层云梯（速度+10%闪避率+5%最多3层整场）。满层时受伤-15%。", tags: ["block","stacking"] },
    { id: "passive_ty_zongshenyunhai", skillId: "tiyun_lightfoot", stage: 3, name: "纵身云海", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "云梯满层时可消耗全部层数发动云海纵：本回合闪避率+50%且每闪避一次发动一次反击（80%伤害每场限2次）。", tags: ["dodge","counter","extraTurn"] },
    { id: "passive_ty_jiuxiaolingyun", skillId: "tiyun_lightfoot", stage: 4, name: "九霄凌云", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每次触发云海纵后获得凌云（下回合必定先手伤害+30%）。自身速度每高于敌人10%闪避率+3%(上限+15%)。", tags: ["initiative","amplify"] },
    { id: "passive_tx_xueshangpiao", skillId: "taxue_lightfoot", stage: 1, name: "雪上飘", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "攻击后若未被反击获1层雪影（闪避率+6%最多3层整场）。受击时消耗1层雪影本次闪避率额外+15%。", tags: ["dodge","stacking"] },
    { id: "passive_tx_taxuewuhen", skillId: "taxue_lightfoot", stage: 2, name: "踏雪无痕", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "雪影满层时获无痕：敌人命中率-20%你攻击时无视敌人10%闪避率。", tags: ["debuff","hit"] },
    { id: "passive_tx_xueyingmizong", skillId: "taxue_lightfoot", stage: 3, name: "雪影迷踪", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部雪影发动雪影迷踪：本回合闪避率+40%每闪避一次获一次额外普攻（最多2次每场限1次）。", tags: ["dodge","extraAttack"] },
    { id: "passive_tx_bingxuecongming", skillId: "taxue_lightfoot", stage: 4, name: "冰雪聪明", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "免疫减速。每次闪避成功敌人获1层霜寒（攻击-5%命中-5%最多3层持续2回合）。雪影消耗后下回合自动获1层。", tags: ["immunity","debuff"] },
    { id: "passive_xy_xueguangzhaxian", skillId: "xueying_lightfoot", stage: 1, name: "血光乍现", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "HP<60%时速度+20%闪避率+15%。HP<30%时效果翻倍。", tags: ["lowHp","dodge","speed"] },
    { id: "passive_xy_xueyingjichi", skillId: "xueying_lightfoot", stage: 2, name: "血影疾驰", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每损失15%HP获1层血影（暴击率+5%速度+5%最多4层整场）。HP回复不会降低层数。", tags: ["lowHp","stacking"] },
    { id: "passive_xy_xuedun", skillId: "xueying_lightfoot", stage: 3, name: "血遁", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗一半血影层数发动血遁：本回合获额外一次行动（可正常使用技能）消耗自身当前HP15%（每场限2次）。", tags: ["selfDamage","extraTurn"] },
    { id: "passive_xy_xuemozhiying", skillId: "xueying_lightfoot", stage: 4, name: "血魔之影", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "血遁回合内伤害+30%吸血+25%。触发血遁时若HP<25%则不消耗HP且不占次数限制。", tags: ["amplify","lifesteal"] },
    { id: "passive_fd_dieyingchongchong", skillId: "feidie_lightfoot", stage: 1, name: "蝶影重重", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每次成功闪避获1层蝶影（最多5层）。每层蝶影使敌人对你的命中率-3%。", tags: ["dodge","stacking","debuff"] },
    { id: "passive_fd_chuanhuahudie", skillId: "feidie_lightfoot", stage: 2, name: "穿花蝴蝶", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "蝶影≥3层时获穿花：敌人对你的攻击有25%概率落空（独立判定不触发闪避相关效果）。", tags: ["dodge","unique"] },
    { id: "passive_fd_diemengmizong", skillId: "feidie_lightfoot", stage: 3, name: "蝶梦迷踪", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部蝶影发动蝶梦：本回合闪避率+40%获迷踪（敌人本回合攻击必定落空每场限1次）。", tags: ["dodge","invincible"] },
    { id: "passive_fd_zhuangzhoumengdie", skillId: "feidie_lightfoot", stage: 4, name: "庄周梦蝶", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "蝶梦结束时速度+30%持续2回合。首次HP<30%时自动触发一次蝶梦（不消耗层数不占次数）。", tags: ["speed","save"] },
    { id: "passive_lb_lingbotalang", skillId: "lingbo_lightfoot", stage: 1, name: "凌波踏浪", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合开始时若上回合未受伤害获1层凌波（闪避率+8%最多4层整场）。受击时消耗1层抵消本次伤害25%。", tags: ["dodge","stacking","reduce"] },
    { id: "passive_lb_weibushenglian", skillId: "lingbo_lightfoot", stage: 2, name: "微步生莲", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "凌波满层时每回合开始自动回复最大HP6%和最大MP5%。凌波≥2层时免疫减速和冰冻。", tags: ["heal","mpRegen","immunity"] },
    { id: "passive_lb_luoshenyixian", skillId: "lingbo_lightfoot", stage: 3, name: "洛神一现", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部凌波发动洛神步：本回合必定先手闪避率+60%持续1回合。若成功闪避下回合获额外一次普攻（每场限2次）。", tags: ["initiative","dodge","extraAttack"] },
    { id: "passive_lb_piaopiaoruoxian", skillId: "lingbo_lightfoot", stage: 4, name: "飘飘若仙", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "速度永久+10%。凌波层数不再因受击消耗（改为每受击2次消耗1层）。洛神步状态下攻击无视敌人25%防御。", tags: ["speed","pierce"] },
    { id: "passive_yw_yiweifuchen", skillId: "yiwei_lightfoot", stage: 1, name: "一苇浮沉", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合格挡成功获1层一苇（减伤5%最多4层整场）。一苇存在时受击回复最大HP3%。", tags: ["block","stacking","heal"] },
    { id: "passive_yw_damodujiang", skillId: "yiwei_lightfoot", stage: 2, name: "达摩渡江", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "一苇满层时获渡江：受伤-30%受击时将减免伤害50%反弹给敌人（上限自身最大HP15%）。", tags: ["reduce","reflect"] },
    { id: "passive_yw_foguangdue", skillId: "yiwei_lightfoot", stage: 3, name: "佛光渡厄", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部一苇发动渡厄：清除自身所有负面获佛光（免疫负面持续2回合）回复最大HP25%（每场限2次）。", tags: ["cleanse","immunity","heal"] },
    { id: "passive_yw_mingjingfeitai", skillId: "yiwei_lightfoot", stage: 4, name: "明镜非台", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "免疫内伤中毒流血持续伤害。渡厄状态下受伤害-40%。一苇层数消耗后下回合自动获2层。", tags: ["immunity","reduce"] },
    { id: "passive_bb_zhuifeng", skillId: "babu_lightfoot", stage: 1, name: "追风", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "先手攻击时伤害+20%速度+15%持续2回合。连续先手2回合后获1层风痕（暴击率+8%最多3层）。", tags: ["initiative","amplify","stacking"] },
    { id: "passive_bb_zhuri", skillId: "babu_lightfoot", stage: 2, name: "逐日", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "风痕满层时攻击无视敌人15%闪避率。先手攻击时额外附加自身速度值15%的真伤。", tags: ["hit","trueDamage"] },
    { id: "passive_bb_zhuixingganyue", skillId: "babu_lightfoot", stage: 3, name: "追星赶月", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部风痕发动赶月：本回合额外获一次普攻且本次普攻必定暴击（每场限2次）。", tags: ["extraAttack","crit"] },
    { id: "passive_bb_dianguangshihuo", skillId: "babu_lightfoot", stage: 4, name: "电光石火", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "速度永久+12%。赶月状态下普攻可触发连击判定且连击段数+1。首次先手攻击时伤害+40%。", tags: ["speed","combo"] },
    { id: "passive_sx_shenxingwuzong", skillId: "shenxing_lightfoot", stage: 1, name: "神行无踪", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "敌人使用技能时自身闪避率+20%。若闪避成功获1层百变（下次攻击伤害+15%最多3层）。", tags: ["dodge","stacking"] },
    { id: "passive_sx_qianbianhuanxing", skillId: "shenxing_lightfoot", stage: 2, name: "千变幻形", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "百变满层时获幻形：敌人命中率-25%你攻击时20%概率无视格挡。", tags: ["debuff","armorBreak"] },
    { id: "passive_sx_baiwianwuding", skillId: "shenxing_lightfoot", stage: 3, name: "百变无定", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部百变发动无定：本回合获不可选中（敌人攻击必定落空持续1回合）每场限1次。", tags: ["invincible"] },
    { id: "passive_sx_shenjibaibian", skillId: "shenxing_lightfoot", stage: 4, name: "神机百变", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每次闪避敌人技能时回复最大MP10%。无定结束时闪避率+35%持续1回合。受击时若被命中25%概率将伤害降低50%。", tags: ["mpRegen","dodge","reduce"] },
    { id: "passive_gy_guiyingbu", skillId: "guiying_lightfoot", stage: 1, name: "鬼影步", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每暴击一次获1层鬼影（速度+6%最多4层整场）。鬼影存在时敌人对你的暴击率-10%。", tags: ["crit","stacking","critResist"] },
    { id: "passive_gy_baiguiyexing", skillId: "guiying_lightfoot", stage: 2, name: "百鬼夜行", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "鬼影满层时获鬼魅：攻击时敌人闪避率-20%暴击时吸血+15%。", tags: ["debuff","lifesteal"] },
    { id: "passive_gy_guiyingchongchong", skillId: "guiying_lightfoot", stage: 3, name: "鬼影重重", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部鬼影发动百鬼：本回合可行动2次（额外行动可正常使用技能每场限1次）。", tags: ["extraTurn"] },
    { id: "passive_gy_liguisuoming", skillId: "guiying_lightfoot", stage: 4, name: "厉鬼索命", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "暴击伤害+25%。百鬼状态下第一次攻击必定暴击且暴伤+50%。鬼影层数消耗后下回合自动获2层。", tags: ["crit","amplify"] },
    { id: "passive_yx_yannanfei", skillId: "yanxing_lightfoot", stage: 1, name: "雁南飞", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "每回合结束时若本回合未被控制获1层雁行（减伤4%最多5层整场）。受击时消耗1层该次伤害-15%。", tags: ["stacking","reduce"] },
    { id: "passive_yx_yanzhenhengkong", skillId: "yanxing_lightfoot", stage: 2, name: "雁阵横空", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "雁行满层时获雁阵：每回合开始回复最大HP4%受击时格挡率+20%。", tags: ["heal","block"] },
    { id: "passive_yx_yanluopingsha", skillId: "yanxing_lightfoot", stage: 3, name: "雁落平沙", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗全部雁行发动雁落：本回合防御+40%受击后对敌人发动一次必中反击（120%伤害）每场限2次。", tags: ["defense","counter"] },
    { id: "passive_yx_changkongyanjiao", skillId: "yanxing_lightfoot", stage: 4, name: "长空雁叫", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "免疫眩晕。雁落状态下的反击附加敌人最大HP8%真伤。雁行消耗后下回合开始自动获2层。", tags: ["immunity","trueDamage"] },
    { id: "passive_tl_tagangboudou", skillId: "tianluo_lightfoot", stage: 1, name: "踏罡步斗", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "使用技能后在战场留下罡步标记（最多3个）。敌人每踩中1个罡步速度-8%持续2回合（可叠3层）。", tags: ["field","slow"] },
    { id: "passive_tl_qixingbu", skillId: "tianluo_lightfoot", stage: 2, name: "七星步", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "罡步达到3个时获七星：敌人攻击你时命中率-20%若攻击落空则受到最大HP4%真伤。", tags: ["debuff","trueDamage"] },
    { id: "passive_tl_tianluodiwang", skillId: "tianluo_lightfoot", stage: 3, name: "天罗地网", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "消耗所有罡步发动天罗：本回合敌人无法闪避且你对其伤害+30%。若敌速度低于你伤害额外+25%（每场限2次）。", tags: ["unmissable","amplify"] },
    { id: "passive_tl_bubushaji", skillId: "tianluo_lightfoot", stage: 4, name: "步步杀机", type: "passive", mpCost: 0, cooldown: 0, effectDesc: "敌人速度每降低10%对其伤害+5%(上限+25%)。天罗状态下攻击附加敌人最大HP5%真伤。开场自动留下1个罡步。", tags: ["amplify","trueDamage","field"] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillsLightfoot;
}