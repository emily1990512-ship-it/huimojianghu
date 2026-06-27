// js/ui/pages/QuestPage.js
// 任务页面渲染 + 所有任务相关逻辑（接取/提交/日常/活跃度/目标）

const QuestPage = {
  activeCategory: 'all',  // 当前选中的分类：all / main / side / daily / goal

  render(engine, ui) {
    const player = engine.getState('player');
    const world = engine.getState('world');

    // 分类按钮
    const categories = [
      { id: 'all', name: '全部' },
      { id: 'main', name: '主线' },
      { id: 'side', name: '支线' },
      { id: 'daily', name: '日常' },
      { id: 'goal', name: '目标' }
    ];
    let catBtns = '';
    categories.forEach(cat => {
      const isActive = QuestPage.activeCategory === cat.id;
      catBtns += `<button class="quest-category-btn ${isActive ? 'active' : ''}" data-cat="${cat.id}">${cat.name}</button>`;
    });

    // 分类内容
    let contentHtml = '';
    switch (QuestPage.activeCategory) {
      case 'main':
        contentHtml = QuestPage._renderMainQuests(engine, ui, player, world);
        break;
      case 'side':
        contentHtml = QuestPage._renderSideQuests(engine, ui, player, world);
        break;
      case 'daily':
        contentHtml = QuestPage._renderDailyQuests(engine, ui, player, world);
        break;
      case 'goal':
        contentHtml = GoalPage.render(engine, ui);
        break;
      default:
        contentHtml = QuestPage._renderAllQuests(engine, ui, player, world);
    }

    // 活跃度面板（固定在底部）
    // 目标分类不渲染活跃度
    const activityHtml = QuestPage._renderActivityPanel(world);

    return `
      <div class="panel-card">
        <div class="panel-title">📋 江湖任务</div>
        <div class="skill-layout">
          <div class="skill-category-bar">${catBtns}</div>
          <div class="skill-list-panel">${contentHtml}</div>
        </div>
      </div>
      ${activityHtml}`;
  },

  // ========== 各分类渲染 ==========

_renderAllQuests(engine, ui, player, world) {
    const activeHtml = QuestPage._renderActiveQuests(engine, ui, player, world);
    const availableHtml = QuestPage._renderAvailableQuests(engine, ui, player, world);
    return activeHtml + availableHtml;
},

  _renderMainQuests(engine, ui, player, world) {
    const activeQuests = world.activeQuests || [];
    const completedQuests = world.completedQuests || [];
    const allQuests = GameData.quests || [];
    const mainQuests = allQuests.filter(q => q.type === 'main');
    
    let html = '';
    mainQuests.forEach(q => {
      const isActive = activeQuests.includes(q.id);
      const isCompleted = completedQuests.includes(q.id);
      const isAvailable = !isActive && !isCompleted && (!q.prevQuest || completedQuests.includes(q.prevQuest)) && player.level >= (q.levelReq || 0);
      
      if (isActive) {
        html += QuestPage._renderActiveQuestItem(engine, world, q);
      } else if (isAvailable) {
        html += QuestPage._renderAvailableQuestItem(q);
      } else if (isCompleted) {
        html += `<div class="list-item" style="opacity:0.5;"><span>✅ ${q.name}（已完成）</span></div>`;
      }
    });
    return html || '<div style="padding:20px; text-align:center; color:#aaa;">暂无主线任务</div>';
  },

  _renderSideQuests(engine, ui, player, world) {
    const activeQuests = world.activeQuests || [];
    const completedQuests = world.completedQuests || [];
    const allQuests = GameData.quests || [];
    const sideQuests = allQuests.filter(q => q.type === 'side');
    
    let html = '';
    sideQuests.forEach(q => {
      const isActive = activeQuests.includes(q.id);
      const isCompleted = completedQuests.includes(q.id);
      const isAvailable = !isActive && !isCompleted && (!q.prevQuest || completedQuests.includes(q.prevQuest)) && player.level >= (q.levelReq || 0);
      
      if (isActive) {
        html += QuestPage._renderActiveQuestItem(engine, world, q);
      } else if (isAvailable) {
        html += QuestPage._renderAvailableQuestItem(q);
      }
    });
    return html || '<div style="padding:20px; text-align:center; color:#aaa;">暂无支线任务</div>';
  },

  _renderActiveQuests(engine, ui, player, world) {
    const activeQuests = world.activeQuests || [];
    const questProgress = world.questProgress || {};
    if (activeQuests.length === 0) return '<div style="padding:10px; color:#aaa;">暂无进行中的任务</div>';
    
    let html = '<div style="margin-bottom:10px;"><strong>📌 进行中</strong></div>';
    activeQuests.forEach(qId => {
      const quest = GameData.quests.find(q => q.id === qId);
      if (!quest) return;
      html += QuestPage._renderActiveQuestItem(engine, world, quest);
    });
    return html;
  },

  _renderActiveQuestItem(engine, world, quest) {
    const progress = world.questProgress?.[quest.id] || {};
    let objectivesHtml = '';
    quest.objectives.forEach(obj => {
      const key = QuestPage._getProgressKey(obj);
      const current = progress[key] || 0;
      const required = obj.count || obj.damage || 1;
      const done = current >= required;
      objectivesHtml += `<div style="font-size:12px;">${done ? '☑' : '☐'} ${obj.desc} (${current}/${required})</div>`;
    });
    const allDone = quest.objectives.every(obj => {
      const key = QuestPage._getProgressKey(obj);
      return (progress[key] || 0) >= (obj.count || obj.damage || 1);
    });
    const tracked = world.trackedQuestId === quest.id;
    return `
      <div class="list-item" style="flex-direction:column; align-items:flex-start;">
        <div style="display:flex; justify-content:space-between; width:100%;">
          <strong>${tracked ? '📍' : ''}${quest.name}</strong>
          <span style="font-size:12px;">${quest.type === 'main' ? '主线' : '支线'}</span>
        </div>
        ${objectivesHtml}
      <div style="margin-top:6px; display:flex; gap:5px;">
        <button class="btn-small quest-detail-btn" data-quest-id="${quest.id}">详情</button>
        ${allDone ? `<button class="btn-small quest-submit-btn" data-quest-id="${quest.id}" style="background:#c8960c; color:#fff;">提交任务</button>` : ''}
      </div>
      </div>`;
  },

  _renderAvailableQuests(engine, ui, player, world) {
    const activeQuests = world.activeQuests || [];
    const completedQuests = world.completedQuests || [];
    const allQuests = GameData.quests || [];
    
    const available = allQuests.filter(q => {
      if (q.type !== 'side') return false;
      if (player.level < (q.levelReq || 0)) return false;
      if (activeQuests.includes(q.id) || completedQuests.includes(q.id)) return false;
      if (q.prevQuest && !completedQuests.includes(q.prevQuest)) return false;
      return true;
    });
    
    if (available.length === 0) return '';
    
    let html = '<div style="margin:10px 0;"><strong>📋 可接任务</strong></div>';
    available.forEach(q => {
      html += QuestPage._renderAvailableQuestItem(q);
    });
    return html;
  },

  _renderAvailableQuestItem(quest) {
    return `
      <div class="list-item">
        <div>
          <div class="list-item-title">${quest.name}</div>
<div class="list-item-desc">${quest.type === 'main' ? '主线' : '支线'} | 等级 Lv.${quest.levelReq}</div>
        </div>
        <button class="btn-small quest-detail-btn" data-quest-id="${quest.id}">详情</button>
      </div>`;
  },

  _renderDailyQuests(engine, ui, player, world) {
    const dailyQuests = world.dailyQuests || [];
    const questProgress = world.questProgress || {};
    if (dailyQuests.length === 0) return '<div style="padding:20px; text-align:center; color:#aaa;">暂无日常任务</div>';
    
    let html = '';
    dailyQuests.forEach(dq => {
      const progress = questProgress[`daily_${dq.id}`] || 0;
      const completed = progress >= dq.count;
      html += `
        <div class="list-item">
          <div>
            <span>${dq.name}</span>
            <span style="color:#aaa;"> (${progress}/${dq.count})</span>
            ${completed ? '<span style="color:#6bff6b;"> [可领取]</span>' : ''}
          </div>
          <button class="btn-small quest-detail-btn" data-quest-id="daily_${dq.id}">详情</button>
        </div>`;
    });
    return html;
  },

_renderActivityPanel(world) {
    const chests = GameData.activityChests || [];
    const claimed = world.activityChestsClaimed || [false, false, false, false];
    const activity = world.dailyActivity || 0;
    let btnsHtml = '';
    chests.forEach((chest, idx) => {
      const canClaim = activity >= chest.points && !claimed[idx];
      btnsHtml += `<button class="btn-small activity-chest-btn" data-idx="${idx}" ${canClaim ? '' : 'disabled'}>${chest.points}活跃宝箱</button>`;
    });
    return `
      <div class="panel-card">
        <div class="panel-title">🎁 活跃度</div>
        <div>今日活跃度：${activity}/100</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${activity}%;"></div></div>
        <div style="display:flex; gap:6px; margin-top:10px; flex-wrap:wrap;">${btnsHtml}</div>
      </div>`;
  },

  // ========== 以下保留原有函数不变 ==========
  _getProgressKey(obj) {
    if (obj.type === 'kill') return `kill_${obj.target}`;
    if (obj.type === 'boss_damage') return `boss_damage_${obj.target}`;
    if (obj.type === 'collect') return `collect_${obj.item}`;
    if (obj.type === 'equip_slot') return `equip_${obj.slot}`;
    if (obj.type === 'reforge_item') return `reforge_${obj.itemId}`;
    if (obj.type === 'check_equip_quality') return `check_equip_${obj.quality}`;
    if (obj.type === 'reforge_quality') return `reforge_quality`;
    if (obj.type === 'skill_level') return `skill_level_any`;
    if (obj.type === 'learn_ultimate_skill') return `ultimate_skill`;
    if (obj.type === 'ultimate_skill_level') return `ultimate_level`;
    if (obj.type === 'check_set_equip') return `set_equip`;
    if (obj.type === 'multi_skill_level') return `multi_skill`;
    if (obj.type === 'reach_level') return `reach_level`;
    if (obj.type === 'talk') return `talk_${obj.target}`;
    if (obj.type === 'perform_reborn') return `reborn`;
    if (obj.type === 'activate_eye') return `activate_eye_` + (obj.target || '');
    if (obj.type === 'complete_sect_quest') return `complete_sect_quest`;
    if (obj.type === 'reach_internal') return `reach_internal_` + (obj.targetLevel || '');
    if (obj.type === 'npc_favor') return `npc_favor_` + (obj.target || '');
    return obj.type;
  },

  acceptQuest(engine, ui, questId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const quest = GameData.quests.find(q => q.id === questId);
    if (!quest) return;

    const questTexts = GameData.textPools?.quest?.[questId];
    const acceptText = questTexts?.accept || '你接取了任务。';
    let displayText = acceptText;
    if (quest.objectives?.[0]) {
      displayText = displayText
        .replace(/{current}/g, '0')
        .replace(/{total}/g, String(quest.objectives[0].count || quest.objectives[0].damage || 1));
    }

    const content = `
      <div style="line-height:2; padding:10px 0;">
        <p style="color:#f5c542;">${displayText}</p>
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="quest-accept-confirm">接受任务</button>
        <button class="btn" id="quest-accept-refuse">暂且不接</button>
      </div>`;
    ModalManager.show(content, `📋 ${quest.name}`);
    document.getElementById('quest-accept-confirm').addEventListener('click', () => {
      ModalManager.hide();
      QuestPage._doAcceptQuest(engine, ui, quest, questId);
      ui.renderPage('quest');
    });
    document.getElementById('quest-accept-refuse').addEventListener('click', () => {
      ModalManager.hide();
      ToastManager.show('你婉拒了任务');
      ui.renderPage('quest');
    });
  },

  _doAcceptQuest(engine, ui, quest, questId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const morality = player.morality || 0;
    const moralityRanges = GameData.moralityRanges || [];
    const currentRange = moralityRanges.find(r => morality >= r.min && morality <= r.max);
    if (quest.type === 'side') {
      if (quest.faction === 'good' && currentRange?.goodReject) { ToastManager.show('你的恶名昭著，无法接取正派任务'); return; }
      if (quest.faction === 'evil' && currentRange?.evilReject) { ToastManager.show('你侠名远扬，不屑与邪派为伍'); return; }
      const firstObj = quest.objectives?.[0];
      if (firstObj?.type === 'talk' && firstObj.target) {
        const favor = SocialPage.getNpcFavor(engine, firstObj.target);
        if (favor < 100) { console.warn('[P01防御] 好感度不足，任务接受被阻止（应由对话筐层拦截）'); return; }
      }
    }
    if (!world.activeQuests) world.activeQuests = [];
    if (world.activeQuests.includes(questId)) return;
    world.activeQuests.push(questId);
    if (!world.questProgress) world.questProgress = {};
    world.questProgress[questId] = {};
    quest.objectives.forEach(obj => {
      const key = QuestPage._getProgressKey(obj);
      if (obj.type === 'skill_level' || obj.type === 'ultimate_skill_level' || obj.type === 'boss_damage') {
        world.questProgress[questId][key] = 0;
      }
      if (obj.type === 'equip_slot') {
        const slot = obj.slot;
        world.questProgress[questId][key] = (player.equipment && player.equipment[slot]) ? 1 : 0;
      }
    });
    engine.setState('world', world);
    ToastManager.show(`接取任务：${quest.name}`);
    engine.addLog(`接取了${quest.type === 'main' ? '主线' : '支线'}任务「${quest.name}」。`);
    ui.renderPage('quest');
  },

  completeQuest(engine, ui, questId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const quest = GameData.quests.find(q => q.id === questId);
    if (!quest) return;
    if (!world.activeQuests?.includes(questId)) return;
    const progress = world.questProgress?.[questId] || {};
    const allDone = quest.objectives.every(obj => {
      const key = QuestPage._getProgressKey(obj);
      return (progress[key] || 0) >= (obj.count || obj.damage || 1);
    });
    if (!allDone) { ToastManager.show('任务目标尚未完成'); return; }

    const questTexts = GameData.textPools?.quest?.[questId];
    const completeText = questTexts?.complete || '任务完成！';
    let displayText = completeText;
    const firstObj = quest.objectives?.[0];
    if (firstObj) {
      displayText = displayText
        .replace(/{current}/g, String(progress[QuestPage._getProgressKey(firstObj)] || '?'))
        .replace(/{total}/g, String(firstObj.count || firstObj.damage || '?'))
        .replace(/{skillName}/g, GameData.skills?.find(s => s.id === firstObj?.skillId)?.name || '武学');
    }

    const content = `
      <div style="line-height:2; padding:10px 0;">
        <p style="color:#6bff6b;">${displayText}</p>
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="quest-complete-claim">领取奖励</button>
        <button class="btn" id="quest-complete-later">稍后再说</button>
      </div>`;
    ModalManager.show(content, `✅ ${quest.name}`);
    document.getElementById('quest-complete-claim').addEventListener('click', () => {
      ModalManager.hide();
      QuestPage._doCompleteQuest(engine, ui, quest, questId);
    });
    document.getElementById('quest-complete-later').addEventListener('click', () => {
      ModalManager.hide();
      ToastManager.show('奖励暂未领取');
    });
  },

  _doCompleteQuest(engine, ui, quest, questId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    world.activeQuests = world.activeQuests.filter(id => id !== questId);
    if (!world.completedQuests) world.completedQuests = [];
    world.completedQuests.push(questId);
    // 活江湖事件记录（try-catch防止阻断任务提交）
    try { JianghuEngine.recordEvent('quest_done', { quest_id: questId, quest_name: quest.name, is_good: quest.type !== 'side' || quest.rewards?.morality > 0 }); } catch(e) { console.warn('recordEvent failed:', e); }
    // 门派任务完成进度
    if (quest.type === 'sect') {
      ui.updateQuestProgress('complete_sect_quest', '', 1);
    }
    const rewards = quest.rewards;
    // B2：任务经验转为潜能
    if (rewards.exp) { player.potential += rewards.exp; player.exp += rewards.exp; }
    if (rewards.silver) player.silver += rewards.silver;
    if (rewards.potential) player.potential += rewards.potential;
    if (rewards.gold) player.gold += rewards.gold;
    if (rewards.contribution) player.sectContribution = (player.sectContribution || 0) + rewards.contribution;
    if (rewards.item) {
      const count = rewards.count || 1;
      const itemData = GameData.items.find(i => i.id === rewards.item);
      const isEquip = itemData && window.Utils.isEquipType(itemData.type);
      const existing = player.inventory.find(i => i.id === rewards.item);
      if (existing && !isEquip) existing.count += count;
      else {
        const newItem = { id: rewards.item, count: count };
        if (isEquip) { const affixes = window.Utils.generateEquipmentAffixes(rewards.item); if (affixes.length > 0) newItem.affixes = affixes; }
        player.inventory.push(newItem);
      }
    }
    if (rewards.item2) {
      const count2 = rewards.count2 || 1;
      const itemData2 = GameData.items.find(i => i.id === rewards.item2);
      const isEquip2 = itemData2 && window.Utils.isEquipType(itemData2.type);
      const existing2 = player.inventory.find(i => i.id === rewards.item2);
      if (existing2 && !isEquip2) existing2.count += count2;
      else {
        const newItem2 = { id: rewards.item2, count: count2 };
        if (isEquip2) { const affixes2 = window.Utils.generateEquipmentAffixes(rewards.item2); if (affixes2.length > 0) newItem2.affixes = affixes2; }
        player.inventory.push(newItem2);
      }
    }
    if (rewards.skill && !player.skills.some(s => s.id === rewards.skill)) {
      player.skills.push({ id: rewards.skill, level: 1, exp: 0 });
      window.Utils.syncPlayerStats(player); // F11：任务奖励武学的属性同步
    }
    if (rewards.title) { if (!player.titles) player.titles = []; if (!player.titles.includes(rewards.title)) player.titles.push(rewards.title); }
    var updatedPlayer4 = window.Utils.checkLevelUp(player);
    window.Utils.applyMasteryLuck(updatedPlayer4);
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show(`完成任务：${quest.name}`);
    engine.addLog(`你完成了任务「${quest.name}」。`);
   // 引导：查看日常任务
   const completedCount = (world.completedQuests || []).length;
   if (completedCount === 1) {
     setTimeout(() => {
       ToastManager.show('💡 做完了任务？去顺天府找六扇门捕快，可以领取日常任务和今日目标！', 5000);
     }, 1000);
   }
    // 飞升结局特殊演出
    if (questId === 'main_055') {
      setTimeout(function() {
        ModalManager.show(
          '<div style="text-align:center; line-height:2.5; padding:20px;">'
          + '<p style="font-size:28px;">🌟</p>'
          + '<p style="font-size:24px; color:#c8960c; letter-spacing:4px;">飞升成功</p>'
          + '<p style="color:#5a4a32;">你踏上了天梯的最后一级。</p>'
          + '<p style="color:#5a4a32;">六百年来，你是第一个走到这里的人。</p>'
          + '<p style="color:#8a7a52;">顾炎武在下面喊了什么，你已经听不清了。</p>'
          + '<p style="color:#8a7a52;">扫地僧的扫帚靠在古寺的墙边，落叶终于扫完了。</p>'
          + '<p style="color:#c8960c; margin-top:20px;">——江湖路远，后会有期。</p>'
          + '<p style="color:#5a4a32; margin-top:20px;">' + player.name + ' · Lv.' + player.level + ' · ' + (player.sect||'江湖散人') + '</p>'
          + '<button class="btn btn-primary" onclick="ModalManager.hide();UIRenderer.renderPage(\'jianghu\')" style="margin-top:20px;">继续游历江湖</button>'
          + '</div>',
          '🎊 飞升'
        );
      }, 1000);
    }
    if (quest.nextQuest) QuestPage.acceptQuest(engine, ui, quest.nextQuest);
    // 教程推进：NPC对话/武器选择完成后
    if (typeof TutorialManager !== 'undefined' && TutorialManager.advanceAfterModal) {
      TutorialManager.advanceAfterModal();
    }
    ui.renderPage('quest');
  },

  updateQuestProgress(engine, ui, type, target, count = 1) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    if (!world.questProgress) world.questProgress = {};
    let activityGained = 0;
    (world.activeQuests || []).forEach(qId => {
      const quest = GameData.quests.find(q => q.id === qId);
      if (!quest) return;
      const prog = world.questProgress[qId] = world.questProgress[qId] || {};
      quest.objectives.forEach(obj => {
        if (obj.type === type || (obj.type === 'boss_damage' && type === 'boss_damage' && obj.target === target)) {
          const key = QuestPage._getProgressKey(obj);
          if (obj.type === 'boss_damage' && obj.target === target) prog[key] = (prog[key] || 0) + count;
          else if (obj.type === 'kill' && target === obj.target) prog[key] = (prog[key] || 0) + count;
          else if (obj.type === 'collect' && target === obj.item) prog[key] = (player.inventory?.find(i => i.id === target)?.count || 0);
          else if (obj.type === 'talk' && target === obj.target) prog[key] = (prog[key] || 0) + count;
          else if (obj.type === 'reach_map' && target === obj.target) prog[key] = (prog[key] || 0) + count;
          else if (obj.type === 'clear_dungeon' && type === 'clear_dungeon' && target === obj.target) prog[key] = 1;
          else if (obj.type === 'join_sect' || obj.type === 'sect_trial') { if (type === obj.type) prog[key] = 1; }
          else if (obj.type === 'equip_slot' && type === 'equip_slot') {
            const slot = obj.slot;
            prog[key] = (player.equipment && player.equipment[slot]) ? 1 : 0;
          }
          else if (obj.type === 'reforge_item' && type === 'reforge') { if (target === obj.itemId) prog[key] = (prog[key] || 0) + count; }
          else if (obj.type === 'check_equip_quality') {
            const equipment = player.equipment || {};
            let eqCount = 0;
            const qualityLevels = { white:0, green:1, blue:2, purple:3, orange:4, red:5 };
            for (const slot of Object.values(equipment)) {
              if (!slot) continue;
              const itemId = typeof slot === 'object' ? slot.id : slot;
              const eqData = GameData.equipmentBase?.find(e => e.id === itemId);
              if (eqData && qualityLevels[eqData.quality] >= qualityLevels[obj.quality]) eqCount++;
            }
            prog[key] = eqCount;
          }
          else if (obj.type === 'reforge_quality') { if (type === 'reforge_quality') prog[key] = (prog[key] || 0) + count; }
          else if (obj.type === 'skill_level' || obj.type === 'multi_skill_level') {
            if (obj.type === 'skill_level') { prog[key] = Math.max(...player.skills.map(s => s.level)); }
            else { prog[key] = player.skills.filter(s => s.level >= (obj.targetLevel || 300)).length; }
          }
          else if (obj.type === 'learn_ultimate_skill') { prog[key] = player.skills.some(s => GameData.skills.find(sd => sd.id === s.id)?.category?.includes('ultimate')) ? 1 : 0; }
          else if (obj.type === 'ultimate_skill_level') { prog[key] = Math.max(0, ...player.skills.filter(s => GameData.skills.find(sd => sd.id === s.id)?.category?.includes('ultimate')).map(s => s.level)); }
          else if (obj.type === 'check_set_equip') {
            const sets = GameData.sets || [];
            const equipped = Object.values(player.equipment).filter(s => s).map(s => typeof s === 'object' ? s.id : s);
            let maxPieces = 0;
            sets.forEach(set => { const matched = equipped.filter(id => set.pieces.includes(id)).length; if (matched > maxPieces) maxPieces = matched; });
            prog[key] = maxPieces;
          }
          else if (obj.type === 'reach_level') prog[key] = player.level;
          else if (obj.type === 'perform_reborn' && type === 'perform_reborn') prog[key] = 1;
        }
      });
    });
    (world.dailyQuests || []).forEach(dq => {
      if (dq.type === type && (dq.target === target || dq.map === target || type === 'event')) {
        const key = `daily_${dq.id}`;
        if (type === 'event' && dq.map === target) {
          world.questProgress[key] = 1;
        } else if (dq.type === type && dq.target === target) {
          world.questProgress[key] = (world.questProgress[key] || 0) + count;
        }
      }
    });
    engine.setState('world', world);
    (world.dailyQuests || []).forEach(dq => {
      const key = `daily_${dq.id}`;
      const progress = world.questProgress[key] || 0;
      const completed = world.completedDailyQuests || [];
      if (progress >= dq.count && !completed.includes(dq.id)) {
        activityGained += dq.activity || 0;
        if (!world.completedDailyQuests) world.completedDailyQuests = [];
        world.completedDailyQuests.push(dq.id);
      }
    });
    if (activityGained > 0) { world.dailyActivity = (world.dailyActivity || 0) + activityGained; engine.setState('world', world); }
    if (window.GoalManager) GoalManager.updateProgress(type, target, count);
  },

  claimDailyQuest(engine, ui, dailyId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const dailyTask = world.dailyQuests?.find(d => d.id === dailyId);
    if (!dailyTask) return;
    const progress = world.questProgress?.[`daily_${dailyId}`] || 0;
    if (progress < dailyTask.count) return;
    if (dailyTask.rewards) {
      if (dailyTask.rewards.exp) { player.potential += dailyTask.rewards.exp; player.exp += dailyTask.rewards.exp; }
      if (dailyTask.rewards.silver) player.silver += dailyTask.rewards.silver;
      if (dailyTask.rewards.potential) player.potential += dailyTask.rewards.potential;
      if (dailyTask.rewards.item) {
        const existing = player.inventory.find(i => i.id === dailyTask.rewards.item);
        if (existing) existing.count += (dailyTask.rewards.itemCount || 1);
        else player.inventory.push({ id: dailyTask.rewards.item, count: dailyTask.rewards.itemCount || 1 });
      }
      // 日常惊喜掉落：10%概率额外获得强化石
      if (Math.random() < 0.1) {
        var bonusStone = player.level < 20 ? 'enhance_stone_low' : player.level < 40 ? 'enhance_stone_mid' : 'enhance_stone_high';
        var exStone = player.inventory.find(function(i) { return i.id === bonusStone; });
        if (exStone) exStone.count++; else player.inventory.push({ id: bonusStone, count: 1 });
        ToastManager.show('🎁 意外收获：额外获得强化石×1！', 2500);
      }
    }
    world.dailyActivity = (world.dailyActivity || 0) + (dailyTask.activity || 0);
    if (!world.completedDailyQuests) world.completedDailyQuests = [];
    world.completedDailyQuests.push(dailyId);
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show(`领取日常奖励`);
    ui.renderPage('quest');
  },

  claimActivityChest(engine, ui, idx) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const chests = GameData.activityChests || [];
    if (idx >= chests.length) return;
    const chest = chests[idx];
    if (world.dailyActivity < chest.points) return;
    if (world.activityChestsClaimed?.[idx]) return;
    if (!world.activityChestsClaimed) world.activityChestsClaimed = [false,false,false,false];
    world.activityChestsClaimed[idx] = true;
    chest.rewards.forEach(r => {
      if (r.itemId === 'silver') player.silver += r.count;
      else if (r.itemId === 'potential') player.potential += r.count;
      else if (r.itemId === 'gold') player.gold += r.count;
      else {
        const existing = player.inventory.find(i => i.id === r.itemId);
        if (existing) existing.count += r.count;
        else player.inventory.push({ id: r.itemId, count: r.count });
      }
    });
    engine.setState('world', world);
    engine.setState('player', player);
    ToastManager.show(`领取${chest.name}`);
    ui.renderPage('quest');
  },

  refreshDailyQuests(engine, ui) {
    const world = engine.getState('world');
    const today = new Date().toDateString();
   // 如果 lastDailyRefresh 无效或不是今天的日期，则执行刷新
   if (typeof world.lastDailyRefresh === 'string' && world.lastDailyRefresh === today) return;
    const availableDaily = GameData.dailyTasks || [];
    const shuffled = [...availableDaily].sort(() => Math.random() - 0.5);
    world.dailyQuests = shuffled.slice(0, 5).map(t => ({ ...t, id: t.id }));
    world.dailyActivity = 0;
    world.activityChestsClaimed = [false,false,false,false];
    if (!world.dailyTaskStreak) world.dailyTaskStreak = 0;
    world.dailyTaskStreak += 1;
    AchievementManager.checkWorkerAchievement();
    world.lastDailyRefresh = today;
    const player = engine.getState('player');
    player.completedDailyQuests = [];
    if (!player.questProgress) player.questProgress = {};
    engine.setState('player', player);
    world.dailyGiftCounts = {};
    if (!world.dailyBeggarCount) world.dailyBeggarCount = 0;
    world.dailyBeggarCount = 0;

    // 检查初始装备穿戴
    const activeQuests = world.activeQuests || [];
    activeQuests.forEach(qId => {
      const quest = GameData.quests.find(q => q.id === qId);
      if (!quest) return;
      quest.objectives.forEach(obj => {
        if (obj.type === 'equip_slot') {
          const slot = obj.slot;
          if (player.equipment[slot]) {
            const prog = world.questProgress[qId] || {};
            const key = QuestPage._getProgressKey(obj);
            prog[key] = 1;
            world.questProgress[qId] = prog;
          }
        }
      });
    });

    engine.setState('world', world);
  },

  showQuestDetailModal(engine, ui, questId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const quest = GameData.quests.find(q => q.id === questId);
    if (!quest) return;
    
    const isActive = (world.activeQuests || []).includes(questId);
    const progress = (world.questProgress?.[questId]) || {};
    let objectivesHtml = '';
    quest.objectives.forEach(obj => {
      const key = QuestPage._getProgressKey(obj);
      const current = progress[key] || 0;
      const required = obj.count || obj.damage || 1;
      const completed = current >= required;
      objectivesHtml += `<div style="margin:5px 0; color:${completed ? '#6bff6b' : '#aaa'};">${completed ? '☑' : '☐'} ${obj.desc} (${current}/${required})</div>`;
    });
    let rewardsHtml = '';
    if (quest.rewards) {
      if (quest.rewards.exp) rewardsHtml += `<div>经验 +${quest.rewards.exp}</div>`;
      if (quest.rewards.silver) rewardsHtml += `<div>银两 +${quest.rewards.silver}</div>`;
      if (quest.rewards.potential) rewardsHtml += `<div>潜能 +${quest.rewards.potential}</div>`;
      if (quest.rewards.gold) rewardsHtml += `<div>金条 +${quest.rewards.gold}</div>`;
      if (quest.rewards.item) {
        const item = GameData.items.find(i => i.id === quest.rewards.item);
        if (item) rewardsHtml += `<div>获得 ${item.name} ×${quest.rewards.count || 1}</div>`;
      }
      if (quest.rewards.skill) {
        var skillName = (GameData.skills || []).find(function(s) { return s.id === quest.rewards.skill; })?.name || quest.rewards.skill;
        rewardsHtml += `<div>学会武学「${skillName}」</div>`;
      }
    }
    // 检查是否所有目标已完成
    const allDone = isActive && quest.objectives.every(obj => {
      const key = QuestPage._getProgressKey(obj);
      return (progress[key] || 0) >= (obj.count || obj.damage || 1);
    });
    const buttons = isActive
      ? (allDone
          ? `<button class="btn btn-primary" id="qdetail-submit-btn" data-quest-id="${questId}" style="background:#c8960c;">提交任务</button><button class="btn" id="qdetail-close">关闭</button>`
          : `<button class="btn btn-primary" id="qdetail-track-btn" data-quest-id="${questId}">追踪</button><button class="btn" id="qdetail-close">关闭</button>`)
      : `<button class="btn btn-primary" id="qdetail-accept-btn" data-quest-id="${questId}">接受任务</button><button class="btn" id="qdetail-close">关闭</button>`;
    const content = `
      <div style="line-height:1.8;">
        <p><strong>${quest.name}</strong> <span style="color:#aaa;">(${quest.type === 'main' ? '主线' : '支线'})</span></p>
        <hr style="border-color:#1a4a7a;">
        <p><strong>任务目标：</strong></p>${objectivesHtml}
        <hr style="border-color:#1a4a7a;">
        <p><strong>任务奖励：</strong></p>${rewardsHtml || '<div style="color:#aaa;">无</div>'}
      </div>
      <div class="modal-buttons">
        ${buttons}
      </div>`;
    ModalManager.show(content, '任务详情');
    document.getElementById('qdetail-close').addEventListener('click', () => ModalManager.hide());
    
    const trackBtn = document.getElementById('qdetail-track-btn');
    if (trackBtn) {
      trackBtn.addEventListener('click', () => {
        QuestPage.trackQuest(engine, ui, questId);
        ModalManager.hide();
        ui.renderPage('quest');
      });
    }
    
    const acceptBtn = document.getElementById('qdetail-accept-btn');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        ModalManager.hide();
        QuestPage.acceptQuest(engine, ui, questId);
      });
    }
    
    const submitBtn = document.getElementById('qdetail-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        ModalManager.hide();
        QuestPage.completeQuest(engine, ui, questId);
      });
    }
  },

  trackQuest(engine, ui, questId) {
    engine.setState('world.trackedQuestId', questId);
    ToastManager.show('追踪任务已更新');
    ui.renderPage('quest');
  }
};