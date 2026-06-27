// ==================== NPC 对话引擎 ====================
const DialogueManager = (function() {
  var engine, ui;

  function init(engineInst, uiInst) {
    engine = engineInst;
    ui = uiInst;
  }

  // ===== 根据好感度区间获取层级 =====
  function getFavorTier(favor) {
    if (favor >= 500) return 'high';
    if (favor >= 100) return 'normal';
    return 'cold';
  }

  // ===== 获取 NPC 的世界好感值 =====
  function getNpcFavor(npcId) {
    var world = engine.getState('world');
    return (world.npcFavors && world.npcFavors[npcId]) || NpcsData.npcs.find(function(n){return n.id===npcId;})?.initialFavor || 0;
  }

  // ===== 应用好感变化 =====
  function applyFavorChange(npcId, delta) {
    var world = engine.getState('world');
    if (!world.npcFavors) world.npcFavors = {};
    world.npcFavors[npcId] = Math.max(0, Math.min(1000, (world.npcFavors[npcId] || 0) + delta));
    engine.setState('world', world);
    engine.saveGame();
  }

  // ===== 执行奖励 =====
  function applyReward(reward) {
    if (!reward) return;
    var player = engine.getState('player');
    switch(reward.type) {
      case 'item':
        var existing = player.inventory.find(function(i){return i.id===reward.id && !i._equipData;});
        if (existing) existing.count += (reward.count || 1);
        else player.inventory.push({ id: reward.id, count: reward.count || 1 });
        ToastManager.show('获得 ' + (GameData.items.find(function(i){return i.id===reward.id;})?.name || reward.id) + ' ×' + (reward.count||1));
        break;
      case 'skill':
        if (!player.skills.find(function(s){return s.id===reward.id;})) {
          player.skills.push({ id: reward.id, level: 1, exp: 0 });
          ToastManager.show('习得新武学！');
        }
        break;
      case 'silver':
        player.silver = (player.silver || 0) + (reward.amount || 0);
        ToastManager.show('获得银两 +' + reward.amount);
        break;
      case 'potential':
        player.potential = (player.potential || 0) + (reward.amount || 0);
        ToastManager.show('获得潜能 +' + reward.amount);
        break;
    }
    engine.setState('player', player);
  }

  // ===== 检查与设置 flag（防重复） =====
  function checkAndSetFlag(flag) {
    if (!flag) return true;
    var player = engine.getState('player');
    if (!player.dialogueFlags) player.dialogueFlags = [];
    if (player.dialogueFlags.indexOf(flag) !== -1) return false; // 已存在，跳过
    player.dialogueFlags.push(flag);
    engine.setState('player', player);
    return true;
  }

  // ===== 执行对话选项 =====
  function executeOption(option) {
    if (!option) return;
    // flag 防重复
    if (option.flag && !checkAndSetFlag(option.flag)) {
      ToastManager.show('你已经做过这个选择了。');
      return;
    }
    // 好感变化
    if (option.favorChange) {
      applyFavorChange(option.npcId, option.favorChange);
    }
    // 奖励
    if (option.reward) {
      applyReward(option.reward);
    }
    engine.saveGame();
  }

  // ===== 构建 API system prompt =====
  function buildSystemPrompt(npcId) {
    var card = NpcIdentities[npcId];
    if (!card) return '';
    var player = engine.getState('player');
    var favor = getNpcFavor(npcId);
    var tier = getFavorTier(favor);
    var tierName = {cold:'冷淡',normal:'普通',high:'亲密'}[tier];
    var sectName = player.sect || '无门无派';
    // 说话风格：支持结构化对象或纯文本字符串
    var styleStr = '';
    if (typeof card.说话风格 === 'string') {
      styleStr = card.说话风格;
    } else if (typeof card.说话风格 === 'object') {
      var parts = [];
      for (var k in card.说话风格) { parts.push(k+'：'+card.说话风格[k]); }
      styleStr = parts.join('；');
    }
    return '你是【'+card.身份+'】。性格：'+card.性格.join('、')+'。口头禅：'+card.口头禅+'。背景：'+card.背景+'。'+
      '说话风格：'+styleStr+'。'+
      '当前与玩家好感度：'+favor+'（区间：'+tierName+'）。'+
      '玩家信息：等级Lv.'+(player.level||1)+'，门派'+sectName+'，善恶值'+(player.morality||0)+'。'+
      '请以该角色的身份和口吻，生成与玩家的一轮对话。'+
      '返回严格JSON格式：{"npcLine":"你的台词","options":[{"text":"玩家选项文本","favorChange":数字(-20到+20),"reward":null或{"type":"item"|"skill"|"silver"|"potential","id":"...","count":数量,"amount":数量},"flag":null或"标记ID"}]}'+
      '选项数量2-3个。若好感度大于等于500，可以设计赠送物品或传授技能类的选项。';
  }

  // ===== 调用 API 生成对话 =====
  function callApiForDialogue(npcId, callback) {
    if (typeof DeepSeekAPI === 'undefined' || !DeepSeekAPI.isEnabled()) { callback(null); return; }
    var systemPrompt = buildSystemPrompt(npcId);
    if (!systemPrompt) { callback(null); return; }
    DeepSeekAPI.chat(systemPrompt, '请生成对话。', { maxTokens: 400, temperature: 0.9 })
      .then(function(reply) {
        if (!reply) { callback(null); return; }
        try {
          // 尝试从回复中提取 JSON
          var jsonMatch = reply.match(/\{[\s\S]*\}/);
          if (!jsonMatch) { callback(null); return; }
          var data = JSON.parse(jsonMatch[0]);
          callback(data);
        } catch(e) {
          callback(null);
        }
      })
      .catch(function() { callback(null); });
  }

  // ===== 获取本地预设对话 =====
  function getLocalPreset(npcId) {
    var card = NpcIdentities[npcId];
    if (!card || !card.presetDialogue) return null;
    var favor = getNpcFavor(npcId);
    var tier = getFavorTier(favor);
    return card.presetDialogue[tier] || card.presetDialogue.cold;
  }

  // ===== 渲染对话到对话筐 =====
  function renderDialogue(npcId, dialogueData) {
    var npcData = NpcsData.npcs.find(function(n){return n.id===npcId;});
    var npcName = npcData ? npcData.name : npcId;

    // 关闭旧对话筐
    var oldBar = document.getElementById('dialogue-bar');
    if (oldBar) oldBar.remove();

    // 构建 HTML
    var html = '<div class="dialogue-speaker">';
    html += '<span class="dialogue-speaker-avatar">' + (npcName.charAt(0)) + '</span>';
    html += '<span class="dialogue-speaker-name">' + npcName + '</span>';
    html += '</div>';
    // 防 XSS：转义 API 文本中的 HTML 特殊字符
    var safeNpcLine = (dialogueData.npcLine || '……').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    html += '<div class="dialogue-text">' + safeNpcLine + '</div>';
    html += '<div class="dialogue-options">';
    if (dialogueData.options && dialogueData.options.length > 0) {
      for (var i = 0; i < dialogueData.options.length; i++) {
        var opt = dialogueData.options[i];
        var safeOptText = opt.text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
        html += '<button class="dialogue-option-btn" data-opt-idx="' + i + '">' + safeOptText + '</button>';
      }
    }
    html += '<button class="dialogue-option-btn dialogue-option-back" id="dialogue-func-btn">⚙️ 功能</button>';
    html += '<button class="dialogue-option-btn dialogue-option-back" id="dialogue-close">✕ 离开</button>';
    html += '</div>';

    // 创建对话筐
    var bar = document.createElement('div');
    bar.id = 'dialogue-bar';
    bar.className = 'dialogue-bar';
    bar.innerHTML = html;
    document.body.appendChild(bar);

    // 绑定选项事件
    var closeFired = false;
    function closeBar() {
      if (closeFired) return;
      closeFired = true;
      bar.remove();
    }

    // 对话选项按钮
    for (var j = 0; j < dialogueData.options.length; j++) {
      (function(idx, option) {
        var btn = bar.querySelector('.dialogue-option-btn[data-opt-idx="' + idx + '"]');
        if (!btn) return;
        btn.addEventListener('click', function() {
          // 执行后果
          option.npcId = npcId;
          executeOption(option);
          closeBar();
        });
      })(j, dialogueData.options[j]);
    }

    // 离开按钮
    var closeBtn = bar.querySelector('#dialogue-close');
    if (closeBtn) closeBtn.addEventListener('click', closeBar);

    // 功能按钮 → 切回旧交互列表
    var funcBtn = bar.querySelector('#dialogue-func-btn');
    if (funcBtn) {
      funcBtn.addEventListener('click', function() {
        closeBar();
        if (ui && ui.showOldNpcActions) ui.showOldNpcActions(npcId);
      });
    }

    // 滚动到底部
    setTimeout(function() { bar.scrollTop = bar.scrollHeight; }, 50);
  }

  // ===== 主入口：开始与 NPC 对话 =====
  function startDialogue(npcId) {
    var card = NpcIdentities[npcId];
    if (!card) {
      ToastManager.show('NPC 数据缺失');
      return;
    }

    // 先用本地预设显示
    var localPreset = getLocalPreset(npcId);
    if (localPreset) {
      renderDialogue(npcId, localPreset);
    }

    // 异步尝试 API 生成，成功后刷新
    callApiForDialogue(npcId, function(apiData) {
      // 玩家可能已关闭对话筐或去了别处 → 不创建新筐
      var oldBar = document.getElementById('dialogue-bar');
      if (!oldBar || !document.body.contains(oldBar)) return;
      if (apiData && apiData.npcLine && apiData.options) {
        // API 成功 → 替换对话内容
        oldBar.remove();
        renderDialogue(npcId, apiData);
      }
    });
  }

  return {
    init: init,
    startDialogue: startDialogue,
    executeOption: executeOption,
    getNpcFavor: getNpcFavor,
    applyFavorChange: applyFavorChange
  };
})();
