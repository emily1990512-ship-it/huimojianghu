// ==================== 玩家行动控制 ====================
const BattleCore = (function() {
  let engine, ui, GameData, Utils, BalanceData, ModalManager, ToastManager;
  let battleCtx;
  let battleAI;
  let battleRewards;

  function init(deps) {
    engine = deps.engine;
    ui = deps.ui;
    GameData = deps.GameData;
    Utils = deps.Utils;
    BalanceData = deps.BalanceData;
    ModalManager = deps.ModalManager;
    ToastManager = deps.ToastManager;
    battleCtx = deps.battleCtx;
  }

  function setAI(aiModule) { battleAI = aiModule; }
  function setRewards(rewModule) { battleRewards = rewModule; }

  // ========== 从技能描述中自动提取伤害倍率 ==========
  function getDamageMultiplier(trick) {
    if (trick.damageMultiplier !== undefined) return trick.damageMultiplier;
    if (trick.type === 'buff' || trick.type === 'defense' || trick.type === 'passive') return 0;
    if (trick.effectDesc) {
      const match = trick.effectDesc.match(/(\d+\.?\d*)\s*倍/);
      if (match) return parseFloat(match[1]);
      const comboMatch = trick.effectDesc.match(/(\d+)连击[（(](\d+)/);
      if (comboMatch) return parseInt(comboMatch[2]) / 100;
    }
    return 1.0;
  }

  // ========== 逃跑 ==========
  var _escapeAttempts = 0;
  function battleEscape(enemy) {
    if (battleCtx.battleLock) return;
    _escapeAttempts++;
    if (_escapeAttempts <= 2) {
      battleCtx._uiAddBattleLog('战斗刚开始，你无法脱身！');
      return;
    }
    const player = battleCtx.battlePlayer;
    const isBoss = enemy.isBoss || enemy.type === 'boss' || enemy.type === 'worldboss';
    if (isBoss) {
      battleCtx._uiAddBattleLog('面对如此强敌，逃跑是不可能的！');
      return;
    }
    const escapeRate = Math.min(90, 60 + (player.attributes.agi || 10) * 0.5);
    const success = Math.random() * 100 < escapeRate;
    if (success) {
      battleCtx._uiAddBattleLog('你成功逃离了战斗。');
      _escapeAttempts = 0;
      window._clickShieldUntil = Date.now() + 600;
      battleCtx.battleLock = false;
      battleCtx.currentBattleEnemy = null;
      battleCtx.currentPlayerTricks = [];
      battleCtx.battleLogs = [];
      if (window._battleTimeoutId) clearTimeout(window._battleTimeoutId);
      engine.clearBattleState();
      if (window._battleTimeoutId) {
        clearTimeout(window._battleTimeoutId);
        window._battleTimeoutId = null;
      }
      var fsEsc = document.getElementById('battle-fullscreen');
      if (fsEsc) fsEsc.remove();
      ModalManager.hide();
      ui.renderPage('jianghu');
    } else {
      battleCtx._uiAddBattleLog(`逃跑失败！${enemy.name}趁势追击！`);
      if (window._battleTimeoutId) clearTimeout(window._battleTimeoutId);
      battleCtx.battleLock = true;
      window._battleTimeoutId = setTimeout(() => {
        battleCtx.battleLock = false;
        if (battleCtx.currentBattleEnemy && battleCtx.currentBattleEnemy.hp > 0 && player.hp > 0) {
          battleAI.enemyAITurn(enemy);
        }
      }, 500);
    }
  }

  // ========== 绝招选择弹窗 ==========
  function showTrickSelection(enemy) {
    if (battleCtx.battleLock) return;
    const tricks = battleCtx.currentPlayerTricks;
    const player = battleCtx.battlePlayer;
    let html = `<div style="max-height:300px; overflow-y:auto;">`;
    tricks.forEach(t => {
      var hpCostAmount = t.hpCostPercent ? Math.floor(player.maxHp * t.hpCostPercent / 100) : 0;
      const disabled = player.mp < t.mpCost || t.currentCooldown > 0 || (hpCostAmount > 0 && player.hp <= hpCostAmount);
      html += `
        <div style="margin-bottom:10px; padding:8px; background:rgba(0,0,0,0.04); border-radius:4px; border:1px solid rgba(75,55,33,0.4); border-left:3px solid #4b3721;">
          <div style="display:flex; justify-content:space-between; color:#3d2b18;">
            <strong>${t.name}</strong>
            <span style="color:#5a4a32;">💧${t.mpCost}  ⏱️${t.currentCooldown > 0 ? t.currentCooldown + '回合' : '可用'}</span>
          </div>
          <div style="font-size:12px; color:#5a4a32;">${t.effectDesc || ''}</div>
          <button class="btn-small" style="margin-top:5px;" ${disabled ? 'disabled' : ''} data-trick-id="${t.id}">释放</button>
        </div>
      `;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="trick-cancel">取消</button></div>`;
    ModalManager.show(html, '选择绝招');

    document.querySelectorAll('[data-trick-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-trick-id]');
        if (!btn) return;
        const trickId = btn.dataset.trickId;
        const trick = tricks.find(t => t.id === trickId);
        if (trick && player.mp >= trick.mpCost && trick.currentCooldown === 0) {
          ModalManager.hide();
          battleCtx._uiShowModal(enemy, true);
          setTimeout(() => {
            battleAction('trick', enemy, trick);
          }, 50);
        }
      });
    });
    document.getElementById('trick-cancel').addEventListener('click', () => {
      ModalManager.hide();
      battleCtx._uiShowModal(enemy, true);
    });
  }

  // ========== 战斗物品弹窗 ==========
  function showBattleItemModal(enemy) {
    if (battleCtx.battleLock) return;
    const player = battleCtx.battlePlayer;
    const potions = player.inventory.filter(item => {
      const itemData = GameData.items.find(i => i.id === item.id);
      return itemData && itemData.type === 'potion' && item.count > 0;
    });
    if (potions.length === 0) {
      ToastManager.show('没有可用的药品');
      return;
    }
    let html = `<div style="max-height:300px; overflow-y:auto;">`;
    potions.forEach(item => {
      const itemData = GameData.items.find(i => i.id === item.id);
      const disabled = player._battleItemUsed ? 'disabled' : '';
      html += `
        <div style="margin-bottom:8px; padding:8px; background:#1a1a2e; border-radius:8px;">
          <div style="display:flex; justify-content:space-between;">
            <span><strong>${itemData.name}</strong> ×${item.count}</span>
            <span style="color:#aaa;">${itemData.effect?.hp ? '❤️+' + itemData.effect.hp : ''} ${itemData.effect?.mp ? '💧+' + itemData.effect.mp : ''}</span>
          </div>
          <button class="btn-small battle-use-item-btn" data-item-id="${item.id}" ${disabled}>使用</button>
        </div>
      `;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="battle-item-cancel">取消</button></div>`;
    ModalManager.show(html, '使用物品');
    document.getElementById('battle-item-cancel').addEventListener('click', () => {
      ModalManager.hide();
      battleCtx._uiShowModal(enemy, true);
    });
    document.querySelectorAll('.battle-use-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const itemId = e.target.dataset.itemId;
        ModalManager.hide();
        battleCtx._uiShowModal(enemy, true);
        setTimeout(() => {
          battleUseItem(itemId, enemy);
        }, 50);
      });
    });
  }

  // ========== 使用物品 ==========
  function battleUseItem(itemId, enemy) {
    const player = battleCtx.battlePlayer;
    const item = player.inventory.find(i => i.id === itemId);
    if (!item) return;
    const itemData = GameData.items.find(i => i.id === itemId);
    if (!itemData) return;
    if (itemData.effect?.hp) {
      player.hp = Math.min(player.maxHp, player.hp + itemData.effect.hp);
      battleCtx._uiAddBattleLog(`你使用了${itemData.name}，恢复了 ${itemData.effect.hp} 点生命。`);
    }
    if (itemData.effect?.mp) {
      player.mp = Math.min(player.maxMp, player.mp + itemData.effect.mp);
      battleCtx._uiAddBattleLog(`你使用了${itemData.name}，恢复了 ${itemData.effect.mp} 点内力。`);
    }
    item.count--;
    if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== itemId);
    player._battleItemUsed = true;
    battleCtx._uiRefreshUI(player, enemy);
    if (enemy.hp > 0 && player.hp > 0) {
      battleCtx.battleLock = true;
      if (window._battleTimeoutId) clearTimeout(window._battleTimeoutId);
      window._battleTimeoutId = setTimeout(() => {
        battleCtx.battleLock = false;
        if (battleCtx.currentBattleEnemy && battleCtx.currentBattleEnemy.hp > 0 && player.hp > 0) {
          battleAI.enemyAITurn(enemy);
        }
      }, 500);
    }
  }

  // ========== 玩家行动（攻击/绝招） ==========
  function battleAction(action, enemy, trick = null) {
    if (battleCtx.battleLock) return;
    battleCtx.battleLock = true;
    var log = "";  // L-05: initialized at top
    battleCtx.currentActor = 'player';
    try {
      const player = battleCtx.battlePlayer;
      if (!player._battleRoundCounters) player._battleRoundCounters = { lifestealTotal: 0 };
      player._battleRoundCounters.lifestealTotal = 0;
      player._battleItemUsed = false;
      BattleStatus.applyTurnStartStatuses(player, true);
      if (enemy) BattleStatus.applyTurnStartStatuses(enemy, false);

      const isPlayerStunned = player.statuses && player.statuses.some(function(s) { return s.id === 'freeze' || s.id === 'stun' || s.id === 'bind'; });
      if (isPlayerStunned) {
        battleCtx._uiAddBattleLog('你无法行动！');
        BattleStatus.applyTurnEndStatuses(player);
        BattleStatus.applyTurnEndStatuses(enemy);
        if (enemy.statuses) enemy.statuses = enemy.statuses.filter(function(s) { return s.id !== 'dragon_shield'; });
        battleCtx._uiRefreshUI(player, enemy);
        battleCtx.battleLock = false;
        if (player.hp > 0 && enemy.hp > 0) {
          setTimeout(function() {
            if (battleCtx.currentBattleEnemy && player.hp > 0 && enemy.hp > 0) battleAI.enemyAITurn(enemy);
          }, 800);
        }
        return;
      }

      battleCtx._uiRefreshUI(player, enemy);
      if (player.hp <= 0) { battleCtx.battleLock = false; battleRewards.endBattle(false, enemy); return; }
      if (enemy.hp <= 0) { battleCtx.battleLock = false; battleRewards.endBattle(true, enemy); return; }

      var log = '';

      if (action === 'attack') {
        var attacker = Utils.getPlayerCombatStats(player);
        var defender = Utils.getEnemyCombatStats(enemy);

        // ===== 五行克制判定 =====
        var activeSkillId2 = player.activeSkills.weapon || player.activeSkills.fist;
        var playerAffinity = (GameData.combatStyleAffinities && activeSkillId2) ? GameData.combatStyleAffinities[activeSkillId2] : null;
        var enemyAffinity = (GameData.monsterAffinities && enemy.id) ? GameData.monsterAffinities[enemy.id] : null;
        var affinityMultiplier = 1.0;
        var affinityLog = '';
        if (playerAffinity && enemyAffinity) {
          if (playerAffinity === 'gang' && enemyAffinity === 'rou') { affinityMultiplier = 1.20; affinityLog = '刚克柔！伤害+20%'; }
          else if (playerAffinity === 'rou' && enemyAffinity === 'du') { affinityMultiplier = 1.20; affinityLog = '柔克毒！免疫本轮负面状态'; }
          else if (playerAffinity === 'du' && enemyAffinity === 'gang') { affinityMultiplier = 1.20; Utils.applyStatus(enemy, 'poison', 2, 1); affinityLog = '毒克刚！附加1层中毒'; }
        }
        if (affinityLog) battleCtx._uiAddBattleLog(affinityLog);

        // ===== 内力护体判定 =====
        var mpShield = (GameData.combatStyles && GameData.combatStyles.mpShield) ? GameData.combatStyles.mpShield : {};
        var mpRatio = player.maxMp > 0 ? player.mp / player.maxMp : 1;
        var mpShieldMultiplier = 1.0;
        if (mpRatio > (mpShield.highThreshold || 0.5)) { mpShieldMultiplier = 1.0 - (mpShield.highReduction || 0.05); }
        else if (mpRatio < (mpShield.lowThreshold || 0.2)) { mpShieldMultiplier = 1.0 + (mpShield.lowPenalty || 0.20); }

        var baseDmgMultiplier = 1.0 * affinityMultiplier;
        // 读书识字·杀/死：消耗buff，附加下次攻击效果
        var literacyComprehension = player.comprehension || 10;
        var literacyBonusDmg = 0;
        var literacyDeathDmg = 0;
        var literacySureHit = false;
        if (player.statuses) {
          var killBuff2 = player.statuses.find(function(s) { return s.id === "literacy_kill"; });
          if (killBuff2) {
            literacySureHit = true;
            literacyBonusDmg = literacyComprehension * 3;
            player.statuses = player.statuses.filter(function(s) { return s.id !== "literacy_kill"; });
            battleCtx._uiAddBattleLog("「杀」字真言发动！本次攻击必定命中，附加" + literacyBonusDmg + "点伤害。");
            var enemyContainerK = document.getElementById("battle-enemy-container");
            if (enemyContainerK && literacyBonusDmg > 0) {
              var shaChar = document.createElement("div");
              shaChar.textContent = "杀";
              shaChar.style.cssText = "position:absolute;left:50%;top:30%;font-size:56px;font-weight:900;color:#cc3232;text-shadow:0 0 40px #cc3232;pointer-events:none;z-index:20;animation:fxShaStrike 0.8s ease-out forwards;";
              enemyContainerK.appendChild(shaChar);
              setTimeout(function() { shaChar.remove(); }, 900);
            }
          }
          var deathBuff2 = player.statuses.find(function(s) { return s.id === "literacy_death"; });
          if (deathBuff2) {
            literacyDeathDmg = Math.floor(enemy.maxHp * 0.10);
            player.statuses = player.statuses.filter(function(s) { return s.id !== "literacy_death"; });
            battleCtx._uiAddBattleLog("「死」字真言发动！附加" + literacyDeathDmg + "点伤害（目标最大生命10%）。");
            var enemyContainerS = document.getElementById("battle-enemy-container");
            var fsSi = document.getElementById("battle-fullscreen");
            if (enemyContainerS) {
              var siChar = document.createElement("div");
              siChar.textContent = "死";
              siChar.style.cssText = "position:absolute;left:50%;top:-60px;font-size:64px;font-weight:900;color:#1a1a1a;text-shadow:0 0 30px #000;pointer-events:none;z-index:20;animation:fxSiDrop 0.6s ease-in forwards;";
              enemyContainerS.appendChild(siChar);
              setTimeout(function() { siChar.remove(); }, 700);
              enemyContainerS.style.transition = "transform 0.15s ease-in";
              enemyContainerS.style.transform = "scaleY(0.6)";
              setTimeout(function() { enemyContainerS.style.transform = ""; enemyContainerS.style.transition = "transform 0.4s ease-out"; }, 200);
            }
            if (fsSi) { fsSi.style.filter = "brightness(0.5)"; setTimeout(function() { fsSi.style.filter = ""; }, 500); }
          }
        }
        if (literacySureHit || Utils.checkHit(attacker, defender)) {
          var damageResult = Utils.calcFinalDamage(player, enemy, 1.0);
          var damage = damageResult.damage;
          if (literacyBonusDmg > 0) { damage += literacyBonusDmg; literacyBonusDmg = 0; }
          if (literacyDeathDmg > 0) { damage += literacyDeathDmg; enemy.hp = Math.max(0, enemy.hp - literacyDeathDmg); literacyDeathDmg = 0; }
          if (enemy.damageCapRatio) {
            var cap = enemy.maxHp * enemy.damageCapRatio;
            if (damage > cap) damage = Math.floor(cap);
          }
          if (enemy.isQinglong && damage > 0) {
            var actualDamage = Math.min(damage, enemy.damageCapRatio ? Math.floor(enemy.maxHp * enemy.damageCapRatio) : damage);
            ui.updateQuestProgress('boss_damage', 'boss_qinglong', actualDamage);
          }
          var freezeIdx = enemy.statuses ? enemy.statuses.findIndex(function(s) { return s.id === 'freeze'; }) : -1;
          if (freezeIdx !== -1) {
            damage = Math.floor(damage * 1.5);
            enemy.statuses.splice(freezeIdx, 1);
            battleCtx._uiAddBattleLog('冰冻破碎！' + enemy.name + '受到了额外伤害！');
          }
          // B3：青龙护盾 — 玩家攻击Boss时护盾吸收伤害
          var shieldStatus = enemy.statuses ? enemy.statuses.find(function(s) { return s.id === 'dragon_shield'; }) : null;
          if (shieldStatus && damage > 0) {
            var absorb = Math.min(damage, shieldStatus.value);
            damage -= absorb;
            shieldStatus.value -= absorb;
            battleCtx._uiAddBattleLog('龙鳞护体吸收了 ' + absorb + ' 点伤害！');
            if (shieldStatus.value <= 0) enemy.statuses = enemy.statuses.filter(function(s) { return s.id !== 'dragon_shield'; });
          }
          // B7：真伤 — 无视护盾和防御的额外固定伤害
          var trueDmg = (damageResult.trueDamage || 0);
          if (trueDmg > 0) {
            enemy.hp = Math.max(0, enemy.hp - trueDmg);
            damage += trueDmg;
          }
            // ===== P09：普攻连击判定 =====
            var comboRate = attacker.comboRate || 0;
            var maxComboHits = 3;
            var comboTracker = { hits: 1 };

            while (comboRate > 0 && comboTracker.hits < maxComboHits && enemy.hp > 0) {
              if (Math.random() * 100 >= comboRate) break;
              var comboMultiplier = comboTracker.hits === 1 ? 0.8 : 0.7;
              if (!Utils.checkHit(attacker, defender)) break;
              var comboDmgResult = Utils.calcFinalDamage(player, enemy, comboMultiplier);
              var comboDmg = comboDmgResult.damage;
              if (enemy.damageCapRatio) {
                var cap3 = enemy.maxHp * enemy.damageCapRatio;
                if (comboDmg > cap3) comboDmg = Math.floor(cap3);
              }
              enemy.hp = Math.max(0, enemy.hp - comboDmg);
              damage += comboDmg;
              comboTracker.hits++;
              battleCtx._uiAddBattleLog('⚡ 装备连击触发！额外造成 ' + comboDmg + ' 点伤害。（第' + comboTracker.hits + '击）');
              if (comboDmgResult.trueDamage > 0) {
                enemy.hp = Math.max(0, enemy.hp - comboDmgResult.trueDamage);
                damage += comboDmgResult.trueDamage;
              }
            }
            // ----- P09 连击判定结束 -----
            enemy.hp = Math.max(0, enemy.hp - damage);
            // 记录最高单次伤害（修复 M5）
            player.maxSingleDamage = Math.max(player.maxSingleDamage || 0, damage);
            if (window._battleAnimFunc) window._battleAnimFunc(damage, false, null, false, damageResult.isCrit);
            var attackType = player.activeSkills.weapon
            ? (GameData.skills.find(function(s) { return s.id === player.activeSkills.weapon; }) || {}).type || 'fist'
            : 'fist';
          // 从技能文本池获取当前武学的攻击文本
          var activeSkillId = player.activeSkills.weapon || player.activeSkills.fist;
          var skillTextData = GameData.skillTexts && activeSkillId ? GameData.skillTexts[activeSkillId] : null;
          var atkType = attackType || 'fist';
          var hitDescs = [];
          var missDescs = [];
          var critDescs = [];

          if (skillTextData) {
            // 从武学的第一个可用绝招的 cast 文本中取（若无则 fallback）
            var trickKeys = Object.keys(skillTextData).filter(function(k) { return k.startsWith('trick_'); });
            if (trickKeys.length > 0) {
              var firstTrick = skillTextData[trickKeys[0]];
              hitDescs = (firstTrick && firstTrick.cast) || [];
              critDescs = (firstTrick && firstTrick.crit) || [];
            }
          }
          // fallback 到通用文本
          if (hitDescs.length === 0) hitDescs = (GameData.textPools.attack[atkType] && GameData.textPools.attack[atkType].hit) || ['你对{enemy}造成 {damage} 点伤害！'];
          if (critDescs.length === 0) critDescs = (GameData.textPools.attack[atkType] && GameData.textPools.attack[atkType].crit) || ['暴击！对{enemy}造成 {damage} 点伤害！'];

          if (damageResult.isCrit) {
            log = Utils.replaceTemplate(Utils.randomPick(critDescs), { enemy: enemy.name, damage: damage });
          } else {
            log = Utils.replaceTemplate(Utils.randomPick(hitDescs), { enemy: enemy.name, damage: damage });
          }
        } else {
          var missAttackType = player.activeSkills.weapon
            ? (GameData.skills.find(function(s) { return s.id === player.activeSkills.weapon; }) || {}).type || 'fist'
            : 'fist';
          var skillTextMiss = null;
          if (GameData.skillTexts && activeSkillId && GameData.skillTexts[activeSkillId]) {
            var trickKeys2 = Object.keys(GameData.skillTexts[activeSkillId]).filter(function(k) { return k.startsWith('trick_'); });
            if (trickKeys2.length > 0) {
              var firstTrick2 = GameData.skillTexts[activeSkillId][trickKeys2[0]];
              skillTextMiss = (firstTrick2 && firstTrick2.dodge) ? firstTrick2.dodge : null;
            }
          }
          var missTemplates = skillTextMiss || (GameData.textPools.attack[missAttackType] && GameData.textPools.attack[missAttackType].miss) || ['你的攻击落空了！'];
          log = Utils.randomPick(missTemplates).replace(/{enemy}/g, enemy.name);
        }
        // S-02：装备特殊属性 — 普攻命中后触发bleed/freeze/lifesteal
        if (action === 'attack' && damage > 0) {
          var pStats = Utils.getPlayerBaseStats(player);
          var setEff = pStats.setEffects || {};

          // bleed：装备流血率触发
          if (setEff.bleed > 0 && Math.random() * 100 < setEff.bleed) {
            Utils.applyStatus(enemy, 'bleed', 3, 1);
            battleCtx._uiAddBattleLog('装备流血触发！' + enemy.name + '开始流血。');
          }

          // freezeRate：装备冰冻率触发
          if (setEff.freezeRate > 0 && Math.random() * 100 < setEff.freezeRate) {
            var alreadyFrozen = enemy.statuses && enemy.statuses.some(function(s) { return s.id === 'freeze'; });
            if (!alreadyFrozen) {
              Utils.applyStatus(enemy, 'freeze', 1, 1);
              battleCtx._uiAddBattleLog('寒气侵袭！' + enemy.name + '被冰冻了！');
            }
          }

          // lifesteal：装备吸血率回复
          var equipLifesteal = (setEff.lifesteal || 0) / 100;
          if (equipLifesteal > 0) {
            var healAmt = Math.floor(damage * equipLifesteal);
            if (healAmt > 0) {
              player.hp = Math.min(player.maxHp, player.hp + healAmt);
              battleCtx._uiAddBattleLog('吸血恢复 ' + healAmt + ' 点生命！');
            }
          }
        }
        battleCtx.currentPlayerTricks.forEach(function(t) { if (t.currentCooldown > 0) t.currentCooldown--; });

      } else if (action === 'trick' && trick) {
        if (player.mp < trick.mpCost) {
          log = '内力不足！'; battleCtx.battleLock = false; battleCtx._uiRefreshUI(player, enemy); return;
        }
        if (trick.currentCooldown > 0) {
          log = '绝招冷却中！'; battleCtx.battleLock = false; battleCtx._uiRefreshUI(player, enemy); return;
        }
        // HP消耗技能检查
        if (trick.hpCostPercent) {
          const hpCost = Math.floor(player.maxHp * trick.hpCostPercent / 100);  // F02：使用最大HP而非当前HP
          if (player.hp <= hpCost) {
            log = '气血不足！'; battleCtx.battleLock = false; battleCtx._uiRefreshUI(player, enemy); return;
          }
          player.hp -= hpCost;
        }
        player.mp -= trick.mpCost;

        // 武器-外功匹配检测：剑不能用刀法，刀不能用棍法等
        var equippedWeaponType = null;
        if (player.activeSkills.weapon) {
          var ws = GameData.skills.find(function(s) { return s.id === player.activeSkills.weapon; });
          equippedWeaponType = ws ? ws.type : null;
        }
        var trickSkillType = trick.skillType || (trick.skillId ? (GameData.skills.find(function(s) { return s.id === trick.skillId; }) || {}).type : null);
        if (equippedWeaponType && trickSkillType && equippedWeaponType !== trickSkillType && trickSkillType !== 'internal' && trickSkillType !== 'lightfoot' && trickSkillType !== 'knowledge') {
          log = '武器与外功不匹配！' + equippedWeaponType + '无法使用' + trickSkillType + '招式。';
          battleCtx._uiAddBattleLog(log);
          battleCtx.battleLock = false;
          battleCtx._uiRefreshUI(player, enemy);
          return;
        }

        // ===== 五行克制 + 内力护体作用于绝招 =====
        var activeSkillId3 = player.activeSkills.weapon || player.activeSkills.fist;
        var playerAff2 = (GameData.combatStyleAffinities && activeSkillId3) ? GameData.combatStyleAffinities[activeSkillId3] : null;
        var enemyAff2 = (GameData.monsterAffinities && enemy.id) ? GameData.monsterAffinities[enemy.id] : null;
        var affMultiplier = 1.0;
        if (playerAff2 && enemyAff2) {
          if (playerAff2 === 'gang' && enemyAff2 === 'rou') { affMultiplier = 1.20; battleCtx._uiAddBattleLog('刚克柔！绝招伤害+20%'); }
          else if (playerAff2 === 'rou' && enemyAff2 === 'du') { affMultiplier = 1.20; battleCtx._uiAddBattleLog('柔克毒！绝招免疫本轮负面状态'); }
          else if (playerAff2 === 'du' && enemyAff2 === 'gang') { affMultiplier = 1.20; Utils.applyStatus(enemy, 'poison', 2, 1); battleCtx._uiAddBattleLog('毒克刚！附加1层中毒'); }
        }

        var baseMultiplier = getDamageMultiplier(trick) * affMultiplier;
        var comboHits = 1;
        var comboMultipliers = [baseMultiplier];
        if (trick.tags && trick.tags.indexOf('combo') !== -1) {
          comboHits = 3;
          comboMultipliers = [baseMultiplier, baseMultiplier * 0.8, baseMultiplier * 0.7];
        }

        var comboDamageList = [];
        var comboFreezeBreak = false;
        for (var hit = 0; hit < comboHits; hit++) {
          var attackerStats2 = Utils.getPlayerCombatStats(player);
          var defenderStats2 = Utils.getEnemyCombatStats(enemy);
          if (!Utils.checkHit(attackerStats2, defenderStats2)) continue;
          var damageResult2 = Utils.calcFinalDamage(player, enemy, comboMultipliers[hit]);
          var dmg = damageResult2.damage;
          if (enemy.damageCapRatio) {
            var cap2 = enemy.maxHp * enemy.damageCapRatio;
            if (dmg > cap2) dmg = Math.floor(cap2);
          }
          var freezeIdx2 = enemy.statuses ? enemy.statuses.findIndex(function(s) { return s.id === 'freeze'; }) : -1;
          if (freezeIdx2 !== -1 && !comboFreezeBreak) {
            dmg = Math.floor(dmg * 1.5);
            enemy.statuses.splice(freezeIdx2, 1);
            comboFreezeBreak = true;
            battleCtx._uiAddBattleLog('冰冻破碎！' + enemy.name + '受到额外伤害！');
          }
          enemy.hp = Math.max(0, enemy.hp - dmg);
          comboDamageList.push(dmg);
          if (lcBonus2 > 0) { dmg += lcBonus2; lcBonus2 = 0; battleCtx._uiAddBattleLog("「杀」字真言附加 " + ((player.comprehension||10)*3) + " 点伤害！"); }
          if (ldBonus2 > 0) { dmg += ldBonus2; ldBonus2 = 0; battleCtx._uiAddBattleLog("「死」字真言附加 " + Math.floor(enemy.maxHp*0.10) + " 点伤害！"); }
        }
        var totalDamage = comboDamageList.reduce(function(a,b){return a+b;}, 0);
        if (comboDamageList.length > 0 && window._battleAnimFunc) {
          window._battleAnimFunc(totalDamage, false, null, false, damageResult2 && damageResult2.isCrit);
        }

          // 吸血处理（总伤害计算后统一吸血）
          if (trick.tags && trick.tags.indexOf('lifesteal') !== -1 && totalDamage > 0) {
            var pStatsL = Utils.getPlayerBaseStats(player);
            var setEffL = pStatsL.setEffects || {};
            var equipLifesteal = (setEffL.lifesteal || 0) / 100;
            var healAmount = Math.floor(totalDamage * equipLifesteal);
          var maxHealPerTurn = Math.floor(player.maxHp * 0.2);
          player.hp = Math.min(player.maxHp, player.hp + Math.min(healAmount, maxHealPerTurn));
          battleCtx._uiAddBattleLog('你吸取了 ' + Math.min(healAmount, maxHealPerTurn) + ' 点生命！');
        }

        // 施加状态
        // 读书识字·四字真言
        if (trick.id === "trick_lit_ding") {
          Utils.applyStatus(enemy, "freeze", 1, 1);
          battleCtx._uiAddBattleLog('「定」敌人被强制定身，无法行动！');
          // 定·特效：敌人容器冰框 + SVG线条变蓝 + 冻僵抖动
          var enemyContainerD = document.getElementById("battle-enemy-container");
          if (enemyContainerD) {
            var dingChar = document.createElement("div");
            dingChar.textContent = "定";
            dingChar.style.cssText = "position:absolute;left:50%;top:20%;transform:translate(-50%,-50%);font-size:48px;font-weight:900;color:#5bc0de;text-shadow:0 0 30px #5bc0de;pointer-events:none;z-index:20;animation:fxCharAppear 1.2s ease-out forwards;";
            enemyContainerD.appendChild(dingChar);
            setTimeout(function() { dingChar.remove(); }, 1300);
            var iceFrame = document.createElement("div");
            iceFrame.className = "fx-ice-prison";
            enemyContainerD.appendChild(iceFrame);
            setTimeout(function() { iceFrame.remove(); }, 700);
            var svgD = enemyContainerD.querySelector("svg");
            if (svgD) {
              var svgLines = svgD.querySelectorAll("line,circle,ellipse");
              for (var sl = 0; sl < svgLines.length; sl++) {
                svgLines[sl].style.stroke = "#5bc0de";
                svgLines[sl].style.transition = "stroke 0.4s";
              }
            }
            enemyContainerD.classList.add("frozen");
          }
        } else if (trick.id === "trick_lit_sha") {
          Utils.applyStatus(player, "literacy_kill", 99, 1);
          battleCtx._uiAddBattleLog('「杀」杀意凝聚，下一次攻击必定命中并附加' + ((player.comprehension || 10) * 3) + '点伤害。');
        } else if (trick.id === "trick_lit_sheng") {
          var hpHealLit = Math.floor(player.maxHp * 0.10);
          var mpHealLit = Math.floor(player.maxMp * 0.20);
          player.hp = Math.min(player.maxHp, player.hp + hpHealLit);
          player.mp = Math.min(player.maxMp, player.mp + mpHealLit);
          battleCtx._uiAddBattleLog('「生」生生不息，恢复了 ' + hpHealLit + ' 点生命和 ' + mpHealLit + ' 点内力。');
          // 生·特效：玩家容器绿光 + 6粒子飘散
          var playerContainer2 = document.getElementById("battle-player-container");
          if (playerContainer2) {
            var shengChar = document.createElement("div");
            shengChar.textContent = "生";
            shengChar.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:40px;font-weight:900;color:#6bff6b;text-shadow:0 0 30px #6bff6b;pointer-events:none;z-index:20;animation:fxShengBloom 1.5s ease-out forwards;";
            playerContainer2.appendChild(shengChar);
            setTimeout(function() { shengChar.remove(); }, 1600);
            for (var pp = 0; pp < 6; pp++) {
              var particle = document.createElement("span");
              particle.textContent = "生";
              var pAngle = (pp / 6) * Math.PI * 2;
              var pDist = 35 + Math.random() * 35;
              particle.style.cssText = "position:absolute;left:50%;top:50%;font-size:14px;color:#6bff6b;pointer-events:none;z-index:19;animation:fxParticleScatter 1s ease-out forwards;";
              particle.style.setProperty("--px", Math.cos(pAngle) * pDist + "px");
              particle.style.setProperty("--py", Math.sin(pAngle) * pDist + "px");
              playerContainer2.appendChild(particle);
              (function(p) { setTimeout(function() { p.remove(); }, 1100); })(particle);
            }
            playerContainer2.style.boxShadow = "0 0 30px #6bff6b";
            setTimeout(function() { playerContainer2.style.boxShadow = ""; }, 800);
          }
        } else if (trick.id === "trick_lit_si") {
          Utils.applyStatus(player, "literacy_death", 99, 1);
          battleCtx._uiAddBattleLog('「死」判官落笔，下一次攻击附加目标最大生命值10%的伤害。');
        } else if (trick.tags) {
          if (trick.tags.indexOf('freeze') !== -1) Utils.applyStatus(enemy, 'freeze', 1, 1);
          if (trick.tags.indexOf('poison') !== -1) Utils.applyStatus(enemy, 'poison', 3, 2);
          if (trick.tags.indexOf('frost') !== -1) Utils.applyStatus(enemy, 'frost', 2, 1);
          if (trick.tags.indexOf('armorBreak') !== -1) Utils.applyStatus(enemy, 'armorBreak', 3, 1);
          if (trick.tags.indexOf('bind') !== -1) Utils.applyStatus(enemy, 'bind', 2, 1);
          if (trick.tags.indexOf('stun') !== -1) Utils.applyStatus(enemy, 'stun', 1, 1);
          if (trick.tags.indexOf('weaken') !== -1) Utils.applyStatus(enemy, 'weaken', 3, 1);
          if (trick.tags.indexOf('bleed') !== -1) Utils.applyStatus(enemy, 'bleed', 3, 1);
          if (trick.tags.indexOf('trueDamage') !== -1) {
            var extraTrueDmg = Math.floor(player.attack * 0.3);
            enemy.hp = Math.max(0, enemy.hp - extraTrueDmg);
            totalDamage += extraTrueDmg;
            battleCtx._uiAddBattleLog('附加真实伤害 ' + extraTrueDmg + ' 点！');
          }
          if (trick.tags.indexOf('amplify') !== -1 || trick.tags.indexOf('buff') !== -1) {
            Utils.applyStatus(player, 'amplify', 3, 1, player.attack * 0.1);
          }
        }

        trick.currentCooldown = trick.cooldown;
        battleCtx.currentPlayerTricks.forEach(function(t) {
          if (t.id !== trick.id && t.currentCooldown > 0) t.currentCooldown--;
        });

        // 从技能文本池获取绝招的描述
        var ttData = GameData.skillTexts && trick.skillId ? GameData.skillTexts[trick.skillId] : null;
        var trickTextData = ttData ? ttData[trick.id] : null;
        if (trickTextData && trickTextData.cast && trickTextData.cast.length > 0) {
          log = Utils.replaceTemplate(Utils.randomPick(trickTextData.cast), { enemy: enemy.name, damage: totalDamage });
        } else {
          log = '你施展「' + trick.name + '」，对' + enemy.name + '造成 ' + totalDamage + ' 点伤害。';
        }
        // 把绝招名传给动画
        if (battleCtx._uiPlayTrickAnim) battleCtx._uiPlayTrickAnim(trick.name);
      }

      BattleStatus.applyTurnEndStatuses(player);
      BattleStatus.applyTurnEndStatuses(enemy);
      battleCtx._uiRefreshUI(player, enemy);
      BattleStatus.updateBattleSnapshot();
      battleCtx._uiAddBattleLog(log);

      if (enemy.hp <= 0) { battleCtx.battleLock = false; battleRewards.endBattle(true, enemy); return; }

      if (player.hp > 0 && enemy.hp > 0) {
        battleCtx.battleLock = true;
        window._battleAITimeoutId = setTimeout(function() {
          try {
            if (battleCtx.currentBattleEnemy && player.hp > 0 && enemy.hp > 0) {
              battleCtx.battleLock = false;
              battleAI.enemyAITurn(enemy);
            }
          } catch (e) {
            console.error('敌人AI异常', e);
            battleCtx.battleLock = false;
            engine.setState('player', battleCtx.battlePlayer);
            engine.clearBattleState();
            var fs2 = document.getElementById('battle-fullscreen'); if (fs2) fs2.remove();
            ModalManager.hide();
            ui.renderPage('jianghu');
          }
        }, 1000);
      }
    } catch (e) {
      console.error('玩家行动异常', e);
      battleCtx.battleLock = false;
      ToastManager.show('战斗异常，已自动恢复');
    }
  }

  // ========== 运功调息 ==========
  function battleMeditate(enemy) {
    if (battleCtx.battleLock) return;
    if (!battleCtx._meditateCount) battleCtx._meditateCount = 0;
    if (battleCtx._meditateCount >= 3) {
      battleCtx._uiAddBattleLog('冥想次数已用尽！');
      return;
    }
    battleCtx._meditateCount++;
    var player = battleCtx.battlePlayer;
    if (!player._meditateCooldown) player._meditateCooldown = 0;
    if (player._meditateCooldown > 0) { ToastManager.show('运功调息冷却中（' + player._meditateCooldown + '回合）'); return; }
    var recoverMp = Math.floor(player.maxMp * 0.30);
    player.mp = Math.min(player.maxMp, player.mp + recoverMp);
    player._meditateCooldown = 3;
    battleCtx._uiAddBattleLog('你盘膝闭目，丹田真气流转，恢复了 ' + recoverMp + ' 点内力。');
    battleCtx._uiRefreshUI(player, enemy);
    battleCtx.currentPlayerTricks.forEach(function(t) { if (t.currentCooldown > 0) t.currentCooldown--; });
    if (enemy.hp > 0 && player.hp > 0) {
      battleCtx.battleLock = true;
      setTimeout(function() {
        battleCtx.battleLock = false;
        if (battleCtx.currentBattleEnemy && player.hp > 0 && enemy.hp > 0) battleAI.enemyAITurn(enemy);
      }, 800);
    }
  }

  return {
    init,
    setAI,
    setRewards,
    battleAction,
    _resetEscape: function() { _escapeAttempts = 0; },
    battleEscape,
    showTrickSelection,
    showBattleItemModal,
    battleUseItem,
    battleMeditate: battleMeditate
  };
})();