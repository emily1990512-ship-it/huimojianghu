// ==================== 商店与物品管理器 ====================
const ShopManager = (function() {
  let engine = null;
  let ui = null;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  // ========== 工具函数 ==========
  function formatTime(ms) {
    if (ms <= 0) return '已离开';
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // ========== 商店系统 ==========
  function showShopModal(npcId) {
    const shop = GameData.shops.find(s => s.npcId === npcId);
    const isSectShop = shop && shop.sect;
    if (!shop) { ToastManager.show('商店暂未开放'); return; }
    const player = engine.getState('player');

  const shopNpc = GameData.npcs.find(n => n.id === npcId);
  if (shopNpc) {
    const morality = player.morality || 0;
      const moralityRanges = GameData.moralityRanges || [];
      const currentRange = moralityRanges.find(r => morality >= r.min && morality <= r.max);
    if (shopNpc.faction === 'good' && currentRange?.goodReject) {
      ToastManager.show(`${shopNpc.name}不愿与你这等恶人交易`);
      return;
    }
    if (shopNpc.faction === 'evil' && currentRange?.evilReject) {
      ToastManager.show(`${shopNpc.name}对你嗤之以鼻，将你赶了出去`);
      return;
    }
  }

    let itemsHtml = '';
    shop.items.forEach(shopItem => {
      const itemData = GameData.items.find(i => i.id === shopItem.itemId) 
              || GameData.equipmentBase?.find(i => i.id === shopItem.itemId);
      if (!itemData) return;
      const price = shopItem.price;
      const currency = shop.currency || 'silver';
      const currencyName = currency === 'silver' ? '银两' : (currency === 'gold' ? '金条' : '贡献');
      const playerCurrency = currency === 'silver' ? player.silver : (currency === 'gold' ? player.gold : (player.sectContribution || 0));
      const canAfford = playerCurrency >= price;
      itemsHtml += `
        <div class="list-item">
          <div>
            <span style="color:${ui.getQualityColor(itemData.quality)};">${itemData.name}</span>
            <div class="list-item-desc">${itemData.desc || ''}</div>
          </div>
          <div style="text-align:right;">
            <div>${price} ${currencyName}</div>
            <button class="btn-small shop-buy-btn" data-shop-id="${shop.id}" data-item-id="${itemData.id}" data-price="${price}" data-currency="${currency}" ${!canAfford ? 'disabled' : ''}>购买</button>
          </div>
        </div>
      `;
    });

    let sellHtml = `<div style="margin-top:15px;"><strong>出售物品</strong></div>`;
    const inventory = player.inventory || [];
    const sellableItems = inventory.filter(item => {
      const itemData = GameData.items.find(i => i.id === item.id);
      return itemData && (itemData.sellPrice > 0);
    });
    if (sellableItems.length === 0) {
      sellHtml += `<div>没有可出售的物品</div>`;
    } else {
      sellableItems.forEach(item => {
        const itemData = GameData.items.find(i => i.id === item.id);
        const sellPrice = itemData.sellPrice;
        sellHtml += `
          <div class="list-item">
            <div>
              <span>${itemData.name}</span>
              ${item.count > 1 ? ` ×${item.count}` : ''}
            </div>
            <div>
              <span>售价: ${sellPrice} 银两</span>
              <button class="btn-small shop-sell-btn" data-item-id="${item.id}" data-price="${sellPrice}">出售</button>
            </div>
          </div>
        `;
      });
    }

    const content = `
      <div id="shop-items-container" style="max-height:400px; overflow-y:auto;">
        <div class="panel-title">${shop.name}
          ${isSectShop ? ` <button class="btn-small" id="btn-sect-donate">捐献</button>` : ''}
        </div>
        ${itemsHtml}
        ${sellHtml}
      </div>
      <div class="modal-buttons">
        <button class="btn" id="shop-close">关闭</button>
      </div>
    `;
    ModalManager.show(content, '商店');
    document.getElementById('shop-close').addEventListener('click', ui.hideModal);
    if (isSectShop) {
      document.getElementById('btn-sect-donate').addEventListener('click', () => {
        ui.hideModal();
        showSectDonateModal(shop.sect);
      });
    }
  }

  function showSectDonateModal(sectId) {
    const player = engine.getState('player');

    let html = `
      <div style="line-height:1.8;">
        <p>当前门派：${sectId}</p>
        <p>当前贡献：${player.sectContribution || 0}</p>
        <hr style="border-color:#1a4a7a;">
        <p><strong>捐献银两</strong></p>
        <p>100 银两 = 1 贡献</p>
        <div style="display:flex; gap:10px; align-items:center; margin:10px 0;">
          <button class="btn-small" id="donate-silver-1000">捐献 1,000 银两</button>
          <button class="btn-small" id="donate-silver-10000">捐献 10,000 银两</button>
        </div>
        <hr style="border-color:#1a4a7a;">
        <p><strong>捐献材料</strong></p>
        <div id="donate-materials-list"></div>
      </div>
      <div class="modal-buttons">
        <button class="btn" id="donate-close">关闭</button>
      </div>
    `;

    ModalManager.show(html, '门派捐献');

    document.getElementById('donate-silver-1000').addEventListener('click', () => {
      if (player.silver < 1000) { ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足')); return; }
      player.silver -= 1000;
      player.sectContribution = (player.sectContribution || 0) + 10;
      engine.setState('player', player);
      ToastManager.show('捐献成功，贡献 +10');
      ui.updateHeaderBar();
      ModalManager.hide();
      showSectDonateModal(sectId);
    });

    document.getElementById('donate-silver-10000').addEventListener('click', () => {
      if (player.silver < 10000) { ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足')); return; }
      player.silver -= 10000;
      player.sectContribution = (player.sectContribution || 0) + 100;
      engine.setState('player', player);
      ToastManager.show('捐献成功，贡献 +100');
      ui.updateHeaderBar();
      ModalManager.hide();
      showSectDonateModal(sectId);
    });

    const donateConfig = GameData.sectDonate?.materials || [];
    let materialsHtml = '';
    const inventory = player.inventory || [];

    donateConfig.forEach(config => {
      const ownedItems = inventory.filter(item => {
        const itemData = GameData.items.find(i => i.id === item.id);
        return itemData && itemData.quality === config.quality && itemData.type === 'material';
      });

      ownedItems.forEach(item => {
        const itemData = GameData.items.find(i => i.id === item.id);
        materialsHtml += `
          <div class="list-item">
            <span>${itemData.name} ×${item.count}</span>
            <span>+${config.contribution} 贡献/个</span>
            <button class="btn-small donate-material-btn" data-item-id="${item.id}" data-contribution="${config.contribution}">捐献1个</button>
          </div>
        `;
      });
    });

    if (materialsHtml === '') {
      materialsHtml = '<div style="color:#aaa;">背包中没有可捐献的材料</div>';
    }

    document.getElementById('donate-materials-list').innerHTML = materialsHtml;

    document.querySelectorAll('.donate-material-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const itemId = e.target.dataset.itemId;
        const contribution = parseInt(e.target.dataset.contribution);
        const item = player.inventory.find(i => i.id === itemId);
        if (!item || item.count < 1) return;

        item.count--;
        if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== itemId);
        player.sectContribution = (player.sectContribution || 0) + contribution;
        engine.setState('player', player);
        ToastManager.show(`捐献成功，贡献 +${contribution}`);
        ModalManager.hide();
        showSectDonateModal(sectId);
      });
    });

    document.getElementById('donate-close').addEventListener('click', ui.hideModal);
  }

  function buyItem(shopId, itemId, price, currency) {
    const player = engine.getState('player');
    const shop = GameData.shops.find(s => s.id === shopId);
    if (!shop) return;

    const shopItem = shop.items.find(i => i.itemId === itemId);
    if (!shopItem) return;
    if (shopItem.limit !== -1) {
      if (!player.shopPurchases) player.shopPurchases = {};
      const key = `${shopId}_${itemId}`;
      const purchased = player.shopPurchases[key] || 0;
      if (purchased >= shopItem.limit) { ToastManager.show('已达购买上限'); return; }
    }

    let playerCurrency = 0;
    if (currency === 'silver') playerCurrency = player.silver;
    else if (currency === 'gold') playerCurrency = player.gold;
    else if (currency === 'contribution') playerCurrency = (player.sectContribution || 0);
    else if (currency === 'potential') playerCurrency = player.potential;

    if (playerCurrency < price) { ToastManager.show(window.Utils.getSystemText('insufficientSilver', '货币不足')); return; }

    if (currency === 'silver') player.silver -= price;
    else if (currency === 'gold') player.gold -= price;
    else if (currency === 'contribution') player.sectContribution -= price;
    else if (currency === 'potential') player.potential -= price;

    if (shopItem.limit !== -1) {
      if (!player.shopPurchases) player.shopPurchases = {};
      const key = `${shopId}_${itemId}`;
      player.shopPurchases[key] = (player.shopPurchases[key] || 0) + 1;
    }

    const itemData = GameData.items.find(i => i.id === shopItem.itemId) 
              || GameData.equipmentBase?.find(i => i.id === shopItem.itemId);
    const isEquipment = itemData && (itemData.type === 'weapon' || itemData.type === 'armor' || 
                        itemData.type === 'pants' || itemData.type === 'necklace' || 
                        itemData.type === 'ring' || itemData.type === 'shoes');

    const existing = player.inventory.find(i => i.id === itemId);
    if (existing && !isEquipment) {
      existing.count++;
    } else {
      const newItem = { id: itemId, count: 1 };
      if (isEquipment) {
        const instance = window.Utils.generateEquipInstance(itemId);
        if (instance) {
          newItem.id = instance.id;           // 用新的唯一ID
          newItem._equipData = instance;
          const affixes = window.Utils.generateEquipmentAffixes(itemId);
          if (affixes.length > 0) newItem.affixes = affixes;
        }
      }
      player.inventory.push(newItem);
    }

    engine.setState('player', player);
    ToastManager.show(`购买成功`);
    engine.setState('player', player);
    ui.updateQuestProgress('collect', itemId, 1);
    ui.updateHeaderBar(); // 更新货币显示
    // 不关闭，重新渲染商店界面
        const container = document.getElementById('shop-items-container');
    const scrollPos = container ? container.scrollTop : 0;
    showShopModal(shop.npcId);
    setTimeout(() => {
      const newContainer = document.getElementById('shop-items-container');
      if (newContainer) newContainer.scrollTop = scrollPos;
    }, 10);;
  }

  // ========== 洗练系统 ==========
  // 辅助：从背包或已装备栏中查找装备物品
  // 辅助：从玩家对象的背包或已装备栏中查找装备物品
  function _findEquipItem(player, itemId) {
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (item) return item;
    var eq = player.equipment || {};
    for (var slot in eq) {
      var val = eq[slot];
      if (!val) continue;
      if (typeof val === 'object' && (val.id === itemId || (val._equipData && val._equipData.id === itemId))) return val;
    }
    return null;
  }

  function showReforgeModal(itemId) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item) return;

    // 统一读取：兼容 _equipData / data / 裸装备对象三种格式
    var equipData = item._equipData || item.data || item;
    if (!equipData || !equipData.type) {
      equipData = GameData.equipmentBase?.find(function(e) { return e.id === (item.baseId || itemId); });
    }
    if (!equipData) return;

    const baseCost = GameData.reforge?.baseCost || { green: 500, blue: 1500, purple: 4000, orange: 10000, red: 25000 };
    const quality = equipData.quality || 'white';
    const costSilver = baseCost[quality] || 1000;

    const reforgeCount = item.reforgeCount || 0;
    const incrementStages = GameData.reforge?.incrementStages || [{ from:1, to:10, multiplier:1.0 }];
    let multiplier = 1.0;
    for (let stage of incrementStages) {
      if (reforgeCount >= stage.from && (stage.to === -1 || reforgeCount <= stage.to)) {
        multiplier = stage.multiplier;
        break;
      }
    }
    const finalCost = Math.floor(costSilver * multiplier);

    const affixes = item.affixes || [];
    const lockedIndices = item.lockedAffixes || [];

    let html = `
      <div style="line-height:1.8;">
        <p><strong>${equipData.name}</strong> (${quality})</p>
        <p>已洗练次数：${reforgeCount} 次</p>
        <p>本次消耗：${finalCost} 银两</p>
        <hr style="border-color:#1a4a7a;">
        <p>当前词条（点击锁定，消耗5金条）：</p>
    `;

    affixes.forEach((affix, idx) => {
      const isLocked = lockedIndices.includes(idx);
      const affixDef = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(a => a.id === affix.id) : null;
      let statName = affix.name || affix.id;
      let color = '#000';
      if (affixDef) {
        statName = affixDef.name || statName;
        const qualityColors = { white:'#8c8c8c', green:'#2d7d2d', blue:'#2d5f8c', purple:'#7d2d8c', orange:'#cc7a2d', red:'#cc3232' };
        color = qualityColors[affixDef.quality] || '#000';
      }
      html += `
  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; padding:5px; background:#ffffff; border:1px solid #000;">
    <span style="color:${color}; font-weight:bold;">${statName} +${affix.value}</span>
          <button class="btn-small lock-affix-btn" data-idx="${idx}" ${isLocked ? 'disabled' : ''}>
            ${isLocked ? '已锁定' : '锁定(5金条)'}
          </button>
        </div>
      `;
    });

    if (affixes.length === 0) {
      html += `<p style="color:#aaa;">该装备没有词条，洗练将随机生成新词条。</p>`;
    }

    html += `
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="reforge-confirm">洗练</button>
        <button class="btn" id="reforge-close">关闭</button>
      </div>
    `;

    ModalManager.show(html, '洗练装备');

    document.querySelectorAll('.lock-affix-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.idx);
      if (player.gold < 5) {
        ToastManager.show(window.Utils.getSystemText('insufficientGold', '金条不足'));
          return;
        }
        player.gold -= 5;
        if (!item.lockedAffixes) item.lockedAffixes = [];
        item.lockedAffixes.push(idx);
      // 通知任务系统
      ui.updateQuestProgress('reforge', itemId, 1);
        engine.setState('player', player);
        ModalManager.hide();
        showReforgeModal(itemId);
        ui.updateHeaderBar();
      });
    });

document.getElementById('reforge-close').addEventListener('click', function() {
  ui.hideModal();
  UIRenderer.renderPage('equip');
});
    document.getElementById('reforge-confirm').addEventListener('click', () => {
      if (player.silver < finalCost) {
        ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足'));
        return;
      }

      player.silver -= finalCost;

      // 原子操作标记
      engine.setPendingAction({
        type: 'reforge',
        itemId: itemId,
        lockedIndices: item.lockedAffixes || [],
        costSilver: finalCost,
        timestamp: Date.now()
      });

  // 重新生成词条（保留锁定的）
  var edForReforge = equipData || item._equipData || item.data || item;
  const baseId = edForReforge.baseId || itemId;
  const equipType = edForReforge.type;
  const lockedAffixes = item.lockedAffixes || [];
  const oldAffixes = item.affixes || [];
  const oldLen = oldAffixes.length;

  // 计算需要生成的新词条数量（等于旧词条数，若为0则按品质生成默认数量）
  const qualityAffixCount = EnhanceManager.getAffixCount ? EnhanceManager.getAffixCount(equipData.quality) : oldLen || 1;
  const needCount = oldLen > 0 ? oldLen - lockedAffixes.length : qualityAffixCount;
  const generatedAffixes = window.Utils.generateEquipmentAffixes(baseId, equipType, lockedAffixes.length > 0 ? oldAffixes : null, Math.max(1, needCount));

  const finalAffixes = [];
  if (oldLen === 0) {
    // 新装备无旧词条，直接使用全部生成词条
    for (let k = 0; k < generatedAffixes.length; k++) {
      finalAffixes.push(generatedAffixes[k]);
    }
  } else {
    for (let i = 0; i < oldLen; i++) {
      if (lockedAffixes.includes(i) && oldAffixes[i]) {
        finalAffixes[i] = oldAffixes[i];
      } else {
        finalAffixes[i] = null;
      }
    }
    let newIdx = 0;
    for (let i = 0; i < oldLen; i++) {
      if (finalAffixes[i] === null) {
        if (newIdx < generatedAffixes.length) {
          finalAffixes[i] = generatedAffixes[newIdx];
          newIdx++;
        } else {
          finalAffixes[i] = oldAffixes[i];
        }
      }
    }
  }

  item.affixes = finalAffixes.filter(a => a !== undefined && a !== null);
  // 同步更新 equipData.affixes（保证持久化）
  if (equipData && equipData !== item) equipData.affixes = item.affixes.slice();

  let hasOrangeOrBetter = false;
  if (item.affixes.length > 0) {
    const orangeStats = GameData.affixPool ? Object.values(GameData.affixPool).flat().filter(a => 
      a.qualityRange?.orange && a.qualityRange.orange[1] > 0
    ).map(a => a.id) : [];
    hasOrangeOrBetter = item.affixes.some(a => orangeStats.includes(a.id));
  }
  // 调用成就管理器
  if (window.AchievementManager) {
    AchievementManager.checkUnluckyAchievement(hasOrangeOrBetter);
  } else {
    // 回退到 ui（如果还未拆分成就部分）
    ui.checkUnluckyAchievement(hasOrangeOrBetter);
  }

      item.reforgeCount = (item.reforgeCount || 0) + 1;
      item.lockedAffixes = [];

      engine.setState('player', player);
      window.Utils.syncPlayerFull(player);
      window.Utils.syncPlayerFull(player);
      window.Utils.syncPlayerFull(player);
      window.Utils.syncPlayerFull(player);
      engine.clearPendingAction();
      ToastManager.show('洗练完成', 1500);
      engine.addLog(`你洗练了${equipData.name}。`);
      engine.setState('player', player);
      UIRenderer.renderPage('equip');
      // 重新打开洗练界面，显示新词条
      showReforgeModal(itemId);
    });
  }

  // ========== 物品详情弹窗 ==========
  function showItemDetailModal(itemId) {
    const player = engine.getState('player');
    const item = player.inventory.find(i => i.id === itemId);
    if (!item) return;
    const itemData = (item._equipData?.quality) 
      ? item._equipData  // 优先使用已生成的装备实例数据
      : GameData.items.find(i => i.id === itemId) 
      || GameData.equipmentBase?.find(i => i.id === itemId);
    if (!itemData) return;

    let detailHtml = `
      <div style="line-height:1.8;">
        <p><strong style="color:${ui.getQualityColor(itemData.quality)};">${itemData.name}</strong></p>
        <p style="color:#aaa;">${itemData.desc || ''}</p>
    `;

    if (itemData.type === 'weapon' || itemData.type === 'armor' || itemData.type === 'pants' || itemData.type === 'necklace' || itemData.type === 'ring' || itemData.type === 'shoes') {
      const equipData = GameData.equipmentBase.find(e => e.id === itemId);
      // 显示词条
      if (item.affixes && item.affixes.length > 0) {
        detailHtml += '<hr style="border-color:#1a4a7a;"><div style="text-align:left;"><strong>词条效果：</strong></div>';
        item.affixes.forEach(affix => {
          const affixDef = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(a => a.id === affix.id) : null;
          let statName = affix.name || affix.id;
          let color = '#000';
          if (affixDef) {
            statName = affixDef.name || statName;
            const qualityColors = { white:'#8c8c8c', green:'#2d7d2d', blue:'#2d5f8c', purple:'#7d2d8c', orange:'#cc7a2d', red:'#cc3232' };
            color = qualityColors[affixDef.quality] || '#000';
          }
          
          // 武学等级词条
          if (affixDef && affixDef.type === 'skill') {
            const skillLevelBonus = affix.value;
            detailHtml += `<div style="font-size:12px; color:#c87030;">· ${statName} +${skillLevelBonus} 级</div>`;
            const combatSkills = player.skills.filter(s => {
              const sd = GameData.skills.find(d => d.id === s.id);
              return sd && ['fist','sword','blade','staff','spear','dart'].includes(sd.type);
            });
            if (combatSkills.length > 0) {
              detailHtml += `<div style="font-size:11px; color:#aaa; margin-left:12px;">→ 当前生效：</div>`;
              combatSkills.forEach(cs => {
                const sd = GameData.skills.find(d => d.id === cs.id);
                detailHtml += `<div style="font-size:11px; color:#c8a050; margin-left:20px;">${sd?.name || cs.id}：Lv.${cs.level} + ${skillLevelBonus} = 等效 Lv.${cs.level + skillLevelBonus}</div>`;
              });
            }
            return;
          }

      // 当前穿戴同部位对比
      const player = engine.getState('player');
      const currentEquip = player.equipment[equipData.type];
      if (currentEquip) {
        detailHtml += '<hr style="border-color:#1a4a7a;"><div style="font-size:12px; color:#aaa;"><strong>当前穿戴对比：</strong></div>';
        const currentData = GameData.equipmentBase.find(e => e.id === (typeof currentEquip === 'object' ? currentEquip.id : currentEquip));
        if (currentData) {
          const curAtk = typeof currentData.baseAttack === 'number' ? currentData.baseAttack : (currentData.baseAttack ? currentData.baseAttack.min : 0);
          const curDef = typeof currentData.baseDefense === 'number' ? currentData.baseDefense : (currentData.baseDefense ? currentData.baseDefense.min : 0);
          const curHp = typeof currentData.baseHp === 'number' ? currentData.baseHp : (currentData.baseHp ? currentData.baseHp.min : 0);
          const newAtk = typeof equipData.baseAttack === 'number' ? equipData.baseAttack : (equipData.baseAttack ? equipData.baseAttack.min : 0);
          const newDef = typeof equipData.baseDefense === 'number' ? equipData.baseDefense : (equipData.baseDefense ? equipData.baseDefense.min : 0);
          const newHp = typeof equipData.baseHp === 'number' ? equipData.baseHp : (equipData.baseHp ? equipData.baseHp.min : 0);
          
          const atkDiff = newAtk - curAtk;
          const defDiff = newDef - curDef;
          const hpDiff = newHp - curHp;
          
          const color = (val) => val > 0 ? '#6bff6b' : (val < 0 ? '#ff6b6b' : '#aaa');
          detailHtml += `<div style="font-size:12px;">攻击：${curAtk} → ${newAtk} <span style="color:${color(atkDiff)};">(${atkDiff >= 0 ? '+' : ''}${atkDiff})</span></div>`;
          detailHtml += `<div style="font-size:12px;">防御：${curDef} → ${newDef} <span style="color:${color(defDiff)};">(${defDiff >= 0 ? '+' : ''}${defDiff})</span></div>`;
          detailHtml += `<div style="font-size:12px;">生命：${curHp} → ${newHp} <span style="color:${color(hpDiff)};">(${hpDiff >= 0 ? '+' : ''}${hpDiff})</span></div>`;
        }
      }
          
          // 其他词条
          let valueDisplay = '';
          if (affixDef) {
            if (affixDef.type === 'percent') valueDisplay = `+${affix.value}%`;
            else valueDisplay = `+${affix.value}`;
          } else {
            valueDisplay = `+${affix.value}`;
          }
          detailHtml += `<div style="font-size:12px; color:#c87030;">· ${statName} ${valueDisplay}</div>`;
        });
      }
      if (equipData) {
        const atkVal = typeof equipData.baseAttack === 'number' ? equipData.baseAttack : (equipData.baseAttack ? `${equipData.baseAttack.min}-${equipData.baseAttack.max}` : 0);
        const defVal = typeof equipData.baseDefense === 'number' ? equipData.baseDefense : (equipData.baseDefense ? `${equipData.baseDefense.min}-${equipData.baseDefense.max}` : 0);
        detailHtml += `<p>攻击：${atkVal} 防御：${defVal}</p>`;
      }
      detailHtml += `<div class="modal-buttons">
        <button class="btn bag-equip-btn" data-item-id="${itemId}">装备</button>
        <button class="btn bag-enhance-btn" data-item-id="${itemId}">强化</button>
        <button class="btn bag-reforge-btn" data-item-id="${itemId}">洗练</button>
        <button class="btn bag-decompose-btn" data-item-id="${itemId}">分解</button>
        <button class="btn bag-sell-btn" data-item-id="${itemId}">出售</button>
      </div>`;
    } else if (itemData.type === 'potion') {
      detailHtml += `<p>效果：${itemData.effect?.hp ? `回复${itemData.effect.hp}生命` : ''}${itemData.effect?.mp ? `回复${itemData.effect.mp}内力` : ''}</p>`;
      detailHtml += `<div class="modal-buttons"><button class="btn bag-use-btn" data-item-id="${itemId}">使用</button><button class="btn bag-sell-btn" data-item-id="${itemId}">出售</button></div>`;
    } else if (itemData.type === 'shard') {
      detailHtml += `<p>合成需求：${itemData.pieces}个碎片</p><p>当前持有：${item.count}</p>`;
      detailHtml += `<div class="modal-buttons"><button class="btn bag-compose-btn" data-item-id="${itemId}" ${item.count >= itemData.pieces ? '' : 'disabled'}>合成</button></div>`;
    } else {
      detailHtml += `<div class="modal-buttons"><button class="btn bag-sell-btn" data-item-id="${itemId}">出售</button></div>`;
    }
    detailHtml += `<button class="btn" id="detail-close">关闭</button></div>`;

    ModalManager.show(detailHtml, '物品详情');
    document.getElementById('detail-close').addEventListener('click', ui.hideModal);
  }

  // ========== 黑市商人系统 ==========
  function initBlackMarketTimer() {
    var t1 = setInterval(() => {
      checkBlackMarketSpawn();
    }, 60 * 60 * 1000);

    var t2 = setInterval(() => {
      checkBlackMarketExpire();
    }, 60 * 1000);

    window._gameIntervals = window._gameIntervals || [];
    window._gameIntervals.push(t1, t2);

    setTimeout(() => {
      checkBlackMarketSpawn();
    }, 1000);
  }

  function checkBlackMarketSpawn() {
    const world = engine.getState('world');
    if (!world.blackMarket) world.blackMarket = { active: false, map: null, expireTime: null, items: [] };

    if (world.blackMarket.active) return;

    const now = new Date();
    const today = now.toDateString();
    const lastSpawnDate = world.blackMarketLastSpawn;

    if (lastSpawnDate === today) return;

    const spawnHour = GameData.blackMarketRefresh?.spawnHour;
    let targetHour;
    if (spawnHour === 'random_0_23') {
      if (!world.blackMarketSpawnHour || !world.blackMarketSpawnDate || world.blackMarketSpawnDate !== today) {
        world.blackMarketSpawnHour = Math.floor(Math.random() * 24);
        world.blackMarketSpawnDate = today;
      }
      targetHour = world.blackMarketSpawnHour;
    } else {
      targetHour = parseInt(spawnHour);
    }

    if (now.getHours() !== targetHour) return;

    const spawnMaps = GameData.blackMarketRefresh?.spawnMaps || ['village_center'];
    const randomMap = spawnMaps[Math.floor(Math.random() * spawnMaps.length)];
    const stayDuration = GameData.blackMarketRefresh?.stayDuration || 30;
    const expireTime = Date.now() + stayDuration * 60 * 1000;

    const items = generateBlackMarketItems();

    world.blackMarket = {
      active: true,
      map: randomMap,
      expireTime: expireTime,
      items: items
    };
    world.blackMarketLastSpawn = today;
    engine.setState('world', world);

    engine.addLog(`黑市商人出现在${GameData.maps.find(m => m.id === randomMap)?.name || randomMap}！`);
    ToastManager.show(`黑市商人出现！`, 3000);
  }

  function checkBlackMarketExpire() {
    const world = engine.getState('world');
    if (!world.blackMarket || !world.blackMarket.active) return;

    if (Date.now() > world.blackMarket.expireTime) {
      world.blackMarket.active = false;
      world.blackMarket.items = [];
      engine.setState('world', world);
      engine.addLog('黑市商人离开了。');
    }
  }

  function generateBlackMarketItems() {
    const pool = GameData.blackMarketPool || [];
    const items = [];
    const itemCount = 4 + Math.floor(Math.random() * 4);

    for (let i = 0; i < itemCount; i++) {
      const poolItem = pool[Math.floor(Math.random() * pool.length)];
      if (!poolItem || !poolItem.ids || poolItem.ids.length === 0) continue;

      const itemId = poolItem.ids[Math.floor(Math.random() * poolItem.ids.length)];
      let basePrice = poolItem.priceRange[0] + Math.random() * (poolItem.priceRange[1] - poolItem.priceRange[0]);
      let currency = poolItem.currency || 'silver';
      basePrice = Math.floor(basePrice);

      if (poolItem.type === 'equip') {
        const equipTemplate = GameData.equipmentBase?.find(e => e.id === itemId);
        if (!equipTemplate) continue;
        const generated = window.Utils.generateEquipInstance(itemId);
        if (generated.baseAttack && typeof generated.baseAttack === 'object') {
          generated.baseAttack = window.Utils.randomInt(generated.baseAttack.min, generated.baseAttack.max);
        }
        if (generated.baseDefense && typeof generated.baseDefense === 'object') {
          generated.baseDefense = window.Utils.randomInt(generated.baseDefense.min, generated.baseDefense.max);
        }
        const affixes = window.Utils.generateEquipmentAffixes(itemId);
        items.push({ itemId: generated.id, price: basePrice, currency: currency, _equipData: generated, _affixes: affixes });
      } else {
        items.push({ itemId: itemId, price: basePrice, currency: currency });
      }
    }
    return items;
  }

  function goToBlackMarket() {
    const world = engine.getState('world');
    if (!world.blackMarket || !world.blackMarket.active) {
      ToastManager.show('黑市商人不在');
      return;
    }

    const targetMap = world.blackMarket.map;
    if (!targetMap) return;

    const player = engine.getState('player');
    if (player.silver < 100) {
      ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足') + '，无法传送');
      return;
    }
    player.silver -= 100;
    engine.setState('player', player);
    engine.setState('world.currentMap', targetMap);

    ToastManager.show(`传送到${GameData.maps.find(m => m.id === targetMap)?.name || targetMap}`);
    ui.renderPage('jianghu');
    ui.updateHeaderBar();
  }

  function showBlackMarketModal() {
    const world = engine.getState('world');
    if (!world.blackMarket || !world.blackMarket.active) {
      ToastManager.show('黑市商人不在');
      return;
    }

    const player = engine.getState('player');
    const items = world.blackMarket.items || [];

    let html = `<div style="max-height:400px; overflow-y:auto;">`;
    html += `<p style="color:#f5c542;">黑市商人剩余时间：${formatTime(world.blackMarket.expireTime - Date.now())}</p>`;

    items.forEach((item, idx) => {
      const itemData = GameData.items.find(i => i.id === item.itemId);
      if (!itemData) return;
      const currencyName = item.currency === 'gold' ? '金条' : '银两';
      const canAfford = item.currency === 'gold' ? player.gold >= item.price : player.silver >= item.price;

      html += `
        <div class="list-item" style="flex-direction:column; align-items:flex-start;">
          <div style="display:flex; justify-content:space-between; width:100%;">
            <span style="color:${ui.getQualityColor(itemData.quality)};">${itemData.name}</span>
            <span>${item.price} ${currencyName}</span>
          </div>
          <div style="font-size:12px; color:#aaa;">${itemData.desc || ''}</div>
          <button class="btn-small blackmarket-buy-btn" data-idx="${idx}" ${!canAfford ? 'disabled' : ''}>购买</button>
        </div>
      `;
    });

    html += `</div><div class="modal-buttons"><button class="btn" id="blackmarket-close">关闭</button></div>`;
    ModalManager.show(html, '黑市商人');

    document.querySelectorAll('.blackmarket-buy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.idx);
        const item = items[idx];
        buyBlackMarketItem(idx, item);
      });
    });
  }

  function buyBlackMarketItem(idx, item) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    if (item.currency === 'gold' && player.gold < item.price) { ToastManager.show(window.Utils.getSystemText('insufficientGold', '金条不足')); return; }
    if (item.currency === 'silver' && player.silver < item.price) { ToastManager.show(window.Utils.getSystemText('insufficientSilver', '银两不足')); return; }
    if (item.currency === 'gold') player.gold -= item.price;
    else player.silver -= item.price;

    const existing = player.inventory.find(i => i.id === item.itemId);
    if (existing && !item._equipData) { existing.count++; }
    else {
      const newItem = { id: item.itemId, count: 1 };
      if (item._equipData) {
        newItem._equipData = item._equipData;
        newItem.affixes = item._affixes || [];
        newItem.id = item._equipData.id; // 使用生成的唯一ID
      }
      player.inventory.push(newItem);
    }

    world.blackMarket.items.splice(idx, 1);
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show('购买成功');
    ui.updateHeaderBar();

    // 重新渲染黑市界面（变量已更新，直接用）
    const updatedItems = world.blackMarket.items || [];
    let html = `<div style="max-height:400px; overflow-y:auto;">`;
    html += `<p style="color:#f5c542;">黑市商人剩余时间：${formatTime(world.blackMarket.expireTime - Date.now())}</p>`;
    updatedItems.forEach((itm, i) => {
      const itemData = GameData.items.find(d => d.id === itm.itemId);
      if (!itemData) return;
      const currencyName = itm.currency === 'gold' ? '金条' : '银两';
      const canAfford = itm.currency === 'gold' ? player.gold >= itm.price : player.silver >= itm.price;
      html += `
        <div class="list-item" style="flex-direction:column; align-items:flex-start;">
          <div style="display:flex; justify-content:space-between; width:100%;">
            <span style="color:${ui.getQualityColor(itemData.quality)};">${itemData.name}</span>
            <span>${itm.price} ${currencyName}</span>
          </div>
          <div style="font-size:12px; color:#aaa;">${itemData.desc || ''}</div>
          <button class="btn-small blackmarket-buy-btn" data-idx="${i}" ${!canAfford ? 'disabled' : ''}>购买</button>
        </div>
      `;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="blackmarket-close">关闭</button></div>`;
    ModalManager.show(html, '黑市商人');
    document.getElementById('blackmarket-close').addEventListener('click', ui.hideModal);
    document.querySelectorAll('.blackmarket-buy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = parseInt(e.target.dataset.idx);
        const itm = updatedItems[i];
        buyBlackMarketItem(i, itm);
      });
    });
  }

  // 宝石合成：3颗同品质同类型宝石 → 1颗更高品质
  function mergeGem(gemId, fromQuality, toQuality) {
    const player = engine.getState('player');
    const items = player.inventory.filter(i => i.id === gemId);
    if (!fromQuality || !toQuality) {
      // 回退：自动查找可合成的品质
      const groups = {};
      items.forEach(function(item) { var q = item.quality || 'white'; groups[q] = (groups[q] || 0) + item.count; });
      const qualities = ['white','green','blue','purple','orange'];
      for (var qi = 0; qi < qualities.length; qi++) {
        if (groups[qualities[qi]] >= 3) { fromQuality = qualities[qi]; toQuality = qualities[qi + 1]; break; }
      }
    }
    if (!fromQuality || !toQuality) { ToastManager.show('没有3颗同品质同类型宝石'); return; }

    let deducted = 0;
    for (const item of items) {
      if (item.quality === fromQuality) {
        const need = 3 - deducted;
        if (item.count >= need) {
          item.count -= need;
          deducted = 3;
          break;
        } else {
          deducted += item.count;
          item.count = 0;
        }
      }
    }
    player.inventory = player.inventory.filter(i => i.count > 0);
    const gemData = GameData.gemPool.find(g => g.id === gemId);
    if (!gemData) return;
    const newGem = window.Utils.generateGem(gemId, toQuality);
    if (newGem) {
      const existing = player.inventory.find(i => i.id === gemId && i.quality === toQuality);
      if (existing) existing.count++;
      else player.inventory.push(newGem);
    }
    engine.setState('player', player);
    window.Utils.syncPlayerFull(player);
    ToastManager.show(`合成成功！获得 ${gemData.name}（${toQuality}）`);
    ui.renderPage('bag');
  }

  // 外部引用
  return {
    init,
    showShopModal,
    showSectDonateModal,
    buyItem,
    showReforgeModal,
    showItemDetailModal,
    showBlackMarketModal,
    buyBlackMarketItem,
    goToBlackMarket,
    initBlackMarketTimer,
    formatTime,
    mergeGem: mergeGem
  };
})();

window.ShopManager = ShopManager;