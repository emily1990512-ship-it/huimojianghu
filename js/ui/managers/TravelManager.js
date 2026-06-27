// ==================== 旅行与地图探索管理器 ====================
// 负责：行动选项框、换地图叙事、事件触发判定

const TravelManager = (function() {
  let engine = null;
  let ui = null;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  // ========== 显示行动选项框 ==========
  function showTravelActions(mapId) {
    // 使用 JianghuPage 中定义的传送点列表
    const targets = JianghuPage.EXPLORE_TARGETS || [
      { id: 'village_center', name: '沧逝镇中心', module: 'village' },
      { id: 'shuntian_city', name: '沧岚府', module: 'shuntian' },
      { id: 'qingyun_city', name: '青云城', module: 'qingyun' },
      { id: 'jingang_ferry', name: '金刚渡口', module: 'jingang' },
      { id: 'tiexue_city', name: '铁血城', module: 'xuesha' },
      { id: 'bazhou_city', name: '霸州', module: 'bawang' },
      { id: 'zhenyu_gate', name: '镇岳关', module: 'fengmo' },
      { id: 'yanyu_ferry', name: '烟雨渡', module: 'yanyu' }
    ];

    let html = '<div class="modal-content">';
    const categories = ['城镇/枢纽'];
    categories.forEach(function(cat) {
      html += '<div style="margin-bottom:8px;"><strong style="color:#3d2b18; font-size:14px;">' + cat + '</strong></div>';
      targets.forEach(function(exit) {
        const isCurrent = exit.id === mapId;
        html += '<button class="btn travel-exit-btn" data-target="' + exit.id + '" data-module="' + exit.module + '" style="display:block;width:100%;margin-bottom:3px;' + (isCurrent ? 'opacity:0.4;' : '') + '" ' + (isCurrent ? 'disabled' : '') + '>' + exit.name + (isCurrent ? '（当前）' : '') + '</button>';
      });
    });
    html += '</div>';
    ModalManager.show(html, '🗺️ 探索世界');

    document.querySelectorAll('.travel-exit-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        const targetMapId = e.target.dataset.target;
        const moduleId = e.target.dataset.module;
        ModalManager.hide();
        // 设置模块
        JianghuPage._currentModuleId = moduleId;
        // 执行跨模块旅行（带叙事和事件）
        travelToMap(targetMapId);
      });
    });
  }

  // ========== 生成采集点按钮 ==========
  function buildSpotButtons(mapData) {
    let buttons = '';
    if (mapData.herbSpot) buttons += `<button class="btn gather-btn" data-type="herb" style="display:block; width:100%; margin-bottom:5px;">🌿 采集草药</button>`;
    if (mapData.gatherSpot) buttons += `<button class="btn gather-btn" data-type="gather" style="display:block; width:100%; margin-bottom:5px;">⛏️ 翻找杂物</button>`;
    if (mapData.fishSpot) buttons += `<button class="btn gather-btn" data-type="fish" style="display:block; width:100%; margin-bottom:5px;">🎣 钓鱼</button>`;
    return buttons;
  }

  function bindSpotButtons(mapData) {
    document.querySelectorAll('.gather-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = e.target.dataset.type;
        ModalManager.hide();
        // 委托给 GatherManager 的采集弹窗
        ui.showGatherModal(mapData, type);
      });
    });
  }

  // ========== 执行旅行 ==========
  function travelToMap(targetMapId) {
    const player = engine.getState('player');
    const currentMapId = engine.getState('world.currentMap');
    const currentMap = GameData.maps.find(m => m.id === currentMapId);
    const targetMap = GameData.maps.find(m => m.id === targetMapId);
    if (!targetMap) return;

    // M2：检查地图等级门槛
    var internalLv = window.Utils.getPlayerInternalLevel(player);
    var mapLevelReq = targetMap.levelReq || 0;
    if (internalLv < mapLevelReq) {
      ToastManager.show('内功等级不足（需Lv.' + mapLevelReq + '），无法前往' + targetMap.name);
      return;
    }

    // 显示旅途叙事
    const travelText = getTravelNarrative(currentMapId, targetMapId);
    engine.addLog(travelText);
    // 直接判定事件
    const event = rollTravelEvent(currentMap);
    if (event) {
      showTravelEvent(event, targetMapId);
    } else {
      arriveAtMap(targetMapId);
    }
  }

  // ========== 旅途叙事文字 ==========
  function getTravelNarrative(fromId, toId) {
    const key = `${fromId}_${toId}`;
    const narratives = {
      // 沧逝镇中心 ↔ 四郊
      village_center_village_east: ["你沿着青石板路向东而去，街边小贩的叫卖声渐渐消失..."],
      village_center_village_west: ["你穿过热闹的集市，来到镇子的西边。"],
      village_center_village_south: ["你离开镇子向南，路旁的树木逐渐多了起来。"],
      village_center_village_north: ["你朝北边走去，空气变得有些冷清。"],
      // 沧逝镇东 → 沧岚府
      village_east_shuntian_city: ["你从镇东出发，沿着官道向沧岚府方向行进，路上行人渐渐多了起来。"],
      // 沧岚府 → 各地
      shuntian_city_village_east: ["你离开繁华的沧岚府，沿着来时的路返回沧逝镇。"],
      shuntian_city_shuntian_out: ["你走出城门，来到沧岚郊外，这里人烟稀少。"],
      shuntian_city_taiji_road: ["你向西北行去，不久便望见一座云雾缭绕的山峰——太极山。"],
      shuntian_city_xueshan_snow: ["你向北方的雪山进发，寒风越来越刺骨。"],
      shuntian_city_xuedao_hall: ["你沿着一条阴森的小径前行，空气中弥漫着淡淡的血腥味。"],
      shuntian_city_yunv_road: ["你朝终南山的方向走去，路旁渐渐出现了盛开的野花。"],
      shuntian_city_gaibang_jun: ["你来到君山脚下，丐帮总舵坐落于此，随处可见衣衫褴褛的叫花子。"],
      shuntian_city_weihu_out: ["你向威虎山走去，山势愈发险峻。"],
      shuntian_city_langhuan_ent: ["你按照心中所记的地图，找到了一处隐蔽的山崖——琅嬛福地的入口。"]
    };
    if (narratives[key]) return window.Utils.randomPick(narratives[key]);
    // 通用模板
    const fromMap = GameData.maps.find(m => m.id === fromId);
const toMap = GameData.maps.find(m => m.id === toId);
return `你离开了${fromMap?.name || '某地'}，向${toMap?.name || '某地'}走去……`;
  }

  // 显示旅途叙事（自动消失）
  function showTravelNarrative(text, callback) {
    const content = `
      <div style="text-align:center; padding:20px;">
        <p style="line-height:2;">${text}</p>
        <p style="margin-top:20px; color:#aaa;">⏳</p>
      </div>
    `;
    ModalManager.show(content, '🌄 踏上旅途');
    setTimeout(() => {
      ModalManager.hide();
      if (callback) callback();
    }, 1500);
  }

  // ========== 统一事件判定 ==========
  function rollTravelEvent(mapData) {
    if (!mapData) return null;
    var eventRate = mapData.eventRate || 0.1;
    // AI 奇遇：8%概率触发（仅 API 开启时）
    if (DeepSeekAPI && DeepSeekAPI.isEnabled() && Math.random() < 0.08) {
      triggerAIEvent(mapData);
      return { type: 'ai' };
    }
    if (Math.random() > eventRate) return null;
    EventManager.triggerEvent(mapData);
    return null;
  }

  function triggerAIEvent(mapData) {
    var player = GameEngine.getState('player');
    var jianghuCtx = JianghuEngine.buildContext('event');
    var context = jianghuCtx + '\n玩家正在' + (mapData.name||'某地') + '（' + (mapData.desc||'') + '）旅行。请为ta生成一个简短的江湖奇遇。';
    DeepSeekAPI.generateEvent(context).then(function(result) {
      if (!result) return;
      var parts = result.split('|');
      if (parts.length < 4) return;
      var desc = parts[0].trim();
      var opt1 = parts[1].trim();
      var opt2 = parts[2].trim();
      var res1 = parts[3].trim();
      var res2 = parts.length >= 5 ? parts[4].trim() : '什么也没发生。';
      var html = '<div style="line-height:2;"><p>' + desc + '</p></div>';
      var buttons = '<div class="modal-buttons" style="flex-direction:column;">'
        + '<button class="btn" id="ai-event-opt1" style="margin-bottom:4px;">' + opt1 + '</button>'
        + '<button class="btn" id="ai-event-opt2">' + opt2 + '</button></div>';
      ModalManager.show(html + buttons, '⚡ AI 奇遇');
      document.getElementById('ai-event-opt1').addEventListener('click', function() {
        ModalManager.hide();
        handleAIEventResult(res1);
      });
      document.getElementById('ai-event-opt2').addEventListener('click', function() {
        ModalManager.hide();
        handleAIEventResult(res2);
      });
    });
  }

  function handleAIEventResult(resultText) {
    var player = GameEngine.getState('player');
    // 简单解析 AI 返回的结果文字，寻找奖励关键词
    var silver = 0, potential = 0;
    var match;
    if ((match = resultText.match(/(\d+)\s*银两/))) silver = parseInt(match[1]);
    if ((match = resultText.match(/(\d+)\s*潜能/))) potential = parseInt(match[1]);
    if (silver > 0 || potential > 0) {
      player.silver = (player.silver||0) + silver;
      player.potential = (player.potential||0) + potential;
      GameEngine.setState('player', player);
      ToastManager.show((silver>0?'银两+'+silver+' ':'') + (potential>0?'潜能+'+potential:''));
    }
    GameEngine.addLog('[AI奇遇] ' + resultText.slice(0, 80));
    if (typeof UIRenderer !== 'undefined') UIRenderer.updateHeaderBar();
  }

  // ========== 显示旅行事件（剧情+选项） ==========
  function showTravelEvent(event, destinationMapId) {
    let optionsHtml = '';
    event.options.forEach((opt, idx) => {
      optionsHtml += `<button class="btn travel-opt-btn" data-opt-idx="${idx}" style="display:block; width:100%; margin-bottom:5px;">${opt.text}</button>`;
    });

    const content = `
      <div style="line-height:1.8;">
        <p>${event.desc}</p>
      </div>
      <div class="modal-buttons" style="flex-direction:column;">
        ${optionsHtml}
      </div>
    `;
    ModalManager.show(content, `⚡ ${event.name}`);

    document.querySelectorAll('.travel-opt-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const optIdx = parseInt(e.target.dataset.optIdx);
        const option = event.options[optIdx];
        ModalManager.hide();
        handleTravelEventOption(option, destinationMapId);
      });
    });
  }

  // ========== 处理事件选项 ==========
  function handleTravelEventOption(option, destinationMapId) {
    const player = engine.getState('player');

    // 检查条件
    if (option.condition) {
      if (option.condition.silver && player.silver < option.condition.silver) {
        ToastManager.show('银两不足');
        arriveAtMap(destinationMapId);
        return;
      }
      if (option.condition.item) {
        const hasItem = player.inventory?.some(i => i.id === option.condition.item && i.count >= (option.condition.count || 1));
        if (!hasItem) {
          ToastManager.show('物品不足');
          arriveAtMap(destinationMapId);
          return;
        }
      }
    }

    // 执行选项
    const action = option.action;
if (action.type === 'battle') {
    const monsterData = GameData.monsters.find(m => m.id === action.enemy);
    if (monsterData) {
        const level = monsterData.level || (monsterData.levelRange ? window.Utils.randomInt(monsterData.levelRange[0], monsterData.levelRange[1]) : 1);
        const hp = monsterData.hp || (monsterData.baseHp + level * 10);
        const attack = monsterData.attack || (monsterData.baseAttack + level * 2);
        const defense = monsterData.defense || (monsterData.baseDefense + level * 1);
        const enemy = {
            id: monsterData.id,
            name: monsterData.name,
            level: level,
            hp: hp,
            maxHp: hp,
            attack: attack,
            defense: defense,
            hitRate: monsterData.hit || 70,
            dodgeRate: monsterData.dodge || 5,
            critRate: monsterData.critRate || 5,
            exp: monsterData.exp || (level * 10),
            silver: monsterData.silver || (level * 5),
            skills: monsterData.skills || [],
            dropTable: monsterData.dropTable,
            statuses: [],
            cooldowns: {}
        };
        // 战斗结束后到达目的地
        const origEndBattle = ui.endBattle;
        ui.showBattleModal(enemy);
        // 注意：战斗胜利后会调用 endBattle，在那里我们需要额外处理到达目的地
        // 这里使用一个临时标记
        window._travelDestination = destinationMapId;
      }
    } else if (action.type === 'costSilver') {
      player.silver -= action.value;
      engine.setState('player', player);
      ToastManager.show(`消耗了 ${action.value} 银两`);
      arriveAtMap(destinationMapId);
    } else if (action.type === 'costItem') {
      const item = player.inventory.find(i => i.id === action.item);
      if (item) {
        item.count -= (action.count || 1);
        if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== action.item);
        engine.setState('player', player);
        ToastManager.show(`消耗了${GameData.items.find(i=>i.id===action.item)?.name || action.item}`);
      }
      arriveAtMap(destinationMapId);
    } else if (action.type === 'close') {
      arriveAtMap(destinationMapId);
    } else if (action.type === 'reward') {
      action.items?.forEach(r => {
        if (r.id === 'silver') player.silver += r.count;
        else if (r.id === 'potential') player.potential += r.count;
        else {
          const existing = player.inventory.find(i => i.id === r.id);
          if (existing) existing.count += r.count;
          else player.inventory.push({ id: r.id, count: r.count });
        }
      });
      var updatedPlayer3 = window.Utils.checkLevelUp(player);
      engine.setState('player', updatedPlayer3);
      ToastManager.show('获得了一些奖励');
      arriveAtMap(destinationMapId);
    }
    // 处理 then 链
    if (action.then) {
      const then = action.then;
      if (then.type === 'randomSkillLevelUp') {
        const upgradable = player.skills.filter(s => window.Utils.getSkillMaxLevel(player, s.id) > s.level);
        if (upgradable.length > 0) {
          const skill = window.Utils.randomPick(upgradable);
          skill.level += 1;
          ToastManager.show(`${GameData.skills.find(sd=>sd.id===skill.id)?.name} 等级 +1！`);
        }
      } else if (then.type === 'reward') {
        then.items?.forEach(r => {
          if (r.id === 'silver') player.silver += r.count;
          else if (r.id === 'potential') player.potential += r.count;
          else {
            const existing = player.inventory.find(i => i.id === r.id);
            if (existing) existing.count += r.count;
            else player.inventory.push({ id: r.id, count: r.count });
          }
        });
      }
      var updatedPlayerT2 = window.Utils.checkLevelUp(player);
      engine.setState('player', updatedPlayerT2);
    }
  }

  // ========== 到达目标地图 ==========
  function arriveAtMap(mapId) {
    const currentMapId = engine.getState('world.currentMap');
    engine.setState('world.currentMap', mapId);
    ui.updateQuestProgress('reach_map', mapId, 1);
   // 更新日常事件类任务进度
   ui.updateQuestProgress('event', mapId, 1);
    ui.renderPage('jianghu');

    // 更新日志
    const targetMap = GameData.maps.find(m => m.id === mapId);
    engine.addLog(`你来到了${targetMap?.name || mapId}。`);
    ToastManager.show(`到达 ${targetMap?.name || mapId}`, 2000);
    // v3.0: 旅行后触发奇遇检查
    if (typeof V3Engine !== 'undefined') V3Engine.FortuneEngine.check(mapId);
  }

  // 战斗结束后自动到达目的地（由 BattleManager 调用）
  function onTravelBattleEnd(victory) {
    if (window._travelDestination) {
      const dest = window._travelDestination;
      window._travelDestination = null;
      if (victory) {
        // 战斗胜利，到达目的地
        arriveAtMap(dest);
      } else {
        // 战斗失败，留在当前地图（回血已在 BattleManager 中处理）
        const player = engine.getState('player');
        if (player) {
          player.hp = Math.max(1, Math.floor(player.maxHp * 0.5));
          engine.setState('player', player);
        }
        ui.renderPage('jianghu');
      }
    }
  }

  return {
    init,
    showTravelActions,
    travelToMap,
    onTravelBattleEnd,
    getTravelNarrative,
    triggerAIEvent: triggerAIEvent
  };
})();

window.TravelManager = TravelManager;