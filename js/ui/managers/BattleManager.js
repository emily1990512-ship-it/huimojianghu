// ==================== 战斗管理器入口 ====================
const BattleManager = (function() {
  let engine, ui;
  // 共享状态容器
  let battleCtx = {
    battlePlayer: null,
    currentBattleEnemy: null,
    currentPlayerTricks: [],
    battleLogs: [],
    battleLock: false,
    currentActor: 'player',
    MAX_BATTLE_LOGS: 8,
    _uiAddBattleLog: null,  // 由BattleUI注入
    _uiRefreshUI: null,     // 由BattleUI注入
    _uiShowModal: null,     // 由BattleUI注入
    _ai: null,
    _core: null
  };

  function init(engineInst, uiInst) {
    engine = engineInst;
    ui = uiInst;

    // 1. 初始化工具模块
    BattleUtils.init({ GameData, Utils, BalanceData });

    // 2. 初始化状态模块，并注入engine
    BattleStatus.init({ GameData, Utils, battleCtx });
    BattleStatus.setEngine(engine);

    // 3. 初始化UI模块（需要ModalManager, ToastManager）
    BattleUI.init({
      engine, ui,
      ModalManager, ToastManager,
      GameData, Utils, BalanceData,
      battleCtx
    });

    // 向battleCtx注入UI方法
    battleCtx._uiRefreshUI = BattleUI.refreshBattleUI;
    battleCtx._uiShowModal = BattleUI.showBattleModal;

    // 4. 创建空核心模块，稍后注入依赖
    BattleCore.init({
      engine, ui,
      GameData, Utils, BalanceData,
      ModalManager, ToastManager,
      battleCtx
    });

    // 5. 初始化AI模块
    BattleAI.init({
      engine, ui,
      GameData, Utils,
      battleCtx
    });
    battleCtx._ai = BattleAI;

    // 6. 初始化奖励模块
    BattleRewards.init({
      engine, ui,
      GameData, Utils, BalanceData,
      ModalManager, ToastManager,
      battleCtx,
      battleCore: BattleCore
    });

    // 7. 将AI和奖励模块注入核心
    BattleCore.setAI(BattleAI);
    BattleCore.setRewards(BattleRewards);
    battleCtx._core = BattleCore;

    // 8. 重新向UI绑定Core事件（showBattleModal中的事件绑定）
    // 由于showBattleModal在UI中已绑定了battleCtx._core，此时_core已经存在，所以没有问题。
  }

  return {
    init,
    showBattleModal: BattleUI.showBattleModal,
    battleAction: BattleCore.battleAction,
    battleEscape: BattleCore.battleEscape,
    endBattle: BattleRewards.endBattle,
    createDynamicEnemy: BattleUtils.createDynamicEnemy,
    startSpiritTrial: function(trialType, trialKey) {
      var trialData = null;
      if (trialType === 'breakthrough') {
        trialData = (GameData.spiritTrials && GameData.spiritTrials.breakthroughs) ? GameData.spiritTrials.breakthroughs[trialKey] : null;
      } else if (trialType === 'eyeMemory') {
        trialData = (GameData.spiritTrials && GameData.spiritTrials.spiritEyeMemories) ? GameData.spiritTrials.spiritEyeMemories[trialKey] : null;
      }
      if (!trialData) { ToastManager.show('试炼数据缺失'); return; }
      var player = engine.getState('player');
      var preset = trialData.playerPreset;
      var origPlayer = window.Utils.deepClone(player);
      player._trialOriginal = origPlayer;
      player._trialType = trialType;
      player._trialKey = trialKey;
      player._trialData = { narrativeOutro: trialData.narrativeOutro, rewards: trialData.rewards, title: trialData.title };
      player.name = preset.name || player.name;
      player.level = preset.level || player.level;
      player.skills = preset.skills || [];
      player.activeSkills = preset.activeSkills || { fist:null, weapon:null, lightfoot:null, internal:null };
      player.attributes = preset.attributes || { str:10, agi:10, vit:10, foc:10 };
      player.hp = preset.hp || 400;
      player.maxHp = preset.maxHp || 400;
      player.mp = preset.mp || 200;
      player.maxMp = preset.maxMp || 200;
      player.attack = preset.attack || 50;
      player.defense = preset.defense || 30;
      engine.setState('player', player);
      engine.addLog('魂境试炼——' + trialData.title);
      UIRenderer.showBattleModal(trialData.enemy);
    }
  };
})();