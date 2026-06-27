// js/ui/pages/SocialPage.js
// NPC 好感与赠礼

const SocialPage = {
  selectedNpcId: null,

  INTERACTION_LABELS: {
    talk: '交谈',
    spar: '切磋',
    shop: '交易',
    beg: '施舍',
    gamble: '赌博',
    quest: '任务',
    daily_quest: '日常',
    learn_basic: '基础武学',
    learn_qimei: '七妹拳',
    learn_literacy: '读书识字',
    learn_pojie: '破戒刀法',
    learn_wuhu: '五虎断门刀',
    learn_liuhe: '六合枪',
    learn_xiaoli: '小李飞刀',
    learn_qishang: '七伤拳',
    heal_quest: '疗伤',
    wine_quest: '饮酒',
    weapon_choice: '选择兵器',
    enhance: '强化',
    forge: '打造',
    sect_leader: '门派',
    learn_dagou: '打狗棒法',
    learn_qinglian: '青莲剑法',
    learn_tianluo: '天罗地网',
    learn_sword1: '剑宗入门',
    learn_sword2: '剑宗进阶',
    learn_taiji_internal: '太极内功',
    learn_yanxing: '雁行步法',
    learn_fist1: '拳宗入门',
    learn_fist2: '拳宗进阶',
    learn_yiwei: '一苇渡江',
    learn_blade1: '刀宗入门',
    learn_blade2: '刀宗进阶',
    learn_spear1: '枪宗入门',
    learn_spear2: '枪宗进阶',
    learn_staff1: '棍宗入门',
    learn_staff2: '棍宗进阶',
    learn_dart1: '暗器入门',
    learn_dart2: '暗器进阶',
    learn_xiaoyaosword: '逍遥剑法',
    learn_xiaoyaolightfoot: '逍遥游',
    learn_beiming: '北冥神功',
    learn_dugu: '独孤九剑',
    learn_lingbo: '凌波微步',
    learn_liuxingsword: '流星剑法',
    learn_feidie: '飞蝶步',
    learn_liuxingfist: '流星拳',
    learn_jingangchu: '金刚杵',
    learn_longxiang: '龙象功',
    learn_hanbing: '寒冰掌',
    learn_baji: '八极枪',
    learn_xuezhan: '血战枪',
    learn_liaoyuan: '燎原枪',
    learn_bagua_spear: '八卦枪',
    learn_tiangang: '天罡内功',
    learn_shengsi: '生死符',
    learn_yanwang: '阎王令',
    learn_yidao: '一刀流',
    learn_caoshangfei: '草上飞',
    learn_taxue: '踏雪无痕',
    learn_bingxin: '冰心诀',
    learn_shenxing: '神行步',
    learn_shixue: '嗜血刀法',
    learn_xueying: '血影步',
    learn_jiuyang: '九阳功',
    learn_babu: '八步赶蝉',
    learn_sihai: '四海枪',
    learn_yijin: '易筋经',
    learn_tiyun: '梯云纵',
    gift: '赠礼',
  },

  getNpcFavor(engine, npcId) {
    const world = engine.getState('world');
    const npc = GameData.npcs.find(n => n.id === npcId);
    const favors = world.npcFavors || {};
    const initial = npc?.initialFavor || 0;
    return favors[npcId] !== undefined ? favors[npcId] : initial;
  },

  getNpcById(npcId) {
    return GameData.npcs.find(n => n.id === npcId);
  },

  getMapName(mapId) {
    return GameData.maps?.find(m => m.id === mapId)?.name || mapId || '未知地点';
  },

  getFactionLabel(faction) {
    const map = { good: '正派', neutral: '中立', evil: '邪派' };
    return map[faction] || faction || '未知';
  },

  getNpcInteractionLabels(npc) {
    return (npc.interactions || []).map(interaction => this.INTERACTION_LABELS[interaction] || ('功能：'+interaction));
  },

  getNpcDetailHtml(engine, ui, npc) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const favor = this.getNpcFavor(engine, npc.id);
    const favorName = this.getFavorLevelName(favor);
    const milestoneCount = this.getAvailableMilestones(engine, npc.id).length;
    const interactionLabels = this.getNpcInteractionLabels(npc);
    const spouse = player.spouse === npc.id;
    const marriageCandidates = ['tong_xiangyu', 'xiao_longnv', 'yan_xiaoqi', 'li_bai', 'qi_jiguang'];
    const canMarry = marriageCandidates.includes(npc.id) && !player.spouse && favor >= 1000;
    const hasShop = (npc.interactions || []).includes('shop');
    const hasTalk = (npc.interactions || []).length > 0;

    const nextMilestone = SocialData.getMilestonesForNpc(npc.id).find(m => favor < m.threshold);
    const progressValue = nextMilestone ? Math.min(100, Math.floor((favor / nextMilestone.threshold) * 100)) : 100;
    const progressLabel = nextMilestone ? `距离下一阶段 ${nextMilestone.threshold - favor} 好感` : '已达到最高好感阶段';

    return `
      <div class="npc-detail-grid">
        <div class="list-item" style="flex-direction:column; align-items:flex-start; gap:10px;">
          <div style="display:flex; justify-content:space-between; gap:12px; width:100%; align-items:center;">
            <div>
              <div class="list-item-title">${npc.name}${player.masterId === npc.id ? ' <span style=\"color:#c8960c;\">【师父】</span>' : ''}</div>
              <div class="list-item-desc">${npc.map ? this.getMapName(npc.map) : '未知地点'} · ${this.getFactionLabel(npc.faction)} · 年龄 ${(world.npcAges && world.npcAges[npc.id]) || '?'} 岁</div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700; color:#3d2b18;">好感 ${favor}</div>
              <div class="list-item-desc">${favorName}</div>
            </div>
          </div>
          <div style="width:100%;">
            <div class="progress-bar"><div class="progress-fill" style="width:${progressValue}%;"></div></div>
            <div class="list-item-desc" style="margin-top:6px;">${progressLabel}</div>
          </div>
          <div>
            <strong>交互功能：</strong>
            ${interactionLabels.length > 0
              ? interactionLabels.map(label => `<span class="npc-detail-tag">${label}</span>`).join('')
              : '<span class="npc-detail-tag">暂无</span>'}
          </div>
          <div>
            <strong>当前状态：</strong>
            <span class="npc-detail-tag">${spouse ? '当前伴侣' : player.spouse ? '已婚他人' : '可交往'}</span>
            ${milestoneCount > 0 ? `<span class="npc-detail-tag">可领取 ${milestoneCount} 项奖励</span>` : ''}
          </div>
          <div class="social-action-bar">
            ${hasTalk ? `<button class="btn btn-small social-action-btn" data-action="talk" data-npc="${npc.id}">查看功能</button>` : ''}
            <button class="btn btn-small social-action-btn" data-action="gift" data-npc="${npc.id}">赠礼</button>
            <button class="btn btn-small social-action-btn" data-action="milestone" data-npc="${npc.id}" ${milestoneCount === 0 ? 'disabled' : ''}>领取奖励</button>
            ${hasShop ? `<button class="btn btn-small social-action-btn" data-action="shop" data-npc="${npc.id}">商店</button>` : ''}
            ${canMarry ? `<button class="btn btn-primary btn-small social-action-btn" data-action="marry" data-npc="${npc.id}">求婚</button>` : ''}
          </div>
        </div>
      </div>`;
  },

  render(engine, ui) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const npcs = GameData.npcs || [];
    if (!this.selectedNpcId && npcs.length > 0) {
      this.selectedNpcId = npcs[0].id;
    }

    const listHtml = npcs.map(npc => {
      // 【P14】跳过已死亡 NPC
      var deadIds = world.deadNpcIds || [];
      if (deadIds.indexOf(npc.id) !== -1) return '';
      const favor = this.getNpcFavor(engine, npc.id);
      const favorName = this.getFavorLevelName(favor);
      const available = this.getAvailableMilestones(engine, npc.id).length;
      const isSelected = this.selectedNpcId === npc.id;
      return `
        <div class="list-item social-npc-row${isSelected ? ' active' : ''}" data-npc="${npc.id}" style="cursor:pointer;">
          <div>
            <div class="list-item-title">${npc.name}</div>
            <div class="list-item-desc">${this.getFactionLabel(npc.faction)} · ${favorName}</div>
            <div class="list-item-desc">好感 ${favor}${available ? ' · ✨ 可领奖' : ''}</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
            <button class="btn-small social-gift-btn" data-npc="${npc.id}">赠礼</button>
            <button class="btn-small social-milestone-btn" data-npc="${npc.id}">奖励</button>
          </div>
        </div>`;
    }).join('');

    const selectedNpc = this.getNpcById(this.selectedNpcId);
    const detailHtml = selectedNpc ? this.getNpcDetailHtml(engine, ui, selectedNpc) : '<div style="color:#aaa;">请选择一位 NPC 查看详细关系。</div>';

    const html = `
      <div class="panel-card social-page-grid">
        <div>
          <div class="panel-title">社交名录</div>
          <div style="margin-bottom:12px; color:#ccc;">当前银两：${window.Utils.formatNumber(player.silver || 0)}。点击角色查看关系详情，或直接进行赠礼、领取回报。</div>
          <div class="social-npc-list">${listHtml || '<div style="color:#aaa;">暂无社交对象。</div>'}</div>
        </div>
        <div>
          <div class="panel-title">关系面板</div>
          ${detailHtml}
        </div>
      </div>
    `;

    setTimeout(() => { this.bindEvents(engine, ui); }, 0);
    return html;
  },

  bindEvents(engine, ui) {
    document.querySelectorAll('.social-npc-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        // 保存 NPC 列表滚动位置
        var npcList = document.querySelector('.social-npc-list');
        var savedScroll = npcList ? npcList.scrollTop : 0;
        this.selectedNpcId = e.currentTarget.dataset.npc;
        ui.renderPage('social');
        // 恢复滚动位置
        setTimeout(function() {
          var newList = document.querySelector('.social-npc-list');
          if (newList) newList.scrollTop = savedScroll;
        }, 50);
      });
    });

    document.querySelectorAll('.social-gift-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showGiftModal(engine, ui, e.currentTarget.dataset.npc);
      });
    });

    document.querySelectorAll('.social-milestone-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showMilestoneModal(engine, ui, e.currentTarget.dataset.npc);
      });
    });

    document.querySelectorAll('.social-action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const npcId = e.currentTarget.dataset.npc;
        const action = e.currentTarget.dataset.action;
        if (action === 'talk') {
          ui.showNpcTalkModal(npcId);
          return;
        }
        if (action === 'gift') {
          this.showGiftModal(engine, ui, npcId);
          return;
        }
        if (action === 'milestone') {
          this.showMilestoneModal(engine, ui, npcId);
          return;
        }
        if (action === 'shop') {
          ui.showShopModal(npcId);
          return;
        }
        if (action === 'marry') {
          this.marry(engine, ui, npcId);
          return;
        }
      });
    });
  },

  setNpcFavor(engine, npcId, value) {
    const world = engine.getState('world');
    if (!world.npcFavors) world.npcFavors = {};
    world.npcFavors[npcId] = Math.min(9999, Math.max(0, value));  // F14：好感度上限保护
    engine.setState('world.npcFavors', world.npcFavors);
  },

  addNpcFavor(engine, npcId, delta) {
    const current = this.getNpcFavor(engine, npcId);
    this.setNpcFavor(engine, npcId, current + delta);
    return current + delta;
  },

  getFavorLevelName(favor) {
    const levels = GameData.favorLevels || [];
    const level = levels.find(l => favor >= l.min && (l.max === -1 || favor <= l.max));
    return level?.name || '萍水相逢';
  },

  _getItemMeta(itemId, invItem) {
    if (invItem?._equipData?.name) {
      return {
        id: itemId,
        name: invItem._equipData.name,
        type: invItem._equipData.type || 'equip',
        quality: invItem._equipData.quality || 'white'
      };
    }
    return GameData.items.find(i => i.id === itemId)
      || GameData.equipmentBase?.find(i => i.id === itemId)
      || { id: itemId, name: itemId, type: 'material', quality: 'white' };
  },

  _matchGiftPreference(npc, itemId, itemMeta) {
    const gifts = npc.gifts || { like: [], hate: [] };
    const type = itemMeta.type || 'material';

    if (gifts.like.includes(itemId)) return 'like';
    if (gifts.hate.includes(itemId)) return 'hate';

    const likeMatch = gifts.like.some(pref => {
      if (pref === itemId) return true;
      if (pref === type) return true;
      if (pref === 'weapon' && type === 'weapon') return true;
      if (pref === 'fish' && type === 'fish') return true;
      if (pref === 'food' && type === 'food') return true;
      if (pref === 'book' && (type === 'book' || itemId.includes('book'))) return true;
      if (pref === 'skill_book' && itemId.includes('book')) return true;
      if (pref === 'mat_silk' && itemId.includes('silk')) return true;
      return false;
    });
    if (likeMatch) return 'like';

    const hateMatch = gifts.hate.some(pref => pref === itemId || pref === type);
    if (hateMatch) return 'hate';

    return 'neutral';
  },

  _calcFavorGain(preference, count, itemMeta) {
    const qualityBonus = { white: 0, green: 2, blue: 4, purple: 8, orange: 12, red: 16 };
    const qBonus = qualityBonus[itemMeta.quality] || 0;
    if (preference === 'like') return count * (15 + qBonus);
    if (preference === 'hate') return count * -10;
    return count * (5 + Math.floor(qBonus / 2));
  },

  showGiftModal(engine, ui, npcId) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    // F10：保存赠礼列表滚动位置
    var savedScroll = 0;
    var oldContainer = document.querySelector('#modal-container div[style*="max-height:280px"]');
    if (oldContainer) savedScroll = oldContainer.scrollTop;

    const player = engine.getState('player');
    const favor = this.getNpcFavor(engine, npcId);
    const favorName = this.getFavorLevelName(favor);
    const inventory = player.inventory || [];

    const giftable = inventory.filter(item => {
      if (!item.count || item.count < 1) return false;
      const meta = this._getItemMeta(item.id, item);
      if (['ticket', 'shard'].includes(meta.type)) return false;
      return true;
    });

    let listHtml = '';
    if (giftable.length === 0) {
      listHtml = '<p style="color:#aaa;">背包里没有可赠送的物品。</p>';
    } else {
      giftable.forEach(item => {
        const meta = this._getItemMeta(item.id, item);
        const pref = this._matchGiftPreference(npc, item.id, meta);
        const prefLabel = pref === 'like' ? '❤️ 喜欢' : pref === 'hate' ? '💢 厌恶' : '😐 一般';
        const gain = this._calcFavorGain(pref, 1, meta);
        const gainText = gain > 0 ? `+${gain}` : String(gain);
        listHtml += `
          <div class="list-item">
            <div>
              <div class="list-item-title">${meta.name} ×${item.count}</div>
              <div class="list-item-desc">${prefLabel} · 好感 ${gainText}</div>
            </div>
            <button class="btn-small gift-item-btn" data-npc="${npcId}" data-item="${item.id}">赠送</button>
          </div>`;
      });
    }

    const silverHtml = `
      <div class="list-item">
        <div>
          <div class="list-item-title">银两 ×${window.Utils.formatNumber(player.silver || 0)}</div>
          <div class="list-item-desc">赠送 100 银两 · 好感 +8</div>
        </div>
        <button class="btn-small gift-silver-btn" data-npc="${npcId}" ${player.silver < 100 ? 'disabled' : ''}>赠银</button>
      </div>`;

    const content = `
      <p>当前好感：<strong>${favor}</strong>（${favorName}）</p>
      ${this.getAvailableMilestones(engine, npcId).length > 0
        ? '<p style="color:#c8960c;">✨ 有可领取的好感回报！</p>' : ''}
      <div style="max-height:280px;overflow-y:auto;margin-top:10px;">
        ${silverHtml}
        ${listHtml}
      </div>
      <div class="modal-buttons"><button class="btn" id="gift-close">关闭</button></div>
    `;

    ModalManager.show(content, `赠礼 · ${npc.name}`);

    // F10：恢复赠礼列表滚动位置
    setTimeout(function() {
      var newContainer = document.querySelector('#modal-container div[style*="max-height:280px"]');
      if (newContainer && savedScroll > 0) newContainer.scrollTop = savedScroll;
    }, 50);

    document.getElementById('gift-close')?.addEventListener('click', () => ModalManager.hide());

    document.querySelectorAll('.gift-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const nId = e.target.dataset.npc;
        const itemId = e.target.dataset.item;
        this.giftItem(engine, ui, nId, itemId, 1);
        setTimeout(() => { SocialPage.showGiftModal(engine, ui, nId); }, 100);
      });
    });

    document.querySelectorAll('.gift-silver-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.giftSilver(engine, ui, e.target.dataset.npc, 100);
        setTimeout(() => { SocialPage.showGiftModal(engine, ui, e.target.dataset.npc); }, 100);
      });
    });
  },

  giftItem(engine, ui, npcId, itemId, count) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    const player = engine.getState('player');
    const invItem = player.inventory?.find(i => i.id === itemId);
    if (!invItem || invItem.count < count) {
      ToastManager.show('物品数量不足');
      return;
    }

    const meta = this._getItemMeta(itemId, invItem);
    const preference = this._matchGiftPreference(npc, itemId, meta);
    const favorGain = this._calcFavorGain(preference, count, meta);

    invItem.count -= count;
    if (invItem.count <= 0) {
      player.inventory = player.inventory.filter(i => i.id !== itemId || i.count > 0);
    }

    const newFavor = this.addNpcFavor(engine, npcId, favorGain);
    engine.setState('player', player);

    const msg = preference === 'like'
      ? `${npc.name}喜笑颜开，好感 +${favorGain}`
      : preference === 'hate'
        ? `${npc.name}皱起眉头，好感 ${favorGain}`
        : `${npc.name}收下了礼物，好感 +${favorGain}`;
    ToastManager.show(msg);
    engine.addLog(`你向${npc.name}赠送了${meta.name}，当前好感 ${newFavor}（${this.getFavorLevelName(newFavor)}）。`);
    this.checkFavorMilestones(engine, ui, npcId);
    JianghuEngine.recordEvent('npc_gift', { npc_id: npcId, npc_name: npc.name, item_name: meta.name });
    ui.updateHeaderBar();
  },

  giftSilver(engine, ui, npcId, amount) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    const player = engine.getState('player');
    if ((player.silver || 0) < amount) {
      ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足'));
      return;
    }

    player.silver -= amount;
    const favorGain = Math.floor(amount / 12);
    const newFavor = this.addNpcFavor(engine, npcId, favorGain);
    engine.setState('player', player);

    ToastManager.show(`${npc.name}收下了银两，好感 +${favorGain}`);
    engine.addLog(`你向${npc.name}赠送了 ${amount} 银两，当前好感 ${newFavor}。`);
    this.checkFavorMilestones(engine, ui, npcId);
    ui.updateHeaderBar();
  },

  getClaimedMilestones(engine, npcId) {
    const world = engine.getState('world');
    return world.npcFavorRewardsClaimed?.[npcId] || [];
  },

  getAvailableMilestones(engine, npcId) {
    const favor = this.getNpcFavor(engine, npcId);
    const milestones = SocialData.getMilestonesForNpc(npcId);
    const claimed = this.getClaimedMilestones(engine, npcId);
    return milestones.filter(m => favor >= m.threshold && !claimed.includes(m.threshold));
  },

  checkFavorMilestones(engine, ui, npcId) {
    const available = this.getAvailableMilestones(engine, npcId);
    if (available.length > 0) {
      const npc = GameData.npcs.find(n => n.id === npcId);
      ToastManager.show(`${npc?.name || '对方'}的好感达到新阶段，可领取奖励！`, 3500);
    }
  },

  _grantRewards(player, rewards) {
    if (rewards.silver) player.silver = (player.silver || 0) + rewards.silver;
    if (rewards.potential) player.potential = (player.potential || 0) + rewards.potential;
    if (rewards.gold) player.gold = (player.gold || 0) + rewards.gold;
    if (rewards.contribution) player.sectContribution = (player.sectContribution || 0) + rewards.contribution;
    if (rewards.item) {
      const count = rewards.count || 1;
      const itemData = GameData.items.find(i => i.id === rewards.item);
      const isEquip = itemData && window.Utils.isEquipType(itemData.type);
      const existing = player.inventory.find(i => i.id === rewards.item);
      if (existing && !isEquip) existing.count += count;
      else {
        const newItem = { id: rewards.item, count: count };
        if (isEquip) {
          const affixes = window.Utils.generateEquipmentAffixes(rewards.item);
          if (affixes.length) newItem.affixes = affixes;
        }
        player.inventory.push(newItem);
      }
    }
  },

  claimMilestone(engine, ui, npcId, threshold) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    const milestones = SocialData.getMilestonesForNpc(npcId);
    const milestone = milestones.find(m => m.threshold === threshold);
    if (!milestone) return;

    const favor = this.getNpcFavor(engine, npcId);
    if (favor < threshold) {
      ToastManager.show('好感不足，无法领取');
      return;
    }

    const world = engine.getState('world');
    if (!world.npcFavorRewardsClaimed) world.npcFavorRewardsClaimed = {};
    if (!world.npcFavorRewardsClaimed[npcId]) world.npcFavorRewardsClaimed[npcId] = [];
    if (world.npcFavorRewardsClaimed[npcId].includes(threshold)) {
      ToastManager.show('该奖励已领取');
      return;
    }

    const player = engine.getState('player');
    this._grantRewards(player, milestone.rewards);
    world.npcFavorRewardsClaimed[npcId].push(threshold);
    engine.setState('player', player);
    engine.setState('world.npcFavorRewardsClaimed', world.npcFavorRewardsClaimed);

    ToastManager.show(`领取「${milestone.name}」奖励成功！`);
    engine.addLog(`你与${npc?.name || '对方'}的关系达到「${milestone.name}」，获得了馈赠。`);
    ui.updateHeaderBar();
  },

  showMilestoneModal(engine, ui, npcId) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    const favor = this.getNpcFavor(engine, npcId);
    const milestones = SocialData.getMilestonesForNpc(npcId);
    const claimed = this.getClaimedMilestones(engine, npcId);

    let listHtml = '';
    milestones.forEach(m => {
      const done = claimed.includes(m.threshold);
      const unlocked = favor >= m.threshold;
      const rewardParts = [];
      if (m.rewards.silver) rewardParts.push(`银两 ${m.rewards.silver}`);
      if (m.rewards.potential) rewardParts.push(`潜能 ${m.rewards.potential}`);
      if (m.rewards.gold) rewardParts.push(`金条 ${m.rewards.gold}`);
      if (m.rewards.contribution) rewardParts.push(`贡献 ${m.rewards.contribution}`);
      if (m.rewards.item) {
        const itemName = GameData.items.find(i => i.id === m.rewards.item)?.name || m.rewards.item;
        rewardParts.push(`${itemName} ×${m.rewards.count || 1}`);
      }

      listHtml += `
        <div class="list-item">
          <div>
            <div class="list-item-title">${unlocked ? '✅' : '🔒'} ${m.name}（好感 ${m.threshold}）</div>
            <div class="list-item-desc">${m.desc || ''}</div>
            <div class="list-item-desc" style="color:#c8960c;">${rewardParts.join(' · ') || ''}</div>
          </div>
          ${unlocked && !done
            ? `<button class="btn-small claim-milestone-btn" data-npc="${npcId}" data-threshold="${m.threshold}">领取</button>`
            : `<span style="font-size:12px;color:#888;">${done ? '已领取' : '未达成'}</span>`}
        </div>`;
    });

    const content = `
      <p>当前好感：<strong>${favor}</strong>（${this.getFavorLevelName(favor)}）</p>
      <div style="max-height:300px;overflow-y:auto;margin-top:10px;">${listHtml}</div>
      <div class="modal-buttons"><button class="btn" id="milestone-close">关闭</button></div>
    `;
    ModalManager.show(content, `好感回报 · ${npc.name}`);

    document.getElementById('milestone-close')?.addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.claim-milestone-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.claimMilestone(engine, ui, e.target.dataset.npc, parseInt(e.target.dataset.threshold, 10));
        ModalManager.hide();
        this.showMilestoneModal(engine, ui, npcId);
      });
    });
  },

  marry(engine, ui, npcId) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    const player = engine.getState('player');
    if (player.spouse) {
      ToastManager.show('你已有伴侣');
      return;
    }
    if ((player.silver || 0) < 10000) {
      ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足，婚礼需要 10000 银两'));
      return;
    }

    player.spouse = npcId;
    player.spouseCareUsed = false;
    player.spouseDualUsed = false;
    player.spouseAssistUsed = false;
    player.silver -= 10000;
    engine.setState('player', player);

    ToastManager.show(`你与 ${npc.name} 喜结连理！`);
    engine.addLog(`你与 ${npc.name} 举办了婚礼，结为伴侣。`);
    ui.updateHeaderBar();
    ui.renderPage('jianghu');
  }
};
