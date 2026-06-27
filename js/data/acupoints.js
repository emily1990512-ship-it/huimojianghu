// ==================== 经脉奇穴数据 ====================
const AcupointData = {
  acupoints: {
    ren: [
      { id: "ren_qihai", name: "气海", index: 0, desc: "每场战斗首次攻击必定暴击", effect: { firstHitCrit: true }, cost: { potential: 2000, materials: [{ id: "mat_dragon_scale", count: 2 }] } },
      { id: "ren_xuanji", name: "璇玑", index: 1, desc: "内力上限+15%", effect: { mpPercent: 15 }, cost: { potential: 3000, materials: [{ id: "mat_meteor", count: 1 }] } },
      { id: "ren_huagai", name: "华盖", index: 2, desc: "攻击力+10%", effect: { attackPercent: 10 }, cost: { potential: 2500, materials: [{ id: "herb_lingzhi", count: 3 }] } }
    ],
    du: [
      { id: "du_mingmen", name: "命门", index: 0, desc: "生命低于30%时自动回复20%气血（每场一次）", effect: { lowHpHeal: { threshold: 30, healPercent: 20, oncePerBattle: true } }, cost: { potential: 2500, materials: [{ id: "mat_tiger_bone", count: 5 }] } },
      { id: "du_dazhui", name: "大椎", index: 1, desc: "被暴击时减伤30%", effect: { critDamageReduction: 30 }, cost: { potential: 3000, materials: [{ id: "mat_iron_refined", count: 10 }] } },
      { id: "du_shenzhu", name: "身柱", index: 2, desc: "防御力+15%", effect: { defensePercent: 15 }, cost: { potential: 2000, materials: [{ id: "mat_cold_iron", count: 3 }] } }
    ],
    chong: [
      { id: "chong_youmen", name: "幽门", index: 0, desc: "连击触发后追加一段暗劲伤害（连击总伤+15%）", effect: { comboBonus: 15 }, cost: { potential: 3000, materials: [{ id: "herb_snowlotus", count: 2 }] } },
      { id: "chong_qimen", name: "气门", index: 1, desc: "内力消耗-10%", effect: { mpCostReduce: 10 }, cost: { potential: 2000, materials: [{ id: "mat_blood_drop", count: 5 }] } },
      { id: "chong_shangwan", name: "上脘", index: 2, desc: "气血上限+15%", effect: { hpPercent: 15 }, cost: { potential: 2500, materials: [{ id: "mat_leather_fine", count: 8 }] } }
    ],
    dai: [
      { id: "dai_zhangmen", name: "章门", index: 0, desc: "闪避成功后下次攻击伤害+20%", effect: { dodgeAttackBonus: 20 }, cost: { potential: 2500, materials: [{ id: "mat_silk_heaven", count: 2 }] } },
      { id: "dai_daimai", name: "带脉", index: 1, desc: "每回合自动回复3%内力", effect: { mpRegenPerTurn: 3 }, cost: { potential: 3000, materials: [{ id: "herb_ginseng", count: 1 }] } },
      { id: "dai_weidao", name: "维道", index: 2, desc: "闪避率+8%", effect: { dodgeRate: 8 }, cost: { potential: 2000, materials: [{ id: "mat_jade_bee", count: 5 }] } }
    ]
  },
  maxActiveAcupoints: 6,
  breakthroughChance: 60, // 冲穴基础成功率60%
  breakthroughPityIncrease: 10 // 每次失败+10%成功率
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AcupointData;
}