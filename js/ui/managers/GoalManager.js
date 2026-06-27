const GoalManager = (function() {
  let engine = null;
  let ui = null;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  function getCurrentGoals() {
    const world = engine.getState('world');
    return world.dailyGoals || [];
  }

  function generateDailyGoals() {
    const player = engine.getState('player');
    const world = engine.getState('world');
    const today = new Date().toDateString();
    if (world.lastGoalRefresh === today && world.dailyGoals?.length > 0) {
      return world.dailyGoals;
    }

    const goals = [];
    const templates = GoalsData.templates || [];
    let attempts = 0;
    while (goals.length < 5 && attempts < 50) {
      attempts++;
      const template = window.Utils.randomPick(templates);
      if (!template) continue;

      const data = template.generate(player, engine);
      if (!data) continue;

      // 避免重复类型
      const exists = goals.some(g => g.id === template.id);
      if (exists) continue;

      goals.push({
        id: template.id,
        domain: template.domain,
        desc: template.desc,
        descVars: data.descVars || {},
        type: data.type,
        target: data.target || data.skillId || data.itemId || data.dungeonId || data.recipeId,
        targetCount: data.targetCount || data.targetLevel || data.targetAmount || data.count || data.targetFloor || 1,
        progress: 0,
        completed: false,
        claimed: false,
        startValue: data.startSilver || 0,
        skillId: data.skillId,
        itemId: data.itemId,
        quality: data.quality,
        recipeId: data.recipeId,
        dungeonId: data.dungeonId
      });
    }

    world.dailyGoals = goals;
    world.lastGoalRefresh = today;
    engine.setState('world', world);
    return goals;
  }

  function updateProgress(type, target, count = 1) {
    const world = engine.getState('world');
    const goals = world.dailyGoals || [];
    let changed = false;
    goals.forEach(goal => {
      if (goal.completed || goal.claimed) return;
      if (goal.type === type && (goal.target === target || !goal.target)) {
        goal.progress = (goal.progress || 0) + count;
        changed = true;
      }
      // 特殊检查
      if (goal.type === 'check_equip_quality') {
        goal.progress = count;
        changed = true;
      }
      if (goal.type === 'dungeon_floor' || goal.type === 'learn_skill' || goal.type === 'craft') {
        if (goal.target === target || !goal.target) {
          goal.progress = (goal.progress || 0) + count;
          changed = true;
        }
      }
      if (goal.type === 'skill_level') {
        const skill = (engine.getState('player')).skills.find(s => s.id === goal.skillId);
        if (skill) {
          goal.progress = skill.level;
          changed = true;
        }
      }
      if (goal.type === 'collect') {
        const item = (engine.getState('player')).inventory?.find(i => i.id === goal.itemId);
        goal.progress = item?.count || 0;
        changed = true;
      }
      if (goal.type === 'gain_silver') {
        goal.progress = (engine.getState('player')).silver - goal.startValue;
        changed = true;
      }
    });
    if (changed) engine.setState('world', world);
  }

  function checkAndCompleteGoal(goalId) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const goals = world.dailyGoals || [];
    const goal = goals.find(g => g.id === goalId);
    if (!goal || goal.completed || goal.claimed) return;

    let completed = false;
    if (goal.type === 'kill' || goal.type === 'talk' || goal.type === 'reach_map' || goal.type === 'craft') {
      completed = goal.progress >= goal.targetCount;
    } else if (goal.type === 'skill_level') {
      const skill = player.skills.find(s => s.id === goal.skillId);
      completed = skill && skill.level >= goal.targetCount;
    } else if (goal.type === 'collect') {
      const item = player.inventory?.find(i => i.id === goal.itemId);
      completed = (item?.count || 0) >= goal.targetCount;
    } else if (goal.type === 'gain_silver') {
      completed = player.silver >= goal.startValue + goal.targetCount;
    } else if (goal.type === 'check_equip_quality' || goal.type === 'dungeon_floor' || goal.type === 'learn_skill') {
      completed = goal.progress >= goal.targetCount;
    }

    if (completed) {
      goal.completed = true;
      engine.setState('world', world);
      ToastManager.show(`目标达成！`);
    }
  }

  function claimGoal(goalId) {
    const world = engine.getState('world');
    const player = engine.getState('player');
    const goals = world.dailyGoals || [];
    const goal = goals.find(g => g.id === goalId);
    if (!goal || !goal.completed || goal.claimed) return;

    // 发放奖励
    const difficulty = goal.targetCount > 5 ? 'large' : goal.targetCount > 2 ? 'medium' : 'small';
    const pool = GoalsData.rewardPool[difficulty] || GoalsData.rewardPool.small;
    const reward = window.Utils.randomPick(pool);
    if (reward.type === 'silver') player.silver += window.Utils.randomInt(reward.min, reward.max);
    else if (reward.type === 'potential') player.potential += window.Utils.randomInt(reward.min, reward.max);
    else if (reward.type === 'gold') player.gold += window.Utils.randomInt(reward.min, reward.max);
    else if (reward.type === 'item') {
      const itemId = window.Utils.randomPick(reward.items);
      const count = window.Utils.randomInt(reward.min, reward.max);
      const existing = player.inventory.find(i => i.id === itemId);
      if (existing) existing.count += count;
      else player.inventory.push({ id: itemId, count: count });
    }

    // 增加活跃度
    world.dailyActivity = (world.dailyActivity || 0) + (GoalsData.activityRewards[difficulty] || 5);

    goal.claimed = true;
    engine.setState('player', player);
    engine.setState('world', world);
    ToastManager.show('奖励已领取');
    ui.renderPage('goal');
  }

  return {
    init,
    getCurrentGoals,
    generateDailyGoals,
    updateProgress,
    checkAndCompleteGoal,
    claimGoal
  };
})();

window.GoalManager = GoalManager;