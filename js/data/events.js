// ==================== 奇遇事件与善恶值数据 ====================
const EventsData = {
  events: [
    { id: "event_master", name: "世外高人", type: "general", baseRate: 1.0, condition: null, desc: "一位白发老者拦住了你：「年轻人，我看你骨骼精奇，是万中无一的武学奇才！」", options: [
      { text: "恭敬请教 (消耗1000银两，随机一门武学等级+1)", condition: { silver: 1000 }, action: { type: "costSilver", value: 1000, then: { type: "randomSkillLevelUp" } } },
      { text: "婉言谢绝", action: { type: "close" } }
    ] },
    { id: "event_cave", name: "神秘山洞", type: "general", baseRate: 1.5, condition: null, desc: "你发现了一个隐秘的山洞，洞口散发着微光……", options: [
      { text: "进去探索", action: { type: "random", outcomes: [{ weight: 60, action: { type: "battle", enemy: "mob_cave" } }, { weight: 40, action: { type: "reward", items: [{ id: "equip_random_green", count: 1 }] } }] } },
      { text: "离开", action: { type: "close" } }
    ] },
    { id: "event_injured_escort", name: "受伤的镖师", type: "general", baseRate: 2.0, condition: null, desc: "路边躺着一名受伤的镖师，他向你求救……", options: [
      { text: "给予金疮药", condition: { item: "potion_hp_s", count: 1 }, action: { type: "costItem", item: "potion_hp_s", count: 1, then: { type: "reward", items: [{ id: "silver", count: 500 }, { id: "item_thank_gift", count: 1 }] } } },
      { text: "无视离开", action: { type: "close" } }
    ] },
    { id: "event_taiji_01", name: "两仪悟道", type: "sect", sect: "taiji", map: "taiji_mountain", baseRate: 2.0, desc: "清虚道长盘坐于太极图案中央，邀你一同参悟。", options: [
      { text: "静心参悟", condition: { comprehension: 20 }, action: { type: "skillExp", skills: ["taiji_fist","taiji_internal"], value: 200 } },
      { text: "静心参悟", condition: { comprehension: "<20" }, action: { type: "none" } }
    ] },
    { id: "event_xuedao_01", name: "祭坛血月", type: "sect", sect: "xuedao", map: "xuedao_tan", time: "night", baseRate: 3.0, desc: "血月当空，祭坛上的血滴石泛起诡异红光。", options: [
      { text: "歃血为盟", condition: null, action: { type: "costHpPercent", value: 10, then: { type: "buff", buff: "attack_temp_15", duration: 120 } } },
      { text: "偷取血滴石", condition: { agility: 20 }, action: { type: "random", outcomes: [{ weight: 70, action: { type: "reward", items: [{ id: "mat_blood_drop", count: 3 }], morality: -30 } }, { weight: 30, action: { type: "battle", enemy: "mob_xuedao_guard" } }] } }
    ] },
    { id: "event_street_performer", name: "江湖卖艺人", type: "general", baseRate: 2.5, desc: "街头有卖艺人在表演胸口碎大石……", options: [
      { text: "打赏100两", condition: { silver: 100 }, action: { type: "costSilver", value: 100, then: { type: "buff", buff: "luck_temp_2", duration: 60 } } },
      { text: "看看就走", action: { type: "close" } }
    ] },
    { id: "event_secret_book", name: "路边遗书", type: "general", baseRate: 1.0, desc: "你在路边发现一本破旧的书卷，似乎是一本武学残页……", options: [
      { text: "翻阅学习", action: { type: "skillExp", skills: ["random_basic"], value: 100 } },
      { text: "拿走卖掉", action: { type: "reward", items: [{ id: "silver", count: 200 }] } }
    ] },
    { id: "event_xueshan_01", name: "雪崩", type: "sect", sect: "xueshan", map: "snow_mountain", baseRate: 2.0, desc: "你听到远处传来隆隆声，雪崩！", options: [
      { text: "施展轻功躲避", condition: { skill: "xueshan_lightfoot", minLevel: 100 }, action: { type: "reward", items: [{ id: "mat_cold_iron", count: 2 }] } },
      { text: "原地硬抗", action: { type: "costHpPercent", value: 30 } }
    ] },
    { id: "event_yunv_01", name: "玉蜂来袭", type: "sect", sect: "yunv", map: "yunv_road", baseRate: 3.0, desc: "一群玉蜂向你飞来，嗡嗡作响。", options: [
      { text: "用玉蜂浆引开", condition: { item: "mat_jade_bee", count: 1 }, action: { type: "costItem", item: "mat_jade_bee", count: 1, then: { type: "reward", items: [{ id: "mat_jade_bee", count: 3 }] } } },
      { text: "强行驱赶", action: { type: "battle", enemy: "mob_jade_bee" } }
    ] },
    // 限时绝学碎片奇遇
    { id: "event_feixue_01", name: "流星之约", type: "general", baseRate: 0.8, condition: null, map: "shuntian_city", time: "未", desc: "天色渐暗，一道流星划过天际，随后一把散发寒气的古剑自空中坠下，插入你面前的青石地面！", options: [
      { text: "上前拔剑", condition: { skill: "xueshan_sword", minLevel: 100 }, action: { type: "reward", items: [{ id: "shard_feixue", count: 3 }] } },
      { text: "静静观赏", action: { type: "close" } }
    ] },
    { id: "event_xuemo_01", name: "血月秘宝", type: "general", baseRate: 0.6, condition: null, map: "xuedao_tan", time: "亥", desc: "亥时血月当空，祭坛上的血滴石裂开一道缝隙，一枚碎片正散发着不祥的光芒。", options: [
      { text: "取出碎片", condition: { skill: "xuedao_blade", minLevel: 100 }, action: { type: "reward", items: [{ id: "shard_xuemo", count: 3 }] } },
      { text: "小心离开", action: { type: "close" } }
    ] },
    { id: "event_yunv_02", name: "玉女峰流星雨", type: "general", baseRate: 0.7, condition: null, map: "yunv_road", time: "酉", desc: "酉时，终南山玉女峰上突然下起流星雨，一道白光自天际落下，化为一柄素心长剑。", options: [
      { text: "上前触碰", condition: { skill: "yunv_sword", minLevel: 100 }, action: { type: "reward", items: [{ id: "shard_yunv", count: 3 }] } },
      { text: "置身事外", action: { type: "close" } }
    ] },
    { id: "event_dugu_01", name: "剑冢奇遇", type: "general", baseRate: 0.3, condition: { skill: "basic_sword", minLevel: 400, comprehension: 30 }, map: "shuntian_city", desc: "你在沧岚郊外发现一处荒废的剑冢，地上刻着「独孤九剑」的剑痕。", options: [
      { text: "参悟剑痕", action: { type: "reward", items: [{ id: "shard_dugu", count: 3 }] } },
      { text: "离去", action: { type: "close" } }
    ] }
  ],

  luckEffect: { maxEffectiveLuck: 63, rateFormula: "baseRate * (1 + luck * 0.008)", maxMultiplier: 5.0 },

  moralityRanges: [
    { min: 500, max: 1000, title: "侠义之士", goodFavorBonus: 20, evilFavorBonus: 0, evilReject: true },
    { min: 200, max: 499, title: "正道中人", goodFavorBonus: 10, evilFavorBonus: 0, evilReject: false },
    { min: -199, max: 199, title: "亦正亦邪", goodFavorBonus: 0, evilFavorBonus: 0, evilReject: false },
    { min: -499, max: -200, title: "邪派中人", goodFavorBonus: 0, evilFavorBonus: 10, goodQuestReject: true },
    { min: -1000, max: -500, title: "恶贯满盈", goodFavorBonus: 0, evilFavorBonus: 20, goodReject: true }
  ],

  moralityActions: [
    { id: "complete_good_quest", name: "完成正派悬赏", change: [5, 15], dailyLimit: -1 }, { id: "kill_evil_npc", name: "击杀邪派NPC", change: 20, dailyLimit: -1 },
    { id: "give_beggar", name: "施舍老乞丐", change: 1, dailyLimit: 5 }, { id: "kill_good_npc", name: "击杀正派NPC", change: -50, dailyLimit: -1 },
    { id: "steal_success", name: "偷取成功", change: [-10, -30], dailyLimit: -1 }, { id: "release_traitor", name: "放走叛徒", change: -40, dailyLimit: -1 },
    { id: "divorce", name: "离婚", change: -100, dailyLimit: -1 }, { id: "peep_bath", name: "偷看洗澡", change: -50, dailyLimit: 1 }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EventsData;
}