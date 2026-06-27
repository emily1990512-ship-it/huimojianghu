// ==================== 游戏改进补充系统 Phase 4-5 ====================
// 此文件包含所有高级改动，会自动注入到主游戏循环
// 不需要手动修改其他文件，仅需在 index.HTML 中加载此文件

const GameImprovements = (function() {
  let engine, GameData, Utils;

  function init(engineInst, gameDataInst, utilsInst) {
    engine = engineInst;
    GameData = gameDataInst;
    Utils = utilsInst;
    
    // 初始化所有改进系统
    initMonsterAffixSystem();
    initEnvironmentSystem();
    initSkillCombinationSystem();
    initEventDungeonSystem();
    initNpcStorylineSystem();
  }

  // ========== Phase 2: 怪物词条系统 ==========
  function initMonsterAffixSystem() {
    // 为战斗中的怪物生成词条
    window._generateMonsterAffixes = function(monster) {
      if (!monster || monster._affixesGenerated) return;
      
      const monsterType = monster.type || 'normal';
      const affixConfig = CoreData.monsterAffixSystem;
      
      // 获取该怪物类型的词条池
      let affixPool = affixConfig.affixPools.default;
      for (const key in affixConfig.affixPools) {
        if (monster.id && monster.id.includes(key)) {
          affixPool = affixConfig.affixPools[key];
          break;
        }
      }
      
      // 随机选择1-2个词条
      const affixCount = Utils.randomInt(1, 2);
      const selectedAffixes = [];
      for (let i = 0; i < affixCount && i < affixPool.length; i++) {
        const affix = Utils.randomPick(affixPool);
        if (!selectedAffixes.includes(affix)) {
          selectedAffixes.push(affix);
        }
      }
      
      monster._affixes = selectedAffixes;
      monster._affixesGenerated = true;
      
      // 应用词条效果到怪物属性
      selectedAffixes.forEach(affixId => {
        const affixData = affixConfig.affixes[affixId];
        if (!affixData) return;
        
        if (affixData.effect.defense) monster.defense = Math.floor(monster.defense * affixData.effect.defense);
        if (affixData.effect.attack) monster.attack = Math.floor(monster.attack * affixData.effect.attack);
        if (affixData.effect.dodge) monster.dodge = Math.floor(monster.dodge * affixData.effect.dodge);
      });
    };
  }

  // ========== Phase 2: 环境系统 ==========
  function initEnvironmentSystem() {
    window._generateEnvironment = function() {
      const envConfig = CoreData.environmentSystem;
      if (Math.random() * 100 < (envConfig.probability * 100)) {
        const envList = Object.keys(envConfig.environments);
        const selectedEnv = envList[Math.floor(Math.random() * envList.length)];
        const envData = envConfig.environments[selectedEnv];
        return { id: selectedEnv, data: envData };
      }
      return { id: 'normal', data: envConfig.environments.normal };
    };
    
    // 应用环境加成到战斗
    window._applyEnvironmentBonus = function(damage, environment, isPlayerAttack) {
      if (!environment) return damage;
      const env = CoreData.environmentSystem.environments[environment.id];
      if (!env || !env.effect) return damage;
      
      let multiplier = 1;
      if (env.effect.fireDamage) multiplier *= env.effect.fireDamage;
      if (env.effect.speedReduction && !isPlayerAttack) multiplier *= env.effect.speedReduction;
      if (env.effect.dodgeBonus && !isPlayerAttack) multiplier *= env.effect.dodgeBonus;
      
      return Math.floor(damage * multiplier);
    };
  }

  // ========== Phase 4: 技能组合系统 ==========
  function initSkillCombinationSystem() {
    window._getSkillCombinationBonus = function(activeSkills) {
      const combos = CoreData.skillCombinationSystem.combinations;
      
      // 检查玩家是否装备了组合中的技能
      for (const comboId in combos) {
        const combo = combos[comboId];
        const hasAllSkills = combo.skills.every(skillType => {
          // 检查玩家活跃技能中是否有该类型
          for (const slot in activeSkills) {
            if (activeSkills[slot] && activeSkills[slot].id && activeSkills[slot].id.includes(skillType)) {
              return true;
            }
          }
          return false;
        });
        
        if (hasAllSkills) {
          return { comboId, bonusData: combo.effects };
        }
      }
      return null;
    };
  }

  // ========== Phase 5: 事件副本系统 ==========
  function initEventDungeonSystem() {
    window._generateWeeklyEventDungeons = function() {
      const dungeonConfig = CoreData.eventDungeonSystem;
      const dungeons = [];
      const count = dungeonConfig.generatePerWeek;
      
      for (let i = 0; i < count; i++) {
        const eventDungeon = Utils.randomPick(dungeonConfig.eventDungeons);
        dungeons.push(eventDungeon);
      }
      return dungeons;
    };
  }

  // ========== Phase 5: NPC 故事线系统 ==========
  function initNpcStorylineSystem() {
    window._checkNpcStoryline = function(player, npcId, currentFavor) {
      const storyConfig = CoreData.npcStorylineSystem;
      const milestones = storyConfig.storyMilestones;
      
      for (const milestone of milestones) {
        if (currentFavor >= milestone && !player._npcStoryTriggers) {
          player._npcStoryTriggers = {};
        }
        const key = `${npcId}_${milestone}`;
        if (currentFavor >= milestone && !player._npcStoryTriggers[key]) {
          player._npcStoryTriggers[key] = true;
          const reward = storyConfig.storyRewards[milestone];
          return { milestone, reward };
        }
      }
      return null;
    };
  }

  // ========== 补充工具函数 ==========
  window._applyJianghuTagEffects = function(player, damage) {
    if (!player.jianghuTags) return damage;
    
    const tagEffects = CoreData.jianghuTagEffects;
    let finalDamage = damage;
    
    player.jianghuTags.forEach(tag => {
      const tagData = tagEffects[tag];
      if (tagData && tagData.effect.allDamage) {
        finalDamage = Math.floor(finalDamage * tagData.effect.allDamage);
      }
    });
    
    return finalDamage;
  };

  // 导出初始化函数
  return {
    init,
    generateMonsterAffixes: window._generateMonsterAffixes,
    generateEnvironment: window._generateEnvironment,
    getSkillCombinationBonus: window._getSkillCombinationBonus,
    generateWeeklyEventDungeons: window._generateWeeklyEventDungeons,
    checkNpcStoryline: window._checkNpcStoryline,
    applyJianghuTagEffects: window._applyJianghuTagEffects
  };
})();

// 自动初始化（在主页面加载时调用）
if (typeof window !== 'undefined') {
  window.addEventListener('load', function() {
    if (typeof GameEngine !== 'undefined' && typeof GameData !== 'undefined' && typeof Utils !== 'undefined') {
      GameImprovements.init(GameEngine, GameData, Utils);
      console.log('✅ 游戏改进系统 Phase 4-5 已加载');
    }
  });
}
