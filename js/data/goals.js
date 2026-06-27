// ==================== 动态目标数据 ====================
const GoalsData = {
  domains: {
    combat: { name: '战斗修行', icon: '⚔️' },
    skill: { name: '武学修炼', icon: '📚' },
    gather: { name: '采集制作', icon: '⛏️' },
    social: { name: '江湖交际', icon: '👥' },
    explore: { name: '探索世界', icon: '🗺️' },
    wealth: { name: '财富积累', icon: '💰' }
  },

  // 根据玩家等级选择合适怪物
  pickMonsterByLevel(playerLevel, engine) {
    const monsters = GameData.monsters.filter(m => {
      if (m.type === 'worldboss' || m.type === 'boss') return false;
      if (m.levelRange) {
        return playerLevel >= m.levelRange[0] && playerLevel <= m.levelRange[1] + 5;
      }
      return m.level && m.level <= playerLevel + 5;
    });
    if (monsters.length === 0) return 'mob_bandit';
    return Utils.randomPick(monsters).id;
  },

  // 根据玩家等级选择合适的生活技能作品
  pickResourceBySkill(player, engine) {
    const skillTypes = ['herb', 'mine', 'fish'];
    const type = Utils.randomPick(skillTypes);
    const level = player.lifeSkills?.[type] || 1;
    const typeMapping = { herb: 'herb', mine: 'ore', fish: 'fish' };
    const mappedType = typeMapping[type] || type;
    const resources = GameData.resources?.filter(r => r.type === mappedType && r.skillReq <= level) || [];
    if (resources.length === 0) return null;
    const chosen = Utils.randomPick(resources);
    return { id: chosen.id, name: chosen.name, count: 3 + Math.floor(Math.random() * 5) };
  },

  templates: [
    {
      id: 'kill_monster',
      domain: 'combat',
      desc: '击败{monsterName} {current}/{target}',
      generate(player, engine) {
        const monsterId = GoalsData.pickMonsterByLevel(player.level, engine);
        const monster = GameData.monsters.find(m => m.id === monsterId);
        return {
          type: 'kill',
          target: monsterId,
          targetCount: 3 + Math.floor(Math.random() * 6),
          descVars: { monsterName: monster?.name || monsterId }
        };
      },
      check(player, state) {
        const prog = state.progress || 0;
        return prog >= state.targetCount;
      },
      getProgress(player, state) {
        return state.progress || 0;
      }
    },
    {
      id: 'skill_level',
      domain: 'skill',
      desc: '将{skillName}修炼至{targetLevel}级',
      generate(player, engine) {
        const skills = player.skills.filter(s => {
          const data = GameData.skills.find(sd => sd.id === s.id);
          if (!data || data.category === 'knowledge') return false;
          const max = Utils.getSkillMaxLevel(player, s.id);
          return s.level < max;
        });
        if (skills.length === 0) {
          return { type: 'skill_level', skillId: 'basic_fist', targetLevel: player.level + 5, descVars: { skillName: '基本拳脚' } };
        }
        const skill = Utils.randomPick(skills);
        const targetLevel = Math.min(skill.level + 5 + Math.floor(Math.random() * 5), Utils.getSkillMaxLevel(player, skill.id));
        return {
          type: 'skill_level',
          skillId: skill.id,
          targetLevel: targetLevel,
          descVars: { skillName: GameData.skills.find(sd => sd.id === skill.id)?.name || skill.id }
        };
      },
      check(player, state) {
        const skill = player.skills.find(s => s.id === state.skillId);
        return skill && skill.level >= state.targetLevel;
      }
    },
    {
      id: 'collect_resource',
      domain: 'gather',
      desc: '收集{resourceName} {current}/{target}',
      generate(player, engine) {
        const resource = GoalsData.pickResourceBySkill(player, engine);
        if (!resource) {
          return { type: 'collect', itemId: 'mat_iron', targetCount: 5, descVars: { resourceName: '铁矿石' } };
        }
        return {
          type: 'collect',
          itemId: resource.id,
          targetCount: resource.count,
          descVars: { resourceName: resource.name }
        };
      },
      check(player, state) {
        const item = player.inventory?.find(i => i.id === state.itemId);
        return (item?.count || 0) >= state.targetCount;
      },
      getProgress(player, state) {
        return player.inventory?.find(i => i.id === state.itemId)?.count || 0;
      }
    },
    {
      id: 'craft_item',
      domain: 'gather',
      desc: '制作{recipeName} {current}/{target}',
      generate(player, engine) {
        const recipes = GameData.recipes?.filter(r => {
          const skillLevel = player.lifeSkills?.[r.skill] || 1;
          return skillLevel >= r.levelReq;
        }) || [];
        if (recipes.length === 0) {
          return { type: 'craft', recipeId: 'craft_hp_s', targetCount: 3, descVars: { recipeName: '金疮药(小)' } };
        }
        const recipe = Utils.randomPick(recipes);
        const resultItem = GameData.items.find(i => i.id === recipe.result.itemId);
        if (!resultItem) return null;
        return {
          type: 'craft',
          recipeId: recipe.id,
          targetCount: 1 + Math.floor(Math.random() * 3),
          descVars: { recipeName: resultItem?.name || recipe.result.itemId }
        };
      },
      check(player, state) {
        return (state.completedCount || 0) >= state.targetCount;
      }
    },
    {
      id: 'gain_silver',
      domain: 'wealth',
      desc: '获得银两 {current}/{target}',
      generate(player, engine) {
        const target = player.level * 50 + Utils.randomInt(0, player.level * 20);
        return { type: 'gain_silver', targetAmount: target, startSilver: player.silver };
      },
      check(player, state) {
        return player.silver >= state.startSilver + state.targetAmount;
      },
      getProgress(player, state) {
        return Math.max(0, player.silver - state.startSilver);
      }
    },
    {
      id: 'talk_npc',
      domain: 'social',
      desc: '与{npcName}交谈 {current}/{target}',
      generate(player, engine) {
        const npcs = GameData.npcs?.filter(n => n.map === engine.getState('world.currentMap')) || [];
        if (npcs.length === 0) return null;
        const npc = Utils.randomPick(npcs);
        return {
          type: 'talk',
          target: npc.id,
          targetCount: 1,
          descVars: { npcName: npc.name }
        };
      },
      check(player, state) {
        return (state.progress || 0) >= state.targetCount;
      }
    },
    {
      id: 'reach_map',
      domain: 'explore',
      desc: '前往{mapName}',
      generate(player, engine) {
        const maps = GameData.maps?.filter(m => m.id !== engine.getState('world.currentMap')) || [];
        if (maps.length === 0) return null;
        const map = Utils.randomPick(maps);
        return {
          type: 'reach_map',
          target: map.id,
          targetCount: 1,
          descVars: { mapName: map.name }
        };
      },
      check(player, state) {
        return (state.progress || 0) >= 1;
      }
    },
    {
      id: 'defeat_boss',
      domain: 'combat',
      desc: '击败{bossName} {current}/{target}',
      generate(player, engine) {
        const bosses = [
          { id: 'boss_weihu', name: '威虎山大王', minLevel: 15 },
          { id: 'boss_hala', name: '哈拉奥教主', minLevel: 40 },
          { id: 'boss_heifeng', name: '黑风寨大当家', minLevel: 60 }
        ].filter(b => player.level >= b.minLevel);
        if (bosses.length === 0) return null;
        const boss = Utils.randomPick(bosses);
        return {
          type: 'kill',
          target: boss.id,
          targetCount: 1,
          descVars: { bossName: boss.name }
        };
      },
      check(player, state) {
        return (state.progress || 0) >= state.targetCount;
      }
    },
    {
      id: 'dungeon_floor',
      domain: 'explore',
      desc: '通关{dungeonName} {floor}层',
      generate(player, engine) {
        const dungeons = [
          { id: 'weihu', name: '威虎山寨', minLevel: 15 },
          { id: 'hala', name: '哈拉奥洞窟', minLevel: 40 },
          { id: 'langhuan', name: '琅嬛福地', minLevel: 50 }
        ].filter(d => player.level >= d.minLevel);
        if (dungeons.length === 0) return null;
        const d = Utils.randomPick(dungeons);
        const floor = d.id === 'langhuan' ? 10 + Math.floor(Math.random() * 6) * 10 : 1;
        return {
          type: 'dungeon_floor',
          dungeonId: d.id,
          targetFloor: floor,
          startFloor: 0,
          descVars: { dungeonName: d.name, floor: floor }
        };
      },
      check(player, state) {
        return (state.progress || 0) >= state.targetFloor;
      }
    },
    {
      id: 'learn_skill',
      domain: 'skill',
      desc: '学会{skillName}',
      generate(player, engine) {
        const learnable = (GameData.skills || []).filter(sd => {
          if (player.skills.some(s => s.id === sd.id)) return false;
          if (sd.category === 'basic') return true;
          if (sd.category?.includes('jianghu')) {
            if (sd.learnCondition?.sect && player.sect !== sd.learnCondition.sect) return false;
            if (sd.learnCondition?.skill) {
              const reqSkill = player.skills.find(s => s.id === sd.learnCondition.skill);
              if (!reqSkill || reqSkill.level < sd.learnCondition.minLevel) return false;
            }
            return true;
          }
          return false;
        });
        if (learnable.length === 0) return null;
        const chosen = Utils.randomPick(learnable);
        return {
          type: 'learn_skill',
          skillId: chosen.id,
          descVars: { skillName: chosen.name }
        };
      },
      check(player, state) {
        return player.skills.some(s => s.id === state.skillId);
      }
    },
    {
      id: 'equip_quality',
      domain: 'wealth',
      desc: '全身装备至少{quality}品质 {current}/{total}件',
      generate(player, engine) {
        const qualities = player.level < 30 ? ['green'] : player.level < 60 ? ['blue'] : player.level < 120 ? ['purple'] : ['orange'];
        const quality = Utils.randomPick(qualities);
        const qualityNames = { green: '绿色', blue: '蓝色', purple: '紫色', orange: '橙色' };
        return {
          type: 'check_equip_quality',
          quality: quality,
          count: 6,
          descVars: { quality: qualityNames[quality] }
        };
      },
      check(player, state) {
        const equipment = player.equipment || {};
        let count = 0;
        for (const slot of Object.values(equipment)) {
          if (!slot) continue;
          const itemId = typeof slot === 'object' ? slot.id : slot;
          const equipData = GameData.equipmentBase?.find(e => e.id === itemId);
          if (equipData && equipData.quality) {
            const qualityLevels = { white: 0, green: 1, blue: 2, purple: 3, orange: 4, red: 5 };
            if (qualityLevels[equipData.quality] >= qualityLevels[state.quality]) count++;
          }
        }
        return count >= state.count;
      },
      getProgress(player, state) {
        const equipment = player.equipment || {};
        let count = 0;
        for (const slot of Object.values(equipment)) {
          if (!slot) continue;
          const itemId = typeof slot === 'object' ? slot.id : slot;
          const equipData = GameData.equipmentBase?.find(e => e.id === itemId);
          if (equipData && equipData.quality) {
            const qualityLevels = { white: 0, green: 1, blue: 2, purple: 3, orange: 4, red: 5 };
            if (qualityLevels[equipData.quality] >= qualityLevels[state.quality]) count++;
          }
        }
        return count;
      }
    }
  ],

  // 奖励配置
  rewardPool: {
    small: [
      { type: 'silver', min: 100, max: 300 },
      { type: 'exp', min: 50, max: 150 },
      { type: 'potential', min: 20, max: 60 }
    ],
    medium: [
      { type: 'silver', min: 300, max: 800 },
      { type: 'exp', min: 200, max: 500 },
      { type: 'potential', min: 80, max: 200 },
      { type: 'item', items: ['potion_hp_s', 'potion_mp_s', 'mat_iron', 'mat_leather'], min: 1, max: 3 }
    ],
    large: [
      { type: 'silver', min: 1000, max: 3000 },
      { type: 'exp', min: 500, max: 1500 },
      { type: 'potential', min: 300, max: 600 },
      { type: 'item', items: ['potion_hp_m', 'potion_mp_m', 'mat_iron_refined', 'mat_leather_fine'], min: 1, max: 2 },
      { type: 'gold', min: 1, max: 3 }
    ]
  },

  // 活跃度奖励
  activityRewards: {
    small: 5,
    medium: 10,
    large: 20
  }
};

window.GoalsData = GoalsData;