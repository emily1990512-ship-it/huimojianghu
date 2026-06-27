// js/ui/pages/StatusPage.js
// 角色页面渲染 + 属性详解/经脉/称号/生活技能/制作等逻辑

const StatusPage = {
  // ========== 页面渲染 ==========
render(engine, ui) {
    const player = engine.getState('player');
    const stats = window.Utils.getPlayerBaseStats(player);
    const special = window.Utils.getPlayerSpecialStats(player);
    const bestInfo = window.Utils.getBestSkillInfo(player);
    

    
    // P14：直接赋值而不触发 stateChanged 事件，避免渲染循环
    player.maxHp = stats.maxHp;
    if (player.hp > stats.maxHp) player.hp = stats.maxHp;
    player.maxMp = stats.maxMp;
    if (player.mp > stats.maxMp) player.mp = stats.maxMp;
    
    const getEquipName = function(eq) {
      if (!eq) return '无';
      var itemId = typeof eq === 'object' ? eq.id : eq;
      if (typeof eq === 'object' && eq._equipData && eq._equipData.name) return eq._equipData.name;
      if (typeof eq === 'object' && eq.data && eq.data.name) return eq.data.name;
      var fromBase = GameData.equipmentBase ? GameData.equipmentBase.find(function(e) { return e.id === itemId; }) : null;
      if (fromBase && fromBase.name) return fromBase.name;
      var fromItems = GameData.items ? GameData.items.find(function(i) { return i.id === itemId; }) : null;
      if (fromItems && fromItems.name) return fromItems.name;
      return itemId;
    };
    
    // 特殊属性显示
    const specialKeys = [
      { key: 'critRate', name: '暴击率', unit: '%' },
      { key: 'critDamage', name: '暴击伤害', unit: '%' },
      { key: 'comboRate', name: '连击率', unit: '%' },
      { key: 'lifesteal', name: '吸血', unit: '%' },
      { key: 'bleed', name: '流血', unit: '' },
      { key: 'pierce', name: '穿甲', unit: '%' },
      { key: 'trueDamage', name: '真伤', unit: '' },
      { key: 'counterRate', name: '反击率', unit: '%' },
      { key: 'reflectRate', name: '反伤率', unit: '%' },
      { key: 'freezeRate', name: '冰控率', unit: '%' },
      { key: 'regenHp', name: '生命回复', unit: '' },
      { key: 'regenMp', name: '内力回复', unit: '' }
    ];
    
    let specialHtml = '';
    for (let i = 0; i < specialKeys.length; i++) {
      const sk = specialKeys[i];
      const val = special[sk.key] || 0;
      specialHtml = specialHtml + '<div style="display:flex; justify-content:space-between; font-size:12px; padding:2px 0;">'
        + '<span>' + sk.name + '</span>'
        + '<span>' + val + sk.unit + '</span>'
        + '</div>';
    }
    
    const compCost = BalanceData.comprehensionCost(player.comprehension);
    const fortCost = BalanceData.fortuneCost(player.fortune);
    const compMax = player.comprehension >= BalanceData.maxTalent;
    const fortMax = player.fortune >= BalanceData.maxTalent;
    
    return ''
      + '<div class="panel-card">'
      + '<div class="panel-title">角色状态</div>'
      + '<div style="display:flex; justify-content:space-between;">'
      + '<span>' + player.name + '</span>'
      + '<span>等级：' + (player.level || 1) + '</span>'
      + '<span>武学：' + (bestInfo.stageName ? bestInfo.stageName + ' Lv.' + bestInfo.level : '未习武') + '</span>'
      + '<span>称号：' + (player.activeTitle ? (GameData.titles.find(function(t) { return t.id === player.activeTitle; }) || {}).name || '无' : '无') + '</span>'
      + '<button class="btn-small" id="btn-change-title">更换</button>'
      // v3.0: 名望+地位+状态
      + '<div style="margin-top:6px;"><span>📯 江湖名望：</span><span style="font-weight:700;color:#c8960c;">' + (player.renown || 0) + '</span></div>'
      + '<div style="margin-top:2px;"><span>🎋 门派地位：</span><span style="font-weight:700;">' + ({outer:'外门弟子',inner:'内门弟子',disciple:'亲传弟子',elder:'长老',leader:'掌门'}[player.sectRank] || '未入门') + '</span></div>'
      + ((player.injuries || []).length > 0 ? '<div style="margin-top:4px;color:#cc3232;">⚠️ 受伤：' + (player.injuries).map(function(ij){return ({serious:'重伤',internal:'内伤',bone:'骨折',cold:'风寒',light:'轻伤',fatigue:'疲惫'})[ij]||ij;}).join('、') + '</div>' : '') + '</div>'
      + '<hr style="border-color:#1a4a7a;">'
      + '<div class="panel-title">四维属性</div>'
      + '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">'
      + '<div>臂力：' + player.attributes.str + (stats.internalAttrBonus && stats.internalAttrBonus.str > 0 ? ' <span style="color:#c8960c;">(+' + stats.internalAttrBonus.str + ')</span>' : '') + '</div>'
      + '<div>身法：' + player.attributes.agi + (stats.internalAttrBonus && stats.internalAttrBonus.agi > 0 ? ' <span style="color:#c8960c;">(+' + stats.internalAttrBonus.agi + ')</span>' : '') + '</div>'
      + '<div>根骨：' + player.attributes.vit + (stats.internalAttrBonus && stats.internalAttrBonus.vit > 0 ? ' <span style="color:#c8960c;">(+' + stats.internalAttrBonus.vit + ')</span>' : '') + '</div>'
      + '<div>悟性（定力）：' + player.attributes.foc + (stats.internalAttrBonus && stats.internalAttrBonus.foc > 0 ? ' <span style="color:#c8960c;">(+' + stats.internalAttrBonus.foc + ')</span>' : '') + '</div>'
      + '</div>'
      + '<div>可分配点数：' + player.freeAttrPoints + '</div>'
      + (player.freeAttrPoints > 0 ? '<button class="btn-small" id="btn-alloc-points">分配属性点</button>' : '')
      + '<hr style="border-color:#1a4a7a;">'
      + '<div class="panel-title">辅助天赋</div>'
      + '<div style="display:flex; justify-content:space-between; align-items:center; padding:4px 0;">'
      + '<span>悟性：' + player.comprehension + '/100（潜能消耗减免' + Math.floor(player.comprehension * 0.5) + '%）</span>'
      + (compMax ? '<span style="color:#6bff6b;">已满</span>' : '<button class="btn-small" id="btn-upgrade-comprehension">升级(' + compCost + '潜能)</button>')
      + '</div>'
      + '<div style="display:flex; justify-content:space-between; align-items:center; padding:4px 0;">'
      + '<span>福缘：' + player.fortune + '/100（奇遇+' + (player.fortune * 0.3).toFixed(1) + '% 掉落+' + (player.fortune * 0.5).toFixed(1) + '%）</span>'
      + (fortMax ? '<span style="color:#6bff6b;">已满</span>' : '<button class="btn-small" id="btn-upgrade-fortune">升级(' + fortCost + '潜能)</button>')
      + '</div>'
      + '<hr style="border-color:#1a4a7a;">'
      + '<div class="panel-title">穿戴装备</div>'
      + '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">'
      + '<div>武器：' + getEquipName(player.equipment.weapon) + (player.equipment.weapon ? ' <button class="btn-small status-unequip-btn" data-slot="weapon">卸下</button>' : '') + '</div>'
      + '<div>上衣：' + getEquipName(player.equipment.armor) + (player.equipment.armor ? ' <button class="btn-small status-unequip-btn" data-slot="armor">卸下</button>' : '') + '</div>'
      + '<div>下装：' + getEquipName(player.equipment.pants) + (player.equipment.pants ? ' <button class="btn-small status-unequip-btn" data-slot="pants">卸下</button>' : '') + '</div>'
      + '<div>项链：' + getEquipName(player.equipment.necklace) + (player.equipment.necklace ? ' <button class="btn-small status-unequip-btn" data-slot="necklace">卸下</button>' : '') + '</div>'
      + '<div>戒指：' + getEquipName(player.equipment.ring) + (player.equipment.ring ? ' <button class="btn-small status-unequip-btn" data-slot="ring">卸下</button>' : '') + '</div>'
      + '<div>鞋子：' + getEquipName(player.equipment.shoes) + (player.equipment.shoes ? ' <button class="btn-small status-unequip-btn" data-slot="shoes">卸下</button>' : '') + '</div>'
      + '</div>'
      + '<hr style="border-color:#1a4a7a;">'
      + '<div class="panel-title">战斗属性</div>'
      + '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">'
      + '<div>❤️ 生命：' + player.hp + '/' + stats.maxHp + '</div>'
      + '<div>💧 内力：' + player.mp + '/' + stats.maxMp + '</div>'
      + '<div>⚔️ 攻击：' + stats.attack + '</div>'
      + '<div>🛡️ 防御：' + stats.defense + '</div>'
      + '<div>🎯 命中：' + stats.hitRate.toFixed(1) + '%</div>'
      + '<div>💨 闪避：' + stats.dodgeRate.toFixed(1) + '%</div>'
      + '<div style="font-size:11px; color:#8a7a52;">实际命中率 = 命中 / (命中+闪避)</div>'
      + '</div>'
      + '<hr style="border-color:#1a4a7a;">'
      + '<div class="panel-title">特殊属性</div>'
      + specialHtml
      + '<hr style="border-color:#1a4a7a;">'
      + '<div style="display:flex; gap:8px;">'
      + '<button class="btn-small" id="btn-attr-detail">属性详解</button>'
      + '<button class="btn-small" id="btn-meridian">经脉</button>'
      + '<button class="btn-small" id="btn-life-skills">生活技能</button>'
      + (player.sect ? '<button class="btn-small" id="btn-defect" style="background:#a52a2a;color:#fff;">叛逃</button>' : (player.defectedFromSect ? '<span style="font-size:11px; color:#c8960c;">江湖散人（前' + player.defectedFromSect + '弟子）</span>' : ''))
      + '</div>'
      + '</div>';
  },

  // ========== 属性详解弹窗 ==========
  showAttrDetailModal(engine, ui) {
    const player = engine.getState('player');
    const attributes = player.attributes;
    const str = attributes.str || 10;
    const agi = attributes.agi || 10;
    const vit = attributes.vit || 10;
    const int = player.comprehension || 10;
    const luck = player.fortune || 10;

    const content = `
      <div style="line-height:1.8; font-size:13px;">
        <p><strong>臂力</strong>（当前 ${str} 点）</p>
        <p style="margin-left:12px;">攻击力+${(str * 1.5).toFixed(1)}（每点+1.5），招架率+${(str * 0.3).toFixed(1)}%（每点+0.2%）</p>
        <p><strong>身法</strong>（当前 ${agi} 点）</p>
        <p style="margin-left:12px;">命中率+${(agi * 0.8).toFixed(1)}%（每点+0.8%），闪避率+${(agi * 0.25).toFixed(1)}%（每点+0.25%），影响先手值</p>
        <p><strong>根骨</strong>（当前 ${vit} 点）</p>
        <p style="margin-left:12px;">防御力+${(vit * 1.2).toFixed(1)}（每点+1.2），生命上限+${vit * 12}（每点+12），内力上限+${vit * 8}（每点+8）</p>
        <p><strong>定力（悟性）</strong>（当前 ${int} 点）</p>
        <p style="margin-left:12px;">暴击率+${(int * 0.1).toFixed(1)}%（每点+0.1%），修炼潜能消耗-${(int * 0.8).toFixed(1)}%（每点+0.8%）</p>
        <p><strong>福缘</strong>（当前 ${luck} 点）</p>
        <p style="margin-left:12px;">奇遇触发率+${(luck * 0.8).toFixed(1)}%（每点+0.8%），装备掉落率+${(luck * 0.8).toFixed(1)}%</p>
        <hr style="border-color:#1a4a7a;">
        <p><strong>特殊属性说明</strong></p>
        <p style="margin-left:12px;">暴击率：普通攻击时触发暴击的概率，暴击造成额外伤害</p>
        <p style="margin-left:12px;">暴击伤害：暴击时的伤害倍率（基础150%）</p>
        <p style="margin-left:12px;">连击率：攻击后触发额外一次攻击的概率</p>
        <p style="margin-left:12px;">吸血率：造成伤害时，将伤害的一定百分比转化为自身生命</p>
        <p style="margin-left:12px;">穿甲率：攻击时无视目标一定百分比的防御力</p>
        <p style="margin-left:12px;">真伤率：攻击时额外附带攻击力一定百分比的真实伤害，无视防御</p>
        <p style="margin-left:12px;">反击率：受到攻击时有概率立即反击</p>
        <p style="margin-left:12px;">反伤率：将受到的伤害按比例反弹给攻击者</p>
        <p style="margin-left:12px;">冰控率：攻击时有概率冰冻目标1回合</p>
        <p style="margin-left:12px;">减伤率：受到的最终伤害降低</p>
        <p style="margin-left:12px;">格挡率：受到攻击时有概率格挡，减免30%伤害</p>
        <p style="margin-left:12px;">回复生命/内力：每回合自动回复最大生命/内力的一定百分比</p>
        <p style="margin-left:12px;">无视闪避率：攻击时无视目标一定百分比的闪避率</p>
        <p style="margin-left:12px;">闪避后反击率：成功闪避后，有概率立即对攻击者进行一次普攻</p>
        <p style="margin-left:12px;">必中概率：攻击时有概率使本次攻击必定命中（独立判定）</p>
        <p style="margin-left:12px;">命中率/闪避率：实际命中率 = 命中率 / (命中率 + 闪避率)，无绝对命中或闪避</p>
        <hr style="border-color:#1a4a7a;">
        <p><strong>装备强化品质参考</strong></p>
        <p style="margin-left:12px; font-size:11px;">白色+0~+3 | 绿色+4~+6 | 蓝色+7~+9 | 紫色+10~+12 | 橙色+13~+15 | 红色+16~+18</p>
        <p style="margin-left:12px; font-size:11px;">红装+18武器：攻击300 伤害+25% ｜ 上衣：生命800 防御150</p>
        <p style="margin-left:12px; font-size:11px;">项链+18红：攻击150 伤害+10% ｜ 戒指：暴击8% 暴伤50% ｜ 鞋子：防御80 闪避15%</p>
        <p><strong>宝石品质参考</strong></p>
        <p style="margin-left:12px; font-size:11px;">白10 绿20 蓝30 紫40 橙50 红60（基础属性）</p>
        <p style="margin-left:12px; font-size:11px;">暴击/连击/反击/穿甲：5%~20% ｜ 暴伤：50~200% ｜ 吸血/真伤/冰控/闪避：2~15% ｜ 回血/回内：1~10%</p>
      </div>
      <div class="modal-buttons">
        <button class="btn" id="attr-detail-close">关闭</button>
      </div>
    `;
    ModalManager.show(content, '属性详解');
    document.getElementById('attr-detail-close').addEventListener('click', () => ModalManager.hide());
  },

  // ========== 经脉管理弹窗 ==========
  showMeridianModal(engine, ui) {
    const player = engine.getState('player');
    const meridians = player.meridians || { ren: 0, du: 0, chong: 0, dai: 0 };
    const zhenyuan = player.zhenyuan || 0;
    
    const meridianNames = {
      ren: '任脉（兵械伤害+1%/级）',
      du: '督脉（拳脚伤害+1%/级）',
      chong: '冲脉（防御+3%，生命内力+2%/级）',
      dai: '带脉（经验潜能+3%/级）'
    };
    
    let html = `
      <div style="line-height:1.8;">
        <p>当前真元：<strong>${zhenyuan}</strong></p>
        <p style="font-size:12px; color:#aaa;">升级规则：任意两条经脉等级差≤2，冲脉与任督平均等级差≤1</p>
        <div style="margin-top:15px;">
    `;
    
    var acupoints = player.meridianAcupoints || { ren:[false,false,false], du:[false,false,false], chong:[false,false,false], dai:[false,false,false] };
    var acuData = (GameData.acupointData && GameData.acupointData.acupoints) ? GameData.acupointData.acupoints : {};
    var activeCount = 0;
    ['ren','du','chong','dai'].forEach(function(m) { if (acupoints[m]) acupoints[m].forEach(function(a) { if (a) activeCount++; }); });
    var maxActive = (GameData.acupointData && GameData.acupointData.maxActiveAcupoints) || 6;
    ['ren', 'du', 'chong', 'dai'].forEach(id => {
      const level = meridians[id] || 0;
      const maxLevel = 9;
      const costTable = GameData.meridians?.costTable || [];
      const nextCost = level < maxLevel ? costTable.find(c => c.level === level + 1)?.cost || '--' : '--';
      html += `
        <div style="margin-bottom:10px; padding:8px; background:#1a1a2e; border-radius:8px;">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div>
              <div><strong>${meridianNames[id]}</strong></div>
              <div style="font-size:12px; color:#aaa;">等级 ${level}/${maxLevel} ｜ 下一级消耗 ${nextCost} 真元</div>
            </div>
            <button class="btn-small meridian-upgrade-btn" data-meridian="${id}" ${level >= maxLevel ? 'disabled' : ''}>升级</button>
          </div>`;
      if (level >= maxLevel && acuData[id]) {
        html += '<div style="margin-top:8px; display:flex; gap:5px; flex-wrap:wrap;">';
        acuData[id].forEach(function(ac, idx) {
          var isActive = acupoints[id] && acupoints[id][idx];
          var canActivate = !isActive && activeCount < maxActive;
          var matText = ac.cost && ac.cost.materials ? ac.cost.materials.map(function(m) { var item = GameData.items.find(function(i){return i.id===m.id}); return (item?item.name:m.id)+'x'+m.count; }).join(' ') : '';
          html += '<div style="padding:4px 6px; background:rgba(0,0,0,0.3); border-radius:4px; font-size:11px; min-width:90px; text-align:center;">';
          html += '<div style="color:'+(isActive?'#ffd700':'#aaa')+';">'+ac.name+'穴</div>';
          html += '<div style="font-size:10px; color:#8a7a52;">'+ac.desc+'</div>';
          html += '<div style="font-size:10px;">潜能'+ac.cost.potential+' '+matText+'</div>';
          html += '<button class="btn-small acupoint-activate-btn" data-meridian="'+id+'" data-idx="'+idx+'" '+(canActivate?'':'disabled')+'>'+(isActive?'已激活':(canActivate?'冲穴':'已满'))+'</button>';
          html += '</div>';
        });
        html += '<div style="font-size:10px; color:#aaa; margin-top:4px;">已激活 '+activeCount+'/'+maxActive+' 奇穴</div>';
        html += '</div>';
      }
      html += '</div>';
    });
    
    html += `
        </div>
      </div>
      <div class="modal-buttons">
        <button class="btn" id="meridian-close">关闭</button>
      </div>
    `;
    
    ModalManager.show(html, '经脉修炼');
    
    document.querySelectorAll('.acupoint-activate-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var meridian = e.target.dataset.meridian;
        var idx = parseInt(e.target.dataset.idx);
        var player = engine.getState('player');
        var acupoints = player.meridianAcupoints || { ren:[false,false,false], du:[false,false,false], chong:[false,false,false], dai:[false,false,false] };
        var acuData = (GameData.acupointData && GameData.acupointData.acupoints) ? GameData.acupointData.acupoints : {};
        var activeCount = 0;
        ['ren','du','chong','dai'].forEach(function(m) { if (acupoints[m]) acupoints[m].forEach(function(a) { if (a) activeCount++; }); });
        var maxActive = (GameData.acupointData && GameData.acupointData.maxActiveAcupoints) || 6;
        if (activeCount >= maxActive) { ToastManager.show('奇穴已满（'+maxActive+'/'+maxActive+'）'); return; }
        if (acupoints[meridian] && acupoints[meridian][idx]) { ToastManager.show('该奇穴已激活'); return; }
        var ac = acuData[meridian] && acuData[meridian][idx];
        if (!ac) return;
        if ((player.potential||0) < ac.cost.potential) { ToastManager.show('潜能不足'); return; }
        var matsOk = true;
        if (ac.cost.materials) {
          ac.cost.materials.forEach(function(mat) {
            var item = player.inventory.find(function(i) { return i.id === mat.id; });
            if (!item || item.count < mat.count) { matsOk = false; ToastManager.show((GameData.items.find(function(i){return i.id===mat.id})||{}).name+'不足'); }
          });
        }
        if (!matsOk) return;
        var baseChance = (GameData.acupointData && GameData.acupointData.breakthroughChance) || 60;
        var pityIncrease = (GameData.acupointData && GameData.acupointData.breakthroughPityIncrease) || 10;
        if (!player._acuFailCount) player._acuFailCount = {};
        if (!player._acuFailCount[meridian]) player._acuFailCount[meridian] = {};
        var failCount = player._acuFailCount[meridian][idx] || 0;
        var chance = Math.min(95, baseChance + failCount * pityIncrease);
        player.potential -= ac.cost.potential;
        if (ac.cost.materials) {
          ac.cost.materials.forEach(function(mat) {
            var item = player.inventory.find(function(i) { return i.id === mat.id; });
            if (item) { item.count -= mat.count; if (item.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== mat.id; }); }
          });
        }
        if (Math.random() * 100 < chance) {
          if (!acupoints[meridian]) acupoints[meridian] = [false,false,false];
          acupoints[meridian][idx] = true;
          player.meridianAcupoints = acupoints;
          player._acuFailCount[meridian][idx] = 0;
          engine.setState('player', player);
          ToastManager.show('冲穴成功！'+ac.name+'穴已激活！');
          engine.addLog('奇穴突破——'+ac.name+'穴已激活。');
          window.Utils.syncPlayerFull(player);
          engine.setState('player', player);
        } else {
          player._acuFailCount[meridian][idx] = failCount + 1;
          engine.setState('player', player);
          ToastManager.show('冲穴失败！成功率提升至' + Math.min(95, baseChance + (failCount+1)*pityIncrease) + '%');
        }
        ModalManager.hide();
        StatusPage.showMeridianModal(engine, ui);
      });
    });
    document.getElementById('meridian-close').addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.meridian-upgrade-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const meridian = e.target.dataset.meridian;
        StatusPage.upgradeMeridian(engine, ui, meridian);
        ModalManager.hide();
        StatusPage.showMeridianModal(engine, ui);
      });
    });
  },

  // ========== 升级经脉 ==========
  upgradeMeridian(engine, ui, meridianId) {
    const player = engine.getState('player');
    const meridians = player.meridians || { ren: 0, du: 0, chong: 0, dai: 0 };
    const currentLevel = meridians[meridianId] || 0;
    if (currentLevel >= 9) { ToastManager.show('已达最高等级'); return; }
    
    const ren = meridians.ren, du = meridians.du, chong = meridians.chong, dai = meridians.dai;
    const newLevel = currentLevel + 1;
    const temp = { ...meridians, [meridianId]: newLevel };
    
    const maxDiff = 2;
    const levels = [temp.ren, temp.du, temp.chong, temp.dai];
    for (let i = 0; i < levels.length; i++) {
      for (let j = i + 1; j < levels.length; j++) {
        if (Math.abs(levels[i] - levels[j]) > maxDiff) { ToastManager.show('经脉等级差不能超过2级'); return; }
      }
    }
    if (Math.abs((temp.ren + temp.du) / 2 - temp.chong) > 1) { ToastManager.show('冲脉与任督平均等级差不能超过1级'); return; }
    
    const costTable = GameData.meridians?.costTable || [{level:1,cost:3},{level:2,cost:6},{level:3,cost:10},{level:4,cost:18},{level:5,cost:30},{level:6,cost:50},{level:7,cost:80},{level:8,cost:130},{level:9,cost:200}];
    const cost = costTable.find(c => c.level === newLevel)?.cost || 999;
    if ((player.zhenyuan || 0) < cost) { ToastManager.show('真元不足'); return; }
    
    player.zhenyuan -= cost;
    player.meridians = temp;
    engine.setState('player', player);
    ToastManager.show(`${meridianId}脉升级成功`);
    ui.updateHeaderBar();
    StatusPage.showMeridianModal(engine, ui);  // 重新打开经脉弹窗
  },

  // ========== 生活技能弹窗 ==========
  showLifeSkillsModal(engine, ui) {
    const player = engine.getState('player');
    const lifeSkills = player.lifeSkills || { herb: 1, mine: 1, skin: 1, fish: 1 };
    const expTable = GameData.lifeSkillExp || [];
    
    const getExpForLevel = (level) => {
      const entry = expTable.find(e => e.level === level + 1);
      return entry ? entry.exp : 9999;
    };
    
    const renderSkill = (id, name, icon) => {
      const level = lifeSkills[id] || 1;
      const currentExp = player.lifeSkillExp?.[id] || 0;
      const nextExp = getExpForLevel(level);
      const progress = Math.min(100, (currentExp / nextExp) * 100);
      const successRate = Math.min(100, 70 + level * 0.5);
      const baseCount = 1 + Math.floor(level / 10);
      
      return `
        <div style="margin-bottom:15px; padding:10px; background:#1a1a2e; border-radius:8px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:24px;">${icon}</span>
            <div style="flex:1;">
              <div style="display:flex; justify-content:space-between;">
                <strong>${name}</strong>
                <span>Lv.${level}</span>
              </div>
              <div class="progress-bar" style="margin:5px 0;">
                <div class="progress-fill" style="width:${progress}%;"></div>
              </div>
              <div style="font-size:12px; color:#aaa;">
                成功率: ${successRate.toFixed(1)}% | 基础采集: ${baseCount}个
              </div>
            </div>
          </div>
        </div>
      `;
    };
    
    const content = `
      <div style="max-height:400px; overflow-y:auto;">
        ${renderSkill('herb', '采药', '🌿')}
        ${renderSkill('mine', '采矿', '⛏️')}
        ${renderSkill('skin', '剥皮', '🔪')}
        ${renderSkill('fish', '钓鱼', '🎣')}
      </div>
      <div class="modal-buttons">
        <button class="btn" id="life-skill-craft">制作物品</button>
        <button class="btn" id="life-skill-close">关闭</button>
      </div>
    `;
    ModalManager.show(content, '生活技能');
    
    document.getElementById('life-skill-close').addEventListener('click', () => ModalManager.hide());
    document.getElementById('life-skill-craft').addEventListener('click', () => {
      ModalManager.hide();
      StatusPage.showCraftModal(engine, ui);
    });
  },

  // ========== 制作系统弹窗 ==========
  showCraftModal(engine, ui) {
    const player = engine.getState('player');
    const lifeSkills = player.lifeSkills || { herb: 1, mine: 1, skin: 1, fish: 1 };
    const recipes = GameData.recipes || [];
    
    const skillTypes = [
      { id: 'herb', name: '采药', icon: '🌿' },
      { id: 'mine', name: '采矿', icon: '⛏️' },
      { id: 'fish', name: '钓鱼', icon: '🎣' }
    ];
    
    let html = `<div style="max-height:400px; overflow-y:auto;">`;
    
    skillTypes.forEach(skill => {
      const skillLevel = lifeSkills[skill.id] || 1;
      const skillRecipes = recipes.filter(r => r.skill === skill.id && skillLevel >= r.levelReq);
      if (skillRecipes.length === 0) return;
      
      html += `<div style="margin-bottom:15px;"><strong>${skill.icon} ${skill.name} Lv.${skillLevel}</strong></div>`;
      skillRecipes.forEach(recipe => {
        let materialsMet = true;
        let materialsHtml = '';
        recipe.materials.forEach(mat => {
          const owned = player.inventory.find(i => i.id === mat.itemId)?.count || 0;
          const enough = owned >= mat.count;
          if (!enough) materialsMet = false;
          const matName = GameData.items.find(i => i.id === mat.itemId)?.name || mat.itemId;
          materialsHtml += `<span style="color:${enough ? '#6bff6b' : '#ff6b6b'};">${matName} ${owned}/${mat.count}</span> `;
        });
        
        const resultItem = GameData.items.find(i => i.id === recipe.result.itemId);
        const resultName = resultItem ? resultItem.name : recipe.result.itemId;
        
        html += `
          <div class="list-item" style="flex-direction:column; align-items:flex-start;">
            <div style="display:flex; justify-content:space-between; width:100%;">
              <span>${resultName} ×${recipe.result.count}</span>
              <span style="color:#aaa;">经验 +${recipe.exp}</span>
            </div>
            <div style="font-size:12px;">需求：${materialsHtml}</div>
            <button class="btn-small craft-btn" data-recipe-id="${recipe.id}" ${!materialsMet ? 'disabled' : ''}>制作</button>
          </div>
        `;
      });
    });
    
    if (html === `<div style="max-height:400px; overflow-y:auto;">`) {
      html += '<div>暂无可用配方，提升生活技能等级解锁更多配方。</div>';
    }
    
    // 宝石合成区域
    const gemPool = GameData.gemPool || [];
    if (gemPool.length > 0) {
      html += `<div style="margin:15px 0;"><strong>💎 宝石合成（3合1升阶）</strong></div>`;
      gemPool.forEach(gem => {
        const playerGems = player.inventory.filter(i => i.id === gem.id);
        let hasEnough = false;
        const qualities = ['white','green','blue','purple','orange'];
        for (const q of qualities) {
          const count = playerGems.filter(i => i.quality === q).reduce((sum, i) => sum + i.count, 0);
          if (count >= 3) { hasEnough = true; break; }
        }
        html += `<div class="list-item">
          <span>${gem.name}</span>
          <button class="btn-small merge-gem-btn" data-gem-id="${gem.id}" ${hasEnough ? '' : 'disabled'}>合成</button>
        </div>`;
      });
    }

    html += `</div><div class="modal-buttons"><button class="btn" id="craft-close">关闭</button></div>`;
    ModalManager.show(html, '制作物品');
    
    document.getElementById('craft-close').addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.merge-gem-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const gemId = e.target.dataset.gemId;
        ShopManager.mergeGem(gemId);
        ModalManager.hide();
        StatusPage.showCraftModal(engine, ui);
      });
    });
    document.querySelectorAll('.craft-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const recipeId = e.target.dataset.recipeId;
        StatusPage.craftItem(engine, ui, recipeId);
      });
    });
  },

  // ========== 制作物品执行 ==========
  craftItem(engine, ui, recipeId) {
    const player = engine.getState('player');
    const recipe = GameData.recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    // 检查材料
    for (const mat of recipe.materials) {
      const item = player.inventory.find(i => i.id === mat.itemId);
      if (!item || item.count < mat.count) {
        ToastManager.show('材料不足');
        return;
      }
    }
    
    // 扣除材料
    recipe.materials.forEach(mat => {
      const item = player.inventory.find(i => i.id === mat.itemId);
      item.count -= mat.count;
      if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== mat.itemId);
    });
    
    // 增加成品
    const result = recipe.result;
    const existing = player.inventory.find(i => i.id === result.itemId);
    if (existing) existing.count += result.count;
    else player.inventory.push({ id: result.itemId, count: result.count });
    
    // 增加生活技能经验
    const skillType = recipe.skill;
    if (!player.lifeSkillExp) player.lifeSkillExp = { herb:0, mine:0, skin:0, fish:0 };
    player.lifeSkillExp[skillType] = (player.lifeSkillExp[skillType] || 0) + recipe.exp;
    
    // 检查升级
    const expTable = GameData.lifeSkillExp || [];
    const currentLevel = player.lifeSkills[skillType];
    const nextLevelExp = expTable.find(e => e.level === currentLevel + 1)?.exp;
    if (nextLevelExp && player.lifeSkillExp[skillType] >= nextLevelExp) {
      player.lifeSkills[skillType] += 1;
      ToastManager.show(`${skillType} 升级到 ${player.lifeSkills[skillType]} 级！`);
    }
    
    engine.setState('player', player);
    
    const resultItem = GameData.items.find(i => i.id === result.itemId);
    ToastManager.show(`制作成功！获得 ${resultItem?.name || result.itemId} ×${result.count}`);
    engine.addLog(`你制作了 ${resultItem?.name || result.itemId} ×${result.count}。`);
    
    ModalManager.hide();
    StatusPage.showCraftModal(engine, ui);
  },

  // ========== 称号系统：检查并解锁 ==========
  checkAndUnlockTitles(engine) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const titles = GameData.titles || [];
    const unlocked = player.titles || [];
    let newUnlocks = false;

    titles.forEach(t => {
      if (unlocked.includes(t.id)) return;
      let unlock = false;

      // 等级条件
      if (t.unlock.level && player.level >= t.unlock.level) unlock = true;
      // 轮回条件
      if (t.unlock.reborn && player.reborn >= t.unlock.reborn) unlock = true;
      // 武学类型满级
      if (t.unlock.skillMax) {
        const maxSkill = player.skills.find(s => {
          const data = GameData.skills.find(sd => sd.id === s.id);
          return data && data.type === t.unlock.skillMax;
        });
        if (maxSkill && maxSkill.level >= 500) unlock = true;
      }
      // 多门武学满级
      if (t.unlock.skillCount) {
        const count500 = player.skills.filter(s => s.level >= t.unlock.skillCount.minLevel).length;
        if (count500 >= t.unlock.skillCount.count) unlock = true;
      }
      // 全部基础武学达到指定等级
      if (t.unlock.allBasicSkillsMinLevel) {
        const basicIds = ['basic_fist','basic_sword','basic_blade','basic_staff','basic_whip','basic_dart','basic_lightfoot','basic_internal','literacy'];
        const allMet = basicIds.every(id => {
          const skill = player.skills.find(s => s.id === id);
          return skill && skill.level >= t.unlock.allBasicSkillsMinLevel;
        });
        if (allMet) unlock = true;
      }
      // 副本通关
      if (t.unlock.clearDungeon) {
        const dungeonProgress = world.dungeonProgress || {};
        const dProgress = dungeonProgress[t.unlock.clearDungeon];
        if (dProgress && dProgress.cleared) unlock = true;
      }
      // 击杀BOSS
      if (t.unlock.killBoss) {
        if (!player.killedBosses) player.killedBosses = [];
        if (player.killedBosses.includes(t.unlock.killBoss)) unlock = true;
      }
      // 累计击杀数
      if (t.unlock.totalKill && (player.totalKills || 0) >= t.unlock.totalKill) unlock = true;
      // 濒死存活次数
      if (t.unlock.surviveNearDeath && (player.surviveNearDeath || 0) >= t.unlock.surviveNearDeath) unlock = true;
      // 单次伤害
      if (t.unlock.singleDamage && (player.maxSingleDamage || 0) >= t.unlock.singleDamage) unlock = true;
      // 单场闪避次数
      if (t.unlock.singleFightDodge && (player.maxSingleFightDodge || 0) >= t.unlock.singleFightDodge) unlock = true;
      // 琅嬛福地层数
      if (t.unlock.clearLanghuanFloor) {
        const langProgress = world.dungeonProgress?.langhuan;
        if (langProgress && langProgress.currentFloor >= t.unlock.clearLanghuanFloor) unlock = true;
      }
      // 指定武学组合
      if (t.unlock.skills) {
        const allHave = t.unlock.skills.every(sid => player.skills.some(s => s.id === sid));
        if (allHave) unlock = true;
      }
      // 指定武学等级
      if (t.unlock.skillLevel) {
        const targetSkill = player.skills.find(s => s.id === t.unlock.skillLevel.id);
        if (targetSkill && targetSkill.level >= t.unlock.skillLevel.level) unlock = true;
      }
      // 门派贡献度
      if (t.unlock.sect && t.unlock.contribution !== undefined) {
        if (player.sect === t.unlock.sect && (player.sectContribution || 0) >= t.unlock.contribution) unlock = true;
      }
      // 银两持有
      if (t.unlock.silver && player.silver >= t.unlock.silver) unlock = true;
      // 福缘
      if (t.unlock.luck && (player.attributes?.luck || 20) >= t.unlock.luck) unlock = true;

      if (unlock) {
        unlocked.push(t.id);
        engine.addLog(`解锁称号：${t.name}`);
        newUnlocks = true;
      }
    });

    if (newUnlocks) {
      player.titles = unlocked;
      engine.setState('player', player);
      ToastManager.show('新称号解锁！可在角色页面查看', 2500);
    }
  },

  // ========== 称号选择弹窗 ==========
  showTitleSelectModal(engine, ui) {
    const player = engine.getState('player');
    const unlocked = player.titles || [];
    const titles = GameData.titles.filter(t => unlocked.includes(t.id));
    
    if (titles.length === 0) { ToastManager.show('暂无可用称号'); return; }
    
    let html = `<div style="max-height:300px; overflow-y:auto;">`;
    titles.forEach(t => {
      html += `
        <div class="list-item">
          <div>
            <span>${t.name}</span>
            <div style="font-size:12px; color:#aaa;">${Object.entries(t.effects || {}).map(([k,v]) => `${k}+${v}`).join(' ')}</div>
          </div>
          <button class="btn-small equip-title-btn" data-title-id="${t.id}">装备</button>
        </div>
      `;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="title-close">关闭</button></div>`;
    ModalManager.show(html, '选择称号');
    
    document.getElementById('title-close').addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.equip-title-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const titleId = e.target.dataset.titleId;
        player.activeTitle = titleId;
        engine.setState('player', player);
        ToastManager.show(`装备称号：${GameData.titles.find(t => t.id === titleId)?.name}`);
        ModalManager.hide();
        ui.renderPage('system');
      });
    });
  },
upgradeComprehension(engine, ui) {
    const player = engine.getState('player');
    if (player.comprehension >= BalanceData.maxTalent) {
      ToastManager.show('已达上限');
      return;
    }
    const cost = BalanceData.comprehensionCost(player.comprehension);
    if (player.potential < cost) {
      ToastManager.show('潜能不足');
      return;
    }
    player.potential = player.potential - cost;
    player.comprehension = player.comprehension + 1;
    engine.setState('player', player);
    ui.renderPage('status');
    ToastManager.show('悟性提升至' + player.comprehension);
  },

  upgradeFortune(engine, ui) {
    const player = engine.getState('player');
    if (player.fortune >= BalanceData.maxTalent) {
      ToastManager.show('已达上限');
      return;
    }
    const cost = BalanceData.fortuneCost(player.fortune);
    if (player.potential < cost) {
      ToastManager.show('潜能不足');
      return;
    }
    player.potential = player.potential - cost;
    player.fortune = player.fortune + 1;
    engine.setState('player', player);
    ui.renderPage('status');
    ToastManager.show('福缘提升至' + player.fortune);
  },
};