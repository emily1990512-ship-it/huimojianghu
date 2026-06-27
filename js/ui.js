// ==================== UI 渲染器（精简版） ====================
// 职责：初始化各管理器、页面路由、状态栏更新、暴露统一接口
const UIRenderer = (function() {
  let engine = null;
  let currentPage = 'jianghu';
  const viewContainer = document.getElementById('view-container');

  // 初始化：注入引擎，绑定管理器，监听状态变化
  function init(engineInstance) {
    engine = engineInstance;
    // 所有管理器初始化
    GatherManager.init(engine, UIRenderer);
    BattleManager.init(engine, UIRenderer);
    AchievementManager.init(engine, UIRenderer);
    EventManager.init(engine, UIRenderer);
    ShopManager.init(engine, UIRenderer);
    TravelManager.init(engine, UIRenderer);
    TutorialManager.init(engine, UIRenderer);
    DialogueManager.init(engine, UIRenderer);
    WeatherManager.init(engine);
    WorldEventManager.init(engine, UIRenderer);

    // 监听状态变化，自动刷新状态栏和当前页面
    let updatingFromStatus = false;
    engine.on('stateChanged', (data) => {
      if (engine.getBattleState()) return; // 战斗期间禁止一切页面刷新
      updateHeaderBar();
      updateNavLock();
      if (currentPage === 'status' && data.path?.startsWith('player') && !updatingFromStatus) {
        updatingFromStatus = true;
        renderPage('status');
        setTimeout(() => { updatingFromStatus = false; }, 0);
      }
    });
    engine.on('gameLoaded', () => { updateHeaderBar(); renderPage(currentPage); });
    engine.on('gameReset', () => { updateHeaderBar(); renderPage(currentPage); });
    // 头像点击 → 立绘切换面板
    var avatarEl = document.getElementById('header-avatar');
    if (avatarEl) {
      avatarEl.addEventListener('click', function(e) {
        e.stopPropagation();
        showSkinPanel();
      });
    }
    updateHeaderBar();
  }

  // 更新顶部状态栏
  function updateHeaderBar() {
    const player = engine.getState('player');
    if (!player) return;
    document.getElementById('player-name').textContent = player.name;
    document.getElementById('player-level').textContent = '等级 ' + (player.level || 1);
    const internalLv = window.Utils.getPlayerInternalLevel(player);
    const stage = window.Utils.getSkillStage(internalLv);
    document.getElementById('player-stage').textContent = '内功 ' + stage.name + ' Lv.' + internalLv;
    document.getElementById('stat-hp').textContent = `${player.hp}/${player.maxHp}`;
    document.getElementById('stat-mp').textContent = `${player.mp}/${player.maxMp}`;
    document.getElementById('stat-silver').textContent = window.Utils.formatNumber(player.silver);
    document.getElementById('stat-gold').textContent = player.gold;
    const morality = player.morality || 0;
    document.getElementById('stat-morality').textContent = morality > 0 ? `+${morality}` : String(morality);
    document.getElementById('stat-potential').textContent = window.Utils.formatNumber(player.potential);
    // 同步状态栏头像为当前立绘
    updateHeaderAvatar();
    updateWeatherIcon();
    AchievementManager.checkSecretAchievements();
  }

  // v3.0 天气图标
  function updateWeatherIcon() {
    var world = engine.getState('world');
    var weather = world ? world.weather : 'clear';
    var icons = { clear: '☀️', rain: '🌧️', snow: '❄️', fog: '🌫️', storm: '⛈️' };
    var existing = document.getElementById('weather-icon');
    if (existing) { existing.textContent = icons[weather] || '☀️'; return; }
    var el = document.createElement('span');
    el.id = 'weather-icon';
    el.style.cssText = 'font-size:14px;margin-left:4px;';
    el.textContent = icons[weather] || '☀️';
    var stage = document.getElementById('player-stage');
    if (stage) stage.parentNode.insertBefore(el, stage.nextSibling);
  }

  // 同步状态栏头像 src
  function updateHeaderAvatar() {
    var avatarEl = document.getElementById('header-avatar');
    if (!avatarEl) return;
    var player = engine.getState('player');
    var src = (player && player.activeSkin) ? player.activeSkin : 'wuxialihui/player-avatar.png';
    if (avatarEl.src && avatarEl.src.endsWith && avatarEl.src.indexOf(src) !== -1) return;
    avatarEl.src = src;
  }

  // ========== 立绘切换面板 ==========
  var SKIN_LIST = [
    { path: 'wuxialihui/player-avatar.png', name: '江湖小虾米' },
    { path: 'wuxialihui/skin_sword_1.png',  name: '剑客·壹' },
    { path: 'wuxialihui/skin_sword_2.png',  name: '剑客·贰' },
    { path: 'wuxialihui/skin_sword_3.png',  name: '剑客·叁' },
    { path: 'wuxialihui/skin_sword_4.png',  name: '剑客·肆' },
    { path: 'wuxialihui/skin_sword_5.png',  name: '剑客·伍' },
    { path: 'wuxialihui/skin_blade_1.png',  name: '刀客·壹' },
    { path: 'wuxialihui/skin_blade_2.png',  name: '刀客·贰' },
    { path: 'wuxialihui/skin_blade_3.png',  name: '刀客·叁' },
    { path: 'wuxialihui/skin_blade_4.png',  name: '刀客·肆' },
    { path: 'wuxialihui/skin_blade_5.png',  name: '刀客·伍' },
    { path: 'wuxialihui/skin_spear_1.png',  name: '枪兵·壹' },
    { path: 'wuxialihui/skin_spear_2.png',  name: '枪兵·贰' },
    { path: 'wuxialihui/skin_spear_3.png',  name: '枪兵·叁' },
    { path: 'wuxialihui/skin_spear_4.png',  name: '枪兵·肆' },
    { path: 'wuxialihui/skin_spear_5.png',  name: '枪兵·伍' },
    { path: 'wuxialihui/skin_staff_1.png',  name: '棍僧' },
    { path: 'wuxialihui/skin_fist_1.png',   name: '拳师' },
    { path: 'wuxialihui/skin_dart_1.png',   name: '暗器' }
  ];

  function showSkinPanel() {
    // 战斗中不阻止打开面板，但 Modal 会在战斗全屏上方
    var player = engine.getState('player');
    var active = player && player.activeSkin ? player.activeSkin : 'wuxialihui/player-avatar.png';

    var html = '<div class="skin-grid">';
    for (var i = 0; i < SKIN_LIST.length; i++) {
      var skin = SKIN_LIST[i];
      var isActive = (skin.path === active);
      html += '<div class="skin-item' + (isActive ? ' active' : '') + '" data-skin-path="' + skin.path + '">';
      html += '<img src="' + skin.path + '" class="skin-thumb" alt="' + skin.name + '" onerror="this.style.opacity=0.3;this.src=\'wuxialihui/player-avatar.png\'">';
      html += '<span class="skin-name">' + skin.name + '</span>';
      if (isActive) html += '<span class="skin-badge">使用中</span>';
      html += '</div>';
    }
    html += '</div>';

    ModalManager.show(html, '立绘切换');

    // 绑定点击事件
    var items = document.querySelectorAll('.skin-item');
    for (var j = 0; j < items.length; j++) {
      (function(item) {
        item.addEventListener('click', function() {
          var path = item.dataset.skinPath;
          if (!path) return;
          // 已是当前立绘 → 不做任何事
          if (path === active) return;
          // 更新 player
          player.activeSkin = path;
          engine.setState('player', player);
          // 同步头像
          updateHeaderAvatar();
          // 同步战斗界面立绘（如果可见）
          var battleFs = document.getElementById('battle-fullscreen');
          if (battleFs) {
            var battleImg = battleFs.querySelector('.demon-avatar');
            if (battleImg) battleImg.src = path;
          }
          // 关闭面板
          ModalManager.hide();
          ToastManager.show('已切换为「' + getSkinName(path) + '」');
          engine.saveGame();
        });
      })(items[j]);
    }
  }

  function getSkinName(path) {
    for (var i = 0; i < SKIN_LIST.length; i++) {
      if (SKIN_LIST[i].path === path) return SKIN_LIST[i].name;
    }
    return '未知立绘';
  }

  // 页面路由：根据名称生成对应页面的 HTML
  function updateNavLock() {
    var playerLv = (engine.getState('player') || {}).level || 1;
    var pageReqs = { social: 15, activity: 5 };
    document.querySelectorAll('.nav-btn').forEach(function(btn) {
      var req = pageReqs[btn.dataset.page] || 0;
      var locked = playerLv < req;
      btn.classList.toggle('locked', locked);
      if (locked) {
        btn.title = '等级 ' + req + ' 解锁';
        if (!btn.querySelector('.lock-icon')) btn.innerHTML += '<span class="lock-icon" style="font-size:10px;">🔒</span>';
      } else {
        btn.title = '';
        var lockIcon = btn.querySelector('.lock-icon');
        if (lockIcon) lockIcon.remove();
      }
    });
  }

  // 滚动位置缓存 + 点击穿透防护
  var _scrollCache = {};
  var _clickShieldUntil = 0;  // 在此时间之前屏蔽所有非导航点击

  function renderPage(page) {
    try {
      // 保存滚动位置（从 viewContainer 或 window）
      if (currentPage && viewContainer) {
        var st = viewContainer.scrollTop;
        if (!st) st = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (st > 0) _scrollCache[currentPage] = st;
      }
      // 激活点击屏蔽（防止战斗结束后穿透点击）
      // 渲染 jianghu 时屏蔽 1200ms，移动端 touch 事件链比 PC 长
      if (page === 'jianghu') {
        window._clickShieldUntil = Date.now() + 1200;
      }
      currentPage = page;
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === page);
      });
      updateNavLock();
      let html = '';
    let container = document.getElementById('view-container');
    if (page === 'jianghu' || page === 'equip') {
      container.classList.add('no-scroll');
    } else {
      container.classList.remove('no-scroll');
    }
    switch (page) {
      case 'jianghu': html = JianghuPage.render(engine, UIRenderer); break;
      case 'skill':   html = SkillPage.render(engine, UIRenderer); break;
      case 'equip':
        html = EquipPage.render(engine, UIRenderer);
        setTimeout(() => { if (EquipPage.bindEvents) EquipPage.bindEvents(engine, UIRenderer); }, 100);
        break;
      case 'bag':     html = BagPage.render(engine, UIRenderer); break;
      case 'quest':   html = QuestPage.render(engine, UIRenderer); break;
      case 'status':  html = StatusPage.render(engine, UIRenderer); break;
      case 'activity': html = ActivityPage.render(engine, UIRenderer); break;
      case 'social':   html = SocialPage.render(engine, UIRenderer); break;
      case 'system':  html = SystemPage.render(engine, UIRenderer); break;
      default: html = '<div class="panel-card">页面开发中...</div>';
    }
    viewContainer.innerHTML = html;
    // 恢复滚动位置（立即恢复，不使用 RAF 避免延迟覆盖用户操作）
    var savedScroll = _scrollCache[page];
    if (savedScroll !== undefined && savedScroll > 0) {
      viewContainer.scrollTop = savedScroll;
      window.scrollTo(0, savedScroll);
      document.documentElement.scrollTop = savedScroll;
      // 清除已使用的缓存，防止后续误触发
      _scrollCache[page] = 0;
    }
    // 如果是江湖页面，绑定模块地图点击事件 + NPC 自动对话
    if (page === 'jianghu' && typeof JianghuPage !== 'undefined' && JianghuPage._bindModuleClick) {
      setTimeout(function() { JianghuPage._bindModuleClick(); }, 150);
      if (JianghuPage._checkAutoTalk) {
        const mapId = engine.getState('world.currentMap');
        setTimeout(function() { JianghuPage._checkAutoTalk(mapId, engine, UIRenderer); }, 600);
      }
    }
    } catch (e) {
      console.error('渲染崩溃', e);
      viewContainer.innerHTML = '<div class="panel-card">页面出错，请刷新。错误：' + e.message + '</div>';
    }
  }

  // 品质颜色码
  function getQualityColor(quality) {
    const colors = { white:'#8c8c8c', green:'#2d7d2d', blue:'#2d5f8c', purple:'#7d2d8c', orange:'#cc7a2d', red:'#cc3232' };
    return colors[quality] || '#8c8c8c';
  }

  const showToast = (msg, duration) => ToastManager.show(msg, duration);
  const hideModal = () => ModalManager.hide();

  const gatherFns = GatherManager;
  const battleFns = BattleManager;
  const achieveFns = AchievementManager;
  const shopFns = ShopManager;
  const eventFns = EventManager;

  return {
    init,
    renderPage,
    updateHeaderBar,
    hideModal,
    showToast,
    getQualityColor,
    getCurrentPage: () => currentPage,

    getGatherCooldownRemaining: gatherFns.getGatherCooldownRemaining,
    formatCooldown: gatherFns.formatCooldown,
    restoreGatherCooldowns: gatherFns.restoreGatherCooldowns,
    showQuantityModal: gatherFns.showQuantityModal,
    showGatherModal: gatherFns.showGatherModal,
    showAvailableQuestsModal: gatherFns.showAvailableQuestsModal,
    rechargeGold: gatherFns.rechargeGold,
    rechargeSilver: gatherFns.rechargeSilver,
    rechargePotential: gatherFns.rechargePotential,
    rechargeAll: gatherFns.rechargeAll,
    showRebornModal: () => GatherManager.showRebornModal(engine, UIRenderer),
    showNpcTalkModal: gatherFns.showNpcTalkModal,
    showCreateCharacterModal: gatherFns.showCreateCharacterModal,
    showAllocPointsModal: gatherFns.showAllocPointsModal,
    showDefectionModal: gatherFns.showDefectionModal,
    doDefect: gatherFns.doDefect,
    exportSave: gatherFns.exportSave,
    importSave: gatherFns.importSave,
    giveAlms: gatherFns.giveAlms,

    showBattleModal: battleFns.showBattleModal,
    battleAction: battleFns.battleAction,
    battleEscape: battleFns.battleEscape,
    endBattle: battleFns.endBattle,

    checkSecretAchievements: achieveFns.checkSecretAchievements,
    unlockAchievement: achieveFns.unlockAchievement,
    checkFirecrackerAchievement: achieveFns.checkFirecrackerAchievement,
    checkPeepBathAchievement: achieveFns.checkPeepBathAchievement,
    checkWineImmortalAchievement: achieveFns.checkWineImmortalAchievement,
    checkDragonSlayerAchievement: achieveFns.checkDragonSlayerAchievement,
    checkWorkerAchievement: achieveFns.checkWorkerAchievement,
    checkLuckyAchievement: achieveFns.checkLuckyAchievement,
    checkUnluckyAchievement: achieveFns.checkUnluckyAchievement,
    trackComboHits: achieveFns.trackComboHits,
    trackDodge: achieveFns.trackDodge,
    resetDodge: achieveFns.resetDodge,

    showShopModal: shopFns.showShopModal,
    showSectDonateModal: shopFns.showSectDonateModal,
    buyItem: shopFns.buyItem,
    showReforgeModal: shopFns.showReforgeModal,
    showItemDetailModal: shopFns.showItemDetailModal,
    showBlackMarketModal: shopFns.showBlackMarketModal,
    buyBlackMarketItem: shopFns.buyBlackMarketItem,
    goToBlackMarket: shopFns.goToBlackMarket,
    initBlackMarketTimer: shopFns.initBlackMarketTimer,

    triggerEvent: eventFns.triggerEvent,

    showCultivateModal: (skillId) => SkillPage.showCultivateModal(engine, UIRenderer, skillId),
    showEquipSkillModal: (slot) => SkillPage.showEquipSkillModal(engine, UIRenderer, slot),
    showForgetSkillModal: (skillId) => SkillPage.showForgetSkillModal(engine, UIRenderer, skillId),
    showTrickManagerModal: (skillId) => SkillPage.showTrickManagerModal(engine, UIRenderer, skillId),
    showShardPanelModal: () => SkillPage.showShardPanelModal(engine, UIRenderer),
    showXiaowuxiangSelectModal: (skillId) => SkillPage.showXiaowuxiangSelectModal(engine, UIRenderer, skillId),

    useItem: (itemId) => BagPage.useItem(engine, UIRenderer, itemId),
    composeShard: (itemId) => BagPage.composeShard(engine, UIRenderer, itemId),
    sellItem: (itemId) => BagPage.sellItem(engine, UIRenderer, itemId),
    equipItem: (itemId) => EquipPage.equipFromInventory(itemId),
    addItemToInventory: (itemId, count) => BagPage.addItemToInventory(engine, itemId, count),
    addItemsToInventory: (items) => BagPage.addItemsToInventory(engine, items),

    enterDungeon: (id) => ActivityPage.enterDungeon(engine, UIRenderer, id),
    startDungeonFloor: (dungeonId, floor) => ActivityPage.startDungeonFloor(engine, UIRenderer, dungeonId, floor),
    sweepDungeon: (dungeonId) => ActivityPage.sweepDungeon(engine, UIRenderer, dungeonId),
    enterBoss: (bossId) => ActivityPage.enterBoss(engine, UIRenderer, bossId),
    claimQinglongChest: (stageIdx) => ActivityPage.claimQinglongChest(engine, UIRenderer, stageIdx),

    acceptQuest: (questId) => QuestPage.acceptQuest(engine, UIRenderer, questId),
    completeQuest: (questId) => QuestPage.completeQuest(engine, UIRenderer, questId),
    claimDailyQuest: (dailyId) => QuestPage.claimDailyQuest(engine, UIRenderer, dailyId),
    claimActivityChest: (idx) => QuestPage.claimActivityChest(engine, UIRenderer, idx),
    refreshDailyQuests: () => QuestPage.refreshDailyQuests(engine, UIRenderer),
    updateQuestProgress: (type, target, count) => QuestPage.updateQuestProgress(engine, UIRenderer, type, target, count),
    showQuestDetailModal: (questId) => QuestPage.showQuestDetailModal(engine, UIRenderer, questId),
    trackQuest: (questId) => QuestPage.trackQuest(engine, UIRenderer, questId),

    showAttrDetailModal: () => StatusPage.showAttrDetailModal(engine, UIRenderer),
    showMeridianModal: () => StatusPage.showMeridianModal(engine, UIRenderer),
    upgradeMeridian: (id) => StatusPage.upgradeMeridian(engine, UIRenderer, id),
    showLifeSkillsModal: () => StatusPage.showLifeSkillsModal(engine, UIRenderer),
    showCraftModal: () => StatusPage.showCraftModal(engine, UIRenderer),
    craftItem: (recipeId) => StatusPage.craftItem(engine, UIRenderer, recipeId),
    checkAndUnlockTitles: () => StatusPage.checkAndUnlockTitles(engine),
    showTitleSelectModal: () => StatusPage.showTitleSelectModal(engine, UIRenderer),

    showOfflineModal: () => SystemPage.showOfflineModal(engine, UIRenderer),
    signIn: () => SystemPage.signIn(engine, UIRenderer),
    renderSignInCalendar: () => SystemPage.renderSignInCalendar(engine),
    renderGrowthFunds: () => SystemPage.renderGrowthFunds(engine, UIRenderer),
    buyFund: (fundId) => SystemPage.buyFund(engine, UIRenderer, fundId),
    claimFundReward: (fundId, idx) => SystemPage.claimFundReward(engine, UIRenderer, fundId, idx),
    showAchievementsModal: () => SystemPage.showAchievementsModal(engine, UIRenderer),
    showLeaderboardModal: () => SystemPage.showLeaderboardModal(engine, UIRenderer),
    claimNotebookExp: () => SystemPage.claimNotebookExp(engine, UIRenderer),
    accelerateNotebook: () => SystemPage.accelerateNotebook(engine, UIRenderer),
    initHeifengTimer: () => SystemPage.initHeifengTimer(),

    showTravelActions: (mapId) => TravelManager.showTravelActions(mapId),
    onTravelBattleEnd: (victory) => TravelManager.onTravelBattleEnd(victory),
    showEnhanceModal: (itemId) => EnhanceManager.showEnhanceModal(itemId),
    showDecomposeModal: () => EnhanceManager.showDecomposeModal(),

    startTutorial: () => TutorialManager.startTutorial(),
    showTutorialStep: () => TutorialManager.showTutorialStep(),
    endTutorial: () => TutorialManager.endTutorial(),

    showSkinPanel: showSkinPanel,
    updateHeaderAvatar: updateHeaderAvatar,

    // v3.0 新功能入口
    showBountyBoard: function() { WorldEventManager.showBountyBoard(); },
    showTournament: function() { WorldEventManager.showTournament(); },
    showStoryteller: function(npcId) { WorldEventManager.showStoryteller(npcId); },
    initWorldMsgBar: function() { WorldEventManager.initMsgBar(); },
    refreshWorldMsgBar: function() { WorldEventManager.refreshMsgBar(); },
    updateWeatherIcon: updateWeatherIcon,

    // 旧 NPC 功能列表回退
    showOldNpcActions: function(npcId) {
      GatherManager.showNpcTalkModal(npcId);
    },
  };
})();

window.UIRenderer = UIRenderer;