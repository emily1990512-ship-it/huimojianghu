// ==================== 采集与杂项管理器 ====================
// 负责：采集点交互、数量选择弹窗、NPC对话、可接任务弹窗、角色创建、充值、存档导入导出
// 判断武学类型是否匹配玩家门派
// npc 参数可选：传入时，非门派师父（无 sect_leader 交互）可自由教授任何武学
function _checkSkillSectMatch(player, skillData, npc) {
  // 基础武学、内功、轻功、知识类无限制
  if (!skillData) return true;
  if (skillData.category === 'basic') return true;
  if (skillData.type === 'internal' || skillData.type === 'lightfoot' || skillData.type === 'knowledge') return true;
  
  // 非门派师父的 NPC（如捕快、阵法师等散落NPC）可直接教授任何武学，不检查门派
  if (npc && !(npc.interactions || []).includes('sect_leader')) return true;
  
  // 外功必须匹配门派对应的武器类型
  if (!player.sect) return false; // 未加入门派不能从门派师父处学外功
  
  const weaponTypeToSect = CoreData.weaponTypeToSect || {};
  
  // 获取武学对应的武器类型
  const skillWeaponType = skillData.type;
  const requiredSect = weaponTypeToSect[skillWeaponType];
  
  // 检查玩家门派是否匹配
  return player.sect === requiredSect;
}

// ========== NPC 可授武学映射 ==========
const NPC_TEACHINGS = {
  // 森罗剑谷
  menghua_avatar:     ["qinglian_sword", "luoyan_sword"],
  yinyang_zi:         ["qiushui_sword", "xiaoyao_sword", "junzi_sword", "liangyi_sword", "taiji_internal"],
  yanxing_elder:      ["yanxing_lightfoot"],
  // 金刚禅院
  numu_buddha:        ["qishang_fist", "jiuyin_fist", "qianshou_fist"],
  tiancan_zi:         ["liuxing_fist", "hanbing_fist", "jingang_fist", "tiancan_fist", "yijin_internal"],
  yiwei_master:       ["yiwei_lightfoot"],
  // 血煞刀谷
  xuehun:             ["kuangfeng_blade", "xiuluo_blade", "ranmu_blade"],
  daokuang:           ["xuanxu_blade", "tulong_blade", "yinyang_blade", "shixue_internal"],
  xueying_walker:     ["xueying_lightfoot"],
  // 霸王枪营
  bawang_soul:        ["yuejia_spear", "lietian_spear", "benlei_spear", "jingshen_spear"],
  bawang_nian:        ["bagua_spear", "baji_spear", "pojun_spear", "sihai_internal"],
  babu_master:        ["babu_lightfoot"],
  // 封魔棍院
  fengmo_zi:          ["qimei_staff", "liangtian_staff"],
  pojun:              ["fumo_staff", "wuji_staff", "fanjiang_staff", "pozhen_staff"],
  baibian_walker:     ["shenxing_lightfoot"],
  // 阴雨楼
  tang_aotian:        ["baoyu_dart", "kongque_dart", "zhuihun_dart", "xiuli_dart"],
  li_mochou:          ["shengsi_dart", "hansha_dart", "bingpo_dart", "bingxin_internal"],
  taxue_walker:       ["taxue_lightfoot"],
  // 散落NPC
  dugu_qiubai:        [],
  xiaoyao_zi:         ["xiaoyao_sword", "xiaoyao_lightfoot", "beiming_internal", "xiaowuxiang_internal"],
  xinghun:            ["liuxing_sword", "feidie_lightfoot"],
  sweeping_monk:      ["jingangchu_staff", "longxiang_internal", "jiuyang_internal"],
  tianchi_weirdo:     ["liuxing_fist", "xianglong_fist"],
  snow_valley_hermit: ["hanbing_fist"],
  north_veteran:      ["baji_spear", "xuezhan_spear"],
  starfire_elder:     ["liaoyuan_spear"],
  qingxu_daozhang:    ["taiji_sword", "taiji_fist", "tiyun_lightfoot"],
  taoist_hermit:      ["bagua_spear", "tiangang_internal"],
  tianshan_tonglao:   ["shengsi_dart", "jiuyin_internal"],
  judge_pen:          ["yanwang_dart", "guiying_lightfoot", "tianluo_lightfoot"],
  japanese_samurai:   ["yidao_blade"],
  monk_pojie:         ["pojie_blade"],
  retired_escort:     ["wuhu_blade"],
  li_xunhuan:         ["xiaoli_dart"],
  injured_boxer:      ["qishang_fist"],
  xiao_longnv:        ["bingxin_sword"],
  old_beggar:         ["dagou_staff"],
  // 平安镇/顺天府NPC（补充获取途径）
  constable:           ["tianluo_dart"],
  array_master:        ["liuhe_staff"]
};

const GatherManager = (function() {
  let engine = null;
  let ui = null;
  const gatherCooldowns = new Map();



  function getGatherCooldownRemaining(mapId, spotType, refreshMinutes) {
    const key = `${mapId}_${spotType}`;
    let cooldownUntil = gatherCooldowns.get(key);
    if (!cooldownUntil) {
      const world = engine.getState('world');
      cooldownUntil = world.gatherCooldowns?.[key] || 0;
      if (cooldownUntil) gatherCooldowns.set(key, cooldownUntil);
    }
    const now = Date.now();
    if (now >= cooldownUntil) return 0;
    return Math.ceil((cooldownUntil - now) / 1000);
  }

  function restoreGatherCooldowns() {
    const world = engine.getState('world');
    if (world.gatherCooldowns) {
      Object.entries(world.gatherCooldowns).forEach(([key, expireTime]) => {
        gatherCooldowns.set(key, expireTime);
      });
    }
  }

  function setGatherCooldown(mapId, spotType, refreshMinutes) {
    const key = `${mapId}_${spotType}`;
    const cooldownMs = refreshMinutes * 60 * 1000;
    const expireTime = Date.now() + cooldownMs;
    gatherCooldowns.set(key, expireTime);
    const world = engine.getState('world');
    if (!world.gatherCooldowns) world.gatherCooldowns = {};
    world.gatherCooldowns[key] = expireTime;
    engine.setState('world', world);
  }

  function formatCooldown(seconds) {
    if (seconds <= 0) return '';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function showQuantityModal(itemId, maxQuantity, callback) {
    let quantity = 1;
    const content = `
      <div style="text-align:center;">
        <p>选择数量</p>
        <div style="display:flex; align-items:center; justify-content:center; gap:15px; margin:20px 0;">
          <button class="btn" id="qty-minus" style="width:40px;">-</button>
          <span id="qty-value" style="font-size:24px; min-width:50px;">1</span>
          <button class="btn" id="qty-plus" style="width:40px;">+</button>
        </div>
        <p style="color:#aaa;">最大可操作数量：${maxQuantity}</p>
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="qty-confirm">确认</button>
        <button class="btn" id="qty-cancel">取消</button>
      </div>
    `;
    ModalManager.show(content, '选择数量');
    const updateDisplay = () => {
      document.getElementById('qty-value').textContent = quantity;
      document.getElementById('qty-minus').disabled = quantity <= 1;
      document.getElementById('qty-plus').disabled = quantity >= maxQuantity;
    };
    updateDisplay();
    document.getElementById('qty-minus').addEventListener('click', () => { if (quantity > 1) { quantity--; updateDisplay(); } });
    document.getElementById('qty-plus').addEventListener('click', () => { if (quantity < maxQuantity) { quantity++; updateDisplay(); } });
    document.getElementById('qty-cancel').addEventListener('click', ModalManager.hide);
    document.getElementById('qty-confirm').addEventListener('click', () => { ModalManager.hide(); callback(quantity); });
  }

  function showGatherModal(mapData, spotType) {
    const player = engine.getState('player');
    let spot, skillType, toolId, spotName;
    if (spotType === 'herb') { spot = mapData.herbSpot; skillType = 'herb'; toolId = 'item_sickle'; spotName = '草药丛'; }
    else if (spotType === 'gather') { spot = mapData.gatherSpot; skillType = 'mine'; toolId = 'item_pickaxe'; spotName = '矿脉'; }
    else { spot = mapData.fishSpot; skillType = 'fish'; toolId = 'item_fishing_rod'; spotName = '钓鱼点'; }
    const skillLevel = player.lifeSkills?.[skillType] || 1;
    const successRate = Math.min(95, 70 + skillLevel * 0.5);
    const resourceItems = spot.items || [];
    const resourceDetails = resourceItems.map(itemId => {
      const res = GameData.resources?.find(r => r.id === itemId) || GameData.items?.find(i => i.id === itemId);
      return res ? res.name : itemId;
    }).join('、');
    const content = `
      <div style="line-height: 1.8;">
        <p><strong>${spotName}</strong></p>
        <p>当前技能等级：${skillLevel}</p>
        <p>采集成功率：${successRate.toFixed(1)}%</p>
        <p>可能获得：${resourceDetails || '未知材料'}</p>
        ${spot.refresh ? `<p>冷却时间：${spot.refresh} 分钟</p>` : ''}
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="gather-confirm">采集</button>
        <button class="btn" id="gather-cancel">离开</button>
      </div>
    `;
    ModalManager.show(content, '采集');
    document.getElementById('gather-cancel').addEventListener('click', () => ModalManager.hide());
    document.getElementById('gather-confirm').addEventListener('click', () => {
      const hasTool = player.inventory?.some(item => item.id === toolId);
      if (!hasTool) { ToastManager.show(window.Utils.getSystemText('insufficientTool', '缺少工具') + '，无法采集'); return; }
      const mapId = mapData.id;
      const remaining = getGatherCooldownRemaining(mapId, spotType, spot.refresh);
      if (remaining > 0) { ToastManager.show(`资源尚未刷新，还需等待 ${formatCooldown(remaining)}`); ModalManager.hide(); ui.renderPage('jianghu'); return; }
      const roll = Math.random() * 100;
      let itemId = null;
      if (roll <= successRate) {
        itemId = window.Utils.randomPick(spot.items);
        const item = GameData.items?.find(i => i.id === itemId) || { name: itemId };
        const count = window.Utils.randomInt(1, 3);
        engine.addLog(`你采集到了 ${item.name} × ${count}。`);
        ToastManager.show(`获得 ${item.name} × ${count}`);
        if (itemId) {
          const existing = player.inventory.find(i => i.id === itemId);
          if (existing) { existing.count += count; }
          else { player.inventory.push({ id: itemId, count: count }); }
        }
      } else {
        engine.addLog(`采集失败，你什么也没有得到。`);
        ToastManager.show(window.Utils.getSystemText('gatherFail', '采集失败'));
      }
      setGatherCooldown(mapId, spotType, spot.refresh);
      if (player.lifeSkills && player.lifeSkills[skillType] !== undefined && itemId) {
        const resourceCfg = GameData.resources?.find(r => r.id === itemId);
        const expGain = resourceCfg?.exp || 5;
        if (!player.lifeSkillExp) player.lifeSkillExp = { herb:0, mine:0, skin:0, fish:0 };
        player.lifeSkillExp[skillType] = (player.lifeSkillExp[skillType] || 0) + expGain;
        const expTable = GameData.lifeSkillExp || [];
        const currentLevel = player.lifeSkills[skillType];
        const nextLevelExp = expTable.find(e => e.level === currentLevel + 1)?.exp;
        if (nextLevelExp && player.lifeSkillExp[skillType] >= nextLevelExp) {
          player.lifeSkills[skillType] += 1;
          ToastManager.show(`${skillType} 升级到 ${player.lifeSkills[skillType]} 级！`);
        }
        engine.setState('player', player);
      }
      ModalManager.hide();
      ui.renderPage('jianghu');
    });
  }

  function showAvailableQuestsModal(mapId) {
    const player = engine.getState('player');
    const allQuests = GameData.quests || [];
    const available = allQuests.filter(q => {
      if (q.type !== 'side') return false;
      if (player.level < (q.levelReq || 0)) return false;
      const firstObjective = q.objectives?.[0];
      if (firstObjective?.type === 'talk') {
        const npcId = firstObjective.target;
        const npc = GameData.npcs?.find(n => n.id === npcId);
        if (npc && npc.map === mapId) {
          if (q.type === 'side') {
            const favor = SocialPage.getNpcFavor(engine, npcId);
            if (favor < 100) return false;
          }
          return true;
        }
      }
      return false;
    });
    if (available.length === 0) { ToastManager.show(window.Utils.getSystemText('noQuestHere', '当前地图没有可接取的任务')); return; }
    let html = `<div style="max-height: 300px; overflow-y: auto;">`;
    available.forEach(q => {
      const npc = GameData.npcs?.find(n => n.id === q.objectives[0].target);
      html += `<div class="list-item"><div><div class="list-item-title">${q.name}</div><div class="list-item-desc">发布人：${npc?.name || '未知'} | 等级要求：${q.levelReq}</div></div><button class="btn-small accept-quest-btn" data-quest-id="${q.id}">接取</button></div>`;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="quest-list-close">关闭</button></div>`;
    ModalManager.show(html, '可接任务');
    document.getElementById('quest-list-close').addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.accept-quest-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const questId = e.target.dataset.questId;
        const quest = GameData.quests.find(q => q.id === questId);
        if (quest) { 
          ModalManager.hide();
          QuestPage._doAcceptQuest(engine, ui, quest, quest.id);
        }
        ModalManager.hide();
      });
    });
  }

  function rechargeGold() { const player = engine.getState('player'); player.gold = (player.gold || 0) + 200; engine.setState('player', player); ToastManager.show('领取成功！获得 200 金条'); ui.updateHeaderBar(); }
  function rechargeSilver() { const player = engine.getState('player'); player.silver = (player.silver || 0) + 10000; engine.setState('player', player); ToastManager.show('领取成功！获得 10,000 银两'); ui.updateHeaderBar(); }
  function rechargePotential() { const player = engine.getState('player'); player.potential = (player.potential || 0) + 50000; engine.setState('player', player); ToastManager.show('领取成功！获得 50,000 潜能'); }
  function rechargeAll() {
    const player = engine.getState('player');
    player.gold = (player.gold || 0) + 200;
    player.silver = (player.silver || 0) + 10000;
    player.potential = (player.potential || 0) + 10000;
    engine.setState('player', player);
    ToastManager.show('领取成功！获得 200 金条、10,000 银两、10,000 潜能');
    ui.updateHeaderBar();
  }

  function _checkSkillCondition(player, condition) {
    if (!condition) return true;
    if (condition.sect && player.sect !== condition.sect) return false;
    if (condition.gender && player.gender !== condition.gender) return false;
    if (condition.skill) {
      const skill = player.skills.find(s => s.id === condition.skill);
      if (!skill || skill.level < (condition.minLevel || 1)) return false;
    }
    if (condition.intelligence && (player.attributes?.int || 10) < condition.intelligence) return false;
    if (condition.mp && (player.mp || 0) < condition.mp) return false;
    return true;
  }

function showWeaponSelectModal(engine, ui, npc) {
    const content = `
      <div style="line-height:2; padding:10px 0;">
        <p>你初入江湖，需先选定一门兵器作为主修。一旦选定，终身不易。</p>
      </div>
      <div class="modal-buttons" style="flex-wrap:wrap;">
        <button class="btn weapon-select-btn" data-weapon="sword">🗡️ 剑</button>
        <button class="btn weapon-select-btn" data-weapon="blade">🔪 刀</button>
        <button class="btn weapon-select-btn" data-weapon="staff">🏒 棍</button>
        <button class="btn weapon-select-btn" data-weapon="spear">🔱 枪</button>
        <button class="btn weapon-select-btn" data-weapon="dart">🎯 暗器</button>
        <button class="btn weapon-select-btn" data-weapon="fist">👊 拳脚</button>
      </div>
    `;

    ModalManager.show(content, npc.name);

    document.querySelectorAll('.weapon-select-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        const weapon = e.target.dataset.weapon;
        const player = engine.getState('player');

        player.weaponPath = weapon;

        // 赠送基础武器
        if (weapon !== 'fist') {
          const starterWeapons = {
            sword: { id: 'wep_white_sword_10', name: '新手木剑', type: 'weapon', subType: 'sword', quality: 'white', baseAttack: 10, baseDefense: 0, baseHp: 0, baseMp: 0, baseHitRate: 0, baseDodgeRate: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] },
            blade: { id: 'wep_white_blade_10', name: '新手柴刀', type: 'weapon', subType: 'blade', quality: 'white', baseAttack: 12, baseDefense: 0, baseHp: 0, baseMp: 0, baseHitRate: 0, baseDodgeRate: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] },
            staff: { id: 'wep_white_staff_10', name: '新手长棍', type: 'weapon', subType: 'staff', quality: 'white', baseAttack: 9, baseDefense: 0, baseHp: 0, baseMp: 0, baseHitRate: 0, baseDodgeRate: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] },
            spear: { id: 'wep_white_spear_10', name: '新手长枪', type: 'weapon', subType: 'spear', quality: 'white', baseAttack: 11, baseDefense: 0, baseHp: 0, baseMp: 0, baseHitRate: 0, baseDodgeRate: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] },
            dart:  { id: 'wep_white_dart_10',  name: '新手飞镖', type: 'weapon', subType: 'dart',  quality: 'white', baseAttack: 8, baseDefense: 0, baseHp: 0, baseMp: 0, baseHitRate: 5, baseDodgeRate: 0, gemSlots: { min: 1, max: 2 }, enhanceLevel: 0, gems: [] }
          };
          const giftWeapon = starterWeapons[weapon];
          if (giftWeapon) {
            const newItem = { id: giftWeapon.id, count: 1, _equipData: giftWeapon };
            player.inventory = player.inventory.filter(function(i) { return i.id !== 'wep_white_sword_10'; });
            player.inventory.push(newItem);
            player.equipment.weapon = { id: giftWeapon.id, data: giftWeapon, enhanceLevel: 0, gems: [], affixes: [] };
          }
        }

        const basicSkillId = CoreData.WEAPON_BASIC_SKILL[weapon];
        const weaponNames = {
          sword: '剑', blade: '刀', staff: '棍', spear: "枪", dart: '暗器', fist: '拳脚'
        };

        player.skills.push({ id: basicSkillId, level: 1, exp: 0 });
        player.skills.push({ id: 'basic_lightfoot', level: 1, exp: 0 });
        player.skills.push({ id: 'basic_internal', level: 1, exp: 0 });

        if (weapon === 'fist') {
          player.activeSkills.fist = basicSkillId;
          player.activeSkills.weapon = null;
        } else {
          player.activeSkills.weapon = basicSkillId;
          player.activeSkills.fist = null;
        }
        player.activeSkills.lightfoot = 'basic_lightfoot';
        player.activeSkills.internal = 'basic_internal';

        engine.setState('player', player);
        ModalManager.hide();
        ToastManager.show('你选择了' + weaponNames[weapon] + '作为主修兵器，习得基础武学！');
        engine.addLog('你在戚继光的指导下，选择了' + weaponNames[weapon] + '，习得了基本' + weaponNames[weapon] + '法、基本轻功、基本内功。');
        ui.renderPage('jianghu');
        // 对话未结束，重新触发NPC对话以处理任务进度
        var selectedNpcId = npc.id;
        setTimeout(function() { showNpcTalkModal(selectedNpcId); }, 300);
      });
    });
  }

  function showNpcTalkModal(npcId) {
    const npc = GameData.npcs.find(n => n.id === npcId);
    if (!npc) return;

    const player = engine.getState('player');
if (npcId === 'qi_jiguang' && !player.weaponPath) {
    showWeaponSelectModal(engine, ui, npc);
    return;
  }

    const world = engine.getState('world');

const interactions = npc.interactions || [];

let canLearnLiteracy = false;
if (npc.interactions.includes('learn_literacy') && !player.skills.some(s => s.id === 'literacy')) {
  canLearnLiteracy = true;
}

    // ====== 新增：任务检测与对话筐分流 ======
    const activeQuests = world.activeQuests || [];
    const questProgress = world.questProgress || {};
    // 1. 可提交任务
    let completableQuest = null;
    for (const qId of activeQuests) {
        const quest = GameData.quests.find(q => q.id === qId);
        if (!quest) continue;
        // 任务必须有一个talk目标指向当前NPC
        const hasTalkObj = quest.objectives?.some(obj => obj.type === 'talk' && obj.target === npcId);
        if (!hasTalkObj) continue;
        const prog = questProgress[qId] || {};
        // 只检查非talk目标是否完成（talk目标是"找NPC"，等于提交动作本身）
        const allNonTalkDone = quest.objectives.every(obj => {
            if (obj.type === 'talk' && obj.target === npcId) return true; // 跳过talk目标
            const key = QuestPage._getProgressKey(obj);
            return (prog[key] || 0) >= (obj.count || obj.damage || 1);
        });
        if (allNonTalkDone) { completableQuest = quest; break; }
    }
    // 2. 可接取任务
    const completedQuests = world.completedQuests || [];
    let availableQuest = null;
    const allQuests = GameData.quests || [];
    for (const quest of allQuests) {
        if (quest.type !== 'main' && quest.type !== 'side') continue;
        if (player.level < (quest.levelReq || 0)) continue;
        if (activeQuests.includes(quest.id) || completedQuests.includes(quest.id)) continue;
        if (quest.prevQuest && !completedQuests.includes(quest.prevQuest)) continue;
        const firstObj = quest.objectives?.[0];
        if (!firstObj || firstObj.type !== 'talk' || firstObj.target !== npcId) continue;
        // 支线好感度门槛降低（发现支线不再需要好感度）
        availableQuest = quest;
        break;
    }
    // ====== 任务检测结束 ======

    // 将任务状态传入主对话筐
    showNpcMainDialogue(npc, completableQuest, availableQuest);
    return;

    // ====== 新增：捕快处理日常与目标 ======
    if (npcId === 'constable') {
      showConstableDialogue(npc);
      return;
    }
    // ===================================

    const morality = player.morality || 0;
    const moralityRanges = GameData.moralityRanges || [];
    const currentRange = moralityRanges.find(r => morality >= r.min && morality <= r.max);

    if (npc.faction === 'good' && currentRange?.goodReject) {
      ToastManager.show(`${npc.name}对你嗤之以鼻：「邪魔外道，休想与我交谈！」`);
      return;
    }
    if (npc.faction === 'evil' && currentRange?.evilReject) {
      ToastManager.show(`${npc.name}瞥了你一眼：「满口仁义道德的伪君子，滚开！」`);
      return;
    }

    // ====== 启动对话筐形式的主对话 ======
    showNpcMainDialogue(npc);
  }

  // ========== NPC 主对话（L1 对话筐） ==========
  // 检测当前NPC关联的任务（可提交 + 可接取）
  function _detectNpcQuests(npcId) {
    var player = engine.getState('player');
    var world = engine.getState('world');
    var activeQuests = world.activeQuests || [];
    var questProgress = world.questProgress || {};
    var completedQuests = world.completedQuests || [];
    var allQuests = GameData.quests || [];
    var completable = null;
    var available = null;

    // 1. 可提交任务
    for (var i = 0; i < activeQuests.length; i++) {
      var quest = allQuests.find(function(q) { return q.id === activeQuests[i]; });
      if (!quest) continue;
      var hasTalkObj = quest.objectives && quest.objectives.some(function(obj) { return obj.type === 'talk' && obj.target === npcId; });
      if (!hasTalkObj) continue;
      var prog = questProgress[quest.id] || {};
      var allDone = quest.objectives.every(function(obj) {
        if (obj.type === 'talk' && obj.target === npcId) return true;
        var key = QuestPage._getProgressKey(obj);
        return (prog[key] || 0) >= (obj.count || obj.damage || 1);
      });
      if (allDone) { completable = quest; break; }
    }
    // 2. 可接取任务
    for (var j = 0; j < allQuests.length; j++) {
      var q = allQuests[j];
      if (q.type !== 'main' && q.type !== 'side') continue;
      if (player.level < (q.levelReq || 0)) continue;
      if (activeQuests.indexOf(q.id) !== -1 || completedQuests.indexOf(q.id) !== -1) continue;
      if (q.prevQuest && completedQuests.indexOf(q.prevQuest) === -1) continue;
      var firstObj = q.objectives && q.objectives[0];
      if (!firstObj || firstObj.type !== 'talk' || firstObj.target !== npcId) continue;
      available = q;
      break;
    }
    return { completable: completable, available: available };
  }

  function showNpcMainDialogue(npc, completableQuest, availableQuest) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const npcId = npc.id;
    const interactions = npc.interactions || [];
    
    // 如果没传入任务状态，自动检测
    if (completableQuest === undefined && availableQuest === undefined) {
      var qs = _detectNpcQuests(npcId);
      completableQuest = qs.completable;
      availableQuest = qs.available;
    }
    
    const chatterPool = GameData.textPools?.npcChatter || {};
    const lines = chatterPool[npcId] || chatterPool.default || ['……'];
    const message = window.Utils.randomPick(lines);

    // 构建选项列表
    const options = [];

    // 📋 任务（始终显示，有任务则进入任务流程，无任务则提示）
    options.push({
      text: '📋 任务',
      cls: 'primary',
      callback: () => {
        if (completableQuest) {
          showQuestCompleteDialogue(npc, completableQuest);
        } else if (availableQuest) {
          showQuestAcceptDialogue(npc, availableQuest);
        } else {
          ToastManager.show('目前没有可接取或可提交的任务');
        }
      }
    });
    
    // 闲聊
    options.push({
      text: '💬 闲聊',
      callback: () => { showNpcChatterDialogue(npc, lines); }
    });

    // AI 自由交谈（仅 API 开启时显示）
    if (DeepSeekAPI && DeepSeekAPI.isEnabled()) {
      options.push({
        text: '🤖 AI 交谈',
        callback: () => { showNpcAIChat(npc); }
      });
    }
    // 江湖传闻（客栈/酒馆类NPC）
    if (DeepSeekAPI && DeepSeekAPI.isEnabled() && (npcId === 'tong_xiangyu' || npcId === 'he_xi' || npcId === 'old_beggar' || npcId === 'qingyun_innkeeper')) {
      options.push({
        text: '📰 打听江湖事',
        callback: () => { showAiRumor(npc); }
      });
    }
    
    // 赠礼
    if (interactions.includes('gift')) {
      options.push({
        text: '🎁 赠礼',
        callback: () => { SocialPage.showGiftModal(engine, ui, npcId); }
      });
    }
    
    // 好感回报
    options.push({
      text: '🏆 好感回报',
      callback: () => { SocialPage.showMilestoneModal(engine, ui, npcId); }
    });
    
    // 可学武学
    const teachableIds = NPC_TEACHINGS[npcId] || [];
    let sectSkills = [];
    teachableIds.forEach(skillId => {
      const sd = GameData.skills.find(s => s.id === skillId);
      if (!sd) return;
      if (player.skills.some(s => s.id === skillId)) return;
      if (sd.learnCondition && !_checkSkillCondition(player, sd.learnCondition)) return;
      if (!_checkSkillSectMatch(player, sd, npc)) return;
      sectSkills.push(sd);
    });
    
    if (sectSkills.length > 0) {
      options.push({
        text: '📚 学习武学',
        cls: 'primary',
        callback: () => { showNpcLearnDialogue(npc, sectSkills); }
      });
    }
    
    // 读书识字
    let canLearnLiteracy = false;
    if (interactions.includes('learn_literacy') && !player.skills.some(s => s.id === 'literacy')) {
      canLearnLiteracy = true;
    }
    if (canLearnLiteracy) {
      options.push({
        text: '📖 学习读书识字 (100潜能)',
        cls: 'primary',
        callback: () => { doLearnLiteracy(npc); }
      });
    }
    
    // 基础武学
    if (interactions.includes('learn_basic')) {
      const basicSkills = [
        { id: 'basic_fist', name: '基本拳脚' }, { id: 'basic_sword', name: '基本剑法' },
        { id: 'basic_blade', name: '基本刀法' }, { id: 'basic_staff', name: '基本棍法' },
        { id: 'basic_spear', name: '基本枪法' }, { id: 'basic_dart', name: '基本暗器' },
        { id: 'basic_lightfoot', name: '基本轻功' }, { id: 'basic_internal', name: '基本内功' }
      ];
      const unlearnedBasics = basicSkills.filter(bs => !player.skills.some(s => s.id === bs.id));
      if (unlearnedBasics.length > 0) {
        options.push({
          text: '📚 学习基础武学',
          cls: 'primary',
          callback: () => { showBasicLearnDialogue(npc, unlearnedBasics); }
        });
      }
    }
    
    // 交易
    if (interactions.includes('shop')) {
      options.push({
        text: '🛒 交易',
        callback: () => {
          ModalManager.hide();
          ui.showShopModal(npcId);
        }
      });
    }
    
    // 切磋
    if (interactions.includes('spar') && !player.sparUsedToday) {
      options.push({
        text: '⚔️ 切磋武艺',
        callback: () => { doNpcSpar(npc); }
      });
    }
    
    // 门派相关
    const isSectLeader = interactions.includes('sect_leader');
    if (isSectLeader && !player.sect) {
      const sectId = SectTrialManager.getSectForLeader(npcId);
      if (sectId) {
        const sectFromWeapon = player.weaponPath ? (CoreData.weaponTypeToSect[player.weaponPath] || null) : null;
        if (!sectFromWeapon || sectFromWeapon === sectId) {
          options.push({
            text: `🏛️ 加入${SectTrialManager.SECT_NAMES[sectId] || '门派'}`,
            cls: 'primary',
            callback: () => { doJoinSect(npc, sectId); }
          });
        }
      }
    }
    if (isSectLeader && player.sect && SectTrialManager.getSectForLeader(npcId) === player.sect && !SectTrialManager.isCompleted(player)) {
      options.push({
        text: '⚔️ 入门试炼',
        cls: 'primary',
        callback: () => { SectTrialManager.startTrial(engine, ui, npcId); }
      });
    }
    
    // 袭击
    if (npc.combat) {
      options.push({
        text: '⚔️ 袭击',
        cls: 'danger',
        callback: () => { doNpcAttack(npc); }
      });
    }
    
    // 施舍老乞丐
    if (npcId === 'old_beggar') {
      const begCount = world.dailyBeggarCount || 0;
      if (begCount < 5) {
        options.push({
          text: `🤲 施舍10银两 (今日${5 - begCount}次)`,
          callback: () => { giveAlms(npcId); }
        });
      }
    }
    
    // 求婚
    const marriageNpcs = ['tong_xiangyu', 'xiao_longnv', 'yan_xiaoqi', 'li_bai', 'qi_jiguang'];
    if (marriageNpcs.includes(npcId) && !player.spouse) {
      const favor = SocialPage.getNpcFavor(engine, npcId);
      if (favor >= 1000) {
        options.push({
          text: '💍 求婚',
          cls: 'primary',
          callback: () => { SocialPage.marry(engine, ui, npcId); }
        });
      }
    }
    
    ModalManager.showDialogueBar(npc.name, '「' + message + '」', options, () => {
      ui.updateQuestProgress('talk', npcId, 1);
    });
  }
  
  // ========== AI 交谈（选项式，无需打字） ==========
  var _aiChatHistory = '';  // 当前对话历史
  function showNpcAIChat(npc) {
    var player = engine.getState('player');
    var favor = SocialPage ? SocialPage.getNpcFavor(engine, npc.id) : 0;
    _aiChatHistory = '';
    var jianghuCtx = JianghuEngine.buildContext('npc_chat', npc.id);
    var systemPrompt = '你是「' + npc.name + '」，一位武侠世界中的角色。玩家是' + player.name + '，Lv.' + (player.level||1) + '，' + (player.sect||'无门无派') + '弟子。好感度' + favor + '。\n' + jianghuCtx + '\n请用简短古风语言对话。每次回复后，用「|」分隔，给出3个玩家可以选择的回应选项（每个15字以内）。格式：NPC的回复|选项1|选项2|选项3';
    showAiChatRound(npc, systemPrompt, '（初次见面，打了个招呼）');
  }

  function showAiChatRound(npc, systemPrompt, userMsg) {
    var player = engine.getState('player');
    ModalManager.show(
      '<div style="text-align:center; padding:20px; color:#8a7a52;">' + npc.name + ' 正在思索…</div>',
      '🤖 ' + npc.name
    );
    DeepSeekAPI.quickChat(systemPrompt, userMsg).then(function(reply) {
      if (!reply) {
        ModalManager.show(
          '<div style="text-align:center; padding:20px;"><p>' + npc.name + '沉默不语。</p><button class="btn" onclick="ModalManager.hide()">离开</button></div>',
          '🤖 ' + npc.name
        );
        return;
      }
      var parts = reply.split('|');
      var npcText = (parts[0] || reply).trim();
      _aiChatHistory += npc.name + '：' + npcText + '\n';
      var options = [];
      if (parts.length >= 4) {
        for (var i = 1; i <= 3; i++) {
          var opt = (parts[i] || '').trim();
          if (opt) {
            options.push({
              text: opt,
              callback: (function(o) { return function() {
                _aiChatHistory += '你：' + o + '\n';
                showAiChatRound(npc, systemPrompt, '对话历史：' + _aiChatHistory + '\n玩家选择了：' + o);
              }; })(opt)
            });
          }
        }
      }
      // 偶尔给奖励
      if (Math.random() < 0.15) {
        var bonus = Math.floor(Math.random() * 3);
        if (bonus === 0 && player.silver !== undefined) { player.silver += 50; GameEngine.setState('player', player); }
        if (bonus === 1 && SocialPage) { SocialPage.addNpcFavor(engine, npc.id, 2); }
      }
      if (options.length === 0) options.push({ text: '🔙 离开', callback: function() { ModalManager.hide(); } });
      options.push({ text: '🔙 结束交谈', cls: 'back', callback: function() { ModalManager.hide(); } });
      ModalManager.showDialogueBar(npc.name, '「' + npcText + '」', options);
    });
  }

  // ========== AI 江湖传闻 ==========
  function showAiRumor(npc) {
    var player = engine.getState('player');
    var curMap = (GameData.maps.find(function(m){return m.id===engine.getState("world.currentMap");})||{}).name || "此处";
    var jianghuCtx = JianghuEngine.buildContext('rumor', npc.id);
    var context = "你在" + curMap + "，从" + npc.name + "那里听说了一件江湖事。\n" + jianghuCtx + "\n生成一条简短的江湖传闻（2-3句话），包含一个模糊的线索（可能关于某地的宝藏、某位隐士高人的武学、某个怪物的弱点）。";
    ModalManager.show('<div style="text-align:center;padding:20px;color:#8a7a52;">' + npc.name + '正在讲述…</div>', '📰 江湖传闻');
    DeepSeekAPI.quickChat('你是江湖百晓生，专门散布亦真亦假的传闻。', context).then(function(reply) {
      if (reply) {
        engine.addLog('[传闻] ' + npc.name + '：' + reply.slice(0, 100));
        ModalManager.showDialogueBar(npc.name, '「' + reply + '」', [
          { text: '多谢告知', callback: function() { ModalManager.hide(); } },
          { text: '再打听一件', callback: function() { showAiRumor(npc); } }
        ]);
      } else {
        ModalManager.hide();
        ToastManager.show(npc.name + '摇了摇头，什么也没说。');
      }
    });
  }

  // ========== 闲聊多轮对话 ==========
  function showNpcChatterDialogue(npc, lines) {
    const message = window.Utils.randomPick(lines);
    ModalManager.showDialogueBar(npc.name, '「' + message + '」', [
      { text: '继续闲聊', callback: () => { showNpcChatterDialogue(npc, lines); } },
      { text: '🔙 返回', cls: 'back', callback: () => { showNpcMainDialogue(npc); } }
    ]);
  }
  
  // ========== 学武列表对话筐 ==========
  function showNpcLearnDialogue(npc, skills) {
    const player = engine.getState('player');
    const message = '你想学习什么武学？';
    const options = skills.map(sd => {
      const isExternal = ['fist','sword','blade','staff','spear','dart'].includes(sd.type);
      const cost = isExternal ? 0 : (sd.type === 'internal' ? 200 : 150);
      const costText = cost > 0 ? ` (${cost}潜能)` : '';
      return {
        text: `📚 「${sd.name}」${costText}`,
        callback: () => { confirmLearnSkill(npc, sd); }
      };
    });
    options.push({
      text: '🔙 返回',
      cls: 'back',
      callback: () => { showNpcMainDialogue(npc); }
    });
    ModalManager.showDialogueBar(npc.name, message, options);
  }
  
  // ========== 确认学习具体武学 ==========
  function confirmLearnSkill(npc, skillData) {
    const player = engine.getState('player');
    const isExternal = ['fist','sword','blade','staff','spear','dart'].includes(skillData.type);
    const cost = isExternal ? 0 : (skillData.type === 'internal' ? 200 : 150);
    
    const message = `「${skillData.name}」——你确定要学习此武学吗？${cost > 0 ? '需要消耗 ' + cost + ' 潜能。' : ''}`;
    ModalManager.showDialogueBar(npc.name, message, [
      {
        text: '确认学习',
        cls: 'primary',
        callback: () => {
          if (player.potential < cost) {
            ToastManager.show(window.Utils.getSystemText('insufficientPotential', '潜能不足') + `，需要${cost}潜能`);
            return;
          }
          player.potential -= cost;
          const newSkill = { id: skillData.id, level: 1, exp: 0 };
          if (isExternal || skillData.type === 'internal' || skillData.type === 'lightfoot') {
            newSkill.stage = 1;
          }
          player.skills.push(newSkill);
          // P05：自动装备内功/轻功到第一个空槽
          if (skillData.type === 'internal') {
            if (!player.activeSkills.internal) player.activeSkills.internal = skillData.id;
            else if (!player.activeSkills.internal2) player.activeSkills.internal2 = skillData.id;
            else ToastManager.show('内功槽已满，武学已学会但未装备，请手动切换', 3000);
          } else if (skillData.type === 'lightfoot') {
            if (!player.activeSkills.lightfoot) player.activeSkills.lightfoot = skillData.id;
            else ToastManager.show('轻功槽已满，武学已学会但未装备，请手动切换', 3000);
          } else if (['fist','sword','blade','staff','spear','dart'].includes(skillData.type)) {
            // R7修复：武器型外功学习后自动装备到对应槽位
            if (skillData.type === 'fist') {
              if (!player.activeSkills.fist) {
                player.activeSkills.fist = skillData.id;
              }
            } else if (!player.activeSkills.weapon) {
              player.activeSkills.weapon = skillData.id;
            }
          }
          window.Utils.syncPlayerFull(player);
          engine.setState('player', player);
          ToastManager.show(`习得「${skillData.name}」！`);
          engine.addLog(`你向${npc.name}请教，学会了「${skillData.name}」。`);
          ui.renderPage('jianghu');
        }
      },
      {
        text: '🔙 算了',
        cls: 'back',
        callback: () => { showNpcLearnDialogue(npc, _getTeachableSkills(npc)); }
      }
    ]);
  }
  
  // ========== 基础武学学习列表 ==========
  function showBasicLearnDialogue(npc, basicSkills) {
    const message = '你想学习哪门基础武学？';
    const options = basicSkills.map(bs => ({
      text: `📚 ${bs.name}`,
      callback: () => {
        const player = engine.getState('player');
        player.skills.push({ id: bs.id, level: 1, exp: 0 });
        window.Utils.syncPlayerFull(player);
        engine.setState('player', player);
        ToastManager.show(`习得「${bs.name}」！`);
        engine.addLog(`你向${npc.name}请教，学会了${bs.name}。`);
        ui.renderPage('jianghu');
      }
    }));
    options.push({
      text: '🔙 返回',
      cls: 'back',
      callback: () => { showNpcMainDialogue(npc); }
    });
    ModalManager.showDialogueBar(npc.name, message, options);
  }
  
  // ========== 学习读书识字 ==========
  function doLearnLiteracy(npc) {
    const player = engine.getState('player');
    ModalManager.showDialogueBar(npc.name, '「读书识字乃万法之源，需消耗100潜能，你可愿意？」', [
      {
        text: '确认学习',
        cls: 'primary',
        callback: () => {
          if (player.potential < 100) {
            ToastManager.show(window.Utils.getSystemText('insufficientPotential', '潜能不足') + '，需要100潜能');
            return;
          }
          player.potential -= 100;
          player.skills.push({ id: 'literacy', level: 1, exp: 0 });
          engine.setState('player', player);
          ToastManager.show('习得「读书识字」！');
          engine.addLog('你向' + npc.name + '学习，掌握了读书识字。');
          ui.renderPage('jianghu');
        }
      },
      { text: '🔙 返回', cls: 'back', callback: () => { showNpcMainDialogue(npc); } }
    ]);
  }
  
  // ========== NPC 切磋 ==========
  function doNpcSpar(npc) {
    const player = engine.getState('player');
    if (!npc.combat) return;
    const enemy = {
      id: 'npc_' + npc.id,
      name: npc.name,
      level: npc.combat.level || player.level,
      hp: npc.combat.hp,
      maxHp: npc.combat.hp,
      attack: npc.combat.attack,
      defense: npc.combat.defense,
      hitRate: npc.combat.hit || 70,
      dodgeRate: npc.combat.dodge || 5,
      critRate: npc.combat.critRate || 5,
      exp: npc.combat.exp || 0,
      silver: npc.combat.silver || 0,
      skills: npc.combat.skills || [],
      dropTable: npc.combat.dropTable,
      statuses: [],
      cooldowns: {},
      type: 'npc',
      isBoss: false,
      isQinglong: false,
      damageCapRatio: null,
      _generated: true,
      _isNpc: true,
      _npcId: npc.id
    };
    player.sparUsedToday = true;
    engine.setState('player', player);
    ui.showBattleModal(enemy);
  }
  
  // ========== NPC 袭击 ==========
  function doNpcAttack(npc) {
    const player = engine.getState('player');
    if (!npc.combat) return;
    const enemy = {
      id: 'npc_' + npc.id,
      name: npc.name,
      level: npc.combat.level || player.level,
      hp: npc.combat.hp,
      maxHp: npc.combat.hp,
      attack: npc.combat.attack,
      defense: npc.combat.defense,
      hitRate: npc.combat.hit || 70,
      dodgeRate: npc.combat.dodge || 5,
      critRate: npc.combat.critRate || 5,
      exp: npc.combat.exp || 0,
      silver: npc.combat.silver || 0,
      skills: npc.combat.skills || [],
      dropTable: npc.combat.dropTable,
      statuses: [],
      cooldowns: {},
      type: 'npc',
      isBoss: false,
      isQinglong: false,
      damageCapRatio: null,
      _generated: true,
      _isNpc: true,
      _npcId: npc.id
    };
    window._attackingNpc = npc.id;
    ui.showBattleModal(enemy);
  }
  
  // ========== 加入门派 ==========
  function doJoinSect(npc, sect) {
    ui.updateQuestProgress('join_sect', '', 1);
    const player = engine.getState('player');
    if (!player.sect) {
      player.sect = sect;
      engine.setState('player', player);
      const sectName = SectTrialManager.SECT_NAMES[sect] || sect;
      ToastManager.show(`拜入${sectName}！`);
      engine.addLog(`你拜入${sectName}，成为记名弟子。完成入门试炼后可正式入门。`);
    }
  }
  
  // ========== 辅助：获取NPC可授武学 ==========
  function _getTeachableSkills(npc) {
    const player = engine.getState('player');
    const teachableIds = NPC_TEACHINGS[npc.id] || [];
    let skills = [];
    teachableIds.forEach(skillId => {
      const sd = GameData.skills.find(s => s.id === skillId);
      if (!sd) return;
      if (player.skills.some(s => s.id === skillId)) return;
      if (sd.learnCondition && !_checkSkillCondition(player, sd.learnCondition)) return;
      if (!_checkSkillSectMatch(player, sd, npc)) return;
      skills.push(sd);
    });
    return skills;
  }

  // ========== 新增：任务对话筐函数 ==========
  function showQuestAcceptDialogue(npc, quest) {
    const questTexts = GameData.textPools?.quest?.[quest.id];
    const acceptRaw = questTexts?.accept;
    const acceptText = (typeof acceptRaw === 'string') 
      ? acceptRaw 
      : (acceptRaw?.default || `「${quest.name}」……你愿意接下这个任务吗？`);
    ModalManager.showDialogueBar(npc.name, acceptText, [
      { text: '接受', callback: () => {
          // P01：在接受回调中提前检查好感度和道德值
          var player = engine.getState('player');
          var firstObj = quest.objectives?.[0];
          var morality = player.morality || 0;
          var moralityRanges = GameData.moralityRanges || [];
          var currentRange = moralityRanges.find(function(r) { return morality >= r.min && morality <= r.max; });
          if (quest.type === 'side') {
            if (quest.faction === 'good' && currentRange?.goodReject) {
              ToastManager.show('你的恶名昭著，无法接取正派任务');
              return;
            }
            if (quest.faction === 'evil' && currentRange?.evilReject) {
              ToastManager.show('你侠名远扬，不屑与邪派为伍');
              return;
            }
            if (firstObj?.type === 'talk' && firstObj.target) {
              var favor = SocialPage.getNpcFavor(engine, firstObj.target);
              if (favor < 100) {
                ToastManager.show('与发布者好感度不足（需100），无法接取该任务');
                return;
              }
            }
          }
          QuestPage._doAcceptQuest(engine, ui, quest, quest.id);
          engine.addLog('你接取了任务「' + quest.name + '」。');
          ToastManager.show('接取任务：' + quest.name);
          ui.renderPage('jianghu');
        }
      },
      { text: '拒绝', callback: () => {
          ToastManager.show('你婉言拒绝了任务。');
          engine.addLog('你暂时拒绝了' + npc.name + '的请求。');
          showNpcMainDialogue(npc);
        }
      }
    ]);
  }

  function showQuestCompleteDialogue(npc, quest) {
    // 自动完成所有指向当前NPC的talk目标
    const world = engine.getState('world');
    const prog = world.questProgress?.[quest.id] || {};
    quest.objectives.forEach(obj => {
      if (obj.type === 'talk' && obj.target === npc.id) {
        const key = QuestPage._getProgressKey(obj);
        prog[key] = 1;
      }
    });
    world.questProgress[quest.id] = prog;
    engine.setState('world', world);
    const questTexts2 = GameData.textPools?.quest?.[quest.id];
    const completeRaw = questTexts2?.complete;
    const completeText = (typeof completeRaw === 'string') 
      ? completeRaw 
      : (completeRaw?.default || '你已完成任务的所有目标，请收下报酬。');
    ModalManager.showDialogueBar(npc.name, completeText, [
      { text: '领取奖励', callback: () => {
          QuestPage._doCompleteQuest(engine, ui, quest, quest.id);
          engine.addLog(`你完成了任务「${quest.name}」。`);
          ToastManager.show(`任务完成：${quest.name}`);
          ui.renderPage('jianghu');
        }
      },
      { text: '稍后再说', callback: () => {
          ToastManager.show('你决定稍后领取奖励。');
        }
      }
    ]);
  }
  // ===========================================

  // ========== 新增：捕快对话筐 ==========
  function showConstableDialogue(npc) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const dailyQuests = world.dailyQuests || [];
    const goals = world.dailyGoals || [];

    const options = [];
    options.push({
      text: '📋 查看日常任务',
      callback: () => { showDailyQuestDialogue(npc); }
    });
    options.push({
      text: '🎯 查看今日目标',
      callback: () => { showGoalDialogue(npc); }
    });
    options.push({
      text: '👋 离开',
      callback: () => {}
    });

    ModalManager.showDialogueBar(
      npc.name,
      '我是六扇门捕快，最近江湖事务繁多，需要各路侠士协助。这里有悬赏任务和今日目标，看看有没有你能帮忙的？',
      options
    );
  }

  function showDailyQuestDialogue(npc) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const dailyQuests = world.dailyQuests || [];
    const questProgress = world.questProgress || {};
    const completedDaily = world.completedDailyQuests || [];

    const lines = [];
    const options = [];

    dailyQuests.forEach(dq => {
      const progress = questProgress[`daily_${dq.id}`] || 0;
      const target = dq.count || 1;
      const done = progress >= target;
      const claimed = completedDaily.includes(dq.id);

      if (!claimed && done) {
        options.push({
          text: `✅ 领取「${dq.name}」奖励`,
          callback: () => {
            QuestPage.claimDailyQuest(engine, ui, dq.id);
            ToastManager.show(`领取日常奖励：${dq.name}`);
            ui.renderPage('jianghu');
          }
        });
      } else if (!claimed) {
        lines.push(`⬜ 「${dq.name}」：${progress}/${target}`);
      }
    });

    const message = lines.length > 0
      ? lines.join('<br>')
      : '所有日常任务已完成，可领取奖励或明日再来。';

    options.push({
      text: '🔙 返回',
      callback: () => { showConstableDialogue(npc); }
    });

    ModalManager.showDialogueBar(npc.name, message, options);
  }

  function showGoalDialogue(npc) {
    const goals = GoalManager.getCurrentGoals();

    const lines = [];
    const options = [];

    goals.forEach(goal => {
      let desc = (goal.desc || '')
        .replace('{monsterName}', goal.descVars?.monsterName || '?')
        .replace('{skillName}', goal.descVars?.skillName || '?')
        .replace('{resourceName}', goal.descVars?.resourceName || '?')
        .replace('{recipeName}', goal.descVars?.recipeName || '?')
        .replace('{npcName}', goal.descVars?.npcName || '?')
        .replace('{mapName}', goal.descVars?.mapName || '?')
        .replace('{bossName}', goal.descVars?.bossName || '?')
        .replace('{dungeonName}', goal.descVars?.dungeonName || '?')
        .replace('{floor}', goal.descVars?.floor || '?')
        .replace('{quality}', goal.descVars?.quality || '?')
        .replace('{current}', goal.progress || 0)
        .replace('{target}', goal.targetCount || 1)
        .replace('{targetLevel}', goal.targetCount || 1);

      if (goal.completed && !goal.claimed) {
        options.push({
          text: `🎁 领取「${desc}」奖励`,
          callback: () => {
            GoalManager.claimGoal(goal.id);
            ToastManager.show('目标奖励已领取');
            ui.renderPage('jianghu');
          }
        });
      } else if (!goal.claimed) {
        const status = goal.completed ? '✅' : '⬜';
        lines.push(`${status} ${desc}`);
      }
    });

    const message = lines.length > 0
      ? lines.join('<br>')
      : '今日目标已全部完成并领取奖励。';

    options.push({
      text: '🔙 返回',
      callback: () => { showConstableDialogue(npc); }
    });

    ModalManager.showDialogueBar(npc.name, message, options);
  }
  // ===========================================

  function giveAlms(npcId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    if (player.silver < 10) { ToastManager.show(window.Utils.getSystemText('insufficientSilver', '你囊中羞涩，无力施舍')); return; }
    if (!world.dailyBeggarCount) world.dailyBeggarCount = 0;
    if (world.dailyBeggarCount >= 5) { ToastManager.show(window.Utils.getSystemText('beggarLimit', '今日已施舍多次，老乞丐连连摆手')); return; }
    player.silver -= 10;
    player.morality = (player.morality || 0) + 1;
    world.dailyBeggarCount++;
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show('你施舍了10银两，善恶值+1');
    engine.addLog('你给了老乞丐10银两，他感激涕零。');
    ui.updateHeaderBar();
    ModalManager.hide();
    ui.renderPage('jianghu');
  }

  // ========== 以下函数保持不变 ==========
  function showCreateCharacterModal() {
    const tempAttr = { str: 10, agi: 10, vit: 10, foc: 10 };
    let remaining = 60;
    const renderAttrRow = (name, key) => `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
        <span style="width:60px;">${name}：</span>
        <span style="width:40px;" id="create-attr-${key}">${tempAttr[key]}</span>
        <button class="btn-small" data-attr="${key}" data-delta="-1" ${tempAttr[key] <= 1 ? 'disabled' : ''}>-</button>
        <button class="btn-small" data-attr="${key}" data-delta="1" ${remaining <= 0 ? 'disabled' : ''}>+</button>
      </div>
    `;
    const content = `
      <div>请分配先天属性（剩余点数：<span id="create-remaining">60</span>）</div>
      <div style="margin:15px 0;">
        ${renderAttrRow('臂力', 'str')}
        ${renderAttrRow('身法', 'agi')}
        ${renderAttrRow('根骨', 'vit')}
        ${renderAttrRow('定力', 'foc')}
      </div>
      <p style="color:#aaa; font-size:12px;">属性决定你的江湖路！</p>
      <div class="modal-buttons"><button class="btn" id="create-confirm">开始江湖</button></div>
    `;
    ModalManager.show(content, '创建角色');
    const updateDisplay = () => {
      document.getElementById('create-attr-str').textContent = tempAttr.str;
      document.getElementById('create-attr-agi').textContent = tempAttr.agi;
      document.getElementById('create-attr-vit').textContent = tempAttr.vit;
      document.getElementById('create-attr-foc').textContent = tempAttr.foc;
      document.getElementById('create-remaining').textContent = remaining;
      document.querySelectorAll('[data-attr]').forEach(btn => {
        const attr = btn.dataset.attr;
        const delta = parseInt(btn.dataset.delta);
        if (delta > 0) btn.disabled = remaining <= 0;
        else btn.disabled = tempAttr[attr] <= 1;
      });
    };
    document.querySelector('#modal-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-attr]');
      if (!btn) return;
      const attr = btn.dataset.attr;
      const delta = parseInt(btn.dataset.delta);
      if (delta > 0 && remaining <= 0) return;
      if (delta < 0 && tempAttr[attr] <= 1) return;
      tempAttr[attr] += delta;
      remaining -= delta;
      updateDisplay();
    });
    document.getElementById('create-confirm').addEventListener('click', () => {
      const player = engine.getState('player');
      player.attributes.str = tempAttr.str;
      player.attributes.agi = tempAttr.agi;
      player.attributes.vit = tempAttr.vit;
      player.attributes.foc = tempAttr.foc;
  player.freeAttrPoints = remaining;
      engine.setState('player', player);
      // T1：不在创建角色时标记教程完成，由 TutorialManager.endTutorial() 统一设置
      // T2：不清空技能，根据武器选择写入基础武学 + 自动装备到 activeSkills
      var basicSkillMap = { sword: 'basic_sword', blade: 'basic_blade', fist: 'basic_fist', staff: 'basic_staff', spear: 'basic_spear', dart: 'basic_dart' };
      if (player.weaponPath && basicSkillMap[player.weaponPath]) {
        var basicId = basicSkillMap[player.weaponPath];
        if (!player.skills) player.skills = [];
        if (!player.skills.some(function(s) { return s.id === basicId; })) {
          player.skills.push({ id: basicId, level: 1, exp: 0 });
        }
        // P1修复：角色创建时自动装备基础武学到对应槽位
        if (!player.activeSkills) player.activeSkills = { fist: null, weapon: null, weapon2: null, lightfoot: null, internal: null, internal2: null, tricks: [] };
        if (player.weaponPath === 'fist') {
          if (!player.activeSkills.fist) player.activeSkills.fist = basicId;
        } else {
          if (!player.activeSkills.weapon) player.activeSkills.weapon = basicId;
        }
        // 同时赠送并自动装备基础内功和轻功
        if (!player.skills.some(function(s) { return s.id === 'basic_internal'; })) {
          player.skills.push({ id: 'basic_internal', level: 1, exp: 0 });
        }
        if (!player.activeSkills.internal) player.activeSkills.internal = 'basic_internal';
        if (!player.skills.some(function(s) { return s.id === 'basic_lightfoot'; })) {
          player.skills.push({ id: 'basic_lightfoot', level: 1, exp: 0 });
        }
        if (!player.activeSkills.lightfoot) player.activeSkills.lightfoot = 'basic_lightfoot';
      }
      engine.setState('player', player);
      const stats = window.Utils.getPlayerBaseStats(player);
      engine.setState('player.hp', stats.maxHp);
      engine.setState('player.maxHp', stats.maxHp);
      engine.setState('player.mp', stats.maxMp);
      engine.setState('player.maxMp', stats.maxMp);
      ModalManager.hide();
      ui.renderPage('status');
      ui.updateHeaderBar();
      engine.addLog('你踏入了江湖……');
      
      // 自动接取第一个主线任务
      const firstQuest = GameData.quests.find(q => q.id === 'main_001');
      if (firstQuest) {
        const world = engine.getState('world');
        if (!world.activeQuests) world.activeQuests = [];
        if (!world.activeQuests.includes('main_001')) {
          world.activeQuests.push('main_001');
          if (!world.questProgress) world.questProgress = {};
          world.questProgress['main_001'] = {};
          firstQuest.objectives.forEach(obj => {
            const key = QuestPage._getProgressKey(obj);
            world.questProgress['main_001'][key] = 0;
          });
          engine.setState('world', world);
          engine.addLog('接取了主线任务「初入江湖」。');
        }
      }
      
      // 启动必要的定时器和系统
      GoalManager.generateDailyGoals();
      ui.initBlackMarketTimer();
      ui.checkAndUnlockTitles();
      ui.initHeifengTimer();
      ui.restoreGatherCooldowns();
      setTimeout(() => { SystemPage.checkStartupOffline(engine, ui); }, 600);
      
     // 引导：打开武学面板修炼基本拳脚
     ToastManager.show('💡 打开「武学」面板，将基本拳脚修炼到10级试试吧！', 4000);
      ui.refreshDailyQuests();
      ui.startTutorial();
    });
  }

  function showAllocPointsModal() {
    const player = engine.getState('player');
    if (player.freeAttrPoints <= 0) { ToastManager.show(window.Utils.getSystemText('noFreeAttr', '没有可分配的属性点')); return; }
    const temp = { str: player.attributes.str, agi: player.attributes.agi, vit: player.attributes.vit, foc: player.attributes.foc };
    const initialAttr = { str: player.attributes.str, agi: player.attributes.agi, vit: player.attributes.vit, foc: player.attributes.foc };
    let remaining = player.freeAttrPoints;
    const renderRow = (name, key) => `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
        <span style="width:60px;">${name}：</span>
        <span style="width:40px;" id="alloc-attr-${key}">${temp[key]}</span>
        <button class="btn-small" data-alloc="${key}" data-delta="-1">-</button>
        <button class="btn-small" data-alloc="${key}" data-delta="1" ${remaining <= 0 ? 'disabled' : ''}>+</button>
      </div>
    `;
    const content = `
      <div>剩余点数：<span id="alloc-remaining">${remaining}</span></div>
      <div style="margin:15px 0;">
        ${renderRow('臂力', 'str')}
        ${renderRow('身法', 'agi')}
        ${renderRow('根骨', 'vit')}
        ${renderRow('定力', 'foc')}
      </div>
      <div class="modal-buttons">
        <button class="btn" id="alloc-confirm">确认</button>
        <button class="btn" id="alloc-cancel">取消</button>
      </div>
    `;
    ModalManager.show(content, '分配属性点');
    const updateDisplay = () => {
      document.getElementById('alloc-attr-str').textContent = temp.str;
      document.getElementById('alloc-attr-agi').textContent = temp.agi;
      document.getElementById('alloc-attr-vit').textContent = temp.vit;
      document.getElementById('alloc-attr-foc').textContent = temp.foc;
      document.getElementById('alloc-remaining').textContent = remaining;
      document.querySelectorAll('[data-alloc]').forEach(btn => {
        const attr = btn.dataset.alloc;
        const delta = parseInt(btn.dataset.delta);
        if (delta > 0) btn.disabled = remaining <= 0;
        else btn.disabled = temp[attr] <= initialAttr[attr];
      });
    };
    updateDisplay();
    document.querySelector('#modal-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-alloc]');
      if (!btn) return;
      const attr = btn.dataset.alloc;
      const delta = parseInt(btn.dataset.delta);
      if (delta > 0) {
        if (remaining <= 0) return;
        temp[attr] += 1;
        remaining -= 1;
      } else {
        if (temp[attr] <= initialAttr[attr]) return;
        temp[attr] -= 1;
        remaining += 1;
      }
      updateDisplay();
    });
    document.getElementById('alloc-confirm').addEventListener('click', () => {
      for (const key of ['str', 'agi', 'vit', 'foc']) {
        if (temp[key] < 1) {
          ToastManager.show(window.Utils.getSystemText('attrMinLimit', '属性值不能小于 1'));
          return;
        }
      }
      player.attributes.str = temp.str;
      player.attributes.agi = temp.agi;
      player.attributes.vit = temp.vit;
      player.attributes.foc = temp.foc;
      player.freeAttrPoints = remaining;
      engine.setState('player', player);
      window.Utils.syncPlayerFull(player);
      engine.setState("player", player);
      ModalManager.hide();
      ui.renderPage('status');
      ui.updateHeaderBar();
      ToastManager.show('属性点已分配');
      ui.updateHeaderBar();
    });
    document.getElementById('alloc-cancel').addEventListener('click', () => ModalManager.hide());
  }

  function exportSave() {
    const state = engine.getState();
    const saveJson = JSON.stringify(state, null, 2);
    const blob = new Blob([saveJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bxYetSave_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    ToastManager.show('存档已导出');
  }

  function importSave() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedState = JSON.parse(event.target.result);
          if (!importedState.version || !importedState.player) { ToastManager.show('无效的存档文件'); return; }
          engine.setState('', importedState);
          engine.saveGame();
          ToastManager.show('存档导入成功');
          ui.updateHeaderBar();
          ui.renderPage(ui.getCurrentPage ? ui.getCurrentPage() : 'jianghu');
        } catch (err) {
          ToastManager.show('存档文件损坏或格式错误');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
    GatherManager._engine = engineInstance;
    GatherManager._ui = uiInstance;
  }

  return {
    init: init,
    getGatherCooldownRemaining: getGatherCooldownRemaining,
    restoreGatherCooldowns: restoreGatherCooldowns,
    setGatherCooldown: setGatherCooldown,
    formatCooldown: formatCooldown,
    showQuantityModal: showQuantityModal,
    showGatherModal: showGatherModal,
    showAvailableQuestsModal: showAvailableQuestsModal,
    rechargeGold: rechargeGold,
    rechargeSilver: rechargeSilver,
    rechargePotential: rechargePotential,
    rechargeAll: rechargeAll,
    showNpcTalkModal: showNpcTalkModal,
    showCreateCharacterModal: showCreateCharacterModal,
    showAllocPointsModal: showAllocPointsModal,
    exportSave: exportSave,
    importSave: importSave,
    giveAlms: giveAlms,
    showRebornModal: function() { ToastManager.show('轮回系统开发中，敬请期待！'); },
    showDefectionModal: function() {
      var engine = GatherManager._engine;
      var ui = GatherManager._ui;
      var player = engine.getState('player');
      if (!player.sect) { ToastManager.show('你已是散人，无需叛逃'); return; }
      var sectNames = { sword:'剑派', blade:'刀派', fist:'拳派', staff:'棍派', spear:'枪派', dart:'暗器派' };
      var sectName = sectNames[player.sect] || player.sect;
      var contrib = player.sectContribution || 0;
      var silverCost = 50000;
      var canDefect = contrib >= 3000 && player.silver >= silverCost;
      var html = '<div style="line-height:2;"><p style="font-size:18px; text-align:center; color:#cc3232;">⚠️ 叛逃「' + sectName + '」</p>';
      html += '<p>叛逃条件：</p>';
      html += '<p>• 门派贡献 ≥ 3000（当前：' + contrib + '）</p>';
      html += '<p>• 赎身银两：' + silverCost + '（当前：' + window.Utils.formatNumber(player.silver) + '）</p>';
      html += '<p>• 善恶值 -200</p>';
      html += '<hr><p style="color:#c8960c;">叛逃后：</p>';
      html += '<p>• 已学武学保留，但无法再进入门派领地</p>';
      html += '<p>• 原门派将派出执法者追杀你</p>';
      html += '<p>• 成为散人后享受潜能消耗-15%、黑市八折</p>';
      html += '</div><div class="modal-buttons">';
      html += '<button class="btn btn-danger" id="defect-confirm" ' + (!canDefect ? 'disabled' : '') + '>确认叛逃</button>';
      html += '<button class="btn" id="defect-cancel">再想想</button></div>';
      ModalManager.show(html, '叛逃门派');
      document.getElementById('defect-cancel').addEventListener('click', function() { ModalManager.hide(); });
      document.getElementById('defect-confirm').addEventListener('click', function() {
        ModalManager.hide();
        GatherManager.doDefect();
      });
    },
    doDefect: function() {
      var engine = GatherManager._engine;
      var ui = GatherManager._ui;
      var player = engine.getState('player');
      if (!player.sect) return;
      var oldSect = player.sect;
      player.defectedFromSect = oldSect;
      player.defectionDate = new Date().toISOString();
      player.sect = null;
      player.silver -= 50000;
      player.morality = (player.morality || 0) - 200;
      player.sectContribution = 0;
      engine.setState('player', player);
      JianghuEngine.recordEvent('quest_done', { quest_name: '叛逃' + oldSect, is_evil: true });
      engine.addLog('你已叛出' + oldSect + '，从此四海为家，无门无派。');
      ToastManager.show('已叛逃，成为江湖散人！', 3000);
      ui.renderPage('status');
    }
  };
})();