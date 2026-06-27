// ==================== 称号数据 ====================
const TitlesData = {
  titles: [
    { id: "title_lv_01", name: "初入江湖", category: "level", rarity: "white", unlock: { level: 10 }, effects: { hp: 20 } },
    { id: "title_jianghu_rookie", name: "江湖新秀", category: "special", rarity: "green", unlock: { level: 1 }, effects: { attack: 5, defense: 3 }, desc: "七日引导之路走完的证明。" },
    { id: "title_lv_02", name: "江湖小虾", category: "level", rarity: "green", unlock: { level: 30 }, effects: { attack: 5, defense: 3 } },
    { id: "title_lv_03", name: "后起之秀", category: "level", rarity: "green", unlock: { level: 60 }, effects: { attack: 12, defense: 8 } },
    { id: "title_lv_04", name: "武林高手", category: "level", rarity: "blue", unlock: { level: 100 }, effects: { attack: 25, defense: 15, hp: 150 } },
    { id: "title_lv_05", name: "一代宗师", category: "level", rarity: "purple", unlock: { level: 200 }, effects: { attack: 50, defense: 30, allStat: 3 } },
    { id: "title_skill_01", name: "拳脚无双", category: "skill", rarity: "blue", unlock: { skillMax: "fist" }, effects: { fistDamage: 8 } },
    { id: "title_reborn_01", name: "轮回行者", category: "reborn", rarity: "blue", unlock: { reborn: 1 }, effects: { allStat: 2, expBonus: 3 } },
    { id: "title_combat_01", name: "剿匪义士", category: "combat", rarity: "green", unlock: { clearDungeon: "dungeon_weihu" }, effects: { attack: 5 } },
    { id: "title_special_01", name: "诗剑双绝", category: "special", rarity: "purple", unlock: { skills: ["tangshi_sword","taibai_internal"] }, effects: { swordDamage: 6, intelligence: 3 } },
    { id: "title_secret_01", name: "虾米宗师", category: "secret", rarity: "green", unlock: { skillLevel: { id: "xiami_fist", level: 180 } }, effects: {} },
    { id: "title_combat_02", name: "哈拉奥终结者", category: "combat", rarity: "blue", unlock: { killBoss: "boss_hala" }, effects: { evilDamage: 10 } },
    { id: "title_qinglong_conqueror", name: "青龙征服者", category: "combat", rarity: "red", unlock: { killBoss: "boss_qinglong" }, effects: { allStat: 5, dragonDamage: 15 } },
    { id: "title_lv_06", name: "武林泰斗", category: "level", rarity: "orange", unlock: { level: 300 }, effects: { attack: 80, defense: 50, allStat: 5 } },
    { id: "title_lv_07", name: "破碎虚空", category: "level", rarity: "red", unlock: { level: 400 }, effects: { attack: 120, defense: 80, allStat: 8 } },
    { id: "title_lv_08", name: "武林神话", category: "level", rarity: "red", unlock: { level: 500 }, effects: { attack: 180, defense: 120, allStat: 12 } },
    { id: "title_skill_02", name: "剑道宗师", category: "skill", rarity: "blue", unlock: { skillMax: "sword" }, effects: { swordDamage: 8 } },
    { id: "title_skill_03", name: "刀中霸主", category: "skill", rarity: "blue", unlock: { skillMax: "blade" }, effects: { bladeDamage: 8 } },
    { id: "title_skill_04", name: "博览群书", category: "skill", rarity: "blue", unlock: { skillMax: "knowledge" }, effects: { intelligence: 8 } },
    { id: "title_skill_05", name: "武学奇才", category: "skill", rarity: "purple", unlock: { skillCount: { count: 3, minLevel: 500 } }, effects: { allSkillDamage: 5, potentialCostReduction: 5 } },
    { id: "title_skill_06", name: "武学宝库", category: "skill", rarity: "orange", unlock: { allBasicSkillsMinLevel: 300 }, effects: { allStat: 5, cultivateSpeed: 10 } },
    { id: "title_reborn_02", name: "三世轮回", category: "reborn", rarity: "purple", unlock: { reborn: 3 }, effects: { allStat: 5, expBonus: 6 } },
    { id: "title_reborn_03", name: "五道轮回", category: "reborn", rarity: "orange", unlock: { reborn: 5 }, effects: { allStat: 8, expBonus: 10 } },
    { id: "title_reborn_04", name: "九转轮回", category: "reborn", rarity: "red", unlock: { reborn: 9 }, effects: { allStat: 12, expBonus: 15 } },
    { id: "title_reborn_05", name: "万劫不灭", category: "reborn", rarity: "red", unlock: { reborn: 10 }, effects: { allStat: 20, expBonus: 20 } },
    { id: "title_combat_03", name: "屠龙者", category: "combat", rarity: "purple", unlock: { killBoss: "boss_qinglong" }, effects: { dragonDamage: 15 } },
    { id: "title_combat_04", name: "万人斩", category: "combat", rarity: "orange", unlock: { totalKill: 10000 }, effects: { attack: 30, lifesteal: 2 } },
    { id: "title_combat_05", name: "不死鸟", category: "combat", rarity: "blue", unlock: { surviveNearDeath: 3 }, effects: { lowHpDefense: 20 } },
    { id: "title_combat_06", name: "一击必杀", category: "combat", rarity: "blue", unlock: { singleDamage: 5000 }, effects: { critDamage: 10 } },
    { id: "title_combat_07", name: "闪避大师", category: "combat", rarity: "purple", unlock: { singleFightDodge: 10 }, effects: { dodge: 3 } },
    { id: "title_combat_08", name: "福地征服者", category: "combat", rarity: "orange", unlock: { clearLanghuanFloor: 70 }, effects: { allStat: 3, luck: 3 } },
    { id: "title_combat_09", name: "黑风克星", category: "combat", rarity: "purple", unlock: { killBoss: "boss_heifeng" }, effects: { banditDamage: 15 } },
    // 太极门
    { id: "title_sect_tj_01", name: "太极·入门弟子", category: "sect", rarity: "white", unlock: { sect: "taiji", contribution: 0 }, effects: {} },
    { id: "title_sect_tj_02", name: "太极·精英弟子", category: "sect", rarity: "green", unlock: { sect: "taiji", contribution: 500 }, effects: { defense: 10 } },
    { id: "title_sect_tj_03", name: "太极·真传弟子", category: "sect", rarity: "blue", unlock: { sect: "taiji", contribution: 2000 }, effects: { defense: 25, taiChiStackBonus: 1 } },
    { id: "title_sect_tj_04", name: "太极·掌门候选", category: "sect", rarity: "purple", unlock: { sect: "taiji", contribution: 5000 }, effects: { defense: 50, taiChiReductionPerStack: 1 } },
    { id: "title_sect_tj_05", name: "太极·一代宗师", category: "sect", rarity: "orange", unlock: { sect: "taiji", contribution: 10000 }, effects: { defense: 80, taiChiInitialStacks: 2 } },
    // 丐帮
    { id: "title_sect_gb_01", name: "丐帮·一袋弟子", category: "sect", rarity: "white", unlock: { sect: "gaibang", contribution: 0 }, effects: {} },
    { id: "title_sect_gb_02", name: "丐帮·三袋弟子", category: "sect", rarity: "green", unlock: { sect: "gaibang", contribution: 600 }, effects: { attack: 10 } },
    { id: "title_sect_gb_03", name: "丐帮·五袋弟子", category: "sect", rarity: "blue", unlock: { sect: "gaibang", contribution: 2500 }, effects: { attack: 30, comboChance: 2 } },
    { id: "title_sect_gb_04", name: "丐帮·七袋长老", category: "sect", rarity: "purple", unlock: { sect: "gaibang", contribution: 6000 }, effects: { attack: 60, comboChance: 4 } },
    { id: "title_sect_gb_05", name: "丐帮·九袋长老", category: "sect", rarity: "orange", unlock: { sect: "gaibang", contribution: 10000 }, effects: { attack: 80, comboChance: 5 } },
    // 雪山派
    { id: "title_sect_xs_01", name: "雪山·外门弟子", category: "sect", rarity: "white", unlock: { sect: "xueshan", contribution: 0 }, effects: {} },
    { id: "title_sect_xs_02", name: "雪山·内门弟子", category: "sect", rarity: "green", unlock: { sect: "xueshan", contribution: 500 }, effects: { defense: 8, frostDamage: 3 } },
    { id: "title_sect_xs_03", name: "雪山·真传弟子", category: "sect", rarity: "blue", unlock: { sect: "xueshan", contribution: 2200 }, effects: { attack: 20, defense: 20, frostDetonateBonus: 10 } },
    { id: "title_sect_xs_04", name: "雪山·长老亲传", category: "sect", rarity: "purple", unlock: { sect: "xueshan", contribution: 5500 }, effects: { attack: 35, defense: 35, frostDetonateBonus: 15 } },
    { id: "title_sect_xs_05", name: "雪山·掌门亲传", category: "sect", rarity: "orange", unlock: { sect: "xueshan", contribution: 10000 }, effects: { attack: 50, defense: 50, frostDetonateBonus: 20 } },
    // 血刀门
    { id: "title_sect_xd_01", name: "血刀·血刀弟子", category: "sect", rarity: "white", unlock: { sect: "xuedao", contribution: 0 }, effects: {} },
    { id: "title_sect_xd_02", name: "血刀·血煞弟子", category: "sect", rarity: "green", unlock: { sect: "xuedao", contribution: 550 }, effects: { attack: 12, lifesteal: 2 } },
    { id: "title_sect_xd_03", name: "血刀·血魔使", category: "sect", rarity: "blue", unlock: { sect: "xuedao", contribution: 2400 }, effects: { attack: 35, lifesteal: 4 } },
    { id: "title_sect_xd_04", name: "血刀·副门主", category: "sect", rarity: "purple", unlock: { sect: "xuedao", contribution: 6000 }, effects: { attack: 70, lifesteal: 5 } },
    { id: "title_sect_xd_05", name: "血刀·血刀老祖", category: "sect", rarity: "orange", unlock: { sect: "xuedao", contribution: 10000 }, effects: { attack: 100, lifesteal: 8 } },
    // 玉女阁
    { id: "title_sect_yn_01", name: "玉女·玉女弟子", category: "sect", rarity: "white", unlock: { sect: "yunv", contribution: 0 }, effects: {} },
    { id: "title_sect_yn_02", name: "玉女·花间使", category: "sect", rarity: "green", unlock: { sect: "yunv", contribution: 500 }, effects: { dodge: 5, maleDamageBonus: 5 } },
    { id: "title_sect_yn_03", name: "玉女·素心使", category: "sect", rarity: "blue", unlock: { sect: "yunv", contribution: 2300 }, effects: { attack: 25, dodge: 8, maleDamageBonus: 8 } },
    { id: "title_sect_yn_04", name: "玉女·阁主候选", category: "sect", rarity: "purple", unlock: { sect: "yunv", contribution: 5800 }, effects: { attack: 45, dodge: 12, maleDamageBonus: 12 } },
    { id: "title_sect_yn_05", name: "玉女·阁主", category: "sect", rarity: "orange", unlock: { sect: "yunv", contribution: 10000 }, effects: { attack: 60, dodge: 15, maleDamageBonus: 15 } },
    // 逍遥派
    { id: "title_sect_xy_01", name: "逍遥·记名弟子", category: "sect", rarity: "white", unlock: { sect: "xiaoyao", contribution: 0 }, effects: {} },
    { id: "title_sect_xy_02", name: "逍遥·入室弟子", category: "sect", rarity: "green", unlock: { sect: "xiaoyao", contribution: 600 }, effects: { mpRegen: 5, absorbRatio: 2 } },
    { id: "title_sect_xy_03", name: "逍遥·真传弟子", category: "sect", rarity: "blue", unlock: { sect: "xiaoyao", contribution: 2500 }, effects: { allStat: 2, mpRegen: 8, absorbRatio: 3 } },
    { id: "title_sect_xy_04", name: "逍遥·长老", category: "sect", rarity: "purple", unlock: { sect: "xiaoyao", contribution: 6500 }, effects: { allStat: 4, mpRegen: 12, absorbRatio: 4 } },
    { id: "title_sect_xy_05", name: "逍遥·掌门", category: "sect", rarity: "orange", unlock: { sect: "xiaoyao", contribution: 10000 }, effects: { allStat: 6, mpRegen: 15, absorbRatio: 5 } },
    // 奇遇·传说称号
    { id: "title_special_02", name: "厨神", category: "special", rarity: "blue", unlock: { cookAllRecipes: true }, effects: { foodEffectBonus: 20 } },
    { id: "title_special_03", name: "富甲一方", category: "special", rarity: "green", unlock: { silver: 500000 }, effects: { silverDrop: 5 } },
    { id: "title_special_04", name: "情圣", category: "special", rarity: "purple", unlock: { favorCount: { gender: "opposite", level: 4, count: 3 } }, effects: { oppositeGenderDamage: 8 } },
    { id: "title_special_05", name: "天选之人", category: "special", rarity: "red", unlock: { luck: 100 }, effects: { eventRate: 20, luck: 5 } },
    { id: "title_special_06", name: "暴走英雄", category: "special", rarity: "red", unlock: { mainQuestDone: true, reborn: 3 }, effects: { allStat: 10, allSkillDamage: 10 } },
    // 隐藏成就相关称号
    { id: "title_secret_02", name: "狠人", category: "secret", rarity: "green", unlock: { secretId: "secret_03" }, effects: {} },
    { id: "title_secret_03", name: "酒仙", category: "secret", rarity: "blue", unlock: { secretId: "secret_05" }, effects: { permanentWineBuff: true } },
    { id: "title_secret_04", name: "屠龙勇士", category: "secret", rarity: "red", unlock: { secretId: "secret_06" }, effects: { dragonDamage: 20 } },
    { id: "title_secret_05", name: "打工皇帝", category: "secret", rarity: "purple", unlock: { secretId: "secret_07" }, effects: { dailyRewardBonus: 10 } },
    { id: "title_secret_06", name: "天选之人", category: "secret", rarity: "red", unlock: { secretId: "secret_08" }, effects: { eventRate: 20, luck: 5 } },
    { id: "title_secret_07", name: "非酋之王", category: "secret", rarity: "blue", unlock: { secretId: "secret_09" }, effects: { luck: 3 } },
    { id: "title_secret_08", name: "虾米宗师", category: "secret", rarity: "green", unlock: { secretId: "secret_01" }, effects: {} },
    { id: "title_secret_09", name: "一贫如洗", category: "secret", rarity: "white", unlock: { secretId: "secret_02" }, effects: { luck: 1 } },
    { id: "title_secret_10", name: "偷窥狂", category: "secret", rarity: "white", unlock: { secretId: "secret_04" }, effects: {} }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TitlesData;
}