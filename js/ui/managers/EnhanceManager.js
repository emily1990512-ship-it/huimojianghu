// js/ui/managers/EnhanceManager.js
// 强化/分解/宝石操作

const EnhanceManager = (function() {
  let engine, ui;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  // 辅助：同步玩家属性
  function syncPlayer() {
    const player = engine.getState('player');
    window.Utils.syncPlayerFull(player);
    engine.setState('player', player);
    ui.updateHeaderBar();
  }

  // 辅助：从玩家对象的背包或已装备栏中查找装备物品
  // 重要：接收 player 参数，不自行 clone，保证返回的引用属于调用方的 player 对象
  function _findEquipItem(player, itemId) {
    // 先在背包里找
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (item) return item;
    // 再从已装备栏里找
    var eq = player.equipment || {};
    for (var slot in eq) {
      var val = eq[slot];
      if (!val) continue;
      if (typeof val === 'object' && (val.id === itemId || (val._equipData && val._equipData.id === itemId))) {
        return val;
      }
    }
    return null;
  }

  // 辅助：从装备物品中提取 equipData
  function _getEquipData(item) {
    if (!item) return null;
    // 兼容两种格式：直接 item._equipData 或 BagPage 风格的 item.data
    return item._equipData || item.data || GameData.equipmentBase?.find(function(e) { return e.id === (item.baseId || item.id); });
  }

  function showEnhanceModal(itemId) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item) return;
    const equipData = _getEquipData(item);
    if (!equipData) return;
    const current = item.enhanceLevel || 0;
    // 品质取当前等级对应的品质，但上限检查用「下一级」的品质（否则+3白→+4绿被白上限3挡住）
    var curQ = EnhanceManager.getQualityByLevel(current) || 'white';
    var nextQ = EnhanceManager.getQualityByLevel(current + 1) || 'white';
    // 修复旧数据：wrapper 层没有 quality 则补齐
    if (!item.quality) { item.quality = curQ; equipData.quality = curQ; }
    if (!equipData.quality || equipData.quality !== curQ) { equipData.quality = curQ; }
    const maxLv = CoreData.enhance.qualityMaxLevel[nextQ] || 0;
    const stoneType = current < 3 ? 'enhance_stone_low' : current < 6 ? 'enhance_stone_mid' : current < 9 ? 'enhance_stone_high' : current < 12 ? 'enhance_stone_super' : current < 15 ? 'enhance_stone_top' : 'enhance_stone_god';
    const stoneName = GameData.items.find(i => i.id === stoneType)?.name || stoneType;
    const stage = CoreData.enhance.stages.find(s => current + 1 >= s.from && current + 1 <= s.to);
    const baseRate = stage ? stage.successRate : 100;
    const pity = (item.enhanceFailCount || 0) * CoreData.enhance.failPityIncrease;
    const rate = Math.min(100, baseRate + pity);
    const cost = 500 + current * 200;
    const hasStone = player.inventory.some(i => i.id === stoneType && i.count >= 1);
    const hasSilver = player.silver >= cost;
    const can = current < maxLv && hasStone && hasSilver;

    // 生成不可强化时的提示文字
    let cannotReason = '';
    if (current >= maxLv) cannotReason = '已达最高强化等级';
    else if (!hasStone) cannotReason = '缺少' + stoneName;
    else if (!hasSilver) cannotReason = '银两不足（需要' + cost + '）';

    const html = `
      <div style="line-height:1.8;">
        <p><strong>${equipData.name}</strong> +${current} / +${maxLv}</p>
        <p>成功率：${rate}% (保底+${pity}%)</p>
        <p>消耗：${stoneName} ×1，银两 ${cost}</p>
        ${cannotReason ? '<p style="color:#cc3232;">' + cannotReason + '</p>' : ''}
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="enhance-do" ${can ? '' : 'disabled'}>强化</button>
        <button class="btn" id="enhance-cancel">取消</button>
      </div>`;
    ModalManager.show(html, '强化装备');
    document.getElementById('enhance-cancel').addEventListener('click', () => {
  ModalManager.hide();
  UIRenderer.renderPage('equip');
});
    if (can) document.getElementById('enhance-do').addEventListener('click', () => {
      const stoneItem = player.inventory.find(i => i.id === stoneType);
      stoneItem.count--; if (stoneItem.count <= 0) player.inventory = player.inventory.filter(i => i.id !== stoneType);
      player.silver -= cost;
      const roll = Math.random() * 100;
      if (roll <= rate) {
        const newLevel = (item.enhanceLevel || 0) + 1;
        item.enhanceLevel = newLevel;
        equipData.enhanceLevel = newLevel;
        item.enhanceFailCount = 0;
        // 更新品质并重新计算基础属性（写 equipData，保证持久化）
        var newQuality = EnhanceManager.getQualityByLevel(newLevel);
        item.quality = newQuality;
        equipData.quality = newQuality;
        EnhanceManager.applyEquipBaseStats(item, equipData);
        // 解锁词条槽位（用 equipData 的 baseId 和 type）
        var realBaseId = equipData.baseId || item.baseId || (item.data && item.data.baseId);
        var realType = equipData.type || (item.data && item.data.type);
        if (!item.affixes) item.affixes = [];
        var targetCount = EnhanceManager.getAffixCount(newQuality);
        while (item.affixes.length < targetCount) {
          var newAffix = window.Utils.generateEquipmentAffixes(realBaseId, realType, item.affixes, 1);
          if (newAffix && newAffix.length > 0) item.affixes.push(newAffix[0]);
          else break;
        }
        ToastManager.show('强化成功！+' + newLevel);
        engine.addLog('你将' + equipData.name + '强化到了+' + item.enhanceLevel + '。');
      } else {
        item.enhanceFailCount = (item.enhanceFailCount || 0) + 1;
        if (stage && stage.penalty > 0) {
          item.enhanceLevel = Math.max(0, (item.enhanceLevel || 0) - stage.penalty);
          equipData.enhanceLevel = item.enhanceLevel;
          ToastManager.show('强化失败，掉落至+' + item.enhanceLevel);
        } else {
          ToastManager.show(`强化失败，等级不变`);
        }
      }
      engine.setState('player', player);
      syncPlayer();
ModalManager.hide();
UIRenderer.renderPage('equip');
    });
  }

  function showSocketModal(itemId) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item) return;
    const equipData = _getEquipData(item);
    if (!equipData) return;
    const currentGems = item.gems || [];
    const maxSlots = item.gemSlots || equipData.gemSlots?.max || 2;
    
    // 生成孔洞 HTML
    let slotsHtml = '<div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center; margin:16px 0;">';
    for (let i = 0; i < maxSlots; i++) {
      if (i < currentGems.length) {
        const g = currentGems[i];
        const gemData = GameData.items.find(d => d.id === g.id);
        slotsHtml += `
          <div class="gem-slot-filled" data-slot="${i}" style="width:60px; height:60px; border-radius:8px; border:2px solid #4b3721; background:#fffef9; display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:24px;">
            💎
          </div>`;
      } else {
        slotsHtml += `
          <div class="gem-slot-empty" data-slot="${i}" style="width:60px; height:60px; border-radius:8px; border:2px dashed rgba(75,55,33,0.4); background:rgba(0,0,0,0.03); display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:24px; color:#aaa;">
            +
          </div>`;
      }
    }
    slotsHtml += '</div>';

    const content = `
      <div style="text-align:center;">
        <p><strong>${equipData.name}</strong> 孔位：${currentGems.length}/${maxSlots}</p>
        ${slotsHtml}
        <p style="font-size:12px; color:#aaa;">点击空孔洞镶嵌宝石，点击已镶嵌孔洞进行拆卸</p>
      </div>
      <div class="modal-buttons">
        <button class="btn" id="socket-close">关闭</button>
      </div>
    `;
    ModalManager.show(content, '宝石镶嵌');
    
    document.getElementById('socket-close').addEventListener('click', () => {
      ModalManager.hide();
      ui.renderPage('equip');
    });

    // 空孔洞点击 → 选择宝石镶嵌
    document.querySelectorAll('.gem-slot-empty').forEach(el => {
      el.addEventListener('click', function() {
        const slotIdx = parseInt(this.dataset.slot);
        showGemSelectForSlot(itemId, slotIdx);
      });
    });

    // 已镶嵌孔洞点击 → 拆卸选项
    document.querySelectorAll('.gem-slot-filled').forEach(el => {
      el.addEventListener('click', function() {
        const slotIdx = parseInt(this.dataset.slot);
        showGemRemoveOptions(itemId, slotIdx);
      });
    });
  }

  function showGemSelectForSlot(itemId, slotIdx) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item) return;
    const equipData = _getEquipData(item);
    if (!equipData) return;

    const availableGems = player.inventory.filter(i => {
      const gData = GameData.items.find(d => d.id === i.id);
      return gData && gData.type === 'gem' && (gData.allowedSlots || []).includes(equipData.type);
    });

    let html = `<div style="max-height:300px; overflow:auto;">`;
    if (availableGems.length === 0) {
      html += '<div style="padding:20px; color:#aaa;">背包中没有可用于此部位的宝石</div>';
    } else {
      availableGems.forEach(g => {
        const gData = GameData.items.find(d => d.id === g.id);
        html += `<div class="list-item">
          <span>${gData.name}（${g.quality || 'white'}）+${g.value || gData.qualityValues[0]}</span>
          <button class="btn-small do-socket-btn" data-gem-id="${g.id}">镶嵌</button>
        </div>`;
      });
    }
    html += `</div><div class="modal-buttons"><button class="btn" id="gem-select-back">返回</button></div>`;
    ModalManager.show(html, '选择宝石');

    document.getElementById('gem-select-back').addEventListener('click', () => {
      ModalManager.hide();
      showSocketModal(itemId);
    });

    document.querySelectorAll('.do-socket-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const gemId = e.target.dataset.gemId;
        const gemItem = player.inventory.find(i => i.id === gemId);
        if (!gemItem) return;
        gemItem.count--;
        if (gemItem.count <= 0) player.inventory = player.inventory.filter(i => i.id !== gemId);
        if (!item.gems) item.gems = [];
        const gData = GameData.items.find(d => d.id === gemId);
        const val = gemItem.value !== undefined ? gemItem.value : gData.qualityValues[0];
        item.gems.splice(slotIdx, 0, { id: gemId, quality: gemItem.quality || 'white', value: val, stat: gData.stat });
        // 同步更新 equipData.gems（保证双层级一致）
        if (equipData && !equipData.gems) equipData.gems = [];
        if (equipData && equipData !== item) equipData.gems = item.gems.slice();
        engine.setState('player', player);
        syncPlayer();
        ToastManager.show('宝石镶嵌成功');
        ModalManager.hide();
        ui.renderPage('equip');
        // 重新打开镶嵌界面，确保数据最新
        setTimeout(function() { showSocketModal(itemId); }, 100);
      });
    });
  }

  function showGemRemoveOptions(itemId, slotIdx) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item || !item.gems || slotIdx >= item.gems.length) return;
    const equipData = _getEquipData(item);
    const gem = item.gems[slotIdx];
    const gData = GameData.items.find(d => d.id === gem.id);

    const content = `
      <div style="text-align:center; line-height:1.8;">
        <p>已镶嵌：<strong>${gData?.name || gem.id}</strong>（${gem.quality}）+${gem.value}</p>
        <p style="font-size:12px; color:#aaa;">普通拆卸：宝石碎裂<br>完美拆卸：消耗50金条，宝石完整返还</p>
      </div>
      <div class="modal-buttons">
        <button class="btn" id="gem-remove-normal">普通拆卸</button>
        <button class="btn" id="gem-remove-perfect">完美拆卸（50金）</button>
        <button class="btn" id="gem-remove-cancel">取消</button>
      </div>
    `;
    ModalManager.show(content, '拆卸宝石');

    document.getElementById('gem-remove-cancel').addEventListener('click', () => {
      ModalManager.hide();
      showSocketModal(itemId);
    });

    document.getElementById('gem-remove-normal').addEventListener('click', () => {
      item.gems.splice(slotIdx, 1);
      if (equipData && equipData !== item) equipData.gems = item.gems.slice();
      engine.setState('player', player);
      syncPlayer();
      ToastManager.show('宝石已破碎');
      ModalManager.hide();
      ui.renderPage('equip');
      setTimeout(function() { showSocketModal(itemId); }, 100);
    });

    document.getElementById('gem-remove-perfect').addEventListener('click', () => {
      if (player.gold < 50) {
        ToastManager.show('金条不足，无法完美拆卸');
        return;
      }
      player.gold -= 50;
      const returnedGem = {
        id: gem.id,
        count: 1,
        quality: gem.quality,
        value: gem.value,
        stat: gem.stat
      };
      const existing = player.inventory.find(i => i.id === gem.id && i.quality === gem.quality);
      if (existing) existing.count++;
      else player.inventory.push(returnedGem);
      item.gems.splice(slotIdx, 1);
      if (equipData && equipData !== item) equipData.gems = item.gems.slice();
      engine.setState('player', player);
      syncPlayer();
      ToastManager.show('宝石已完好拆卸，回到背包');
      ModalManager.hide();
      ui.renderPage('equip');
      setTimeout(function() { showSocketModal(itemId); }, 100);
    });
  }

  function showRemoveGemModal(itemId) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item || !item.gems || item.gems.length === 0) { ToastManager.show('没有宝石可拆卸'); return; }
    let html = `<div>`;
    item.gems.forEach((g, idx) => {
      const gData = GameData.items.find(d => d.id === g.id);
      html += `<div class="list-item"><span>${gData?.name || g.id} +${g.value} (${g.quality})</span>
        <button class="btn-small remove-gem-btn" data-idx="${idx}">普通拆卸</button>
        <button class="btn-small remove-gem-perfect-btn" data-idx="${idx}">完美拆卸(50金)</button></div>`;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="remove-cancel">取消</button></div>`;
    ModalManager.show(html, '拆卸宝石');
    document.getElementById('remove-cancel').addEventListener('click', ModalManager.hide);

    // 普通拆卸：宝石破碎
    document.querySelectorAll('.remove-gem-btn').forEach(btn => btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      item.gems.splice(idx, 1);
      engine.setState('player', player);
      syncPlayer();
      ToastManager.show('宝石已破碎');
ModalManager.hide();
UIRenderer.renderPage('equip');
    }));

    // 完美拆卸：返还宝石
    document.querySelectorAll('.remove-gem-perfect-btn').forEach(btn => btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      if (player.gold < 50) { ToastManager.show('金条不足'); return; }
      player.gold -= 50;
      const gem = item.gems[idx];
      const existing = player.inventory.find(i => i.id === gem.id && i.quality === gem.quality);
      if (existing) existing.count++;
      else {
        player.inventory.push({
          id: gem.id,
          count: 1,
          quality: gem.quality,
          value: gem.value,
          allowedSlots: gem.allowedSlots
        });
      }
      item.gems.splice(idx, 1);
      engine.setState('player', player);
      syncPlayer();
      ToastManager.show('宝石已完好拆卸');
ModalManager.hide();
UIRenderer.renderPage('equip');
    }));
  }

  function openGemSlot(itemId) {
    const player = engine.getState('player');
    const item = _findEquipItem(player, itemId);
    if (!item) return;
    const equipData = _getEquipData(item);
    if (!equipData) return;

    const currentMax = item.gemSlots || equipData.gemSlots?.max || 2;
    const isWeapon = equipData.type === 'weapon';
    const maxAllowed = isWeapon ? 4 : 3;
    if (currentMax >= maxAllowed) { ToastManager.show('已达最大孔位'); return; }

    let costGold = 0;
    if (currentMax === 2) costGold = 10;
    else if (currentMax === 3 && isWeapon) costGold = 20;
    else { ToastManager.show('无法继续开孔'); return; }

    if (player.gold < costGold) { ToastManager.show('金条不足'); return; }
    player.gold -= costGold;
    item.gemSlots = currentMax + 1;
    engine.setState('player', player);
    syncPlayer();
    ToastManager.show(`开孔成功，消耗 ${costGold} 金条`);
    ui.renderPage('bag');
    ui.updateHeaderBar();
  }

  function showDecomposeModal() {
    const player = engine.getState('player');
    const decomposable = player.inventory.filter(item => {
      const equipData = item._equipData || GameData.equipmentBase?.find(e => e.id === (item.baseId || item.id));
      return equipData && window.Utils.isEquipType(equipData.type);
    });
    if (decomposable.length === 0) { ToastManager.show('没有可分解的装备'); return; }
    let html = `<div style="max-height:400px; overflow:auto;">`;
    decomposable.forEach(item => {
      const equipData = item._equipData || GameData.equipmentBase?.find(e => e.id === (item.baseId || item.id));
      const quality = equipData.quality;
      const stoneId = CoreData.decompose.baseStone[quality];
      const count = CoreData.decompose.baseStoneCount[quality];
      const stoneName = GameData.items.find(i => i.id === stoneId)?.name || stoneId;
      html += `<div class="list-item"><span>${equipData.name}</span><span>${stoneName} ×${count}</span><button class="btn-small do-decompose-btn" data-item-id="${item.id}">分解</button></div>`;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="decompose-cancel">取消</button></div>`;
    ModalManager.show(html, '装备分解');
    document.getElementById('decompose-cancel').addEventListener('click', () => {
  ModalManager.hide();
  UIRenderer.renderPage('equip');
});
    document.querySelectorAll('.do-decompose-btn').forEach(btn => btn.addEventListener('click', (e) => {
      const itemId = e.target.dataset.itemId;
      const item = player.inventory.find(i => i.id === itemId);
      if (!item) return;
      const eqData = item._equipData || GameData.equipmentBase?.find(e => e.id === itemId);
      const q = eqData.quality;
      const stone = CoreData.decompose.baseStone[q];
      const cnt = CoreData.decompose.baseStoneCount[q];
      const existing = player.inventory.find(i => i.id === stone);
      if (existing) existing.count += cnt;
      else player.inventory.push({ id: stone, count: cnt });
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== itemId);
      engine.setState('player', player);
      syncPlayer();
      ToastManager.show('分解成功');
ModalManager.hide();
UIRenderer.renderPage('equip');
    }));
  }

  function getQualityByLevel(lv) {
    if (lv <= 3) return 'white';
    if (lv <= 6) return 'green';
    if (lv <= 9) return 'blue';
    if (lv <= 12) return 'purple';
    if (lv <= 15) return 'orange';
    return 'red';
  }

  function getAffixCount(quality) {
    const map = { white:0, green:1, blue:2, purple:3, orange:4, red:5 };
    return map[quality] || 0;
  }

  // 根据装备品质重新计算基础属性（写入 equipData，同时同步到 wrapper）
  // equipData 可选：传入则写 equipData，否则写 item 自身
  function applyEquipBaseStats(item, equipData) {
    var ed = equipData || item;  // 优先写 equipData
    var baseId = ed.baseId || item.baseId;
    if (!baseId) { baseId = (equipData && equipData.baseId) || (item._equipData && item._equipData.baseId) || (item.data && item.data.baseId); }
    if (!baseId) return;
    const template = ItemsData.equipmentTemplates.find(function(e) { return e.id === baseId; });
    if (!template) return;
    const Q = ed.quality || item.quality || 'white';
    const T = template.type;
    const U = Utils;

    if (T === 'weapon') {
      ed.baseAttack = U.getEquipValueByStage('weapon', Q, 'attack');
      ed.baseDmgBonus = U.getEquipValueByStage('weapon', Q, 'dmgBonus');
      ed.baseSpecial = U.getEquipValueByStage('weapon', Q, 'special');
    } else if (T === 'armor') {
      ed.baseHp = U.getEquipValueByStage('armor', Q, 'hp');
      ed.baseDefense = U.getEquipValueByStage('armor', Q, 'def');
      ed.baseSpecial = U.getEquipValueByStage('armor', Q, 'special');
    } else if (T === 'pants') {
      ed.baseMp = U.getEquipValueByStage('pants', Q, 'mp');
      ed.baseDefense = U.getEquipValueByStage('pants', Q, 'def');
      ed.baseSpecial = U.getEquipValueByStage('pants', Q, 'special');
    } else if (T === 'necklace') {
      ed.baseAttack = U.getEquipValueByStage('necklace', Q, 'attack');
      ed.baseDmgBonus = U.getEquipValueByStage('necklace', Q, 'dmgBonus');
      ed.baseSpecial = U.getEquipValueByStage('necklace', Q, 'special');
      ed.baseHitRate = 0.10;
    } else if (T === 'ring') {
      ed.baseCritRate = U.getEquipValueByStage('ring', Q, 'critRate');
      ed.baseCritDamage = U.getEquipValueByStage('ring', Q, 'critDmg');
      ed.baseSpecial = U.getEquipValueByStage('ring', Q, 'special');
    } else if (T === 'shoes') {
      ed.baseDefense = U.getEquipValueByStage('shoes', Q, 'def');
      ed.baseDodgeRate = U.getEquipValueByStage('shoes', Q, 'dodge');
      ed.baseSpecial = U.getEquipValueByStage('shoes', Q, 'special');
    }
    // 同步 type 字段（用于兼容后续读取）
    ed.type = T;
    ed.baseId = baseId;
  }

  return {
    init,
    showEnhanceModal,
    showSocketModal,
    showRemoveGemModal,
    openGemSlot,
    showDecomposeModal,
    getQualityByLevel,
    getAffixCount,
    applyEquipBaseStats,
    showGemSelectForSlot,
    showGemRemoveOptions
  };
})();
window.EnhanceManager = EnhanceManager;