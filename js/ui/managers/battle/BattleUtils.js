// ==================== 战斗工具函数 ====================
const BattleUtils = (function() {
  let GameData = null;
  let Utils = null;
  let BalanceData = null;

  function init(deps) {
    GameData = deps.GameData;
    Utils = deps.Utils;
    BalanceData = deps.BalanceData;
  }

  // ========== 动态生成野外怪物 ==========
    function createDynamicEnemy(baseMonsterId, playerOrLevel) {
    const template = GameData.monsters.find(m => m.id === baseMonsterId);
    if (!template) return null;

    // 支持传玩家对象或直接传等级数字
    var isNumber = typeof playerOrLevel === 'number';
    var playerPower = isNumber ? playerOrLevel : Utils.getPlayerPowerLevel(playerOrLevel);
    const levelRange = template.levelRange || [1, 10];
    // 修复：怪物等级直接取 levelRange 区间，不再叠加 playerPower（原公式导致 40 级玩家遭遇 70+ 级怪物）
    let level = isNumber ? playerOrLevel : Utils.randomInt(levelRange[0], levelRange[1]);
    level = Math.max(1, level);
    
    const base = BalanceData.getMonsterBase(level);
    let hp = base.hp;
    let attack = base.attack;
    let defense = base.defense;
    if (template.type === 'elite') {
      hp = Math.floor(hp * 2);
      attack = Math.floor(attack * 1.5);
      defense = Math.floor(defense * 1.3);
    } else if (template.type === 'boss' || template.type === 'worldboss') {
      hp = Math.floor(hp * 5);
      attack = Math.floor(attack * 2);
      defense = Math.floor(defense * 1.8);
    }
    
    if (playerPower >= 80) {
      const bonusCoeff = 1 + (playerPower - 80) * 0.015;
      hp = Math.floor(hp * bonusCoeff);
      attack = Math.floor(attack * (1 + (playerPower - 80) * 0.008));
      defense = Math.floor(defense * bonusCoeff);
    }
    
    // 怪物等级显著高于玩家时进行属性衰减（diff > 5 才触发）
    const penalty = BalanceData.getMonsterLevelPenalty(level, isNumber ? playerOrLevel : (Utils.getPlayerInternalLevel ? Utils.getPlayerInternalLevel(playerOrLevel) : playerPower));
    hp = Math.floor(hp * penalty);
    attack = Math.floor(attack * penalty);

    // 最终等级硬上限，防止失控
    const maxMonsterLevel = 500;
    if (level > maxMonsterLevel) {
      level = maxMonsterLevel;
    }
    
    return {
      ...template,
      level: level,
      hp: hp,
      maxHp: hp,
      attack: attack,
      defense: defense,
      hitRate: template.hit || 70,
      dodgeRate: template.dodge || 5,
      exp: template.exp + level * 2,
      silver: template.silver + level * 1,
      skills: template.skills || [],
      dropTable: template.dropTable
    };
  }

  return {
    init,
    createDynamicEnemy
  };
})();