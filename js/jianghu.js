// ==================== 活江湖 · 世界状态引擎 ====================
// 职责：事件捕获、世界状态维护、玩家标签、NPC记忆、AI上下文注入
// 全部状态存储在 gameState.world.jianghu 中，随存档自动保存

const JianghuEngine = (function() {
  var engine = null;

  function init(engineInstance) {
    engine = engineInstance;
    var world = engine.getState('world');
    if (!world.jianghu) world.jianghu = _createInitialState();
    engine.setState('world', world);
  }

  function _createInitialState() {
    return {
      dragon_threat: 0,
      justice_balance: 0,
      world_events: [],       // 最近30条事件摘要 {time, text}
      player_tags: [],        // 玩家江湖称号
      npc_memories: {},       // {npcId: {favor, tags:[], memories:[{time,text}]}}
      player_stats: {         // 用于标签判断的累计数据
        total_boss_kills: 0,
        qinglong_damage: 0,
        heifeng_kills: 0,
        hala_killed: false,
        skills_300_count: 0,
        highest_internal: 0,
        married_count: 0,
        total_gifts_given: 0,
        maps_visited: [],
        eyes_activated: []
      }
    };
  }

  function getState() {
    var world = engine.getState('world');
    if (!world.jianghu || !world.jianghu.world_events) {
      world.jianghu = Object.assign(_createInitialState(), world.jianghu || {});
      engine.setState('world', world);
    }
    return world.jianghu;
  }

  function saveState(state) {
    engine.setState('world.jianghu', state);
  }

  // ========== 事件记录 ==========
  function recordEvent(type, params) {
    if (!engine) return;
    var state = getState();
    params = params || {};

    // 生成事件摘要
    var summary = _buildSummary(type, params);
    if (!summary) return;

    // 加入事件队列（环形，最多30条）
    state.world_events.push({ time: new Date().toISOString().slice(0,10), text: summary });
    if (state.world_events.length > 30) state.world_events.shift();

    // 根据事件类型更新状态
    _updateState(state, type, params);
    _updatePlayerTags(state, type, params);
    _updateNpcMemory(state, type, params);

    saveState(state);
  }

  function _buildSummary(type, params) {
    var p = params;
    switch(type) {
      case 'boss_kill':       return '击败了' + (p.boss_name || '强敌');
      case 'boss_damage':     return '对' + (p.boss_name || 'BOSS') + '造成了' + (p.damage || 0) + '点伤害';
      case 'quest_done':      return '完成了任务「' + (p.quest_name || '未知') + '」';
      case 'npc_favor_up':    return '与' + (p.npc_name || '某人') + '的好感提升至' + (p.level_name || '新阶段');
      case 'npc_gift':        return '向' + (p.npc_name || '某人') + '赠送了' + (p.item_name || '礼物');
      case 'npc_attack':      return '袭击了' + (p.npc_name || '某人') + (p.result === 'win' ? '并获胜' : '但被击败');
      case 'npc_marry':       return '与' + (p.npc_name || '某人') + '结为伴侣';
      case 'eye_activate':    return '激活了灵眼「' + (p.eye_name || '未知') + '」';
      case 'dungeon_clear':   return '通关了' + (p.dungeon_name || '副本') + '第' + (p.floor || 0) + '层';
      case 'skill_milestone': return (p.skill_name || '武学') + '修炼至' + (p.level || 0) + '级';
      case 'skill_stage':     return (p.skill_name || '武学') + '突破了新阶段';
      case 'sect_trial':      return '完成了' + (p.sect_name || '门派') + '入门试炼';
      case 'first_map':       return '首次到达' + (p.map_name || '新地点');
      default: return null;
    }
  }

  // ========== 状态更新 ==========
  function _updateState(state, type, params) {
    var p = params;
    switch(type) {
      case 'boss_kill':
        if (p.boss_id === 'boss_qinglong') state.dragon_threat = Math.max(0, state.dragon_threat - 30);
        if (p.boss_id === 'boss_heifeng') { state.player_stats.heifeng_kills++; }
        if (p.boss_id === 'boss_hala') state.player_stats.hala_killed = true;
        state.player_stats.total_boss_kills++;
        break;
      case 'boss_damage':
        if (p.boss_id === 'boss_qinglong') {
          state.dragon_threat = Math.max(0, state.dragon_threat - Math.floor(p.damage / 10000));
          state.player_stats.qinglong_damage += (p.damage || 0);
        }
        break;
      case 'quest_done':
        if (p.is_good) state.justice_balance = Math.min(100, state.justice_balance + 5);
        if (p.is_evil) state.justice_balance = Math.max(-100, state.justice_balance - 5);
        break;
      case 'npc_attack':
        if (p.result === 'win') {
          state.justice_balance += (p.npc_faction === 'evil' ? 10 : -20);
        }
        break;
      case 'eye_activate':
        if (state.player_stats.eyes_activated.indexOf(p.eye_id) === -1) {
          state.player_stats.eyes_activated.push(p.eye_id);
        }
        break;
      case 'first_map':
        if (state.player_stats.maps_visited.indexOf(p.map_id) === -1) {
          state.player_stats.maps_visited.push(p.map_id);
        }
        break;
      case 'skill_milestone':
        if (p.skill_type === 'internal') {
          if (p.level > state.player_stats.highest_internal) {
            state.player_stats.highest_internal = p.level;
          }
        }
        if (p.level >= 300) state.player_stats.skills_300_count++;
        break;
    }
  }

  // ========== 玩家标签更新 ==========
  function _updatePlayerTags(state, type, params) {
    var tags = state.player_tags;
    var ps = state.player_stats;

    // 根据累计数据判断标签
    if (ps.qinglong_damage >= 50000 && tags.indexOf('青龙伤者') === -1) tags.push('青龙伤者');
    if (ps.heifeng_kills >= 1 && tags.indexOf('黑风克星') === -1) tags.push('黑风克星');
    if (ps.hala_killed && tags.indexOf('哈拉奥终结者') === -1) tags.push('哈拉奥终结者');
    if (ps.total_boss_kills >= 5 && tags.indexOf('Boss猎手') === -1) tags.push('Boss猎手');
    if (ps.skills_300_count >= 3 && tags.indexOf('武学巨匠') === -1) tags.push('武学巨匠');
    if (ps.highest_internal >= 300 && tags.indexOf('内功深厚') === -1) tags.push('内功深厚');
    if (ps.maps_visited.length >= 10 && tags.indexOf('江湖行者') === -1) tags.push('江湖行者');

    // 特定事件触发
    if (type === 'boss_kill' && params.boss_id === 'boss_qinglong' && tags.indexOf('屠龙者') === -1) {
      tags.push('屠龙者');
      // 去掉青龙伤者（已升级）
      var idx = tags.indexOf('青龙伤者');
      if (idx > -1) tags.splice(idx, 1);
    }

    // 善恶标签
    var player = engine.getState('player');
    if (player) {
      if (player.morality >= 500 && tags.indexOf('侠之大者') === -1) tags.push('侠之大者');
      if (player.morality <= -500 && tags.indexOf('恶贯满盈') === -1) tags.push('恶贯满盈');
      if ((player.silver||0) + (player.gold||0)*100 >= 100000 && tags.indexOf('富甲一方') === -1) tags.push('富甲一方');
      if ((player.silver||0) < 100 && (player.gold||0) === 0 && tags.indexOf('一贫如洗') === -1) tags.push('一贫如洗');
    }
  }

  // ========== NPC 记忆更新 ==========
  function _updateNpcMemory(state, type, params) {
    var npcId = params.npc_id;
    if (!npcId) return;
    if (!state.npc_memories[npcId]) {
      state.npc_memories[npcId] = { favor: 0, tags: [], memories: [] };
    }
    var mem = state.npc_memories[npcId];
    var now = new Date().toISOString().slice(0,10);

    switch(type) {
      case 'npc_favor_up':
        mem.favor = params.favor || mem.favor;
        mem.memories.push({ time: now, text: '好感达到' + (params.level_name || '新阶段') });
        if (params.level_name && mem.tags.indexOf(params.level_name) === -1) {
          mem.tags.push(params.level_name);
        }
        break;
      case 'npc_gift':
        mem.memories.push({ time: now, text: '收到了' + (params.item_name || '礼物') });
        if (mem.tags.indexOf('收过礼') === -1) mem.tags.push('收过礼');
        break;
      case 'npc_attack':
        mem.memories.push({ time: now, text: '被玩家袭击' + (params.result === 'win' ? '并被击败' : '') });
        if (mem.tags.indexOf('曾被袭击') === -1) mem.tags.push('曾被袭击');
        break;
      case 'npc_marry':
        mem.memories.push({ time: now, text: '与玩家结为伴侣' });
        mem.tags.push('伴侣');
        break;
    }
    // 环形淘汰，最多保留5条记忆
    if (mem.memories.length > 5) mem.memories.shift();
  }

  // ========== AI 上下文组装 ==========
  function buildContext(contextType, npcId) {
    var state = getState();
    var world = engine.getState('world');
    var player = engine.getState('player');
    if (!player) return '';

    var ctx = '';

    if (contextType === 'npc_chat' || contextType === 'rumor') {
      // 玩家标签
      if (state.player_tags.length > 0) {
        ctx += '玩家江湖称号：' + state.player_tags.slice(0,5).join('、') + '。\n';
      }
      // 相关事件
      var recentEvents = state.world_events.slice(-5);
      if (recentEvents.length > 0) {
        ctx += '最近江湖大事：' + recentEvents.map(function(e) { return e.text; }).join('；') + '。\n';
      }
      // 世界状态
      if (state.dragon_threat > 0) ctx += '青龙威胁度：' + state.dragon_threat + '/100。\n';
      if (Math.abs(state.justice_balance) > 20) {
        ctx += '武林正邪平衡：' + (state.justice_balance > 0 ? '偏向正道' : '偏向邪道') + '。\n';
      }
      // NPC 特定记忆
      if (npcId && state.npc_memories[npcId]) {
        var npcMem = state.npc_memories[npcId];
        if (npcMem.tags.length > 0) ctx += '你与玩家关系：' + npcMem.tags.join('、') + '。\n';
        if (npcMem.memories.length > 0) {
          var latest = npcMem.memories[npcMem.memories.length - 1];
          ctx += '最近互动：' + latest.text + '。\n';
        }
      }
    }

    if (contextType === 'event') {
      ctx += '玩家' + (player.name||'侠客') + '，Lv.' + (player.level||1) + '，' + (player.sect||'无门无派') + '弟子。\n';
      if (state.player_tags.length > 0) ctx += '江湖称号：' + state.player_tags.join('、') + '。\n';
      var allEvents = state.world_events.slice(-8);
      if (allEvents.length > 0) ctx += '近期经历：' + allEvents.map(function(e) { return e.text; }).join('；') + '。\n';
    }

    return ctx;
  }

  // ========== 周期维护（每日/每小时调用一次） ==========
  function dailyTick() {
    var state = getState();
    var world = engine.getState('world');
    state.dragon_threat = Math.min(100, state.dragon_threat + 5);
    // ===== 生成通缉令（每日3张） =====
    if (!world.wantedPosters) world.wantedPosters = [];
    world.wantedPosters = world.wantedPosters.filter(function(w) { return !w.expired; });
    if (world.wantedPosters.length < 3) {
      var playerLevel = (engine.getState('player') || {}).level || 1;
      for (var i = world.wantedPosters.length; i < 3; i++) {
        var suitable = GameData.monsters.filter(function(m) { return m.type === 'normal' || m.type === 'elite'; });
        if (suitable.length === 0) continue;
        var tmpl = suitable[Math.floor(Math.random() * suitable.length)];
        var namesList = ['铁掌','铜锤','追魂','血手','断魂','黑面','银钩','毒手','飞鹰','独眼','铁臂','金刀','银枪'];
        var picked = namesList[Math.floor(Math.random() * namesList.length)];
        var wantedMaps = GameData.maps.filter(function(m) { return m.monsters && m.monsters.length > 0; });
        var wMap = wantedMaps.length > 0 ? wantedMaps[Math.floor(Math.random() * wantedMaps.length)] : { id: 'village_north', name: '沧逝镇北郊' };
        world.wantedPosters.push({
          id: 'wanted_' + Date.now() + '_' + i,
          monsterId: tmpl.id,
          name: '通缉犯·' + picked,
          level: Math.max(1, playerLevel + window.Utils.randomInt(-10, 15)),
          reward: Math.floor(300 + playerLevel * 50 + Math.random() * 200),
          mapId: wMap.id,
          mapName: wMap.name,
          desc: '此人原是' + (['华山弃徒','少林叛僧','绿林悍匪','江洋大盗'][Math.floor(Math.random()*4)]) + '，悬赏捉拿。'
        });
      }
    }
    // ===== 散人追杀者生成 =====
    var player = engine.getState('player');
    if (player && player.defectedFromSect && !player.sect) {
      if (!world.pursuerNextTime || Date.now() > world.pursuerNextTime) {
        var pursuerMaps = GameData.maps.filter(function(m) { return m.monsters && m.monsters.length > 0 && m.levelReq <= player.level; });
        if (pursuerMaps.length === 0) pursuerMaps = [{ id: 'village_north', name: '沧逝镇北郊' }];
        var pMap = pursuerMaps[Math.floor(Math.random() * pursuerMaps.length)];
        var elapsedDays = player.defectionDate ? Math.floor((Date.now() - new Date(player.defectionDate).getTime()) / (24*3600*1000)) : 0;
        var pursuerLevel = Math.min(500, player.level + 20 - Math.floor(elapsedDays / 180));
        world.pursuerData = {
          monsterId: 'mob_assassin',
          name: player.defectedFromSect + '执法使',
          level: Math.max(player.level, pursuerLevel),
          mapId: pMap.id,
          mapName: pMap.name,
          desc: '昔日同门，今日刀兵相见——' + player.defectedFromSect + '派出的执法者。'
        };
        world.pursuerNextTime = Date.now() + window.Utils.randomInt(4, 8) * 3600 * 1000;
      }
    }
    // ===== 刷新稀有怪情报 =====
    if (!world.activeRareMonster || Date.now() > (world.activeRareMonster.expires || 0)) {
      if (Math.random() < 0.35) {
        var rarePool = GameData.monsters.filter(function(m) { return m.type === 'elite'; });
        if (rarePool.length > 0) {
          var rare = rarePool[Math.floor(Math.random() * rarePool.length)];
          var rareMap = window.Utils.randomPick(GameData.maps.filter(function(m) { return m.monsterLevelRange && m.monsterLevelRange[0] >= 15; }));
          if (rareMap) {
            world.activeRareMonster = { monsterId: rare.id, name: '稀有·' + rare.name, mapId: rareMap.id, mapName: rareMap.name, expires: Date.now() + 7200000 };
          }
        }
      }
    }
    engine.setState('world', world);
    saveState(state);
  }

  return {
    init: init,
    recordEvent: recordEvent,
    buildContext: buildContext,
    dailyTick: dailyTick,
    getState: getState,
    _createInitialState: _createInitialState
  };
})();

window.JianghuEngine = JianghuEngine;
