// js/ui/pages/SystemPage.js
// 系统页面渲染 + 轮回/离线/签到/笔记/基金/成就/黑风寨等逻辑

const SystemPage = {
  // ========== 页面渲染 ==========
  render(engine, ui) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const battleSpeed = world.battleSpeed || 1;
    const autoStrategy = world.autoBattleStrategy || 'balanced';
    const skipAnim = world.skipBattleAnim || false;
    const m = player.meridians || { ren: 0, du: 0, chong: 0, dai: 0 };
    
    // 签到状态
    const today = new Date().toDateString();
    const signedToday = world.lastSignInDate === today;
    const signInDays = world.signInDays || 0;
    const debugMode = world.debugMode === true;
    
    return `
      <!-- ========== 调试面板（默认关闭） ========== -->
      ${debugMode ? `
        <div class="panel-card">
          <div class="panel-title">🧪 调试：资源补给</div>
          <p style="font-size:12px; color:#aaa; margin-bottom:8px;">仅用于测试，正式游玩建议关闭。</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-small" id="btn-recharge-gold">领取 200 金条</button>
            <button class="btn-small" id="btn-recharge-silver">领取 10,000 银两</button>
            <button class="btn-small" id="btn-recharge-potential">领取 10,000 潜能</button>
            <button class="btn-small" id="btn-recharge-all">一键领取全部</button>
            <button class="btn-small" id="btn-disable-debug">关闭调试</button>
          </div>
        </div>
      ` : `
        <div class="panel-card">
          <div class="panel-title">🧪 调试功能</div>
          <p style="font-size:12px; color:#aaa; margin-bottom:8px;">资源补给等测试功能默认隐藏。</p>
          <button class="btn-small" id="btn-enable-debug">开启调试模式</button>
        </div>
      `}

      <div class="panel-card">
        <div class="panel-title">⚙️ 系统设置</div>
        <button class="btn" id="btn-save">保存游戏</button>
        <button class="btn" id="btn-reset" style="margin-top:10px;">重置游戏</button>
        <hr><div class="panel-title">💾 存档管理</div>
        <div style="display:flex; gap:8px; margin-top:10px;">
          <button class="btn-small" id="btn-export-save">导出存档</button>
          <button class="btn-small" id="btn-import-save">导入存档</button>
        </div>
        <p style="font-size:12px; color:#aaa; margin-top:5px;">导出后保存为文件，需要时导入即可恢复进度。</p>
      </div>
      
      <div class="panel-card">
        <div class="panel-title">📅 七日签到</div>
        <div style="display:flex; justify-content:space-around; margin:10px 0;">
          ${ui.renderSignInCalendar(engine)}
        </div>
        <p>已连续签到：<span id="signin-days-display">${signInDays}</span> 天</p>
        ${signInDays >= 3 ? '<p style="color:#c8960c; font-size:12px;">🔥 连续'+signInDays+'天！下一个里程碑奖励：' + (signInDays < 7 ? '7天(金锭×30+碎片×3)' : signInDays < 14 ? '14天(金锭×60+紫装)' : signInDays < 30 ? '30天(金锭×150+橙装+称号)' : '已达成全部里程碑！') + '</p>' : ''}
        <button class="btn" id="btn-signin" ${signedToday ? 'disabled' : ''}>${signedToday ? '今日已签到' : '签到领奖'}</button>
        <button class="btn-small" id="btn-offline">领取离线收益</button>
      </div>

      <div class="panel-card">
        <div class="panel-title">📈 成长基金</div>
        <div id="growth-funds-container">
          ${ui.renderGrowthFunds(engine)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title">🤖 AI 增强（DeepSeek）</div>
        <div style="line-height:2;">
          <p style="font-size:12px; color:#8a7a52;">接入 DeepSeek API 后，可以与 NPC 自由交谈、触发 AI 生成的随机奇遇。API Key 仅保存在你的浏览器中。</p>
          <div style="display:flex; align-items:center; gap:8px; margin:6px 0;">
            <span>开关：</span>
            <button class="btn-small" id="btn-api-toggle" style="min-width:60px;">${DeepSeekAPI.isEnabled() ? '✅ 开' : '⭕ 关'}</button>
          </div>
          <div style="margin:6px 0;">
            <span style="font-size:12px;">API Key：</span>
            <input type="password" id="api-key-input" placeholder="sk-..." value="${'●●●●' + (function(){ try { var c=JSON.parse(localStorage.getItem('ds_api_config')||'{}'); return (c.apiKey||'').slice(-4); } catch(e){ return ''; } })()}" style="width:80%; padding:6px; font-family:inherit; border:1px solid #4b3721; border-radius:4px; background:#fffef9;">
          </div>
          <button class="btn-small" id="btn-api-save" style="margin-top:4px;">保存设置</button>
          <span style="font-size:11px; color:#8a7a52; margin-left:8px;">已用 Token：${DeepSeekAPI.getStats().totalTokensUsed} | 请求：${DeepSeekAPI.getStats().requestCount}次</span>
        </div>
      </div>
      
      
      <div class="panel-card">
        <div class="panel-title">📿 经脉系统</div>
        <div style="display:grid; gap:8px;">
          <div><span>任脉（兵械伤害+1%/级）：</span> Lv.${m.ren}/9 <button class="btn-small meridian-upgrade-btn" data-meridian="ren">升级</button></div>
          <div><span>督脉（拳脚伤害+1%/级）：</span> Lv.${m.du}/9 <button class="btn-small meridian-upgrade-btn" data-meridian="du">升级</button></div>
          <div><span>冲脉（防御+3%，生命内力+2%/级）：</span> Lv.${m.chong}/9 <button class="btn-small meridian-upgrade-btn" data-meridian="chong">升级</button></div>
          <div><span>带脉（经验潜能+3%/级）：</span> Lv.${m.dai}/9 <button class="btn-small meridian-upgrade-btn" data-meridian="dai">升级</button></div>
        </div>
        <p>当前真元：${player.zhenyuan || 0}</p>
      </div>
      
      <div class="panel-card">
        <div class="panel-title">🏅 称号</div>
        <p>当前称号：${player.activeTitle ? GameData.titles.find(t => t.id === player.activeTitle)?.name || '无' : '无'}</p>
        <button class="btn-small" id="btn-change-title">更换称号</button>
        <button class="btn-small" id="btn-achievements">隐藏成就</button>
        <button class="btn-small" id="btn-leaderboard">排行榜</button>
      </div>
    `;
  },

  // ========== 离线收益 ==========
  calcOfflineRewards(engine) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const now = Date.now();
    const lastOffline = world.lastOfflineTime || now;
    const offlineHours = Math.min(12, Math.max(0, (now - lastOffline) / (1000 * 60 * 60)));

    // 离线收益加入等级因子：后期仍有意义
    const lvFactor = 1 + Math.floor(player.level / 10);
    const potentialGain = Math.floor(offlineHours * (player.comprehension || 10) * (0.5 + player.level * 0.01));
    const silverGain = Math.floor(offlineHours * player.level * 2 * lvFactor);
    const gatheredItems = [];
    const lifeSkills = player.lifeSkills || {};
    const coef = 0.2;

    if (lifeSkills.herb && lifeSkills.herb >= 1) {
      const herbCount = Math.max(1, Math.floor(offlineHours * lifeSkills.herb * coef));
      const herbPool = (GameData.resources || []).filter(r => r.type === 'herb' && r.skillReq <= lifeSkills.herb);
      if (herbPool.length > 0) {
        const selected = herbPool[Math.floor(Math.random() * herbPool.length)];
        gatheredItems.push({ id: selected.id, name: selected.name, count: herbCount });
      }
    }
    if (lifeSkills.mine && lifeSkills.mine >= 1) {
      const mineCount = Math.max(1, Math.floor(offlineHours * lifeSkills.mine * coef));
      const minePool = (GameData.resources || []).filter(r => r.type === 'ore' && r.skillReq <= lifeSkills.mine);
      if (minePool.length > 0) {
        const selected = minePool[Math.floor(Math.random() * minePool.length)];
        gatheredItems.push({ id: selected.id, name: selected.name, count: mineCount });
      }
    }
    if (lifeSkills.fish && lifeSkills.fish >= 1) {
      const fishCount = Math.max(1, Math.floor(offlineHours * lifeSkills.fish * coef));
      const fishPool = (GameData.resources || []).filter(r => r.type === 'fish' && r.skillReq <= lifeSkills.fish);
      if (fishPool.length > 0) {
        const selected = fishPool[Math.floor(Math.random() * fishPool.length)];
        gatheredItems.push({ id: selected.id, name: selected.name, count: fishCount });
      }
    }

    return { offlineHours, potentialGain, silverGain, gatheredItems, now };
  },

  applyOfflineRewards(engine, ui, rewards) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const idMap = {
      ore_iron: 'mat_iron',
      ore_refined: 'mat_iron_refined',
      ore_cold: 'mat_cold_iron'
    };

    rewards.gatheredItems.forEach(gItem => {
      const itemId = idMap[gItem.id] || gItem.id;
      const existing = player.inventory.find(i => i.id === itemId);
      if (existing) existing.count += gItem.count;
      else player.inventory.push({ id: itemId, count: gItem.count });
    });

    player.potential += rewards.potentialGain;
    player.silver += rewards.silverGain;
    world.lastOfflineTime = rewards.now;

    engine.setState('player', player);
    engine.setState('world.lastOfflineTime', world.lastOfflineTime);
    ui.refreshDailyQuests();
    ui.updateHeaderBar();

    let gatherLog = '';
    if (rewards.gatheredItems.length > 0) {
      gatherLog = `；采集获得 ${rewards.gatheredItems.map(g => `${g.name} ×${g.count}`).join('、')}`;
    }
    engine.addLog(`离线${rewards.offlineHours.toFixed(1)}小时，获得潜能${rewards.potentialGain}，银两${rewards.silverGain}${gatherLog}。`);
  },

  showOfflineModal(engine, ui) {
    const rewards = this.calcOfflineRewards(engine);
    if (rewards.offlineHours < 0.1) {
      ToastManager.show('离线时间不足');
      return;
    }

    let detailHtml = `
      <div style="line-height:1.8;">
        <p>你离开江湖已有 ${Math.floor(rewards.offlineHours)} 小时 ${Math.floor((rewards.offlineHours % 1) * 60)} 分钟</p>
        <hr style="border-color:#1a4a7a;">
        <p><strong>离线期间收获：</strong></p>
        <p>📚 潜心修炼，获得潜能 <strong>${rewards.potentialGain}</strong></p>
        <p>💰 镖局分红，获得银两 <strong>${rewards.silverGain}</strong></p>
    `;
    rewards.gatheredItems.forEach(gItem => {
      detailHtml += `<p>📦 自动采集，获得 ${gItem.name} ×${gItem.count}</p>`;
    });
    detailHtml += `
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="offline-claim">领取收益</button>
      </div>
    `;
    ModalManager.show(detailHtml, '离线收益');
    document.getElementById('offline-claim').addEventListener('click', () => {
      this.applyOfflineRewards(engine, ui, rewards);
      ModalManager.hide();
      ToastManager.show('离线收益已领取');
    });
  },

  checkStartupOffline(engine, ui) {
    const rewards = this.calcOfflineRewards(engine);
    if (rewards.offlineHours >= 0.1) {
      this.showOfflineModal(engine, ui);
    }
  },

  // ========== 签到 ==========
  signIn(engine, ui) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const today = new Date().toDateString();
    
    if (world.lastSignInDate === today) { ToastManager.show('今日已签到'); return; }
    
    if (world.lastSignInDate) {
      const lastDate = new Date(world.lastSignInDate);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastDate.toDateString() !== yesterday.toDateString()) {
        world.signInDays = 0;
      }
    }
    
    world.signInDays = (world.signInDays || 0) + 1;
    world.lastSignInDate = today;
    
    const dayIndex = ((world.signInDays - 1) % 7 + 7) % 7;
    const rewards = GameData.signInRewards?.[dayIndex]?.rewards || [];
    rewards.forEach(r => {
      if (r.itemId === 'silver') player.silver += r.count;
      else if (r.itemId === 'potential') player.potential += r.count;
      else if (r.itemId === 'gold') player.gold += r.count;
      else {
        const existing = player.inventory.find(i => i.id === r.itemId);
        if (existing) existing.count += r.count;
        else player.inventory.push({ id: r.itemId, count: r.count });
      }
    });
    
    // 连续登陆里程碑奖励
    var streakRewards = GameData.signInStreakRewards || [];
    var streakClaimed = world.signInStreakClaimed || [];
    var streakBonus = null;
    for (var i = 0; i < streakRewards.length; i++) {
      var sr = streakRewards[i];
      if (world.signInDays >= sr.days && streakClaimed.indexOf(sr.days) === -1) {
        streakBonus = sr;
        streakClaimed.push(sr.days);
        world.signInStreakClaimed = streakClaimed;
        sr.rewards.forEach(function(r) {
          if (r.itemId === 'silver') player.silver += r.count;
          else if (r.itemId === 'potential') player.potential += r.count;
          else if (r.itemId === 'gold') player.gold += r.count;
          else if (r.itemId === 'title_senior' && !(player.titles || []).includes('title_senior')) { if (!player.titles) player.titles = []; player.titles.push('title_senior'); }
          else {
            var ex = player.inventory.find(function(inv) { return inv.id === r.itemId; });
            if (ex) ex.count += r.count;
            else player.inventory.push({ id: r.itemId, count: r.count });
          }
        });
        break;
      }
    }
    engine.setState('world', world);
    engine.setState('player', player);
    var streakMsg = streakBonus ? ' 🎁' + streakBonus.name + '奖励已发放！' : '';
    ToastManager.show(`签到成功！连续${world.signInDays}天${streakMsg}`, 4000);
    ui.renderPage('system');
  },

  // ========== 签到日历渲染 ==========
  renderSignInCalendar(engine) {
    const world = engine.getState('world');
    const signInDays = world.signInDays || 0;
    const rewards = GameData.signInRewards || [];
    let html = '';
    for (let i = 0; i < 7; i++) {
      const day = i + 1;
      const isSigned = day <= signInDays;
      const reward = rewards[i];
      let rewardText = '';
      if (reward) {
        rewardText = reward.rewards.map(r => {
          if (r.itemId === 'silver') return `💰${r.count}`;
          if (r.itemId === 'gold') return `🔶${r.count}`;
          if (r.itemId === 'potential') return `📚${r.count}`;
          // 解析物品名（缩略显示）
          var itemName = (GameData.items || []).find(function(it) { return it.id === r.itemId; })?.name || r.itemId;
          // 名字超过4字截断
          if (itemName.length > 4) itemName = itemName.slice(0, 3) + '…';
          return itemName + '×' + (r.count || 1);
        }).join(' ');
      }
html += `
  <div style="text-align:center; padding:5px; background:${isSigned ? '#e0e0e0' : '#ffffff'}; border:1px solid #000; border-radius:0; width:12%;">
    <div style="color:#000;">第${day}天</div>
    <div style="font-size:20px;">${isSigned ? '✅' : '⬜'}</div>
    <div style="font-size:10px; color:#333;">${rewardText}</div>
  </div>
`;
    }
    return html;
  },

  // ========== 成长基金渲染 ==========
renderGrowthFunds(engine, ui) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const funds = GameData.growthFunds || [];
    if (!world.purchasedFunds) world.purchasedFunds = {};
    if (!world.claimedFundRewards) world.claimedFundRewards = {};

    // 获取基础内功等级
    const internalSkill = player.skills.find(s => s.id === 'basic_internal');
    const internalLevel = internalSkill ? internalSkill.level : 0;
    
    let html = '';
    funds.forEach(fund => {
      const purchased = world.purchasedFunds[fund.id] || false;
      const canPurchase = !purchased && player.gold >= fund.price;
      html += `
        <div class="list-item" style="flex-direction:column; align-items:flex-start;">
          <div style="display:flex; justify-content:space-between; width:100%;">
            <strong>${fund.name}</strong>
            <span>${fund.price} 金条</span>
          </div>
          <div style="font-size:12px; color:#aaa;">总返还 ${fund.totalReturn} 金条（根据基础内功等级）</div>
      `;
      
      if (purchased) {
        const claimed = world.claimedFundRewards[fund.id] || [];
        html += `<div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:5px;">`;
        fund.milestones.forEach((milestone, idx) => {
          const reached = internalLevel >= milestone;   // ← 改用基础内功等级
          const isClaimed = claimed[idx] || false;
          const canClaim = reached && !isClaimed;
          const reward = Math.floor(fund.totalReturn / fund.milestones.length);
          html += `<button class="btn-small fund-claim-btn" data-fund-id="${fund.id}" data-idx="${idx}" ${canClaim ? '' : 'disabled'}>内功Lv.${milestone} ${reward}金</button>`;
        });
        html += `</div>`;
      } else {
        html += `<button class="btn-small fund-buy-btn" data-fund-id="${fund.id}" ${canPurchase ? '' : 'disabled'}>购买</button>`;
      }
      
      html += `</div>`;
    });
    return html || '<div>暂无基金可购买</div>';
  },

  // ========== 基金购买 ==========
  buyFund(engine, ui, fundId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const fund = GameData.growthFunds.find(f => f.id === fundId);
    if (!fund) return;
    if (!world.purchasedFunds) world.purchasedFunds = {};
    if (world.purchasedFunds[fundId]) { ToastManager.show('已购买过该基金'); return; }
    if (player.gold < fund.price) { ToastManager.show('金条不足'); return; }
    
    player.gold -= fund.price;
    world.purchasedFunds[fundId] = true;
    
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show(`购买成功！`);
    ui.renderPage('system');
    ui.updateHeaderBar();
  },

  // ========== 基金领取 ==========
claimFundReward(engine, ui, fundId, idx) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const fund = GameData.growthFunds.find(f => f.id === fundId);
    if (!fund) return;
    if (!world.purchasedFunds[fundId]) { ToastManager.show('未购买该基金'); return; }
    
    // 获取基础内功等级
    const internalSkill = player.skills.find(s => s.id === 'basic_internal');
    const internalLevel = internalSkill ? internalSkill.level : 0;

    const milestone = fund.milestones[idx];
    if (internalLevel < milestone) { ToastManager.show('基础内功等级未达标'); return; }   // ← 改用基础内功等级
    
    if (!world.claimedFundRewards) world.claimedFundRewards = {};
    if (!world.claimedFundRewards[fundId]) world.claimedFundRewards[fundId] = [];
    if (world.claimedFundRewards[fundId][idx]) { ToastManager.show('已领取'); return; }
    
    world.claimedFundRewards[fundId][idx] = true;
    const reward = Math.floor(fund.totalReturn / fund.milestones.length);
    player.gold += reward;
    
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show(`领取 ${reward} 金条！`);
    ui.renderPage('system');
    ui.updateHeaderBar();
  },


  // ========== 隐藏成就展示 ==========
  showAchievementsModal(engine, ui) {
    const player = engine.getState('player');
    const allSecrets = Object.keys(GameData.textPools?.secretAchievement || {});
    
    let html = `<div style="max-height:300px; overflow-y:auto;">`;
    allSecrets.forEach(sid => {
      const unlocked = player.unlockedAchievements?.includes(sid);
      html += `
        <div class="list-item">
          <span>${unlocked ? '✅' : '❓'} ${unlocked ? GameData.textPools.secretAchievement[sid] : '？？？'}</span>
        </div>
      `;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="achievement-close">关闭</button></div>`;
    ModalManager.show(html, '隐藏成就');
    document.getElementById('achievement-close').addEventListener('click', () => ModalManager.hide());
  },

// ========== 排行榜 ==========
  showLeaderboardModal(engine, ui) {
    var html = '<div style="text-align:center; padding:20px; line-height:2;">'
      + '<p>🏆 江湖排行榜</p>'
      + '<p style="color:#aaa;">单机版暂不支持在线排行</p>'
      + '<p style="font-size:13px;">你的最高伤害：' + ((engine.getState('player') || {}).maxSingleDamage || 0) + '</p>'
      + '</div><div class="modal-buttons"><button class="btn" id="leaderboard-close">关闭</button></div>';
    ModalManager.show(html, '排行榜');
    document.getElementById('leaderboard-close').addEventListener('click', function() { ModalManager.hide(); });
  },

  // ========== 无名笔记 ==========
  claimNotebookExp(engine, ui) {
    var player = engine.getState('player');
    var world = engine.getState('world');
    if (!world.notebookDaysRemaining || world.notebookDaysRemaining <= 0) { ToastManager.show('无名笔记已领悟完毕'); return; }
    var gain = Math.floor((world.notebookExpRemaining || 0) / (world.notebookDaysRemaining || 1));
    player.exp += gain;
    world.notebookExpRemaining -= gain;
    world.notebookDaysRemaining--;
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show('领悟无名笔记，获得经验 ' + gain);
  },

  accelerateNotebook(engine, ui) {
    var player = engine.getState('player');
    var world = engine.getState('world');
    if (!world.notebookDaysRemaining || world.notebookDaysRemaining <= 0) { ToastManager.show('无名笔记已领悟完毕'); return; }
    if ((player.gold || 0) < 2) { ToastManager.show('需要金锭×2'); return; }
    player.gold -= 2;
    world.notebookDaysRemaining = Math.max(0, world.notebookDaysRemaining - 1);
    var gain = Math.floor((world.notebookExpRemaining || 0) / Math.max(1, world.notebookDaysRemaining));
    player.exp += gain;
    world.notebookExpRemaining -= gain;
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show('加速领悟！获得经验 ' + gain);
  },

// ========== 黑风寨刷新定时器 ==========
  initHeifengTimer() {
    var heifengTimer = setInterval(() => {
      const now = new Date();
      const hour = now.getHours();
      const minute = now.getMinutes();
      
      if ((hour === 12 || hour === 20) && minute === 0) {
        const world = GameEngine.getState('world');
        if (!world.bossHeifeng) world.bossHeifeng = { alive: true, dailyChallenges: 0 };
        world.bossHeifeng.alive = true;
        world.bossHeifeng.dailyChallenges = 0;
        GameEngine.setState('world', world);
        GameEngine.addLog('黑风寨大当家出现了！');
        ToastManager.show('黑风寨大当家已刷新！');
      }
    }, 60 * 1000);
    window._gameIntervals = window._gameIntervals || [];
    window._gameIntervals.push(heifengTimer);
  }
};