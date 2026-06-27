// ==================== 魂境试炼 & 灵眼幻境数据 ====================
const SpiritTrialsData = {
  // 三大境界突破试炼
  breakthroughs: {
    100: {
      id: "trial_100",
      title: "剑意初成",
      narrativeIntro: "你盘膝闭目，丹田真气翻涌如潮。恍惚间，魂灵被拉入一片荒芜的山谷——遍地插满锈迹斑斑的古剑。谷中央站着一个灰袍少年，他的剑已锈得不成样子，但他的眼比任何剑都利。",
      narrativeOutro: "少年将锈剑插入石中，头也不回地走入风雪。你低头看自己的手——掌心多了一道若有若无的剑痕。那是剑意的印记。",
      playerPreset: { name: "少年独孤", level: 100, skills: [{ id: "basic_sword", level: 100, stage: 1 }], activeSkills: { weapon: "basic_sword" }, attributes: { str: 30, agi: 25, vit: 25, foc: 30 }, hp: 2000, maxHp: 2000, mp: 800, maxMp: 800, attack: 200, defense: 120 },
      enemy: { id: "trial_sword_golem", name: "剑傀", level: 105, hp: 3500, maxHp: 3500, attack: 180, defense: 100, hitRate: 75, dodgeRate: 10, critRate: 5, skills: [], dropTable: null, type: "guardian", isBoss: true, desc: "一具由千年剑意凝聚的人形傀儡，每一剑都是独孤求败少年时的影子。" },
      rewards: { title: null, passive: "剑意", passiveDesc: "剑法伤害永久+5%" }
    },
    300: {
      id: "trial_300",
      title: "佛法无边",
      narrativeIntro: "真气再度沸腾，你睁开眼时已身处一座无名古寺的藏经阁。满地经卷散落，烛火摇曳。一个枯瘦的老僧背对着你，手中的扫帚缓缓划过青砖地面——每一下都暗合天地至理。",
      narrativeOutro: "老僧停下扫帚，没有回头。'施主已悟。'他说完这句话便消散在烛光中。你感到丹田中多了一股绵长不绝的内息——那是佛法的根。",
      playerPreset: { name: "无名行者", level: 300, skills: [{ id: "basic_internal", level: 300, stage: 4 }], activeSkills: { internal: "basic_internal" }, attributes: { str: 60, agi: 50, vit: 80, foc: 80 }, hp: 8000, maxHp: 8000, mp: 4000, maxMp: 4000, attack: 400, defense: 350 },
      enemy: { id: "trial_zen_master", name: "无名老僧", level: 310, hp: 12000, maxHp: 12000, attack: 350, defense: 400, hitRate: 85, dodgeRate: 25, critRate: 8, skills: ["skill_defensive_stance"], dropTable: null, type: "guardian", isBoss: true, desc: "扫了六百年落叶的人。他不攻，只守。你要赢的不是他，而是自己的浮躁。" },
      rewards: { title: null, passive: "佛法", passiveDesc: "内力上限永久+10%，每回合回复2%内力" }
    },
    500: {
      id: "trial_500",
      title: "返璞归真",
      narrativeIntro: "你已触摸到武学的天花板。真气不再是翻涌，而是凝固——像一面镜子。镜中走出一个人。那个人穿着和你一样的衣服，用着和你一样的武学，眼中带着和你年轻时一样的锋芒。那是你自己。",
      narrativeOutro: "你击败了镜中的自己——不是因为更强，而是因为更平静。镜面碎裂，万千碎片化作流光没入你体内。你已不再是武者。你是宗师。",
      playerPreset: { name: "镜中我", level: 500, skills: [{ id: "basic_fist", level: 500, stage: 4 }, { id: "basic_internal", level: 500, stage: 4 }], activeSkills: { fist: "basic_fist", internal: "basic_internal" }, attributes: { str: 120, agi: 100, vit: 120, foc: 120 }, hp: 20000, maxHp: 20000, mp: 10000, maxMp: 10000, attack: 900, defense: 700 },
      enemy: { id: "trial_mirror_self", name: "心魔镜像", level: 500, hp: 18000, maxHp: 18000, attack: 900, defense: 700, hitRate: 90, dodgeRate: 30, critRate: 15, skills: ["skill_devastating_blow"], dropTable: null, type: "guardian", isBoss: true, desc: "你最熟悉的对手——你自己。他会你所有的招式，挡你所有的杀招。战胜他的唯一方法，是战胜自己的执念。" },
      rewards: { title: "title_ascender", passive: "宗师", passiveDesc: "全属性+10%，暴击伤害+50%" }
    }
  },

  // 8枚灵眼微型魂境记忆
  spiritEyeMemories: {
    eye_origin: {
      id: "memory_origin", title: "天梯·始", narrativeIntro: "你触摸枯木下的微光，意识坠入一片混沌。黑暗中，一株通天神木拔地而起——那是建木，万界之梯。一个上古先民正用石斧劈开木皮，每一斧都激起时光涟漪。", narrativeOutro: "先民回头看了你一眼——那眼神穿越万年。你明白了，天梯从来不是通往天界的路，而是人类最初仰望星空的勇气。",
      enemy: { id: "memory_ancient_carver", name: "上古刻木者", level: 25, hp: 800, maxHp: 800, attack: 80, defense: 40, hitRate: 70, dodgeRate: 5, skills: [], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_fist", level: 20 }], activeSkills: { fist: "basic_fist" }, attributes: { str: 15, agi: 12, vit: 15, foc: 12 }, hp: 400, maxHp: 400, mp: 200, maxMp: 200 }
    },
    eye_sword: {
      id: "memory_sword", title: "天梯·剑", narrativeIntro: "你握住锈剑的剑柄，眼前闪现独孤求败三十岁时的记忆——他在剑冢立誓，此生不再用剑。但就在他转身的瞬间，一道剑光从背后袭来——那是他二十年前败给的人。", narrativeOutro: "独孤求败没有拔剑。他用手指在石壁上刻下一个'败'字，然后坦然面对那一剑。剑光穿胸而过，他却笑了。'败了，才知道剑为何物。'",
      enemy: { id: "memory_sword_phantom", name: "剑影", level: 40, hp: 1500, maxHp: 1500, attack: 130, defense: 60, hitRate: 78, dodgeRate: 15, skills: ["skill_heavy_slash"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_sword", level: 40 }], activeSkills: { weapon: "basic_sword" }, attributes: { str: 20, agi: 18, vit: 18, foc: 15 }, hp: 600, maxHp: 600, mp: 300, maxMp: 300 }
    },
    eye_zen: {
      id: "memory_zen", title: "天梯·禅", narrativeIntro: "你坐在无名古寺的蒲团上，面前是那个扫了六百年落叶的人。他递给你一把扫帚。'施主，请。'满地落叶，扫完又落。扫了七日七夜。", narrativeOutro: "第七日黄昏，你终于停下扫帚。老僧合十：'落叶从不曾离去，是施主的心一直在追逐。'你低头——满地落叶早已不见。",
      enemy: { id: "memory_zen_leaf", name: "落叶幻影", level: 55, hp: 2000, maxHp: 2000, attack: 150, defense: 100, hitRate: 75, dodgeRate: 20, skills: ["skill_defensive_stance"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_internal", level: 55 }], activeSkills: { internal: "basic_internal" }, attributes: { str: 18, agi: 18, vit: 30, foc: 30 }, hp: 1000, maxHp: 1000, mp: 500, maxMp: 500 }
    },
    eye_blood: {
      id: "memory_blood", title: "天梯·血", narrativeIntro: "血刀祭坛的石槽中，鲜血仍在流淌。你看见一个披头散发的刀客跪在祭坛前——那是血刀老祖年轻时。他面前是一把断刀，刀身上刻着半个残缺的图案：天梯之根。", narrativeOutro: "血刀老祖抬起头，双目赤红：'天梯是假的！那些飞升的人……都没有回来！'他挥刀斩向祭坛——但刀断了。碎片嵌入他的掌心，他跪了一夜。",
      enemy: { id: "memory_blood_blade", name: "断刀残影", level: 65, hp: 2800, maxHp: 2800, attack: 200, defense: 80, hitRate: 80, dodgeRate: 12, skills: ["skill_blood_drain"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_blade", level: 65 }], activeSkills: { weapon: "basic_blade" }, attributes: { str: 30, agi: 20, vit: 25, foc: 15 }, hp: 1200, maxHp: 1200, mp: 400, maxMp: 400 }
    },
    eye_overlord: {
      id: "memory_overlord", title: "天梯·霸", narrativeIntro: "北疆烽火台，风沙遮天。你看到一杆断枪插在沙中——那是霸王项羽的枪。一个魁梧的身影站在断枪旁，对着风沙怒吼：'天要亡我，非战之罪！'", narrativeOutro: "项羽拔出断枪，指向苍穹。雷霆劈下，断枪化作飞灰。但他没有倒下——他的傲骨比雷霆更硬。'天可亡我，不可辱我。'",
      enemy: { id: "memory_overlord_phantom", name: "霸王残魂", level: 75, hp: 3500, maxHp: 3500, attack: 250, defense: 120, hitRate: 82, dodgeRate: 8, skills: ["skill_devastating_blow"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_spear", level: 75 }], activeSkills: { weapon: "basic_spear" }, attributes: { str: 40, agi: 22, vit: 30, foc: 20 }, hp: 1500, maxHp: 1500, mp: 450, maxMp: 450 }
    },
    eye_seal: {
      id: "memory_seal", title: "天梯·封", narrativeIntro: "封魔棍院深处，三根石柱封印着妖兽之怒。你看见一个老棍僧——破军的师父——正在加固封印。妖兽在石柱后咆哮，大地震颤。", narrativeOutro: "老棍僧用尽最后一丝内力，将自身化作第四根石柱。妖兽的咆哮声停了。棍院从此多了一根不会说话的柱子——但每逢月圆，柱子上会浮现一行字：'以身为封，以棍为誓。'",
      enemy: { id: "memory_beast_fragment", name: "妖兽残念", level: 85, hp: 4200, maxHp: 4200, attack: 280, defense: 150, hitRate: 80, dodgeRate: 15, skills: ["skill_frenzy_strike"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_staff", level: 85 }], activeSkills: { weapon: "basic_staff" }, attributes: { str: 42, agi: 25, vit: 35, foc: 25 }, hp: 1800, maxHp: 1800, mp: 500, maxMp: 500 }
    },
    eye_dark: {
      id: "memory_dark", title: "天梯·暗", narrativeIntro: "灵鹫宫遗迹，石壁上嵌着发光的木片。你看见天山童姥年轻时——她不是现在这个老妪，而是一个明眸善睐的少女。她正在替一个受伤的人包扎。那个人腰间的暗器袋绣着一个'凌'字。", narrativeOutro: "那个姓凌的人伤愈后离开了灵鹫宫。少女在宫门口等了三天。第四天，她把自己的暗器全部埋在了石阶下。'暗器伤人，也伤己。从此不用暗器。'",
      enemy: { id: "memory_dark_needle", name: "暗器残阵", level: 90, hp: 4500, maxHp: 4500, attack: 300, defense: 100, hitRate: 88, dodgeRate: 20, skills: ["skill_quick_strike"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_dart", level: 90 }], activeSkills: { weapon: "basic_dart" }, attributes: { str: 30, agi: 40, vit: 28, foc: 30 }, hp: 1800, maxHp: 1800, mp: 500, maxMp: 500 }
    },
    eye_ruin: {
      id: "memory_ruin", title: "天梯·墟", narrativeIntro: "东海之滨，倒塔残骸高入云端。一个东瀛武士坐在礁石上，腰间长刀从未出鞘。他告诉你：六百年了，他一直在等对岸的一个人。那个人说好了要回来，带他去看天梯的真容。", narrativeOutro: "武士终于站起来，面朝大海缓缓拔刀。刀光破开海雾，对岸的废墟在雾散后竟清晰如画。他收刀入鞘。'她没骗我。天梯……在每个人的心里。'",
      enemy: { id: "memory_sea_wraith", name: "海雾之影", level: 95, hp: 5000, maxHp: 5000, attack: 320, defense: 180, hitRate: 85, dodgeRate: 18, skills: ["skill_whirlwind"], type: "guardian" },
      playerPreset: { skills: [{ id: "basic_blade", level: 95 }], activeSkills: { weapon: "basic_blade" }, attributes: { str: 45, agi: 35, vit: 35, foc: 30 }, hp: 2200, maxHp: 2200, mp: 600, maxMp: 600 }
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SpiritTrialsData;
}