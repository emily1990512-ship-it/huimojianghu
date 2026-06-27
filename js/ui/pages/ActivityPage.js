// js/ui/pages/ActivityPage.js
// 活动页面渲染 + 副本/世界Boss所有逻辑

const ActivityPage = {
  // ========== 页面渲染 ==========
  render(engine, ui) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    
    const internalLv = window.Utils.getPlayerInternalLevel(player);

    // 副本部分
    let dungeonHtml = '<div class="panel-card"><div class="panel-title">🏔️ 副本</div>';
    
    const dungeons = [
      { id: 'weihu', name: '威虎山寨', level: 15, ticket: 'token_weihu' },
      { id: 'hala', name: '哈拉奥洞窟', level: 40, ticket: 'token_hala' },
      { id: 'langhuan', name: '琅嬛福地', level: 50, ticket: 'token_langhuan' },
      { id: 'fengmo', name: '封魔殿', level: 55, ticket: 'token_fengmo' },
      { id: 'dragon_lair', name: '龙穴', level: 70, ticket: 'token_dragon' }
    ];
    
    dungeons.forEach(d => {
      const ticketCount = player.inventory?.find(i => i.id === d.ticket)?.count || 0;
      const dailyCount = world.dungeonDailyCount?.[d.id] || 0;
      const maxDaily = 1;
      const cleared = world.dungeonProgress?.[d.id]?.cleared || false;
      const metLevelReq = internalLv >= d.level;
      dungeonHtml += `
        <div class="list-item" style="flex-direction:column; align-items:flex-start;">
          <div style="display:flex; justify-content:space-between; width:100%;">
            <strong>${d.name}</strong>
            <span>内功 ${internalLv >= d.level ? '✅' : '🔒'} Lv.${d.level}${!metLevelReq ? ' (不足)' : ''}</span>
          </div>
          <div style="font-size:12px; color:#aaa;">门票：${GameData.items.find(i => i.id === d.ticket)?.name || d.ticket} ×1（持有：${ticketCount}）</div>
          <div style="font-size:12px; color:#aaa;">今日剩余：${maxDaily - dailyCount}/${maxDaily}</div>
          <div style="display:flex; gap:5px; margin-top:5px;">
            <button class="btn-small dungeon-enter-btn" data-dungeon="${d.id}" ${dailyCount >= maxDaily || ticketCount < 1 ? 'disabled' : ''}>进入</button>
            ${cleared ? `<button class="btn-small dungeon-sweep-btn" data-dungeon="${d.id}" ${ticketCount < 1 ? 'disabled' : ''}>扫荡</button>` : ''}
          </div>
        </div>
      `;
    });
    dungeonHtml += '</div>';
    
    // 世界BOSS部分
    let bossHtml = '<div class="panel-card"><div class="panel-title">🐉 世界BOSS</div>';
    
    // 黑风寨大当家
    const heifeng = world.bossHeifeng || { alive: true, dailyChallenges: 0 };
    const heifengTicket = player.inventory?.find(i => i.id === 'token_jianghu')?.count || 0;
    bossHtml += `
      <div class="list-item" style="flex-direction:column; align-items:flex-start;">
        <div style="display:flex; justify-content:space-between; width:100%;">
          <strong>黑风寨大当家</strong>
          <span>Lv.60</span>
        </div>
        <div style="font-size:12px; color:#aaa;">状态：${heifeng.alive ? '可挑战' : '已击败（等待刷新）'}</div>
        <div style="font-size:12px; color:#aaa;">今日挑战：${heifeng.dailyChallenges || 0}/3</div>
        <button class="btn-small boss-enter-btn" data-boss="heifeng" ${!heifeng.alive || heifeng.dailyChallenges >= 3 || heifengTicket < 1 ? 'disabled' : ''}>挑战（消耗江湖巨寇令）</button>
      </div>
    `;
    
    // 青龙
    const qinglong = world.bossQinglong || { hp: 120000, maxHp: 120000, stage: 1, claimedRewards: [false,false,false,false,false], weeklyChallenges: 0 };
    const qinglongTicket = player.inventory?.find(i => i.id === 'token_qinglong')?.count || 0;
    const hpPercent = (qinglong.hp / qinglong.maxHp) * 100;
    const currentStage = qinglong.stage || 1;
    bossHtml += `
      <div class="list-item" style="flex-direction:column; align-items:flex-start; margin-top:10px;">
        <div style="display:flex; justify-content:space-between; width:100%;">
          <strong>🐉 青龙</strong>
          <span>阶段 ${currentStage}/5</span>
        </div>
        <div class="progress-bar" style="margin:5px 0;">
          <div class="progress-fill" style="width:${hpPercent}%;"></div>
        </div>
        <div style="font-size:12px; color:#aaa;">血量：${qinglong.hp}/${qinglong.maxHp}</div>
        <div style="font-size:12px; color:#aaa;">本周挑战：${qinglong.weeklyChallenges || 0}/3</div>
        <div style="display:flex; gap:5px; margin-top:5px;">
          <button class="btn-small boss-enter-btn" data-boss="qinglong" ${qinglong.hp <= 0 || qinglong.weeklyChallenges >= 3 || qinglongTicket < 1 ? 'disabled' : ''}>挑战（消耗青龙令）</button>
          ${ActivityPage._renderQinglongChests(qinglong)}
        </div>
      </div>
    `;
    bossHtml += '</div>';
    
    return dungeonHtml + bossHtml;
  },

  // ========== 青龙宝箱渲染（内部辅助） ==========
  _renderQinglongChests(qinglong) {
    const stages = [
      { stage: 1, hp: 80 },
      { stage: 2, hp: 60 },
      { stage: 3, hp: 40 },
      { stage: 4, hp: 20 },
      { stage: 5, hp: 0 }
    ];
    const currentHpPercent = qinglong.maxHp > 0 ? (qinglong.hp / qinglong.maxHp) * 100 : 0;
    let html = '<div style="display:flex; gap:5px; margin-left:10px;">';
    stages.forEach((s, idx) => {
      const canClaim = currentHpPercent <= s.hp && !qinglong.claimedRewards[idx];
      html += `<button class="btn-small qinglong-chest-btn" data-stage="${idx}" ${canClaim ? '' : 'disabled'}>阶段${idx+1}</button>`;
    });
    html += '</div>';
    return html;
  },

  // ========== 进入副本 ==========
  enterDungeon(engine, ui, dungeonId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const dungeonConfig = {
      weihu: { ticket: 'token_weihu', level: 15, floors: 3, bossId: 'boss_weihu',
        monsters: { 1: 'mob_bandit_sword', 2: 'mob_bandit_elite', 3: 'boss_weihu' } },
      hala: { ticket: 'token_hala', level: 40, floors: 4, bossId: 'boss_hala',
        monsters: { 1: 'mob_cultist_fist', 2: 'mob_cultist_elite_left', 3: 'mob_cultist_elite_right', 4: 'boss_hala' } },
      langhuan: { ticket: 'token_langhuan', level: 50, floors: 71 },
      fengmo: { ticket: 'token_fengmo', level: 55, floors: 5, bossId: 'boss_fengmo',
        monsters: { 1: 'mob_cultist_fanatic', 2: 'mob_blood_priest', 3: 'mob_lich', 4: 'mob_shadow_master', 5: 'boss_fengmo' } },
      dragon_lair: { ticket: 'token_dragon', level: 70, floors: 3, bossId: 'mob_ancient_dragon',
        monsters: { 1: 'mob_wyrmling', 2: 'mob_adult_dragon', 3: 'mob_ancient_dragon' } }
    };
    const config = dungeonConfig[dungeonId];
    if (!config) { ToastManager.show('副本不存在'); return; }
    if (window.Utils.getPlayerInternalLevel(player) < config.level) { ToastManager.show(`需要内功等级 ${config.level}`); return; }
    
    const ticket = player.inventory?.find(i => i.id === config.ticket);
    if (!ticket || ticket.count < 1) { ToastManager.show('门票不足'); return; }
    
    const dailyCount = world.dungeonDailyCount?.[dungeonId] || 0;
    if (dailyCount >= 1) { ToastManager.show('今日次数已用完'); return; }
    
    // 扣除门票
    ticket.count--;
    if (ticket.count <= 0) player.inventory = player.inventory.filter(i => i.id !== config.ticket);

    // 原子操作标记
    engine.setPendingAction({ type: 'enter_dungeon', dungeonId: dungeonId, ticketId: config.ticket, timestamp: Date.now() });
    
    world.dungeonDailyCount[dungeonId] = dailyCount + 1;
    
    // 初始化副本进度
    if (!world.dungeonProgress) world.dungeonProgress = {};
    if (dungeonId === 'langhuan') {
      // 琅嬛福地：每日一次，从1层开始
      const today = new Date().toDateString();
      if (world.langhuanLastDate !== today) {
        world.dungeonProgress[dungeonId] = { currentFloor: 1, cleared: false };
        world.langhuanLastDate = today;
      }
      // 如果同一天内再次进入，从上次存档的层数继续
    } else {
      world.dungeonProgress[dungeonId] = { currentFloor: 1, cleared: false };
    }
    
    engine.setState('player', player);
    engine.setState('world', world);
    
    // 进入第一层战斗
    ActivityPage.startDungeonFloor(engine, ui, dungeonId, 1);
  },

  // ========== 副本层间战斗 ==========
  startDungeonFloor(engine, ui, dungeonId, floor) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    if (dungeonId === 'langhuan') {
      const enemyTypes = ['mob_bandit_sword', 'mob_cultist_fist', 'mob_maskman'];
      const enemyId = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
      const monsterData = GameData.monsters.find(m => m.id === enemyId);
      if (!monsterData) return;
      
      const floorBonus = 1 + floor * 0.03;
      const blessingLevel = Math.floor((floor - 1) / 10);
      const blessingBonus = 1 + blessingLevel * 0.03;
      
      const level = 50 + floor;
      const enemy = BattleManager.createDynamicEnemy(enemyId, player);
      if (enemy) {
        enemy.hp = Math.floor(enemy.hp * floorBonus);
        enemy.maxHp = enemy.hp;
        enemy.attack = Math.floor(enemy.attack * floorBonus);
        enemy.defense = Math.floor(enemy.defense * floorBonus);
        enemy.name = `[${floor}层] ${enemy.name}`;
      }
      
      window._langhuanFloor = floor;
      window._langhuanBlessing = blessingLevel;
      
      engine.addLog(`进入琅嬛福地第${floor}层，遭遇${enemy.name}！`);
      ui.showBattleModal(enemy);
      return;
    }
    
    const config = {
      weihu: { 1: 'mob_bandit_sword', 2: 'mob_bandit_elite', 3: 'boss_weihu' },
      hala: { 1: 'mob_cultist_fist', 2: 'mob_cultist_elite_left', 3: 'mob_cultist_elite_right', 4: 'boss_hala' },
      fengmo: { 1: 'mob_cultist_fanatic', 2: 'mob_blood_priest', 3: 'mob_lich', 4: 'mob_shadow_master', 5: 'boss_fengmo' },
      dragon_lair: { 1: 'mob_wyrmling', 2: 'mob_adult_dragon', 3: 'mob_ancient_dragon' }
    };
    const enemyId = config[dungeonId]?.[floor];
    if (!enemyId) { ToastManager.show('副本配置错误'); return; }
    
    const monsterData = GameData.monsters.find(m => m.id === enemyId);
    if (!monsterData) return;

        let enemy;
    if (monsterData.type === 'boss') {
      // 动态等级：根据副本最低进入等级和玩家等级计算
      const minDungeonLevel = monsterData.minDungeonLevel || monsterData.level || 60;
      const base = player.level + 20;
      const bonus = Math.max(0, Math.floor((player.level - minDungeonLevel) / 85 * 180));
      const bossLevel = base + bonus;
      enemy = BattleManager.createDynamicEnemy(enemyId, bossLevel);
      if (!enemy) {
        enemy = { 
          ...monsterData, 
          hp: monsterData.hp, maxHp: monsterData.hp,
          attack: monsterData.attack, defense: monsterData.defense,
          level: bossLevel,
          statuses: [], cooldowns: {}, isBoss: true 
        };
      } else {
        enemy.isBoss = true;
        enemy.level = bossLevel;
      }

    } else {
      enemy = BattleManager.createDynamicEnemy(enemyId, player.level || 15);
    }
    
    engine.addLog(`进入${dungeonId}第${floor}层，遭遇${enemy.name}！`);
    ui.showBattleModal(enemy);
  },

  // ========== 扫荡副本 ==========
  sweepDungeon(engine, ui, dungeonId) {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const sweepDataOrig = GameData.dungeonSweep?.[dungeonId];
    let sweepData = sweepDataOrig;
    if (!sweepData && dungeonId === 'langhuan') {
      // 琅嬛福地扫荡：按10层一档，只能扫荡到所在档的满10层奖励
      const langProgress = world.dungeonProgress?.langhuan;
      const reachedFloor = langProgress?.currentFloor || 1;
      // 计算可扫荡的最高整10层（如打到19层→只能扫荡10层奖励）
      var sweepFloor = Math.floor((reachedFloor - 1) / 10) * 10;
      if (sweepFloor < 10) { ToastManager.show('至少需要通关10层才能扫荡'); return; }
      sweepData = {
        exp: sweepFloor * 300,
        silver: sweepFloor * 200,
        potential: sweepFloor * 20,
        extraDrops: []
      };
      if (sweepFloor >= 50) {
        sweepData.extraDrops.push({ itemId: 'enhance_stone_top', prob: 80, count: 1 });
      } else if (sweepFloor >= 30) {
        sweepData.extraDrops.push({ itemId: 'enhance_stone_super', prob: 70, count: 1 });
      } else if (sweepFloor >= 10) {
        sweepData.extraDrops.push({ itemId: 'enhance_stone_high', prob: 60, count: 1 });
      }
      sweepData.sweepFloor = sweepFloor;
    }
    if (!sweepData) { ToastManager.show('无法扫荡'); return; }
    
    const ticketMap = { weihu: 'token_weihu', hala: 'token_hala', langhuan: 'token_langhuan', fengmo: 'token_fengmo', dragon_lair: 'token_dragon' };
    const ticketId = ticketMap[dungeonId];
    const ticket = player.inventory?.find(i => i.id === ticketId);
    if (!ticket || ticket.count < 1) { ToastManager.show('门票不足'); return; }
    
    if (!world.dungeonProgress?.[dungeonId]?.cleared) {
      ToastManager.show('需先通关一次才能扫荡');
      return;
    }
    // 每日扫荡次数限制（每副本3次）
    if (!world.dungeonSweepCount) world.dungeonSweepCount = {};
    var sweepCount = world.dungeonSweepCount[dungeonId] || 0;
    if (sweepCount >= 3) { ToastManager.show('今日扫荡次数已用完（3/3）'); return; }
    
    ticket.count--;
    if (ticket.count <= 0) player.inventory = player.inventory.filter(i => i.id !== ticketId);
    
    player.potential += (sweepData.exp || 0);  // B2：扫荡经验转潜能
    player.silver += sweepData.silver;
    player.potential += sweepData.potential;
    
    let droppedItems = [];
    
    if (sweepData.extraDrops) {
      sweepData.extraDrops.forEach(drop => {
        if (Math.random() * 100 < drop.prob) {
          const itemData = GameData.items.find(i => i.id === drop.itemId);
          const isEquipment = itemData && (itemData.type === 'weapon' || itemData.type === 'armor' || itemData.type === 'pants' || itemData.type === 'necklace' || itemData.type === 'ring' || itemData.type === 'shoes');
          const newItem = { id: drop.itemId, count: 1 };
          if (isEquipment) {
            const affixes = window.Utils.generateEquipmentAffixes(drop.itemId);
            if (affixes.length > 0) newItem.affixes = affixes;
          }
          const existing = player.inventory.find(i => i.id === drop.itemId && !isEquipment);
          if (existing && !isEquipment) existing.count++;
          else player.inventory.push(newItem);
          if (itemData) droppedItems.push(itemData.name);
        }
      });
    }
    
    if (sweepData.tokenPieces) {
      const pieceCount = window.Utils.randomInt(sweepData.tokenPieces.min, sweepData.tokenPieces.max);
      const existing = player.inventory.find(i => i.id === sweepData.tokenPieces.itemId);
      if (existing) existing.count += pieceCount;
      else player.inventory.push({ id: sweepData.tokenPieces.itemId, count: pieceCount });
      const itemData = GameData.items.find(i => i.id === sweepData.tokenPieces.itemId);
      if (itemData) droppedItems.push(`${itemData.name} ×${pieceCount}`);
    }
    
    world.dungeonSweepCount[dungeonId] = sweepCount + 1;
    engine.setState('player', player);
    engine.setState('world', world);
    var sweepInfo = dungeonId === 'langhuan' && sweepData.sweepFloor ? '（' + sweepData.sweepFloor + '层）' : '';
    ToastManager.show(`扫荡完成${sweepInfo}！(${sweepCount + 1}/3)`);
    
    let dropLog = '';
    if (droppedItems.length > 0) {
      dropLog = `，获得：${droppedItems.join('、')}`;
    }
    engine.addLog(`扫荡${dungeonId}，获得经验 ${sweepData.exp}，银两 ${sweepData.silver}${dropLog}。`);
  },

  // ========== 挑战世界BOSS ==========
  startBossBattle(engine, ui, bossId) {
    const player = engine.getState('player');
    const world = engine.getState('world');

    if (bossId === 'heifeng') {
      const boss = GameData.monsters.find(m => m.id === 'boss_heifeng');
      if (!boss) { ToastManager.show('Boss 配置错误'); return false; }
      const minLevel = 60;
      const base = player.level + 20;
      const bonus = Math.max(0, Math.floor((player.level - minLevel) / 85 * 180));
      const bossLevel = base + bonus;
      const enemy = BattleManager.createDynamicEnemy(boss.id, bossLevel);
      if (!enemy) { ToastManager.show('Boss 配置错误'); return false; }
      engine.addLog(`挑战黑风寨大当家（Lv.${bossLevel}）！`);
      ui.showBattleModal(enemy);
      return true;
    }

    if (bossId === 'qinglong') {
      const boss = GameData.monsters.find(m => m.id === 'boss_qinglong');
      if (!boss) { ToastManager.show('Boss 配置错误'); return false; }
      const currentStage = world.bossQinglong.stage || 1;
      const stageConfig = GameData.bossQinglongStages?.stages?.[currentStage - 1];
      const damageCapRatio = stageConfig?.damageCapRatio || 0.08;
      const minQinglongLevel = 80;
      const baseQL = player.level + 20;
      const bonusQL = Math.max(0, Math.floor((player.level - minQinglongLevel) / 85 * 180));
      const qlLevel = Math.min(500, baseQL + bonusQL);
      const qlBase = BalanceData.getMonsterBase(qlLevel);
      const enemy = {
        ...boss,
        hp: Math.floor(qlBase.hp * 5),
        maxHp: Math.floor(qlBase.hp * 5),
        attack: Math.floor(qlBase.attack * 2),
        defense: Math.floor(qlBase.defense * 1.8),
        level: qlLevel,
        statuses: [],
        cooldowns: {},
        isQinglong: true,
        damageCapRatio: damageCapRatio
      };
      engine.addLog('挑战青龙！');
      ui.showBattleModal(enemy);
      return true;
    }

    ToastManager.show('Boss 不存在');
    return false;
  },

  enterBoss(engine, ui, bossId) {
    const player = engine.getState('player');
    const world = engine.getState('world');

    if (bossId === 'heifeng') {
      const ticket = player.inventory?.find(i => i.id === 'token_jianghu');
      if (!ticket || ticket.count < 1) { ToastManager.show('需要江湖巨寇令'); return; }
      if (world.bossHeifeng.dailyChallenges >= 3) { ToastManager.show('今日挑战次数已用完'); return; }

      ticket.count--;
      if (ticket.count <= 0) player.inventory = player.inventory.filter(i => i.id !== 'token_jianghu');
      world.bossHeifeng.dailyChallenges++;
      engine.setPendingAction({ type: 'enter_boss', bossId: 'heifeng', ticketId: 'token_jianghu', timestamp: Date.now() });
      this.startBossBattle(engine, ui, 'heifeng');
    } else if (bossId === 'qinglong') {
      const ticket = player.inventory?.find(i => i.id === 'token_qinglong');
      if (!ticket || ticket.count < 1) { ToastManager.show('需要青龙令'); return; }
      if (world.bossQinglong.weeklyChallenges >= 3) { ToastManager.show('本周挑战次数已用完'); return; }
      if (world.bossQinglong.hp <= 0) { ToastManager.show('青龙已被击败'); return; }

      ticket.count--;
      if (ticket.count <= 0) player.inventory = player.inventory.filter(i => i.id !== 'token_qinglong');
      world.bossQinglong.weeklyChallenges++;
      engine.setPendingAction({ type: 'enter_boss', bossId: 'qinglong', ticketId: 'token_qinglong', timestamp: Date.now() });
      this.startBossBattle(engine, ui, 'qinglong');
    }

    engine.setState('player', player);
    engine.setState('world', world);
  },

  resumePendingAction(engine, ui, action) {
    if (action.type === 'enter_dungeon') {
      const world = engine.getState('world');
      const floor = world.dungeonProgress?.[action.dungeonId]?.currentFloor || 1;
      engine.clearPendingAction();
      this.startDungeonFloor(engine, ui, action.dungeonId, floor);
      ToastManager.show('已恢复副本挑战');
      return true;
    }
    if (action.type === 'enter_boss') {
      engine.clearPendingAction();
      const ok = this.startBossBattle(engine, ui, action.bossId);
      if (ok) ToastManager.show('已恢复首领挑战');
      return ok;
    }
    return false;
  },

  // ========== 领取青龙宝箱 ==========
  claimQinglongChest(engine, ui, stageIdx) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const qinglong = world.bossQinglong;
    const hpPercent = (qinglong.hp / qinglong.maxHp) * 100;
    const stageThresholds = [80, 60, 40, 20, 0];
    
    if (hpPercent > stageThresholds[stageIdx]) { ToastManager.show('未达成阶段'); return; }
    if (qinglong.claimedRewards && qinglong.claimedRewards[stageIdx]) { ToastManager.show('已领取'); return; }
    
    if (!qinglong.claimedRewards) qinglong.claimedRewards = [false, false, false, false, false];
    qinglong.claimedRewards[stageIdx] = true;
    
    const stageConfig = GameData.bossQinglongStages?.stages?.[stageIdx];
    if (!stageConfig) { ToastManager.show('配置错误'); return; }
    
    const chest = stageConfig.chest;
    if (chest && chest.rewards) {
      chest.rewards.forEach(r => {
        if (r.type === 'gold') {
          player.gold = (player.gold || 0) + r.count;
          engine.addLog(`获得金条 ×${r.count}`);
        } else if (r.type === 'equip') {
          const qualities = r.quality || [];
          let selectedQuality = qualities[Math.floor(Math.random() * qualities.length)];
          if (r.legendProb && Math.random() * 100 < r.legendProb) {
            selectedQuality = 'red';
          }
          const levelMap = { green: 60, blue: 60, purple: 60, orange: 60, red: 60 };
          const equipLevel = levelMap[selectedQuality] || 60;
          const generatedEquip = window.Utils.generateRandomEquip(selectedQuality, equipLevel);
          if (generatedEquip) {
            const newItem = { id: generatedEquip.id, count: 1, _equipData: generatedEquip };
            player.inventory.push(newItem);
            engine.addLog(`获得 ${generatedEquip.name}！`);
          }
        } else if (r.type === 'exp') {
          player.potential += r.count;  // B2：活动奖励经验转潜能
          engine.addLog(`获得潜能 ×${r.count}`);
        } else if (r.itemId) {
          const existing = player.inventory.find(i => i.id === r.itemId);
          if (existing) existing.count += r.count; 
          else player.inventory.push({ id: r.itemId, count: r.count });
          const itemData = GameData.items.find(i => i.id === r.itemId);
          engine.addLog(`获得 ${itemData?.name || r.itemId} ×${r.count}`);
        } else if (r.title) {
          if (!player.titles) player.titles = [];
          if (!player.titles.includes(r.title)) {
            player.titles.push(r.title);
            engine.addLog(`获得称号：${GameData.titles.find(t=>t.id===r.title)?.name || r.title}`);
          }
        }
      });
    }
    
    engine.setState('world', world);
    var updatedPlayer = window.Utils.checkLevelUp(player);
    engine.setState('player', updatedPlayer);
    ToastManager.show(`领取阶段${stageIdx+1}宝箱成功！`);
    ui.renderPage('activity');
  }
};