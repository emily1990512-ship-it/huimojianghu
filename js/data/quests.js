// ==================== 任务与日常数据（重构版） ====================
const QuestsData = {
  quests: [
    // ========== 第一章：小镇风云（Lv.1 - Lv.30） ==========
    {
      id: "main_001", name: "初入江湖", type: "main", levelReq: 1, prevQuest: null,
      objectives: [{ type: "talk", target: "qi_jiguang", desc: "与戚继光对话" }],
      rewards: { skill: "basic_fist", exp: 50, silver: 500, potential: 100 },
      nextQuest: "main_002"
    },
    {
      id: "main_002", name: "穿戴整齐", type: "main", levelReq: 2, prevQuest: "main_001",
      objectives: [
        { type: "equip_slot", slot: "armor", desc: "穿上粗布衣" },
        { type: "equip_slot", slot: "pants", desc: "穿上粗布裤" },
        { type: "talk", target: "qi_jiguang", desc: "回武馆找戚继光" }
      ],
      rewards: { exp: 80, silver: 300, potential: 50 },
      nextQuest: "main_003"
    },
    {
      id: "main_003", name: "拳脚初试", type: "main", levelReq: 3, prevQuest: "main_002",
      objectives: [{ type: "kill", target: "mob_bandit", count: 3, desc: "击败沧逝镇南郊流氓 x3" },
        { type: "talk", target: "qi_jiguang", desc: "回武馆向戚继光汇报" }
],
      rewards: { exp: 120, silver: 400, potential: 80 },
      nextQuest: "main_004"
    },
    {
      id: "main_004", name: "镇长的委托", type: "main", levelReq: 6, prevQuest: "main_003",
      objectives: [
        { type: "talk", target: "qi_jiguang", desc: "与戚继光对话了解镇中祸患" },
        { type: "talk", target: "tong_xiangyu", desc: "向林鱼香打听沧逝镇南郊消息" }
      ],
      rewards: { exp: 200, silver: 350, potential: 80 },
      nextQuest: "main_005"
    },
    {
      id: "main_005", name: "肃清沧逝镇南郊", type: "main", levelReq: 10, prevQuest: "main_004",
      objectives: [
        { type: "kill", target: "mob_bandit", count: 5, desc: "击败流氓 x5" },
        { type: "kill", target: "mob_wolf", count: 2, desc: "驱逐野狼 x2" },
        { type: "talk", target: "qi_jiguang", desc: "回武馆向戚继光复命" }
      ],
      rewards: { exp: 400, silver: 600, potential: 150 },
      nextQuest: "main_006"
    },
    {
      id: "main_006", name: "顾炎武的教诲", type: "main", levelReq: 13, prevQuest: "main_005",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "去镇东找顾炎武学习读书识字" }],
      rewards: { skill: "literacy", exp: 250, potential: 100 },
      nextQuest: "main_007"
    },
    {
      id: "main_007", name: "江湖消息", type: "main", levelReq: 16, prevQuest: "main_006",
      objectives: [
        { type: "talk", target: "tong_xiangyu", desc: "向林鱼香打听消息" },
        { type: "talk", target: "hu_tufu", desc: "向胡屠夫打听消息" },
        { type: "talk", target: "old_beggar", desc: "向老乞丐打听消息" }
      ],
      rewards: { exp: 350, silver: 600, potential: 150 },
      nextQuest: "main_008"
    },
    {
      id: "main_008", name: "前往沧岚府", type: "main", levelReq: 19, prevQuest: "main_007",
      objectives: [{ type: "reach_map", target: "shuntian_city", desc: "从沧逝镇东前往沧岚府" },
        { type: "talk", target: "constable", desc: "在沧岚府找六扇门捕快了解情况" }
],
      rewards: { exp: 500, silver: 300, potential: 150 },
      nextQuest: "main_009"
    },
    {
      id: "main_009", name: "捕快的考验", type: "main", levelReq: 22, prevQuest: "main_008",
      objectives: [
        { type: "talk", target: "constable", desc: "与六扇门捕快对话" },
        { type: "kill", target: "mob_bandit_sword", count: 6, desc: "巡逻时击败威虎山刀手 x6" }
      ],
      rewards: { exp: 600, silver: 800, potential: 200 },
      nextQuest: "main_010"
    },
    {
      id: "main_010", name: "路引与拜帖", type: "main", levelReq: 25, prevQuest: "main_009",
      objectives: [
        { type: "collect", item: "mat_iron", count: 8, desc: "收集铁矿石 x8" },
        { type: "collect", item: "mat_leather", count: 5, desc: "收集兽皮 x5" },
        { type: "talk", target: "constable", desc: "换取门派推荐信" }
      ],
      rewards: { exp: 800, silver: 1000, potential: 300 },
      nextQuest: "main_011"
    },
    {
      id: "main_011", name: "拜入师门", type: "main", levelReq: 28, prevQuest: "main_010",
      objectives: [{ type: "join_sect", desc: "持推荐信加入任意一个门派" },
        { type: "talk", target: "qi_jiguang", desc: "回沧逝镇告诉戚继光你已拜入师门" }
],
      rewards: { exp: 1000, silver: 600, potential: 300 },
      nextQuest: "main_012"
    },
    {
      id: "main_012", name: "入门试炼", type: "main", levelReq: 30, prevQuest: "main_011",
      objectives: [
        { type: "sect_trial", desc: "完成门派入门试炼任务" },
        { type: "talk", target: "constable", desc: "回沧岚府向捕快汇报" }
      ],
      rewards: { exp: 1500, silver: 800, contribution: 100, potential: 400 },
      nextQuest: "main_013"
    },

    // ========== 第二章：江湖风云（Lv.30 - Lv.65） ==========
    {
      id: "main_013", name: "师门日常", type: "main", levelReq: 33, prevQuest: "main_012",
      objectives: [
        { type: "kill", target: "mob_maskman", count: 5, desc: "完成门派巡逻击败蒙面人 x5" },
        { type: "collect", item: "mat_iron_refined", count: 5, desc: "收集精铁矿上交门派 x5" }
      ],
      rewards: { exp: 1800, silver: 500, item: "leg_blue_linen_30", count: 1, contribution: 50 },
      nextQuest: "main_014"
    },
    {
      id: "main_014", name: "初识江湖", type: "main", levelReq: 37, prevQuest: "main_013",
      objectives: [
        { type: "talk", target: "constable", desc: "回沧岚府与捕快交换情报" },
        { type: "talk", target: "duan_shi", desc: "与段氏使者对话了解哈拉奥教" }
      ],
      rewards: { exp: 2200, silver: 600, potential: 300 },
      nextQuest: "main_015"
    },
    {
      id: "main_015", name: "洞窟令牌", type: "main", levelReq: 40, prevQuest: "main_014",
      objectives: [
        { type: "kill", target: "mob_cultist_blade", count: 8, desc: "击败哈拉奥刀卫 x8" },
        { type: "collect", item: "token_hala_piece", count: 3, desc: "收集哈拉奥令牌碎片 x3" }
      ],
      rewards: { exp: 3000, silver: 1500, item: "token_hala", count: 1, potential: 300 },
      nextQuest: "main_016"
    },
    {
      id: "main_016", name: "初探洞窟", type: "main", levelReq: 43, prevQuest: "main_015",
      objectives: [{ type: "clear_dungeon", target: "dungeon_hala", floor: 1, desc: "通关哈拉奥洞窟第一层" }],
      rewards: { exp: 4000, silver: 2500, gold: 3, potential: 400 },
      nextQuest: "main_017"
    },
    {
      id: "main_017", name: "教主的真面目", type: "main", levelReq: 47, prevQuest: "main_016",
      objectives: [
        { type: "kill", target: "boss_hala", desc: "击败哈拉奥教主" },
        { type: "talk", target: "constable", desc: "向捕快汇报战果" }
      ],
      rewards: { exp: 6000, silver: 4000, title: "title_combat_02", potential: 500 },
      nextQuest: "main_018"
    },
    {
      id: "main_018", name: "装备强化", type: "main", levelReq: 50, prevQuest: "main_017",
      objectives: [
        { type: "reforge_item", itemId: "wep_purple_hala_blade", count: 1, desc: "找王铁匠洗练哈拉奥血刀1次" }
      ],
      rewards: { exp: 3500, item: "item_lock_1", count: 3, silver: 1000, potential: 500 },
      nextQuest: "main_019"
    },
    {
      id: "main_019", name: "大理来客", type: "main", levelReq: 53, prevQuest: "main_018",
      objectives: [
        { type: "talk", target: "duan_shi", desc: "与段氏使者对话了解绝学碎片" },
        { type: "talk", target: "gu_yanwu", desc: "向顾炎武请教绝学之事" }
      ],
      rewards: { exp: 4000, silver: 800, item: "shard_liumai", count: 1 },
      nextQuest: "main_020"
    },
    {
      id: "main_020", name: "碎片收集", type: "main", levelReq: 56, prevQuest: "main_019",
      objectives: [{ type: "collect", item: "shard_choice", count: 3, desc: "收集任意绝学碎片 x3" }],
      rewards: { exp: 5000, silver: 1200, potential: 600 },
      nextQuest: "main_021"
    },
    {
      id: "main_021", name: "绝学线索", type: "main", levelReq: 59, prevQuest: "main_020",
      objectives: [
        { type: "talk", target: "duan_shi", desc: "请段氏使者鉴定碎片" },
        { type: "talk", target: "constable", desc: "向捕快打探琅嬛福地" }
      ],
      rewards: { exp: 5500, silver: 2500, item: "token_langhuan", count: 1, potential: 400 },
      nextQuest: "main_022"
    },
    {
      id: "main_022", name: "初入琅嬛", type: "main", levelReq: 62, prevQuest: "main_021",
      objectives: [{ type: "clear_dungeon", target: "dungeon_langhuan", floor: 10, desc: "通关琅嬛福地10层" }],
      rewards: { exp: 8000, silver: 2000, item: "mat_purple_choice", count: 2, item2: "shard_choice", count2: 1, gold: 5 },
      nextQuest: "main_023"
    },
    {
      id: "main_023", name: "黑风令", type: "main", levelReq: 65, prevQuest: "main_022",
      objectives: [
        { type: "collect", item: "token_jianghu", count: 1, desc: "收集江湖巨寇令 x1" },
        { type: "kill", target: "mob_cultist_fist", count: 10, desc: "清除沧岚郊外教徒 x10" }
      ],
      rewards: { exp: 7000, silver: 2000, item: "item_lock_2", count: 2, gold: 5 },
      nextQuest: "main_024"
    },

    // ========== 第三章：名扬天下（Lv.65 - Lv.300） ==========
    {
      id: "main_024", name: "黑风准备", type: "main", levelReq: 68, prevQuest: "main_023",
      objectives: [
        { type: "check_equip_quality", quality: "blue", count: 6, desc: "确保全身6件装备至少蓝色品质" }
      ],
      rewards: { exp: 6000, item: "item_lock_1", count: 5, potential: 800, silver: 1500 },
      nextQuest: "main_025"
    },
    {
      id: "main_025", name: "黑风克星", type: "main", levelReq: 73, prevQuest: "main_024",
      objectives: [{ type: "kill", target: "boss_heifeng", desc: "击败黑风寨大当家" }],
      rewards: { exp: 12000, silver: 4000, item: "box_orange_random", count: 1, title: "title_combat_09", gold: 10 },
      nextQuest: "main_026"
    },
    {
      id: "main_026", name: "神兵利器", type: "main", levelReq: 78, prevQuest: "main_025",
      objectives: [
        { type: "reforge_quality", quality: "orange", minAffixes: 3, desc: "将一件橙色装备洗练出3条以上词条" }
      ],
      rewards: { exp: 7000, item: "item_lock_2", count: 3, gold: 10, potential: 1000 },
      nextQuest: "main_027"
    },
    {
      id: "main_027", name: "青龙传说", type: "main", levelReq: 84, prevQuest: "main_026",
      objectives: [
        { type: "talk", target: "duan_shi", desc: "向段氏使者了解青龙真相" },
        { type: "talk", target: "qingxu_daozhang", desc: "向清虚道长请教龙族传说" }
      ],
      rewards: { exp: 8000, silver: 2000, potential: 800 },
      nextQuest: "main_028"
    },
    {
      id: "main_028", name: "屠龙准备", type: "main", levelReq: 90, prevQuest: "main_027",
      objectives: [
        { type: "skill_level", skillId: "any", targetLevel: 200, desc: "任意一门武学达到200级" }
      ],
      rewards: { exp: 10000, silver: 5000, item: "token_qinglong", count: 1, potential: 500 },
      nextQuest: "main_029"
    },
    {
      id: "main_029", name: "初战青龙", type: "main", levelReq: 100, prevQuest: "main_028",
      objectives: [{ type: "boss_damage", target: "boss_qinglong", damage: 50000, desc: "对青龙累计造成50000伤害" }],
      rewards: { exp: 15000, silver: 5000, item: "mat_dragon_scale", count: 3, gold: 15 },
      nextQuest: "main_030"
    },
    {
      id: "main_030", name: "打造传说", type: "main", levelReq: 110, prevQuest: "main_029",
      objectives: [
        { type: "collect", item: "mat_meteor", count: 5, desc: "收集陨铁 x5" },
        { type: "collect", item: "mat_dragon_scale", count: 5, desc: "收集青龙鳞 x5" },
        { type: "talk", target: "wang_tiejiang", desc: "找王铁匠锻造红色装备" }
      ],
      rewards: { exp: 12000, silver: 6000, gold: 10, potential: 600 },
      nextQuest: "main_031"
    },
    {
      id: "main_031", name: "绝学小成", type: "main", levelReq: 125, prevQuest: "main_030",
      objectives: [
        { type: "learn_ultimate_skill", count: 1, desc: "习得任意一门绝学" }
      ],
      rewards: { exp: 15000, silver: 3000, potential: 1500 },
      nextQuest: "main_032"
    },
    {
      id: "main_032", name: "绝学大成", type: "main", levelReq: 140, prevQuest: "main_031",
      objectives: [
        { type: "ultimate_skill_level", targetLevel: 150, desc: "将一门绝学修炼至150级" }
      ],
      rewards: { exp: 20000, silver: 5000, item: "box_sect_orange_weapon", count: 1, potential: 2000 },
      nextQuest: "main_033"
    },
    {
      id: "main_033", name: "琅嬛深处", type: "main", levelReq: 155, prevQuest: "main_032",
      objectives: [{ type: "clear_dungeon", target: "dungeon_langhuan", floor: 30, desc: "通关琅嬛福地30层" }],
      rewards: { exp: 25000, silver: 4000, item: "shard_choice", count: 2, gold: 15 },
      nextQuest: "main_034"
    },
    {
      id: "main_034", name: "套装之力", type: "main", levelReq: 170, prevQuest: "main_033",
      objectives: [
        { type: "check_set_equip", minPieces: 4, desc: "凑齐任意套装4件以上" }
      ],
      rewards: { exp: 20000, item: "item_lock_2", count: 10, silver: 5000, potential: 2000 },
      nextQuest: "main_035"
    },
    {
      id: "main_035", name: "武学大师", type: "main", levelReq: 160, prevQuest: "main_034",
      objectives: [
        { type: "multi_skill_level", count: 2, targetLevel: 250, desc: "任意2门武学达到250级" }
      ],
      rewards: { exp: 30000, silver: 6000, potential: 3000 },
      nextQuest: "main_036"
    },
    {
      id: "main_036", name: "青龙再临", type: "main", levelReq: 210, prevQuest: "main_035",
      objectives: [{ type: "boss_damage", target: "boss_qinglong", damage: 150000, desc: "对青龙累计伤害达150000" }],
      rewards: { exp: 40000, silver: 8000, item: "box_red_random", count: 1, gold: 20 },
      nextQuest: "main_037"
    },
    {
      id: "main_037", name: "巅峰之路", type: "main", levelReq: 235, prevQuest: "main_036",
      objectives: [
        { type: "reach_internal", targetLevel: 200, desc: "内功达到200级" },
        { type: "kill", target: "boss_heifeng", count: 3, desc: "累计击败黑风寨大当家3次" }
      ],
      rewards: { exp: 35000, silver: 5000, potential: 3000, gold: 10 },
      nextQuest: "main_038"
    },
    {
      id: "main_038", name: "琅嬛征服者", type: "main", levelReq: 255, prevQuest: "main_037",
      objectives: [{ type: "clear_dungeon", target: "dungeon_langhuan", floor: 70, desc: "通关琅嬛福地70层" }],
      rewards: { exp: 50000, silver: 10000, item: "box_red_random", count: 2, gold: 30, title: "title_combat_08" },
      nextQuest: "main_039"
    },
    {
      id: "main_039", name: "巅峰之路", type: "main", levelReq: 250, prevQuest: "main_038",
      objectives: [
        { type: "talk", target: "gu_yanwu", desc: "找顾炎武请教武学至理" },
        { type: "skill_level", skillId: "any", targetLevel: 350, desc: "任意一门武学达到350级" }
      ],
      rewards: { exp: 40000, silver: 5000, potential: 5000, gold: 15 },
      nextQuest: "main_040"
    },

    // ========== 第四章：青龙镇世·天梯之谜（内功 Lv.250 起） ==========
    { id: "main_040", name: "天梯的传说", type: "main", levelReq: 260, prevQuest: "main_039",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "顾炎武说他找到了一本残破的竹简——上面画着一株通天的树木" }],
      rewards: { exp: 12000, silver: 3000, potential: 2000, gold: 5 },
      nextQuest: "main_040b" },
    { id: "main_040b", name: "试炼之路", type: "main", levelReq: 280, prevQuest: "main_040",
      objectives: [{ type: "kill", target: "mob_frost_wolf", count: 10, desc: "击败冰霜巨狼x10" }, { type: "kill", target: "mob_lava_beast", count: 1, desc: "击败熔岩巨兽x1" }],
      rewards: { exp: 18000, silver: 4000, potential: 2500, gold: 3 },
      nextQuest: "main_041" },
    { id: "main_041", name: "灵眼共鸣", type: "main", levelReq: 300, prevQuest: "main_040b",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "顾炎武说只有内功深厚之人才能感应断梯碎片——去沧逝镇北郊寻找第一处灵眼" }, { type: "activate_eye", target: "eye_origin", desc: "前往沧逝镇北郊激活天梯·始" }],
      rewards: { exp: 20000, silver: 5000, potential: 3000, gold: 8 },
      nextQuest: "main_042" },
    { id: "main_042", name: "寻踪·剑", type: "main", levelReq: 160, prevQuest: "main_041",
      objectives: [{ type: "talk", target: "dugu_qiubai", desc: "去剑冢寻找那个守了三十年锈剑的老人" }, { type: "activate_eye", target: "eye_sword", desc: "击败守护者，激活天梯·剑" }],
      rewards: { exp: 35000, silver: 8000, potential: 4000, item: "shard_liumai", count: 2, gold: 10 },
      nextQuest: "main_042b" },
    { id: "main_042b", name: "剑心通明", type: "main", levelReq: 180, prevQuest: "main_042",
      objectives: [{ type: "skill_level", skillId: "any", targetLevel: 180, desc: "任意一门武学达到180级" }, { type: "check_equip_quality", quality: "purple", count: 4, desc: "拥有4件紫色品质装备" }],
      rewards: { exp: 25000, silver: 5000, potential: 3500, item: "shard_choice", count: 2 },
      nextQuest: "main_043" },
    { id: "main_043", name: "寻踪·禅", type: "main", levelReq: 200, prevQuest: "main_042b",
      objectives: [{ type: "talk", target: "sweeping_monk", desc: "去无名古寺寻找那个扫了六百年落叶的人" }, { type: "activate_eye", target: "eye_zen", desc: "击败守护者，激活天梯·禅" }],
      rewards: { exp: 50000, silver: 12000, potential: 5000, gold: 12 },
      nextQuest: "main_044" },
    { id: "main_044", name: "六派探秘", type: "main", levelReq: 240, prevQuest: "main_043",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "把三段残影记忆告诉顾炎武，他让你深入你的门派寻找更多真相" }, { type: "complete_sect_quest", count: 3, desc: "完成任意3条门派专属任务" }],
      rewards: { exp: 60000, silver: 10000, potential: 6000, gold: 15, title: "title_combat_05" },
      nextQuest: "main_045" },
    { id: "main_045", name: "寻踪·血", type: "main", levelReq: 270, prevQuest: "main_044",
      objectives: [{ type: "talk", target: "xuedao_laozu", desc: "去血刀祭坛，让血刀老祖告诉你那把血刀的主人是谁" }, { type: "activate_eye", target: "eye_blood", desc: "击败守护者，激活天梯·血" }],
      rewards: { exp: 80000, silver: 20000, potential: 8000, gold: 18 },
      nextQuest: "main_046" },
    { id: "main_046", name: "寻踪·霸", type: "main", levelReq: 310, prevQuest: "main_045",
      objectives: [{ type: "talk", target: "north_veteran", desc: "去北疆烽火台，在风沙中寻找霸王枪的传承" }, { type: "activate_eye", target: "eye_overlord", desc: "击败守护者，激活天梯·霸" }],
      rewards: { exp: 100000, silver: 25000, potential: 10000, gold: 20 },
      nextQuest: "main_046b" },
    { id: "main_046b", name: "封魔试炼", type: "main", levelReq: 330, prevQuest: "main_046",
      objectives: [{ type: "clear_dungeon", target: "dungeon_fengmo", floor: 3, desc: "通关封魔殿3层" }, { type: "kill", target: "mob_storm_elemental", count: 10, desc: "击败风暴元素x10" }],
      rewards: { exp: 80000, silver: 20000, potential: 8000, item: "enhance_stone_god", count: 1 },
      nextQuest: "main_047" },
    { id: "main_047", name: "寻踪·封", type: "main", levelReq: 350, prevQuest: "main_046b",
      objectives: [{ type: "talk", target: "pojun", desc: "去封魔棍院，让破军带你见识碎片引来的妖兽之怒" }, { type: "activate_eye", target: "eye_seal", desc: "击败守护者，激活天梯·封" }],
      rewards: { exp: 130000, silver: 30000, potential: 12000, gold: 25 },
      nextQuest: "main_048" },
    { id: "main_048", name: "寻踪·暗", type: "main", levelReq: 390, prevQuest: "main_047",
      objectives: [{ type: "talk", target: "tianshan_tonglao", desc: "去灵鹫宫，找那个女人把凌波的遗言从暗器上拼出来" }, { type: "activate_eye", target: "eye_dark", desc: "击败守护者，激活天梯·暗" }],
      rewards: { exp: 160000, silver: 40000, potential: 15000, gold: 30 },
      nextQuest: "main_049" },
    { id: "main_049", name: "寻踪·墟", type: "main", levelReq: 450, prevQuest: "main_048",
      objectives: [{ type: "talk", target: "japanese_samurai", desc: "去东海之境，问那个六百年未拔刀的人——对岸到底有什么" }, { type: "activate_eye", target: "eye_ruin", desc: "击败守护者，激活天梯·墟" }],
      rewards: { exp: 200000, silver: 50000, potential: 20000, gold: 35, item: "box_red_random", count: 1 },
      nextQuest: "main_050" },
    { id: "main_050", name: "止步僧", type: "main", levelReq: 450, prevQuest: "main_049",
      objectives: [{ type: "talk", target: "stop_monk", desc: "去太极山，面对第一个试图阻止你的人——他说天梯断是天意" }, { type: "kill", target: "npc_stop_monk", count: 1, desc: "如果你坚持——用实力说话" }],
      rewards: { exp: 150000, silver: 30000, potential: 15000, gold: 25, title: "title_rebel" },
      nextQuest: "main_051" },
    { id: "main_051", name: "噬灵道人", type: "main", levelReq: 470, prevQuest: "main_050",
      objectives: [{ type: "talk", target: "devour_taoist", desc: "去太极山，面对那个想独占灵眼资源的人——他不会手软" }, { type: "kill", target: "npc_devour_taoist", count: 1, desc: "击败噬灵道人——你若输了，他将夺走你一个灵眼" }],
      rewards: { exp: 200000, silver: 40000, potential: 20000, gold: 30 },
      nextQuest: "main_052" },
    { id: "main_052", name: "惧天老", type: "main", levelReq: 485, prevQuest: "main_051",
      objectives: [{ type: "talk", target: "fear_elder", desc: "去沧岚府，面对那个恐惧天梯修复的老人——他说灾祸会降临" }, { type: "kill", target: "npc_fear_elder", count: 1, desc: "击败惧天老——你若失败，内功将被临时压制" }],
      rewards: { exp: 250000, silver: 50000, potential: 25000, gold: 35, title: "title_chosen" },
      nextQuest: "main_053" },
    { id: "main_053", name: "觉悟", type: "main", levelReq: 480, prevQuest: "main_052",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "回顾所有残影记忆——飞升者的觉悟，不是力量，而是失去" }, { type: "reach_internal", targetLevel: 400, desc: "内功达到400级——你已有飞升的资格" }],
      rewards: { exp: 300000, silver: 60000, potential: 30000, gold: 50, item: "box_red_random", count: 2 },
      nextQuest: "main_054" },
    { id: "main_054", name: "登天之阶", type: "main", levelReq: 500, prevQuest: "main_053",
      objectives: [{ type: "talk", target: "sweeping_monk", desc: "去无名古寺——天梯的根就在琅嬛福地七十层之下" }, { type: "clear_dungeon", target: "dungeon_langhuan", floor: 71, desc: "通关琅嬛福地71层——前往天梯之根" }],
      rewards: { exp: 500000, silver: 100000, potential: 50000, gold: 100, title: "title_ascender" },
      nextQuest: "main_055" },
    { id: "main_055", name: "飞升", type: "main", levelReq: 500, prevQuest: "main_054",
      objectives: [{ type: "talk", target: "gu_yanwu", desc: "天梯已修复。你可以在人间继续游历——或者踏上天梯，飞升而去" }],
      rewards: { exp: 1000000, silver: 200000, potential: 100000, gold: 200 },
      nextQuest: null },

    // ========== 新手七日之路引导 ==========
    { id: "tutorial_day1", name: "初入江湖", type: "tutorial", levelReq: 1, tutorialDay: 1,
      objectives: [{ type: "kill", target: "mob_bandit", count: 3, desc: "击败沧逝镇南郊流氓 x3" }],
      rewards: { exp: 200, silver: 300, potential: 150, item: "wep_white_sword_10", count: 1 },
      desc: "你从破旧的草屋中醒来，身上只有一件布衣。拿上木剑，去沧逝镇南郊试试身手吧。"
    },
    { id: "tutorial_day2", name: "磨砺锋芒", type: "tutorial", levelReq: 1, tutorialDay: 2,
      objectives: [{ type: "enhance_item", quality: "green", desc: "将任意一件装备强化至绿色品质" }],
      rewards: { exp: 300, silver: 400, potential: 200, item: "gem_random_green", count: 1 },
      desc: "王铁匠的铺子里叮当作响。去装备工坊强化你的武器吧——绿色品质只是一个开始。"
    },
    { id: "tutorial_day3", name: "行侠仗义", type: "tutorial", levelReq: 1, tutorialDay: 3,
      objectives: [{ type: "talk", target: "hu_tufu", desc: "与胡屠夫对话，接取「庖丁解牛」任务" }],
      rewards: { exp: 350, silver: 350, potential: 200, item: "item_bag_expand", count: 1 },
      desc: "胡屠夫的肉铺外排着长队——他说最近野猪肉不够用了。帮帮他，顺便熟悉一下任务系统。"
    },
    { id: "tutorial_day4", name: "拜师学艺", type: "tutorial", levelReq: 1, tutorialDay: 4,
      objectives: [{ type: "talk", target: "qi_jiguang", desc: "向戚继光了解六大门派" }],
      rewards: { exp: 300, silver: 200, potential: 500 },
      desc: "戚继光在武馆里等你。'选兵器就是选人生——剑轻灵、刀霸道、棍沉稳……去各门派看看再决定不迟。'"
    },
    { id: "tutorial_day5", name: "初窥门径", type: "tutorial", levelReq: 1, tutorialDay: 5,
      objectives: [{ type: "join_sect", desc: "正式加入一个门派并学会一门门派武学" }],
      rewards: { exp: 500, silver: 500, potential: 300, item: "box_sect_green_weapon", count: 1 },
      desc: "你选好了自己的路。踏入师门的那一刻起，你不再是一个普通的江湖过客。"
    },
    { id: "tutorial_day6", name: "江湖险恶", type: "tutorial", levelReq: 1, tutorialDay: 6,
      objectives: [{ type: "clear_dungeon", target: "dungeon_weihu", floor: 1, desc: "进入威虎山，击败第一层怪物" }],
      rewards: { exp: 600, silver: 800, potential: 400, item: "equip_blue_random", count: 1 },
      desc: "威虎山的地势险要，寨墙上刀光闪烁。这是你第一次真正面对江湖的凶险——准备好了吗？"
    },
    { id: "tutorial_day7", name: "名扬天下", type: "tutorial", levelReq: 1, tutorialDay: 7,
      objectives: [{ type: "kill", target: "boss_weihu", count: 1, desc: "击败威虎山寨主" }],
      rewards: { exp: 1000, silver: 1000, potential: 500, gold: 5, title: "title_jianghu_rookie" },
      desc: "威虎山寨主的刀法凶狠而霸道。击败他，让你的名字第一次在江湖中被人提起。"
    },

    // ========== 原支线保留（11条，部分调整） ==========
    {
      id: "side_xiami", name: "虾米奇遇", type: "side", levelReq: 1, prevQuest: null,
      objectives: [{ type: "collect", item: "candy_hulu", count: 10, desc: "给小宝10个糖葫芦" }],
      rewards: { skill: "xiami_fist" }
    },
    {
      id: "side_shazhu", name: "庖丁解牛", type: "side", levelReq: 15, prevQuest: null,
      objectives: [
        { type: "talk", target: "hu_tufu", desc: "与胡屠夫对话" },
        { type: "talk", target: "tong_xiangyu", desc: "与客栈老板娘对话" },
        { type: "collect", item: "mat_meat", count: 5, desc: "收集野猪肉x5做成鸡腿替代" }
      ],
      rewards: { skill: "shazhu_blade" }
    },
    {
      id: "side_liumang", name: "街头霸王", type: "side", levelReq: 8, prevQuest: null,
      objectives: [
        { type: "talk", target: "gangster_boss", desc: "与沧逝镇南郊流氓头子对话" },
        { type: "kill", target: "mob_bandit", count: 1, desc: "击败小流氓" }
      ],
      rewards: { skill: "liumang_staff" }
    },
    {
      id: "side_caihua", name: "窃玉偷香", type: "side", levelReq: 12, prevQuest: null,
      objectives: [
        { type: "talk", target: "flower_thief", desc: "与沧逝镇北郊采花大盗对话" },
        { type: "collect", item: "mat_jade_bee", count: 10, desc: "收集玉蜂浆x10献上" }
      ],
      rewards: { skill: "caihua_sword" }
    },
    {
      id: "side_toushi", name: "石破天惊", type: "side", levelReq: 10, prevQuest: null,
      objectives: [
        { type: "talk", target: "he_xi", desc: "杂货铺找赌场陈老头对话" },
        { type: "collect", item: "fish_carp", count: 3, desc: "给赌场陈老头3条鲤鱼" },
        { type: "talk", target: "monk_gambler", desc: "赌和尚处花5000两换石头" }
      ],
      rewards: { skill: "toushi_dart" }
    },
    {
      id: "side_caoshangfei", name: "黑衣人之谜", type: "side", levelReq: 15, prevQuest: null,
      objectives: [
        { type: "talk", target: "black_thief", desc: "与沧逝镇北郊黑衣大盗对话" },
        { type: "collect", item: "potion_hp_s", count: 3, desc: "给予金疮药x3" },
        { type: "talk", target: "zhuge_shenhou", desc: "找诸葛沧打听" }
      ],
      rewards: { skill: "caoshangfei_lightfoot" }
    },
    {
      id: "side_tangshi", name: "李白之邀", type: "side", levelReq: 25, prevQuest: null,
      objectives: [
        { type: "talk", target: "li_bai", desc: "与李白对话" },
        { type: "collect", item: "item_wine", count: 3, desc: "买三壶酒给李白" },
        { type: "collect", item: "fish_crab", count: 5, desc: "钓大闸蟹x5" }
      ],
      rewards: { skill: "tangshi_sword" },
      nextQuest: "side_taibai"
    },
    {
      id: "side_nvwang", name: "老板娘的秘密", type: "side", levelReq: 18, prevQuest: null,
      objectives: [
        { type: "talk", target: "tong_xiangyu", desc: "悦来客栈找林鱼香对话" },
        { type: "talk", target: "mayor_wife", desc: "与镇长夫人对话" },
        { type: "talk", target: "pan_xiaolian", desc: "与潘小莲对话" }
      ],
      rewards: { skill: "nvwang_whip" }
    },
    {
      id: "side_fuai", name: "严父之鞭", type: "side", levelReq: 22, prevQuest: null,
      objectives: [{ type: "talk", target: "yan_xiaoqi", desc: "衙门找燕大捕头接取任务" }],
      rewards: { skill: "fuai_whip" }
    },
    {
      id: "side_kuangfeng", name: "狂风快刀", type: "side", levelReq: 30, prevQuest: null,
      objectives: [
        { type: "talk", target: "lone_hero", desc: "客栈找独行大侠对话" },
        { type: "kill", target: "mob_xuedao_guard", count: 1, desc: "血刀门击败守卫" }
      ],
      rewards: { exp: 2000, silver: 3000, potential: 500, item: "mat_blood_drop", count: 3 }
    },
    {
      id: "side_qimei", name: "少林基础棍", type: "side", levelReq: 35, prevQuest: null,
      objectives: [{ type: "talk", target: "town_master", desc: "找沧逝黑衣人接取任务" }],
      rewards: { exp: 2500, silver: 3500, potential: 600, item: "mat_iron_refined", count: 5 }
    },

    // ===== 任务专属技能（6门外功+2门内功+2门轻功）=====
    { id: "side_dugu_sword", name: "独孤求败", type: "side", levelReq: 80, prevQuest: null,
      map: "sword_cemetery",
      objectives: [{ type: "talk", target: "dugu_qiubai", desc: "在剑冢击败独孤求败的试炼" }, { type: "kill", target: "mob_jianghu_hero", count: 1, desc: "证明你的实力" }],
      rewards: { skill: "dugu_sword", exp: 8000, potential: 1000 } },
    { id: "side_rulai_fist", name: "如来神掌", type: "side", levelReq: 85, prevQuest: null,
      map: "jingang_temple",
      objectives: [{ type: "talk", target: "numu_buddha", desc: "请怒目金刚传授如来神掌" }, { type: "collect", item: "herb_lingzhi", count: 5, desc: "献上灵芝x5" }],
      rewards: { skill: "rulai_fist", exp: 8500, potential: 1000 } },
    { id: "side_xuemo_blade", name: "血魔试炼", type: "side", levelReq: 80, prevQuest: null,
      map: "xuesha_valley",
      objectives: [{ type: "talk", target: "xuehun", desc: "向血魂请教血魔刀法" }, { type: "kill", target: "mob_cultist_fanatic", count: 10, desc: "击杀狂信徒x10献祭" }],
      rewards: { skill: "xuemo_blade", exp: 8000, potential: 1000 } },
    { id: "side_bawang_spear", name: "霸王之证", type: "side", levelReq: 85, prevQuest: null,
      map: "bawang_camp",
      objectives: [{ type: "talk", target: "bawang_soul", desc: "向霸王魂证明你的枪法" }, { type: "kill", target: "mob_imperial_guard", count: 1, desc: "击败禁军统领" }],
      rewards: { skill: "bawang_spear", exp: 8500, potential: 1000 } },
    { id: "side_fengmo_staff", name: "封魔真传", type: "side", levelReq: 80, prevQuest: null,
      map: "fengmo_yard",
      objectives: [{ type: "talk", target: "fengmo_zi", desc: "请封魔子传授封魔棍法" }, { type: "clear_dungeon", target: "dungeon_fengmo", floor: 1, desc: "通关封魔殿1层" }],
      rewards: { skill: "fengmo_staff", exp: 8000, potential: 1000 } },
    { id: "side_xiaoli_dart", name: "小李飞刀", type: "side", levelReq: 85, prevQuest: null,
      map: "shuntian_city",
      objectives: [{ type: "talk", target: "li_xunhuan", desc: "向李寻欢请教飞刀绝技" }, { type: "collect", item: "mat_silk", count: 10, desc: "收集丝绸x10制作刀囊" }],
      rewards: { skill: "xiaoli_dart", exp: 8500, potential: 1000 } },
    { id: "side_lingbo", name: "凌波微步", type: "side", levelReq: 90, prevQuest: null,
      map: "sword_cemetery",
      objectives: [{ type: "talk", target: "dugu_qiubai", desc: "独孤求败说凌波微步的最后传人在灵鹫宫" }, { type: "talk", target: "tianshan_tonglao", desc: "向天山童姥请教凌波微步" }],
      rewards: { skill: "lingbo_lightfoot", exp: 10000, potential: 1500 } },
    { id: "side_jiuyang", name: "九阳真经", type: "side", levelReq: 95, prevQuest: null,
      map: "nameless_monastery",
      objectives: [{ type: "talk", target: "sweeping_monk", desc: "扫地僧说九阳真经被封在藏经阁顶层" }, { type: "clear_dungeon", target: "dungeon_langhuan", floor: 40, desc: "通关琅嬛福地40层获取经书" }],
      rewards: { skill: "jiuyang_internal", exp: 12000, potential: 2000 } },
    { id: "side_jiuyin", name: "九阴残篇", type: "side", levelReq: 95, prevQuest: null,
      map: "lingjiu_palace",
      objectives: [{ type: "talk", target: "tianshan_tonglao", desc: "天山童姥说灵鹫宫地宫藏有九阴残篇" }, { type: "kill", target: "mob_void_walker", count: 5, desc: "击败虚空行者x5获取残篇" }],
      rewards: { skill: "jiuyin_internal", exp: 12000, potential: 2000 } },

    // ========== 新增支线（7条，丰富各地图） ==========
    {
      id: "side_mayor_wife", name: "镇长夫人的烦恼", type: "side", levelReq: 5, prevQuest: null,
      map: "village_center",
      objectives: [
        { type: "talk", target: "mayor_wife", desc: "与镇长夫人对话" },
        { type: "collect", item: "mat_silk", count: 3, desc: "收集雪蚕丝x3修补手镯" }
      ],
      rewards: { exp: 200, silver: 600, potential: 100 }
    },
    {
      id: "side_beggar_treasure", name: "老乞丐的宝藏", type: "side", levelReq: 10, prevQuest: null,
      map: "village_center",
      objectives: [
        { type: "talk", target: "old_beggar", desc: "连续三天施舍老乞丐" },
        { type: "collect", item: "food_jiaohua", count: 3, desc: "给老乞丐3只叫花鸡" }
      ],
      rewards: { exp: 400, silver: 500, item: "item_bag_expand", count: 1 }
    },
    {
      id: "side_li_bai_letter", name: "诗仙的嘱托", type: "side", levelReq: 15, prevQuest: null,
      map: "village_east",
      objectives: [
        { type: "talk", target: "li_bai", desc: "帮李白送信到沧岚府" },
        { type: "talk", target: "duan_shi", desc: "将信交给段氏使者" }
      ],
      rewards: { exp: 350, silver: 200, potential: 300 }
    },
    {
      id: "side_wang_iron", name: "王铁匠的订单", type: "side", levelReq: 12, prevQuest: null,
      map: "village_west",
      objectives: [
        { type: "talk", target: "wang_tiejiang", desc: "接取王铁匠的武器订单" },
        { type: "collect", item: "mat_iron", count: 10, desc: "收集铁矿石x10" },
        { type: "collect", item: "mat_iron_refined", count: 3, desc: "收集精铁矿x3" }
      ],
      rewards: { exp: 400, silver: 1200, potential: 200 }
    },
    {
      id: "side_qingxu_heart", name: "清心虚魔", type: "side", levelReq: 35, prevQuest: null,
      map: "taiji_mountain",
      objectives: [
        { type: "talk", target: "qingxu_daozhang", desc: "听清虚道长讲述心魔" },
        { type: "collect", item: "herb_lingzhi", count: 3, desc: "采集灵芝x3帮助静心" }
      ],
      rewards: { exp: 800, silver: 500, item: "item_taiji_scroll_1", count: 2 }
    },
    {
      id: "side_xuedao_trial", name: "血刀试炼", type: "side", levelReq: 40, prevQuest: null,
      map: "xuedao_tan",
      objectives: [
        { type: "talk", target: "xuedao_laozu", desc: "接受血刀老祖的试炼" },
        { type: "kill", target: "mob_xuedao_guard", count: 5, desc: "击败血刀门守卫x5" }
      ],
      rewards: { exp: 1000, silver: 600, item: "mat_blood_drop", count: 5, contribution: 80 }
    },
    {
      id: "side_xiaolongnv_errand", name: "衣带渐宽", type: "side", levelReq: 45, prevQuest: null,
      map: "yunv_feng",
      objectives: [
        { type: "talk", target: "xiao_longnv", desc: "帮小龙女去沧岚府买生活用品" },
        { type: "talk", target: "he_xi", desc: "在杂货铺购买丝绸和饰品" },
        { type: "collect", item: "mat_silk_heaven", count: 2, desc: "收集天蚕丝x2" }
      ],
      rewards: { exp: 1200, silver: 800, item: "shard_yunv", count: 2 }
    },
    {
      id: "side_taibai", name: "诗剑双绝", type: "side", levelReq: 35, prevQuest: "side_tangshi",
      objectives: [
        { type: "talk", target: "li_bai", desc: "学会唐诗剑法后与李白对话" },
        { type: "collect", item: "item_wine", count: 5, desc: "给李白献上5壶好酒" }
      ],
      rewards: { skill: "taibai_internal", exp: 1500, silver: 800, potential: 500 }
    },
    // ===== 新增中后期支线（Lv.50-80）=====
    { id: "side_dragon_hunt", name: "屠龙传说", type: "side", levelReq: 50, prevQuest: null, nextQuest: "side_dragon_slayer",
      map: "xueshan_snow",
      objectives: [{ type: "talk", target: "north_veteran", desc: "北疆老兵告诉你雪山深处有龙" },
        { type: "kill", target: "mob_wyrmling", count: 1, desc: "击败雪山幼龙" }],
      rewards: { exp: 3500, silver: 2500, potential: 1500, item: "shard_liumai", count: 3 } },
    { id: "side_elemental_master", name: "元素之核", type: "side", levelReq: 50, prevQuest: null,
      map: "taiji_mountain",
      objectives: [{ type: "kill", target: "mob_fire_spirit", count: 5, desc: "击败火精x5" },
        { type: "kill", target: "mob_ice_spirit", count: 5, desc: "击败冰灵x5" },
        { type: "kill", target: "mob_thunder_spirit", count: 5, desc: "击败雷魂x5" }],
      rewards: { exp: 5000, silver: 3000, potential: 2000, item: "enhance_stone_super", count: 2 } },
    { id: "side_undead_cleanse", name: "净化亡者", type: "side", levelReq: 48, prevQuest: null,
      map: "shuntian_out",
      objectives: [{ type: "talk", target: "sweeping_monk", desc: "无名老僧请你超度肆虐的亡者" },
        { type: "kill", target: "mob_lich", count: 1, desc: "击败巫妖" },
        { type: "kill", target: "mob_necromancer", count: 3, desc: "击败死灵法师x3" }],
      rewards: { exp: 6000, silver: 4000, potential: 2500, gold: 5 } },
    { id: "side_shadow_hunt", name: "暗影猎手", type: "side", levelReq: 52, prevQuest: null,
      map: "xuedao_tan",
      objectives: [{ type: "talk", target: "xuedao_laozu", desc: "血刀老祖雇佣你解决暗影教团的威胁" },
        { type: "kill", target: "mob_shadow_master", count: 1, desc: "击败暗影大师" },
        { type: "kill", target: "mob_shadow_blade", count: 3, desc: "击败影刃x3" }],
      rewards: { exp: 5500, silver: 4000, potential: 2000, item: "gem_random_purple", count: 1 } },
    { id: "side_forest_guardian", name: "森林之怒", type: "side", levelReq: 55, prevQuest: null,
      map: "taiji_road",
      objectives: [{ type: "talk", target: "qingxu_daozhang", desc: "清虚道长说森林守护者失控了" },
        { type: "kill", target: "mob_forest_guardian", count: 1, desc: "击败森林守护者" },
        { type: "kill", target: "mob_treant", count: 4, desc: "击败树精x4" }],
      rewards: { exp: 7000, silver: 4500, potential: 3000, item: "herb_lingzhi", count: 5 } },
    { id: "side_imperial_trial", name: "禁军试炼", type: "side", levelReq: 55, prevQuest: null,
      map: "shuntian_out",
      objectives: [{ type: "talk", target: "he_xi", desc: "沧岚府禁军招募勇士" },
        { type: "kill", target: "mob_imperial_guard", count: 1, desc: "挑战禁军统领" },
        { type: "kill", target: "mob_elite_guard", count: 5, desc: "击败精英护卫x5" }],
      rewards: { exp: 6500, silver: 5000, potential: 2500, title: "title_guard" } },
    { id: "side_dragon_slayer", name: "屠龙勇士", type: "side", levelReq: 65, prevQuest: "side_dragon_hunt", nextQuest: "side_ancient_dragon",
      map: "shuntian_out",
      objectives: [{ type: "talk", target: "north_veteran", desc: "一条成年龙入侵了北疆" },
        { type: "kill", target: "mob_adult_dragon", count: 1, desc: "击败成年龙" }],
      rewards: { exp: 12000, silver: 8000, potential: 5000, gold: 15, item: "box_purple_random", count: 1 } },
    { id: "side_ancient_dragon", name: "远古之怒", type: "side", levelReq: 75, prevQuest: "side_dragon_slayer",
      map: "xueshan_snow",
      objectives: [{ type: "talk", target: "sweeping_monk", desc: "无名老僧警告你远古龙已苏醒" },
        { type: "kill", target: "mob_ancient_dragon", count: 1, desc: "击败远古龙" }],
      rewards: { exp: 25000, silver: 15000, potential: 8000, gold: 30, item: "box_red_random", count: 1, title: "title_dragon_slayer" } },
    { id: "side_blood_priest", name: "血祭", type: "side", levelReq: 58, prevQuest: null,
      map: "xuedao_tan",
      objectives: [{ type: "talk", target: "xuedao_laozu", desc: "叛变的血祭司正在进行邪恶仪式" },
        { type: "kill", target: "mob_blood_priest", count: 1, desc: "击败血祭司" },
        { type: "kill", target: "mob_cultist_fanatic", count: 5, desc: "击败狂信徒x5" }],
      rewards: { exp: 8000, silver: 5000, potential: 3500, item: "mat_blood_drop", count: 10 } },
    { id: "side_griffon_hunt", name: "狮鹫狩猎", type: "side", levelReq: 55, prevQuest: null,
      map: "taiji_mountain",
      objectives: [{ type: "talk", target: "hong_qigong", desc: "洪七公说狮鹫的肉可以做成绝世烤肉" },
        { type: "kill", target: "mob_griffon", count: 1, desc: "狩猎狮鹫" }],
      rewards: { exp: 6000, silver: 3500, potential: 2000, item: "potion_hp_l", count: 3 } },
    { id: "side_jianghu_tournament", name: "江湖擂台", type: "side", levelReq: 60, prevQuest: null,
      map: "village_center",
      objectives: [{ type: "talk", target: "qi_jiguang", desc: "戚继光举办江湖擂台赛" },
        { type: "kill", target: "mob_jianghu_hero", count: 1, desc: "挑战江湖豪侠" },
        { type: "kill", target: "mob_bounty_hunter", count: 3, desc: "击败赏金猎人x3" }],
      rewards: { exp: 10000, silver: 6000, potential: 4000, gold: 10, title: "title_arena_champion" } },
    { id: "side_wind_walker", name: "风之试炼", type: "side", levelReq: 62, prevQuest: null,
      map: "yunv_feng",
      objectives: [{ type: "talk", target: "xiao_longnv", desc: "小龙女说玉女峰顶有一个风之化身" },
        { type: "kill", target: "mob_wind_walker", count: 1, desc: "击败风行者" }],
      rewards: { exp: 9000, silver: 5000, potential: 3500, item: "shard_yunv", count: 5 } },
    { id: "side_lava_beast", name: "熔岩之心", type: "side", levelReq: 60, prevQuest: null,
      map: "xueshan_snow",
      objectives: [{ type: "talk", target: "north_veteran", desc: "雪山裂缝中涌出了熔岩" },
        { type: "kill", target: "mob_lava_beast", count: 1, desc: "击败熔岩巨兽" },
        { type: "kill", target: "mob_frost_wolf", count: 5, desc: "击败冰霜巨狼x5" }],
      rewards: { exp: 8500, silver: 5500, potential: 3000, item: "enhance_stone_top", count: 1 } },
    { id: "side_ancient_guardian", name: "远古试炼场", type: "side", levelReq: 68, prevQuest: null,
      map: "taiji_road",
      objectives: [{ type: "talk", target: "qingxu_daozhang", desc: "清虚道长说远古守护者在呼唤真正的强者" },
        { type: "kill", target: "mob_ancient_guardian", count: 1, desc: "击败远古守护者" }],
      rewards: { exp: 18000, silver: 10000, potential: 6000, gold: 20, item: "box_orange_random", count: 1 } },
    { id: "side_wolf_pack", name: "狼群之王", type: "side", levelReq: 60, prevQuest: null,
      map: "xueshan_snow",
      objectives: [{ type: "kill", target: "mob_frost_wolf", count: 8, desc: "剿灭冰霜巨狼x8" },
        { type: "kill", target: "mob_snow_wolf", count: 10, desc: "剿灭雪原狼x10" }],
      rewards: { exp: 7500, silver: 4500, potential: 2800, item: "mat_leather_fine", count: 8 } },
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.sword : []),
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.zen : []),
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.blade : []),
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.spear : []),
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.staff : []),
    ...(typeof SectLoreData !== 'undefined' ? SectLoreData.dart : []),
  ],

  dailyTasks: [
    { id: "daily_hunt_01", name: "驱逐野狼", type: "kill", map: "village_north", target: "mob_wolf", count: 5, rewards: { silver: 300, potential: 80 }, activity: 15 },
    { id: "daily_hunt_02", name: "清理山贼", type: "kill", map: "village_south", target: "mob_bandit", count: 5, rewards: { silver: 350, potential: 90 }, activity: 15 },
    { id: "daily_hunt_03", name: "剿灭刀手", type: "kill", map: "weihu_out", target: "mob_bandit_sword", count: 6, rewards: { silver: 500, potential: 120 }, activity: 15 },
    { id: "daily_hunt_04", name: "镇压教徒", type: "kill", map: "shuntian_out", target: "mob_cultist_fist", count: 6, rewards: { silver: 600, potential: 150 }, activity: 15 },
    { id: "daily_hunt_05", name: "剿灭山贼头目", type: "kill", map: "weihu_out", target: "mob_bandit_elder", count: 1, rewards: { silver: 800, potential: 180 }, activity: 20 },
    { id: "daily_hunt_06", name: "清除亡灵", type: "kill", map: "shuntian_out", target: "mob_undead_swordsman", count: 5, rewards: { silver: 700, potential: 200 }, activity: 15 },
    { id: "daily_hunt_07", name: "猎杀狮鹫", type: "kill", map: "taiji_mountain", target: "mob_griffon", count: 1, rewards: { silver: 1000, potential: 250 }, activity: 25 },
    { id: "daily_collect_05", name: "收集龙鳞", type: "collect", item: "mat_dragon_scale", count: 3, rewards: { silver: 800, potential: 200, gold: 1 }, activity: 15 },
    { id: "daily_collect_01", name: "收集药材", type: "collect", item: "herb_golden", count: 8, rewards: { silver: 400, potential: 100 }, activity: 10 },
    { id: "daily_collect_02", name: "矿石需求", type: "collect", item: "mat_iron", count: 5, rewards: { silver: 500, potential: 120, item: "mat_iron_refined", itemCount: 1 }, activity: 10 },
    { id: "daily_collect_03", name: "皮毛收购", type: "collect", item: "mat_leather", count: 6, rewards: { silver: 450, potential: 110, item: "mat_leather_fine", itemCount: 1 }, activity: 10 },
    { id: "daily_collect_04", name: "鲜鱼供应", type: "collect", item: "fish_carp", count: 5, rewards: { silver: 350, potential: 80, item: "item_bait", itemCount: 5 }, activity: 10 },
    { id: "daily_patrol_tj", name: "太极山巡逻", type: "kill", sect: "taiji", map: "taiji_road", enemy: "mob_maskman", count: 3, rewards: { silver: 500, potential: 150, contribution: 40 }, activity: 20 },
    { id: "daily_patrol_gb", name: "君山巡逻", type: "kill", sect: "gaibang", map: "gaibang_jun", enemy: "mob_challenger", count: 3, rewards: { silver: 500, potential: 150, contribution: 40 }, activity: 20 },
    { id: "daily_patrol_xs", name: "大雪山巡逻", type: "kill", sect: "xueshan", map: "xueshan_snow", enemy: "mob_snow_wolf", count: 4, rewards: { silver: 550, potential: 160, contribution: 45 }, activity: 20 },
    { id: "daily_patrol_xd", name: "祭坛巡逻", type: "kill", sect: "xuedao", map: "xuedao_tan", enemy: "mob_invader", count: 3, rewards: { silver: 550, potential: 160, contribution: 45 }, activity: 20 },
    { id: "daily_patrol_yn", name: "终南山巡逻", type: "kill", sect: "yunv", map: "yunv_road", enemy: "mob_flower_thief", count: 3, rewards: { silver: 500, potential: 150, contribution: 40 }, activity: 20 },
    { id: "daily_spar_01", name: "与戚继光切磋", type: "spar", npc: "qi_jiguang", rewards: { silver: 400, potential: 120, favor: 5 }, activity: 15 },
    { id: "daily_spar_02", name: "向洪七公讨教", type: "spar", npc: "hong_qigong", rewards: { silver: 500, potential: 150, favor: 5 }, activity: 15 },
    { id: "daily_event_01", name: "行商求助", type: "event", map: "village_north", rewards: { silver: 300, potential: 60 }, activity: 10 },
    { id: "daily_event_02", name: "遗失物品", type: "event", map: "village_center", rewards: { silver: 400, potential: 100 }, activity: 10 },
    { id: "daily_event_03", name: "调解纠纷", type: "event", map: "village_west", rewards: { silver: 250, potential: 80 }, activity: 10 }
  ],

  activityChests: [
    { points: 20, name: "活跃小宝箱", rewards: [{ itemId: "silver", count: 500 }, { itemId: "potential", count: 100 }, { itemId: "potion_hp_m", count: 2 }] },
    { points: 50, name: "活跃铜宝箱", rewards: [{ itemId: "silver", count: 1000 }, { itemId: "potential", count: 200 }, { itemId: "mat_iron_refined", count: 3 }] },
    { points: 80, name: "活跃银宝箱", rewards: [{ itemId: "silver", count: 2000 }, { itemId: "potential", count: 400 }, { itemId: "mat_cold_iron", count: 2 }, { itemId: "token_weihu_piece", count: 2 }] },
    { points: 100, name: "活跃金宝箱", rewards: [{ itemId: "silver", count: 3000 }, { itemId: "potential", count: 600 }, { itemId: "mat_taiji_symbol", count: 1 }, { itemId: "gold", count: 3 }] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = QuestsData;
}