// ==================== 商店与商人数据（重构版） ====================
const ShopsData = {
  shops: [
    // ========== 沧逝镇 ==========
    {
      id: "shop_tong_xiangyu",
      name: "佟氏布庄",
      npcId: "tong_xiangyu",
      refresh: "unlimited",
      items: [
        { itemId: "mat_silk", price: 80, limit: -1 },
        { itemId: "mat_silk_heaven", price: 500, limit: 5 },
        { itemId: "mat_cloth", price: 30, limit: -1 },
        { itemId: "mat_rope", price: 40, limit: -1 },
        { itemId: "item_wine", price: 15, limit: -1 },
        { itemId: "potion_hp_s", price: 45, limit: -1 },
        { itemId: "potion_mp_s", price: 75, limit: -1 },
        { itemId: "item_skill_scroll", price: 2000, limit: 2 }
      ]
    },
    {
      id: "shop_he_xi",
      name: "赌场陈老头杂货铺",
      npcId: "he_xi",
      refresh: "unlimited",
      items: [
        { itemId: "item_firecracker", price: 50, limit: -1 },
        { itemId: "item_fishing_rod", price: 500, limit: -1 },
        { itemId: "item_bait", price: 10, limit: -1 },
        { itemId: "item_pickaxe", price: 300, limit: -1 },
        { itemId: "item_sickle", price: 200, limit: -1 },
        { itemId: "item_wine", price: 20, limit: -1 },
        { itemId: "candy_hulu", price: 5, limit: -1 },
        { itemId: "potion_hp_s", price: 50, limit: -1 },
        { itemId: "potion_mp_s", price: 80, limit: -1 },
        { itemId: "equip_white_random", price: 500, limit: -1 }
      ]
    },
    {
      id: "shop_wang_tiejiang",
      name: "王铁匠强化铺",
      npcId: "wang_tiejiang",
      refresh: "unlimited",
      items: [
        { itemId: "enhance_stone_low", price: 200, limit: -1 },
        { itemId: "enhance_stone_mid", price: 800, limit: 10 },
        { itemId: "enhance_stone_high", price: 3500, limit: 5 },
        { itemId: "protect_scroll_low", price: 5000, limit: 3 },
        { itemId: "protect_scroll_high", price: 15000, limit: 2 }
      ]
    },
    {
      id: "shop_old_beggar",
      name: "老乞丐的神秘货摊",
      npcId: "old_beggar",
      refresh: "daily_3",
      currency: "gold",
      items: [
        { itemId: "item_bag_expand", price: 50, limit: 5 },
        { itemId: "item_name_change", price: 100, limit: 1 },
        { itemId: "potion_exp_double", price: 30, limit: 2 },
        { itemId: "potion_potential_l", price: 20, limit: 5 },
        { itemId: "item_forget_pill", price: 10, limit: -1 },
        { itemId: "protect_scroll_top", price: 30, limit: 2 },
        { itemId: "equip_white_random", price: 50, limit: 5 }
      ]
    },

    // ========== 沧岚府 ==========
    {
      id: "shop_constable",
      name: "六扇门军需处",
      npcId: "constable",
      refresh: "daily_3",
      items: [
        { itemId: "enhance_stone_mid", price: 800, limit: 5 },
        { itemId: "enhance_stone_high", price: 3000, limit: 3 },
        { itemId: "protect_scroll_low", price: 4000, limit: 2 },
        { itemId: "token_weihu", price: 2000, limit: 1 },
        { itemId: "token_hala", price: 5000, limit: 1 },
        { itemId: "token_langhuan", price: 10000, limit: 1 },
        { itemId: "token_fengmo", price: 8000, limit: 1 },
        { itemId: "token_dragon", price: 15000, limit: 1 },
        { itemId: "equip_white_random", price: 600, limit: 3 }
      ]
    },

    // ========== 门派商店 ==========
    {
      id: "shop_sword_valley",
      name: "森罗剑谷·剑阁",
      sect: "sword",
      npcId: "sword_valley_guard",
      refresh: "daily_3",
      items: [
        { itemId: "sword_seal", price: 550, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "item_wine", price: 15, limit: -1 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    },
    {
      id: "shop_jingang_temple",
      name: "金刚禅院·藏经阁",
      sect: "fist",
      npcId: "temple_monk",
      refresh: "daily_3",
      items: [
        { itemId: "fist_seal", price: 550, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "potion_hp_m", price: 100, limit: -1 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    },
    {
      id: "shop_xuesha_valley",
      name: "血煞刀谷·刀库",
      sect: "blade",
      npcId: "blade_guard",
      refresh: "daily_3",
      items: [
        { itemId: "blade_seal", price: 500, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "mat_blood_drop", price: 100, limit: 20 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    },
    {
      id: "shop_bawang_camp",
      name: "霸王枪营·武库",
      sect: "spear",
      npcId: "spear_instructor",
      refresh: "daily_3",
      items: [
        { itemId: "spear_seal", price: 500, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "mat_iron_refined", price: 60, limit: 15 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    },
    {
      id: "shop_fengmo_yard",
      name: "封魔棍院·兵器库",
      sect: "staff",
      npcId: "staff_yard_guard",
      refresh: "daily_3",
      items: [
        { itemId: "staff_seal", price: 450, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "mat_iron", price: 15, limit: 30 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    },
    {
      id: "shop_yinyu_tower",
      name: "阴雨楼·暗器坊",
      sect: "dart",
      npcId: "yanyu_manager",
      refresh: "daily_3",
      items: [
        { itemId: "dart_seal", price: 450, limit: 10, currency: "potential" },
        { itemId: "internal_seal", price: 800, limit: 5, currency: "potential" },
        { itemId: "lightfoot_seal", price: 600, limit: 5, currency: "potential" },
        { itemId: "enhance_stone_mid", price: 500, limit: 5 },
        { itemId: "mat_silk", price: 120, limit: 10 },
        { itemId: "equip_white_random", price: 500, limit: 5 }
      ]
    }
  ],

  // 以下字段保留为空，后续扩展
  beggarShardPool: [],
  blackMarketPool: [
    { type: "equip", ids: ["sword_crit", "blade_lifesteal", "shoes_dodge"], priceRange: [8000, 15000], weight: 20, currency: "silver" },
    { type: "gem", ids: ["gem_str", "gem_vit", "gem_crit_rate"], priceRange: [2000, 8000], weight: 30, currency: "silver" },
    { type: "potion", ids: ["potion_hp_l", "potion_mp_l", "potion_hp_xl"], priceRange: [500, 2000], weight: 25, currency: "silver" },
    { type: "scroll", ids: ["protect_scroll_low", "protect_scroll_high"], priceRange: [3000, 10000], weight: 15, currency: "silver" },
    { type: "shard", ids: ["shard_liumai", "shard_dugu", "shard_anran"], priceRange: [15000, 30000], weight: 10, currency: "gold" }
  ],
  blackMarketRefresh: {}
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ShopsData;
}