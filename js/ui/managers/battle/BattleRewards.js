// ==================== 战斗结算与奖励 ====================
const BattleRewards = (function() {
  let engine, ui, GameData, Utils, BalanceData, ModalManager, ToastManager;
  let battleCtx; // 共享状态
  let battleCore; // 可能需要调用return

  function init(deps) {
    engine = deps.engine;
    ui = deps.ui;
    GameData = deps.GameData;
    Utils = deps.Utils;
    BalanceData = deps.BalanceData;
    ModalManager = deps.ModalManager;
    ToastManager = deps.ToastManager;
    battleCtx = deps.battleCtx;
    battleCore = deps.battleCore;
  }

  function endBattle(victory, enemy) {
    // 激活点击屏蔽：防止"杀死敌人的最后一击"穿透到下方页面
    window._clickShieldUntil = Date.now() + 600;
    battleCtx.battleLock = false;
    // ===== 魂境试炼结束处理（恢复原始角色） =====
    if (battleCtx.battlePlayer && battleCtx.battlePlayer._trialOriginal) {
      var trialPlayer = battleCtx.battlePlayer;
      if (victory && trialPlayer._trialData) {
        var td = trialPlayer._trialData;
        if (td.rewards && td.rewards.passive) {
          if (!trialPlayer.permanentBuffs) trialPlayer.permanentBuffs = {};
          trialPlayer.permanentBuffs[td.rewards.passive] = td.rewards.passiveDesc || td.rewards.passive;
          ToastManager.show('试炼通过！获得永久被动：' + td.rewards.passive);
        }
        if (td.rewards && td.rewards.title) {
          if (!trialPlayer.titles) trialPlayer.titles = [];
          if (!trialPlayer.titles.includes(td.rewards.title)) trialPlayer.titles.push(td.rewards.title);
        }
        if (trialPlayer._trialType === 'breakthrough') {
          if (!trialPlayer.achievedBreakthroughs) trialPlayer.achievedBreakthroughs = [];
          if (!trialPlayer.achievedBreakthroughs.includes(trialPlayer._trialKey)) trialPlayer.achievedBreakthroughs.push(trialPlayer._trialKey);
          engine.addLog('境界突破——' + (td.title || '') + '！');
          JianghuEngine.recordEvent('skill_milestone', { skill_name: td.title || '境界', level: trialPlayer._trialKey, skill_type: 'internal' });
        }
      }
      var restored = trialPlayer._trialOriginal;
      restored.potential = trialPlayer.potential;
      restored.silver = trialPlayer.silver;
      restored.inventory = trialPlayer.inventory;
      if (trialPlayer.achievedBreakthroughs) restored.achievedBreakthroughs = trialPlayer.achievedBreakthroughs;
      if (trialPlayer.titles) restored.titles = trialPlayer.titles;
      if (trialPlayer.permanentBuffs) restored.permanentBuffs = trialPlayer.permanentBuffs;
      restored._trialOriginal = null;
      restored._trialType = null;
      restored._trialKey = null;
      restored._trialData = null;
      engine.setState('player', restored);
      engine.clearBattleState();
      var fsTrial = document.getElementById('battle-fullscreen');
      if (fsTrial) fsTrial.remove();
      if (window._battleTimeoutId) { clearTimeout(window._battleTimeoutId); window._battleTimeoutId = null; }
      battleCtx.currentBattleEnemy = null;
      battleCtx.currentPlayerTricks = [];
      battleCtx.battleLogs = [];
      if (victory && trialPlayer._trialData && trialPlayer._trialData.narrativeOutro) {
        ModalManager.show('<div style="line-height:2.2; font-size:15px; padding:10px;"><p style="font-size:18px; text-align:center; color:#ffd700;">' + (trialPlayer._trialData.title || '试炼') + '</p><p>' + trialPlayer._trialData.narrativeOutro + '</p></div><div class="modal-buttons"><button class="btn btn-primary" id="trial-done">返回江湖</button></div>', '魂境消散');
        document.getElementById('trial-done').addEventListener('click', function() { ModalManager.hide(); ui.renderPage('jianghu'); });
      } else {
        ui.renderPage('jianghu');
      }
      return;
    }
    // 灵眼守护者战斗胜利 → 自动激活灵眼
    if (victory && enemy._isGuardian && enemy._eyeId) {
      var world = engine.getState('world');
      if (!world.activatedSpiritEyes) world.activatedSpiritEyes = [];
      if (world.activatedSpiritEyes.indexOf(enemy._eyeId) === -1) {
        world.activatedSpiritEyes.push(enemy._eyeId);
        engine.setState('world', world);
        var eyeData = (GameData.spiritEyes || []).find(function(e) { return e.id === enemy._eyeId; });
        if (eyeData) {
          ToastManager.show(eyeData.rewardText || '灵眼已激活！', 4000);
          engine.addLog('灵眼「' + eyeData.name + '」已激活——' + eyeData.memoryTitle);
          ui.updateQuestProgress('activate_eye', enemy._eyeId, 1);
        }
      }
    }
    var fs3 = document.getElementById('battle-fullscreen'); if (fs3) fs3.remove();
    if (window._battleTimeoutId) { clearTimeout(window._battleTimeoutId); window._battleTimeoutId = null; }
    engine.setState('player', battleCtx.battlePlayer);
    engine.clearBattleState();
    const player = battleCtx.battlePlayer;
    player.statuses = [];
    if (player.langhuanBlessing) {
      const world = engine.getState('world');
      const currentDungeon = Object.keys(world.dungeonProgress || {}).find(
        dId => world.dungeonProgress[dId] && !world.dungeonProgress[dId].cleared
      );
      if ((!currentDungeon || (currentDungeon !== 'langhuan' && player.langhuanBlessing && player.langhuanBlessing.mapId !== 'langhuan'))) player.langhuanBlessing = { level: 0, mapId: null };
    }
    if (enemy) enemy.statuses = [];
    
    if (victory) {
      if (!enemy._sectTrial) {
        const silver = Utils.calcBattleSilver(enemy.level);
        const potential = Utils.calcBattlePotential(enemy.level);
        player.silver += silver;
        player.potential += potential;
      }
    // NPC 切磋保护
    if (enemy._isNpc && enemy.hp <= 0) {
      enemy.hp = 1;
      victory = true;
      engine.addLog(enemy.name + '身上带伤，摆摆手道：“今天就到这吧，改日再战！”');
      ToastManager.show(enemy.name + '已认输');
      engine.setState('player', player);
      engine.clearBattleState();
      var fsNpc = document.getElementById('battle-fullscreen');
      if (fsNpc) fsNpc.remove();
      ModalManager.hide();
      ui.renderPage('jianghu');
      battleCtx.currentBattleEnemy = null;
      return;
    }
    if (!enemy._isNpc) {
      player.totalKills = (player.totalKills || 0) + 1;
    }
      if (enemy.isBoss || enemy.type === 'boss' || enemy.type === 'worldboss') {
        if (!player.killedBosses) player.killedBosses = [];
        if (!player.killedBosses.includes(enemy.id)) player.killedBosses.push(enemy.id);
        if (enemy.isQinglong && enemy.hp <= 0) {
          if (!player.killedBosses.includes('boss_qinglong')) player.killedBosses.push('boss_qinglong');
        }
      }
      if (victory && player.hp > 0 && player.maxHp > 0) {
        const hpPercent = player.maxHp > 0 ? (player.hp / player.maxHp) * 100 : 0;
        if (hpPercent <= 5) player.surviveNearDeath = (player.surviveNearDeath || 0) + 1;
      }
      if (!player.maxSingleDamage) player.maxSingleDamage = 0;
      if (enemy._isNpc) {
        const npc = GameData.npcs.find(n => n.id === enemy._npcId);
        if (npc) {
          if (typeof JianghuEngine !== 'undefined') JianghuEngine.recordEvent('npc_attack', { npc_id: npc.id, npc_name: npc.name, npc_faction: npc.faction, result: 'win' });
          if (npc.faction === 'good') {
            player.morality = (player.morality || 0) - 30;
            engine.addLog(`你袭击了正派人物 ${npc.name}，恶名增加。`);
          } else if (npc.faction === 'evil') {
            player.morality = (player.morality || 0) + 15;
            engine.addLog(`你惩处了邪派人物 ${npc.name}，侠义值上升。`);
          }
        }
      }
      engine.setState('player', player);
      const setEffects = Utils.getSetEffects(player);
      if (setEffects.killHeal && setEffects.killHeal > 0) {
        const healAmount = Math.floor(player.maxHp * setEffects.killHeal / 100);
        player.hp = Math.min(player.maxHp, player.hp + healAmount);
        battleCtx._uiAddBattleLog(`血刀套装效果触发：你回复了 ${healAmount} 点生命！`);
      }
      const hpPercent2 = player.maxHp > 0 ? (player.hp / player.maxHp) * 100 : 0;
      if (hpPercent2 <= 5) {
        const narrowText = (GameData.textPools?.battleSpecial?.narrowVictory) || '你在绝境中撑住了最后一口气，敌人却先一步倒下！险胜！';
        battleCtx._uiAddBattleLog(narrowText);
      }
      Utils.applyMasteryLuck(player);
      engine.setState('player', player);

      if (enemy._sectTrial && typeof SectTrialManager !== 'undefined') {
        const handled = SectTrialManager.onTrialBattleEnd(engine, ui, victory, enemy);
        if (handled) {
          ModalManager.hide();
          ui.renderPage('jianghu');
          battleCtx.currentBattleEnemy = null;
          battleCtx.currentBattleEnemy = null;
          battleCtx.currentPlayerTricks = [];
          return;
        }
      }

      ui.updateQuestProgress('kill', enemy.id, 1);
      
      const world = engine.getState('world');
      const currentDungeon = Object.keys(world.dungeonProgress || {}).find(dId => world.dungeonProgress[dId] && !world.dungeonProgress[dId].cleared);
      if (currentDungeon) {
        const progress = world.dungeonProgress[currentDungeon];
        const maxFloors = { weihu: 3, hala: 4, langhuan: 70, fengmo: 5, dragon_lair: 3 };
        const maxFloor = maxFloors[currentDungeon] || 3;
        // 每层怪物名称提示
        const config = { weihu: { 1: 'mob_bandit_sword', 2: 'mob_bandit_elite', 3: 'boss_weihu' },
          hala: { 1: 'mob_cultist_fist', 2: 'mob_cultist_elite_left', 3: 'mob_cultist_elite_right', 4: 'boss_hala' },
          fengmo: { 1: 'mob_cultist_fanatic', 2: 'mob_blood_priest', 3: 'mob_lich', 4: 'mob_shadow_master', 5: 'boss_fengmo' },
          dragon_lair: { 1: 'mob_wyrmling', 2: 'mob_adult_dragon', 3: 'mob_ancient_dragon' } };
        var nextMonsterId = (config[currentDungeon] || {})[progress.currentFloor + 1];
        var nextMonster = nextMonsterId ? GameData.monsters.find(function(m) { return m.id === nextMonsterId; }) : null;
        if (progress.currentFloor < maxFloor) {
          progress.currentFloor++;
          world.dungeonProgress[currentDungeon] = progress;
          engine.setState('world', world);
          if (nextMonster) ToastManager.show('进入第' + progress.currentFloor + '层：' + nextMonster.name, 2000);
          ui.startDungeonFloor(currentDungeon, progress.currentFloor);
          return;
        } else {
          progress.cleared = true;
          world.dungeonProgress[currentDungeon] = progress;
          engine.setState('world', world);
          ToastManager.show(`恭喜通关${currentDungeon}！`);
          engine.addLog(`你成功通关了${currentDungeon}！`);
          if (currentDungeon === 'langhuan') {
            const langProgress = world.dungeonProgress[currentDungeon];
            const currentFloor = langProgress.currentFloor;
            
            // 更新最高通关层数
            if (!world.langhuanHighestFloor || currentFloor > world.langhuanHighestFloor) {
              world.langhuanHighestFloor = currentFloor;
            }
            
            // 首次通关每10层奖励（只发一次）
            if (!world.langhuanClaimedFloors) world.langhuanClaimedFloors = {};
            const rewardFloors = [10, 20, 30, 40, 50, 60, 70];
            for (const floor of rewardFloors) {
              if (currentFloor >= floor && !world.langhuanClaimedFloors[floor]) {
                world.langhuanClaimedFloors[floor] = true;
                const rewards = BalanceData.langhuanFirstRewards?.[floor] || [];
                rewards.forEach(r => {
                  if (r.id === 'gold') {
                    player.gold = (player.gold || 0) + r.count;
                    engine.addLog(`首通琅嬛福地${floor}层，获得金条 ×${r.count}！`);
                  } else if (r.id === 'shard_choice') {
                    const existing = player.inventory.find(inv => inv.id === 'shard_choice');
                    if (existing) existing.count += r.count;
                    else player.inventory.push({ id: 'shard_choice', count: r.count });
                    engine.addLog(`首通琅嬛福地${floor}层，获得绝学碎片自选箱 ×${r.count}！`);
                  } else if (r.id === 'equip_green_choice') {
                    const generated = Utils.generateRandomEquip('green', 60);
                    if (generated) {
                      player.inventory.push({ id: generated.id, count: 1, _equipData: generated });
                      engine.addLog(`首通琅嬛福地${floor}层，获得${generated.name}！`);
                    }
                  } else if (r.id === 'enhance_stone_top') {
                    const existing = player.inventory.find(inv => inv.id === 'enhance_stone_top');
                    if (existing) existing.count += r.count;
                    else player.inventory.push({ id: 'enhance_stone_top', count: r.count });
                    engine.addLog(`首通琅嬛福地${floor}层，获得顶级强化石 ×${r.count}！`);
                  } else if (r.id === 'enhance_stone_god') {
                    const existing = player.inventory.find(inv => inv.id === 'enhance_stone_god');
                    if (existing) existing.count += r.count;
                    else player.inventory.push({ id: 'enhance_stone_god', count: r.count });
                    engine.addLog(`首通琅嬛福地${floor}层，获得神级强化石 ×${r.count}！`);
                  } else {
                    const existing = player.inventory.find(inv => inv.id === r.id);
                    if (existing) existing.count += (r.count || 1);
                    else player.inventory.push({ id: r.id, count: r.count || 1 });
                    const itemName = GameData.items.find(it => it.id === r.id)?.name || r.id;
                    engine.addLog(`首通琅嬛福地${floor}层，获得${itemName} ×${r.count || 1}！`);
                  }
                });
              }
            }

            // 新增：每30/50/70层保底碎片
            if (currentFloor === 30 || currentFloor === 50 || currentFloor === 70) {
              const existingShard = player.inventory.find(inv => inv.id === 'shard_choice');
              if (existingShard) existingShard.count += 1;
              else player.inventory.push({ id: 'shard_choice', count: 1 });
              engine.addLog(`通关福地第${currentFloor}层，获得绝学碎片自选箱 ×1（保底）！`);
            }
            
            // 琅嬛福地祝福：每10层获得攻击和防御加成
            const blessingLevel = Math.floor(currentFloor / 10);
            if (blessingLevel > 0) {
              if (!player.langhuanBlessing) player.langhuanBlessing = { level: 0 };
              player.langhuanBlessing.level = blessingLevel;
              player.langhuanBlessing.mapId = currentDungeon;
              engine.addLog(`福地祝福！当前层数 ${currentFloor}，获得攻击+${blessingLevel * 3}%、防御+${blessingLevel * 3}%。`);
            }
            
            engine.setState('player', player);
            engine.setState('world', world);
          }
        }
      }
      if (enemy.isQinglong) {
        world.bossQinglong.hp = enemy.hp;
        if (enemy.hp <= 0) {
          world.bossQinglong.hp = 0;
          ui.checkDragonSlayerAchievement(enemy, true);
        }
        const hpPercent = enemy.maxHp > 0 ? (enemy.hp / enemy.maxHp) * 100 : 0;
        const stageThresholds = [80, 60, 40, 20, 0];
        for (let i = 0; i < stageThresholds.length; i++) {
          if (hpPercent <= stageThresholds[i] && world.bossQinglong.stage < i + 1) {
            world.bossQinglong.stage = i + 1;
            engine.addLog(`青龙进入第${i+1}阶段！`);
          }
        }
        engine.setState('world', world);
      }
      const beastMonsters = ['mob_wolf', 'mob_snow_wolf', 'mob_cave', 'mob_jade_bee'];
      if (beastMonsters.includes(enemy.id)) {
        const skinLevel = player.lifeSkills?.skin || 1;
        const successRate = Math.min(95, 70 + skinLevel * 0.5);
        if (Math.random() * 100 <= successRate) {
          const baseCount = 1 + Math.floor(skinLevel / 10);
          let dropItems = [{ id: 'mat_leather', count: baseCount }];
          if (skinLevel >= 25 && Math.random() < 0.05) { 
            dropItems.push({ id: 'skin_wolf_king', count: 1 }); 
            engine.addLog(`你眼前一亮，剥取到了珍贵的狼王皮！`); 
          }
          dropItems.forEach(drop => {
            const itemData = GameData.items.find(it => it.id === drop.id);
            const isEquip = itemData && Utils.isEquipType(itemData.type);
            const count = (drop.min && drop.max) ? Utils.randomInt(drop.min, drop.max) : (drop.count || 1);
            
            if (isEquip) {
              for (let c = 0; c < count; c++) {
                const instance = Utils.generateEquipInstance(drop.id);
                if (instance) {
                  const affixes = Utils.generateEquipmentAffixes(drop.id);
                  const newItem = { id: instance.id, count: 1, _equipData: instance };
                  if (affixes.length > 0) newItem.affixes = affixes;
                  player.inventory.push(newItem);
                }
              }
            } else {
              const existing = player.inventory.find(i => i.id === drop.id);
              if (existing) existing.count += count;
              else player.inventory.push({ id: drop.id, count: count });
            }
          });
          let expGain = dropItems.length > 1 ? 7 : 5;
          if (!player.lifeSkillExp) player.lifeSkillExp = { herb:0, mine:0, skin:0, fish:0 };
          player.lifeSkillExp.skin = (player.lifeSkillExp.skin || 0) + expGain;
          const expTable = GameData.lifeSkillExp || [];
          const currentLevel = player.lifeSkills.skin;
          const nextLevelExp = expTable.find(e => e.level === currentLevel + 1)?.exp;
          if (nextLevelExp && player.lifeSkillExp.skin >= nextLevelExp) { 
            player.lifeSkills.skin += 1; 
            ToastManager.show(`剥皮升级到 ${player.lifeSkills.skin} 级！`); 
          }
          engine.addLog(`你从${enemy.name}身上剥取了兽皮 ×${baseCount}。`);
        } else { 
          engine.addLog(`剥皮失败，什么也没有得到。`); 
        }
        engine.setState('player', player);
      }
      if (currentDungeon && world.dungeonProgress[currentDungeon]?.cleared) {
        ui.updateQuestProgress('clear_dungeon', currentDungeon, 1);
        if (currentDungeon === 'langhuan') {
          const langProgress = world.dungeonProgress[currentDungeon];
          if (langProgress.currentFloor >= 10) ui.updateQuestProgress('clear_dungeon', 'dungeon_langhuan', 1);
        }
      }
      const enemyData = GameData.monsters.find(m => m.id === enemy.id);
      // ========== Phase 1: 运气系统处理 ==========
      // 运气计数器：每场战斗+1，每10场整数重置同时获得好运 
      player.luckCounter = (player.luckCounter || 0) + 1;
      if (player.luckCounter >= CoreData.dropSystem.luckSystem.battlesPerLuck) {
        player.currentLuck = (player.currentLuck || 0) + 1;
        player.luckCounter = 0;
        engine.addLog(`好运积累！当前好运: +${player.currentLuck}`);
      }
      // 失败保底：失败次数增加下次控制率
      const hasCriticalLuck = player.currentLuck > 0;
      // M-07: luck consumed below when actually used // 好运被消耗

      if (enemyData && enemyData.dropTable) {
        const dropConfig = GameData.dropTables[enemyData.dropTable];
        if (dropConfig) {
          (dropConfig.guaranteed || []).forEach(drop => {
            if (drop.id === 'silver') player.silver += (drop.min && drop.max) ? Utils.randomInt(drop.min, drop.max) : (drop.count || 0);
            else if (drop.id === 'potential') player.potential += drop.count || 0;
            else {
              const itemData = GameData.items.find(it => it.id === drop.id);
              const isEquip = itemData && Utils.isEquipType(itemData.type);
              const count = (drop.min && drop.max) ? Utils.randomInt(drop.min, drop.max) : (drop.count || 1);
              if (isEquip) {
                for (let c = 0; c < count; c++) {
                  const instance = Utils.generateEquipInstance(drop.id);
                  if (instance) {
                    const affixes = Utils.generateEquipmentAffixes(drop.id);
                    const newItem = { id: instance.id, count: 1, _equipData: instance };
                    if (affixes.length > 0) newItem.affixes = affixes;
                    player.inventory.push(newItem);
                  }
                }
              } else {
                const existing = player.inventory.find(i => i.id === drop.id);
                if (existing) existing.count += count;
                else player.inventory.push({ id: drop.id, count: count });
              }
              const itemName = GameData.items.find(it => it.id === drop.id)?.name || drop.id;
              engine.addLog(`获得 ${itemName} ×${count}`);
              ui.updateQuestProgress('collect', drop.id, count);
            }
          });
          // ========== Phase 1: 碎片系统 + 控制掉落 ==========
          // 碎片掉落（普通怪物 50%, ELITE 35%, BOSS 0%）
          const isElite = enemy.type === 'elite';
          const isBoss = enemy.type === 'boss' || enemy.type === 'worldboss';
          let fragmentDropChance = CoreData.dropSystem.fragmentShardDrop.probability; // 50%
          if (isBoss) fragmentDropChance = 0; // BOSS 不掉碎片，只掉装备
          else if (isElite) fragmentDropChance = 0.35; // 精英 35%
          
          // 好运加成
          if (hasCriticalLuck) fragmentDropChance *= CoreData.dropSystem.luckSystem.luckDropMultiplier;
          
          if (Math.random() * 100 < (fragmentDropChance * 100)) {
            const fragmentCount = CoreData.dropSystem.fragmentShardDrop.countPerDrop;
            const existing = player.inventory.find(i => i.id === CoreData.dropSystem.fragmentShardDrop.fragmentId);
            if (existing) existing.count = (existing.count || 0) + fragmentCount;
            else player.inventory.push({ id: CoreData.dropSystem.fragmentShardDrop.fragmentId, count: fragmentCount });
            engine.addLog(`找到 装备碎片 ×${fragmentCount}`);
            
            // 检查是否满需合成（会自动合成）
            let fragmentInv = player.inventory.find(i => i.id === CoreData.dropSystem.fragmentShardDrop.fragmentId);
            while (fragmentInv && fragmentInv.count >= CoreData.dropSystem.fragmentShardDrop.fragmentsPerCraft) {
              fragmentInv.count -= CoreData.dropSystem.fragmentShardDrop.fragmentsPerCraft;
              const generatedEquip = Utils.generateRandomEquip(CoreData.dropSystem.fragmentShardDrop.craftRewardQuality, enemy.level);
              if (generatedEquip) {
                player.inventory.push({ id: generatedEquip.id, count: 1, _equipData: generatedEquip });
                engine.addLog(`！碎片合成完成：${generatedEquip.name}`);
              }
            }
          }
          
          (dropConfig.probability || []).forEach(drop => {
            if (Math.random() * 100 < drop.prob) {
              if (drop.id === 'silver') {
                player.silver += (drop.min && drop.max) ? Utils.randomInt(drop.min, drop.max) : (drop.count || 0);
              } else if (drop.id === 'equip_white_random') {
                const templates = ItemsData.equipmentTemplates;
                if (templates.length > 0) {
                  const template = Utils.randomPick(templates);
                  const instance = Utils.generateEquipInstance(template.id);
                  if (instance) {
                    player.inventory.push({ id: instance.id, count: 1, _equipData: instance });
                    engine.addLog(`获得 ${instance.name}`);
                  }
                }
              } else if (drop.id?.startsWith('gem_random_')) {
                const quality = drop.id.replace('gem_random_', '');
                const gemPool = GameData.gemPool || [];
                if (gemPool.length > 0) {
                  const randomGem = gemPool[Math.floor(Math.random() * gemPool.length)];
                  const gemInstance = Utils.generateGem(randomGem.id, quality);
                  if (gemInstance) {
                    const existingGem = player.inventory.find(i => i.id === gemInstance.id && i.quality === quality);
                    if (existingGem) existingGem.count++;
                    else player.inventory.push(gemInstance);
                    var qualityCN2 = { white:'', green:'绿色', blue:'蓝色', purple:'紫色', orange:'橙色', red:'红色' };
                    engine.addLog('获得 ' + randomGem.name + (qualityCN2[quality] ? '(' + qualityCN2[quality] + ')' : ''));
                  }
                }
              } else {
                const itemData = GameData.items.find(it => it.id === drop.id);
                const isEquip = itemData && Utils.isEquipType(itemData.type);
                const count = (drop.min && drop.max) ? Utils.randomInt(drop.min, drop.max) : (drop.count || 1);
                if (isEquip) {
                  for (let c = 0; c < count; c++) {
                    const instance = Utils.generateEquipInstance(drop.id);
                    if (instance) {
                      const affixes = Utils.generateEquipmentAffixes(drop.id);
                      const newItem = { id: instance.id, count: 1, _equipData: instance };
                      if (affixes.length > 0) newItem.affixes = affixes;
                      player.inventory.push(newItem);
                    }
                  }
                } else {
                  const existing = player.inventory.find(i => i.id === drop.id);
                  if (existing) existing.count += count;
                  else player.inventory.push({ id: drop.id, count: count });
                }
                const itemName = GameData.items.find(it => it.id === drop.id)?.name || drop.id;
                engine.addLog(`意外获得 ${itemName} ×${count}`);
                ui.updateQuestProgress('collect', drop.id, count);
              }
            }
          });
        }
      }
      // 等级完全以内功等级为准（核心机制：击杀不给经验）
      Utils.syncLevelToInternal(player);
      engine.setState('player', player);
      if (!enemy._sectTrial) {
        const silver = Utils.calcBattleSilver(enemy.level);
        const potential = Utils.calcBattlePotential(enemy.level);
        engine.addLog('战斗胜利！获得银两 ' + silver + '，潜能 ' + potential + '。');
      // 活江湖事件记录
      if (typeof JianghuEngine !== 'undefined') {
        if (enemy.isBoss || enemy.type === 'boss' || enemy.type === 'worldboss') {
          JianghuEngine.recordEvent('boss_kill', { boss_id: enemy.id, boss_name: enemy.name });
        }
        if (enemy.isQinglong) {
          JianghuEngine.recordEvent('boss_damage', { boss_id: enemy.id, boss_name: enemy.name, damage: enemy._totalDamageDealt || 0 });
        }
      }
      // Boss/精英 AI 战斗叙事
      if ((enemy.isBoss || enemy.type === 'boss' || enemy.type === 'worldboss' || enemy.type === 'elite') && typeof DeepSeekAPI !== 'undefined' && DeepSeekAPI.isEnabled() && typeof JianghuEngine !== 'undefined') {
        var battleContext = JianghuEngine.buildContext('event') + '\n玩家击败了' + enemy.name + '（Lv.' + (enemy.level||1) + '）。用一句话古风总结这场战斗（20字以内）。';
        DeepSeekAPI.quickChat('你是武侠说书人。', battleContext).then(function(narr) {
          if (narr) engine.addLog('📜 ' + narr);
        });
      }
      } else {
        engine.addLog('试炼战斗结束。');
      }
      const battleWorld = engine.getState('world');
      const currentDungeonCheck = Object.keys(battleWorld.dungeonProgress || {}).find(dId => battleWorld.dungeonProgress[dId] && !battleWorld.dungeonProgress[dId].cleared);
      if (!currentDungeonCheck) {
        setTimeout(() => {
          ModalManager.hide();
          ui.renderPage('jianghu');
        }, 1500);
      }
    } else {
      if (enemy?._sectTrial && typeof SectTrialManager !== 'undefined') {
        SectTrialManager.onTrialBattleEnd(engine, ui, false, enemy);
        ModalManager.hide();
        ui.renderPage('jianghu');
        battleCtx.currentBattleEnemy = null;
        return;
      }
      engine.addLog('你被击败了，重伤倒地……');
      player.hp = Math.max(1, Math.floor(player.maxHp * 0.5));
      // v3.0: 战斗失败触发受伤状态
      if (typeof V3Engine !== 'undefined') V3Engine.StatusEngine.applyDefeatInjury(player);
      // 琅嬛福地：失败后从当前10层档的第一层重开
      var defeatWorld = engine.getState('world');
      var defeatDungeon = Object.keys(defeatWorld.dungeonProgress || {}).find(function(dId) { return defeatWorld.dungeonProgress[dId] && !defeatWorld.dungeonProgress[dId].cleared; });
      if (defeatDungeon === 'langhuan' && defeatWorld.dungeonProgress.langhuan) {
        var curFloor = defeatWorld.dungeonProgress.langhuan.currentFloor || 1;
        var blockStart = Math.floor((curFloor - 1) / 10) * 10 + 1;
        defeatWorld.dungeonProgress.langhuan.currentFloor = blockStart;
        engine.setState('world', defeatWorld);
        engine.addLog('琅嬛福地：你从第' + blockStart + '层重新开始。');
      }
      engine.setState('player.hp', player.hp);
      ui.renderPage('jianghu');
    }
    if (window._travelDestination) TravelManager.onTravelBattleEnd(victory);
    battleCtx.currentBattleEnemy = null;
    if (!engine.getState('flags.tutorialDone') && victory) {
      const player = engine.getState('player');
      if (Utils.getPlayerPowerLevel(player) === 1) {
        ToastManager.show('💡 战斗胜利！受伤了？去「背包」使用金疮药回复生命。', 4000);
      }
      setTimeout(() => TutorialManager.onBattleEnd(victory), 500);
    }
    battleCtx.currentPlayerTricks = [];
    battleCtx.battlePlayer = null;
  }

  return {
    init,
    endBattle
  };
})();