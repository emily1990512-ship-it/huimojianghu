// ==================== 社交与好感里程碑数据 ====================
const SocialData = {
  // 默认里程碑（所有 NPC 通用）
  defaultMilestones: [
    {
      threshold: 100,
      name: '略有耳闻',
      rewards: { silver: 200, potential: 80 },
      desc: '对方开始记住你的名字。'
    },
    {
      threshold: 300,
      name: '相谈甚欢',
      rewards: { silver: 500, potential: 200, item: 'potion_hp_m', count: 2 },
      desc: '彼此熟络，愿意给你一些小帮助。'
    },
    {
      threshold: 600,
      name: '热情如火',
      rewards: { silver: 1000, potential: 400, contribution: 20 },
      desc: '已视你为知己，可获门派相关馈赠。'
    },
    {
      threshold: 1000,
      name: '生死之交',
      rewards: { silver: 2000, potential: 800, gold: 3 },
      desc: '肝胆相照，解锁专属回报。'
    }
  ],

  // NPC 专属里程碑（覆盖或追加同阈值奖励）
  npcMilestones: {
    qi_jiguang: [
      { threshold: 100, name: '武馆常客', rewards: { potential: 150 }, desc: '戚继光赠你修炼心得。' },
      { threshold: 300, name: '戚门弟子', rewards: { silver: 800, item: 'mat_iron_refined', count: 3 }, desc: '获赠精铁，可用于锻造。' },
      { threshold: 600, name: '心腹之人', rewards: { potential: 500, item: 'potion_hp_m', count: 5 }, desc: '戚继光亲自指点你几招。' },
      { threshold: 1000, name: '戚门义士', rewards: { silver: 3000, gold: 5, potential: 1000 }, desc: '戚继光赠予重礼，感念你的忠义。' }
    ],
    old_beggar: [
      { threshold: 100, name: '丐帮渊源', rewards: { potential: 200 }, desc: '老乞丐教你几手讨饭绝活。' },
      { threshold: 300, name: '洪七传承', rewards: { item: 'food_jiaohua', count: 2, potential: 300 }, desc: '获赠叫花鸡，香气扑鼻。' },
      { threshold: 600, name: '打狗棒法线索', rewards: { item: 'shard_choice', count: 1, silver: 500 }, desc: '老乞丐透露一门绝学的线索。' },
      { threshold: 1000, name: '丐帮长老', rewards: { gold: 8, potential: 1500, item: 'token_jianghu', count: 1 }, desc: '老乞丐赠你江湖巨寇令，以示信任。' }
    ],
    li_bai: [
      { threshold: 100, name: '酒友', rewards: { item: 'item_wine', count: 2, potential: 100 }, desc: '李白邀你对饮。' },
      { threshold: 300, name: '诗剑相知', rewards: { potential: 400, silver: 600 }, desc: '李白与你论诗论剑。' },
      { threshold: 600, name: '谪仙赏识', rewards: { item: 'item_wine', count: 5, potential: 600 }, desc: '获赠好酒，内力似乎更精纯了。' },
      { threshold: 1000, name: '诗仙知己', rewards: { gold: 10, potential: 1200, item: 'fish_crab', count: 3 }, desc: '李白以蟹下酒，与你结为知己。' }
    ],
    tong_xiangyu: [
      { threshold: 100, name: '客栈熟客', rewards: { silver: 300 }, desc: '佟镶玉给你留了上房。' },
      { threshold: 300, name: '镇中红人', rewards: { item: 'mat_silk', count: 2, silver: 500 }, desc: '获赠丝绸，可用于赠礼。' },
      { threshold: 600, name: '情报互通', rewards: { potential: 400, silver: 800 }, desc: '佟镶玉分享江湖消息。' },
      { threshold: 1000, name: '生死与共', rewards: { gold: 5, silver: 2000, potential: 800 }, desc: '佟镶玉以重金谢你多年关照。' }
    ],
    gu_yanwu: [
      { threshold: 100, name: '启蒙之恩', rewards: { potential: 150 }, desc: '顾炎武点拨你的学问。' },
      { threshold: 300, name: '经世之才', rewards: { potential: 350, silver: 400 }, desc: '悟性似乎有所提升。' },
      { threshold: 600, name: '著书立说', rewards: { potential: 600, silver: 800 }, desc: '顾炎武与你纵论天下。' },
      { threshold: 1000, name: '一代大儒', rewards: { gold: 5, potential: 1000 }, desc: '顾炎武以毕生所学相赠。' }
    ]
  },

  getMilestonesForNpc(npcId) {
    return this.npcMilestones[npcId] || this.defaultMilestones;
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SocialData;
}
