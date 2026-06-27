// ==================== 启动游戏 ====================
document.addEventListener('DOMContentLoaded', () => {
  const hasSave = GameEngine.loadGame();
  if (!hasSave) {
    GameEngine.resetGame();
  }

  UIRenderer.init(GameEngine);
  EnhanceManager.init(GameEngine, UIRenderer);
  // 修复旧存档装备数据（补全缺失字段）
  var playerForFix = GameEngine.getState('player');
  if (playerForFix && playerForFix.inventory) {
    playerForFix.inventory.forEach(function(inv) {
      if (inv._equipData) {
        var eq = inv._equipData;
        if (!eq.hasOwnProperty('affixes')) eq.affixes = [];
        if (!eq.hasOwnProperty('gems')) eq.gems = [];
        if (!eq.hasOwnProperty('enhanceLevel')) eq.enhanceLevel = 0;
        if (!eq.hasOwnProperty('baseDmgBonus')) eq.baseDmgBonus = 0;
        if (!eq.hasOwnProperty('baseSpecial')) eq.baseSpecial = 0;
        if (!eq.hasOwnProperty('baseHitRate')) eq.baseHitRate = 0;
        if (!eq.hasOwnProperty('baseDodgeRate')) eq.baseDodgeRate = 0;
        if (!eq.hasOwnProperty('baseCritRate')) eq.baseCritRate = 0;
        if (!eq.hasOwnProperty('baseCritDamage')) eq.baseCritDamage = 0;
      }
    });
    GameEngine.setState('player', playerForFix);
  }
  // 清理旧存档中的无效物品
  var playerForClean = GameEngine.getState('player');
  if (playerForClean && playerForClean.inventory) {
    var before = playerForClean.inventory.length;
    playerForClean.inventory = playerForClean.inventory.filter(function(inv) {
      if (inv._equipData) return true; // 保留装备实例
      var found = GameData.items && GameData.items.find(function(i) { return i.id === inv.id; });
      return !!found; // 只保留GameData中有定义的物品
    });
    if (playerForClean.inventory.length < before) {
      GameEngine.setState('player', playerForClean);
      GameEngine.addLog('已清理 ' + (before - playerForClean.inventory.length) + ' 件无效物品');
    }
  }
  const playerForMastery = GameEngine.getState('player');
  window.Utils.applyMasteryLuck(playerForMastery);
  GameEngine.setState('player', playerForMastery);
  GoalManager.init(GameEngine, UIRenderer);

  ToastManager.init();
  ModalManager.init();
  JianghuEngine.init(GameEngine);
  EventHandler.init(GameEngine, UIRenderer);

  // 飘落叶装饰
  var leaves = ['🍂','🍃','🌿'];
  for (var l = 0; l < 4; l++) {
    var leaf = document.createElement('div');
    leaf.className = 'leaf-particle';
    leaf.textContent = leaves[l % leaves.length];
    leaf.style.left = (5 + Math.random() * 85) + '%';
    leaf.style.animationDuration = (8 + Math.random() * 12) + 's';
    leaf.style.animationDelay = (Math.random() * 8) + 's';
    leaf.style.fontSize = (12 + Math.random() * 10) + 'px';
    document.body.appendChild(leaf);
  }

  window.addEventListener('beforeunload', () => {
    GameEngine.touchOfflineTime();
    GameEngine.flushSave();
  });

  const tutorialDone = GameEngine.getState('flags.tutorialDone');
  if (!tutorialDone) {
    // 开幕叙事：新玩家先看一段武侠小说式开场
    showOpeningNarrative(() => {
      UIRenderer.showCreateCharacterModal();
    });
    return;
  }

  const battleState = GameEngine.getBattleState();
  if (battleState) {
    if (confirm('检测到未完成的战斗，是否继续？')) {
      const player = GameEngine.getState('player');
      player.hp = battleState.playerSnapshot.hp;
      player.mp = battleState.playerSnapshot.mp;
      player.statuses = battleState.playerSnapshot.statuses || [];
      GameEngine.setState('player', player);

      const enemy = {
        id: battleState.enemy.id,
        name: battleState.enemy.name,
        level: battleState.enemy.level,
        hp: battleState.enemy.hp,
        maxHp: battleState.enemy.maxHp,
        attack: battleState.enemy.attack,
        defense: battleState.enemy.defense,
        hitRate: battleState.enemy.hitRate || 70,
        dodgeRate: battleState.enemy.dodgeRate || 5,
        critRate: battleState.enemy.critRate || 5,
        statuses: battleState.enemy.statuses || [],
        cooldowns: battleState.enemy.cooldowns || {},
        isBoss: battleState.enemy.isBoss || false,
        isQinglong: battleState.enemy.isQinglong || false,
        damageCapRatio: battleState.enemy.damageCapRatio,
        type: battleState.enemy.type || 'normal',
        exp: battleState.enemy.exp || 0,
        silver: battleState.enemy.silver || 0,
        dropTable: battleState.enemy.dropTable || [],
        skills: battleState.enemy.skills || []
      };

      if (battleState.dungeonId) {
        const world = GameEngine.getState('world');
        if (!world.dungeonProgress) world.dungeonProgress = {};
        world.dungeonProgress[battleState.dungeonId] = {
          currentFloor: battleState.floor,
          cleared: false
        };
        GameEngine.setState('world', world);
      }

      UIRenderer.showBattleModal(enemy, true);
      return;
    } else {
      const player = GameEngine.getState('player');
      const enemyAttack = battleState.enemy.attack || 20;
      const damage = Math.max(1, Math.floor(enemyAttack * 0.5));
      player.hp = Math.max(1, player.hp - damage);
      GameEngine.setState('player', player);
      GameEngine.clearBattleState();
      GameEngine.addLog(`你放弃了未完成的战斗，受到 ${damage} 点伤害。`);
      UIRenderer.showToast(`受到 ${damage} 点伤害`);
    }
  }

  const pendingAction = GameEngine.getPendingAction();
  if (pendingAction) {
    if (pendingAction.type === 'enter_dungeon' || pendingAction.type === 'enter_boss') {
      if (confirm('检测到未完成的挑战，是否继续？')) {
        ActivityPage.resumePendingAction(GameEngine, UIRenderer, pendingAction);
      } else {
        const player = GameEngine.getState('player');
        const ticketId = pendingAction.ticketId;
        const existing = player.inventory?.find(i => i.id === ticketId);
        if (existing) existing.count++;
        else if (ticketId) player.inventory.push({ id: ticketId, count: 1 });
        GameEngine.setState('player', player);
        GameEngine.setState('world.currentMap', 'village_center');
        GameEngine.clearPendingAction();
        GameEngine.saveGame();
        ToastManager.show('已放弃挑战，门票已返还。');
      }
    } else if (pendingAction.type === 'reforge') {
      const player = GameEngine.getState('player');
      player.silver += (pendingAction.costSilver || 0);
      GameEngine.setState('player', player);
      GameEngine.clearPendingAction();
      GameEngine.saveGame();
      ToastManager.show('洗练操作中断，费用已返还。');
    } else {
      GameEngine.clearPendingAction();
      GameEngine.saveGame();
      GameEngine.addLog(`已清除未完成的操作：${pendingAction.type}`);
    }
  }

  // 等级以内功为准
  var playerForSync = GameEngine.getState('player');
  var oldLevel = playerForSync.level;
  window.Utils.syncLevelToInternal(playerForSync);
  var newLevel = playerForSync.level;
  GameEngine.setState('player', playerForSync);
  // ===== 境界突破检测 =====
  var breakthroughLevels = [100, 300, 500];
  for (var bi = 0; bi < breakthroughLevels.length; bi++) {
    var bl = breakthroughLevels[bi];
    if (!playerForSync.achievedBreakthroughs) playerForSync.achievedBreakthroughs = [];
    if (newLevel >= bl && oldLevel < bl && !playerForSync.achievedBreakthroughs.includes(bl)) {
      var trialData = (GameData.spiritTrials && GameData.spiritTrials.breakthroughs) ? GameData.spiritTrials.breakthroughs[bl] : null;
      if (trialData) {
        setTimeout(function() {
          ModalManager.show(
            '<div style="line-height:2.2; font-size:15px; padding:10px;"><p style="font-size:20px; text-align:center; color:#ffd700;">⚡ ' + trialData.title + ' ⚡</p><p>' + trialData.narrativeIntro + '</p></div><div class="modal-buttons"><button class="btn btn-primary" id="trial-start">迎接试炼</button></div>',
            '境界突破'
          );
          document.getElementById('trial-start').addEventListener('click', function() {
            ModalManager.hide();
            BattleManager.startSpiritTrial(GameEngine, UIRenderer, 'breakthrough', bl);
          });
        }, 800);
        return;
      }
    }
  }

  UIRenderer.refreshDailyQuests();
  GoalManager.generateDailyGoals();

  UIRenderer.initBlackMarketTimer();
  UIRenderer.checkAndUnlockTitles();
  UIRenderer.initHeifengTimer();
  UIRenderer.renderPage('jianghu');
  UIRenderer.restoreGatherCooldowns();

  setTimeout(() => {
    SystemPage.checkStartupOffline(GameEngine, UIRenderer);
  }, 600);

  // 灵眼潜能计时器：每秒根据已激活灵眼数自动累加潜能
  if (window._gameIntervals) {
    window._gameIntervals.forEach(function(t) { clearInterval(t); });
    window._gameIntervals = [];
  }
  var spiritEyeTickCount = 0;
  var spiritEyeTimer = setInterval(() => {
    const player = GameEngine.getState('player');
    const world = GameEngine.getState('world');
    if (!player || !world || GameEngine.getBattleState()) return;
    const eyes = world.activatedSpiritEyes || [];
    if (eyes.length === 0) return;
    let totalPerSec = 0;
    eyes.forEach(eyeId => {
      const eyeData = (GameData.spiritEyes || []).find(e => e.id === eyeId);
      if (eyeData) totalPerSec += eyeData.potentialPerSec || 0;
    });
    if (totalPerSec > 0) {
      const gainPerTick = totalPerSec / 10;
      player.potential = (player.potential || 0) + gainPerTick;
      // S2：每30秒（300个tick）自动存档一次
      spiritEyeTickCount++;
      if (spiritEyeTickCount >= 300) {
        spiritEyeTickCount = 0;
        GameEngine.saveGame();
      }
    }
  }, 100);
  window._gameIntervals = window._gameIntervals || [];
  window._gameIntervals.push(spiritEyeTimer);

  // ===== v3.0 引擎初始化 =====
  V3Engine.init(GameEngine);
  // 【P06】启动时补推进离线时段的季节和 NPC 年龄
  V3Engine.SeasonEngine._catchupOffline();
  V3Engine.SectRankEngine.checkNpcAging();
  // 定时器：天气 15 分钟 / 悬赏 10 分钟 / 世界事件 5 分钟 / 饥饿 10 分钟 / 伤势 10 分钟 ——【P15】
  var weatherTimer = setInterval(function() { V3Engine.WeatherEngine.startCycle(); }, 15 * 60 * 1000);
  var bountyTimer = setInterval(function() { V3Engine.BountyEngine.startCycle(); }, 10 * 60 * 1000);
  var worldEventTimer = setInterval(function() { V3Engine.WorldEventEngine.startCycle(); }, 5 * 60 * 1000);
  var hungerTimer = setInterval(function() { V3Engine.StatusEngine.tickHunger(); }, 10 * 60 * 1000);
  var injuryTimer = setInterval(function() { V3Engine.StatusEngine.tickInjuryRecovery(); }, 10 * 60 * 1000);
  window._gameIntervals.push(weatherTimer, bountyTimer, worldEventTimer, hungerTimer, injuryTimer);
  // 首次立即执行一次天气和世界事件
  setTimeout(function() { V3Engine.WeatherEngine.startCycle(); V3Engine.WorldEventEngine.startCycle(); }, 3000);

  const signInWorld = GameEngine.getState('world');
  const today = new Date().toDateString();
  // 活江湖每日维护
  if (!signInWorld.jianghuLastTick || signInWorld.jianghuLastTick !== today) {
    JianghuEngine.dailyTick();
    signInWorld.jianghuLastTick = today;
    GameEngine.setState('world', signInWorld);
  }
  if (signInWorld.lastSignInDate !== today) {
    setTimeout(() => {
      if (document.getElementById('modal-overlay')?.classList.contains('hidden')) {
        UIRenderer.renderPage('system');
        const signInBtn = document.getElementById('btn-signin');
        if (signInBtn && !signInBtn.disabled) {
          UIRenderer.showToast('记得签到哦！每日签到有好礼~', 3000);
        }
      }
    }, 1200);
  }
});

// ========== 开幕叙事（新玩家首次进入） ==========
function showOpeningNarrative(callback) {
  const narrativeSteps = [
    { title: '楔子', text: '<p style="font-size:22px; text-align:center; letter-spacing:4px;">⚔️ 绘墨江湖 ⚔️</p><p style="text-align:center; color:#8a7a52;">纯文字单机版</p>' },
    { title: '第一章', text: '<p>江南三月，草长莺飞。</p><p>你从小在戚家武馆长大，师父戚继光教你拳脚剑法，也教你读书识字。你本以为日子会这样一天天过去——练武、识字、帮镇上的人做些杂活，直到有一天……</p>' },
    { title: '第一章', text: '<p>那天夜里，你被一阵急促的马蹄声惊醒。师父站在院子里，手里握着一封被血浸透的军报。</p><p>他没有告诉你上面写了什么。只是在你肩上重重一按，说了一句话：</p><p style="font-size:18px; text-align:center; color:#c8960c;">"孩子，从明天起，你不能再叫我师父了。你该出去走走了。"</p>' },
    { title: '第一章', text: '<p>天还没亮，师父就把你叫到武馆后院。一把木剑、一套粗布衣、五百两碎银。</p><p>"江湖险恶，但也广阔。你去找一个人——<span style="color:#ffd700;">顾炎武先生</span>，他住在镇东学馆。他会告诉你该知道的事。"</p>' },
    { title: '第一章', text: '<p style="text-align:center; font-size:20px;">"记住：<br>江湖不是打打杀杀，<br>江湖是人心。"</p><p style="text-align:center; color:#5a4a32; margin-top:20px;">——戚继光</p>' }
  ];
  let step = 0;
  function showStep() {
    if (step >= narrativeSteps.length) { ModalManager.hide(); if (callback) callback(); return; }
    const s = narrativeSteps[step];
    const html = `<div style="max-width:500px; margin:0 auto; line-height:2.2; font-size:16px;">${s.text}</div>`
      + `<div style="text-align:center; margin-top:24px;"><button class="btn btn-primary" id="narrative-next" style="min-width:120px;">${step < narrativeSteps.length - 1 ? '继续' : '踏入江湖'}</button></div>`;
    ModalManager.show(html, s.title);
    document.getElementById('narrative-next').addEventListener('click', () => { step++; showStep(); });
  }
  showStep();
}
