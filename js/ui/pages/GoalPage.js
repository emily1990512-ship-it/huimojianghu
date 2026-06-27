const GoalPage = {
  render(engine, ui) {
    const goals = GoalManager.getCurrentGoals();
    const player = engine.getState('player');
    const world = engine.getState('world');

    let html = `<div class="panel-card"><div class="panel-title">🎯 今日目标</div>`;
    if (goals.length === 0) {
      html += '<div>暂无目标，明天再来吧！</div>';
    } else {
      goals.forEach(goal => {
        const desc = goal.desc
          .replace('{monsterName}', goal.descVars?.monsterName || '怪物')
          .replace('{skillName}', goal.descVars?.skillName || '武学')
          .replace('{resourceName}', goal.descVars?.resourceName || '材料')
          .replace('{recipeName}', goal.descVars?.recipeName || '物品')
          .replace('{npcName}', goal.descVars?.npcName || 'NPC')
          .replace('{mapName}', goal.descVars?.mapName || '地图')
          .replace('{bossName}', goal.descVars?.bossName || 'BOSS')
          .replace('{dungeonName}', goal.descVars?.dungeonName || '副本')
          .replace('{floor}', goal.descVars?.floor || '?')
          .replace('{quality}', goal.descVars?.quality || '?')
          .replace('{current}', goal.progress || 0)
          .replace('{target}', goal.targetCount || 1);

        const progressPercent = Math.min(100, ((goal.progress || 0) / (goal.targetCount || 1)) * 100);
        html += `
          <div class="list-item" style="flex-direction:column; align-items:flex-start;">
            <div style="display:flex; justify-content:space-between; width:100%;">
              <span>${desc}</span>
              <span>${goal.completed ? '✅' : ''}</span>
            </div>
            <div class="progress-bar" style="width:100%; margin:5px 0;">
              <div class="progress-fill" style="width:${progressPercent}%;"></div>
            </div>
            <div style="text-align:right;">
              ${goal.claimed ? '<span style="color:#aaa;">已领取</span>' : 
                goal.completed ? '<span style="color:#6bff6b;">可领取（请找捕快）</span>' : 
                '<span style="color:#c87030;">进行中</span>'}
            </div>
          </div>
        `;
      });
    }
    html += `</div>`;



    return html;
  }
};