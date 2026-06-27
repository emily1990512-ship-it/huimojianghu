// ==================== 游戏引擎 ====================
const GameEngine = (function() {
  let gameState = null;
  const modules = new Map();
  const eventListeners = new Map();
  let saveTimer = null;
  const SAVE_DEBOUNCE_MS = 800;

  const EventBus = {
    on(event, callback) {
      if (!eventListeners.has(event)) eventListeners.set(event, []);
      eventListeners.get(event).push(callback);
    },
    off(event, callback) {
      if (eventListeners.has(event)) {
        const list = eventListeners.get(event);
        const index = list.indexOf(callback);
        if (index > -1) list.splice(index, 1);
      }
    },
    emit(event, data) {
      if (eventListeners.has(event)) {
        eventListeners.get(event).forEach(cb => cb(data));
      }
    }
  };

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      if (gameState) window.Utils.storage.set('bxYetSave', gameState);
    }, SAVE_DEBOUNCE_MS);
  }

  function flushSave() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (gameState) window.Utils.storage.set('bxYetSave', gameState);
  }

  function createInitialState() {
    return {
      version: "2.0.0",
      player: {
        name: "江湖小虾米",
        level: 1,
        exp: 0,
        reborn: 0,
        sect: null,
        defectedFromSect: null,
        defectionDate: null,
        silver: 500,
        gold: 0,
        potential: 100,
        morality: 0,
        attributes: {
          str: 10,
          agi: 10,
          vit: 10,
          foc: 10
        },
        freeAttrPoints: 0,
        comprehension: 10,
        fortune: 10,
        hp: 200,
        maxHp: 200,
        mp: 100,
        maxMp: 100,
        attack: 20,
        defense: 10,
        hitRate: 85,
        dodgeRate: 5,
        special: {},
        weaponPath: null,
        activeSkin: 'wuxialihui/player-avatar.png',
        dialogueFlags: [],
        // v3.0 新增字段
        injuries: [],
        hunger: 0,
        renown: 0,
        sectRank: 'outer',
        masterId: null,
        bountyCompleted: 0,
        secretRealms: 0,
        fortuneTriggered: [],
        spouse: null,
        spouseCareUsed: false,
        spouseDualUsed: false,
        spouseAssistUsed: false,
        sectTrialCompleted: false,
        sectContribution: 0,
        equipment: { weapon: null, armor: null, pants: null, necklace: null, ring: null, shoes: null },
        inventory: [
          { id: "starter_sword", count: 1, _equipData: (function() {
              const instance = window.Utils.generateEquipInstance("sword_crit");
              if (instance) { instance.name = "新手木剑"; instance.desc = "戚继光赠予你的入门木剑。"; }
              return instance;
            })()
          },
          { id: "pants_white_linen", count: 1, _equipData: { id: "pants_white_linen", name: "粗布裤", type: "pants", quality: "white", baseAttack: 0, baseDefense: 3, baseHp: 20, baseMp: 10, baseHitRate: 0, baseDodgeRate: 0, baseDmgBonus: 0, baseSpecial: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] } },
          { id: "armor_white_linen", count: 1, _equipData: { id: "armor_white_linen", name: "粗布衣", type: "armor", quality: "white", baseAttack: 0, baseDefense: 5, baseHp: 30, baseMp: 0, baseHitRate: 0, baseDodgeRate: 0, baseDmgBonus: 0, baseSpecial: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] } },
          { id: "potion_hp_s", count: 3 },
          { id: "potion_mp_s", count: 2 },
          { id: "item_sickle", count: 1 },
          { id: "item_pickaxe", count: 1 },
          { id: "item_fishing_rod", count: 1 }
        ],
        skills: [],
        activeSkills: {
          fist: null,
          weapon: null,
          weapon2: null,
          lightfoot: null,
          internal: null,
          internal2: null,
          tricks: []
        },
        meridians: { ren: 0, du: 0, chong: 0, dai: 0 },
        meridianAcupoints: { ren: [false,false,false], du: [false,false,false], chong: [false,false,false], dai: [false,false,false] },
        zhenyuan: 0,
        lifeSkills: { herb: 1, mine: 1, skin: 1, fish: 1 },
        titles: [],
        activeTitle: null,
        unlockedAchievements: [],
        totalKills: 0,
        totalDeaths: 0,
        maxSingleDamage: 0,
        luckCounter: 0,           // Phase 1: 运气计数器（0-9）
        currentLuck: 0,           // Phase 1: 当前好运值
        killedBosses: [],         // Phase 3: 已击杀Boss列表
        levelMilestones: [50, 100, 150, 200, 250, 300, 350, 400, 450, 500], // Phase 3: 里程碑等级
        achievedMilestones: []    // Phase 3: 已达成里程碑
      },
      world: {
        currentMap: "village_center",
        bossQinglong: { hp: 120000, maxHp: 120000, stage: 1, claimedRewards: [false,false,false,false,false], weeklyChallenges: 0 },
        bossHeifeng: { alive: true, respawnTime: null, dailyChallenges: 0 },
        blackMarket: { active: false, map: null, expireTime: null, items: [] },
        dungeonProgress: {}, dungeonDailyCount: { weihu: 0, hala: 0, langhuan: 0 },
        dailyTaskRefresh: new Date().toISOString(),
        dailyActivity: 0, activityChestsClaimed: [false,false,false,false],
        activeQuests: [], completedQuests: [], questProgress: {},
        npcFavors: {},
        signInDays: 0, lastSignInDate: null, offlineAccumulated: 0,
        lastOfflineTime: null,
        dailyQuests: [], lastDailyRefresh: null,
        trackedQuestId: null,
        notebookDaysRemaining: 0, notebookExpRemaining: 0,
        preservedUltimate: null,
        logEntries: [],
        activatedSpiritEyes: [],
        spiritEyePotentialTimer: 0,
        // v3.0 新增字段
        season: 'spring',
        weather: 'clear',
        activeBounties: [],
        activeRealms: [],
        completedBounties: [],
        npcAges: {},
        npcDeaths: [],
        deadNpcIds: [],
        retiredNpcIds: [],
      },
      flags: { tutorialDone: false, mainQuestId: "main_001" },
      pendingAction: null, battleState: null
    };
  }

  function migrateSaveSchema(save) {
    if (!save.player) save.player = {};
    if (!save.world) save.world = {};
    if (!save.flags) save.flags = {};

    if (save.flags.npcFavors && typeof save.flags.npcFavors === 'object') {
      save.world.npcFavors = Object.assign({}, save.world.npcFavors || {}, save.flags.npcFavors);
      delete save.flags.npcFavors;
    }
    if (!save.world.npcFavors) save.world.npcFavors = {};

    if (save.world.spouse && !save.player.spouse) {
      save.player.spouse = save.world.spouse;
    }
    if (save.world.spouseAssistUsed && !save.player.spouseAssistUsed) {
      save.player.spouseAssistUsed = save.world.spouseAssistUsed;
    }

    if (save.player.morality === undefined) save.player.morality = 0;
    if (save.player.spouse === undefined) save.player.spouse = null;
    if (save.player.spouseCareUsed === undefined) save.player.spouseCareUsed = false;
    if (save.player.spouseDualUsed === undefined) save.player.spouseDualUsed = false;
    if (save.player.spouseAssistUsed === undefined) save.player.spouseAssistUsed = false;
    if (save.player.sectTrialCompleted === undefined) save.player.sectTrialCompleted = false;
    if (save.player.sectContribution === undefined) save.player.sectContribution = 0;
    if (save.world.npcFavorRewardsClaimed === undefined) save.world.npcFavorRewardsClaimed = {};
    if (save.world.lastOfflineTime === undefined) save.world.lastOfflineTime = Date.now();
  }

  return {
    getState(path) {
      if (!gameState) return null;
      if (!path) return window.Utils.deepClone(gameState);
      const keys = path.split('.');
      let value = gameState;
      for (const key of keys) {
        if (value === undefined || value === null) return undefined;
        value = value[key];
      }
      return typeof value === 'object' ? window.Utils.deepClone(value) : value;
    },
    setState(path, value) {
      if (!gameState) return;
      const keys = path.split('.');
      let target = gameState;
      for (let i = 0; i < keys.length - 1; i++) {
        if (target[keys[i]] === undefined) target[keys[i]] = {};
        target = target[keys[i]];
      }
      target[keys[keys.length - 1]] = value;
      EventBus.emit('stateChanged', { path, value });
      scheduleSave();
    },
    updateState(updates) {
      for (const [path, value] of Object.entries(updates)) {
        this.setState(path, value);
      }
    },
    resetGame() {
      // 清理全局定时器（修复 M3）
      if (window._gameIntervals) {
        window._gameIntervals.forEach(function(t) { clearInterval(t); });
        window._gameIntervals = [];
      }
      gameState = createInitialState();
      EventBus.emit('gameReset');
      flushSave();
    },
    saveGame() {
      flushSave();
    },
    flushSave,
    loadGame() {
      if (!window.Utils) { console.error('Utils not loaded. Check if js/utils.js 404 in Network tab. typeof Utils='+typeof Utils+' window.Utils='+window.Utils); return false; }
      const saved = window.Utils.storage.get('bxYetSave');
      if (saved && saved.version) {
        gameState = this.upgradeSave(saved);
        EventBus.emit('gameLoaded', gameState);
        return true;
      }
      return false;
    },
    upgradeSave(save) {
      // ========== 版本号范围判断（修复 M4） ==========
      if (!save.version) save.version = "1.0.0";
      var saveVer = parseFloat(save.version);
      if (isNaN(saveVer)) saveVer = 1.0;
      // 仅当版本低于 2.0 时执行升级迁移
      if (saveVer < 2.0) {
        if (!save.player) save.player = {};
        if (!save.world) save.world = {};
        if (!save.flags) save.flags = {};
        save.version = "2.0.0";
      }
      if (!save.player) save.player = {};
      if (!save.world) save.world = {};
      if (!save.flags) save.flags = {};

      migrateSaveSchema(save);

      // ========== 修复 M2：补全 createInitialState 中所有字段的兜底初始化 ==========
      // --- player 基础字段 ---
      if (save.player.level === undefined) save.player.level = 1;
      if (save.player.exp === undefined) save.player.exp = 0;
      if (save.player.reborn === undefined) save.player.reborn = 0;
      if (save.player.sect === undefined) save.player.sect = null;
      if (save.player.silver === undefined) save.player.silver = 500;
      if (save.player.gold === undefined) save.player.gold = 0;
      if (save.player.potential === undefined) save.player.potential = 100;
      if (save.player.morality === undefined) save.player.morality = 0;
      if (save.player.freeAttrPoints === undefined) save.player.freeAttrPoints = 0;
      if (save.player.comprehension === undefined) save.player.comprehension = 10;
      if (save.player.fortune === undefined) save.player.fortune = 10;
      if (save.player.hp === undefined) save.player.hp = 200;
      if (save.player.maxHp === undefined) save.player.maxHp = 200;
      if (save.player.mp === undefined) save.player.mp = 100;
      if (save.player.maxMp === undefined) save.player.maxMp = 100;
      if (save.player.attack === undefined) save.player.attack = 20;
      if (save.player.defense === undefined) save.player.defense = 10;
      if (save.player.hitRate === undefined) save.player.hitRate = 85;
      if (save.player.dodgeRate === undefined) save.player.dodgeRate = 5;
      if (!save.player.special) save.player.special = {};
      if (save.player.weaponPath === undefined) save.player.weaponPath = null;
      if (save.player.activeSkin === undefined) save.player.activeSkin = 'wuxialihui/player-avatar.png';
      if (!save.player.dialogueFlags) save.player.dialogueFlags = [];
      // v3.0: 防御初始化（数组用 Array.isArray，对象用 typeof，数字用 === undefined）——【P05】【P08】
      if (!Array.isArray(save.player.injuries)) save.player.injuries = [];
      if (save.player.hunger === undefined) save.player.hunger = 0;
      if (save.player.renown === undefined) save.player.renown = 0;
      if (save.player.sectRank === undefined) save.player.sectRank = 'outer';
      if (save.player.masterId === undefined) save.player.masterId = null;
      if (save.player.bountyCompleted === undefined) save.player.bountyCompleted = 0;
      if (save.player.secretRealms === undefined) save.player.secretRealms = 0;
      if (!Array.isArray(save.player.fortuneTriggered)) save.player.fortuneTriggered = [];
      // --- player 装备/技能 ---
      if (!save.player.equipment) save.player.equipment = { weapon:null, armor:null, pants:null, necklace:null, ring:null, shoes:null };
      if (!save.player.inventory) save.player.inventory = [];
      if (!save.player.skills) save.player.skills = [];
      if (!save.player.activeSkills) save.player.activeSkills = { fist:null, weapon:null, weapon2:null, lightfoot:null, internal:null, internal2:null, tricks:[] };
      if (save.player.activeSkills.weapon2 === undefined) save.player.activeSkills.weapon2 = null;
      if (save.player.activeSkills.internal2 === undefined) save.player.activeSkills.internal2 = null;
      if (!save.player.attributes) save.player.attributes = { str:10, agi:10, vit:10, foc:10 };
      // --- player 经脉/生活/称号 ---
      if (!save.player.meridians) save.player.meridians = { ren:0, du:0, chong:0, dai:0 };
      if (!save.player.meridianAcupoints) save.player.meridianAcupoints = { ren:[false,false,false], du:[false,false,false], chong:[false,false,false], dai:[false,false,false] };
      if (save.player.zhenyuan === undefined) save.player.zhenyuan = 0;
      if (!save.player.lifeSkills) save.player.lifeSkills = { herb:1, mine:1, skin:1, fish:1 };
      if (save.player.lifeSkillExp === undefined) save.player.lifeSkillExp = {};
      if (!save.player.titles) save.player.titles = [];
      if (save.player.activeTitle === undefined) save.player.activeTitle = null;
      if (!save.player.unlockedAchievements) save.player.unlockedAchievements = [];
      // --- player 统计/里程碑 ---
      if (save.player.totalKills === undefined) save.player.totalKills = 0;
      if (save.player.totalDeaths === undefined) save.player.totalDeaths = 0;
      if (save.player.maxSingleDamage === undefined) save.player.maxSingleDamage = 0;
      if (save.player.luckCounter === undefined) save.player.luckCounter = 0;
      if (save.player.currentLuck === undefined) save.player.currentLuck = 0;
      if (!save.player.killedBosses) save.player.killedBosses = [];
      if (!save.player.levelMilestones) save.player.levelMilestones = [50,100,150,200,250,300,350,400,450,500];
      if (!save.player.achievedMilestones) save.player.achievedMilestones = [];
      // --- player 永久buff ---
      if (!save.player.permanentBuffs) save.player.permanentBuffs = {};
      if (save.player.bagExpandSlots === undefined) save.player.bagExpandSlots = 0;

      // --- world 字段 ---
      if (save.world.currentMap === undefined) save.world.currentMap = "village_center";
      if (!save.world.bossQinglong) save.world.bossQinglong = { hp:120000, maxHp:120000, stage:1, claimedRewards:[false,false,false,false,false], weeklyChallenges:0 };
      if (!save.world.bossHeifeng) save.world.bossHeifeng = { alive:true, respawnTime:null, dailyChallenges:0 };
      if (!save.world.blackMarket) save.world.blackMarket = { active:false, map:null, expireTime:null, items:[] };
      if (!save.world.dungeonProgress) save.world.dungeonProgress = {};
      if (save.world.dungeonDailyCount === undefined) save.world.dungeonDailyCount = {};
      if (save.world.signInDays === undefined) save.world.signInDays = 0;
      if (save.world.lastSignInDate === undefined) save.world.lastSignInDate = null;
      if (!save.world.signInStreakClaimed) save.world.signInStreakClaimed = [];
      if (save.world.offlineAccumulated === undefined) save.world.offlineAccumulated = 0;
      if (save.world.lastOfflineTime === undefined) save.world.lastOfflineTime = Date.now();
      if (save.world.lastDailyRefresh === undefined) save.world.lastDailyRefresh = null;
      if (save.world.dailyQuests === undefined) save.world.dailyQuests = [];
      if (save.world.completedDailyQuests === undefined) save.world.completedDailyQuests = [];
      if (save.world.dailyActivity === undefined) save.world.dailyActivity = 0;
      if (save.world.activityChestsClaimed === undefined) save.world.activityChestsClaimed = [false,false,false,false];
      if (save.world.dailyTaskStreak === undefined) save.world.dailyTaskStreak = 0;
      if (save.world.trackedQuestId === undefined) save.world.trackedQuestId = null;
      if (save.world.notebookDaysRemaining === undefined) save.world.notebookDaysRemaining = 0;
      if (save.world.notebookExpRemaining === undefined) save.world.notebookExpRemaining = 0;
      if (save.world.preservedUltimate === undefined) save.world.preservedUltimate = null;
      if (!save.world.activatedSpiritEyes) save.world.activatedSpiritEyes = [];
      if (save.world.spiritEyePotentialTimer === undefined) save.world.spiritEyePotentialTimer = 0;
      if (save.world.logEntries === undefined) save.world.logEntries = [];
      // v3.0: world 新字段 ——【P05】
      if (save.world.season === undefined) save.world.season = 'spring';
      if (save.world.weather === undefined) save.world.weather = 'clear';
      if (!Array.isArray(save.world.activeBounties)) save.world.activeBounties = [];
      if (!Array.isArray(save.world.activeRealms)) save.world.activeRealms = [];
      if (!Array.isArray(save.world.completedBounties)) save.world.completedBounties = [];
      if (typeof save.world.npcAges !== 'object' || save.world.npcAges === null) save.world.npcAges = {};
      if (!Array.isArray(save.world.npcDeaths)) save.world.npcDeaths = [];
      if (!Array.isArray(save.world.deadNpcIds)) save.world.deadNpcIds = [];
      if (!Array.isArray(save.world.retiredNpcIds)) save.world.retiredNpcIds = [];
      // --- world 经济字段（防止重复领取漏洞） ---
      if (!save.world.purchasedFunds) save.world.purchasedFunds = {};
      if (!save.world.claimedFundRewards) save.world.claimedFundRewards = {};
      if (!save.world.jianghu || !save.world.jianghu.world_events) {
        var jhInit = (typeof JianghuEngine !== 'undefined' && JianghuEngine._createInitialState) ? JianghuEngine._createInitialState() : { world_events:[], player_tags:[], npc_memories:{}, player_stats:{} };
        save.world.jianghu = Object.assign(jhInit, save.world.jianghu || {});
      }
      if (!save.world.gatherCooldowns) save.world.gatherCooldowns = {};
      if (!save.world.dungeonSweepCount) save.world.dungeonSweepCount = {};
      if (save.world.langhuanLastDate === undefined) save.world.langhuanLastDate = null;
      if (save.world.jianghuLastTick === undefined) save.world.jianghuLastTick = null;
      if (save.world.debugMode === undefined) save.world.debugMode = false;
      if (save.world.battleSpeed === undefined) save.world.battleSpeed = 1;
      if (save.world.autoBattleStrategy === undefined) save.world.autoBattleStrategy = 'balanced';
      if (save.world.skipBattleAnim === undefined) save.world.skipBattleAnim = false;
      // --- world 活跃/npc ---
      if (save.world.dailyTaskRefresh === undefined) save.world.dailyTaskRefresh = new Date().toISOString();
      if (!save.world.activeQuests) save.world.activeQuests = [];
      if (!save.world.completedQuests) save.world.completedQuests = [];
      if (!save.world.questProgress) save.world.questProgress = {};

      // --- flags ---
      if (save.flags.tutorialDone === undefined) save.flags.tutorialDone = false;
      if (save.flags.mainQuestId === undefined) save.flags.mainQuestId = "main_001";

      // --- 顶层 ---
      if (save.pendingAction === undefined) save.pendingAction = null;
      if (save.battleState === undefined) save.battleState = null;

      return save;
    },
    registerModule(name, module) {
      modules.set(name, module);
      if (module.init) module.init(this);
    },
    getModule(name) {
      return modules.get(name);
    },
    on: EventBus.on.bind(EventBus),
    off: EventBus.off.bind(EventBus),
    emit: EventBus.emit.bind(EventBus),
    setBattleState(battleState) {
      if (!gameState) return;
      gameState.battleState = battleState;
      flushSave();
    },
    clearBattleState() {
      if (!gameState) return;
      gameState.battleState = null;
      flushSave();
    },
    getBattleState() {
      return gameState?.battleState || null;
    },
    setPendingAction(action) {
      if (!gameState) return;
      gameState.pendingAction = action;
      flushSave();
    },
    clearPendingAction() {
      if (!gameState) return;
      gameState.pendingAction = null;
      flushSave();
    },
    getPendingAction() {
      return gameState?.pendingAction || null;
    },
    addLog(message) {
      if (!gameState) return;
      if (!gameState.world.logEntries) gameState.world.logEntries = [];
      gameState.world.logEntries.unshift({ message, timestamp: Date.now() });
      if (gameState.world.logEntries.length > 20) gameState.world.logEntries.pop();
      EventBus.emit('logAdded', { message });
      scheduleSave();
    },
    touchOfflineTime() {
      if (!gameState) return;
      gameState.world.lastOfflineTime = Date.now();
      scheduleSave();
    }
  };
})();

window.GameEngine = GameEngine;
