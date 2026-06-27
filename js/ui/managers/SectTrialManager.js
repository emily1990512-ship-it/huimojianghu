// ==================== 门派入门试炼 ====================
const SectTrialManager = (function() {
  const SECT_LEADER_MAP = {
    menghua_avatar: 'sword',
    numu_buddha: 'fist',
    xuehun: 'blade',
    bawang_soul: 'spear',
    fengmo_zi: 'staff',
    tang_aotian: 'dart',
    xuedao_laozu: 'blade'
  };

  const SECT_NAMES = {
    sword: '森罗剑宗',
    fist: '金刚佛门',
    blade: '血煞刀盟',
    spear: '霸王枪营',
    staff: '封魔棍院',
    dart: '阴雨楼'
  };

  const TRIAL_GUARD_NPC = {
    sword: 'sword_valley_guard',
    fist: 'temple_monk',
    blade: 'blade_guard',
    spear: 'spear_instructor',
    staff: 'staff_yard_guard',
    dart: 'yanyu_manager'
  };

  const TRIAL_KILL_TARGET = {
    sword: 'mob_maskman',
    fist: 'mob_challenger',
    blade: 'mob_invader',
    spear: 'mob_challenger',
    staff: 'mob_cultist_fist',
    dart: 'mob_flower_thief'
  };

  function getSectForLeader(npcId) {
    return SECT_LEADER_MAP[npcId] || null;
  }

  function getLeaderForSect(sect) {
    return Object.keys(SECT_LEADER_MAP).find(id => SECT_LEADER_MAP[id] === sect) || null;
  }

  function isCompleted(player) {
    return !!player.sectTrialCompleted;
  }

  function getTrial(player) {
    return player.sectTrial || null;
  }

  function canStart(engine, leaderNpcId) {
    const player = engine.getState('player');
    const sect = getSectForLeader(leaderNpcId);
    if (!sect) return { ok: false, msg: '此处无法举行入门试炼。' };
    if (!player.sect) return { ok: false, msg: '你尚未拜入门派，请先加入门派。' };
    if (player.sect !== sect) return { ok: false, msg: `你拜入的是${SECT_NAMES[player.sect] || player.sect}，无法在此试炼。` };
    if (isCompleted(player)) return { ok: false, msg: '你已完成入门试炼。' };
    if (player.sectTrial?.active) return { ok: true, msg: '继续试炼', resume: true };
    if (player.level < 28) return { ok: false, msg: '需要等级 28 以上方可参加入门试炼。' };
    return { ok: true };
  }

  function startTrial(engine, ui, leaderNpcId) {
    const check = canStart(engine, leaderNpcId);
    if (!check.ok) {
      ToastManager.show(check.msg);
      return;
    }

    const player = engine.getState('player');
    const sect = getSectForLeader(leaderNpcId);
    const npc = GameData.npcs.find(n => n.id === leaderNpcId);

    if (check.resume) {
      showTrialModal(engine, ui, leaderNpcId);
      return;
    }

    player.sectTrial = {
      active: true,
      sect: sect,
      stage: 0,
      kills: 0,
      leaderNpcId: leaderNpcId
    };
    engine.setState('player', player);
    engine.addLog(`你向${npc?.name || '掌门'}请命，参加${SECT_NAMES[sect]}入门试炼。`);
    showTrialModal(engine, ui, leaderNpcId);
  }

  function getStageInfo(trial) {
    const stages = [
      { id: 'pay', name: '束修之礼', desc: '献上 500 银两与 200 潜能，以示诚心。' },
      { id: 'hunt', name: '外门考核', desc: '击败 3 名门派指定外敌，证明实力。' },
      { id: 'duel', name: '守门切磋', desc: '与门派守卫切磋，不可落败。' },
      { id: 'finish', name: '拜见掌门', desc: '回禀掌门，完成入门仪式。' }
    ];
    return stages[trial.stage] || stages[0];
  }

  function showTrialModal(engine, ui, leaderNpcId) {
    const player = engine.getState('player');
    const trial = player.sectTrial;
    if (!trial?.active) return;

    const npc = GameData.npcs.find(n => n.id === leaderNpcId);
    const stage = getStageInfo(trial);
    const sectName = SECT_NAMES[trial.sect] || trial.sect;

    let actionHtml = '';
    if (trial.stage === 0) {
      actionHtml = `
        <p>需要：银两 500、潜能 200</p>
        <button class="btn btn-primary" id="trial-pay">献上束修</button>`;
    } else if (trial.stage === 1) {
      const targetName = GameData.monsters.find(m => m.id === TRIAL_KILL_TARGET[trial.sect])?.name || '外敌';
      actionHtml = `
        <p>进度：${trial.kills}/3（${targetName}）</p>
        <button class="btn btn-primary" id="trial-hunt">前往历练</button>`;
    } else if (trial.stage === 2) {
      actionHtml = `<button class="btn btn-primary" id="trial-duel">开始切磋</button>`;
    } else if (trial.stage === 3) {
      actionHtml = `<button class="btn btn-primary" id="trial-finish">完成入门</button>`;
    }

    const content = `
      <div style="line-height:1.8;">
        <p><strong>${sectName} · 入门试炼</strong></p>
        <p>当前阶段：${stage.name}</p>
        <p style="color:#aaa;">${stage.desc}</p>
        ${actionHtml}
      </div>
      <div class="modal-buttons"><button class="btn" id="trial-close">关闭</button></div>
    `;
    ModalManager.show(content, `${npc?.name || '掌门'} · 试炼`);

    document.getElementById('trial-close')?.addEventListener('click', () => ModalManager.hide());
    document.getElementById('trial-pay')?.addEventListener('click', () => {
      const p = engine.getState('player');
      const t = p.sectTrial;
      if (!t) return;
      if (p.silver < 500) { ToastManager.show('银两不足'); return; }
      if (p.potential < 200) { ToastManager.show('潜能不足'); return; }
      p.silver -= 500;
      p.potential -= 200;
      t.stage = 1;
      t.kills = 0;
      engine.setState('player', p);
      ToastManager.show('束修已献，外门考核开始！');
      ModalManager.hide();
      showTrialModal(engine, ui, leaderNpcId);
    });
    document.getElementById('trial-hunt')?.addEventListener('click', () => {
      ModalManager.hide();
      startHuntBattle(engine, ui);
    });
    document.getElementById('trial-duel')?.addEventListener('click', () => {
      ModalManager.hide();
      startDuelBattle(engine, ui);
    });
    document.getElementById('trial-finish')?.addEventListener('click', () => {
      completeTrial(engine, ui);
      ModalManager.hide();
    });
  }

  function startHuntBattle(engine, ui) {
    const player = engine.getState('player');
    const trial = player.sectTrial;
    if (!trial?.active || trial.stage !== 1) return;

    const mobId = TRIAL_KILL_TARGET[trial.sect];
    const enemy = BattleManager.createDynamicEnemy(mobId, player.level);
    if (!enemy) {
      ToastManager.show('试炼敌人配置错误');
      return;
    }
    enemy.name = `[试炼] ${enemy.name}`;
    enemy.exp = 0;
    enemy.silver = 0;
    enemy._sectTrial = true;
    enemy._sectTrialType = 'hunt';
    ui.showBattleModal(enemy);
  }

  function startDuelBattle(engine, ui) {
    const player = engine.getState('player');
    const trial = player.sectTrial;
    if (!trial?.active || trial.stage !== 2) return;

    const guardId = TRIAL_GUARD_NPC[trial.sect];
    const npcData = GameData.npcs.find(n => n.id === guardId);
    if (!npcData?.combat) {
      ToastManager.show('守卫配置错误');
      return;
    }

    const enemy = {
      id: 'trial_guard_' + guardId,
      name: `[试炼] ${npcData.name}`,
      level: Math.max(player.level, npcData.combat.level || player.level),
      hp: npcData.combat.hp,
      maxHp: npcData.combat.hp,
      attack: npcData.combat.attack,
      defense: npcData.combat.defense,
      hitRate: npcData.combat.hit || 75,
      dodgeRate: npcData.combat.dodge || 10,
      critRate: 5,
      exp: 0,
      silver: 0,
      skills: npcData.combat.skills || [],
      statuses: [],
      cooldowns: {},
      type: 'trial',
      isBoss: false,
      _sectTrial: true,
      _sectTrialType: 'duel'
    };
    ui.showBattleModal(enemy);
  }

  function onTrialBattleEnd(engine, ui, victory, enemy) {
    if (!enemy?._sectTrial) return false;

    const player = engine.getState('player');
    const trial = player.sectTrial;
    if (!trial?.active) return false;

    if (!victory) {
      ToastManager.show('试炼失败，请调息后再来。');
      engine.addLog('你在入门试炼中落败，需重新挑战。');
      return true;
    }

    if (enemy._sectTrialType === 'hunt') {
      trial.kills = (trial.kills || 0) + 1;
      if (trial.kills >= 3) {
        trial.stage = 2;
        ToastManager.show('外门考核通过！请与守门弟子切磋。');
        engine.addLog('你通过了外门考核，接下来需与守门弟子切磋。');
      } else {
        ToastManager.show(`外门考核 ${trial.kills}/3`);
      }
    } else if (enemy._sectTrialType === 'duel') {
      trial.stage = 3;
      ToastManager.show('切磋获胜！回禀掌门完成入门。');
      engine.addLog('你在守门切磋中获胜，可向掌门复命。');
    }

    engine.setState('player', player);
    return true;
  }

  function completeTrial(engine, ui) {
    const player = engine.getState('player');
    const trial = player.sectTrial;
    if (!trial?.active || trial.stage !== 3) {
      ToastManager.show('试炼尚未完成全部阶段。');
      return;
    }

    const sectName = SECT_NAMES[trial.sect] || trial.sect;
    // 各门派试炼完成专属奖励
    var sectBonuses = {
      sword: { item: 'shard_liumai', count: 1, desc: '获得六脉神剑碎片×1' },
      fist: { attr: 'vit', val: 2, desc: '根骨永久+2' },
      blade: { attr: 'str', val: 2, desc: '臂力永久+2' },
      spear: { weaponSeal: 'spear_seal', count: 5, desc: '获得枪法封印×5' },
      staff: { hpBonus: 100, desc: '最大生命永久+100' },
      dart: { attr: 'agi', val: 2, desc: '身法永久+2' }
    };
    var bonus = sectBonuses[trial.sect] || {};
    player.sectTrialCompleted = true;
    player.sectTrial = null;
    player.sectContribution = (player.sectContribution || 0) + 80;
    player.potential += 300;
    player.silver += 500;
    if (bonus.item) {
      var ex = player.inventory.find(function(i) { return i.id === bonus.item; });
      if (ex) ex.count += (bonus.count || 1);
      else player.inventory.push({ id: bonus.item, count: bonus.count || 1 });
    }
    if (bonus.attr) { player.attributes[bonus.attr] = (player.attributes[bonus.attr] || 10) + bonus.val; }
    if (bonus.hpBonus) { player.maxHp += bonus.hpBonus; player.hp += bonus.hpBonus; }
    if (bonus.weaponSeal) {
      var sealEx = player.inventory.find(function(i) { return i.id === bonus.weaponSeal; });
      if (sealEx) sealEx.count += (bonus.count || 5);
      else player.inventory.push({ id: bonus.weaponSeal, count: bonus.count || 5 });
    }
    engine.setState('player', player);

    ui.updateQuestProgress('sect_trial', '', 1);
    ToastManager.show(`${sectName}入门试炼完成！${bonus.desc || ''}`);
    engine.addLog(`你正式通过${sectName}入门试炼，获授弟子身份。门派贡献 +80，${bonus.desc || ''}。`);
    ui.updateHeaderBar();
    ui.renderPage('jianghu');
  }

  function abandonTrial(engine) {
    const player = engine.getState('player');
    if (player.sectTrial?.active) {
      player.sectTrial = null;
      engine.setState('player', player);
    }
  }

  return {
    getSectForLeader,
    getLeaderForSect,
    isCompleted,
    canStart,
    startTrial,
    showTrialModal,
    onTrialBattleEnd,
    completeTrial,
    abandonTrial,
    SECT_NAMES
  };
})();
