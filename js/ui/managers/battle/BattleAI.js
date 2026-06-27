// ==================== 敌人AI（精简版） ====================
const BattleAI = (function() {
  let engine, ui, GameData, Utils;
  let battleCtx;

  function init(deps) {
    engine = deps.engine;
    ui = deps.ui;
    GameData = deps.GameData;
    Utils = deps.Utils;
    battleCtx = deps.battleCtx;
  }

  function enemyAITurn(enemy) {
    if (battleCtx.battleLock) return;
    battleCtx.battleLock = true;
    battleCtx.currentActor = 'enemy';
    try {
      const player = battleCtx.battlePlayer;
      if (!battleCtx.currentBattleEnemy || player.hp <= 0 || enemy.hp <= 0) { battleCtx.battleLock = false; return; }
      player._battleItemUsed = false;

      // 伴侣协战：每场战斗首次敌人回合触发
      if (player.spouse && !player._battleSpouseFirstTurn) {
        player._battleSpouseFirstTurn = true;
        const spouseData = GameData.partners?.find(p => p.npcId === player.spouse);
        if (spouseData) {
          const spAttack = Math.floor(spouseData.attack * 1 + player.level * 0.01);
          const spouseDamage = Math.max(1, spAttack - Math.floor(enemy.defense * 0.3));
          enemy.hp = Math.max(0, enemy.hp - spouseDamage);
          battleCtx._uiAddBattleLog(`${GameData.npcs.find(n => n.id === player.spouse)?.name || '伴侣'} 发起攻击，对${enemy.name}造成 ${spouseDamage} 点伤害！`);
          if (enemy.hp <= 0) {
            battleCtx.battleLock = false;
            BattleRewards.endBattle(true, enemy);
            return;
          }
        }
      }

      BattleStatus.applyTurnStartStatuses(enemy, false);
      BattleStatus.applyTurnStartStatuses(player, true);

      // 眩晕检查
      const isEnemyStunned = enemy.statuses?.some(s => s.id === 'freeze' || s.id === 'stun' || s.id === 'bind');
      if (isEnemyStunned) {
        battleCtx._uiAddBattleLog(`${enemy.name}被控制，无法行动！`);
        if (player._battleSpouseFirstTurn !== undefined) player._battleSpouseFirstTurn = false;
        BattleStatus.applyTurnEndStatuses(player);
        BattleStatus.applyTurnEndStatuses(enemy);
        if (enemy.statuses) enemy.statuses = enemy.statuses.filter(s => s.id !== 'dragon_shield');
        battleCtx._uiRefreshUI(player, enemy);
        battleCtx.battleLock = false;
        return;
      }

      // 青龙特殊逻辑（保留）
      if (enemy.isQinglong) {
        if (!enemy.qinglongFlags) enemy.qinglongFlags = {};
        if (!enemy.qinglongFlags.dragonMightUsed) {
          enemy.qinglongFlags.dragonMightUsed = true;
          Utils.applyStatus(player, 'weaken', 1, 1);
          battleCtx._uiAddBattleLog('青龙发出龙威震慑！你的攻击力暂时降低！');
        }
        enemy.qinglongFlags.turnCount = (enemy.qinglongFlags.turnCount || 0) + 1;
        if (enemyHpPercent(enemy) <= 50 && !enemy.qinglongFlags.rainCalled) {
          enemy.qinglongFlags.rainCalled = true;
          enemy.statuses.push({ id: 'regen', name: '呼风唤雨', duration: 5, stacks: 1, appliedAt: Date.now() });
          battleCtx._uiAddBattleLog('青龙召唤风雨，开始持续回复生命！');
        }
        if (enemyHpPercent(enemy) <= 25 && !enemy.qinglongFlags.soulAwaken) {
          enemy.qinglongFlags.soulAwaken = true;
          enemy.attack = Math.floor(enemy.attack * 1.6);
          enemy.defense = Math.floor(enemy.defense * 0.6);
          battleCtx._uiAddBattleLog('青龙龙魂觉醒！攻击力大幅提升，防御力下降！');
        }
        const dragonShield = Math.floor(enemy.maxHp * 0.15);
        const existingShield = enemy.statuses ? enemy.statuses.find(function(s) { return s.id === 'dragon_shield'; }) : null;
        if (existingShield) {
          existingShield.value = dragonShield;
          existingShield.duration = 1;
        } else {
          if (!enemy.statuses) enemy.statuses = [];
          enemy.statuses.push({ id: 'dragon_shield', name: '龙鳞护体', value: dragonShield, duration: 1, appliedAt: Date.now() });
        }
        battleCtx._uiAddBattleLog('青龙的龙鳞护体，生成' + dragonShield + '点护盾。');
      }

      // ===== 敌人 AI 选招 =====
      let actionType = 'attack';
      let selectedTrick = null;
      const availableSkills = (enemy.skills && enemy.skills.length > 0) 
        ? enemy.skills.filter(function(s) { return !!s; }) 
        : [];
      if (availableSkills.length > 0 && Math.random() < 0.4) {
        var trickId = availableSkills[Math.floor(Math.random() * availableSkills.length)];
        if (!trickId) { actionType = 'attack'; selectedTrick = null; }
        else {
        var trickData = (GameData.tricks || []).find(function(t) { return t && t.id === trickId; });
        if (!trickData && typeof MonstersData !== 'undefined' && MonstersData.monsterTricks) {
          trickData = MonstersData.monsterTricks.find(function(t) { return t && t.id === trickId; });
        }
        if (trickData) {
          var cd = (enemy.cooldowns && enemy.cooldowns[trickId]) ? enemy.cooldowns[trickId] : 0;
          if (cd <= 0 && trickData.type === 'active') {  // 只释放主动技能
            actionType = 'trick';
            selectedTrick = trickData;
            if (!enemy.cooldowns) enemy.cooldowns = {};
            enemy.cooldowns[trickId] = (trickData.cooldown || 3);
          }
        }
        }
      }
      const checkAttacker = Utils.getEnemyCombatStats(enemy);
      const checkDefender = Utils.getPlayerCombatStats(player);
      const trickMultiplier = (selectedTrick && selectedTrick.damageMultiplier > 0) ? selectedTrick.damageMultiplier : 1.0;
      if (Utils.checkHit(checkAttacker, checkDefender)) {
        let damageResult = Utils.calcFinalDamage(enemy, player, trickMultiplier);
        let damage = damageResult.damage;
        if (selectedTrick) {
          battleCtx._uiAddBattleLog(`${enemy.name} 施展「${selectedTrick.name}」！`, 'enemy');
        }

        player.hp = Math.max(0, player.hp - damage);
        if (window._battleAnimFunc && damage > 0) {
          window._battleAnimFunc(damage, false, null, true, damageResult.isCrit);
        }
        // B7：装备反击 — 受击后按反击率概率反击
        if (damage > 0 && player.hp > 0) {
          var pStats2 = Utils.getPlayerBaseStats(player);
          var setEff2 = pStats2.setEffects || {};
          if (setEff2.reflectRate > 0 && Math.random() * 100 < setEff2.reflectRate) {
            var reflectDmg = Math.floor(damage * 0.3);
            enemy.hp = Math.max(0, enemy.hp - reflectDmg);
            battleCtx._uiAddBattleLog('反伤触发！' + enemy.name + ' 受到 ' + reflectDmg + ' 点反弹伤害。');
          }
          
          // B7：装备反击 — 受击后按反击率概率反击
          var specStats = Utils.getPlayerSpecialStats(player);
          var actualCounterRate = (specStats.counterRate || 0);
          if (actualCounterRate > 0 && Math.random() * 100 < actualCounterRate) {
            var counterDmg = Utils.calcFinalDamage(player, enemy, 0.5);
            var cdmg = counterDmg.damage || Math.floor(pStats2.attack * 0.3);
            // 暗器攻击不被反击规则不适用于玩家的反击
            enemy.hp = Math.max(0, enemy.hp - cdmg);
            battleCtx._uiAddBattleLog('⚡ 反击！你对' + enemy.name + '造成 ' + cdmg + ' 点伤害！');
            player.maxSingleDamage = Math.max(player.maxSingleDamage || 0, cdmg);
          }
        }
        // 敌人攻击命中日志
        var enemyHitTemplates = [`${enemy.name}的攻击对你造成了 {damage} 点伤害！`];
        var log = Utils.replaceTemplate(Utils.randomPick(enemyHitTemplates), { enemy: enemy.name, damage: damage });
        battleCtx._uiAddBattleLog(log, 'enemy');
      } else {
        // 敌人攻击未命中日志
        var enemyMissTemplates = [`${enemy.name}的攻击落空了！`];
        var log = Utils.replaceTemplate(Utils.randomPick(enemyMissTemplates), { enemy: enemy.name, damage: 0 });
        battleCtx._uiAddBattleLog(log, 'enemy');
      }


      BattleStatus.applyTurnEndStatuses(player);
      BattleStatus.applyTurnEndStatuses(enemy);
      if (enemy.statuses) enemy.statuses = enemy.statuses.filter(s => s.id !== 'dragon_shield');
      BattleStatus.updateBattleSnapshot();
      battleCtx._uiRefreshUI(player, enemy);

      if (player.hp <= 0) {
        battleCtx.battleLock = false;
        BattleRewards.endBattle(false, enemy);
      } else {
        battleCtx.battleLock = false;
        const battleContainer = document.getElementById('battle-container');
        if (!battleContainer || !document.getElementById('battle-attack')) {
          battleCtx._uiAddBattleLog('轮到你的回合');
          battleCtx._uiShowModal(enemy, true);
        } else {
          battleCtx._uiRefreshUI(player, enemy);
          const logContainer = document.getElementById('battle-log');
          if (logContainer) logContainer.innerHTML = battleCtx.battleLogs.join('<br>');
        }
      }
      // L-15: removed duplicate
    } catch (e) {
      console.error('敌人AI异常', e);
      battleCtx.battleLock = false;
      if (battleCtx.battlePlayer) {
        engine.setState('player', battleCtx.battlePlayer);
        engine.clearBattleState();
      }
      battleCtx.currentBattleEnemy = null;
      battleCtx.currentPlayerTricks = [];
      battleCtx.battleLogs = [];
      ModalManager.hide();
      if (ui) ui.renderPage('jianghu');
    }
  }

  function enemyHpPercent(enemy) {
    return enemy.maxHp > 0 ? (enemy.hp / enemy.maxHp) * 100 : 0;
  }

  return {
    init,
    enemyAITurn
  };
})();