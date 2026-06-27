// js/ui/pages/EquipPage.js
// 装备工坊页面：左侧装备列表 + 右侧详情 + 操作按钮

const EquipPage = {
  selectedItemId: null,
  filterType: 'all',
  qualityCN: { white:'白色', green:'绿色', blue:'蓝色', purple:'紫色', orange:'橙色', red:'红色' },
  filterQuality: 'all',       // 品质筛选

  // ===== E0/E6：统一装备数据读取辅助函数 =====
  // 从背包item或已穿装备对象中提取 equipData（兼容 _equipData / data / 裸装备对象 三种格式）
  _getEquipData: function(item) {
    if (!item) return null;
    return item._equipData || item.data || (item.type ? item : null);
  },
  // 从背包 + 已穿装备栏中查找装备对象
  _findEquipById: function(itemId) {
    var player = GameEngine.getState('player');
    var inv = player.inventory || [];
    var found = inv.find(function(i) { return i.id === itemId; });
    if (found) return found;
    var eq = player.equipment || {};
    for (var slot in eq) {
      var val = eq[slot];
      if (!val || typeof val !== 'object') continue;
      var ed = val._equipData || val.data || val;
      if (val.id === itemId || ed.id === itemId) return val;
    }
    return null;
  },

  render: function(engine, ui) {
    try {
      return this._renderImpl(engine, ui);
    } catch(e) {
      console.error('EquipPage render error:', e);
      return '<div style="padding:20px;color:#cc3232;">装备页面加载失败，请刷新重试</div>';
    }
  },

  _renderImpl: function(engine, ui) {
    var self = this;
    const player = engine.getState('player');
    const inventory = player.inventory || [];
    
    const typeMap = { weapon:'武器', armor:'上衣', pants:'下装', necklace:'项链', ring:'戒指', shoes:'鞋子' };
    const qualityOrder = { white:0, green:1, blue:2, purple:3, orange:4, red:5 };
    
    // 过滤装备：背包 + 已穿装备
    let equips = [];
    let seenIds = {};
    var equipment = player.equipment || {};
    for (var slot in equipment) {
      var eqItem = equipment[slot];
      if (!eqItem || typeof eqItem !== 'object') continue;
      var ed = self._getEquipData(eqItem);
      if (!ed || !ed.type) continue;
      if (self.filterType !== 'all' && ed.type !== self.filterType) continue;
      if (self.filterQuality !== 'all' && ed.quality !== self.filterQuality) continue;
      eqItem._equipped = true;
      eqItem._equipSlot = slot;
      eqItem._displayId = ed.id || slot;
      equips.push(eqItem);
      seenIds[ed.id] = true;
    }
    for (const item of inventory) {
      var ed2 = self._getEquipData(item);
      if (!ed2) continue;
      if (seenIds[ed2.id || item.id]) continue;
      if (self.filterType !== 'all' && ed2.type !== self.filterType) continue;
      if (self.filterQuality !== 'all' && ed2.quality !== self.filterQuality) continue;
      item._displayId = item.id;
      equips.push(item);
    }
    // 按品质降序，同品质按强化降序
    equips.sort(function(a,b) {
      var edA = self._getEquipData(a);
      var edB = self._getEquipData(b);
      var qa = qualityOrder[edA?.quality] || 0;
      var qb = qualityOrder[edB?.quality] || 0;
      if (qa !== qb) return qb - qa;
      return (edB?.enhanceLevel || 0) - (edA?.enhanceLevel || 0);
    });

    // 左侧列表 HTML
    let listHtml = '';
    if (equips.length === 0) {
      listHtml = '<div style="padding:20px;text-align:center;color:#aaa;">暂无符合条件的装备</div>';
    } else {
      for (const item of equips) {
        var ed3 = self._getEquipData(item);
        if (!ed3) continue;
        const prefix = ed3.prefix?.name || '';
        const name = (prefix ? prefix + '·' : '') + ed3.name;
        const enhance = (ed3.enhanceLevel || 0);
        const quality = ed3.quality || 'white';
        const color = ui.getQualityColor(quality);
        let mainStat = '';
        if (ed3.type === 'weapon') mainStat = '攻击 ' + (ed3.baseAttack || 0);
        else if (ed3.type === 'armor') mainStat = '生命 ' + (ed3.baseHp || 0);
        else if (ed3.type === 'pants') mainStat = '内力 ' + (ed3.baseMp || 0);
        else if (ed3.type === 'necklace') mainStat = '攻击 ' + (ed3.baseAttack || 0);
        else if (ed3.type === 'ring') mainStat = '暴击 ' + ((ed3.baseCritRate||0)*100).toFixed(0) + '%';
        else if (ed3.type === 'shoes') mainStat = '防御 ' + (ed3.baseDefense || 0);
        
        const isEquipped = item._equipped;
        var displayId = item._displayId || item.id;
        const selected = (EquipPage.selectedItemId === displayId) ? 'style="border-left:4px solid #c8960c; background:rgba(255,248,220,0.8);"' : '';
        listHtml += `
          <div class="list-item" ${selected} data-item-id="${displayId}" style="cursor:pointer;">
            <div>
              <span style="color:${color}; font-weight:bold;">${name}</span>
              ${enhance > 0 ? '<span style="color:#aaa; margin-left:4px;">+'+enhance+'</span>' : ''}
              ${isEquipped ? '<span style="color:#c8960c; margin-left:4px; font-size:10px;">[已装备]</span>' : ''}
              <div style="font-size:11px; color:#5a4a32;">${typeMap[ed3.type] || ed3.type}｜${mainStat}</div>
            </div>
          </div>`;
      }
    }

    // 部位筛选按钮
    const typeBtns = ['all','weapon','armor','pants','necklace','ring','shoes'];
    const typeNames = ['全部','武器','上衣','下装','项链','戒指','鞋子'];
    let typeBar = '';
    for (let i=0; i<typeBtns.length; i++) {
      const active = EquipPage.filterType === typeBtns[i] ? 'style="font-weight:bold; border-bottom:2px solid #4b3721;"' : '';
      typeBar += '<button class="btn-small equip-filter-type" data-type="'+typeBtns[i]+'" '+active+'>'+typeNames[i]+'</button>';
    }
    const qualityBtns = ['all','white','green','blue','purple','orange','red'];
    const qualityNames = ['全部','白','绿','蓝','紫','橙','红'];
    let qualityBar = '';
    for (let i=0; i<qualityBtns.length; i++) {
      const active = EquipPage.filterQuality === qualityBtns[i] ? 'style="font-weight:bold; border-bottom:2px solid #4b3721;"' : '';
      qualityBar += '<button class="btn-small equip-filter-quality" data-quality="'+qualityBtns[i]+'" '+active+'>'+qualityNames[i]+'</button>';
    }

    // 右侧详情
    let detailHtml = '';
    if (EquipPage.selectedItemId) {
      var foundItem = self._findEquipById(EquipPage.selectedItemId);
      if (foundItem && self._getEquipData(foundItem)) {
        detailHtml = self._renderDetailImpl(engine, ui, foundItem);
      } else {
        EquipPage.selectedItemId = null;
        detailHtml = '<div style="padding:20px;color:#aaa;">请从左侧选择一件装备</div>';
      }
    } else if (equips.length > 0) {
      var firstId = equips[0]._displayId || equips[0].id;
      EquipPage.selectedItemId = firstId;
      detailHtml = self._renderDetailImpl(engine, ui, equips[0]);
    } else {
      detailHtml = '<div style="padding:20px;color:#aaa;">背包中没有装备</div>';
    }

    return `
      <div style="display:flex; flex-direction:column; height:100%; overflow:hidden;">
        <div style="flex-shrink:0; padding:6px 8px; border-bottom:1px solid rgba(75,55,33,0.2); background:rgba(255,254,249,0.95);">
          <div style="margin-bottom:4px;">${typeBar}</div>
          <div>${qualityBar}</div>
        </div>
        <div style="flex:1; display:flex; overflow:hidden;">
          <div style="width:45%; min-width:140px; border-right:1px solid rgba(75,55,33,0.2); overflow-y:auto; padding:8px;">
            ${listHtml}
          </div>
          <div style="flex:1; overflow-y:auto; padding:8px;">
            ${detailHtml}
          </div>
        </div>
      </div>
    `;
  },

  renderDetail: function(engine, ui, item) {
    return this._renderDetailImpl(engine, ui, item);
  },

  _renderDetailImpl: function(engine, ui, item) {
    var self = this;
    var ed = self._getEquipData(item);
    if (!ed) return '<div style="padding:20px;color:#cc3232;">装备数据异常</div>';
    const prefix = ed.prefix?.name || '';
    const name = (prefix ? prefix + '·' : '') + ed.name;
    const enhance = ed.enhanceLevel || 0;
    const quality = ed.quality || 'white';
    const color = ui.getQualityColor(quality);
    
    let prefixDesc = '';
    if (ed.prefix) {
      const preDef = EquipPage.getPrefixEffect(ed.prefix.name, ed.prefix.level || ed.prefixLevel || 1);
      prefixDesc = preDef ? '（'+ed.prefix.name+' '+(ed.prefix.level||ed.prefixLevel)+'档：'+preDef+'）' : '';
    }

    let baseStats = '';
    if (ed.type === 'weapon') {
      baseStats += '攻击力：+'+(ed.baseAttack || 0)+'<br>';
      baseStats += '伤害加成：+'+(((ed.baseDmgBonus||0)*100).toFixed(0))+'%<br>';
    } else if (ed.type === 'armor') {
      baseStats += '生命：+'+(ed.baseHp || 0)+'<br>';
      baseStats += '防御：+'+(ed.baseDefense || 0)+'<br>';
    } else if (ed.type === 'pants') {
      baseStats += '内力：+'+(ed.baseMp || 0)+'<br>';
      baseStats += '防御：+'+(ed.baseDefense || 0)+'<br>';
    } else if (ed.type === 'necklace') {
      baseStats += '攻击力：+'+(ed.baseAttack || 0)+'<br>';
      baseStats += '伤害加成：+'+(((ed.baseDmgBonus||0)*100).toFixed(0))+'%<br>';
      baseStats += '命中率：+'+(((ed.baseHitRate||0)*100).toFixed(0))+'%<br>';
    } else if (ed.type === 'ring') {
      baseStats += '暴击率：+'+(((ed.baseCritRate||0)*100).toFixed(0))+'%<br>';
      baseStats += '暴击伤害：+'+(((ed.baseCritDamage||0)*100).toFixed(0))+'%<br>';
    } else if (ed.type === 'shoes') {
      baseStats += '防御：+'+(ed.baseDefense || 0)+'<br>';
      baseStats += '闪避率：+'+(((ed.baseDodgeRate||0)*100).toFixed(0))+'%<br>';
    }
    if (ed.special && ed.baseSpecial) {
      const specialName = EquipPage.getSpecialName(ed.special);
      baseStats += specialName+'：+'+(((ed.baseSpecial||0)*100).toFixed(0))+'%<br>';
    }

    // 词条
    let affixHtml = '';
    if (ed.affixes && ed.affixes.length > 0) {
      affixHtml = '<div style="margin-top:6px;"><strong>词条效果：</strong></div>';
      for (var ai = 0; ai < ed.affixes.length; ai++) { var a = ed.affixes[ai];
        const val = a.type === 'percent' ? (a.value + '%') : a.value;
        affixHtml += '<div style="font-size:12px; color:#c87030;">· '+a.name+' +'+val+'</div>';
      }
    } else {
      affixHtml = '<div style="margin-top:6px; color:#aaa;">暂无词条</div>';
    }

    // 宝石
    let gemHtml = '<div style="margin-top:6px;"><strong>宝石镶嵌：</strong></div>';
    const maxSlots = (typeof ed.gemSlots === 'number') ? ed.gemSlots : (ed.gemSlots?.max || 2);
    if (ed.gems && ed.gems.length > 0) {
      for (let i=0; i<maxSlots; i++) {
        if (i < ed.gems.length) {
          const g = ed.gems[i];
          const gemData = GameData.items.find(function(it) { return it.id === g.id; });
          gemHtml += '<div style="font-size:12px;">◉ '+(gemData?.name || g.id)+' ('+g.quality+') '+(gemData?.stat||'')+'+'+g.value+'</div>';
        } else {
          gemHtml += '<div style="font-size:12px; color:#aaa;">○ 空</div>';
        }
      }
    } else {
      for (let i=0; i<maxSlots; i++) gemHtml += '<div style="font-size:12px; color:#aaa;">○ 空</div>';
    }

    var template = ItemsData.equipmentTemplates.find(function(e) { return e.id === ed.baseId; });
    const flavorText = template?.desc || '';

    var displayId = item._displayId || item.id;
    return `
      <div style="line-height:1.8;">
        <div style="font-weight:bold; font-size:16px; color:${color}; margin-bottom:4px;">${name} ${enhance>0?'+'+enhance:''}</div>
        <div style="font-size:12px; color:#5a4a32; margin-bottom:6px;">${flavorText}</div>
        <div style="font-size:12px; margin-bottom:6px;">品质：<span style="color:${color};">${EquipPage.qualityCN[quality] || quality}</span>｜部位：${EquipPage.getTypeName(ed.type)} ${prefixDesc}</div>
        <hr>
        <div><strong>基础属性</strong></div>
        <div style="font-size:13px;">${baseStats}</div>
        ${affixHtml}
        ${gemHtml}
        <div style="margin-top:12px; display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-small" id="equip-detail-equip" data-item-id="${displayId}">装备</button>
          <button class="btn-small" id="equip-detail-enhance" data-item-id="${displayId}">强化</button>
          <button class="btn-small" id="equip-detail-reforge" data-item-id="${displayId}">洗练</button>
          <button class="btn-small" id="equip-detail-socket" data-item-id="${displayId}">镶嵌</button>
          <button class="btn-small" id="equip-detail-decompose" data-item-id="${displayId}">分解</button>
          <button class="btn-small" id="equip-detail-open-slot" data-item-id="${displayId}">开孔</button>
        </div>
      </div>
    `;
  },

  // 获取前缀效果描述
  getPrefixEffect: function(name, level) {
    const defs = {
      '逸动': '每次连击额外增加' + [5,6,7,8,9,10][level-1] + '%暴击几率',
      '残损': '每回合损失' + [1,2,3,4,5,6][level-1] + '%生命，造成攻击伤害' + [2,4,6,8,10,12][level-1] + '%真伤',
      '浴血': '每减少10%生命，额外增加' + [4,5,6,7,8][level-1] + '%暴击率',
      '噬血': '每100臂力额外增加' + [2,3,4,5,6][level-1] + '%吸血',
      '锋锐': '每100臂力额外增加' + [0.5,1,1.5,2,2.5,3][level-1] + '%伤害',
      '均衡': '每100定力额外增加' + [1,1.5,2,2.5,3][level-1] + '%防御',
      '轻盈': '每100身法额外增加' + [0.5,1,1.5,2,2.5,3][level-1] + '%闪避和命中',
      '浑厚': '每100根骨每回合回复' + [1,1.5,2,2.5,3][level-1] + '%生命和内力'
    };
    return defs[name] || '';
  },

  getTypeName: function(type) {
    const map = { weapon:'武器', armor:'上衣', pants:'下装', necklace:'项链', ring:'戒指', shoes:'鞋子' };
    return map[type] || type;
  },

  getSpecialName: function(key) {
    const map = {
      freezeRate: '冰控率', counterRate: '反击率', critRate: '暴击率', pierce: '穿甲率',
      lifesteal: '吸血率', comboRate: '连击率', defenseRate: '防御值', blockRate: '格挡率',
      reflectRate: '反伤率', regen: '回复率', dodgeRate: '闪避率', damageReduction: '减伤率',
      critDamage: '暴击伤害', trueDamage: '真伤率', bleed: '流血率'
    };
    return map[key] || key;
  },

  bindEvents: function(engine, ui) {
    var self = this;
    // 列表点击
    document.querySelectorAll('.list-item[data-item-id]').forEach(function(el) {
      el.addEventListener('click', function() {
        EquipPage.selectedItemId = this.dataset.itemId;
        ui.renderPage('equip');
      });
    });
    // 筛选按钮
    document.querySelectorAll('.equip-filter-type').forEach(function(btn) {
      btn.addEventListener('click', function() {
        EquipPage.filterType = this.dataset.type;
        EquipPage.selectedItemId = null;
        ui.renderPage('equip');
      });
    });
    document.querySelectorAll('.equip-filter-quality').forEach(function(btn) {
      btn.addEventListener('click', function() {
        EquipPage.filterQuality = this.dataset.quality;
        EquipPage.selectedItemId = null;
        ui.renderPage('equip');
      });
    });
    // 操作按钮（使用 data-item-id 属性获取标识）
    var btnEnhance = document.getElementById('equip-detail-enhance');
    var btnReforge = document.getElementById('equip-detail-reforge');
    var btnSocket = document.getElementById('equip-detail-socket');
    var btnDecompose = document.getElementById('equip-detail-decompose');
    var btnOpenSlot = document.getElementById('equip-detail-open-slot');
    var btnEquip = document.getElementById('equip-detail-equip');
    
    var itemId = (btnEnhance && btnEnhance.dataset.itemId) || EquipPage.selectedItemId;
    if (!itemId) return;

    if (btnEnhance) btnEnhance.addEventListener('click', function() {
      var p = GameEngine.getState('player');
      var hasStone = (p.inventory || []).some(function(i) { return i.id && i.id.indexOf('enhance_stone_') === 0; });
      if (!hasStone && (p.silver || 0) < 200) { ToastManager.show('缺少强化石或银两'); return; }
      EnhanceManager.showEnhanceModal(itemId);
    });
    if (btnReforge) btnReforge.addEventListener('click', function() {
      var p = GameEngine.getState('player');
      if ((p.silver || 0) < 500) { ToastManager.show('洗练需要至少500银两'); return; }
      ShopManager.showReforgeModal(itemId);
    });
    if (btnSocket) btnSocket.addEventListener('click', function() {
      EnhanceManager.showSocketModal(itemId);
    });
    if (btnDecompose) btnDecompose.addEventListener('click', function() {
      var foundItem = self._findEquipById(itemId);
      if (!foundItem) { ToastManager.show('装备数据异常'); return; }
      var ed = self._getEquipData(foundItem);
      if (!ed) { ToastManager.show('装备数据异常'); return; }
      if ((ed.enhanceLevel || 0) === 0 && (ed.quality === 'white' || ed.quality === 'green')) {
        ToastManager.show('白/绿品质装备需先强化（至少+1）后才可分解为强化石');
        return;
      }
      EnhanceManager.showDecomposeModal();
    });
    if (btnOpenSlot) btnOpenSlot.addEventListener('click', function() {
      EnhanceManager.openGemSlot(itemId);
      UIRenderer.renderPage('equip');
    });
    if (btnEquip) btnEquip.addEventListener('click', function() {
      EquipPage.equipFromInventory(itemId);
    });
  },

  // 从背包装备物品（统一格式：与 BagPage.equipItem 一致）
  equipFromInventory: function(itemId) {
    var self = this;
    var player = GameEngine.getState('player');
    var item = player.inventory.find(function(i) { return i.id === itemId; });
    if (!item) { ToastManager.show('无法装备此物品'); return; }
    var ed = self._getEquipData(item);
    if (!ed) { ToastManager.show('无法装备此物品'); return; }
    var slot = ed.type;
    var curEquip = player.equipment[slot];
    if (curEquip) {
      var curEd = self._getEquipData(curEquip);
      var curId = typeof curEquip === 'object' ? (curEquip.id || (curEd ? curEd.id : curEquip)) : curEquip;
      var returnedItem = { id: curId, count: 1, enhanceLevel: curEquip.enhanceLevel || 0, gems: curEquip.gems || [], affixes: curEquip.affixes || [] };
      if (curEd) returnedItem._equipData = curEd;
      player.inventory.push(returnedItem);
    }
    player.equipment[slot] = {
      id: itemId,
      _equipData: ed,
      enhanceLevel: ed.enhanceLevel || 0,
      gems: ed.gems || [],
      affixes: ed.affixes || [],
      prefix: ed.prefix,
      prefixLevel: ed.prefixLevel,
      gemSlots: ed.gemSlots,
      quality: ed.quality
    };
    player.inventory = player.inventory.filter(function(i) { return i.id !== itemId; });
    window.Utils.syncPlayerFull(player);
    GameEngine.setState('player', player);
    ToastManager.show('已装备 ' + ed.name);
    if (typeof UIRenderer !== 'undefined') UIRenderer.updateQuestProgress('equip_slot', slot, 1);
    UIRenderer.renderPage('equip');
  },
};