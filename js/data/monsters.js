// ==================== 怪物与掉落数据 ====================
const MonstersData = {
  monsters: [
    { id: "mob_wolf", name: "野狼", type: "normal", levelRange: [1,10], baseHp: 80, baseAttack: 25, baseDefense: 5, exp: 30, silver: 20, skills: ["skill_wild_bite"], dropTable: "drop_wolf" },
    { id: "mob_bandit_sword", name: "威虎山刀手", type: "normal", levelRange: [14,16], baseHp: 120, baseAttack: 45, baseDefense: 25, exp: 60, silver: 45, skills: ["skill_heavy_slash"], dropTable: "drop_bandit" },
    { id: "mob_bandit_elite", name: "威虎山小头目", type: "elite", level: 16, baseHp: 300, baseAttack: 70, baseDefense: 40, exp: 180, silver: 150, skills: ["skill_heavy_slash"], dropTable: "drop_bandit_elite" },
    { id: "boss_weihu", name: "威虎山大王", type: "boss", level: 15, hp: 3200, attack: 225, defense: 95, hit: 81, dodge: 10, skills: ["skill_frenzy_slash", "skill_summon_minion", "skill_desperation"], dropTable: "drop_boss_weihu" },
    { id: "mob_cultist_fist", name: "哈拉奥拳士", type: "normal", levelRange: [38,40], baseHp: 300, baseAttack: 150, baseDefense: 65, exp: 180, silver: 120, skills: ["skill_frenzy_strike","skill_blood_drain"], dropTable: "drop_cultist" },
    { id: "mob_cultist_elite_left", name: "左护法", type: "elite", level: 40, hp: 2200, attack: 210, defense: 100, hit: 62, dodge: 16, skills: ["skill_blood_shield"], dropTable: "drop_cultist_elite" },
    { id: "boss_hala", name: "哈拉奥教主", type: "boss", level: 40, hp: 5200, attack: 350, defense: 170, hit: 82, dodge: 11, skills: ["skill_blood_blast", "skill_blood_suck", "skill_summon_slave", "skill_blood_possess"], dropTable: "drop_boss_hala" },
    { id: "boss_heifeng", name: "黑风寨大当家", type: "worldboss", level: 60, hp: 18000, attack: 900, defense: 450, hit: 85, dodge: 12, skills: ["skill_frenzy_roar", "skill_armor_break", "skill_bloodthirsty"], dropTable: "drop_boss_heifeng" },
    { id: "boss_qinglong", name: "青龙", type: "worldboss", level: 80, hp: 120000, attack: 1200, defense: 600, hit: 90, dodge: 15, skills: ["skill_dragon_might", "skill_tail_swing", "skill_rain_call", "skill_soul_awaken", "skill_desperation_breath"], dropTable: "drop_boss_qinglong" },
    { id: "mob_bandit", name: "流氓", type: "normal", levelRange: [2,6], baseHp: 100, baseAttack: 35, baseDefense: 8, exp: 40, silver: 30, skills: ["skill_quick_strike"], dropTable: "drop_bandit" },
    { id: "mob_cultist_blade", name: "哈拉奥刀卫", type: "normal", levelRange: [38,40], baseHp: 320, baseAttack: 160, baseDefense: 70, exp: 190, silver: 130, skills: ["skill_armor_shatter","skill_whirlwind"], dropTable: "drop_cultist" },
    { id: "mob_cave", name: "洞中凶兽", type: "elite", level: 20, baseHp: 600, baseAttack: 80, baseDefense: 50, exp: 250, silver: 200, skills: ["skill_devastating_blow","skill_shield_bash"], dropTable: "drop_cave" },
    { id: "mob_xuedao_guard", name: "血刀门守卫", type: "normal", levelRange: [20,25], baseHp: 350, baseAttack: 90, baseDefense: 45, exp: 100, silver: 70, skills: ["skill_power_strike","skill_shield_bash"], dropTable: "drop_bandit" },
    { id: "mob_maskman", name: "蒙面人", type: "normal", levelRange: [30,35], baseHp: 500, baseAttack: 120, baseDefense: 60, exp: 150, silver: 100, skills: ["skill_heavy_slash","skill_power_strike"], dropTable: "drop_bandit" },
    { id: "mob_challenger", name: "挑衅者", type: "normal", levelRange: [30,35], baseHp: 520, baseAttack: 125, baseDefense: 55, exp: 150, silver: 100, skills: ["skill_power_strike","skill_defensive_stance"], dropTable: "drop_bandit" },
    { id: "mob_snow_wolf", name: "雪原狼", type: "normal", levelRange: [35,40], baseHp: 600, baseAttack: 140, baseDefense: 70, exp: 170, silver: 120, skills: ["skill_wild_bite","skill_frenzy_strike"], dropTable: "drop_wolf" },
    { id: "mob_invader", name: "入侵刀客", type: "normal", levelRange: [35,40], baseHp: 620, baseAttack: 145, baseDefense: 65, exp: 170, silver: 120, skills: ["skill_power_strike","skill_armor_shatter"], dropTable: "drop_bandit" },
    { id: "mob_flower_thief", name: "采花贼", type: "normal", levelRange: [30,35], baseHp: 480, baseAttack: 110, baseDefense: 50, exp: 140, silver: 90, skills: ["skill_quick_strike","skill_poison_spit"], dropTable: "drop_bandit" },
    { id: "mob_jade_bee", name: "玉蜂", type: "normal", levelRange: [25,30], baseHp: 250, baseAttack: 70, baseDefense: 30, exp: 80, silver: 50, skills: ["skill_poison_spit","skill_quick_strike"], dropTable: "drop_jade_bee" },
    { id: "mob_cultist_elite_right", name: "右护法", type: "elite", level: 40, hp: 2000, attack: 225, defense: 85, hit: 68, dodge: 18, skills: ["skill_blood_blade"], dropTable: "drop_cultist_elite" },
    { id: "mob_cultist_fanatic", name: "狂信徒", type: "normal", levelRange: [41,42], baseHp: 1100, baseAttack: 190, baseDefense: 75, exp: 200, silver: 140, skills: ["skill_frenzy_strike","skill_blood_drain"], dropTable: "drop_cultist" },
    { id: "mob_cultist_summoner", name: "唤魔祭司", type: "normal", level: 42, baseHp: 1000, baseAttack: 170, baseDefense: 65, exp: 210, silver: 150, skills: ["skill_summon_imp"], dropTable: "drop_cultist" },
    { id: "mob_hala_imp", name: "哈拉奥小鬼", type: "normal", level: 40, hp: 500, attack: 120, defense: 40, exp: 80, silver: 50, skills: ["skill_quick_strike"], dropTable: null },
    // ===== 新增怪物（进化链系统）=====
    // Wolf 家族
    { id: "mob_frost_wolf", name: "冰霜巨狼", type: "normal", levelRange: [50,55], baseHp: 1800, baseAttack: 260, baseDefense: 130, exp: 350, silver: 250, skills: ["skill_wild_bite","skill_frenzy_strike"], dropTable: "drop_wolf" },
    // Bandit 家族
    { id: "mob_bandit_elder", name: "山贼头目", type: "elite", level: 18, hp: 800, attack: 100, defense: 55, hit: 70, dodge: 12, skills: ["skill_power_strike","skill_defensive_stance"], dropTable: "drop_bandit_elite" },
    { id: "mob_robber", name: "劫匪", type: "normal", levelRange: [22,28], baseHp: 450, baseAttack: 100, baseDefense: 50, exp: 120, silver: 85, skills: ["skill_heavy_slash","skill_quick_strike"], dropTable: "drop_bandit" },
    // Cultist 家族
    { id: "mob_cultist_acolyte", name: "哈拉奥信徒", type: "normal", levelRange: [30,35], baseHp: 550, baseAttack: 130, baseDefense: 55, exp: 160, silver: 110, skills: ["skill_blood_drain"], dropTable: "drop_cultist" },
    { id: "mob_blood_priest", name: "血祭司", type: "elite", level: 48, hp: 2800, attack: 280, defense: 140, hit: 75, dodge: 20, skills: ["skill_blood_blast","skill_blood_shield","skill_summon_imp"], dropTable: "drop_cultist_elite" },
    // Beast 家族
    { id: "mob_stone_beast", name: "石魔", type: "normal", levelRange: [28,32], baseHp: 800, baseAttack: 100, baseDefense: 90, exp: 180, silver: 130, skills: ["skill_defensive_stance","skill_shield_bash"], dropTable: "drop_cave" },
    { id: "mob_lava_beast", name: "熔岩巨兽", type: "normal", levelRange: [45,50], baseHp: 2000, baseAttack: 250, baseDefense: 180, exp: 320, silver: 240, skills: ["skill_devastating_blow","skill_frenzy_strike"], dropTable: "drop_cave" },
    { id: "mob_ancient_guardian", name: "远古守护者", type: "elite", level: 58, hp: 5000, attack: 400, defense: 280, hit: 80, dodge: 10, skills: ["skill_devastating_blow","skill_armor_shatter","skill_death_mark"], dropTable: "drop_cave" },
    // Undead 家族
    { id: "mob_skeleton", name: "骷髅兵", type: "normal", levelRange: [10,15], baseHp: 200, baseAttack: 55, baseDefense: 20, exp: 70, silver: 45, skills: ["skill_quick_strike"], dropTable: "drop_bandit" },
    { id: "mob_undead_swordsman", name: "亡灵剑士", type: "normal", levelRange: [20,25], baseHp: 400, baseAttack: 110, baseDefense: 55, exp: 130, silver: 90, skills: ["skill_heavy_slash","skill_power_strike"], dropTable: "drop_bandit" },
    { id: "mob_necromancer", name: "死灵法师", type: "normal", levelRange: [30,35], baseHp: 350, baseAttack: 140, baseDefense: 40, exp: 170, silver: 120, skills: ["skill_summon_ally","skill_poison_spit"], dropTable: "drop_cultist" },
    { id: "mob_lich", name: "巫妖", type: "elite", level: 45, hp: 2600, attack: 270, defense: 130, hit: 78, dodge: 18, skills: ["skill_soul_rend","skill_blood_drain","skill_death_mark"], dropTable: "drop_cultist_elite" },
    // Elemental 家族
    { id: "mob_fire_spirit", name: "火精", type: "normal", levelRange: [15,20], baseHp: 280, baseAttack: 85, baseDefense: 35, exp: 90, silver: 60, skills: ["skill_frenzy_strike"], dropTable: "drop_jade_bee" },
    { id: "mob_ice_spirit", name: "冰灵", type: "normal", levelRange: [25,30], baseHp: 350, baseAttack: 120, baseDefense: 55, exp: 140, silver: 95, skills: ["skill_shield_bash","skill_defensive_stance"], dropTable: "drop_jade_bee" },
    { id: "mob_thunder_spirit", name: "雷魂", type: "normal", levelRange: [35,40], baseHp: 500, baseAttack: 180, baseDefense: 60, exp: 200, silver: 140, skills: ["skill_whirlwind","skill_power_strike"], dropTable: "drop_jade_bee" },
    { id: "mob_wind_walker", name: "风行者", type: "elite", level: 48, hp: 2200, attack: 300, defense: 120, hit: 90, dodge: 35, skills: ["skill_devastating_blow","skill_quick_strike"], dropTable: "drop_cultist_elite" },
    // Dragon 家族
    { id: "mob_wyrmling", name: "幼龙", type: "elite", level: 50, hp: 3500, attack: 350, defense: 200, hit: 82, dodge: 15, skills: ["skill_dragon_might","skill_tail_swing"], dropTable: "drop_cultist_elite" },
    { id: "mob_adult_dragon", name: "成年龙", type: "elite", level: 62, hp: 6000, attack: 500, defense: 300, hit: 86, dodge: 18, skills: ["skill_dragon_might","skill_tail_swing","skill_rain_call"], dropTable: "drop_cultist_elite" },
    { id: "mob_ancient_dragon", name: "远古龙", type: "boss", level: 72, hp: 9000, attack: 650, defense: 400, hit: 90, dodge: 22, skills: ["skill_dragon_might","skill_tail_swing","skill_soul_awaken","skill_desperation_breath"], dropTable: "drop_boss_heifeng" },
    // Assassin 家族
    { id: "mob_assassin", name: "刺客", type: "normal", levelRange: [20,25], baseHp: 300, baseAttack: 130, baseDefense: 30, exp: 130, silver: 90, skills: ["skill_quick_strike","skill_poison_spit"], dropTable: "drop_bandit" },
    { id: "mob_shadow_blade", name: "影刃", type: "normal", levelRange: [30,35], baseHp: 400, baseAttack: 180, baseDefense: 45, exp: 180, silver: 130, skills: ["skill_power_strike","skill_death_mark"], dropTable: "drop_bandit" },
    { id: "mob_shadow_master", name: "暗影大师", type: "elite", level: 43, hp: 2000, attack: 290, defense: 100, hit: 92, dodge: 40, skills: ["skill_soul_rend","skill_death_mark","skill_armor_shatter"], dropTable: "drop_cultist_elite" },
    // Guard 家族
    { id: "mob_patrol_guard", name: "巡逻守卫", type: "normal", levelRange: [10,15], baseHp: 250, baseAttack: 50, baseDefense: 40, exp: 65, silver: 40, skills: ["skill_shield_bash"], dropTable: "drop_bandit" },
    { id: "mob_elite_guard", name: "精英护卫", type: "normal", levelRange: [25,30], baseHp: 600, baseAttack: 115, baseDefense: 80, exp: 150, silver: 100, skills: ["skill_defensive_stance","skill_shield_bash"], dropTable: "drop_bandit" },
    { id: "mob_imperial_guard", name: "禁军统领", type: "elite", level: 42, hp: 2400, attack: 260, defense: 180, hit: 80, dodge: 15, skills: ["skill_power_strike","skill_defensive_stance","skill_armor_shatter"], dropTable: "drop_cultist_elite" },
    // Nature 家族
    { id: "mob_viper", name: "毒蛇", type: "normal", levelRange: [5,10], baseHp: 120, baseAttack: 40, baseDefense: 10, exp: 40, silver: 25, skills: ["skill_poison_spit"], dropTable: "drop_wolf" },
    { id: "mob_giant_python", name: "巨蟒", type: "normal", levelRange: [15,20], baseHp: 350, baseAttack: 80, baseDefense: 35, exp: 100, silver: 65, skills: ["skill_wild_bite","skill_poison_spit"], dropTable: "drop_wolf" },
    { id: "mob_treant", name: "树精", type: "normal", levelRange: [25,30], baseHp: 700, baseAttack: 100, baseDefense: 90, exp: 150, silver: 100, skills: ["skill_defensive_stance","skill_shield_bash"], dropTable: "drop_cave" },
    { id: "mob_forest_guardian", name: "森林守护者", type: "elite", level: 42, hp: 2500, attack: 240, defense: 200, hit: 78, dodge: 15, skills: ["skill_devastating_blow","skill_rain_call","skill_death_mark"], dropTable: "drop_cultist_elite" },
    // Wilds 家族
    { id: "mob_boar", name: "野猪", type: "normal", levelRange: [8,12], baseHp: 180, baseAttack: 45, baseDefense: 25, exp: 50, silver: 35, skills: ["skill_wild_bite"], dropTable: "drop_wolf" },
    { id: "mob_bear", name: "黑熊", type: "normal", levelRange: [18,22], baseHp: 500, baseAttack: 95, baseDefense: 55, exp: 110, silver: 75, skills: ["skill_wild_bite","skill_frenzy_strike"], dropTable: "drop_wolf" },
    { id: "mob_tiger", name: "猛虎", type: "normal", levelRange: [28,32], baseHp: 650, baseAttack: 150, baseDefense: 65, exp: 170, silver: 120, skills: ["skill_wild_bite","skill_power_strike"], dropTable: "drop_wolf" },
    { id: "mob_griffon", name: "狮鹫", type: "elite", level: 42, hp: 2000, attack: 300, defense: 130, hit: 85, dodge: 28, skills: ["skill_devastating_blow","skill_whirlwind"], dropTable: "drop_cultist_elite" },
    // Special 家族
    { id: "mob_wandering_swordsman", name: "流浪武士", type: "normal", levelRange: [15,20], baseHp: 320, baseAttack: 80, baseDefense: 40, exp: 95, silver: 65, skills: ["skill_heavy_slash"], dropTable: "drop_bandit" },
    { id: "mob_bounty_hunter", name: "赏金猎人", type: "normal", levelRange: [30,35], baseHp: 520, baseAttack: 145, baseDefense: 60, exp: 175, silver: 125, skills: ["skill_power_strike","skill_death_mark"], dropTable: "drop_bandit" },
    { id: "mob_jianghu_hero", name: "江湖豪侠", type: "elite", level: 48, hp: 3000, attack: 330, defense: 180, hit: 88, dodge: 25, skills: ["skill_devastating_blow","skill_soul_rend","skill_defensive_stance"], dropTable: "drop_cultist_elite" },
    { id: "boss_fengmo", name: "封魔殿主", type: "boss", level: 60, hp: 8000, attack: 600, defense: 350, hit: 85, dodge: 14, skills: ["skill_soul_rend","skill_armor_shatter","skill_summon_minion","skill_desperation"], dropTable: "drop_boss_heifeng" },
    // 主线Boss NPC（main_050-052）
    { id: "npc_stop_monk", name: "止步僧", type: "boss", level: 450, hp: 25000, attack: 1100, defense: 600, hit: 88, dodge: 20, skills: ["skill_soul_rend","skill_defensive_stance","skill_death_mark"], dropTable: "drop_boss_heifeng" },
    { id: "npc_devour_taoist", name: "噬灵道人", type: "boss", level: 470, hp: 28000, attack: 1200, defense: 650, hit: 90, dodge: 22, skills: ["skill_blood_drain","skill_soul_rend","skill_summon_imp"], dropTable: "drop_boss_heifeng" },
    { id: "npc_fear_elder", name: "惧天老", type: "boss", level: 485, hp: 32000, attack: 1350, defense: 700, hit: 92, dodge: 18, skills: ["skill_devastating_blow","skill_armor_shatter","skill_death_mark","skill_desperation"], dropTable: "drop_boss_heifeng" },
    // Lv.62-72 怪物空白填充
    { id: "mob_storm_elemental", name: "风暴元素", type: "normal", levelRange: [63,68], baseHp: 3000, baseAttack: 380, baseDefense: 200, exp: 500, silver: 350, skills: ["skill_whirlwind","skill_power_strike"], dropTable: "drop_cultist" },
    { id: "mob_abyssal_knight", name: "深渊骑士", type: "normal", levelRange: [65,70], baseHp: 3500, baseAttack: 420, baseDefense: 250, exp: 550, silver: 400, skills: ["skill_devastating_blow","skill_shield_bash"], dropTable: "drop_cultist" },
    { id: "mob_void_walker", name: "虚空行者", type: "normal", levelRange: [67,72], baseHp: 2800, baseAttack: 450, baseDefense: 180, exp: 580, silver: 380, skills: ["skill_soul_rend","skill_death_mark"], dropTable: "drop_cultist" },
    { id: "mob_elder_dragonkin", name: "龙裔长老", type: "elite", level: 70, hp: 7000, attack: 550, defense: 350, hit: 88, dodge: 20, skills: ["skill_dragon_might","skill_tail_swing","skill_rain_call"], dropTable: "drop_cultist_elite" },
    { id: "mob_jianghu_veteran", name: "江湖老手", type: "normal", levelRange: [73,120], baseHp: 2500, baseAttack: 350, baseDefense: 180, exp: 400, silver: 300, skills: ["skill_power_strike","skill_defensive_stance"], dropTable: "drop_cultist" },
    { id: "mob_sword_master", name: "剑术大师", type: "normal", levelRange: [100,160], baseHp: 3500, baseAttack: 450, baseDefense: 220, exp: 550, silver: 400, skills: ["skill_heavy_slash","skill_soul_rend"], dropTable: "drop_cultist" },
    { id: "mob_hermit_master", name: "隐世高手", type: "normal", levelRange: [150,220], baseHp: 5000, baseAttack: 580, baseDefense: 280, exp: 700, silver: 500, skills: ["skill_devastating_blow","skill_armor_shatter"], dropTable: "drop_cultist" },
    { id: "mob_ancient_warrior", name: "上古战魂", type: "normal", levelRange: [200,300], baseHp: 7000, baseAttack: 720, baseDefense: 350, exp: 900, silver: 600, skills: ["skill_soul_rend","skill_death_mark","skill_frenzy_strike"], dropTable: "drop_cultist" },
    { id: "mob_celestial_guard", name: "天梯守卫", type: "elite", levelRange: [280,380], baseHp: 12000, baseAttack: 900, baseDefense: 450, exp: 1200, silver: 800, skills: ["skill_devastating_blow","skill_dragon_might","skill_tail_swing"], dropTable: "drop_cultist_elite" },
    { id: "mob_ascended_one", name: "飞升者残影", type: "elite", levelRange: [350,500], baseHp: 18000, baseAttack: 1100, baseDefense: 550, exp: 1600, silver: 1000, skills: ["skill_soul_rend","skill_death_mark","skill_desperation_breath","skill_dragon_might"], dropTable: "drop_boss_heifeng" }
  ],

  // 怪物通用技能池（按等级分4档）
  monsterTricks: [
    { id: "skill_heavy_slash", name: "重斩", type: "active", damageMultiplier: 1.3, cooldown: 3 },
    { id: "skill_wild_bite", name: "野性撕咬", type: "active", damageMultiplier: 1.2, cooldown: 2 },
    { id: "skill_defensive_stance", name: "防御姿态", type: "active", damageMultiplier: 0.3, cooldown: 5 },
    { id: "skill_quick_strike", name: "快速突刺", type: "active", damageMultiplier: 0.8, cooldown: 1 },
    { id: "skill_power_strike", name: "奋力一击", type: "active", damageMultiplier: 1.6, cooldown: 4 },
    { id: "skill_poison_spit", name: "毒液喷射", type: "active", damageMultiplier: 0.6, cooldown: 3 },
    { id: "skill_summon_ally", name: "召唤帮手", type: "active", damageMultiplier: 0.0, cooldown: 8 },
    { id: "skill_shield_bash", name: "盾击", type: "active", damageMultiplier: 1.1, cooldown: 3 },
    { id: "skill_frenzy_strike", name: "狂暴打击", type: "active", damageMultiplier: 2.0, cooldown: 5 },
    { id: "skill_blood_drain", name: "嗜血汲取", type: "active", damageMultiplier: 1.2, cooldown: 4 },
    { id: "skill_armor_shatter", name: "碎甲", type: "active", damageMultiplier: 1.3, cooldown: 4 },
    { id: "skill_whirlwind", name: "旋风斩", type: "active", damageMultiplier: 0.9, cooldown: 3 },
    { id: "skill_devastating_blow", name: "毁灭一击", type: "active", damageMultiplier: 2.5, cooldown: 6 },
    { id: "skill_soul_rend", name: "裂魂", type: "active", damageMultiplier: 1.8, cooldown: 5 },
    { id: "skill_death_mark", name: "死亡标记", type: "active", damageMultiplier: 1.0, cooldown: 8 },
    { id: "skill_frenzy_slash", name: "狂暴连斩", type: "active", damageMultiplier: 1.5, cooldown: 4 },
    { id: "skill_summon_minion", name: "召唤小弟", type: "active", damageMultiplier: 0.0, cooldown: 8 },
    { id: "skill_desperation", name: "困兽之斗", type: "active", damageMultiplier: 2.2, cooldown: 6 },
    { id: "skill_blood_shield", name: "血之盾", type: "active", damageMultiplier: 0.0, cooldown: 6 },
    { id: "skill_blood_blade", name: "血刃", type: "active", damageMultiplier: 1.4, cooldown: 3 },
    { id: "skill_blood_blast", name: "血爆", type: "active", damageMultiplier: 2.0, cooldown: 5 },
    { id: "skill_blood_suck", name: "嗜血术", type: "active", damageMultiplier: 1.3, cooldown: 4 },
    { id: "skill_summon_slave", name: "召唤血奴", type: "active", damageMultiplier: 0.0, cooldown: 8 },
    { id: "skill_blood_possess", name: "血灵附体", type: "active", damageMultiplier: 0.0, cooldown: 10 },
    { id: "skill_summon_imp", name: "召唤小鬼", type: "active", damageMultiplier: 0.0, cooldown: 7 },
    { id: "skill_frenzy_roar", name: "狂暴怒吼", type: "active", damageMultiplier: 1.8, cooldown: 5 },
    { id: "skill_armor_break", name: "碎甲击", type: "active", damageMultiplier: 1.5, cooldown: 4 },
    { id: "skill_bloodthirsty", name: "嗜血狂暴", type: "active", damageMultiplier: 2.3, cooldown: 6 },
    { id: "skill_dragon_might", name: "龙威", type: "active", damageMultiplier: 1.5, cooldown: 3 },
    { id: "skill_tail_swing", name: "神龙摆尾", type: "active", damageMultiplier: 1.8, cooldown: 4 },
    { id: "skill_rain_call", name: "唤雨", type: "active", damageMultiplier: 0.0, cooldown: 5 },
    { id: "skill_soul_awaken", name: "龙魂觉醒", type: "active", damageMultiplier: 0.0, cooldown: 8 },
    { id: "skill_desperation_breath", name: "绝息龙息", type: "active", damageMultiplier: 3.0, cooldown: 7 }
  ],

  dropTables: {
    drop_wolf: { 
      guaranteed: [ { id: "silver", min: 10, max: 30 }, { id: "potential", count: 25 } ], 
      probability: [
        { id: "mat_leather", prob: 30, min: 1, max: 1 }, { id: "mat_meat", prob: 25, min: 1, max: 1 },
        { id: "enhance_stone_low", prob: 12 }, { id: "potion_hp_s", prob: 8 }, { id: "mat_cold_iron", prob: 3 },
        { id: "gem_random_white", prob: 15 }, { id: "gem_random_green", prob: 8 }, { id: "gem_random_blue", prob: 3 },
        { id: "equip_white_random", prob: 20 }, { id: "skin_wolf_king", prob: 5 }
      ] 
    },
    drop_bandit: { 
      guaranteed: [ { id: "silver", min: 30, max: 50 }, { id: "potential", count: 30 } ], 
      probability: [
        { id: "potion_hp_s", prob: 15 }, { id: "mat_iron", prob: 20 }, { id: "enhance_stone_low", prob: 12 },
        { id: "mat_cloth", prob: 10 }, { id: "mat_blood_drop", prob: 5 },
        { id: "gem_random_white", prob: 18 }, { id: "gem_random_green", prob: 10 }, { id: "gem_random_blue", prob: 4 },
        { id: "equip_white_random", prob: 20 }
      ] 
    },
    drop_bandit_elite: { 
      guaranteed: [ { id: "silver", min: 100, max: 200 }, { id: "potential", count: 50 } ], 
      probability: [
        { id: "token_weihu_piece", prob: 100, min: 1, max: 2 }, { id: "enhance_stone_mid", prob: 20 }, { id: "mat_tiger_bone", prob: 15 },
        { id: "gem_random_blue", prob: 12 }, { id: "gem_random_purple", prob: 5 }, { id: "gem_box", prob: 20 },
        { id: "equip_white_random", prob: 30 }
      ] 
    },
    drop_boss_weihu: { 
      guaranteed: [ { id: "silver", min: 500, max: 800 }, { id: "token_weihu_piece", min: 2, max: 3 }, { id: "potential", count: 250 } ], 
      probability: [
        { id: "shard_bawang", prob: 1 }, { id: "enhance_stone_high", prob: 35 }, { id: "protect_scroll_low", prob: 15 },
        { id: "gem_random_purple", prob: 10 }, { id: "gem_box", prob: 30 }, { id: "equip_white_random", prob: 50 }
      ] 
    },
    drop_cultist: { 
      guaranteed: [ { id: "silver", min: 100, max: 180 }, { id: "potential", count: 60 } ], 
      probability: [
        { id: "potion_hp_m", prob: 10 }, { id: "potion_mp_m", prob: 10 }, { id: "mat_iron_refined", prob: 25 },
        { id: "enhance_stone_mid", prob: 18 }, { id: "item_skill_scroll", prob: 5 },
        { id: "gem_random_green", prob: 12 }, { id: "gem_random_blue", prob: 8 }, { id: "gem_random_purple", prob: 3 },
        { id: "equip_white_random", prob: 20 }
      ] 
    },
    drop_cultist_elite: { 
      guaranteed: [ { id: "token_hala_piece", min: 1, max: 2 } ], 
      probability: [
        { id: "enhance_stone_high", prob: 25 }, { id: "protect_scroll_low", prob: 10 },
        { id: "gem_random_blue", prob: 15 }, { id: "gem_random_purple", prob: 8 }, { id: "gem_box", prob: 25 },
        { id: "equip_white_random", prob: 30 }
      ] 
    },
    drop_boss_hala: { 
      guaranteed: [ { id: "silver", min: 1500, max: 2000 }, { id: "token_hala_piece", min: 3, max: 4 }, { id: "potential", count: 500 } ], 
      probability: [
        { id: "shard_xuemo", prob: 2 }, { id: "enhance_stone_super", prob: 50 }, { id: "protect_scroll_low", prob: 20 },
        { id: "mat_blood_drop", prob: 30, min: 2, max: 4 }, { id: "gem_random_purple", prob: 15 }, { id: "gem_box", prob: 40 },
        { id: "equip_white_random", prob: 60 }
      ] 
    },
    drop_cave: { 
      guaranteed: [ { id: "silver", min: 150, max: 250 }, { id: "potential", count: 60 } ], 
      probability: [
        { id: "equip_green_random", prob: 30 }, { id: "enhance_stone_mid", prob: 20 }, { id: "mat_tiger_bone", prob: 20 },
        { id: "gem_random_blue", prob: 15 }, { id: "gem_box", prob: 15 }, { id: "equip_white_random", prob: 20 }
      ] 
    },
    drop_jade_bee: { 
      guaranteed: [ { id: "silver", min: 40, max: 60 }, { id: "potential", count: 30 } ], 
      probability: [
        { id: "mat_jade_bee", prob: 50, min: 1, max: 2 }, { id: "enhance_stone_low", prob: 10 }, { id: "mat_silk_heaven", prob: 3 },
        { id: "gem_random_green", prob: 12 }, { id: "gem_random_blue", prob: 5 }, { id: "equip_white_random", prob: 20 }
      ] 
    },
    drop_boss_heifeng: {
      guaranteed: [ { id: "silver", min: 3000, max: 4000 }, { id: "potential", count: 600 } ],
      probability: [
        { id: "shard_choice", prob: 10 }, { id: "gold", count: 10, prob: 50 }, { id: "enhance_stone_super", prob: 50 },
        { id: "protect_scroll_high", prob: 15 }, { id: "mat_meteor", prob: 20, min: 1, max: 2 }, { id: "silver_bill", prob: 20 },
        { id: "gem_crit_rate", prob: 15, min: 1, max: 1 }, { id: "gem_lifesteal", prob: 15, min: 1, max: 1 }, { id: "gem_pierce", prob: 10, min: 1, max: 1 },
        { id: "gem_random_purple", prob: 20 }, { id: "gem_box", prob: 50 }, { id: "equip_white_random", prob: 70 }
      ]
    },
    drop_boss_qinglong: {
      guaranteed: [ { id: "silver", min: 5000, max: 8000 }, { id: "potential", count: 1200 } ],
      probability: [
        { id: "mat_dragon_scale", prob: 40, min: 1, max: 2 }, { id: "shard_choice", prob: 8 }, { id: "enhance_stone_top", prob: 80 },
        { id: "enhance_stone_god", prob: 100, min: 1, max: 2 }, { id: "protect_scroll_top", prob: 100, count: 1 }, { id: "gold", prob: 30, count: 5 },
        { id: "gem_random_purple", prob: 25 }, { id: "gem_box", prob: 60 }, { id: "equip_white_random", prob: 80 }
      ]
    }
  },

  bossQinglongStages: {
    baseHp: 120000, baseAttack: 1200, baseDefense: 600,
    stages: [
      { stage: 1, hpPercent: [100, 80], damageCapRatio: 0.08, minChallenges: 3, chest: { id: "chest_qinglong_1", rewards: [{ type: "equip", quality: ["blue","purple"] }, { type: "gold", count: 5 }] } },
      { stage: 2, hpPercent: [80, 60], damageCapRatio: 0.07, minChallenges: 3, chest: { id: "chest_qinglong_2", rewards: [{ type: "equip", quality: ["blue","purple"] }, { type: "gold", count: 5 }] } },
      { stage: 3, hpPercent: [60, 40], damageCapRatio: 0.06, minChallenges: 4, chest: { id: "chest_qinglong_3", rewards: [{ type: "equip", quality: ["purple"], legendProb: 15 }, { type: "gold", count: 10 }] } },
      { stage: 4, hpPercent: [40, 20], damageCapRatio: 0.05, minChallenges: 4, chest: { id: "chest_qinglong_4", rewards: [{ type: "equip", quality: ["purple","orange"] }, { type: "gold", count: 15 }, { itemId: "mat_dragon_scale", count: 1 }] } },
      { stage: 5, hpPercent: [20, 0], damageCapRatio: 0.04, minChallenges: 5, chest: { id: "chest_qinglong_5", rewards: [{ type: "equip", quality: ["orange"] }, { type: "gold", count: 30 }, { itemId: "mat_dragon_scale", count: 3 }, { title: "title_qinglong_conqueror" }] } }
    ],
    damageFalloffRatio: 0.3,
    skills: [
      { id: "skill_dragon_might", name: "龙威震慑", trigger: "battle_start", effect: "首回合玩家伤害-50%" },
      { id: "skill_tail_swing", name: "青龙摆尾·极", trigger: "cooldown_2", effect: "全体攻击力×1.5伤害，降低命中20%持续2回合" },
      { id: "skill_rain_call", name: "呼风唤雨", trigger: "hp_50", effect: "每回合回复2%最大生命，持续5回合" },
      { id: "skill_soul_awaken", name: "龙魂觉醒", trigger: "hp_25", effect: "攻击+60%，防御-40%" },
      { id: "skill_desperation_breath", name: "绝境龙息", trigger: "hp_10", once: true, effect: "对玩家造成最大生命30%固定伤害" }
    ],
    passives: [
      { id: "passive_dragon_scale", name: "龙鳞护体", effect: "每回合开始获得15%最大生命的护盾" },
      { id: "passive_dragon_majesty", name: "龙族威严", effect: "同一绝招重复使用伤害递减10%，最低降至50%" }
    ]
  },

  dungeonSweep: {
    weihu: { exp: 1200, silver: 800, potential: 150, tokenPieces: { itemId: "token_weihu_piece", min: 3, max: 5 }, extraDrops: [ { itemId: "wep_blue_weihu_15", prob: 25 }, { itemId: "arm_blue_weihu_15", prob: 20 }, { itemId: "equip_green_random", prob: 30 }, { itemId: "mat_tiger_bone", prob: 15 } ] },
    hala: { exp: 3800, silver: 2200, potential: 300, tokenPieces: { itemId: "token_hala_piece", min: 4, max: 6 }, extraDrops: [ { itemId: "wep_purple_hala_blade", prob: 15 }, { itemId: "arm_purple_hala_robe", prob: 15 }, { itemId: "equip_blue_random", prob: 30 }, { itemId: "mat_cold_iron", prob: 20 }, { itemId: "shard_xuemo", prob: 0.5 } ] }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MonstersData;
}