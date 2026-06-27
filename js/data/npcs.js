// ==================== NPC 数据 ====================
// 注：门派武学及部分散落武学的具体传授逻辑将结合任务/对话实现，
// 此处只标记 NPC 的交互功能类型，供后续事件系统查询。
// P2验证：所有NPC使用 `map` 字段关联地图，字段名与 maps.js 中的 `id` 对应。
// 代码中通过 `npc.map === mapId` 查找（GatherManager/SocialPage/JianghuPage），已一致。
const NpcsData = {
  npcs: [

    // ========== 沧逝镇 ==========
    {
      id: "qi_jiguang", name: "戚继光", map: "village_center",
      faction: "good", initialFavor: 20,
      interactions: ["weapon_choice","learn_basic"],
      gifts: { like: ["mat_iron","wep_white_sword_10"], hate: [] },
      combat: { hp: 1200, attack: 110, defense: 80, level: 15, exp: 200, silver: 150, hit: 75, dodge: 12, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "old_beggar", name: "老乞丐", map: "village_center",
      faction: "neutral", initialFavor: 0,
      interactions: ["beg","shop","learn_dagou"],
      gifts: { like: ["food_jiaohua","item_wine"], hate: [] },
      combat: { hp: 200, attack: 15, defense: 5, level: 5, exp: 20, silver: 10, hit: 50, dodge: 20, skills: [], dropTable: "drop_wolf" }
    },
    {
      id: "wang_tiejiang", name: "王铁匠", map: "village_center",
      faction: "neutral", initialFavor: 10,
      interactions: ["enhance","forge"],
      gifts: { like: ["item_wine","mat_iron_refined"], hate: [] },
      combat: { hp: 600, attack: 80, defense: 50, level: 12, exp: 130, silver: 100, hit: 68, dodge: 5, skills: [], dropTable: "drop_bandit" }
    },
    {
      id: "town_master", name: "沧逝黑衣人", map: "village_center",
      faction: "good", initialFavor: 20,
      interactions: ["learn_qimei"],
      gifts: { like: ["item_skill_scroll"], hate: [] },
      combat: { hp: 900, attack: 120, defense: 65, level: 17, exp: 250, silver: 160, hit: 76, dodge: 14, skills: ["trick_qm_qimeisao"], dropTable: "drop_bandit_elite" }
    },
    {
      id: "gu_yanwu", name: "顾炎武", map: "village_east",
      faction: "good", initialFavor: 20,
      interactions: ["learn_literacy"],
      gifts: { like: ["item_skill_scroll"], hate: [] },
      combat: { hp: 300, attack: 20, defense: 15, level: 8, exp: 50, silver: 30, hit: 55, dodge: 5, skills: [], dropTable: "drop_wolf" }
    },
    {
      id: "li_bai", name: "李白", map: "village_east",
      faction: "good", initialFavor: 30,
      interactions: ["learn_qinglian","wine_quest"],
      gifts: { like: ["item_wine","fish_crab"], hate: [] },
      combat: { hp: 800, attack: 140, defense: 45, level: 20, exp: 300, silver: 200, hit: 80, dodge: 25, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "he_xi", name: "赌场陈老头", map: "village_west",
      faction: "neutral", initialFavor: 10,
      interactions: ["shop"],
      gifts: { like: ["fish_carp","fish_crab"], hate: [] },
      combat: { hp: 250, attack: 20, defense: 12, level: 6, exp: 30, silver: 20, hit: 52, dodge: 8, skills: [], dropTable: "drop_wolf" }
    },
    {
      id: "monk_gambler", name: "赌和尚", map: "village_west",
      faction: "evil", initialFavor: 0,
      interactions: ["gamble"],
      gifts: { like: ["silver"], hate: [] },
      combat: { hp: 400, attack: 45, defense: 30, level: 9, exp: 80, silver: 60, hit: 60, dodge: 12, skills: [], dropTable: "drop_bandit" }
    },
    {
      id: "yan_xiaoqi", name: "燕大捕头", map: "village_south",
      faction: "good", initialFavor: 20,
      interactions: ["talk","quest"],
      gifts: { like: ["wep_white_sword_10","wep_white_blade_10","wep_white_staff_10"], hate: [] },
      combat: { hp: 700, attack: 90, defense: 60, level: 14, exp: 160, silver: 110, hit: 74, dodge: 13, skills: [], dropTable: "drop_bandit" }
    },
    // 无名破庙
    {
      id: "monk_pojie", name: "破戒僧", map: "broken_temple",
      faction: "evil", initialFavor: 0,
      interactions: ["learn_pojie"],
      combat: { hp: 1100, attack: 130, defense: 70, level: 18, exp: 300, silver: 200, skills: ["trick_pj_jiedaoduannian"], dropTable: "drop_bandit_elite" }
    },

    // ========== 沧岚府 ==========
    {
      id: "constable", name: "六扇门捕快", map: "shuntian_city",
      faction: "good", initialFavor: 15,
      interactions: ["talk","quest","learn_tianluo","daily_quest"],
      combat: { hp: 700, attack: 95, defense: 60, level: 15, exp: 180, silver: 120, hit: 75, dodge: 12, skills: [], dropTable: "drop_bandit" }
    },
    {
      id: "duan_shi", name: "段氏使者", map: "shuntian_city",
      faction: "good", initialFavor: 10,
      interactions: ["talk","quest"],
      combat: { hp: 650, attack: 85, defense: 55, level: 14, exp: 160, silver: 110, hit: 72, dodge: 14, skills: [], dropTable: "drop_bandit" }
    },
    {
      id: "retired_escort", name: "退役镖师", map: "shuntian_city",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_wuhu"],
      combat: { hp: 900, attack: 115, defense: 65, level: 20, exp: 350, silver: 200, skills: ["trick_wh_huxiao"], dropTable: "drop_bandit_elite" }
    },
    {
      id: "array_master", name: "阵法师", map: "shuntian_city",
      faction: "neutral", initialFavor: 5,
      interactions: ["learn_liuhe"],
      combat: { hp: 600, attack: 90, defense: 50, level: 16, exp: 200, silver: 130, skills: [], dropTable: "drop_bandit" }
    },
    {
      id: "li_xunhuan", name: "李寻欢", map: "shuntian_city",
      faction: "good", initialFavor: 10,
      interactions: ["learn_xiaoli"],
      combat: { hp: 750, attack: 120, defense: 40, level: 22, exp: 400, silver: 300, skills: ["trick_xl_feidaoshi"], dropTable: "drop_bandit_elite" }
    },
    {
      id: "injured_boxer", name: "受伤拳师", map: "shuntian_city",
      faction: "neutral", initialFavor: 0,
      interactions: ["heal_quest","learn_qishang"],
      combat: { hp: 300, attack: 50, defense: 20, level: 12, exp: 100, silver: 80, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 森罗剑宗 ==========
    {
      id: "menghua_avatar", name: "梦蝶化身", map: "senluo_valley",
      faction: "good", initialFavor: 20,
      interactions: ["learn_sword1","sect_leader"],
      combat: { hp: 2500, attack: 220, defense: 130, level: 35, exp: 800, silver: 500, skills: ["trick_by_baoyuzhen"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "yinyang_zi", name: "阴阳子", map: "senluo_valley",
      faction: "good", initialFavor: 15,
      interactions: ["learn_sword2","learn_taiji_internal"],
      combat: { hp: 2000, attack: 200, defense: 120, level: 32, exp: 700, silver: 400, skills: ["trick_ly_yinyangnizhuan"], dropTable: "drop_boss_hala" }
    },
    {
      id: "yanxing_elder", name: "雁行长老", map: "senluo_valley",
      faction: "good", initialFavor: 10,
      interactions: ["learn_yanxing"],
      combat: { hp: 1600, attack: 170, defense: 100, level: 28, exp: 500, silver: 350, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "sword_valley_guard", name: "剑谷守卫", map: "senluo_valley",
      faction: "good", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1200, attack: 150, defense: 80, level: 25, exp: 300, silver: 200, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 金刚佛门 ==========
    {
      id: "numu_buddha", name: "怒目佛", map: "jingang_temple",
      faction: "good", initialFavor: 20,
      interactions: ["learn_fist1","sect_leader"],
      combat: { hp: 2800, attack: 240, defense: 150, level: 38, exp: 900, silver: 600, skills: ["trick_rl_rulai"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "tiancan_zi", name: "天残子", map: "jingang_temple",
      faction: "good", initialFavor: 15,
      interactions: ["learn_fist2","learn_yijin"],
      combat: { hp: 2200, attack: 210, defense: 130, level: 34, exp: 750, silver: 450, skills: ["trick_tc_tianbengdilie"], dropTable: "drop_boss_hala" }
    },
    {
      id: "yiwei_master", name: "一苇渡师", map: "jingang_temple",
      faction: "good", initialFavor: 10,
      interactions: ["learn_yiwei"],
      combat: { hp: 1800, attack: 180, defense: 120, level: 30, exp: 550, silver: 380, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "temple_monk", name: "禅院棍僧", map: "jingang_temple",
      faction: "good", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1300, attack: 160, defense: 90, level: 26, exp: 320, silver: 220, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 血煞刀盟 ==========
    {
      id: "xuehun", name: "血魂", map: "xuesha_valley",
      faction: "evil", initialFavor: 15,
      interactions: ["learn_blade1","sect_leader"],
      combat: { hp: 2600, attack: 260, defense: 110, level: 36, exp: 850, silver: 550, skills: ["trick_xm_xuebao"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "daokuang", name: "刀狂", map: "xuesha_valley",
      faction: "evil", initialFavor: 10,
      interactions: ["learn_blade2","learn_shixue"],
      combat: { hp: 2100, attack: 230, defense: 100, level: 33, exp: 700, silver: 420, skills: ["trick_kf_juexizhan"], dropTable: "drop_boss_hala" }
    },
    {
      id: "xueying_walker", name: "血影行者", map: "xuesha_valley",
      faction: "evil", initialFavor: 8,
      interactions: ["learn_xueying"],
      combat: { hp: 1700, attack: 190, defense: 90, level: 29, exp: 520, silver: 350, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "blade_guard", name: "刀盟守卫", map: "xuesha_valley",
      faction: "evil", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1400, attack: 170, defense: 85, level: 27, exp: 340, silver: 230, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 霸王枪盟 ==========
    {
      id: "bawang_soul", name: "霸王魂", map: "bawang_camp",
      faction: "neutral", initialFavor: 20,
      interactions: ["learn_spear1","sect_leader"],
      combat: { hp: 2700, attack: 250, defense: 140, level: 37, exp: 880, silver: 580, skills: ["trick_bw_bawanghuimou"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "bawang_nian", name: "霸王念", map: "bawang_camp",
      faction: "neutral", initialFavor: 15,
      interactions: ["learn_spear2","learn_sihai"],
      combat: { hp: 2300, attack: 220, defense: 120, level: 34, exp: 720, silver: 460, skills: ["trick_bl_tianleiluo"], dropTable: "drop_boss_hala" }
    },
    {
      id: "babu_master", name: "八步赶蝉使", map: "bawang_camp",
      faction: "neutral", initialFavor: 10,
      interactions: ["learn_babu"],
      combat: { hp: 1900, attack: 200, defense: 110, level: 30, exp: 560, silver: 400, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "spear_instructor", name: "枪营教头", map: "bawang_camp",
      faction: "neutral", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1500, attack: 180, defense: 100, level: 28, exp: 360, silver: 250, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 封魔棍派 ==========
    {
      id: "fengmo_zi", name: "封魔子", map: "fengmo_yard",
      faction: "good", initialFavor: 20,
      interactions: ["learn_staff1","sect_leader"],
      combat: { hp: 2400, attack: 210, defense: 160, level: 35, exp: 820, silver: 520, skills: ["trick_lh_liuheguiyi"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "pojun", name: "破军", map: "fengmo_yard",
      faction: "good", initialFavor: 15,
      interactions: ["learn_staff2","learn_jiuyang"],
      combat: { hp: 2000, attack: 190, defense: 140, level: 32, exp: 680, silver: 440, skills: ["trick_fj_fanjiangdaohai"], dropTable: "drop_boss_hala" }
    },
    {
      id: "baibian_walker", name: "百变行者", map: "fengmo_yard",
      faction: "good", initialFavor: 10,
      interactions: ["learn_shenxing"],
      combat: { hp: 1700, attack: 170, defense: 120, level: 28, exp: 530, silver: 360, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "staff_yard_guard", name: "棍院守卫", map: "fengmo_yard",
      faction: "good", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1300, attack: 150, defense: 100, level: 26, exp: 310, silver: 210, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 阴雨连绵（暗器） ==========
    {
      id: "tang_aotian", name: "唐傲天", map: "yinyu_tower",
      faction: "evil", initialFavor: 15,
      interactions: ["learn_dart1","sect_leader"],
      combat: { hp: 2300, attack: 230, defense: 100, level: 36, exp: 800, silver: 500, skills: ["trick_by_baoyulihua"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "li_mochou", name: "李莫愁", map: "yinyu_tower",
      faction: "evil", initialFavor: 10,
      interactions: ["learn_dart2","learn_bingxin"],
      combat: { hp: 1900, attack: 200, defense: 90, level: 33, exp: 650, silver: 420, skills: ["trick_bp_bingpochuanxin"], dropTable: "drop_boss_hala" }
    },
    {
      id: "taxue_walker", name: "踏雪行者", map: "yinyu_tower",
      faction: "evil", initialFavor: 8,
      interactions: ["learn_taxue"],
      combat: { hp: 1600, attack: 180, defense: 80, level: 29, exp: 500, silver: 330, skills: [], dropTable: "drop_bandit_elite" }
    },
    {
      id: "yanyu_manager", name: "烟雨管事", map: "yinyu_tower",
      faction: "evil", initialFavor: 5,
      interactions: ["spar"],
      combat: { hp: 1400, attack: 160, defense: 85, level: 27, exp: 330, silver: 220, skills: [], dropTable: "drop_bandit" }
    },

    // ========== 江湖散落 NPC ==========
    {
      id: "dugu_qiubai", name: "独孤求败", map: "sword_cemetery",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_dugu","learn_lingbo"],
      combat: { hp: 3500, attack: 300, defense: 150, level: 50, exp: 1500, silver: 1000, skills: ["trick_dg_wanjiangguiyi"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "xiaoyao_zi", name: "逍遥子", map: "xiaoyao_valley",
      faction: "good", initialFavor: 10,
      interactions: ["learn_xiaoyaosword","learn_xiaoyaolightfoot","learn_beiming"],
      combat: { hp: 2800, attack: 250, defense: 130, level: 45, exp: 1200, silver: 800, skills: ["trick_xy_caidiezhuorenyi"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "xinghun", name: "星魂", map: "liuxing_cliff",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_liuxingsword","learn_feidie"],
      combat: { hp: 3000, attack: 280, defense: 120, level: 48, exp: 1300, silver: 900, skills: ["trick_lx_liuxinghudieluo"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "sweeping_monk", name: "扫地僧", map: "nameless_monastery",
      faction: "good", initialFavor: 30,
      interactions: ["learn_jingangchu","learn_longxiang"],
      combat: { hp: 4000, attack: 350, defense: 200, level: 55, exp: 2000, silver: 1200, skills: ["trick_jc_jingangchuluo"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "tianchi_weirdo", name: "天池怪侠", map: "snow_pool",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_liuxingfist"],
      combat: { hp: 2200, attack: 240, defense: 100, level: 40, exp: 1000, silver: 700, skills: ["trick_lx_liuxingyun"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "snow_valley_hermit", name: "雪谷隐者", map: "snow_valley",
      faction: "neutral", initialFavor: 5,
      interactions: ["learn_hanbing"],
      combat: { hp: 2400, attack: 220, defense: 140, level: 42, exp: 1100, silver: 750, skills: ["trick_hb_bingpozhang"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "north_veteran", name: "边塞老卒", map: "north_fortress",
      faction: "neutral", initialFavor: 5,
      interactions: ["learn_baji","learn_xuezhan"],
      combat: { hp: 2600, attack: 260, defense: 150, level: 45, exp: 1300, silver: 850, skills: ["trick_bj_baoqiang"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "starfire_elder", name: "星火老人", map: "starfire_forest",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_liaoyuan"],
      combat: { hp: 2000, attack: 210, defense: 110, level: 38, exp: 900, silver: 600, skills: ["trick_ly_fentianqiang"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "qingxu_daozhang", name: "清虚道长", map: "taiji_mountain",
      faction: "good", initialFavor: 20,
      interactions: ["learn_tiyun","spar"],
      combat: { hp: 2200, attack: 160, defense: 140, level: 28, exp: 600, silver: 400, skills: ["trick_tj_xianrenzhilu"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "taoist_hermit", name: "隐世道士", map: "taiji_mountain",
      faction: "good", initialFavor: 10,
      interactions: ["learn_bagua_spear","learn_tiangang"],
      combat: { hp: 2400, attack: 230, defense: 130, level: 44, exp: 1100, silver: 700, skills: ["trick_bg_huimaqiang"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "tianshan_tonglao", name: "天山童姥", map: "lingjiu_palace",
      faction: "evil", initialFavor: 0,
      interactions: ["learn_shengsi"],
      combat: { hp: 2800, attack: 280, defense: 160, level: 50, exp: 1500, silver: 1000, skills: ["trick_ss_shengsifu"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "judge_pen", name: "判官笔", map: "yanwang_temple",
      faction: "evil", initialFavor: 0,
      interactions: ["learn_yanwang"],
      combat: { hp: 3000, attack: 290, defense: 140, level: 52, exp: 1600, silver: 1100, skills: ["trick_yw_yanwangling"], dropTable: "drop_boss_hala", isBoss: false }
    },
    {
      id: "japanese_samurai", name: "东瀛武士", map: "east_sea",
      faction: "neutral", initialFavor: 0,
      interactions: ["learn_yidao"],
      combat: { hp: 3200, attack: 310, defense: 130, level: 55, exp: 1800, silver: 1200, skills: ["trick_yd_yidaoliangduan"], dropTable: "drop_boss_hala", isBoss: false }
    },
    { id: "hu_tufu", name: "胡屠夫", map: "village_west", faction: "neutral", initialFavor: 0, interactions: ["talk"], gifts: { like: ["item_wine"], hate: [] }, combat: { hp: 500, attack: 80, defense: 40, level: 10, exp: 100, silver: 80 } },
    { id: "tong_xiangyu", name: "林鱼香", map: "village_center", faction: "neutral", initialFavor: 20, interactions: ["talk","shop"], gifts: { like: ["mat_silk"], hate: [] }, combat: { hp: 600, attack: 70, defense: 50, level: 12, exp: 150, silver: 100 } },
    { id: "gangster_boss", name: "流氓头子", map: "village_south", faction: "evil", initialFavor: 0, interactions: ["talk","spar"], combat: { hp: 400, attack: 60, defense: 30, level: 8, exp: 80, silver: 50 } },
    { id: "flower_thief", name: "采花贼", map: "village_north", faction: "evil", initialFavor: 0, interactions: ["talk"], combat: { hp: 450, attack: 75, defense: 35, level: 14, exp: 200, silver: 120 } },
    { id: "black_thief", name: "黑衣大盗", map: "village_north", faction: "evil", initialFavor: 0, interactions: ["talk","learn_caoshangfei"], combat: { hp: 800, attack: 120, defense: 60, level: 18, exp: 300, silver: 200 } },
    { id: "zhuge_shenhou", name: "诸葛沧", map: "village_east", faction: "neutral", initialFavor: 10, interactions: ["talk"], combat: { hp: 200, attack: 30, defense: 10, level: 5, exp: 30, silver: 20 } },
    { id: "xuedao_laozu", name: "血刀老祖", map: "xuedao_tan", faction: "evil", initialFavor: 0, interactions: ["talk","sect_leader"], combat: { hp: 2500, attack: 250, defense: 150, level: 40, exp: 1000, silver: 800 } },
    // ====== 填充NPC（原空地图） ======
    { id: "qingyun_innkeeper", name: "云来客栈掌柜", map: "qingyun_city", faction: "neutral", initialFavor: 10, interactions: ["talk"], gifts: { like: ["item_wine"], hate: [] }, combat: { hp: 500, attack: 40, defense: 30, level: 12, exp: 80, silver: 50 } },
    { id: "qingyun_wanderer", name: "江湖游侠", map: "qingyun_city", faction: "good", initialFavor: 5, interactions: ["talk","spar"], combat: { hp: 800, attack: 100, defense: 50, level: 18, exp: 200, silver: 150 } },
    { id: "ferry_boatman", name: "渡船船夫", map: "jingang_ferry", faction: "neutral", initialFavor: 5, interactions: ["talk"], gifts: { like: ["item_wine"], hate: [] }, combat: { hp: 300, attack: 30, defense: 20, level: 8, exp: 40, silver: 30 } },
    { id: "tiexue_recruiter", name: "募兵校尉", map: "tiexue_city", faction: "neutral", initialFavor: 10, interactions: ["talk","spar"], combat: { hp: 900, attack: 120, defense: 60, level: 20, exp: 250, silver: 180 } },
    { id: "bazhou_drunk", name: "醉酒老兵", map: "bazhou_city", faction: "neutral", initialFavor: 5, interactions: ["talk"], gifts: { like: ["item_wine"], hate: [] }, combat: { hp: 600, attack: 90, defense: 40, level: 15, exp: 130, silver: 90 } },
    { id: "zhenyu_commander", name: "守关校尉", map: "zhenyu_gate", faction: "good", initialFavor: 10, interactions: ["talk","spar"], combat: { hp: 1100, attack: 130, defense: 80, level: 22, exp: 300, silver: 200 } },
    { id: "yanyu_boatman", name: "画舫船家", map: "yanyu_ferry", faction: "neutral", initialFavor: 5, interactions: ["talk"], combat: { hp: 400, attack: 35, defense: 25, level: 10, exp: 60, silver: 40 } },
    { id: "shuntian_scout", name: "六扇门暗探", map: "shuntian_out", faction: "good", initialFavor: 15, interactions: ["talk","quest"], combat: { hp: 1200, attack: 150, defense: 70, level: 35, exp: 500, silver: 300 } },
    { id: "fengmo_survivor", name: "还俗棍僧", map: "fengmo_temple", faction: "neutral", initialFavor: 5, interactions: ["talk"], combat: { hp: 700, attack: 100, defense: 50, level: 18, exp: 150, silver: 100 } },
    { id: "temple_hermit", name: "山居隐者", map: "temple_back_mountain", faction: "neutral", initialFavor: 5, interactions: ["talk"], combat: { hp: 1000, attack: 140, defense: 60, level: 28, exp: 350, silver: 220 } },
    { id: "blade_hermit", name: "隐刀客", map: "blade_valley_deep", faction: "evil", initialFavor: 0, interactions: ["talk","spar"], combat: { hp: 1800, attack: 200, defense: 100, level: 38, exp: 600, silver: 400 } },
    { id: "lake_fisher", name: "垂钓老人", map: "yanyu_lake", faction: "neutral", initialFavor: 5, interactions: ["talk"], gifts: { like: ["fish_carp"], hate: [] }, combat: { hp: 300, attack: 20, defense: 15, level: 8, exp: 30, silver: 20 } },
    // ====== 冲突NPC（青龙镇世） ======
    { id: "stop_monk", name: "止步僧", map: "taiji_mountain", faction: "good", initialFavor: 0, interactions: ["talk"], combat: { hp: 45000, attack: 1000, defense: 600, level: 150, exp: 20000, silver: 8000, skills: [], isSpiritConflict: true } },
    { id: "devour_taoist", name: "噬灵道人", map: "taiji_mountain", faction: "evil", initialFavor: 0, interactions: ["talk"], combat: { hp: 120000, attack: 2000, defense: 900, level: 220, exp: 50000, silver: 20000, skills: [], isSpiritConflict: true } },
    { id: "fear_elder", name: "惧天老", map: "shuntian_city", faction: "neutral", initialFavor: 0, interactions: ["talk"], combat: { hp: 280000, attack: 3200, defense: 1400, level: 300, exp: 100000, silver: 40000, skills: [], isSpiritConflict: true } },
    // ====== 补充支线NPC（修复缺失引用） ======
    { id: "xiao_longnv", name: "小龙女", map: "yunv_road", faction: "good", initialFavor: 30, interactions: ["talk","learn_bingxin","gift"], gifts: { like: ["mat_silk","mat_silk_heaven"], hate: [] }, combat: { hp: 2500, attack: 200, defense: 120, level: 35, exp: 800, silver: 500, skills: ["trick_bx_bingfengtiandi"], dropTable: "drop_boss_hala" } },
    { id: "hong_qigong", name: "洪七公", map: "gaibang_jun", faction: "good", initialFavor: 20, interactions: ["talk","spar","gift"], gifts: { like: ["food_jiaohua","item_wine"], hate: [] }, combat: { hp: 3500, attack: 300, defense: 180, level: 50, exp: 1500, silver: 1000, skills: ["trick_xl_xianglongshi"], dropTable: "drop_boss_hala" } },
    { id: "mayor_wife", name: "镇长夫人", map: "village_center", faction: "good", initialFavor: 15, interactions: ["talk","gift"], gifts: { like: ["mat_silk","mat_silk_heaven"], hate: [] }, combat: { hp: 200, attack: 10, defense: 5, level: 3, exp: 10, silver: 20 } },
    { id: "pan_xiaolian", name: "潘小莲", map: "village_west", faction: "neutral", initialFavor: 10, interactions: ["talk","gift"], gifts: { like: ["mat_silk"], hate: [] }, combat: { hp: 150, attack: 8, defense: 3, level: 2, exp: 5, silver: 10 } },
    { id: "lone_hero", name: "独行大侠", map: "shuntian_city", faction: "neutral", initialFavor: 5, interactions: ["talk","spar"], combat: { hp: 1800, attack: 180, defense: 100, level: 30, exp: 500, silver: 350 } }
  ],

  // 好感度等级（保留原有）
  favorLevels: [
    { level: 0, name: "萍水相逢", min: 0, max: 99 },
    { level: 1, name: "略有耳闻", min: 100, max: 299 },
    { level: 2, name: "相谈甚欢", min: 300, max: 599 },
    { level: 3, name: "热情如火", min: 600, max: 999 },
    { level: 4, name: "生死之交", min: 1000, max: -1 }
  ],

  // 门派贡献等级（统一）— 视后续任务系统决定是否使用
  sectRanks: {},

  // 捐献（预留）
  sectDonate: {},

  // 伴侣（暂时沿用原数据，后续可重写）
  partners: [
    { npcId: "li_bai", hp: 600, attack: 160, defense: 40, skill: "trick_tangshi_xiakexing" },
    { npcId: "qi_jiguang", hp: 1000, attack: 110, defense: 80, skill: null }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = NpcsData;
}