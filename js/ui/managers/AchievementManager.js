// ==================== 隐藏成就系统 ====================
const AchievementManager = (function() {
  let engine = null;
  let ui = null;

  // 私有变量
  let firecrackerUseCount = 0;
  let peepBathAttempted = false;
  let wineDrinkCount = 0;
  let versionClickCount = 0;
  let consecutiveDodgeCount = 0;
  let maxComboEver = 0;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  function unlockAchievement(id, name, message) {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes(id)) return;

    player.unlockedAchievements.push(id);
    engine.setState('player', player);

    ui.showToast(`✨ 隐藏成就解锁！\n「${name}」\n——${message}`, 4000);
    engine.addLog(`隐藏成就解锁：${name}`);
  }

  function checkSecretAchievements() {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    const unlocked = player.unlockedAchievements;

    // secret_01
    if (!unlocked.includes('secret_01')) {
      const xiamiSkill = player.skills.find(s => s.id === 'xiami_fist');
      if (xiamiSkill && xiamiSkill.level >= 180) {
        unlockAchievement('secret_01', '虾米宗师', '谁说虾米不能成龙？');
      }
    }

    // secret_02
    if (!unlocked.includes('secret_02')) {
      if (player.silver === 0 && player.gold === 0) {
        const hasSellable = player.inventory.some(i => {
          const data = GameData.items.find(d => d.id === i.id);
          return data && data.sellPrice > 0;
        });
        if (!hasSellable) {
          unlockAchievement('secret_02', '一贫如洗', '真正的穷光蛋。');
          player.fortune = Math.min(100, (player.fortune || 20) + 1);
          engine.setState('player', player);
        }
      }
    }
    // secret_11: 连击之王
    if (!unlocked.includes('secret_11') && maxComboEver >= 5) {
      unlockAchievement('secret_11', '连击之王', '一回合打出5段连击！');
    }
    // secret_12: 闪避大师
    if (!unlocked.includes('secret_12') && consecutiveDodgeCount >= 10) {
      unlockAchievement('secret_12', '闪避大师', '连续闪避10次攻击！');
    }
    // secret_13: 一毛不拔
    if (!unlocked.includes('secret_13') && (player.silver || 0) >= 10000 && (player.gold || 0) === 0) {
      unlockAchievement('secret_13', '一毛不拔', '攒了1万银两却一个金锭都没有。');
    }
    // secret_14: 福星高照
    if (!unlocked.includes('secret_14') && (player.fortune || 0) >= 90) {
      unlockAchievement('secret_14', '福星高照', '福缘达到90以上！');
    }
  }

  function trackComboHits(count) {
    if (count > maxComboEver) maxComboEver = count;
    if (count >= 5) checkSecretAchievements();
  }

  function trackDodge() {
    consecutiveDodgeCount++;
    if (consecutiveDodgeCount >= 10) checkSecretAchievements();
  }

  function resetDodge() {
    consecutiveDodgeCount = 0;
  }

  function checkFirecrackerAchievement() {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_03')) return;

    firecrackerUseCount++;
    if (firecrackerUseCount >= 10) {
      unlockAchievement('secret_03', '狠人', '连自己都不放过。');
    }
  }

  function checkPeepBathAchievement(mapId) {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_04')) return;
    if (peepBathAttempted) return;

    if (mapId !== 'yunv_feng') return;

    const hour = new Date().getHours();
    if (hour < 21 || hour > 23) return;

    if (player.attributes.agi < 30) {
      ui.showToast('身法不足，无法偷看');
      return;
    }

    peepBathAttempted = true;

    if (Math.random() < 0.5) {
      player.morality = (player.morality || 0) - 50;
      player.fortune = Math.max(1, (player.fortune || 20) - 5);
      engine.setState('player', player);
      ui.showToast('被小龙女发现了！善恶值-50，福缘-5');
      engine.addLog('你偷看小龙女洗澡被发现，被追杀！');
    } else {
      unlockAchievement('secret_04', '偷窥狂', '下流！');
    }
  }

  function checkWineImmortalAchievement() {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_05')) return;

    wineDrinkCount++;
    if (wineDrinkCount >= 20) {
      unlockAchievement('secret_05', '酒仙', '今朝有酒今朝醉。');
      if (!player.permanentBuffs) player.permanentBuffs = {};
      player.permanentBuffs.wine = { hitRate: -5, critRate: 5 };
      engine.setState('player', player);
    }
  }

  function checkDragonSlayerAchievement(enemy, isKillingBlow) {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_06')) return;

    if (enemy.isQinglong && isKillingBlow) {
      unlockAchievement('secret_06', '屠龙勇士', '你就是传说中的屠龙少年？');
      if (!player.titles) player.titles = [];
      if (!player.titles.includes('title_secret_04')) {
        player.titles.push('title_secret_04');
      }
      engine.setState('player', player);
    }
  }

  function checkWorkerAchievement() {
    const player = engine.getState('player');
    const world = engine.getState('world');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_07')) return;


    if (world.dailyTaskStreak >= 30) {
      unlockAchievement('secret_07', '打工皇帝', '福报啊，福报。');
      player.gold = (player.gold || 0) + 50;
      engine.setState('player', player);
    }
  }

  function checkLuckyAchievement(eventBaseRate) {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_08')) return;

    if (eventBaseRate < 0.01) {
      unlockAchievement('secret_08', '天选之人', '阳寿玩游戏？');
    }
  }

function checkUnluckyAchievement(gotOrangeOrBetter) {
  const player = engine.getState('player');
  if (!player.unlockedAchievements) player.unlockedAchievements = [];
  if (player.unlockedAchievements.includes('secret_09')) return;

  if (player.reforgeNoOrangeCount === undefined) player.reforgeNoOrangeCount = 0;

  if (gotOrangeOrBetter) {
    player.reforgeNoOrangeCount = 0;
  } else {
    player.reforgeNoOrangeCount = (player.reforgeNoOrangeCount || 0) + 1;
    if (player.reforgeNoOrangeCount >= 100) {
      unlockAchievement('secret_09', '非酋之王', '你的脸黑得发亮。');
      player.fortune = Math.min(100, (player.fortune || 20) + 3);
    }
  }
  engine.setState('player', player);
}

  function checkDeveloperRageAchievement() {
    const player = engine.getState('player');
    if (!player.unlockedAchievements) player.unlockedAchievements = [];
    if (player.unlockedAchievements.includes('secret_10')) return;

    versionClickCount++;
    if (versionClickCount >= 10) {
      unlockAchievement('secret_10', '开发者之怒', '别点了，快去修炼！');
    }
  }

  return {
    init,
    checkSecretAchievements,
    checkFirecrackerAchievement,
    checkPeepBathAchievement,
    checkWineImmortalAchievement,
    checkDragonSlayerAchievement,
    checkWorkerAchievement,
    checkLuckyAchievement,
    checkUnluckyAchievement,
    checkDeveloperRageAchievement,
    trackComboHits,
    trackDodge,
    resetDodge,
    unlockAchievement
  };
})();

window.AchievementManager = AchievementManager;