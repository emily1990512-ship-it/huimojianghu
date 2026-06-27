// 游戏改进快速调试工具
// 在浏览器控制台（F12）中运行以下命令来测试改动

console.log('%c ========== 江湖游戏改进系统快速调试 ==========', 'color: #ff6600; font-size: 16px; font-weight: bold;');

// ========== 1. 查看改动系统配置 ==========
function showImprovementConfig() {
  console.group('📊 改进系统配置');
  console.table({
    '掉落系统': CoreData.dropSystem,
    '运气系统': CoreData.dropSystem.luckSystem,
    '怪物词条': CoreData.monsterAffixSystem.affixes,
    '环境系统': CoreData.environmentSystem.environments,
    '技能组合': CoreData.skillCombinationSystem.combinations,
    '江湖标签': CoreData.jianghuTagEffects
  });
  console.groupEnd();
}

// ========== 2. 测试掉落系统 ==========
function testDropSystem() {
  console.group('🎁 掉落系统测试');
  const player = GameEngine.getState('player');
  console.log('当前运气计数：', player.luckCounter);
  console.log('当前好运值：', player.currentLuck);
  console.log('碎片数量：', player.inventory.find(i => i.id === 'item_equipment_fragment')?.count || 0);
  console.log('💡 运气系统：每10场战斗+1好运，好运触发时掉落率×2');
  console.groupEnd();
}

// ========== 3. 测试里程碑系统 ==========
function testMilestoneSystem() {
  console.group('🏆 等级里程碑系统');
  const player = GameEngine.getState('player');
  console.log('当前等级：', player.level);
  console.log('已达成里程碑：', player.achievedMilestones);
  console.log('下一个里程碑：', [50,100,150,200,250,300,350,400,450,500].find(m => m > player.level));
  console.log('💡 每50级触发一次里程碑回顾，显示成就统计');
  console.groupEnd();
}

// ========== 4. 测试江湖标签 ==========
function testJianghuTags() {
  console.group('🏷️ 江湖事件标签系统');
  const player = GameEngine.getState('player');
  console.log('已有标签：', player.jianghuTags || []);
  console.log('已杀Boss：', player.killedBosses || []);
  console.log('💡 击杀特定Boss自动解锁标签，标签有实际游戏加成');
  console.log('示例标签效果：', CoreData.jianghuTagEffects);
  console.groupEnd();
}

// ========== 5. 生成随机怪物词条 ==========
function testMonsterAffixes() {
  console.group('👹 怪物词条系统测试');
  if (!GameImprovements) {
    console.warn('⚠️ 改进系统未加载，请刷新页面');
    console.groupEnd();
    return;
  }
  const testMonster = { id: 'mob_wolf', name: '野狼', type: 'normal', defense: 5, attack: 25, dodge: 10 };
  const originalMonster = JSON.parse(JSON.stringify(testMonster));
  GameImprovements.generateMonsterAffixes(testMonster);
  console.log('原始怪物：', originalMonster);
  console.log('附加词条：', testMonster._affixes);
  console.log('修改后属性：', { attack: testMonster.attack, defense: testMonster.defense });
  console.log('💡 每个怪物1-2个随机词条，改变属性');
  console.groupEnd();
}

// ========== 6. 生成战斗环境 ==========
function testEnvironment() {
  console.group('🌦️ 环境系统测试');
  if (!GameImprovements) {
    console.warn('⚠️ 改进系统未加载');
    console.groupEnd();
    return;
  }
  const env = GameImprovements.generateEnvironment();
  console.log('生成的环境：', env);
  const allEnvs = CoreData.environmentSystem.environments;
  console.log('所有环境类型：', Object.keys(allEnvs));
  console.log('环境效果示例：', allEnvs[env.id]);
  console.log('💡 40%概率触发特殊环境，影响战斗参数');
  console.groupEnd();
}

// ========== 7. 技能组合测试 ==========
function testSkillCombination() {
  console.group('⚔️ 技能组合系统');
  if (!GameImprovements) {
    console.warn('⚠️ 改进系统未加载');
    console.groupEnd();
    return;
  }
  const player = GameEngine.getState('player');
  console.log('已装备技能：', player.activeSkills);
  const combo = GameImprovements.getSkillCombinationBonus(player.activeSkills);
  console.log('触发的组合：', combo);
  console.log('所有组合配置：', CoreData.skillCombinationSystem.combinations);
  console.log('💡 装备特定技能组合获得加成（伤害、控制、续航）');
  console.groupEnd();
}

// ========== 8. 事件副本测试 ==========
function testEventDungeons() {
  console.group('📜 事件副本系统');
  if (!GameImprovements) {
    console.warn('⚠️ 改进系统未加载');
    console.groupEnd();
    return;
  }
  const dungeons = GameImprovements.generateWeeklyEventDungeons();
  console.log('本周事件副本：', dungeons);
  console.log('所有事件副本：', CoreData.eventDungeonSystem.eventDungeons);
  console.log('💡 每周2-3个限时副本，提供独特奖励');
  console.groupEnd();
}

// ========== 9. NPC故事线测试 ==========
function testNpcStoryline() {
  console.group('💬 NPC故事线系统');
  const config = CoreData.npcStorylineSystem;
  console.log('故事里程碑：', config.storyMilestones);
  console.log('里程碑奖励：', config.storyRewards);
  console.log('💡 好感度达到50/100/150/200触发不同剧情和奖励');
  console.groupEnd();
}

// ========== 10. 江湖标签加成计算 ==========
function testTagDamageBonus() {
  console.group('💥 江湖标签加成计算');
  const player = GameEngine.getState('player');
  const baseDamage = 100;
  const finalDamage = GameImprovements.applyJianghuTagEffects(player, baseDamage);
  console.log('基础伤害：', baseDamage);
  console.log('应用标签后：', finalDamage);
  console.log('加成率：', ((finalDamage - baseDamage) / baseDamage * 100).toFixed(1) + '%');
  console.log('💡 不同江湖标签增加不同伤害倍率');
  console.groupEnd();
}

// ========== 快速命令列表 ==========
console.log('%c\n快速测试命令（复制到控制台运行）:\n', 'color: #00aa00; font-weight: bold;');
console.log(`
showImprovementConfig()     // 查看所有改进系统配置
testDropSystem()            // 测试掉落系统
testMilestoneSystem()       // 测试里程碑系统
testJianghuTags()          // 测试江湖标签
testMonsterAffixes()       // 生成随机怪物词条
testEnvironment()          // 生成战斗环境
testSkillCombination()     // 测试技能组合
testEventDungeons()        // 生成事件副本
testNpcStoryline()         // 查看NPC故事线
testTagDamageBonus()       // 测试标签加成
`);

// ========== 快捷修改函数 ==========
window.adjustDropRate = function(rate) {
  CoreData.dropSystem.fragmentShardDrop.probability = rate;
  console.log(`✅ 碎片掉落率已调整为 ${(rate*100).toFixed(0)}%`);
};

window.adjustLuckInterval = function(battles) {
  CoreData.dropSystem.luckSystem.battlesPerLuck = battles;
  console.log(`✅ 好运间隔已调整为 ${battles} 场战斗`);
};

window.resetPlayerLuck = function() {
  const player = GameEngine.getState('player');
  player.luckCounter = 0;
  player.currentLuck = 0;
  GameEngine.setState('player', player);
  console.log('✅ 已重置运气系统');
};

window.unlockAllTags = function() {
  const player = GameEngine.getState('player');
  player.jianghuTags = Object.keys(CoreData.jianghuTagEffects);
  GameEngine.setState('player', player);
  console.log(`✅ 已解锁所有江湖标签: ${player.jianghuTags.join(', ')}`);
};

window.addFragments = function(count) {
  const player = GameEngine.getState('player');
  const fragId = CoreData.dropSystem.fragmentShardDrop.fragmentId;
  const frag = player.inventory.find(i => i.id === fragId);
  if (frag) frag.count += count;
  else player.inventory.push({ id: fragId, count });
  GameEngine.setState('player', player);
  console.log(`✅ 已添加 ${count} 个碎片`);
};

console.log('%c\n快捷修改函数（直接调用）:\n', 'color: #0099ff; font-weight: bold;');
console.log(`
adjustDropRate(0.7)        // 设置碎片掉落率 70%
adjustLuckInterval(5)      // 设置5场战斗获得好运
resetPlayerLuck()          // 重置运气系统
unlockAllTags()            // 解锁所有江湖标签
addFragments(50)           // 添加50个碎片
`);

console.log('%c ========== 改进系统加载完成！ ==========\n', 'color: #ff6600; font-weight: bold;');
