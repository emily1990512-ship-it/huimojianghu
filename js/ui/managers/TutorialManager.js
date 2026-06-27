// js/ui/managers/TutorialManager.js
// 新手引导管理器：逐步教玩家熟悉界面和操作

const TutorialManager = (function() {
  let engine = null;
  let ui = null;
  let tutorialStep = 0;
  let _waitForModalClose = false;
  const tutorialSteps = [
    // 步骤1：查看状态栏
    { element: '#header-bar', message: '这是状态栏，显示你的生命、内力和货币', action: 'click' },
    // 步骤2：打开角色页面
    { element: '.nav-btn[data-page="status"]', message: '点击「角色」查看你的属性', action: 'click', nextPage: 'status' },
    // 步骤3：查看属性详解
    { element: '#btn-attr-detail', message: '点击「属性详解」了解各属性作用', action: 'click' },
    // 步骤4：返回江湖
    { element: '.nav-btn[data-page="jianghu"]', message: '点击「江湖」返回探索', action: 'click', nextPage: 'jianghu' },
    // 步骤5：与戚继光对话（自动打开对话筐，先选武器再交任务）
    { element: '.npc-talk-btn[data-npc="qi_jiguang"]', message: '与戚继光对话，选择兵器并完成主线任务', action: 'click', npcId: 'qi_jiguang' },
    // 步骤6：前往沧逝镇南郊战斗（模块地图使用 .world-map-exit 选择器）
    { element: '.world-map-exit[data-node-id="village_south"]', message: '点击「沧逝镇南」前往郊外，准备战斗', action: 'click', nextMap: 'village_south' },
    // 步骤7：击败沧逝镇南郊的流氓（地图有怪物，直接触发战斗）
    { element: '#header-bar', message: '击败沧逝镇南郊的流氓！', action: 'click', triggerBattle: true },
    // 步骤8：战斗结束后打开武学页面先修炼内功
    { element: '.nav-btn[data-page="skill"]', message: '点击「武学」修炼基础内功（内功等级=你的等级）', action: 'click', nextPage: 'skill' },
    // 步骤9：先修炼基础内功（提升等级，解锁外功修炼上限）
    { element: '.cultivate-skill-btn[data-skill-id="basic_internal"]', message: '点击「修炼」提升基础内功到至少2级', action: 'click' },
    // 步骤10：再修炼基础武学（动态选择器：运行时按武器路径替换）
    { element: '.cultivate-skill-btn[data-skill-id="__BASIC__"]', message: '点击「修炼」提升你的基础武学', action: 'click', dynamicSkill: true },
    // 步骤12：打开背包使用金疮药
    { element: '.nav-btn[data-page="bag"]', message: '点击「背包」使用金疮药', action: 'click', nextPage: 'bag' },
    // 步骤13：使用金疮药
    { element: '.bag-use-btn[data-item-id="potion_hp_s"]', message: '点击「使用」回复生命', action: 'click' },
    // 步骤14：引导结束
    { element: '.nav-btn[data-page="jianghu"]', message: '新手引导完成！开始你的江湖之旅吧', action: 'click', nextPage: 'jianghu' }
  ];

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  function startTutorial() {
    tutorialStep = 0;
    // T5：教程期间解除 modal-overlay 的点击拦截（允许点击底部导航）
    var overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.style.pointerEvents = 'none';
    showTutorialStep();
  }

  function showTutorialStep() {
    if (tutorialStep >= tutorialSteps.length) {
      endTutorial();
      return;
    }

    const step = tutorialSteps[tutorialStep];
    // T3：解析动态技能选择器
    var selector = step.element;
    if (step.dynamicSkill) {
      var player = engine.getState('player');
      var wp = player.weaponPath || 'fist';
      var basicMap = { sword:'basic_sword', blade:'basic_blade', fist:'basic_fist', staff:'basic_staff', spear:'basic_spear', dart:'basic_dart' };
      var basicId = basicMap[wp] || 'basic_fist';
      selector = '.cultivate-skill-btn[data-skill-id="' + basicId + '"]';
    }
    const target = document.querySelector(selector);
    if (!target) {
      // 目标元素还没生成，等一会再试（页面可能在渲染中）
      setTimeout(() => showTutorialStep(), 200);
      return;
    }

    // 高亮目标
    target.style.boxShadow = '0 0 0 4px #f5c542';
    target.style.zIndex = '9999';

    // 显示引导文字
    const existingTip = document.getElementById('tutorial-tip');
    if (existingTip) existingTip.remove();

    const tip = document.createElement('div');
    tip.id = 'tutorial-tip';
    tip.style.cssText = 'position:fixed; bottom:130px; left:20px; right:20px; background:#16213e; border:2px solid #f5c542; border-radius:10px; padding:15px; z-index:10000; color:#fff; pointer-events:auto;';
    tip.innerHTML = `
      <p>💡 ${step.message}</p>
      <div style="display:flex; gap:10px; margin-top:10px;">
        <button class="btn-small" id="tutorial-next">下一步</button>
        <button class="btn-small" id="tutorial-skip">跳过引导</button>
      </div>
    `;
    document.body.appendChild(tip);

    document.getElementById('tutorial-next').addEventListener('click', () => {
      target.style.boxShadow = '';
      target.style.zIndex = '';
      document.getElementById('tutorial-tip').remove();

      // 处理特殊步骤（触发模态/战斗的不自动推进，等交互完成）
      if (step.npcId) {
        GatherManager.showNpcTalkModal(step.npcId);
        _waitForModalClose = true;
        return; // 等NPC对话/武器选择完成后由外部推进
      }
      if (step.nextMap) {
        engine.setState('world.currentMap', step.nextMap);
        ui.renderPage('jianghu');
      }
      if (step.triggerBattle) {
        const mapData = GameData.maps.find(m => m.id === engine.getState('world.currentMap'));
        if (mapData && mapData.monsters && mapData.monsters.length > 0) {
          const monsterId = mapData.monsters[0];
          const monsterData = GameData.monsters.find(m => m.id === monsterId);
          if (monsterData) {
            const level = Math.max(1, (engine.getState('player.level') || 1) + 1);
            const enemy = {
              id: monsterData.id,
              name: monsterData.name,
              level: level,
              hp: (monsterData.baseHp || 100) + level * 10,
              maxHp: (monsterData.baseHp || 100) + level * 10,
              attack: (monsterData.baseAttack || 20) + level * 2,
              defense: (monsterData.baseDefense || 5) + level * 1,
              hitRate: monsterData.hit || 70,
              dodgeRate: monsterData.dodge || 5,
              critRate: (monsterData.critRate || 5),
              exp: monsterData.exp || 0,
              silver: monsterData.silver || 0,
              statuses: [],
              cooldowns: {},
              skills: monsterData.skills || [],
              type: monsterData.type || 'normal',
              dropTable: monsterData.dropTable || null,
              damageCapRatio: null,
              isBoss: false,
              isQinglong: false,
              _generated: true
            };
            ui.showBattleModal(enemy);
            return; // 战斗结束后由 endBattle 回调自动推进
          }
        }
      }

      tutorialStep++;
      if (step.nextPage) {
        ModalManager.hide(); // 关闭可能残留的弹窗
        ui.renderPage(step.nextPage);
      }
      showTutorialStep();
    });

    document.getElementById('tutorial-skip').addEventListener('click', () => {
      target.style.boxShadow = '';
      target.style.zIndex = '';
      document.getElementById('tutorial-tip').remove();
      endTutorial();
    });
  }

  function endTutorial() {
    engine.setState('flags.tutorialDone', true);
    // T5：恢复 modal-overlay 正常行为
    var overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.style.pointerEvents = '';
    ToastManager.show('引导完成！获得 500 银两、100 潜能');
    const player = engine.getState('player');
    player.silver += 500;
    player.potential += 100;
    engine.setState('player', player);
    ui.updateHeaderBar();
  }

  // 由 BattleManager 在战斗结束时调用，推进引导
  function onBattleEnd(victory) {
    if (!engine.getState('flags.tutorialDone') && victory) {
      setTimeout(() => {
        tutorialStep++;
        showTutorialStep();
      }, 500);
    }
  }

  function advanceAfterModal() {
    if (!_waitForModalClose) return;
    _waitForModalClose = false;
    tutorialStep++;
    showTutorialStep();
  }

  return {
    init,
    startTutorial,
    showTutorialStep,
    endTutorial,
    onBattleEnd,
    advanceAfterModal: advanceAfterModal
  };
})();

window.TutorialManager = TutorialManager;