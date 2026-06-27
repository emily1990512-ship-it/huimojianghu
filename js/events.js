// ==================== 事件处理器 ====================
// init() 负责注册全局监听器，具体逻辑委托给以下内部函数：
//   _setupNavButtons()     — 底部导航栏切换
//   _handleGlobalClick()   — 全局单击事件委托（战斗/NPC/UI/背包等全部按钮）
//   _setupWorldDrag()      — 世界地图拖拽
const EventHandler = (function() {
  let engine = null;
  let ui = null;

  // ===== 底部导航栏 =====
  function _setupNavButtons() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.currentTarget.classList.contains('locked')) return;
        ui.renderPage(e.currentTarget.dataset.page);
      });
    });
  }

  // ===== 全局单击事件委托 =====
  function _handleGlobalClick(e) {
    // 战斗结束后的短暂点击屏蔽（防止穿透点击到系统按钮等）
    if (window._clickShieldUntil && Date.now() < window._clickShieldUntil) {
      var t = e.target;
      var isDialogueBar = t.closest && t.closest('#dialogue-bar');
      // 战斗结束后的 400ms 防穿刺窗口：禁止所有点击（包括导航栏）
      // 400ms 后到 1200ms：允许导航栏 + 对话筐
      var hardShield = (window._clickShieldUntil - Date.now()) > 800;
      if (hardShield) return;
      var isNavBtn = t.closest && t.closest('.nav-btn');
      if (!isNavBtn && !isDialogueBar) return;
    }
    // 战斗中屏蔽非战斗按钮（修复 L5）
    var inBattle = document.getElementById('battle-fullscreen') && document.getElementById('battle-fullscreen').style.display !== 'none';
      if (inBattle) {
        var target = e.target;
        // 允许战斗相关按钮通过：战斗模态框内按钮、战斗操作按钮、Modal弹窗
        var isBattleBtn = target.closest && (target.closest('#battle-fullscreen') || target.closest('.battle-btns-bar') || target.closest('#modal-container') || target.closest('#modal-overlay'));
        if (!isBattleBtn) return;
      }

      // 怪物战斗按钮
      const mobFightBtn = e.target.closest('.mob-fight-btn');
      if (mobFightBtn) {
        const mobId = mobFightBtn.dataset.mob;
        const player = engine.getState('player');
        const mapId = engine.getState('world.currentMap');
        const mapData = GameData.maps.find(m => m.id === mapId);
        const enemy = BattleManager.createDynamicEnemy(mobId, player);
        if (enemy) {
          engine.addLog(`你在${mapData?.name || '野外'}遭遇了 ${enemy.name}！`);
          ui.showBattleModal(enemy);
        } else {
          ui.showToast('怪物数据有误');
        }
        return;
      }

      // 灵眼感应按钮
      const spiritEyeBtn = e.target.closest('.spirit-eye-btn');
      if (spiritEyeBtn) {
        const eyeId = spiritEyeBtn.dataset.eye;
        const eyeData = GameData.spiritEyes.find(e => e.id === eyeId);
        if (!eyeData) return;
        const player = engine.getState('player');
        const internalLv = window.Utils.getPlayerInternalLevel(player);
        if (internalLv < eyeData.internalReq) {
          ui.showToast('内功等级不足，需要内功 Lv.' + eyeData.internalReq + ' 以上');
          return;
        }
        const world = engine.getState('world');
        if (world.activatedSpiritEyes && world.activatedSpiritEyes.indexOf(eyeId) !== -1) {
          ui.showToast('此灵眼已激活');
          return;
        }
        if (eyeData.guardianNpcId) {
          const guardian = GameData.npcs.find(n => n.id === eyeData.guardianNpcId);
          if (guardian && guardian.combat) {
            ModalManager.showDialogueBar(eyeData.guardianCombatName || guardian.name, eyeData.description, [
              { text: '挑战守护者', cls: 'primary', callback: () => {
                  const gCombat = eyeData.guardianCombat || guardian.combat;
                  const enemy = {
                    id: 'guardian_' + guardian.id,
                    name: eyeData.guardianCombatName || guardian.name,
                    level: gCombat.level || 50,
                    hp: gCombat.hp,
                    maxHp: gCombat.maxHp || gCombat.hp,
                    attack: gCombat.attack || 100,
                    defense: gCombat.defense || 50,
                    hitRate: gCombat.hitRate || 70,
                    dodgeRate: gCombat.dodgeRate || 5,
                    critRate: gCombat.critRate || 5,
                    exp: gCombat.exp || 5000,
                    silver: gCombat.silver || 3000,
                    skills: gCombat.skills || [],
                    dropTable: gCombat.dropTable,
                    statuses: [],
                    cooldowns: {},
                    type: 'guardian',
                    isBoss: false,
                    isQinglong: false,
                    damageCapRatio: null,
                    _generated: true,
                    _isGuardian: true,
                    _eyeId: eyeId
                  };
                  ui.showBattleModal(enemy);
                }
              },
              { text: '暂时退避', cls: 'back', callback: () => {} }
            ]);
          }
        } else {
          if (!world.activatedSpiritEyes) world.activatedSpiritEyes = [];
          world.activatedSpiritEyes.push(eyeId);
          engine.setState('world', world);
          ui.showToast(eyeData.rewardText || '灵眼已激活！');
          engine.addLog(`灵眼「${eyeData.name}」已激活——${eyeData.memoryTitle}`);
          ui.renderPage('jianghu');
        }
        return;
      }

      // v3.0 新入口：【P09】放在 NPC 对话检查之前
      if (e.target.closest('.bounty-btn')) { WorldEventManager.showBountyBoard(); return; }
      if (e.target.closest('.storyteller-btn')) { var sid = e.target.closest('.storyteller-btn').dataset.npc; WorldEventManager.showStoryteller(sid); return; }
      if (e.target.closest('.tournament-btn')) { WorldEventManager.showTournament(); return; }
      if (e.target.closest('.realm-entrance')) { var rid = e.target.closest('.realm-entrance').dataset.realm; V3Engine.RealmEngine.generateRealm(rid); return; }

      // NPC 对话按钮 → 新对话引擎
      const npcTalkBtn = e.target.closest('.npc-talk-btn');
      if (npcTalkBtn) {
        const npcId = npcTalkBtn.dataset.npc;
        if (NpcIdentities && NpcIdentities[npcId]) {
          DialogueManager.startDialogue(npcId);
        } else {
          ui.showNpcTalkModal(npcId);
        }
        return;
      }

// 探索按钮
if (e.target.closest('#btn-explore')) {
    const mapId = engine.getState('world.currentMap');
    TravelManager.showTravelActions(mapId);
}
// AI 感应天机
if (e.target.closest('#btn-ai-event')) {
  if (!window._aiEventCooldown || Date.now() - window._aiEventCooldown > 300000) {
    window._aiEventCooldown = Date.now();
    var mapData2 = GameData.maps.find(function(m) { return m.id === engine.getState('world.currentMap'); });
    if (typeof TravelManager !== 'undefined' && TravelManager.triggerAIEvent) {
      TravelManager.triggerAIEvent(mapData2 || { name: '荒野', desc: '一片未知的土地' });
    }
  } else {
    var remain = Math.ceil((300000 - (Date.now() - window._aiEventCooldown)) / 60000);
    ToastManager.show('天机未显，请' + remain + '分钟后再试');
  }
}
      
      // ============ 所有按钮事件（使用 closest 避免子元素导致失效） ============
// 悟性升级按钮
if (e.target.closest('#btn-upgrade-comprehension')) {
    StatusPage.upgradeComprehension(engine, ui);
}
// 福缘升级按钮
if (e.target.closest('#btn-upgrade-fortune')) {
    StatusPage.upgradeFortune(engine, ui);
}
      
      // 保存（F15：增加1000ms防抖）
      if (e.target.closest('#btn-save')) {
        var now = Date.now();
        if (!window._lastSaveTime || now - window._lastSaveTime > 1000) {
          window._lastSaveTime = now;
          engine.saveGame();
          ui.showToast(window.Utils.getSystemText('saveSuccess', '存档成功'));
        }
      }
      // 重置
      if (e.target.closest('#btn-reset')) {
        if (confirm('确定重置游戏？所有进度将丢失。')) {
          engine.resetGame();
          ui.renderPage('jianghu');
          ui.showToast('游戏已重置');
        }
      }

      if (e.target.closest('#btn-decompose')) {
        EnhanceManager.showDecomposeModal();
      }

      // 更换称号
      if (e.target.closest('#btn-change-title')) {
        ui.showTitleSelectModal();
      }
      
      // 充值
      if (e.target.closest('#btn-recharge-gold')) { ui.rechargeGold(); }
      if (e.target.closest('#btn-recharge-silver')) { ui.rechargeSilver(); }
      if (e.target.closest('#btn-recharge-potential')) { ui.rechargePotential(); }
      if (e.target.closest('#btn-recharge-all')) { ui.rechargeAll(); }

      // 调试模式开关（系统页）
      if (e.target.closest('#btn-enable-debug')) {
        if (confirm('开启调试模式会显示测试补给按钮，是否继续？')) {
          const world = engine.getState('world');
          world.debugMode = true;
          engine.setState('world', world);
          ui.showToast('调试模式已开启');
          ui.renderPage('system');
        }
      }
      if (e.target.closest('#btn-disable-debug')) {
        const world = engine.getState('world');
        world.debugMode = false;
        engine.setState('world', world);
        ui.showToast('调试模式已关闭');
        ui.renderPage('system');
      }
      
      // 存档管理
      if (e.target.closest('#btn-export-save')) { ui.exportSave(); }
      if (e.target.closest('#btn-import-save')) { ui.importSave(); }
      
      // 角色页面
      if (e.target.closest('#btn-alloc-points')) ui.showAllocPointsModal();
if (e.target.closest('#btn-attr-detail')) {
    ui.showAttrDetailModal();
}
      if (e.target.closest('#btn-meridian')) ui.showMeridianModal();
      if (e.target.closest('#btn-life-skills')) ui.showLifeSkillsModal();
      if (e.target.closest('#life-skill-craft')) { ui.hideModal(); ui.showCraftModal(); }
      if (e.target.closest('#btn-change-title')) ui.showTitleSelectModal();
      
      // 地图出口已由「探索」按钮统一处理，此段代码不再需要
      
      // 采集
      const gatherBtn = e.target.closest('.gather-btn');
      if (gatherBtn) {
        const mapId = engine.getState('world.currentMap');
        const mapData = GameData.maps.find(m => m.id === mapId);
        const spotType = gatherBtn.dataset.type;
        ui.showGatherModal(mapData, spotType);
      }
      
      // 江湖行动
      if (e.target.closest('#btn-jianghu-quest')) {
        const mapId = engine.getState('world.currentMap');
        ui.showAvailableQuestsModal(mapId);
      }
      if (e.target.closest('#open-blackmarket')) {
        ui.showBlackMarketModal();
      }
      if (e.target.closest('#goto-blackmarket')) {
        ui.goToBlackMarket();
      }
      if (e.target.closest('#btn-jianghu-rest')) {
        const player = engine.getState('player');
        player.hp = Math.min(player.maxHp, player.hp + Math.floor(player.maxHp * 0.3));
        player.mp = Math.min(player.maxMp, player.mp + Math.floor(player.maxMp * 0.3));
        engine.setState('player', player);
        ui.showToast('打坐完毕，伤势有所恢复');
        ui.updateHeaderBar();  // 只更新头部，不重渲染页面（避免滚动重置）
      }
      if (e.target.closest('#btn-jianghu-meditate')) {
        const player = engine.getState('player');
        player.potential += 100;
        engine.setState('player', player);
        ui.showToast('潜心修炼，获得100潜能');
      }

      // 江湖历练按钮（根据当前地图生成敌人）
      if (e.target.closest('#btn-jianghu-practice')) {
        const player = engine.getState('player');

        const currentMapId = engine.getState('world.currentMap');
        const mapData = GameData.maps.find(m => m.id === currentMapId);
        let enemy = null;

        // 1. 优先使用地图明确配置的怪物列表
        if (mapData && mapData.monsters && mapData.monsters.length > 0) {
          const monsterId = window.Utils.randomPick(mapData.monsters);
          enemy = BattleManager.createDynamicEnemy(monsterId, player);
        }

        // 2. 否则根据地图的等级范围筛选全局怪物池
        if (!enemy && mapData && mapData.monsterLevelRange) {
          const [minLv, maxLv] = mapData.monsterLevelRange;
          const mapMonsters = GameData.monsters.filter(m => {
            if (m.type === 'worldboss' || m.type === 'boss') return false;
            if (m.levelRange) {
              // 怪物等级范围与地图等级范围有交集即可
              return m.levelRange[1] >= minLv && m.levelRange[0] <= maxLv;
            }
            if (m.level) {
              return m.level >= minLv && m.level <= maxLv;
            }
            return false;
          });
          if (mapMonsters.length > 0) {
            const template = window.Utils.randomPick(mapMonsters);
            enemy = BattleManager.createDynamicEnemy(template.id, player);
          }
        }

        // 3. 最终回退：全局按玩家等级筛选（放宽条件）
        if (!enemy) {
          const suitableMonsters = GameData.monsters.filter(m => {
            if (m.type === 'worldboss' || m.type === 'boss') return false;
            if (m.levelRange) {
              return player.level >= m.levelRange[0] - 3 && player.level <= m.levelRange[1] + 5;
            }
            if (m.level) {
              return Math.abs(m.level - player.level) <= 8;
            }
            return false;
          });
          if (suitableMonsters.length > 0) {
            const template = window.Utils.randomPick(suitableMonsters);
            enemy = BattleManager.createDynamicEnemy(template.id, player);
          }
        }

        if (enemy) {
          engine.addLog(`你在${mapData?.name || '野外'}遭遇了 ${enemy.name}！`);
          ui.showBattleModal(enemy);
        } else {
          ui.showToast('此处风平浪静，去别处看看吧');
        }
      }

      // 打木桩
      if (e.target.closest('#btn-jianghu-wooden')) {
        const player = engine.getState('player');
        const world = engine.getState('world');
        if (!world.woodenPracticeCount) world.woodenPracticeCount = 0;
        const cost = 50;
        if (player.silver < cost) { ui.showToast('银两不足'); return; }
        player.silver -= cost;
        const gain = world.woodenPracticeCount < 10 ? 40 : 20;
        player.potential += gain;
        world.woodenPracticeCount++;
        engine.setState('player', player);
        engine.setState('world', world);
        ui.updateHeaderBar();
        ui.showToast(`打木桩获得 ${gain} 潜能（花费${cost}银两）${world.woodenPracticeCount <= 10 ? `今日双倍剩余${10-world.woodenPracticeCount}次` : ''}`);
      }

      // 叛逃
      if (e.target.closest('#btn-defect')) {
        ui.showDefectionModal();
      }

      // 轮回
      if (e.target.closest('#btn-reborn')) {
        ui.showRebornModal();
      }
      
      // 经脉升级
      const meridianBtn = e.target.closest('.meridian-upgrade-btn');
      if (meridianBtn) {
        const meridian = meridianBtn.dataset.meridian;
        ui.upgradeMeridian(meridian);
      }

// 任务面板分类切换
const questCatBtn = e.target.closest('.quest-category-btn');
if (questCatBtn) {
  QuestPage.activeCategory = questCatBtn.dataset.cat;
  ui.renderPage('quest');
}

// 武学面板分类切换
const skillCatBtn = e.target.closest('.skill-layout .skill-category-btn');
if (skillCatBtn) {
  SkillPage.activeCategory = skillCatBtn.dataset.cat;
  ui.renderPage('skill');
}
      
      // 武学修炼
      const cultivateBtn = e.target.closest('.cultivate-skill-btn');
      if (cultivateBtn) {
        const skillId = cultivateBtn.dataset.skillId;
        ui.showCultivateModal(skillId);
      }

// 突破武学
const breakthroughBtn = e.target.closest('.breakthrough-skill-btn');
if (breakthroughBtn) {
  const skillId = breakthroughBtn.dataset.skillId;
  SkillPage.showBreakthroughModal(engine, ui, skillId);
}
      
      // 装备武学（快捷）
      const equipBtn = e.target.closest('.equip-skill-btn');
      if (equipBtn) {
        const player = engine.getState('player');
        const slot = equipBtn.dataset.slot;
        const skillId = equipBtn.dataset.skillId;
        if (skillId) {
          const skillData = GameData.skills.find(sd => sd.id === skillId);
          if (skillData && skillData.category !== 'basic') {
            if (skillData.type === 'fist' || skillData.type === 'sword' || skillData.type === 'blade' || 
                skillData.type === 'staff' || skillData.type === 'spear' || skillData.type === 'dart') {
              if (skillData.type === 'fist') {
                engine.setState('player.activeSkills.fist', skillId);
                engine.setState('player.activeSkills.weapon', null);
              } else {
                const curWeapon = engine.getState('player.activeSkills.weapon');
                const curWeapon2 = engine.getState('player.activeSkills.weapon2');
                // 防止同一武学装备到两个槽位
                if (curWeapon === skillId || curWeapon2 === skillId) {
                  ui.showToast('该武学已装备');
                  return;
                }
                if (!curWeapon) {
                  engine.setState('player.activeSkills.weapon', skillId);
                } else if (!curWeapon2) {
                  engine.setState('player.activeSkills.weapon2', skillId);
                } else {
                  // F03：两个槽都满时弹出槽位选择，而非静默覆盖槽1
                  ui.showEquipSkillModal('weapon');
                  return;
                }
                engine.setState('player.activeSkills.fist', null);
                // 检查是否持有对应武器
                const weaponEquipped = player.equipment?.weapon;
                if (!weaponEquipped || (typeof weaponEquipped === 'object' && !weaponEquipped.data)) {
                  ui.showToast('已装备武学，但未装备武器，伤害会大幅降低', 2500);
                }
              }
            } else if (skillData.type === 'lightfoot') {
              engine.setState('player.activeSkills.lightfoot', skillId);
            } else if (skillData.type === 'internal') {
              // 同名内功不可重复装备
              const cur = engine.getState('player.activeSkills.internal');
              const cur2 = engine.getState('player.activeSkills.internal2');
              if (cur === skillId || cur2 === skillId) { ui.showToast('该内功已装备'); return; }
              if (!cur) engine.setState('player.activeSkills.internal', skillId);
              else if (!cur2) engine.setState('player.activeSkills.internal2', skillId);
              else engine.setState('player.activeSkills.internal', skillId);
            }
            ui.showToast(`已装备 ${skillData.name}`);
            ui.renderPage('skill');
          }
        } else {
          ui.showEquipSkillModal(slot);
        }
      }
      
      // 遗忘武学
      const forgetBtn = e.target.closest('.forget-skill-btn');
      if (forgetBtn) {
        const skillId = forgetBtn.dataset.skillId;
        ui.showForgetSkillModal(skillId);
      }
      
      // 管理绝招
      if (e.target.closest('#manage-tricks-btn')) {
        const player = engine.getState('player');
        const activeSkillId = player.activeSkills.weapon || player.activeSkills.fist;
        if (activeSkillId) {
          ui.showTrickManagerModal(activeSkillId);
        } else {
          ui.showToast('请先装备外功武学');
        }
      }
      
      
      
      // 基金购买
      const fundBuyBtn = e.target.closest('.fund-buy-btn');
      if (fundBuyBtn) {
        const fundId = fundBuyBtn.dataset.fundId;
        ui.buyFund(fundId);
      }
      
      // 基金领取
      const fundClaimBtn = e.target.closest('.fund-claim-btn');
      if (fundClaimBtn) {
        const fundId = fundClaimBtn.dataset.fundId;
        const idx = parseInt(fundClaimBtn.dataset.idx);
        ui.claimFundReward(fundId, idx);
      }
      
      // 离线收益
      if (e.target.closest('#btn-offline')) {
        ui.showOfflineModal();
      }
      
      // API 开关
      if (e.target.closest('#btn-api-toggle')) {
        var cur = DeepSeekAPI.isEnabled();
        DeepSeekAPI.setEnabled(!cur);
        ui.renderPage('system');
      }
      // API Key 保存
      if (e.target.closest('#btn-api-save')) {
        var keyInput = document.getElementById('api-key-input');
        if (keyInput && keyInput.value && !keyInput.value.startsWith('●')) {
          DeepSeekAPI.setApiKey(keyInput.value.trim());
          ToastManager.show('API Key 已保存');
        }
        ui.renderPage('system');
      }
      
      // 签到
      if (e.target.closest('#btn-signin')) {
        ui.signIn();
      }
      
      // 无名笔记
      if (e.target.closest('#btn-notebook-claim')) {
        ui.claimNotebookExp();
        ui.renderPage('system');
      }
      if (e.target.closest('#btn-notebook-accelerate')) {
        ui.accelerateNotebook();
        ui.renderPage('system');
      }
      
      
      // 成就、排行榜
      if (e.target.closest('#btn-achievements')) {
        ui.showAchievementsModal();
      }
      if (e.target.closest('#btn-leaderboard')) {
        ui.showLeaderboardModal();
      }
      
      // 任务详情
      const detailBtn = e.target.closest('.quest-detail-btn');
      if (detailBtn) {
        const questId = detailBtn.dataset.questId;
        if (questId && questId.startsWith('daily_')) {
          // 日常任务详情
          var dailyId = questId.replace('daily_', '');
          var worldDQ = engine.getState('world');
          var dq = (worldDQ.dailyQuests || []).find(function(d) { return d.id === dailyId; });
          if (dq) {
            var rewText = '';
            if (dq.rewards) {
              if (dq.rewards.exp) rewText += '经验+' + dq.rewards.exp + ' ';
              if (dq.rewards.silver) rewText += '银两+' + dq.rewards.silver + ' ';
              if (dq.rewards.potential) rewText += '潜能+' + dq.rewards.potential + ' ';
              if (dq.rewards.gold) rewText += '金条+' + dq.rewards.gold + ' ';
              if (dq.rewards.contribution) rewText += '贡献+' + dq.rewards.contribution + ' ';
              if (dq.rewards.favor) rewText += '好感+' + dq.rewards.favor + ' ';
            }
            // 目标描述中文化
            var targetDesc = '';
            if (dq.type === 'kill' && dq.target) {
              var mName = (GameData.monsters || []).find(function(m) { return m.id === dq.target; })?.name || dq.target;
              targetDesc = '击杀 ' + mName + ' ×' + (dq.count || 1);
            } else if (dq.type === 'collect' && dq.item) {
              var iName = (GameData.items || []).find(function(it) { return it.id === dq.item; })?.name || dq.item;
              targetDesc = '收集 ' + iName + ' ×' + (dq.count || 1);
            } else if (dq.type === 'spar' && dq.npc) {
              var npcName = (GameData.npcs || []).find(function(n) { return n.id === dq.npc; })?.name || dq.npc;
              targetDesc = '与 ' + npcName + ' 切磋';
            } else if (dq.type === 'event') {
              var mapNames = { village_north:'平安镇北', village_center:'平安镇中心', village_west:'平安镇西', village_south:'平安镇南' };
              targetDesc = '在' + (mapNames[dq.map] || dq.map || '未知地点') + '触发事件';
            } else {
              targetDesc = (dq.count || 1) + '次';
            }
            ModalManager.show(
              '<div style="line-height:2;"><p><strong>' + dq.name + '</strong></p><p style="color:#8a7a52;">目标：' + targetDesc + '</p><p>奖励：' + (rewText || '无') + '</p><p>活跃度：+' + (dq.activity || 0) + '</p></div><div class="modal-buttons"><button class="btn" onclick="ModalManager.hide()">关闭</button></div>',
              '日常任务'
            );
          }
        } else {
          ui.showQuestDetailModal(questId);
        }
      }

      // 任务提交按钮（修复：任务列表中的提交入口）
      const submitBtn = e.target.closest('.quest-submit-btn');
      if (submitBtn) {
        const questId = submitBtn.dataset.questId;
        ui.completeQuest(questId);
      }
      
      // 活跃宝箱
      const chestBtn = e.target.closest('.activity-chest-btn');
      if (chestBtn) {
        const idx = parseInt(chestBtn.dataset.idx);
        ui.claimActivityChest(idx);
      }

      
      // 副本进入
      const dungeonEnterBtn = e.target.closest('.dungeon-enter-btn');
      if (dungeonEnterBtn) {
        const dungeonId = dungeonEnterBtn.dataset.dungeon;
        ui.enterDungeon(dungeonId);
      }
      
      // 副本扫荡
      const dungeonSweepBtn = e.target.closest('.dungeon-sweep-btn');
      if (dungeonSweepBtn) {
        const dungeonId = dungeonSweepBtn.dataset.dungeon;
        ui.sweepDungeon(dungeonId);
      }
      
      // BOSS 挑战
      const bossEnterBtn = e.target.closest('.boss-enter-btn');
      if (bossEnterBtn) {
        const bossId = bossEnterBtn.dataset.boss;
        ui.enterBoss(bossId);
      }
      
      // 青龙宝箱
      const qinglongChestBtn = e.target.closest('.qinglong-chest-btn');
      if (qinglongChestBtn) {
        const stage = parseInt(qinglongChestBtn.dataset.stage);
        ui.claimQinglongChest(stage);
      }
      
      // 商店购买
      const shopBuyBtn = e.target.closest('.shop-buy-btn');
      if (shopBuyBtn) {
        const shopId = shopBuyBtn.dataset.shopId;
        const itemId = shopBuyBtn.dataset.itemId;
        const price = parseInt(shopBuyBtn.dataset.price);
        const currency = shopBuyBtn.dataset.currency;
        ui.buyItem(shopId, itemId, price, currency);
      }
      
      // 商店出售
      const shopSellBtn = e.target.closest('.shop-sell-btn');
      if (shopSellBtn) {
        const itemId = shopSellBtn.dataset.itemId;
        ui.sellItem(itemId);
      }
      
      // 背包分类
      const bagCatBtn = e.target.closest('.bag-cat-btn');
      if (bagCatBtn) {
        const cat = bagCatBtn.dataset.cat;
        const player = engine.getState('player');
        const inventory = player.inventory || [];
        
        const categories = {
          all: () => true,
          equip: (item) => {
            const d = GameData.items.find(i => i.id === item.id) || GameData.equipmentBase?.find(i => i.id === item.id);
            if (!d) {
              const eqData = item._equipData || {};
              return ['weapon','armor','pants','necklace','ring','shoes'].includes(eqData.type);
            }
            return ['weapon','armor','pants','necklace','ring','shoes'].includes(d.type);
          },
          gem: (item) => {
            const d = GameData.items.find(i => i.id === item.id);
            return d && d.type === 'gem';
          },
          potion: (item) => {
            const d = GameData.items.find(i => i.id === item.id);
            return d && d.type === 'potion';
          },
          material: (item) => {
            const d = GameData.items.find(i => i.id === item.id);
            return d && d.type === 'material';
          },
          ticket: (item) => {
            const d = GameData.items.find(i => i.id === item.id);
            return d && d.type === 'ticket';
          },
          shard: (item) => {
            const d = GameData.items.find(i => i.id === item.id);
            return d && d.type === 'shard';
          }
        };
        
        const filterFn = categories[cat] || categories.all;
        const filtered = inventory.filter(item => filterFn(item));
        
        const container = document.getElementById('bag-items-list');
        if (!container) return;
        
        container.innerHTML = '';
        if (filtered.length === 0) {
          container.innerHTML = '<div class="list-item">空空如也</div>';
        } else {
          filtered.forEach(item => {
            let itemName = item.id;
            let quality = 'white';
            
            const itemData = GameData.items.find(i => i.id === item.id) || GameData.equipmentBase?.find(i => i.id === item.id);
            if (itemData) {
              itemName = itemData.name;
              quality = itemData.quality || 'white';
            }
            if (item._equipData && item._equipData.name) {
              itemName = item._equipData.name;
              quality = item._equipData.quality || 'white';
            }
            
            const qualityColor = ui.getQualityColor(quality);
            container.innerHTML += `
              <div class="list-item">
                <div>
                  <span style="color:${qualityColor};">${itemName}</span>
                  ${item.count > 1 ? ' ×' + item.count : ''}
                </div>
                <div>
                  <button class="btn-small bag-use-btn" data-item-id="${item.id}">使用</button>
                  <button class="btn-small bag-detail-btn" data-item-id="${item.id}">详情</button>
                </div>
              </div>
            `;
          });
        }
      }

      
      // 背包：使用物品
      const bagUseBtn = e.target.closest('.bag-use-btn');
      if (bagUseBtn) {
        const itemId = bagUseBtn.dataset.itemId;
        ui.useItem(itemId);
      }

      
// 背包：装备 → 跳转到装备页面
      const bagEquipBtn = e.target.closest('.bag-equip-btn');
      if (bagEquipBtn) {
        ui.renderPage('equip');
      }
      
      // 背包：洗练
      const reforgeBtn = e.target.closest('.bag-reforge-btn');
      if (reforgeBtn) {
        const itemId = reforgeBtn.dataset.itemId;
        ui.showReforgeModal(itemId);
      }
      
      // 背包：物品详情弹窗
      const bagDetailBtn2 = e.target.closest('.bag-detail-btn');
      if (bagDetailBtn2) {
        const itemId2 = bagDetailBtn2.dataset.itemId;
        var player3 = engine.getState('player');
        var itm = player3.inventory.find(function(i) { return i.id === itemId2; });
        if (itm) {
          var itmData = GameData.items.find(function(i) { return i.id === itemId2; });
          var itmName = itmData ? itmData.name : itemId2;
          var itmDesc = itmData ? (itmData.desc || '暂无描述') : '暂无描述';
          var typeCN = { potion:'药品', material:'材料', gem:'宝石', ticket:'门票', shard:'碎片', tool:'工具', consumable:'消耗品', food:'食物', box:'宝箱', book:'书籍' };
          var itmType = typeCN[itmData?.type] || (itmData?.type || '未知');
          var extraHtml = '';
          
          // 宝石：显示属性类型 + 具体数值 + 品质 + 可镶嵌部位
          if (itmData?.type === 'gem' || itm.stat) {
            var statNames = { str:'臂力', foc:'定力', vit:'根骨', agi:'身法', critRate:'暴击率', critDamage:'暴击伤害', comboRate:'连击率', lifesteal:'吸血', pierce:'穿甲', trueDamage:'真伤', counterRate:'反击率', freezeRate:'冰控率', dodgeRate:'闪避率', regenHp:'每回合回血', regenMp:'每回合回内' };
            var slotNames = { weapon:'武器', armor:'上衣', pants:'下装', necklace:'项链', ring:'戒指', shoes:'鞋子' };
            var qualityNames = { white:'白', green:'绿', blue:'蓝', purple:'紫', orange:'橙', red:'红' };
            var statName = statNames[itm.stat] || itm.stat || '';
            var valueText = itm.value ? ' +' + itm.value : '';
            var qualityText = itm.quality ? qualityNames[itm.quality] || itm.quality : '';
            extraHtml += '<p>属性：' + statName + valueText + (qualityText ? '（' + qualityText + '色）' : '') + '</p>';
            if (itm.allowedSlots && itm.allowedSlots.length > 0) {
              extraHtml += '<p>可镶嵌：' + itm.allowedSlots.map(function(s) { return slotNames[s] || s; }).join('、') + '</p>';
            }
          }
          // 药品：显示效果量
          if (itmData?.type === 'potion' && itmData.effect) {
            if (itmData.effect.hp) extraHtml += '<p>效果：回复血量 ' + itmData.effect.hp + '</p>';
            if (itmData.effect.mp) extraHtml += '<p>效果：回复内力 ' + itmData.effect.mp + '</p>';
          }
          // 材料：显示品质
          if (itmData?.type === 'material' && itmData.quality) {
            var qualNames = { white:'白', green:'绿', blue:'蓝', purple:'紫', orange:'橙', red:'红' };
            extraHtml += '<p>品质：' + (qualNames[itmData.quality] || itmData.quality) + '色</p>';
          }
          // 碎片：显示目标技能和所需数量
          if (itmData?.type === 'shard' && itmData.targetSkill) {
            var targetName = GameData.skills.find(function(s) { return s.id === itmData.targetSkill; })?.name || itmData.targetSkill;
            extraHtml += '<p>目标武学：' + targetName + '</p>';
            if (itmData.pieces) extraHtml += '<p>合成需要：' + itmData.pieces + '片</p>';
          }
          // 门票：显示对应副本
          if (itmData?.type === 'ticket') {
            var dungeonMap = { token_weihu:'威虎山', token_weihu_piece:'威虎山（碎片合成）', token_hala:'哈拉奥洞窟', token_hala_piece:'哈拉奥（碎片合成）' };
            var dungeonName = dungeonMap[itemId2] || '';
            if (dungeonName) extraHtml += '<p>对应副本：' + dungeonName + '</p>';
          }
          // 经验书
          if (itmData?.effect?.exp) extraHtml += '<p>效果：获得经验 ' + itmData.effect.exp + '</p>';
          if (itmData?.effect?.expBuff) extraHtml += '<p>效果：经验加成 ' + itmData.effect.expBuff + '%</p>';
          
          ModalManager.show(
            '<div style="line-height:2;"><p><strong>' + itmName + '</strong></p><p style="color:#8a7a52;">' + itmDesc + '</p>' + extraHtml + '<p>类型：' + itmType + ' | 数量：' + (itm.count || 1) + '</p></div><div class="modal-buttons"><button class="btn" onclick="ModalManager.hide()">关闭</button></div>',
            '物品详情'
          );
        }
      }
      
      // 背包：出售
      const bagSellBtn = e.target.closest('.bag-sell-btn');
      if (bagSellBtn) {
        const itemId = bagSellBtn.dataset.itemId;
        BagPage.sellItem(engine, ui, itemId);
      }

      // 角色页面：卸下装备
      const statusUnequipBtn = e.target.closest('.status-unequip-btn');
      if (statusUnequipBtn) {
        const slot = statusUnequipBtn.dataset.slot;
        const player = engine.getState('player');
        const eq = player.equipment[slot];
        if (!eq) return;
        const itemId = typeof eq === 'object' ? eq.id : eq;
        const returnedItem = { id: itemId, count: 1 };
        if (eq._equipData) returnedItem._equipData = eq._equipData;
        if (eq.enhanceLevel) returnedItem.enhanceLevel = eq.enhanceLevel;
        if (eq.gems) returnedItem.gems = eq.gems;
        if (eq.affixes) returnedItem.affixes = eq.affixes;
        player.inventory.push(returnedItem);
        player.equipment[slot] = null;
        window.Utils.syncPlayerFull(player);  // P16：统一属性同步
        engine.setState('player', player);
        ui.renderPage('status');
        ui.updateHeaderBar();
        ToastManager.show('已卸下装备');
      }

// 背包：强化
const bagEnhanceBtn = e.target.closest('.bag-enhance-btn');
if (bagEnhanceBtn) {
  const itemId = bagEnhanceBtn.dataset.itemId;
  EnhanceManager.showEnhanceModal(itemId);
}

// 背包：分解
const bagDecomposeBtn = e.target.closest('.bag-decompose-btn');
if (bagDecomposeBtn) {
  const itemId = bagDecomposeBtn.dataset.itemId;
  EnhanceManager.doDecompose(itemId);
}
      
      // 门票碎片合成
      const ticketComposeBtn = e.target.closest('.ticket-compose-btn');
      if (ticketComposeBtn) {
        BagPage.composeTicketPiece(engine, ui, ticketComposeBtn.dataset.itemId);
      }
      
      // 宝石合成
      const gemCraftBtn = e.target.closest('.gem-craft-btn');
      if (gemCraftBtn) {
        var gemId = gemCraftBtn.dataset.gemId;
        var quality = gemCraftBtn.dataset.quality;
        var qualities = ['white','green','blue','purple','orange','red'];
        var idx = qualities.indexOf(quality);
        if (idx >= 0 && idx < qualities.length - 1) {
          var toQuality = qualities[idx + 1];
          ShopManager.mergeGem(gemId, quality, toQuality);
        }
      }
      
      // 背包：参悟碎片
      const enlightenBtn = e.target.closest('.bag-enlighten-btn');
      if (enlightenBtn) {
        const itemId = enlightenBtn.dataset.itemId;
        BagPage.enlightenShard(engine, ui, itemId);
        ui.renderPage('bag');
      }

      // 背包：合成碎片
      const composeBtn = e.target.closest('.bag-compose-btn');
      if (composeBtn) {
        const composeItemId = composeBtn.dataset.itemId;
        BagPage.composeShard(engine, ui, composeItemId);
        ui.renderPage('bag');
      }


      // 武学详情
      const skillDetailBtn = e.target.closest('.skill-detail-btn');
      if (skillDetailBtn) {
        const skillId = skillDetailBtn.dataset.skillId;
        SkillPage.showSkillDetailModal(engine, ui, skillId);
      }

      // ========== 弹窗内按钮事件（奇遇、商店、关闭等） ==========
      
      // 奇遇选项
      const eventOptBtn = e.target.closest('.event-option-btn');
      if (eventOptBtn) {
        EventManager.handleEventOption(eventOptBtn.dataset.eventId, parseInt(eventOptBtn.dataset.optIdx));
      }

      // 通用弹窗关闭按钮
      const closeIds = ['shop-close','gift-close','craft-close','detail-close','blackmarket-close',
                        'donate-close','meridian-close','life-skill-close','leaderboard-close',
                        'achievement-close','title-close','qdetail-close'];
      if (closeIds.some(id => e.target.closest('#' + id))) {
        ui.hideModal();
      }
      
      // 任务详情中的追踪按钮
      if (e.target.closest('#qdetail-track-btn')) {
        const questId = document.querySelector('#qdetail-track-btn')?.dataset?.questId;
        if (questId) { ui.trackQuest(questId); ui.hideModal(); ui.renderPage('quest'); }
      }
      
      // 门派捐献按钮（商店内的）
      if (e.target.closest('#btn-sect-donate')) {
        const player = engine.getState('player');
        const shop = GameData.shops.find(s => s.sect === player.sect);
        if (shop) { ui.hideModal(); ui.showSectDonateModal(shop.sect); }
      }
  } // end _handleGlobalClick

  // ===== 初始化入口 =====
  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
    _setupNavButtons();
    document.body.addEventListener('click', _handleGlobalClick);
    _setupWorldDrag();
  }

  // ===== 世界地图拖拽（内部实现） =====
  function _setupWorldDrag() {
    let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;
    
    const initWorldDrag = (e) => {
      const wrapper = document.getElementById('world-map-wrapper');
      const canvas = document.getElementById('world-map-canvas');
      if (!wrapper || !canvas) return;
      if (e.target.closest('.world-map-exit')) return;
      dragging = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      startX = clientX;
      startY = clientY;
      const style = window.getComputedStyle(canvas);
      startLeft = parseFloat(style.left) || 0;
      startTop = parseFloat(style.top) || 0;
      canvas.style.transition = 'none';
    };
    
    const doWorldDrag = (e) => {
      if (!dragging) return;
      const canvas = document.getElementById('world-map-canvas');
      if (!canvas) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const dx = clientX - startX;
      const dy = clientY - startY;
      canvas.style.left = (startLeft + dx) + 'px';
      canvas.style.top = (startTop + dy) + 'px';
    };
    
    const endWorldDrag = () => {
      if (!dragging) return;
      dragging = false;
      const canvas = document.getElementById('world-map-canvas');
      if (canvas) {
        canvas.style.transition = 'left 0.4s ease, top 0.4s ease';
      }
    };
    
    document.addEventListener('mousedown', (e) => {
      if (e.target.closest('#world-map-wrapper')) initWorldDrag(e);
    });
    document.addEventListener('mousemove', doWorldDrag);
    document.addEventListener('mouseup', endWorldDrag);
    document.addEventListener('touchstart', (e) => {
      if (e.target.closest('#world-map-wrapper')) initWorldDrag(e);
    }, { passive: false });
    document.addEventListener('touchmove', doWorldDrag, { passive: false });
    document.addEventListener('touchend', endWorldDrag);
  } // end _setupWorldDrag

  return { init };
})();

window.EventHandler = EventHandler;