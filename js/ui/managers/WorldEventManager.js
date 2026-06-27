// ==================== v3.0 世界事件/悬赏堂/说书人/比武 UI 管理器 ====================
const WorldEventManager = (function() {
  var engine, ui;
  var msgBarEl = null;
  var _initialized = false;

  // 【P10】延迟初始化：首次渲染延迟到第一个事件触发时
  function init(engineInst, uiInst) {
    engine = engineInst;
    ui = uiInst;
    _initialized = true;
  }

  function ensureInit() {
    if (!_initialized || !engine) { console.warn('WorldEventManager not initialized'); return false; }
    return true;
  }

  // ===== 世界消息滚动条 =====
  function initMsgBar() {
    if (msgBarEl) return;
    msgBarEl = document.createElement('div');
    msgBarEl.className = 'world-msg-bar';
    msgBarEl.id = 'world-msg-bar';
    document.body.appendChild(msgBarEl);
    refreshMsgBar();
  }

  function refreshMsgBar() {
    if (!msgBarEl) return;
    var world = engine.getState('world');
    var msgs = [];
    // 从 world event pool 和 completed bounties 生成消息
    var bounties = world.activeBounties || [];
    if (bounties.length > 0) {
      var b = bounties[0];
      msgs.push('【悬赏】' + (b.title || b.id) + '——前往' + (b.map || '未知') + '，奖励' + (b.reward ? b.reward.silver : '?') + '银两');
    }
    var completed = world.completedBounties || [];
    if (completed.length > 0) {
      var last = completed[completed.length - 1];
      msgs.push('【江湖】' + (last.completedBy === 'player' ? '你' : (last.completedBy || '无名侠客')) + '完成了悬赏');
    }
    var weather = world.weather || 'clear';
    var season = world.season || 'spring';
    var seasonName = { spring: '🌸春', summer: '☀️夏', autumn: '🍂秋', winter: '❄️冬' }[season] || season;
    var weatherName = { clear: '☀️晴', rain: '🌧️雨', snow: '❄️雪', fog: '🌫️雾', storm: '⛈️暴风雨' }[weather] || weather;
    msgs.push(seasonName + ' · ' + weatherName + ' · 名望：' + (engine.getState('player').renown || 0));

    msgBarEl.innerHTML = msgs.map(function(m) { return '<span class=\"msg-item\">' + m + '</span>'; }).join('');
    msgBarEl.style.display = 'block';
  }

  function hideMsgBar() {
    if (msgBarEl) msgBarEl.style.display = 'none';
  }

  function showMsgBar() {
    if (msgBarEl) msgBarEl.style.display = 'block';
  }

  // ===== 悬赏堂面板 =====
  function showBountyBoard(mapId) {
    if (!ensureInit()) return;
    var world = engine.getState('world');
    var player = engine.getState('player');
    var bounties = (world.activeBounties || []).filter(function(b) { return !mapId || b.map === mapId; });
    var completed = (world.completedBounties || []).slice(-5);

    var html = '<div class=\"bounty-grid\">';
    if (bounties.length === 0) {
      html += '<div style=\"color:#8a7a52;text-align:center;padding:20px;\">当前没有活跃悬赏</div>';
    }
    for (var i = 0; i < bounties.length; i++) {
      var b = bounties[i];
      var urgent = b.timeLimit && b.timeLimit <= 5;
      html += '<div class=\"bounty-card' + (urgent ? ' urgent' : '') + '\">';
      html += '<div class=\"bounty-title\">' + (urgent ? '🔴 ' : '🟡 ') + (b.title || '悬赏') + '</div>';
      html += '<div class=\"bounty-detail\">目标：' + (b.monsterId || b.npcId || '未知') + '</div>';
      html += '<div class=\"bounty-reward\">奖励：' + (b.reward ? (b.reward.silver || 0) + ' 银两 + 悬赏令 ×' + (b.reward.token || 0) : '未知') + '</div>';
      if (b.timeLimit) html += '<div class=\"bounty-timer\">⏱️ 剩余：' + b.timeLimit + '分钟</div>';
      if (!b.claimedBy) html += '<button class=\"btn btn-small bounty-grab-btn\" data-bounty-id=\"' + b.id + '\">接取悬赏</button>';
      else html += '<div style=\"font-size:11px;color:#888;\">已被接取</div>';
      html += '</div>';
    }

    // 已完成记录
    if (completed.length > 0) {
      html += '<div style=\"margin-top:12px;\"><strong>最近完成的悬赏：</strong></div>';
      for (var j = 0; j < completed.length; j++) {
        var c = completed[j];
        html += '<div class=\"bounty-card completed\">';
        html += '<div class=\"bounty-title\">✅ ' + (c.title || '悬赏') + '</div>';
        html += '<div class=\"bounty-detail\">完成者：' + (c.completedBy === 'player' ? '你' : (c.completedBy || '未知')) + '</div>';
        html += '</div>';
      }
    }
    html += '</div><div class=\"modal-buttons\"><button class=\"btn\" id=\"bounty-close\">关闭</button></div>';

    ModalManager.show(html, '🏛️ 悬赏堂');
    document.getElementById('bounty-close').addEventListener('click', function() { ModalManager.hide(); });
    document.querySelectorAll('.bounty-grab-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var bountyId = btn.dataset.bountyId;
        V3Engine.BountyEngine.claimBounty(bountyId);
        ModalManager.hide();
        ToastManager.show('已接取悬赏！');
      });
    });
  }

  // ===== 说书人面板 =====
  function showStoryteller(npcId) {
    if (!ensureInit()) return;
    var stories = V3Engine.StorytellerEngine.generateStory();
    var html = '<div class=\"storyteller-text\">';
    html += '<span class=\"bang\">啪！（拍案）</span> 各位看官，今日老朽要说的，是三件大事——<br><br>';
    for (var i = 0; i < stories.length; i++) {
      html += '<strong>' + (['其一', '其二', '其三'][i] || '') + '</strong>，' + stories[i] + '<br><br>';
    }
    html += '<span class=\"bang\">啪！</span> 欲知后事如何，且听下回分解！<br>';
    html += '<span style=\"color:#c8960c;\">（获得 10 银两 + 5 潜能）</span>';
    html += '</div><div class=\"modal-buttons\"><button class=\"btn\" id=\"story-close\">下回再来</button></div>';

    // 发放奖励
    var player = engine.getState('player');
    player.silver = (player.silver || 0) + 10;
    player.potential = (player.potential || 0) + 5;
    engine.setState('player', player);

    ModalManager.show(html, '📜 江湖说书人');
    document.getElementById('story-close').addEventListener('click', function() { ModalManager.hide(); });
  }

  // ===== 比武大会面板 =====
  function showTournament() {
    if (!ensureInit()) return;
    var data = V3Engine.TournamentEngine.getCurrent();
    if (!data) { ToastManager.show('当前没有进行中的比武大会'); return; }

    var html = '<div style=\"text-align:center;margin-bottom:12px;\"><strong>🏆 ' + data.name + '</strong></div>';
    html += '<div class=\"tournament-bracket\">';
    var rounds = data.rounds || [];
    for (var r = 0; r < rounds.length; r++) {
      var round = rounds[r];
      html += '<div class=\"tournament-round\"><strong>' + round.name + '</strong>';
      for (var f = 0; f < (round.fights || []).length; f++) {
        var fight = round.fights[f];
        html += '<div class=\"tournament-fight\">';
        html += '<span class=\"fighter\">' + (fight.fighterA || '?') + '</span>';
        html += '<span class=\"vs\">VS</span>';
        html += '<span class=\"fighter\">' + (fight.fighterB || '?') + '</span>';
        html += '<span style=\"font-size:11px;color:#888;\">' + (fight.result || '待进行') + '</span>';
        html += '</div>';
        if (!fight.result && !fight.betLocked) {
          html += '<button class=\"btn btn-small tournament-bet-btn\" data-fight-id=\"' + r + '_' + f + '_A\">押 ' + (fight.fighterA || 'A') + ' 胜</button>';
          html += '<button class=\"btn btn-small tournament-bet-btn\" data-fight-id=\"' + r + '_' + f + '_B\">押 ' + (fight.fighterB || 'B') + ' 胜</button>';
        }
      }
      html += '</div>';
    }
    html += '</div><div class=\"modal-buttons\"><button class=\"btn\" id=\"tournament-close\">关闭</button></div>';

    ModalManager.show(html, '🏆 比武大会');
    document.getElementById('tournament-close').addEventListener('click', function() { ModalManager.hide(); });
    document.querySelectorAll('.tournament-bet-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var parts = btn.dataset.fightId.split('_');
        var betAmount = 100; // 默认下注 100
        var player = engine.getState('player');
        if ((player.silver || 0) < betAmount) { ToastManager.show('银两不足！'); return; }
        player.silver -= betAmount;
        engine.setState('player', player);
        ToastManager.show('下注 ' + betAmount + ' 银两！祝你好运！');
        ModalManager.hide();
      });
    });
  }

  // ===== 公开入口 =====
  return {
    init: init,
    initMsgBar: initMsgBar,
    refreshMsgBar: refreshMsgBar,
    hideMsgBar: hideMsgBar,
    showMsgBar: showMsgBar,
    showBountyBoard: showBountyBoard,
    showStoryteller: showStoryteller,
    showTournament: showTournament
  };
})();
