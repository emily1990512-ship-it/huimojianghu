// js/ui/pages/BagPage.js
const BagPage = {
  render(engine, ui) {
    const player = engine.getState('player');
    const inventory = player.inventory || [];
    const equipment = player.equipment || {
  // FIX-1：门票碎片合成
  composeTicketPiece: function(engine, ui, itemId) {
    var player = engine.getState('player');
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item || item.count < 5) return;
    var ticketMap = { 'token_weihu_piece': 'token_weihu', 'token_hala_piece': 'token_hala' };
    var ticketId = ticketMap[itemId];
    if (!ticketId) return;
    item.count -= 5;
    if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
    var existing = player.inventory.find(function(i) { return i.id === ticketId; });
    if (existing) existing.count++; else player.inventory.push({ id: ticketId, count: 1 });
    engine.setState('player', player);
    var ticketName = (GameData.items.find(function(i){return i.id===ticketId;})||{}).name || ticketId;
    ToastManager.show('合成成功！获得' + ticketName);
    ui.renderPage('bag');
  },
};
    const maxSlots = GameData.constants.baseBagSlots + (player.bagExpandSlots || 0);

    // 背包分类（不含装备，装备统一在装备页面管理）
    var isEquipment = function(item) {
      if (item._equipData) return true;
      var d = GameData.items.find(function(i) { return i.id === item.id; });
      return d && ['weapon','armor','pants','necklace','ring','shoes'].indexOf(d.type) !== -1;
    };
    var categories = [
      { id: 'all', name: '全部', filter: function(item) { return !isEquipment(item); } },
      { id: 'gem', name: '宝石', filter: function(item) {
          var d = GameData.items.find(function(i) { return i.id === item.id; });
          return d && d.type === 'gem';
        }
      },
      { id: 'potion', name: '药品', filter: function(item) {
          var d = GameData.items.find(function(i) { return i.id === item.id; });
          return d && d.type === 'potion';
        }
      },
      { id: 'material', name: '材料', filter: function(item) {
          var d = GameData.items.find(function(i) { return i.id === item.id; });
          return d && (d.type === 'material' || d.type === 'food');
        }
      },
      { id: 'ticket', name: '门票', filter: function(item) {
          var d = GameData.items.find(function(i) { return i.id === item.id; });
          return d && d.type === 'ticket';
        }
      },
      { id: 'shard', name: '碎片', filter: function(item) {
          var d = GameData.items.find(function(i) { return i.id === item.id; });
          return d && d.type === 'shard';
        }
      }
    ];

    var catBtns = '<div style="display:flex; gap:5px; margin-bottom:10px;">';
    categories.forEach(function(cat) {
      catBtns += '<button class="btn-small bag-cat-btn" data-cat="' + cat.id + '">' + cat.name + '</button>';
    });
    catBtns += '</div>';

    var renderItems = function(filterCat) {
      var cat = categories.find(function(c) { return c.id === filterCat; }) || categories[0];
      var filtered = inventory.filter(function(item) {
        return cat.filter(item);
      });
      if (filtered.length === 0) return '<div>空空如也</div>';
      var html = '';
      filtered.forEach(function(item) {
        var itemData = GameData.items ? GameData.items.find(function(i) { return i.id === item.id; }) : null;
        if (!itemData && GameData.equipmentBase) itemData = GameData.equipmentBase.find(function(e) { return e.id === item.id; });
        // 宝石实例名称
        if (!itemData && item.stat && item.quality) {
          var gemTemplate = (GameData.gemPool || []).find(function(g) { return g.id === item.id; });
          itemData = gemTemplate ? { name: gemTemplate.name, type: 'gem', quality: item.quality } : null;
        }
        // ID→可读名称回退
        var name = itemData ? itemData.name : (function(id) {
          var map = { silver:'银两', gold:'金条', potential:'潜能', exp:'经验' };
          if (map[id]) return map[id];
          // 下划线转中文：herb_golden → 金色草药
          return id.replace(/_/g, ' ');
        })(item.id || '???');
        var quality = itemData ? (itemData.quality || 'white') : 'white';
        var typeIcons = { potion:'💊', material:'🧱', gem:'💎', ticket:'🎫', shard:'🔮', tool:'🔧', food:'🍖', book:'📖' };
        var icon = (itemData && typeIcons[itemData.type]) || '📦';
        var isPotion = itemData && itemData.type === 'potion';
        var isBox = itemData && itemData.type === 'box';
        var isShard = itemData && itemData.type === 'shard';
        html += '<div class="list-item">' +
          '<div>' + icon + ' <span style="color:' + ui.getQualityColor(quality) + ';">' + name + '</span> ' + (item.count > 1 ? '×' + item.count : '') + '</div>' +
          '<div>' +
            (isPotion || isBox ? '<button class="btn-small bag-use-btn" data-item-id="' + item.id + '">使用</button>' : '') +
            (isShard ? '<button class="btn-small bag-enlighten-btn" data-item-id="' + item.id + '">参悟</button>' : '') +
            (isShard && item.count >= 5 ? '<button class="btn-small bag-compose-btn" data-item-id="' + item.id + '">合成</button>' : '') +
            (item.id === 'token_weihu_piece' && item.count >= 5 ? '<button class="btn-small ticket-compose-btn" data-item-id="' + item.id + '">合成(5→1)</button>' : '') +
            (item.id === 'token_hala_piece' && item.count >= 5 ? '<button class="btn-small ticket-compose-btn" data-item-id="' + item.id + '">合成(5→1)</button>' : '') +
            '<button class="btn-small bag-detail-btn" data-item-id="' + item.id + '">详情</button>' +
            '<button class="btn-small bag-sell-btn" data-item-id="' + item.id + '">出售</button>' +
          '</div>' +
        '</div>';
      });
      return html;
    };

    var nonEquipCount = inventory.filter(function(i) { return !isEquipment(i); }).length;
    var craftableItems = inventory.filter(function(i) {
      var d = GameData.items.find(function(di) { return di.id === i.id; });
      return (d && d.type === 'shard' && i.count >= 5);
    });
    // 宝石合成检查：同品质3颗可合成
    var gemGroups = {};
    inventory.forEach(function(i) {
      var d = GameData.items.find(function(di) { return di.id === i.id; });
      if (d && d.type === 'gem' && i.count >= 3) {
        var key = i.id + '_' + (i.quality || 'white');
        if (!gemGroups[key]) gemGroups[key] = { item: i, data: d, count: i.count, quality: i.quality };
      }
    });
    var gemCraftKeys = Object.keys(gemGroups);
    var craftHtml = '';
    if (craftableItems.length > 0) {
      craftHtml = '<div style="margin-bottom:8px; padding:6px 10px; background:rgba(200,160,50,0.1); border:1px solid #c8960c; border-radius:4px;">'
        + '<span style="color:#c8960c; font-weight:700;">🔧 可合成：</span>'
        + (craftableItems.length > 0 ? craftableItems.map(function(ci) {
            var cd = GameData.items.find(function(di) { return di.id === ci.id; });
            return '<button class="btn-small bag-compose-btn" data-item-id="' + ci.id + '" style="margin:2px; background:#c8960c; color:#fff;">' + (cd?cd.name:ci.id) + '</button>';
          }).join('') + '<span style="font-size:11px; color:#8a7a52; margin-left:2px;">（5碎片=1装备）</span>' : '')
        + (gemCraftKeys.length > 0 ? gemCraftKeys.map(function(k) {
            var g = gemGroups[k];
            var qualities = ['white','green','blue','purple','orange','red'];
            var nextIdx = qualities.indexOf(g.quality) + 1;
            var nextQ = nextIdx < qualities.length ? qualities[nextIdx] : null;
            if (!nextQ) return '';
            return '<button class="btn-small gem-craft-btn" data-gem-id="' + g.item.id + '" data-quality="' + g.quality + '" style="margin:2px; background:#7d4aad; color:#fff;">' + g.data.name + '(' + g.quality + ')×3→' + nextQ + '</button>';
          }).join('') + '<span style="font-size:11px; color:#8a7a52; margin-left:2px;">（3颗=1颗高品）</span>' : '')
        + '</div>';
    }
    return '<div class="panel-card">' +
        '<div class="panel-title" title="背包存放消耗品、材料、宝石、碎片。装备请前往「装备」页面管理。碎片5个可合成，宝石3颗可合成更高品质。">🎒 背包 (' + nonEquipCount + '/' + maxSlots + ')</div>' +
        craftHtml +
        catBtns +
        '<div id="bag-items-container">' +
          '<div id="bag-items-list">' + renderItems('all') + '</div>' +
        '</div>' +
      '</div>';
  },

  useItem(engine, ui, itemId) {
    const player = engine.getState('player');
    const item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item) return;
    const itemData = GameData.items.find(function(i) { return i.id === itemId; });
    if (!itemData) return;
    if (itemData.type === 'gem') {
      ToastManager.show('请前往装备页面进行镶嵌操作');
      ui.renderPage('equip');
      return;
    }
    // FIX-2：银票兑换
    if (itemId === 'silver_bill') {
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
      player.silver += 5000;
      engine.setState('player', player);
      ToastManager.show('兑换成功！获得5000银两');
      engine.addLog('你兑换了银票，获得5000银两。');
      ui.renderPage('bag');
      return;
    }
    if (itemData.type === 'box' || itemData.type === 'consumable') {
      // 消耗品/宝箱类：打开获得随机奖励
      if (itemData.type === 'consumable') {
        item.count--;
        if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
        // 随机奖励：银两100-500 + 随机小药品
        var silverGain = window.Utils.randomInt(100, 500);
        player.silver += silverGain;
        var possiblePotions = ['potion_hp_s','potion_mp_s','potion_hp_m'];
        var potionId = possiblePotions[Math.floor(Math.random() * possiblePotions.length)];
        var existing = player.inventory.find(function(i) { return i.id === potionId; });
        if (existing) existing.count++; else player.inventory.push({ id: potionId, count: 1 });
        engine.setState('player', player);
        ToastManager.show('打开' + itemData.name + '，获得银两' + silverGain + '和药品');
        engine.addLog('你打开了' + itemData.name + '。');
        ui.renderPage('bag');
        return;
      }
      BagPage._openBox(engine, ui, item, itemData);
      return;
    }
    if (itemData.type === 'potion') {
      if (itemData.effect && itemData.effect.hp) player.hp = Math.min(player.maxHp, player.hp + itemData.effect.hp);
      if (itemData.effect && itemData.effect.mp) player.mp = Math.min(player.maxMp, player.mp + itemData.effect.mp);
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
      engine.setState('player', player);
      ToastManager.show('使用 ' + itemData.name);
      engine.addLog('你使用了' + itemData.name + '。');
      ui.renderPage('bag');
      return;
    }
    ToastManager.show('该物品无法直接使用');
  },

  equipItem(engine, ui, itemId) {
    const player = engine.getState('player');
    const itemIndex = player.inventory.findIndex(function(i) { return i.id === itemId; });
    if (itemIndex === -1) return;
    const item = player.inventory[itemIndex];
    const itemData = GameData.items.find(function(i) { return i.id === itemId; });
    if (itemData && itemData.type === 'gem') {
      ToastManager.show(window.Utils.getSystemText('gemNeedSocket', '宝石无法直接装备，请在装备详情中镶嵌'));
      return;
    }
    let equipData = item._equipData || (GameData.equipmentBase ? GameData.equipmentBase.find(function(e) { return e.id === itemId; }) : null);
    if (!equipData) return;
    const slotMap = { weapon: 'weapon', armor: 'armor', pants: 'pants', necklace: 'necklace', ring: 'ring', shoes: 'shoes' };
    const slot = slotMap[equipData.type];
    if (!slot) return;
    const oldEquip = player.equipment[slot];
    if (oldEquip) {
      const oldId = typeof oldEquip === 'object' ? oldEquip.id : oldEquip;
      const oldAffixes = (typeof oldEquip === 'object' && oldEquip.affixes) ? oldEquip.affixes : [];
      const oldEnhance = (typeof oldEquip === 'object' && oldEquip.enhanceLevel) ? oldEquip.enhanceLevel : 0;
      const oldGems = (typeof oldEquip === 'object' && oldEquip.gems) ? oldEquip.gems : [];
      const returnedItem = { id: oldId, count: 1, enhanceLevel: oldEnhance, gems: oldGems, affixes: oldAffixes };
      if (oldEquip._equipData) returnedItem._equipData = oldEquip._equipData;
      player.inventory.push(returnedItem);
    }
    player.equipment[slot] = { id: itemId, data: equipData, enhanceLevel: item.enhanceLevel || 0, gems: item.gems || [], affixes: item.affixes || [] };
    player.inventory.splice(itemIndex, 1);
    engine.setState('player', player);
    ui.updateQuestProgress('equip_slot', slot, 1);  // 新增：通知任务系统
    ToastManager.show('装备 ' + equipData.name);
    ui.renderPage('bag');
  },

  showEquipDetail(engine, ui, itemId) {
    const player = engine.getState('player');
    const item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item) return;
    const equipData = item._equipData || (GameData.equipmentBase ? GameData.equipmentBase.find(function(e) { return e.id === itemId; }) : null);
    if (!equipData) return;
    const enhanceLv = item.enhanceLevel || 0;
    const maxSlots = equipData.gemSlots ? (equipData.gemSlots.max || 2) : 2;
    const currentGems = item.gems || [];
    // 装备对比：与当前穿戴的同部位装备比较
    var compareHtml = '';
    var curEquip = player.equipment && player.equipment[equipData.type];
    if (curEquip) {
      var curData = (typeof curEquip === 'object') ? (curEquip._equipData || curEquip) : (GameData.equipmentBase ? GameData.equipmentBase.find(function(e) { return e.id === curEquip; }) : null);
      if (curData) {
        var cmp = function(newVal, curVal) {
          if (newVal > curVal) return ' <span class="equip-compare-mini better">↑+' + (newVal - curVal) + '</span>';
          if (newVal < curVal) return ' <span class="equip-compare-mini worse">↓' + (newVal - curVal) + '</span>';
          return '';
        };
        compareHtml = '<div style="margin-top:6px; padding:6px 8px; background:rgba(0,0,0,0.05); border-radius:4px; font-size:12px;">'
          + '<strong>当前穿戴：</strong>' + curData.name
          + '<br>攻击：' + (curData.baseAttack || 0) + cmp(equipData.baseAttack || 0, curData.baseAttack || 0)
          + ' | 防御：' + (curData.baseDefense || 0) + cmp(equipData.baseDefense || 0, curData.baseDefense || 0)
          + '</div>';
      }
    }
    var desc = equipData.desc || '暂无描述';
    var html = '<div style="line-height:1.8;">' +
      '<p><strong style="color:' + ui.getQualityColor(equipData.quality) + ';">' + equipData.name + '</strong> +' + enhanceLv + '</p>' +
      '<p style="font-size:12px; color:#5a4a32;">' + desc + '</p>' +
      '<p>品质：' + equipData.quality + ' | 类型：' + equipData.type + '</p><hr>' +
      '<p>攻击：' + (equipData.baseAttack || 0) + '</p>' +
      '<p>防御：' + (equipData.baseDefense || 0) + '</p>' +
      '<p>生命：' + (equipData.baseHp || 0) + '</p>' +
      '<p>内力：' + (equipData.baseMp || 0) + '</p>' +
      '<p>孔位：' + currentGems.length + '/' + maxSlots + '</p>' +
      '<p>已镶嵌宝石：' + (currentGems.length > 0 ? currentGems.map(function(g) { return (GameData.items.find(function(i){ return i.id===g.id; }) || {}).name || g.id; }).join('、') : '无') + '</p>' +
      compareHtml +
      '</div>' +
      '<div class="modal-buttons">' +
        '<button class="btn btn-primary" id="equip-detail-goto">前往装备页面管理</button>' +
        '<button class="btn" id="equip-detail-close">关闭</button>' +
      '</div>';
    ModalManager.show(html, '装备详情');
    document.getElementById('equip-detail-close').addEventListener('click', function() { ModalManager.hide(); });
    document.getElementById('equip-detail-goto').addEventListener('click', function() { ModalManager.hide(); UIRenderer.renderPage('equip'); });
  },

  sellItem(engine, ui, itemId) {
    var player = engine.getState('player');
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item) return;
    var itemData = GameData.items.find(function(i) { return i.id === itemId; });
    var price = itemData ? (itemData.sellPrice || 10) : 10;
    if (item._equipData) {
      price += (item._equipData.enhanceLevel || 0) * 50;
      price += (item._equipData.gems ? item._equipData.gems.length * 100 : 0);
    }
    item.count--;
    if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
    player.silver = (player.silver || 0) + price;
    engine.setState('player', player);
    ToastManager.show('出售成功，获得 ' + price + ' 银两');
    ui.renderPage('bag');
  },

  addItemToInventory(engine, itemId, count) {
    var player = engine.getState('player');
    var existing = player.inventory.find(function(i) { return i.id === itemId; });
    if (existing) existing.count += count;
    else player.inventory.push({ id: itemId, count: count });
    engine.setState('player', player);
  },

  addItemsToInventory(engine, items) {
    var player = engine.getState('player');
    items.forEach(function(it) {
      var existing = player.inventory.find(function(i) { return i.id === it.id; });
      if (existing) existing.count += (it.count || 1);
      else player.inventory.push({ id: it.id, count: it.count || 1 });
    });
    engine.setState('player', player);
  },

  composeShard(engine, ui, itemId) {
    var player = engine.getState('player');
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item || item.count < 5) { ToastManager.show('需要5个碎片才能合成'); return; }
    item.count -= 5;
    if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
    var quality = 'blue';
    var generated = window.Utils.generateRandomEquip(quality, player.level || 30);
    if (generated) {
      player.inventory.push({ id: generated.id, count: 1, _equipData: generated });
      ToastManager.show('合成成功！获得 ' + generated.name);
    }
    engine.setState('player', player);
  },

  // ===== 碎片参悟 =====
  enlightenShard(engine, ui, itemId) {
    var player = engine.getState('player');
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item || item.count < 1) return;
    var shardData = GameData.items.find(function(i) { return i.id === itemId; });
    if (!shardData || !shardData.targetSkill) { ToastManager.show('此碎片不可参悟'); return; }
    var targetSkillId = shardData.targetSkill;
    var costPot = 300;
    var costSilver = 2000;
    if (player.potential < costPot) { ToastManager.show('潜能不足（需'+costPot+'）'); return; }
    if (player.silver < costSilver) { ToastManager.show('银两不足（需'+costSilver+'）'); return; }
    player.potential -= costPot;
    player.silver -= costSilver;
    item.count--;
    if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
    var roll = Math.random() * 100;
    var fragCount = item.count + 1;
    var bonusChance = Math.min(30, fragCount * 3);
    if (roll < 15 + bonusChance) {
      player._enlightenBuff = { skillId: targetSkillId, multiplier: 1.5, battles: 1 };
      ToastManager.show('顿悟！下一场战斗中「' + (GameData.skills.find(function(s){return s.id===targetSkillId})||{}).name + '」伤害+50%');
      engine.addLog('碎片参悟——顿悟！');
    } else if (roll < 40 + bonusChance) {
      var targetSkill = player.skills.find(function(s) { return s.id === targetSkillId; });
      if (targetSkill) {
        if (!targetSkill.hiddenPassive) targetSkill.hiddenPassive = '';
        var passives = ['dmgUp', 'critUp', 'dodgeUp', 'lifestealUp', 'regenUp'];
        var picked = passives[Math.floor(Math.random()*passives.length)];
        targetSkill.hiddenPassive = picked;
        ToastManager.show('小悟！「' + (GameData.skills.find(function(s){return s.id===targetSkillId})||{}).name + '」解锁隐藏被动「' + picked + '」');
        engine.addLog('碎片参悟——小悟！解锁隐藏被动。');
      } else {
        player.potential += Math.floor(costPot * 0.5);
        ToastManager.show('寻常参悟，返还50%潜能');
      }
    } else if (roll < 55 + bonusChance) {
      player.potential += Math.floor(costPot * 0.5);
      ToastManager.show('寻常参悟，返还50%潜能');
    } else {
      if (roll > 90) {
        player.mp = Math.floor(player.maxMp * 0.5);
        ToastManager.show('走火入魔！内力减半');
        engine.addLog('碎片参悟——走火入魔！内力减半。');
      } else {
        ToastManager.show('参悟未获领悟');
      }
    }
    engine.setState('player', player);
    ui.renderPage('bag');
  },

  _openBox(engine, ui, item, boxData) {
    const player = engine.getState('player');
    const boxName = boxData.name;

    // FIX-3：紫色材料自选箱
    if (boxData.id === 'mat_purple_choice') {
      var purpleMats = (GameData.items || []).filter(function(i) { return i.type === 'material' && i.quality === 'purple'; });
      if (purpleMats.length === 0) { ToastManager.show('没有可选材料'); return; }
      var matHtml = '<div style=\"max-height:300px;overflow-y:auto;\">';
      purpleMats.forEach(function(m) { matHtml += '<div class=\"list-item\"><span>' + m.name + '</span><button class=\"btn-small pick-mat-btn\" data-mat-id=\"' + m.id + '\">选择</button></div>'; });
      matHtml += '</div><div class=\"modal-buttons\"><button class=\"btn\" id=\"mat-close\">关闭</button></div>';
      ModalManager.show(matHtml, '选择紫色材料');
      document.getElementById('mat-close').addEventListener('click', function() { ModalManager.hide(); });
      document.querySelectorAll('.pick-mat-btn').forEach(function(btn) { btn.addEventListener('click', function(e) {
        var matId = e.target.dataset.matId;
        var ex = player.inventory.find(function(i) { return i.id === matId; });
        if (ex) ex.count++; else player.inventory.push({ id: matId, count: 1 });
        item.count--;
        if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== item.id; });
        engine.setState('player', player);
        ModalManager.hide();
        ToastManager.show('获得 ' + (GameData.items.find(function(i){return i.id===matId;})||{}).name);
        ui.renderPage('bag');
      });});
      return;
    }

    if (boxData.id === 'equip_white_random') {
      const templates = ItemsData.equipmentTemplates;
      if (templates.length === 0) { ToastManager.show('装备模板为空'); return; }
      const template = window.Utils.randomPick(templates);
      const instance = window.Utils.generateEquipInstance(template.id);
      if (instance) {
        player.inventory.push({ id: instance.id, count: 1, _equipData: instance });
        ToastManager.show(`获得 ${instance.name}`);
      }
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== item.id);
      engine.setState('player', player);
      ui.renderPage('bag');
      return;
    }

    // 宝石箱特殊处理
    if (boxData.id === 'gem_box') {
      const gemPool = GameData.gemPool || [];
      if (gemPool.length === 0) { ToastManager.show('宝石池为空'); return; }
      
      // 品质概率：绿50%、蓝35%、紫15%
      const roll = Math.random() * 100;
      let quality = 'green';
      if (roll < 15) quality = 'purple';
      else if (roll < 50) quality = 'blue';
      
      const randomGem = gemPool[Math.floor(Math.random() * gemPool.length)];
      const gemInstance = window.Utils.generateGem(randomGem.id, quality);
      if (gemInstance) {
        // 同名同品质宝石可堆叠
        const existing = player.inventory.find(i => i.id === gemInstance.id && i.quality === quality);
        if (existing) existing.count++;
        else player.inventory.push(gemInstance);
        ToastManager.show(`获得 ${randomGem.name}（${quality}）`);
      }
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== item.id);
      engine.setState('player', player);
      ui.renderPage('bag');
      return;
    }

    const isChoice = boxName.includes('自选');
    const qualityMap = { '绿':'green', '蓝':'blue', '紫':'purple', '橙':'orange', '红':'red' };
    let targetQuality = 'green';
    for (const [ch, q] of Object.entries(qualityMap)) {
      if (boxName.includes(ch)) { targetQuality = q; break; }
    }

    const pool = (GameData.equipmentBase || []).filter(e => {
      if (window.Utils.isEquipType(e.type)) {
        if (e.quality === targetQuality) return true;
      }
      return false;
    });

    if (pool.length === 0) {
      ToastManager.show('宝箱内容为空');
      return;
    }

    if (isChoice) {
      let html = '<div style="max-height:300px; overflow-y:auto;">';
      pool.forEach(eq => {
        html += `<div class="list-item"><span>${eq.name}</span><button class="btn-small box-select-btn" data-eq-id="${eq.id}">选择</button></div>`;
      });
      html += '</div><div class="modal-buttons"><button class="btn" id="box-close">关闭</button></div>';
      ModalManager.show(html, `打开${boxName}`);
      document.getElementById('box-close').addEventListener('click', ModalManager.hide);
      document.querySelectorAll('.box-select-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const eqId = e.target.dataset.eqId;
          const eqData = GameData.equipmentBase.find(e => e.id === eqId);
          if (eqData) {
            const instance = window.Utils.generateEquipInstance(eqData.id);
            if (instance) {
              const affixes = window.Utils.generateEquipmentAffixes(eqData.id);
              const newItem = { id: instance.id, count: 1, _equipData: instance };
              if (affixes.length > 0) newItem.affixes = affixes;
              player.inventory.push(newItem);
            }
            item.count--;
            if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== item.id);
            engine.setState('player', player);
            ToastManager.show(`获得 ${eqData.name}`);
            ModalManager.hide();
            ui.renderPage('bag');
          }
        });
      });
    } else {
      const randomEq = pool[Math.floor(Math.random() * pool.length)];
      player.inventory.push({ id: randomEq.id, count: 1, _equipData: { ...randomEq } });
      item.count--;
      if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== item.id);
      engine.setState('player', player);
      ToastManager.show(`获得 ${randomEq.name}`);
      ui.renderPage('bag');
    }
  },

};