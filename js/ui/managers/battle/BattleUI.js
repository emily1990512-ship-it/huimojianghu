// ==================== 战斗界面渲染 ====================
const BattleUI = (function() {
  let engine, ui, ModalManager, ToastManager;
  let battleCtx;

  // ===== 主角立绘路径（从 player.activeSkin 读取） =====
  var playerAvatarSrc = 'wuxialihui/player-avatar.png';

  function getPlayerAvatarSrc() {
    if (engine) {
      var player = engine.getState('player');
      if (player && player.activeSkin) return player.activeSkin;
    }
    return playerAvatarSrc;
  }

  function init(deps) {
    engine = deps.engine;
    ui = deps.ui;
    ModalManager = deps.ModalManager;
    ToastManager = deps.ToastManager;
    battleCtx = deps.battleCtx;
    battleCtx._uiAddBattleLog = addBattleLog;
  }

  function refreshBattleUI(player, enemy) {
    // 本函数仅在旧弹窗模式使用，全屏模式不再调用
    const pHp = document.getElementById('battle-player-hp');
    const pHpBar = document.getElementById('battle-player-hp-bar');
    const pMp = document.getElementById('battle-player-mp');
    const pMpBar = document.getElementById('battle-player-mp-bar');
    const pAtk = document.getElementById('battle-player-atk');
    const pDef = document.getElementById('battle-player-def');
    const pSpd = document.getElementById('battle-player-spd');
    const pHit = document.getElementById('battle-player-hit');
    const eHp = document.getElementById('battle-enemy-hp');
    const eHpBar = document.getElementById('battle-enemy-hp-bar');
    const eAtk = document.getElementById('battle-enemy-atk');
    const eDef = document.getElementById('battle-enemy-def');
    const eSpd = document.getElementById('battle-enemy-spd');
    const eHit = document.getElementById('battle-enemy-hit');
    if (pHp) pHp.textContent = player.hp;
    if (pHpBar) pHpBar.style.width = (player.maxHp > 0 ? player.hp / player.maxHp * 100 : 0) + '%';
    if (pMp) pMp.textContent = player.mp;
    if (pMpBar) pMpBar.style.width = (player.maxMp > 0 ? player.mp / player.maxMp * 100 : 0) + '%';
    if (pAtk) pAtk.textContent = Utils.getPlayerCombatStats(player).attack;
    if (pDef) pDef.textContent = Utils.getPlayerCombatStats(player).defense;
    if (pSpd) pSpd.textContent = (player.attributes?.agi || 10) + (player.skills.find(s=>s.id==='basic_lightfoot')?.level||0) * 0.3;
    if (pHit) pHit.textContent = Utils.getPlayerCombatStats(player).hitRate + '%';
    if (eHp) eHp.textContent = enemy.hp;
    if (eHpBar) eHpBar.style.width = (enemy.maxHp > 0 ? enemy.hp / enemy.maxHp * 100 : 0) + '%';
    if (eAtk) eAtk.textContent = Utils.getEnemyCombatStats(enemy).attack;
    if (eDef) eDef.textContent = Utils.getEnemyCombatStats(enemy).defense;
    if (eSpd) eSpd.textContent = (enemy.agi || enemy.level*0.5+5);
    if (eHit) eHit.textContent = (enemy.hitRate || 70) + '%';
    const renderStatuses = (unit) => {
      if (!unit.statuses || unit.statuses.length === 0) return '无';
      return unit.statuses.map(s => `${s.name}${s.stacks > 1 ? `(${s.stacks})` : ''}(${s.duration}回合)`).join(' ');
    };
    const pStatus = document.getElementById('battle-player-status');
    if (pStatus) pStatus.textContent = renderStatuses(player);
    const eStatus = document.getElementById('battle-enemy-status');
    if (eStatus) eStatus.textContent = renderStatuses(enemy);
  }

  function addBattleLog(message, type) {
    if (!type) type = battleCtx.currentActor;
    // ===== 招式emoji美化 =====
    var iconMap = { sword:'🗡️', blade:'🔪', fist:'👊', staff:'🏑', spear:'🔱', dart:'🎯' };
    var activeSkill = battleCtx.battlePlayer && battleCtx.battlePlayer.activeSkills ? (battleCtx.battlePlayer.activeSkills.weapon || battleCtx.battlePlayer.activeSkills.fist) : null;
    var skillData = activeSkill ? (GameData.skills && GameData.skills.find(function(s){return s.id===activeSkill})) : null;
    var icon = skillData && iconMap[skillData.type] ? iconMap[skillData.type] : '⚔️';
    var prefix = type === 'player' ? icon + ' ' : '👾 ';
    const cssClass = type === 'player' ? 'log-player' : (type === 'enemy' ? 'log-enemy' : 'log-system');
    const formatted = `<span class="${cssClass}">${prefix}${message}</span>`;
    battleCtx.battleLogs.push(formatted);
    if (battleCtx.battleLogs.length > battleCtx.MAX_BATTLE_LOGS) battleCtx.battleLogs.shift();
    const logContainer = document.getElementById('battle-log');
    if (logContainer) logContainer.innerHTML = battleCtx.battleLogs.join('<br>');
  }

  function showBattleModal(enemy, keepLogs = false) {
    if (!keepLogs) battleCtx.battleLogs = ['战斗开始！'];
    battleCtx.battlePlayer = engine.getState('player');
    const player = battleCtx.battlePlayer;

    if (player.langhuanBlessing && player.langhuanBlessing.level > 0) {
      const world = engine.getState('world');
      const currentDungeon = Object.keys(world.dungeonProgress || {}).find(
        dId => world.dungeonProgress[dId] && !world.dungeonProgress[dId].cleared
      );
      if (!currentDungeon || currentDungeon !== 'langhuan') {
        player.langhuanBlessing = { level: 0, mapId: null };
      }
    }

    // 清除旧的全屏战斗
    const old = document.getElementById('battle-fullscreen');
    if (old) old.remove();

    // S1：Phase 4-5 怪物词条/环境系统接入
    if (typeof window._generateMonsterAffixes === 'function') {
      window._generateMonsterAffixes(enemy);
    }
    if (typeof window._generateEnvironment === 'function') {
      enemy._environment = window._generateEnvironment();
    }

    // 先手判定
    const playerAgi = player.attributes?.agi || 10;
    const playerLightfootLevel = player.skills.find(s => s.id === 'basic_lightfoot')?.level || 0;
    const playerInitiative = playerAgi * (BalanceData.attrValues.agi.initiative || 1) + playerLightfootLevel * 0.1;
    const enemyAgi = enemy.agi || (enemy.level * 0.5 + 5);
    const enemyInitiative = enemyAgi;
    let firstTurn = playerInitiative >= enemyInitiative ? 'player' : 'enemy';
    if (playerInitiative === enemyInitiative) firstTurn = Math.random() < 0.5 ? 'player' : 'enemy';

    engine.setBattleState({
      enemy: {
        id: enemy.id, name: enemy.name, level: enemy.level, hp: enemy.hp, maxHp: enemy.maxHp,
        attack: enemy.attack, defense: enemy.defense, hitRate: enemy.hitRate, dodgeRate: enemy.dodgeRate,
        critRate: enemy.critRate, statuses: enemy.statuses || [], cooldowns: enemy.cooldowns || {},
        skills: enemy.skills || [],
        isBoss: enemy.isBoss || false, isQinglong: enemy.isQinglong || false, damageCapRatio: enemy.damageCapRatio,
        _isNpc: enemy._isNpc || false, _npcId: enemy._npcId || null
      },
      playerSnapshot: { hp: player.hp, mp: player.mp, statuses: player.statuses || [] },
      turn: firstTurn
    });

    if (!player.statuses) player.statuses = [];
    if (!enemy.statuses) enemy.statuses = [];

    // 构建技能列表
    const playerTricks = [];
    const primarySkillId = player.activeSkills.weapon || player.activeSkills.fist;
    if (primarySkillId) {
      const skill = player.skills.find(s => s.id === primarySkillId);
      if (skill) {
        const currentStage = skill.stage || 1;
        var tricksArr = GameData.tricks || [];
        var availableTricks = [];
        for (var ti = 0; ti < tricksArr.length; ti++) {
          var tr = tricksArr[ti];
          if (tr && tr.skillId === primarySkillId && tr.stage <= currentStage) {
            availableTricks.push(tr);
          }
        }
        availableTricks.forEach(t => {
          playerTricks.push({ ...t, currentCooldown: 0 });
        });
      }
    }

    // 加载知识类武学技能（读书识字等 type==='knowledge'）
    for (var ki = 0; ki < player.skills.length; ki++) {
      var ks = player.skills[ki];
      var ksData = GameData.skills.find(function(s) { return s.id === ks.id; });
      if (!ksData || ksData.type !== 'knowledge') continue;
      var kTricks = GameData.tricks.filter(function(t) { return t && t.skillId === ks.id; });
      for (var kti = 0; kti < kTricks.length; kti++) {
        var kt = kTricks[kti];
        playerTricks.push({ ...kt, currentCooldown: kt.initCooldown || 0 });
      }
    }

    // 重置逃跑计数
    if (battleCtx._core && battleCtx._core._resetEscape) battleCtx._core._resetEscape();
    battleCtx.currentBattleEnemy = enemy;
    battleCtx.currentPlayerTricks = playerTricks;
    engine.clearPendingAction();

    // ========== 构建全屏 DOM ==========
    const fs = document.createElement('div');
    fs.id = 'battle-fullscreen';

    const pHpPct = (player.maxHp > 0 ? player.hp / player.maxHp * 100 : 0).toFixed(0);
    const eHpPct = (enemy.maxHp > 0 ? enemy.hp / enemy.maxHp * 100 : 0).toFixed(0);
    const pMpPct = (player.maxMp > 0 ? player.mp / player.maxMp * 100 : 0).toFixed(0);
    const pStats = Utils.getPlayerCombatStats(player);
    const eStats = Utils.getEnemyCombatStats(enemy);

    fs.innerHTML = `
      <div class="battle-panel-compact">
        <!-- 玩家面板（左对齐） -->
        <div class="battle-player-panel" style="text-align:left;">
      <div style="font-weight:bold; font-size:13px; color:#4a8ad4;">📌 ${player.name}</div>
          <div class="battle-bar-row">
            <span class="bar-label">❤️</span>
            <div class="battle-bar-wrap">
              <div class="battle-bar-fill player-hp-fill" style="width:${pHpPct}%; background:${pHpPct > 50 ? '#4caf50' : (pHpPct > 20 ? '#ff9800' : '#f44336')};"></div>
              <span class="battle-bar-text player-hp-text">${player.hp}/${player.maxHp}${pHpPct <= 20 ? ' ⚠️重伤' : ''}</span>
            </div>
          </div>
          <div class="battle-bar-row">
            <span class="bar-label">💧</span>
            <div class="battle-bar-wrap">
              <div class="battle-bar-fill player-mp-fill" style="width:${pMpPct}%; background:${pMpPct > 50 ? '#4a8ad4' : (pMpPct > 20 ? '#8a7a52' : '#cc3232')};"></div>
              <span class="battle-bar-text player-mp-text">${player.mp}/${player.maxMp}${pMpPct <= 20 ? ' ⚡内力枯竭' : ''}</span>
            </div>
          </div>
          <div class="battle-stat-row">
            <span>⚔️ <span class="player-atk">${pStats.attack}</span></span>
            <span>🛡️ <span class="player-def">${pStats.defense}</span></span>
          </div>
          <div class="battle-stat-row">
            <span>🎯 <span class="player-hit">${pStats.hitRate}%</span></span>
            <span>💨 <span class="player-dodge">${pStats.dodgeRate}%</span></span>
          </div>
        </div>
        <!-- 敌人面板（右对齐） -->
        <div class="battle-enemy-panel" style="text-align:right;">
      <div style="font-weight:bold; font-size:13px; color:#cc3232;">👾 ${enemy.name}</div>
          <div class="battle-bar-row" style="flex-direction:row-reverse;">
            <span class="bar-label">❤️</span>
            <div class="battle-bar-wrap">
              <div class="battle-bar-fill enemy-hp-fill" style="width:${eHpPct}%;"></div>
              <span class="battle-bar-text enemy-hp-text">${enemy.hp}/${enemy.maxHp}</span>
            </div>
          </div>
          <div class="battle-bar-row" style="flex-direction:row-reverse;">
            <span class="bar-label">💧</span>
            <div class="battle-bar-wrap">
              <div class="battle-bar-fill enemy-mp-fill" style="width:0%; background:#4a8ad4;"></div>
              <span class="battle-bar-text">--</span>
            </div>
          </div>
          <div class="battle-stat-row" style="justify-content:flex-end;">
            <span>⚔️ <span class="enemy-atk">${eStats.attack}</span></span>
            <span>🛡️ <span class="enemy-def">${eStats.defense}</span></span>
          </div>
          <div class="battle-stat-row" style="justify-content:flex-end;">
            <span>🎯 <span class="enemy-hit">${eStats.hitRate}%</span></span>
            <span>💨 <span class="enemy-dodge">${eStats.dodgeRate}%</span></span>
          </div>
        </div>
      </div>

      <div class="battle-stage" id="battle-stage">
        <!-- 主角（PNG 立绘） -->
        <div class="fighter" id="battle-player-container">
          <span class="fighter-label">${player.name}</span>
          <img src="${getPlayerAvatarSrc()}" alt="主角" class="demon-avatar">
        </div>

        <!-- 敌人 -->
        <div class="fighter" id="battle-enemy-container">
          <svg width="150" height="190" viewBox="0 0 150 190" style="overflow:visible;">
            <line id="be_blade" x1="70" y1="48" x2="100" y2="60" stroke="#4b3721" stroke-width="2" stroke-linecap="round"/>
            <line id="be_armR" x1="100" y1="48" x2="70" y2="48" stroke="#4b3721" stroke-width="1.5" stroke-linecap="round"/>
            <line id="be_armL" x1="100" y1="48" x2="118" y2="80" stroke="#4b3721" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="100" y1="48" x2="100" y2="105" stroke="#4b3721" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="100" y1="105" x2="88" y2="160" stroke="#4b3721" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="100" y1="105" x2="112" y2="160" stroke="#4b3721" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="100" cy="26" r="15" fill="none" stroke="#4b3721" stroke-width="1.5"/>
            <ellipse cx="100" cy="12" rx="24" ry="6" fill="none" stroke="#4b3721" stroke-width="1.2"/>
          </svg>
        </div>
      </div>

      <div class="battle-log-compact" id="battle-log">${battleCtx.battleLogs.join('<br>')}</div>

      <div class="battle-btns-bar">
        <button class="btn" id="battle-attack">⚔️ 攻击</button>
        <button class="btn" id="battle-trick" ${playerTricks.length === 0 ? 'disabled' : ''}>💥 绝招</button>
        <button class="btn" id="battle-item">🧪 物品</button>
        <button class="btn" id="battle-meditate">🧘 运功</button>
        <button class="btn" id="battle-escape">🏃 逃跑</button>
      </div>
    `;

    document.body.appendChild(fs);

    // ========== 重新注入 UI 辅助函数（全屏版） ==========
    battleCtx._uiRefreshUI = function(player, enemy) {
      const fs = document.getElementById('battle-fullscreen');
      if (!fs) return;
      // 玩家面板
      const pHpFill = fs.querySelector('.player-hp-fill');
      const pHpText = fs.querySelector('.player-hp-text');
      const pMpFill = fs.querySelector('.player-mp-fill');
      const pMpText = fs.querySelector('.player-mp-text');
      const pAtk = fs.querySelector('.player-atk');
      const pDef = fs.querySelector('.player-def');
      const pHit = fs.querySelector('.player-hit');
      const pDodge = fs.querySelector('.player-dodge');
      const pStats = Utils.getPlayerCombatStats(player);
      if (pHpFill) pHpFill.style.width = (player.maxHp > 0 ? player.hp / player.maxHp * 100 : 0).toFixed(0) + '%';
      if (pHpText) pHpText.textContent = `${player.hp}/${player.maxHp}`;
      if (pMpFill) pMpFill.style.width = (player.maxMp > 0 ? player.mp / player.maxMp * 100 : 0).toFixed(0) + '%';
      if (pMpText) pMpText.textContent = `${player.mp}/${player.maxMp}`;
      if (pAtk) pAtk.textContent = pStats.attack;
      if (pDef) pDef.textContent = pStats.defense;
      if (pHit) pHit.textContent = pStats.hitRate + '%';
      if (pDodge) pDodge.textContent = pStats.dodgeRate + '%';
      // 敌人面板
      const eHpFill = fs.querySelector('.enemy-hp-fill');
      const eHpText = fs.querySelector('.enemy-hp-text');
      const eAtk = fs.querySelector('.enemy-atk');
      const eDef = fs.querySelector('.enemy-def');
      const eHit = fs.querySelector('.enemy-hit');
      const eDodge = fs.querySelector('.enemy-dodge');
      const eStats = Utils.getEnemyCombatStats(enemy);
      if (eHpFill) eHpFill.style.width = (enemy.maxHp > 0 ? enemy.hp / enemy.maxHp * 100 : 0).toFixed(0) + '%';
      if (eHpText) eHpText.textContent = `${enemy.hp}/${enemy.maxHp}`;
      if (eAtk) eAtk.textContent = eStats.attack;
      if (eDef) eDef.textContent = eStats.defense;
      if (eHit) eHit.textContent = eStats.hitRate + '%';
      if (eDodge) eDodge.textContent = eStats.dodgeRate + '%';
    };

    battleCtx._uiShowModal = function(enemy, keepLogs) {
      if (battleCtx.currentBattleEnemy && battleCtx.battlePlayer) {
        battleCtx._uiRefreshUI(battleCtx.battlePlayer, battleCtx.currentBattleEnemy);
      }
    };

    battleCtx._uiAddBattleLog = function(message, type) {
      if (!type) type = battleCtx.currentActor;
      const cssClass = type === 'player' ? 'log-player' : (type === 'enemy' ? 'log-enemy' : 'log-system');
      const formatted = `<span class="${cssClass}">${message}</span>`;
      battleCtx.battleLogs.push(formatted);
      const logContainer = document.getElementById('battle-log');
      if (logContainer) {
        logContainer.innerHTML = battleCtx.battleLogs.slice(-8).join('<br>');
      }
    };

    // 注入攻击动画
    window._battleAnimFunc = function(damage, isCombo, trickNameOverride, fromEnemy, isCrit) {
      var trickName = trickNameOverride || window._pendingTrickName || null;
      window._pendingTrickName = null;
      playBattleAnimation(damage, trickName, fromEnemy || false, isCrit || false);
    };

    // 注入绝招动画（带名称）
    battleCtx._uiPlayTrickAnim = function(trickName) {
      window._pendingTrickName = trickName;
    };

        // 绑定按钮事件（pointerdown + touchend + click 三通道，含穿透防护）
    var _bindBattleBtn = function(id, handler) {
      var btn = document.getElementById(id);
      if (!btn) return;
      // 共享守卫：战斗结束后 DOM 已被移除 / 战斗已锁定 → 忽略事件队列中的残留事件
      var _safeCall = function() {
        if (!document.getElementById("battle-fullscreen")) return;
        if (battleCtx.battleLock) return;
        if (!btn._lastClickTime || Date.now() - btn._lastClickTime > 800) {
          btn._lastClickTime = Date.now();
          handler();
        }
      };
      btn.addEventListener("click", function(e) { _safeCall(); });
      btn.addEventListener("pointerdown", function(e) { _safeCall(); });
      btn.addEventListener("touchend", function(e) { _safeCall(); });
    };
    _bindBattleBtn('battle-attack', function() { battleCtx._core.battleAction('attack', enemy); });
    _bindBattleBtn('battle-trick', function() { battleCtx._core.showTrickSelection(enemy); });
    _bindBattleBtn('battle-escape', function() { battleCtx._core.battleEscape(enemy); });
    _bindBattleBtn('battle-item', function() { battleCtx._core.showBattleItemModal(enemy); });
    _bindBattleBtn('battle-meditate', function() { battleCtx._core.battleMeditate(enemy); });

    if (firstTurn === 'enemy') {
      battleCtx.battleLock = true;
      window._battleTimeoutId = setTimeout(() => {
        try {
          if (battleCtx.currentBattleEnemy && player.hp > 0 && enemy.hp > 0) {
            battleCtx._uiAddBattleLog(`${enemy.name}先发制人！`);
            battleCtx.battleLock = false;
            battleCtx._ai.enemyAITurn(enemy);
          }
        } catch (e) {
          console.error('敌人先手异常', e);
          battleCtx.battleLock = false;
          engine.clearBattleState();
          const fs2 = document.getElementById('battle-fullscreen');
          if (fs2) fs2.remove();
          ui.renderPage('jianghu');
        }
      }, 800);
    }
  }

  // ========== 通用攻击动画（升级版：墨点+压缩+武器挥动） ==========
  function playBattleAnimation(damage, trickName, fromEnemy, isCrit) {
    const attackerContainer = fromEnemy ? document.getElementById('battle-enemy-container') : document.getElementById('battle-player-container');
    const defenderContainer = fromEnemy ? document.getElementById('battle-player-container') : document.getElementById('battle-enemy-container');
    if (!attackerContainer || !defenderContainer) return;
    const stage = document.getElementById('battle-stage');
    const fs = document.getElementById('battle-fullscreen');
    if (!stage) return;
    const defRect = defenderContainer.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const targetX = defRect.left - stageRect.left + 20;
    const targetY = defRect.top - stageRect.top + 40;

    // 暴击屏幕闪光
    if (isCrit && fs) {
      fs.classList.add('crit-flash');
      setTimeout(function() { fs.classList.remove('crit-flash'); }, 500);
    }

    // 攻击方动画：玩家用 PNG 立绘 scale+translate，敌人用 SVG 武器线挥动
    var playerAvatar = !fromEnemy ? attackerContainer.querySelector('.demon-avatar') : null;
    if (!fromEnemy && playerAvatar) {
      // PNG 立绘：短暂放大 + 向右微移（冲锋感）
      playerAvatar.style.transition = 'transform 0.12s ease-in';
      playerAvatar.style.transform = 'scale(1.05) translateX(8px)';
    } else if (fromEnemy) {
      // 敌人 SVG 武器线挥动
      var weaponLine = document.getElementById('be_blade');
      if (weaponLine) {
        weaponLine.style.transition = 'transform 0.12s ease-in';
        weaponLine.style.transform = 'rotate(-35deg)';
        weaponLine.style.transformOrigin = '70px 48px';
      }
    }

    const moveX = fromEnemy ? -targetX : targetX;
    attackerContainer.style.transition = 'transform 0.15s ease-in';
    attackerContainer.style.transform = 'translateX(' + moveX + 'px)';
    setTimeout(function() {
      // 攻击方复位
      if (!fromEnemy && playerAvatar) {
        playerAvatar.style.transform = '';
        playerAvatar.style.transition = 'transform 0.2s ease-out';
      } else if (fromEnemy) {
        var weaponLine2 = document.getElementById('be_blade');
        if (weaponLine2) {
          weaponLine2.style.transform = 'rotate(0deg)';
          weaponLine2.style.transition = 'transform 0.2s ease-out';
        }
      }

      // 1b：受击压缩 — 命中瞬间防御方被压扁
      defenderContainer.style.transition = 'transform 0.08s ease-in';
      defenderContainer.style.transform = 'scaleY(0.85)';

      // 伤害数字
      var num = document.createElement('div');
      num.className = 'battle-damage-num' + (isCrit ? ' crit' : '');
      num.textContent = (isCrit ? '💥 ' : '') + '-' + damage;
      num.style.left = targetX + 'px';
      num.style.top = targetY + 'px';
      num.style.color = isCrit ? '#ff4500' : (fromEnemy ? '#cc3232' : '#b53434');
      stage.appendChild(num);
      setTimeout(function() { num.remove(); }, 1000);

      // 1a：墨点溅射 — 命中点向四周溅射 6 个墨点
      for (var s = 0; s < 6; s++) {
        var splash = document.createElement('div');
        splash.className = 'battle-ink-splash';
        var angle2 = Math.random() * Math.PI * 2;
        var dist = 30 + Math.random() * 50;
        splash.style.setProperty('--dx', Math.cos(angle2) * dist + 'px');
        splash.style.setProperty('--dy', Math.sin(angle2) * dist + 'px');
        splash.style.left = targetX + 'px';
        splash.style.top = targetY + 'px';
        stage.appendChild(splash);
        setTimeout(function() { splash.remove(); }, 600);
      }

      if (trickName) {
        var trickText = document.createElement('div');
        trickText.textContent = trickName;
        trickText.style.cssText = 'position:absolute; left:50%; top:25%; transform:translateX(-50%); font-size:40px; font-weight:900; color:#cc3232; opacity:0; pointer-events:none; z-index:15; letter-spacing:4px; animation: trickFlash 1.6s ease-out forwards;';
        stage.appendChild(trickText);
        setTimeout(function() { trickText.remove(); }, 1600);
      }

      // 压缩后弹起 → 击退 + 硬直
      setTimeout(function() {
        defenderContainer.style.transition = 'transform 0.15s ease-out';
        defenderContainer.style.transform = fromEnemy ? 'translateX(30px) rotate(6deg)' : 'translateX(-30px) rotate(-6deg)';
        // 硬直 200ms 后完全恢复
        setTimeout(function() {
          defenderContainer.style.transform = '';
          defenderContainer.style.transition = 'transform 0.3s ease';
        }, 200);
      }, 100);

    }, 150);

    setTimeout(function() {
      attackerContainer.style.transform = '';
      attackerContainer.style.transition = 'transform 0.3s ease';
    }, 400);
  }

  function reShow(enemy, keepLogs) {
    showBattleModal(enemy, keepLogs);
  }

  return {
    init,
    refreshBattleUI,
    addBattleLog,
    showBattleModal,
    reShow
  };
})();