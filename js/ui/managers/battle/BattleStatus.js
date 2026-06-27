// ==================== 战斗状态管理（dot/hot、回合开始/结束） ====================
const BattleStatus = (function() {
  let GameData, Utils;
  let battleCtx; // 共享状态对象，由入口注入

  function init(deps) {
    GameData = deps.GameData;
    Utils = deps.Utils;
    battleCtx = deps.battleCtx;
  }

  // 辅助日志（委托给BattleUI）
  function log(msg, type) {
    if (battleCtx._uiAddBattleLog) {
      battleCtx._uiAddBattleLog(msg, type);
    }
  }

  function applyTurnStartStatuses(unit, isPlayer) {
    if (!unit.statuses || unit.statuses.length === 0) return 0;
    let totalDamage = 0;
    unit.statuses.sort((a, b) => (a.appliedAt || 0) - (b.appliedAt || 0));
    const unitName = unit === battleCtx.currentBattleEnemy ? unit.name : '你';
    const statusTexts = GameData.textPools?.status || {};
    for (const s of unit.statuses) {
      let damage = 0;
      if (s.id === 'poison') {
        const sourceAttack = s.sourceAttack || unit.attack || 10;
        damage = Math.floor(sourceAttack * 0.2 * (s.stacks || 1));
        unit.hp = Math.max(0, unit.hp - damage);
        totalDamage += damage;
        const poisonTick = statusTexts.poison?.tick || [`${unitName}因中毒损失了 {damage} 点生命。`];
        log(Utils.replaceTemplate(Utils.randomPick(poisonTick), { damage: damage }));
      } else if (s.id === 'bleed') {
        const maxHp = unit.maxHp || unit.hp || 100;
        damage = Math.floor(maxHp * 0.02 * (s.stacks || 1));
        if (unit.isBoss) damage = Math.floor(damage / 2);
        unit.hp = Math.max(0, unit.hp - damage);
        totalDamage += damage;
        const bleedTick = statusTexts.bleed?.tick || [`${unitName}流血不止，损失了 {damage} 点生命。`];
        log(Utils.replaceTemplate(Utils.randomPick(bleedTick), { damage: damage }));
      } else if (s.id === 'regen') {
        const heal = Math.floor(unit.maxHp * 0.05);
        unit.hp = Math.min(unit.maxHp, unit.hp + heal);
        log(`${unitName}恢复了 ${heal} 点生命。`);
      } else if (s.id === 'frost') {
        const stacks = s.stacks || 1;
        if (stacks >= 5) {
          damage = Math.floor(unit.hp * 0.02);
          unit.hp = Math.max(0, unit.hp - damage);
          totalDamage += damage;
          log(`${unitName}体内的霜寒之力爆发，损失了 ${damage} 点伤害！`);
        }
      }

      // S-02：装备回复 — 回合开始时自动回复生命/内力
      if (isPlayer) {
        var pStatsRegen = Utils.getPlayerBaseStats(unit);
        var setEffRegen = pStatsRegen.setEffects || {};
        if (setEffRegen.regen > 0) {
          var hpHeal = Math.floor(unit.maxHp * setEffRegen.regen / 100);
          unit.hp = Math.min(unit.maxHp, unit.hp + hpHeal);
          log('装备回复触发，恢复了 ' + hpHeal + ' 点生命。');
        }
        if (setEffRegen.regenMp > 0) {
          var mpHeal = Math.floor(unit.maxMp * setEffRegen.regenMp / 100);
          unit.mp = Math.min(unit.maxMp, (unit.mp || 0) + mpHeal);
          log('装备回复触发，恢复了 ' + mpHeal + ' 点内力。');
        }
      }
      if (unit.hp <= 0) break;
    }
    return totalDamage;
  }

  function applyTurnEndStatuses(unit) {
    if (!unit.statuses) return;
    const unitName = unit === battleCtx.currentBattleEnemy ? unit.name : '你';
    const statusTexts = GameData.textPools?.status || {};
    unit.statuses = unit.statuses.filter(s => {
      s.duration--;
      if (s.duration <= 0) {
        const clearTemplate = statusTexts[s.id]?.clear;
        if (clearTemplate) {
          log(Utils.replaceTemplate(Utils.randomPick(clearTemplate), { unit: unitName }));
        } else {
          log(`${unitName}的「${s.name}」状态消失了。`);
        }
        return false;
      }
      return true;
    });
    if (unit.cooldowns) {
      Object.keys(unit.cooldowns).forEach(k => {
        if (unit.cooldowns[k] > 0) unit.cooldowns[k]--;
      });
    }
    
  }

  function updateBattleSnapshot() {
    const bs = engine.getBattleState(); // engine由闭包引用，但未注入，需从外部传入
    if (bs && battleCtx.battlePlayer) {
      bs.playerSnapshot = {
        hp: battleCtx.battlePlayer.hp,
        mp: battleCtx.battlePlayer.mp,
        statuses: battleCtx.battlePlayer.statuses || []
      };
      engine.setBattleState(bs); // engine需要注入，暂时用外部变量
    }
  }

  // 由于updateBattleSnapshot使用了engine，需要注入engine
  let _engine = null;
  function setEngine(eng) { _engine = eng; }
  function _updateSnapshot() {
    if (!_engine) return;
    const bs = _engine.getBattleState();
    if (bs && battleCtx.battlePlayer) {
      bs.playerSnapshot = {
        hp: battleCtx.battlePlayer.hp,
        mp: battleCtx.battlePlayer.mp,
        statuses: battleCtx.battlePlayer.statuses || []
      };
      _engine.setBattleState(bs);
    }
  }

  return {
    init,
    setEngine, // 注入engine引用
    applyTurnStartStatuses,
    applyTurnEndStatuses,
    updateBattleSnapshot: _updateSnapshot
  };
})();