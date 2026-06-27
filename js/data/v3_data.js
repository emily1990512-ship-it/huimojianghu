// ==================== v3.0 新增数据 ====================
const V3Data = {
  // ===== 新 NPC（7 个功能型 NPC） =====
  npcs: [
    { id: "bounty_clerk_village", name: "李捕头", map: "village_south", faction: "good", initialFavor: 10, interactions: ["bounty","talk"], combat: { hp: 800, attack: 90, defense: 55, level: 16, exp: 180, silver: 120, hit: 74, dodge: 11 } },
    { id: "bounty_clerk_shuntian", name: "铁面判官", map: "shuntian_city", faction: "good", initialFavor: 15, interactions: ["bounty","talk"], combat: { hp: 1500, attack: 180, defense: 100, level: 35, exp: 600, silver: 400, hit: 80, dodge: 15 } },
    { id: "healer_zhang", name: "张大夫", map: "village_west", faction: "good", initialFavor: 15, interactions: ["heal","shop","talk"], combat: { hp: 300, attack: 20, defense: 15, level: 8, exp: 50, silver: 30, hit: 55, dodge: 5 } },
    { id: "wandering_merchant", name: "游方商人", map: null, faction: "neutral", initialFavor: 5, interactions: ["shop","talk"], combat: { hp: 400, attack: 35, defense: 25, level: 10, exp: 60, silver: 40, hit: 60, dodge: 10 } },
    { id: "mysterious_elder", name: "无名老人", map: null, faction: "neutral", initialFavor: 0, interactions: ["talk"], combat: { hp: 5000, attack: 400, defense: 250, level: 80, exp: 3000, silver: 2000, hit: 90, dodge: 30 } },
    { id: "storyteller_village", name: "说书人老陈", map: "village_center", faction: "neutral", initialFavor: 10, interactions: ["story","talk"], combat: { hp: 200, attack: 10, defense: 5, level: 3, exp: 10, silver: 10, hit: 40, dodge: 3 } },
    { id: "storyteller_shuntian", name: "说书人老吴", map: "shuntian_city", faction: "neutral", initialFavor: 10, interactions: ["story","talk"], combat: { hp: 250, attack: 15, defense: 8, level: 5, exp: 20, silver: 15, hit: 45, dodge: 5 } }
  ],

  // ===== 新物品（18 个） =====
  items: [
    { id: "medicine_serious", name: "续命丹", type: "potion", quality: "purple", desc: "治疗重伤的灵丹", effect: { removeInjury: "serious" }, price: 500 },
    { id: "medicine_internal", name: "九转还魂丹", type: "potion", quality: "orange", desc: "治疗内伤的圣药", effect: { removeInjury: "internal" }, price: 800 },
    { id: "medicine_bone", name: "正骨膏", type: "potion", quality: "blue", desc: "外敷治疗骨折", effect: { removeInjury: "bone" }, price: 300 },
    { id: "medicine_cold", name: "姜汤", type: "potion", quality: "white", desc: "驱寒暖身，治疗风寒", effect: { removeInjury: "cold" }, price: 30 },
    { id: "item_bounty_token", name: "悬赏令", type: "currency", quality: "blue", desc: "完成悬赏获得的凭证，可兑换稀有物品", price: 0 },
    { id: "item_lucky_charm", name: "幸运符", type: "consumable", quality: "blue", desc: "携带后奇遇触发率 +1%，持续到触发一次奇遇后消失", effect: { fortune: 1 }, price: 1000 },
    { id: "recipe_serious", name: "续命丹方", type: "recipe", quality: "purple", desc: "记载续命丹炼制方法的药方", effect: { unlock: "craft_medicine_serious" }, price: 3000 },
    { id: "recipe_internal", name: "还魂丹方", type: "recipe", quality: "orange", desc: "记载九转还魂丹炼制方法的药方", effect: { unlock: "craft_medicine_internal" }, price: 5000 },
    { id: "recipe_bone", name: "正骨膏方", type: "recipe", quality: "blue", desc: "记载正骨膏配制方法的药方", effect: { unlock: "craft_medicine_bone" }, price: 1000 },
    { id: "recipe_cold", name: "姜汤方", type: "recipe", quality: "white", desc: "记载姜汤熬制方法的药方", effect: { unlock: "craft_medicine_cold" }, price: 200 },
    { id: "recipe_elixir", name: "洗髓丹方", type: "recipe", quality: "red", desc: "传说中能洗髓伐骨的丹方", effect: { unlock: "craft_elixir" }, price: 10000 },
    { id: "equip_realm_snow", name: "雪魄剑", type: "weapon", quality: "purple", baseAttack: 60, baseDefense: 20, baseHp: 50, baseHitRate: 8, baseDodgeRate: 3, special: "freezeRate", baseSpecial: 5, gemSlots: { min: 2, max: 3 }, desc: "雪域秘境出品，剑身寒气逼人" },
    { id: "equip_realm_lava", name: "熔岩刀", type: "weapon", quality: "purple", baseAttack: 70, baseDefense: 10, baseHp: 40, baseHitRate: 5, baseCritRate: 5, baseCritDamage: 20, gemSlots: { min: 2, max: 3 }, desc: "熔岩秘境出品，刀身灼热难触" },
    { id: "equip_realm_mist", name: "雾隐衣", type: "armor", quality: "purple", baseDefense: 50, baseHp: 120, baseDodgeRate: 10, special: "regenHp", baseSpecial: 3, gemSlots: { min: 2, max: 3 }, desc: "雾林秘境出品，穿上如隐于雾中" },
    { id: "equip_realm_storm", name: "风暴靴", type: "shoes", quality: "purple", baseDefense: 25, baseHp: 60, baseDodgeRate: 12, special: "regenMp", baseSpecial: 2, gemSlots: { min: 1, max: 2 }, desc: "风暴秘境出品，踏步如有风雷" },
    { id: "equip_realm_forest", name: "生机戒指", type: "ring", quality: "purple", baseAttack: 30, baseDefense: 15, baseHp: 80, special: "regenHp", baseSpecial: 5, gemSlots: { min: 1, max: 2 }, desc: "生机秘境出品，蕴含草木精华" },
    { id: "equip_realm_dragon", name: "龙骨项链", type: "necklace", quality: "purple", baseAttack: 35, baseDefense: 20, baseHp: 100, baseCritRate: 5, baseCritDamage: 15, gemSlots: { min: 1, max: 2 }, desc: "龙息秘境出品，龙骨所制" }
  ],

  // ===== 掉落表（2 个新表） =====
  dropTables: {
    "drop_bounty": {
      guaranteed: [
        { id: "silver", min: 100, max: 500 },
        { id: "item_bounty_token", count: 1 }
      ],
      probability: [
        { id: "mat_leather", prob: 40, count: 2 },
        { id: "mat_iron", prob: 30, count: 2 },
        { id: "herb_hemostat", prob: 25, count: 1 },
        { id: "herb_golden", prob: 15, count: 1 },
        { id: "potion_hp_s", prob: 20, count: 1 }
      ]
    },
    "drop_realm_boss": {
      guaranteed: [
        { id: "silver", min: 500, max: 2000 },
        { id: "item_bounty_token", count: 2 }
      ],
      probability: [
        { id: "mat_iron_refined", prob: 50, count: 3 },
        { id: "mat_silk", prob: 40, count: 2 },
        { id: "herb_lingzhi", prob: 30, count: 2 },
        { id: "herb_snowlotus", prob: 20, count: 1 },
        { id: "potion_hp_m", prob: 35, count: 2 },
        { id: "potion_mp_m", prob: 25, count: 2 }
      ]
    }
  },

  // ===== 比武大会备用 NPC 池（20 人） =====
  tournamentBackupPool: [
    { id: "t_npc_sword_1", name: "李明", sect: "sword", skills: ["trick_by_baoyuzhen","trick_ly_yinyangnizhuan"], combat: { hp: 800, attack: 150, defense: 80, level: 20, hit: 75, dodge: 15 } },
    { id: "t_npc_sword_2", name: "张剑", sect: "sword", skills: ["trick_dg_wanjiangguiyi"], combat: { hp: 700, attack: 140, defense: 70, level: 18, hit: 72, dodge: 18 } },
    { id: "t_npc_fist_1", name: "王拳", sect: "fist", skills: ["trick_rl_rulai","trick_tc_tianbengdilie"], combat: { hp: 1000, attack: 130, defense: 100, level: 22, hit: 70, dodge: 10 } },
    { id: "t_npc_fist_2", name: "赵刚", sect: "fist", skills: ["trick_xl_xianglongshi"], combat: { hp: 850, attack: 120, defense: 90, level: 19, hit: 68, dodge: 12 } },
    { id: "t_npc_blade_1", name: "陈刀", sect: "blade", skills: ["trick_xm_xuebao","trick_kf_juexizhan"], combat: { hp: 750, attack: 160, defense: 60, level: 21, hit: 73, dodge: 14 } },
    { id: "t_npc_blade_2", name: "刘刃", sect: "blade", skills: ["trick_dg_wanjiangguiyi"], combat: { hp: 680, attack: 145, defense: 55, level: 19, hit: 70, dodge: 16 } },
    { id: "t_npc_spear_1", name: "孙枪", sect: "spear", skills: ["trick_bw_bawanghuimou","trick_bl_tianleiluo"], combat: { hp: 900, attack: 155, defense: 85, level: 23, hit: 76, dodge: 11 } },
    { id: "t_npc_spear_2", name: "周矛", sect: "spear", skills: ["trick_bj_baoqiang"], combat: { hp: 820, attack: 140, defense: 75, level: 20, hit: 72, dodge: 13 } },
    { id: "t_npc_staff_1", name: "吴棍", sect: "staff", skills: ["trick_lh_liuheguiyi","trick_fj_fanjiangdaohai"], combat: { hp: 950, attack: 135, defense: 95, level: 22, hit: 71, dodge: 12 } },
    { id: "t_npc_staff_2", name: "郑棒", sect: "staff", skills: ["trick_jc_jingangchuluo"], combat: { hp: 880, attack: 125, defense: 88, level: 20, hit: 69, dodge: 14 } },
    { id: "t_npc_dart_1", name: "冯镖", sect: "dart", skills: ["trick_by_baoyulihua","trick_bp_bingpochuanxin"], combat: { hp: 650, attack: 170, defense: 50, level: 24, hit: 78, dodge: 20 } },
    { id: "t_npc_dart_2", name: "蒋箭", sect: "dart", skills: ["trick_xl_feidaoshi"], combat: { hp: 600, attack: 155, defense: 45, level: 21, hit: 75, dodge: 22 } },
    { id: "t_npc_free_1", name: "无尘道人", sect: null, skills: ["trick_tj_xianrenzhilu","trick_hb_bingpozhang"], combat: { hp: 1100, attack: 180, defense: 100, level: 28, hit: 80, dodge: 18 } },
    { id: "t_npc_free_2", name: "铁掌水上飘", sect: null, skills: ["trick_lx_liuxingyun"], combat: { hp: 950, attack: 165, defense: 90, level: 26, hit: 77, dodge: 16 } },
    { id: "t_npc_free_3", name: "笑面书生", sect: null, skills: ["trick_xy_caidiezhuorenyi","trick_ss_shengsifu"], combat: { hp: 700, attack: 190, defense: 60, level: 30, hit: 82, dodge: 24 } },
    { id: "t_npc_free_4", name: "酒剑仙", sect: null, skills: ["trick_dg_wanjiangguiyi","trick_yw_yanwangling"], combat: { hp: 850, attack: 175, defense: 75, level: 32, hit: 79, dodge: 20 } },
    { id: "t_npc_free_5", name: "百晓生", sect: null, skills: ["trick_yd_yidaoliangduan"], combat: { hp: 600, attack: 200, defense: 55, level: 35, hit: 85, dodge: 25 } },
    { id: "t_npc_free_6", name: "独臂刀王", sect: null, skills: ["trick_kf_juexizhan","trick_xm_xuebao"], combat: { hp: 1000, attack: 185, defense: 85, level: 29, hit: 78, dodge: 15 } },
    { id: "t_npc_free_7", name: "冷月宫主", sect: null, skills: ["trick_bx_bingfengtiandi","trick_bp_bingpochuanxin"], combat: { hp: 750, attack: 195, defense: 65, level: 33, hit: 83, dodge: 22 } },
    { id: "t_npc_free_8", name: "天机老人", sect: null, skills: ["trick_jc_jingangchuluo","trick_rl_rulai"], combat: { hp: 1200, attack: 170, defense: 110, level: 36, hit: 76, dodge: 14 } }
  ],

  // ===== 世界事件池（20 条初始事件） =====
  worldEventPool: [
    { id: "evt_wolf_attack", type: "monster_invasion", title: "沧逝镇北郊野狼伤人", map: "village_north", monsterId: "mob_wolf", monsterScale: 1.5, timeLimit: 10, reward: { silver: 300, token: 1 } },
    { id: "evt_tiger_mountain", type: "monster_invasion", title: "威虎山虎妖下山", map: "weihu_out", monsterId: "boss_weihu", monsterScale: 1.3, timeLimit: 15, reward: { silver: 500, token: 2 } },
    { id: "evt_bandit_raid", type: "monster_invasion", title: "盗贼团袭击商路", map: "village_south", monsterId: "mob_bandit", monsterScale: 2.0, timeLimit: 12, reward: { silver: 400, token: 1 } },
    { id: "evt_cultist_ritual", type: "monster_invasion", title: "哈拉奥教徒集结", map: "shuntian_out", monsterId: "mob_cultist_fist", monsterScale: 1.8, timeLimit: 15, reward: { silver: 600, token: 2 } },
    { id: "evt_snow_wolf", type: "monster_invasion", title: "雪狼群肆虐", map: "snow_mountain", monsterId: "mob_snow_wolf", monsterScale: 1.6, timeLimit: 12, reward: { silver: 450, token: 1 } },
    { id: "evt_caravan_west", type: "caravan_ambush", title: "西域商队被劫", map: "shuntian_city", waves: 3, monsterId: "mob_bandit", timeLimit: 20, reward: { silver: 800, item: "mat_silk", count: 5 } },
    { id: "evt_caravan_silk", type: "caravan_ambush", title: "丝绸商人被抢", map: "village_west", waves: 2, monsterId: "mob_bandit", timeLimit: 15, reward: { silver: 500, item: "mat_silk_heaven", count: 2 } },
    { id: "evt_caravan_medicine", type: "caravan_ambush", title: "药材商队遇袭", map: "taiji_mountain", waves: 3, monsterId: "mob_cultist_fist", timeLimit: 18, reward: { silver: 700, item: "herb_lingzhi", count: 5 } },
    { id: "evt_treasure_lingzhi", type: "rare_material", title: "太极山发现百年灵芝", map: "taiji_mountain", gatherType: "herb", itemId: "herb_lingzhi", count: 3, timeLimit: 10, reward: { silver: 200 } },
    { id: "evt_treasure_snow", type: "rare_material", title: "大雪山雪莲盛开", map: "snow_mountain", gatherType: "herb", itemId: "herb_snowlotus", count: 2, timeLimit: 12, reward: { silver: 300 } },
    { id: "evt_treasure_ore", type: "rare_material", title: "铁血城发现精铁矿脉", map: "tiexue_city", gatherType: "mine", itemId: "ore_refined", count: 5, timeLimit: 8, reward: { silver: 250 } },
    { id: "evt_treasure_fish", type: "rare_material", title: "东海现巨型龙趸", map: "east_sea", gatherType: "fish", itemId: "fish_crab", count: 3, timeLimit: 15, reward: { silver: 350 } },
    { id: "evt_treasure_cold", type: "rare_material", title: "雪谷深处寒铁出世", map: "snow_valley", gatherType: "mine", itemId: "ore_cold", count: 3, timeLimit: 12, reward: { silver: 400 } },
    { id: "evt_cult_ritual_1", type: "evil_ritual", title: "哈拉奥血祭", map: "shuntian_out", monsterId: "mob_cultist_elite_left", timeLimit: 20, penalty: "spawn_cultists", reward: { silver: 1000, morality: 50 } },
    { id: "evt_cult_ritual_2", type: "evil_ritual", title: "邪教蛊惑村民", map: "village_north", monsterId: "mob_cultist_fist", timeLimit: 15, penalty: "spawn_cultists", reward: { silver: 600, morality: 30 } },
    { id: "evt_cult_ritual_3", type: "evil_ritual", title: "血刀祭坛复苏", map: "xuedao_tan", monsterId: "boss_fengmo", timeLimit: 25, penalty: "spawn_demons", reward: { silver: 1500, morality: 80 } },
    { id: "evt_tournament_spring", type: "tournament", title: "春季门派大比", maps: ["shuntian_city"], startDelay: 5, reward: { renown: 500 } },
    { id: "evt_npc_chase_1", type: "npc_grudge", title: "破戒僧被人追杀", npcId: "monk_pojie", hunterId: "temple_monk", timeLimit: 15, reward: { silver: 300, favor: 20 } },
    { id: "evt_npc_chase_2", type: "npc_grudge", title: "采花贼遭围捕", npcId: "flower_thief", hunterId: "yan_xiaoqi", timeLimit: 12, reward: { silver: 400, morality: 20 } },
    { id: "evt_npc_chase_3", type: "npc_grudge", title: "血刀老祖寻仇", npcId: "xuedao_laozu", hunterId: "blade_hermit", timeLimit: 20, reward: { silver: 800, morality: 40 } }
  ]
};
