// ==================== 琅嬛福地 Roguelike Buff 池 ====================
const RoguelikeBuffs = {
  buffs: [
    // ===== 攻击型(10个) =====
    { id: "rogue_atk_up", name: "锋芒毕露", type: "attack", effect: { attackPercent: 15 }, desc: "攻击力+15%" },
    { id: "rogue_crit_up", name: "剑心通明", type: "attack", effect: { critRate: 10 }, desc: "暴击率+10%" },
    { id: "rogue_critdmg_up", name: "破军之势", type: "attack", effect: { critDamage: 30 }, desc: "暴击伤害+30%" },
    { id: "rogue_pierce_up", name: "穿云破雾", type: "attack", effect: { pierce: 15 }, desc: "穿甲率+15%" },
    { id: "rogue_truedmg_up", name: "真元灌注", type: "attack", effect: { trueDamage: 20 }, desc: "真伤+20点" },
    { id: "rogue_combo_up", name: "连环不绝", type: "attack", effect: { comboRate: 8 }, desc: "连击率+8%" },
    { id: "rogue_hit_up", name: "鹰眼如炬", type: "attack", effect: { hitRate: 10 }, desc: "命中率+10%" },
    { id: "rogue_freeze_up", name: "寒气附体", type: "attack", effect: { freezeRate: 8 }, desc: "冰控率+8%" },
    { id: "rogue_lifesteal_up", name: "饮血", type: "attack", effect: { lifesteal: 5 }, desc: "吸血率+5%" },
    { id: "rogue_dmg_up", name: "内力激荡", type: "attack", effect: { attackPercent: 25 }, desc: "攻击力+25%（稀有）" },

    // ===== 防御型(10个) =====
    { id: "rogue_def_up", name: "铁壁", type: "defense", effect: { defensePercent: 20 }, desc: "防御力+20%" },
    { id: "rogue_hp_up", name: "血气旺盛", type: "defense", effect: { hpPercent: 20 }, desc: "气血上限+20%" },
    { id: "rogue_regen_hp", name: "生生不息", type: "defense", effect: { regenHp: 8 }, desc: "每层开始回复8%气血" },
    { id: "rogue_reflect", name: "荆棘护体", type: "defense", effect: { reflectRate: 10 }, desc: "被攻击时10%概率反弹伤害" },
    { id: "rogue_dmgreduce", name: "铜皮铁骨", type: "defense", effect: { damageReduction: 10 }, desc: "伤害减免+10%" },
    { id: "rogue_dodge_up", name: "轻如鸿毛", type: "defense", effect: { dodgeRate: 10 }, desc: "闪避率+10%" },
    { id: "rogue_counter_up", name: "借力打力", type: "defense", effect: { counterRate: 12 }, desc: "反击率+12%" },
    { id: "rogue_block_up", name: "不动如山", type: "defense", effect: { blockRate: 15 }, desc: "格挡率+15%" },
    { id: "rogue_critresist", name: "稳如磐石", type: "defense", effect: { critDmgResist: 20 }, desc: "受暴伤减免+20%" },
    { id: "rogue_revive", name: "舍利护体", type: "defense", effect: { oneTimeRevive: true }, desc: "本层死亡时自动复活一次（稀有）" },

    // ===== 功能型(10个) =====
    { id: "rogue_mpcost_down", name: "气沉丹田", type: "utility", effect: { mpCostReduce: 20 }, desc: "内力消耗-20%" },
    { id: "rogue_mp_regen", name: "灵泉涌动", type: "utility", effect: { mpRegen: 5 }, desc: "每层结束回复5%内力" },
    { id: "rogue_drop_up", name: "福星高照", type: "utility", effect: { dropRate: 10 }, desc: "掉落率+10%" },
    { id: "rogue_exp_up", name: "悟性大增", type: "utility", effect: { expBonus: 20 }, desc: "经验+20%" },
    { id: "rogue_speed_up", name: "神行百变", type: "utility", effect: { speedUp: true }, desc: "先手率提升" },
    { id: "rogue_heal_floor", name: "医仙眷顾", type: "utility", effect: { floorHeal: 15 }, desc: "每10层安全层回复15%气血" },
    { id: "rogue_boss_dmg", name: "斩龙诀", type: "utility", effect: { bossDamage: 25 }, desc: "对Boss伤害+25%" },
    { id: "rogue_trick_cd", name: "天罡真气", type: "utility", effect: { cooldownReduce: 1 }, desc: "绝招冷却-1回合" },
    { id: "rogue_first_crit", name: "先发制人", type: "utility", effect: { firstHitCrit: true }, desc: "每层首次攻击必定暴击" },
    { id: "rogue_gold_up", name: "财源广进", type: "utility", effect: { goldBonus: 1 }, desc: "通关后额外获得1金条" }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = RoguelikeBuffs;
}