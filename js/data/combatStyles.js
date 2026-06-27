// ==================== 五行招式属性 & 战斗风格数据 ====================
const CombatStyles = {
  // 招式属性标记：刚(gang) / 柔(rou) / 毒(du) / 暗(an)
  // 克制关系：刚克柔(+20%伤害)、柔克毒(免疫debuff)、毒克刚(+1层中毒)、暗系无视反击
  skillAffinities: {
    // ===== 基础外功 =====
    basic_fist: 'gang',
    basic_sword: 'rou',
    basic_blade: 'gang',
    basic_staff: 'gang',
    basic_spear: 'gang',
    basic_dart: 'an',
    basic_internal: null,
    basic_lightfoot: null,

    // ===== 剑法(rou/柔为主) =====
    taiji_sword: 'rou',
    liangyi_sword: 'rou',
    qinglian_sword: 'rou',
    feixue_sword: 'rou',
    jinshe_sword: 'rou',
    liuxing_sword: 'rou',
    dugu_sword: 'rou',
    yunv_suxin_sword: 'rou',
    caihua_sword: 'rou',
    tangshi_sword: 'rou',

    // ===== 拳脚(gang/刚为主) =====
    xianglong_fist: 'gang',
    rulai_fist: 'gang',
    liumai_fist: 'gang',
    anran_fist: 'gang',
    tianshan_fist: 'gang',
    baihong_fist: 'gang',
    zhen_long_fist: 'gang',
    hanbing_fist: 'du',
    jiuyin_claw: 'du',
    xiami_fist: 'gang',

    // ===== 刀法(gang+du混合) =====
    xuemo_blade: 'du',
    xiuluo_blade: 'du',
    kuangfeng_blade: 'gang',
    shazhu_blade: 'gang',

    // ===== 棍法(gang/刚为主) =====
    dagou_staff: 'gang',
    fengmo_staff: 'gang',
    liumang_staff: 'gang',

    // ===== 枪法(gang/刚为主) =====
    bawang_spear: 'gang',
    bawang_staff: 'gang',

    // ===== 暗器(an/暗专属) =====
    tanzhi_dart: 'an',
    xiaoli_dart: 'an',
    toushi_dart: 'an',

    // ===== 鞭法(柔) =====
    nvwang_whip: 'rou',
    fuai_whip: 'rou',
    tiannv_whip: 'rou',

    // ===== 支线秘传 =====
    xiami_fist: 'gang',
    shazhu_blade: 'gang',
    liumang_staff: 'gang',
    caihua_sword: 'rou',
    toushi_dart: 'an',
    tangshi_sword: 'rou',
    nvwang_whip: 'rou',
    fuai_whip: 'rou',

    // ===== 内功/轻功无属性 =====
    literacy: null,
    caoshangfei_lightfoot: null
  },

  // 怪物属性倾向
  monsterAffinities: {
    // 野兽类 - 刚
    mob_wolf: 'gang',
    mob_snow_wolf: 'gang',
    mob_frost_wolf: 'gang',
    mob_boar: 'gang',
    mob_bear: 'gang',
    mob_tiger: 'gang',
    mob_viper: 'du',
    mob_giant_python: 'du',

    // 人类盗贼 - 刚或柔
    mob_bandit: 'gang',
    mob_bandit_sword: 'gang',
    mob_bandit_elder: 'gang',
    mob_robber: 'gang',
    mob_maskman: 'rou',
    mob_challenger: 'gang',
    mob_flower_thief: 'rou',
    mob_assassin: 'an',
    mob_shadow_blade: 'an',
    mob_shadow_master: 'an',
    mob_bounty_hunter: 'gang',
    mob_wandering_swordsman: 'rou',
    mob_jianghu_hero: 'rou',
    mob_jianghu_veteran: 'gang',
    mob_sword_master: 'rou',
    mob_hermit_master: 'rou',

    // 教派 - 毒
    mob_cultist_fist: 'du',
    mob_cultist_blade: 'du',
    mob_cultist_acolyte: 'du',
    mob_cultist_fanatic: 'du',
    mob_cultist_summoner: 'du',
    mob_blood_priest: 'du',

    // 元素 - 柔或毒
    mob_fire_spirit: 'gang',
    mob_ice_spirit: 'rou',
    mob_thunder_spirit: 'gang',
    mob_wind_walker: 'rou',
    mob_stone_beast: 'gang',
    mob_lava_beast: 'gang',

    // 亡灵 - 毒
    mob_skeleton: 'du',
    mob_undead_swordsman: 'du',
    mob_necromancer: 'du',
    mob_lich: 'du',

    // 龙族 - 刚
    mob_wyrmling: 'gang',
    mob_adult_dragon: 'gang',
    mob_ancient_dragon: 'gang',
    mob_elder_dragonkin: 'gang',

    // 守卫/其他
    mob_patrol_guard: 'gang',
    mob_elite_guard: 'gang',
    mob_imperial_guard: 'gang',
    mob_cave: 'gang',
    mob_ancient_guardian: 'gang',
    mob_forest_guardian: 'rou',
    mob_treant: 'rou',
    mob_griffon: 'gang',
    mob_jade_bee: 'du',
    mob_storm_elemental: 'gang',
    mob_abyssal_knight: 'du',
    mob_void_walker: 'du',
    mob_celestial_guard: 'gang',
    mob_ascended_one: 'gang',

    // Boss
    boss_weihu: 'gang',
    boss_hala: 'du',
    boss_heifeng: 'gang',
    boss_qinglong: 'gang',
    boss_fengmo: 'du',
    mob_ancient_dragon: 'gang',
    npc_stop_monk: 'rou',
    npc_devour_taoist: 'du',
    npc_fear_elder: 'gang',
    mob_cultist_elite_left: 'du',
    mob_cultist_elite_right: 'du',
  },

  // 克制伤害倍率
  counterMultiplier: 1.20,

  // 内力护体阈值
  mpShield: {
    highThreshold: 0.5,    // 内力 > 50% 获得减伤
    highReduction: 0.05,   // 5% 全局减伤
    lowThreshold: 0.2,     // 内力 < 20% 伤害降低
    lowPenalty: 0.20,      // 20% 伤害降低
  },

  // 连击破招
  comboBreak: {
    breakAttackReduction: 0.20,  // 敌人攻击力-20%
    breakDuration: 1,            // 持续1回合
    whiffDodgeReduction: 0.10,   // 自己闪避率-10%
    whiffDuration: 1,
  },

  // 轻功闪避反击强化
  lightfootCounter: {
    levelGapThreshold: 30,       // 轻功比敌方命中高30级以上
    extraDamagePercent: 0.30,    // 额外+30%反击伤害
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CombatStyles;
}