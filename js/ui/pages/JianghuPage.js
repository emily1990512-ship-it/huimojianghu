// js/ui/pages/JianghuPage.js
// 模块化地图系统 + 怪物按钮化 + 灵眼显示

const JianghuPage = {
  _currentModuleId: null,

  MODULE_DEFS: {
    yanyu: { hub: 'yanyu_ferry', nodes: [
      { id: 'yanyu_ferry', name: '烟雨渡', row:1, col:2, connections:{ up:'yinyu_tower', left:'yanyu_lake' } },
      { id: 'yinyu_tower', name: '阴雨楼', row:0, col:2, connections:{ down:'yanyu_ferry' } },
      { id: 'yanyu_lake', name: '烟雨湖', row:1, col:1, connections:{ right:'yanyu_ferry', left:'lingjiu_palace' } },
      { id: 'lingjiu_palace', name: '灵鹫宫遗迹', row:1, col:0, connections:{ right:'yanyu_lake' } }
    ]},
    fengmo: { hub: 'zhenyu_gate', nodes: [
      { id: 'fengmo_yard', name: '封魔棍院', row:0, col:0, connections:{ right:'zhenyu_gate' } },
      { id: 'zhenyu_gate', name: '镇岳关', row:0, col:1, connections:{ left:'fengmo_yard', right:'fengmo_temple' } },
      { id: 'fengmo_temple', name: '封魔古寺', row:0, col:2, connections:{ left:'zhenyu_gate' } }
    ]},
    bawang: { hub: 'bazhou_city', nodes: [
      { id: 'bawang_camp', name: '霸王枪营', row:0, col:1, connections:{ down:'north_fortress' } },
      { id: 'north_fortress', name: '北疆烽火台', row:1, col:1, connections:{ up:'bawang_camp', down:'bazhou_city' } },
      { id: 'bazhou_city', name: '霸州', row:2, col:1, connections:{ up:'north_fortress', right:'starfire_forest' } },
      { id: 'starfire_forest', name: '星火密林', row:2, col:2, connections:{ left:'bazhou_city' } }
    ]},
    xuesha: { hub: 'tiexue_city', nodes: [
      { id: 'tiexue_city', name: '铁血城', row:1, col:0, connections:{ right:'xuesha_valley' } },
      { id: 'xuesha_valley', name: '血煞刀谷', row:1, col:1, connections:{ left:'tiexue_city', right:'xuedao_tan' } },
      { id: 'xuedao_tan', name: '血刀祭坛', row:1, col:2, connections:{ left:'xuesha_valley', up:'blade_valley_deep' } },
      { id: 'blade_valley_deep', name: '血煞谷深处', row:0, col:2, connections:{ down:'xuedao_tan' } }
    ]},
    jingang: { hub: 'jingang_ferry', nodes: [
      { id: 'jingang_ferry', name: '金刚渡口', row:1, col:2, connections:{ up:'nameless_monastery', left:'jingang_temple' } },
      { id: 'nameless_monastery', name: '无名古寺', row:0, col:2, connections:{ down:'jingang_ferry' } },
      { id: 'jingang_temple', name: '金刚禅院', row:1, col:1, connections:{ right:'jingang_ferry', left:'temple_back_mountain' } },
      { id: 'temple_back_mountain', name: '金刚禅院后山', row:1, col:0, connections:{ right:'jingang_temple' } }
    ]},
    qingyun: { hub: 'qingyun_city', nodes: [
      { id: 'qingyun_city', name: '青云城', row:1, col:1, connections:{ up:'senluo_valley', down:'xiaoyao_valley', left:'sword_cemetery', right:'liuxing_cliff' } },
      { id: 'senluo_valley', name: '森罗剑谷', row:0, col:1, connections:{ down:'qingyun_city' } },
      { id: 'xiaoyao_valley', name: '逍遥谷', row:2, col:1, connections:{ up:'qingyun_city' } },
      { id: 'sword_cemetery', name: '剑冢', row:1, col:0, connections:{ right:'qingyun_city' } },
      { id: 'liuxing_cliff', name: '流星崖', row:1, col:2, connections:{ left:'qingyun_city' } }
    ]},
    shuntian: { hub: 'shuntian_city', nodes: [
      { id: 'snow_valley', name: '雪谷', row:0, col:0, connections:{ right:'snow_mountain' } },
      { id: 'snow_mountain', name: '大雪山', row:0, col:1, connections:{ left:'snow_valley', right:'snow_pool', down:'shuntian_city' } },
      { id: 'snow_pool', name: '雪山天池', row:0, col:2, connections:{ left:'snow_mountain' } },
      { id: 'taiji_mountain', name: '太极山', row:1, col:0, connections:{ right:'shuntian_city' } },
      { id: 'shuntian_city', name: '沧岚府', row:1, col:1, connections:{ up:'snow_mountain', left:'taiji_mountain', right:'shuntian_out', down:'yanwang_temple' } },
      { id: 'shuntian_out', name: '沧岚郊外', row:1, col:2, connections:{ left:'shuntian_city', right:'east_sea' } },
      { id: 'east_sea', name: '东海之境', row:1, col:3, connections:{ left:'shuntian_out' } },
      { id: 'yanwang_temple', name: '阎王庙', row:2, col:1, connections:{ up:'shuntian_city' } }
    ]},
    village: { hub: 'village_center', nodes: [
      { id: 'langhuan_ent', name: '琅嬛福地入口', row:0, col:0, connections:{ right:'village_north' } },
      { id: 'village_north', name: '沧逝镇北', row:0, col:1, connections:{ left:'langhuan_ent', right:'broken_temple', down:'village_center' } },
      { id: 'broken_temple', name: '无名破庙', row:0, col:2, connections:{ left:'village_north' } },
      { id: 'village_west', name: '沧逝镇西', row:1, col:0, connections:{ right:'village_center' } },
      { id: 'village_center', name: '沧逝镇中心', row:1, col:1, connections:{ up:'village_north', down:'village_south', left:'village_west', right:'village_east' } },
      { id: 'village_east', name: '沧逝镇东', row:1, col:2, connections:{ left:'village_center', right:'weihu_out' } },
      { id: 'weihu_out', name: '威虎山外围', row:1, col:3, connections:{ left:'village_east' } },
      { id: 'village_south', name: '沧逝镇南', row:2, col:1, connections:{ up:'village_center' } }
    ]}
  },

  EXPLORE_TARGETS: [
    { id: 'village_center', name: '沧逝镇中心', module: 'village' },
    { id: 'shuntian_city', name: '沧岚府', module: 'shuntian' },
    { id: 'qingyun_city', name: '青云城', module: 'qingyun' },
    { id: 'jingang_ferry', name: '金刚渡口', module: 'jingang' },
    { id: 'tiexue_city', name: '铁血城', module: 'xuesha' },
    { id: 'bazhou_city', name: '霸州', module: 'bawang' },
    { id: 'zhenyu_gate', name: '镇岳关', module: 'fengmo' },
    { id: 'yanyu_ferry', name: '烟雨渡', module: 'yanyu' }
  ],

  _mapToModule: null,

  _initMapToModule() {
    if (this._mapToModule) return;
    const map = {};
    for (const [modId, def] of Object.entries(this.MODULE_DEFS)) {
      def.nodes.forEach(n => { map[n.id] = modId; });
    }
    this._mapToModule = map;
  },

  _getModuleIdByMap(mapId) {
    this._initMapToModule();
    return this._mapToModule[mapId] || 'village';
  },

  render(engine, ui) {
    const mapId = engine.getState('world.currentMap');
    const mapData = GameData.maps && GameData.maps.find(function(m) { return m.id === mapId; }) || { name: '未知', desc: '一片虚无', exits:[], npcs:[] };
    const logs = engine.getState('world.logEntries') || [];
    const world = engine.getState('world');

    if (!this._currentModuleId || !this.MODULE_DEFS[this._currentModuleId]) {
      this._currentModuleId = this._getModuleIdByMap(mapId);
    }
    const moduleId = this._currentModuleId;
    const moduleMapHtml = this._buildModuleMapHtml(moduleId, mapId);
    const logHtml = logs.slice(0, 20).map(function(l) { return '<div class="log-entry">' + l.message + '</div>'; }).join('');

    // 任务追踪条
    var questTrackHtml = '';
    var trackedId = world.trackedQuestId;
    if (trackedId) {
      var trackedQuest = (GameData.quests || []).find(function(q) { return q.id === trackedId; });
      if (trackedQuest) {
        var prog = world.questProgress && world.questProgress[trackedId] || {};
        var objTexts = trackedQuest.objectives.map(function(o) {
          var key = QuestPage._getProgressKey(o);
          var required = o.count || o.damage || 1;
          var done = (prog[key] || 0) >= required ? '✅' : '⬜';
          return done + ' ' + o.desc;
        }).join(' &nbsp;|&nbsp; ');
        questTrackHtml = '<div class="quest-track-bar"><span style="font-weight:700;">📋 ' + trackedQuest.name + '</span>&nbsp;&nbsp;' + objTexts + '</div>';
      }
    } else if (world.activeQuests && world.activeQuests.length > 0) {
      // 自动追踪第一个未完成的主线
      var activeMain = world.activeQuests.filter(function(qid) { return qid.indexOf('main_') === 0; })[0];
      if (activeMain) world.trackedQuestId = activeMain;
    }

    // NPC 列表（含支线标记）
    var npcs = mapData.npcs || [];
    var npcsHtml = '';
    var playerLv = (engine.getState('player') || {}).level || 1;
    var allSideQuests = (GameData.quests || QuestsData.quests).filter(function(q) { return q.type === 'side'; });
    for (var ni = 0; ni < npcs.length; ni++) {
      var npcId = npcs[ni];
      var npc = GameData.npcs && GameData.npcs.find(function(n) { return n.id === npcId; });
      if (!npc) continue;
      // 【P02】跳过已死亡 NPC
      var deadNpcIds = world.deadNpcIds || [];
      var retiredNpcIds = world.retiredNpcIds || [];
      if (deadNpcIds.indexOf(npcId) !== -1) continue;
      var isRetired = retiredNpcIds.indexOf(npcId) !== -1;
      // 检查此 NPC 是否有可接支线
      var sideBadge = '';
      var hasSide = allSideQuests.some(function(q) {
        return q.map === mapId && q.objectives && q.objectives[0] && q.objectives[0].target === npcId
          && playerLv >= (q.levelReq || 1) && !(world.completedQuests || []).includes(q.id);
      });
      if (hasSide) sideBadge = ' <span style="color:#e8a030; font-weight:bold; animation:pulse 1.5s infinite;">❗</span>';
      if (isRetired) {
        npcsHtml += '<span class="npc-item" style="color:#888;">' + npc.name + '（故居）</span>';
      } else {
        npcsHtml += '<span class="npc-item">' + npc.name + sideBadge + '<button class="npc-talk-btn" data-npc="' + npcId + '">对话</button></span>';
      }
    }
    if (!npcsHtml) npcsHtml = '<span style="color:#aaa;">空无一人</span>';

    // 怪物列表（整行卡片，像NPC一样可点击）
    var monsters = mapData.monsters || [];
    var monstersHtml = '';
    for (var mi = 0; mi < monsters.length; mi++) {
      var mobId = monsters[mi];
      var monster = GameData.monsters && GameData.monsters.find(function(m) { return m.id === mobId; });
      var lvRange = mapData.monsterLevelRange || [1, 5];
      if (monster) {
        var dropInfo = '';
        // 怪物掉落预览
        if (monster.dropTable) {
          var dt = GameData.dropTables && GameData.dropTables[monster.dropTable];
          if (dt) {
            var allDrops = [];
            if (dt.guaranteed) {
              dt.guaranteed.forEach(function(d) {
                var it = GameData.items.find(function(i) { return i.id === d.id; });
                allDrops.push((it ? it.name : d.id) + (d.min ? '(' + d.min + '-' + d.max + ')' : ''));
              });
            }
            if (dt.probability) {
              dt.probability.slice(0,3).forEach(function(d) {
                var it = GameData.items.find(function(i) { return i.id === d.id; });
                allDrops.push((it ? it.name : d.id) + '(' + d.prob + '%)');
              });
            }
            if (allDrops.length > 0) {
              dropInfo = '<span style="font-size:10px; color:#8a7a52;">掉落：' + allDrops.join('、') + '</span>';
            }
          }
        }
        var skillsInfo = (monster.skills && monster.skills.length > 0) ? ' ⚡' : '';
        monstersHtml += '<div class="list-item mob-card" data-mob="' + mobId + '" style="cursor:pointer; border-left-color:#cc5533;"><div><span style="color:#cc5533; font-weight:700;">👹 ' + monster.name + '</span>' + skillsInfo + ' <span style="font-size:11px; color:#8a7a52;">Lv.' + lvRange[0] + '-' + lvRange[1] + '</span><br>' + dropInfo + '</div><button class="btn-small mob-fight-btn" data-mob="' + mobId + '" style="background:#5a2a1a; color:#ff9966; border-color:#cc5533;">⚔️ 战斗</button></div>';
      }
    }

    // 灵眼显示
    var spiritEyeHtml = '';
    if (mapData.spiritEye) {
      var eyeData = GameData.spiritEyes && GameData.spiritEyes.find(function(e) { return e.id === mapData.spiritEye; });
      var activated = world.activatedSpiritEyes && world.activatedSpiritEyes.indexOf(mapData.spiritEye) !== -1;
      if (eyeData && !activated) {
        spiritEyeHtml = '<div style="margin-top:4px; padding:6px 10px; background:rgba(100,180,255,0.15); border:1px solid #4a8ad4; border-radius:4px;">'
          + '<span style="color:#88ccff; font-size:13px;">🌀 灵眼共鸣：' + eyeData.name + '</span>'
          + '<button class="btn-small spirit-eye-btn" data-eye="' + mapData.spiritEye + '" style="margin-left:8px; background:#4a8ad4; color:#fff; border:none;">感应</button>'
          + '<span style="color:#88aacc; font-size:11px; margin-left:6px;">内功 Lv.' + eyeData.internalReq + '+</span></div>';
      } else if (activated) {
        spiritEyeHtml = '<div style="margin-top:4px; padding:4px 10px; background:rgba(100,255,160,0.1); border:1px solid #4a8a4a; border-radius:4px;">'
          + '<span style="color:#88ff88; font-size:12px;">🌀 ' + (eyeData ? eyeData.name : '灵眼') + ' 已激活</span></div>';
      }
    }

    var blackMarketTip = '';
    if (world.blackMarket && world.blackMarket.active && world.blackMarket.map === mapId) {
      blackMarketTip = '<div style="margin-top:4px;"><span style="color:#f5c542;">✨ 黑市商人正在此地！</span> <button class="btn-small" id="open-blackmarket">查看商品</button></div>';
    } else if (world.blackMarket && world.blackMarket.active) {
      var bmMap = GameData.maps && GameData.maps.find(function(m) { return m.id === world.blackMarket.map; });
      blackMarketTip = '<div style="margin-top:4px;"><span style="color:#aaa;">黑市商人正在 ' + (bmMap ? bmMap.name : '某处') + '</span> <button class="btn-small" id="goto-blackmarket">传送(100银两)</button></div>';
    }

    var defaultLog = '<span style="color:#8a7a52;">师父戚继光的话还在耳边回响："去找顾炎武先生，他在镇东学馆。"——你深吸一口气，踏出了武馆大门。</span>';
    return '<div class="view-container-new">'
      + questTrackHtml
      + '<div class="map-stage">' + moduleMapHtml + '</div>'
      + '<div class="map-below">'
      + '<div class="scene-desc">' + (mapData.desc || '') + '</div>'
      + '<div class="npc-list">' + npcsHtml + '</div>'
      + (monstersHtml ? '<div style="margin-top:4px;"><div style="font-size:13px; color:#cc5533; margin-bottom:4px;">👹 附近怪物</div>' + monstersHtml + '</div>' : '')
      + spiritEyeHtml + blackMarketTip
      + '<div class="quick-actions">'
      // v3.0: 悬赏堂/说书人/秘境入口按钮【括号包裹防优先级bug】
      + ((mapData.npcs && mapData.npcs.some(function(id) { return id === 'bounty_clerk_village' || id === 'bounty_clerk_shuntian'; })) ? '<button class="quick-action-btn bounty-btn" style="background:#4a2a2a;color:#ffd700;border-color:#8a6a2a;">🏛️ 悬赏堂</button>' : '')
      + ((mapData.npcs && mapData.npcs.some(function(id) { return id === 'storyteller_village' || id === 'storyteller_shuntian'; })) ? '<button class="quick-action-btn storyteller-btn" style="background:#3a2a4a;color:#d4b8ff;border-color:#6a4a8a;" data-npc="' + (mapData.npcs.find(function(id) { return id === 'storyteller_village' || id === 'storyteller_shuntian'; }) || '') + '">📜 听说书</button>' : '')
      + (((GameEngine.getState('world.activeRealms') || []).some(function(r) { return r.map === mapId; })) ? '<span class="realm-entrance" data-realm="' + ((GameEngine.getState('world.activeRealms') || []).find(function(r) { return r.map === mapId; }) || {}).id + '">✨ 秘境入口</span>' : '')
      + '<button class="quick-action-btn" id="btn-jianghu-practice">⚔️ 江湖历练</button>'
      + '<button class="quick-action-btn" id="btn-jianghu-rest">🧘 打坐疗伤</button>'
      + '<button class="quick-action-btn" id="btn-jianghu-meditate">📿 闭关修炼</button>'
      + '<button class="quick-action-btn" id="btn-jianghu-wooden">🥋 打木桩</button>'
      + '<button class="quick-action-btn" id="btn-explore">🔍 探索</button>'
      + (typeof DeepSeekAPI !== 'undefined' && DeepSeekAPI.isEnabled() ? '<button class="quick-action-btn" id="btn-ai-event" style="background:#4a2a6a; color:#d4b8ff; border-color:#7d4aad;">🔮 感应天机</button>' : '')
      + '</div>'
      + '</div>'
      + '<div class="fixed-log-bar">' + (logHtml || defaultLog) + '</div>'
      + '</div>';
  },

  // 新手村 NPC 自动对话引导
  _checkAutoTalk(mapId, engine, ui) {
    if (mapId !== 'village_center') return;
    var player = engine.getState('player');
    var completed = engine.getState('world.completedQuests') || [];
    if (completed.indexOf('main_001') !== -1) return; // 已完成初入江湖
    var talkedFlag = engine.getState('flags.qiAutoTalked');
    if (talkedFlag) return;
    engine.setState('flags.qiAutoTalked', true);
    setTimeout(function() {
      ui.showNpcTalkModal('qi_jiguang');
    }, 800);
  },

  _buildModuleMapHtml: function(moduleId, currentMapId) {
    var def = this.MODULE_DEFS && this.MODULE_DEFS[moduleId];
    if (!def) return '<div style="padding:20px; text-align:center; color:#aaa;">地图模块加载失败</div>';
    var nodes = def.nodes || [];
    if (nodes.length === 0) return '<div style="padding:20px; text-align:center; color:#aaa;">此模块暂无可探索地点</div>';
    var maxRow = 0, maxCol = 0;
    nodes.forEach(function(n) { if (n.row > maxRow) maxRow = n.row; if (n.col > maxCol) maxCol = n.col; });
    var cellW = 128, cellH = 52, padX = 12, padY = 12;
    var canvasW = (maxCol + 1) * cellW + padX * 2;
    var canvasH = (maxRow + 1) * cellH + padY * 2;
    var nodeMap = {};
    nodes.forEach(function(n) { nodeMap[n.id] = n; });
    var curNode = nodeMap[currentMapId] || null;
    var html = '<div class="module-map-canvas" style="position:relative; width:' + canvasW + 'px; height:' + canvasH + 'px; margin:10px auto; padding:0;">';
    nodes.forEach(function(n) {
      if (!n.connections) return;
      var cx = padX + n.col * cellW + cellW / 2;
      var cy = padY + n.row * cellH + cellH / 2;
      Object.keys(n.connections).forEach(function(dir) {
        var targetId = n.connections[dir];
        var target = nodeMap[targetId];
        if (!target) return;
        var tx = padX + target.col * cellW + cellW / 2;
        var ty = padY + target.row * cellH + cellH / 2;
        var color = 'rgba(75,55,33,0.35)';
        if (dir === 'right' || dir === 'left') {
          var leftX = Math.min(cx, tx);
          var lineW = Math.abs(tx - cx);
          html += '<div style="position:absolute; left:' + leftX + 'px; top:' + (cy - 0.5) + 'px; width:' + lineW + 'px; height:1px; border-top:1.5px dashed ' + color + ';"></div>';
        } else if (dir === 'down' || dir === 'up') {
          var topY = Math.min(cy, ty);
          var lineH = Math.abs(ty - cy);
          html += '<div style="position:absolute; left:' + (cx - 0.5) + 'px; top:' + topY + 'px; width:1px; height:' + lineH + 'px; border-left:1.5px dashed ' + color + ';"></div>';
        }
      });
    });
    nodes.forEach(function(n) {
      var isCurrent = (n.id === currentMapId);
      var hasConnection = false;
      if (curNode && curNode.connections) {
        var vals = Object.values(curNode.connections);
        for (var v = 0; v < vals.length; v++) {
          if (vals[v] === n.id) { hasConnection = true; break; }
        }
      }
      var x = padX + n.col * cellW + 4, y = padY + n.row * cellH + 6, w = cellW - 8, h = cellH - 12;
      var bg, border, color, cursor, zIndex;
      if (isCurrent) { bg='#3d2b18'; color='#f5eedc'; border='2px solid #2d1a0e'; zIndex=2; cursor='default'; }
      else if (hasConnection) { bg='#fffef9'; color='#3d2b18'; border='2px solid #4b3721'; zIndex=1; cursor='pointer'; }
      else { bg='rgba(255,254,249,0.35)'; color='#8a7a52'; border='1px solid rgba(75,55,33,0.25)'; zIndex=0; cursor='default'; }
      html += '<div class="' + (hasConnection && !isCurrent ? 'world-map-exit ' : '') + (isCurrent ? 'world-map-current ' : '') + 'module-node"';
      if (hasConnection && !isCurrent) html += ' data-node-id="' + n.id + '"';
      html += ' style="position:absolute; left:' + x + 'px; top:' + y + 'px; width:' + w + 'px; height:' + h + 'px; display:flex; align-items:center; justify-content:center; border-radius:4px; font-size:13px; text-align:center; line-height:1.2; font-family:inherit; letter-spacing:0.5px; background:' + bg + '; color:' + color + '; border:' + border + '; z-index:' + zIndex + '; cursor:' + cursor + '; box-shadow:1px 1px 0 rgba(0,0,0,0.08);">';
      if (isCurrent) html += '📍 ';
      html += n.name + '</div>';
    });
    html += '</div>';
    return '<div class="module-map-wrapper">' + html + '</div>';
  },

  _bindModuleClick() {
    // 怪物卡片点击（整行可点）
    document.querySelectorAll('.mob-card').forEach(function(card) {
      card.addEventListener('click', function(e) {
        if (e.target.closest('button')) return;
        var mobId = this.dataset.mob;
        var btn = this.querySelector('.mob-fight-btn');
        if (btn) btn.click();
      });
    });
    document.querySelectorAll('.world-map-exit[data-node-id]').forEach(el => {
      el.addEventListener('click', function() {
        const targetId = this.dataset.nodeId;
        if (targetId) JianghuPage._moveWithinModule(targetId);
      });
    });
  },

  _moveWithinModule: function(mapId) {
    var currentMapId = GameEngine.getState('world.currentMap');
    var moduleId = this._currentModuleId;
    var def = this.MODULE_DEFS && this.MODULE_DEFS[moduleId];
    if (!def) return;
    var curNode = def.nodes.find(function(n) { return n.id === currentMapId; });
    if (!curNode) return;
    var canMove = curNode.connections ? Object.values(curNode.connections).indexOf(mapId) !== -1 : false;
    if (!canMove) return;
    GameEngine.setState('world.currentMap', mapId);
    var targetMapData = GameData.maps.find(function(m) { return m.id === mapId; });
    if (targetMapData && targetMapData.eventRate) {
      if (Math.random() < targetMapData.eventRate) {
        EventManager.triggerEvent(targetMapData);
      }
    }
    UIRenderer.renderPage('jianghu');
    setTimeout(function() { JianghuPage._bindModuleClick(); }, 100);
  }
};