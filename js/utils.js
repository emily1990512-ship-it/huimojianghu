// ==================== 工具函数 ====================
console.log('[utils.js] loaded, defining Utils...');
// 确保 MasteryData 在未加载时不会报错
if (typeof MasteryData === 'undefined') {
  window.MasteryData = {};
}
const Utils = {
  // ========== 公共辅助：装备类型判定 ==========
  // 判断物品是否为装备（武器/防具等6个槽位类型）
  isEquipType(itemData) {
    if (!itemData) return false;
    return ['weapon','armor','pants','necklace','ring','shoes'].includes(itemData.type);
  },

  // ========== 公共辅助：添加物品到背包（自动堆叠） ==========
  addToInventory(player, itemId, count, extraProps) {
    if (!player || !player.inventory) return;
    // F05：背包容量上限检查
    var maxSlots = (CoreData && CoreData.constants ? CoreData.constants.baseBagSlots : 40) + (player.bagExpandSlots || 0);
    if (player.inventory.length >= maxSlots) {
      var existing = player.inventory.find(function(i) { return i.id === itemId && !i._equipData; });
      if (!existing) {
        if (typeof ToastManager !== 'undefined') ToastManager.show('背包已满！请清理后重试');
        return;
      }
    }
    count = count || 1;
    // 装备每次生成独立实例，不堆叠
    var itemData = GameData && GameData.items ? GameData.items.find(function(i) { return i.id === itemId; }) : null;
    if (itemData && this.isEquipType(itemData)) {
      for (var c = 0; c < count; c++) {
        var inst = this.generateEquipInstance(itemId);
        if (inst) {
          var newItem = { id: inst.id, count: 1, _equipData: inst };
          var affixes = this.generateEquipmentAffixes(itemId);
          if (affixes.length > 0) newItem.affixes = affixes;
          if (extraProps) Object.assign(newItem, extraProps);
          player.inventory.push(newItem);
        }
      }
      return;
    }
    // 普通物品走堆叠逻辑
    var existing = player.inventory.find(function(i) { return i.id === itemId; });
    if (existing) { existing.count += count; }
    else {
      var newStack = { id: itemId, count: count };
      if (extraProps) Object.assign(newStack, extraProps);
      player.inventory.push(newStack);
    }
  },

  // ---------- 基础工具 ----------
  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  randomFloat(min, max) {
    return Math.random() * (max - min) + min;
  },
  formatNumber(num) {
    if (num === undefined || num === null) return '0';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },
  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  },
  storage: {
    get(key) {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      } catch(e) { console.warn('存档读取失败'); return null; }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.error('存档写入失败', e);
        if (typeof ToastManager !== 'undefined') {
          ToastManager.show('存档空间不足，请导出存档后清理浏览器数据');
        }
        return false;
      }
    },
    remove(key) {
      localStorage.removeItem(key);
    }
  },
  generateId() {
    return Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  },
  replaceTemplate(template, vars) {
    let result = template;
    for (const [key, value] of Object.entries(vars)) {
      result = result.replace(new RegExp(`{${key}}`, 'g'), value);
    }
    return result;
  },
  randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  // ===== 内功等级（主等级） =====
  getPlayerInternalLevel(player) {
    if (!player || !player.skills) return 1;
    let maxInternal = 1;
    for (const s of player.skills) {
      const sd = (typeof GameData !== 'undefined') ? GameData.skills?.find(sk => sk.id === s.id) : null;
      if (sd && sd.type === 'internal' && s.level > maxInternal) {
        maxInternal = s.level;
      }
    }
    return maxInternal;
  },

  // 同步角色等级为内功等级（核心规则：内功=等级）
  syncLevelToInternal(player) {
    if (!player) return player;
    var internalLv = this.getPlayerInternalLevel(player);
    if (player.level !== internalLv) {
      player.level = internalLv;
    }
    return player;
  },

  // ---------- 基础属性计算 ----------
calcMaxHp(player, equipBonus, buffBonus) {
    const base = BalanceData.calcMaxHp(player);
    return Math.floor(base + equipBonus + buffBonus);
},
calcMaxMp(player, internalLevel, equipBonus) {
    const base = BalanceData.calcMaxMp(player);
    return Math.floor(base + equipBonus);
},
calcAttack(player, equipBonus, buffBonus) {
    const base = BalanceData.calcAttack(player);
    return Math.floor(base + equipBonus + buffBonus);
},
calcDefense(player, equipBonus) {
    const base = BalanceData.calcDefense(player);
    let defense = Math.floor(base + equipBonus * 1.1);
    return defense;
},
calcHitRate(player, equipBonus) {
    const base = BalanceData.calcHitRate(player);
    const hit = base + equipBonus;
    return Math.max(1, hit);  // 移除上限200，保留最低1
},
calcDodgeRate(player, equipBonus) {
    const base = BalanceData.calcDodgeRate(player);
    const dodge = base + equipBonus;
    return Math.max(1, dodge);  // 移除上限80，保留最低1
},

  // ---------- 战斗核心函数 ----------
calcFinalDamage(attacker, defender, skillMultiplier = 1.0) {
  // 获取双方战斗属性（攻击、防御、暴击等）
  const attStats = (attacker.activeSkills !== undefined)
    ? this.getPlayerBaseStats(attacker)
    : this.getEnemyCombatStats(attacker);
  const defStats = (defender.activeSkills !== undefined)
    ? this.getPlayerBaseStats(defender)
    : this.getEnemyCombatStats(defender);

  const attack = attStats.attack;
  const defense = defStats.defense;
  const defenderLevel = defender.level || attacker.level || 1; // 以防御方等级为准

  // 新减伤公式
  const K = BalanceData.getK(defenderLevel);
  const reduction = BalanceData.getDamageReduction(defense, defenderLevel);
  let damage = attack * (1 - reduction) * skillMultiplier;

  // 破防效果：降低防御力（穿透百分比）
  if (attStats.penetration > 0) {
    const newDefense = defense * (1 - attStats.penetration / 100);
    const newReduction = BalanceData.getDamageReduction(newDefense, defenderLevel);
    damage = attack * (1 - newReduction) * skillMultiplier;
  }

  // 暴击（含抗性对抗）
  const baseCritRate = attStats.critRate || 5;
  const defCritResist = defStats.critResist || 0;
  const effectiveCritRate = Math.max(1, baseCritRate - defCritResist);
  let isCrit = false;
  if (Math.random() * 100 < effectiveCritRate) {
    const baseCritDamage = attStats.critDamage || 1.5;
    const defCritDmgResist = defStats.critDmgResist || 0;
    const effectiveCritDamage = Math.max(1.1, baseCritDamage - defCritDmgResist / 100);
    damage *= effectiveCritDamage;
    isCrit = true;
  }

  // 随机浮动
  damage *= 0.95 + Math.random() * 0.1;

  // FIX-7：参悟顿悟buff（一次性消耗，伤害+50%）
  if (attacker._enlightenBuff && attacker._enlightenBuff.multiplier) {
    damage *= attacker._enlightenBuff.multiplier;
    attacker._enlightenBuff = null;
  }

  // B7：真伤 = 无视防御的固定值
  var fixedTrueDmg = (attStats.trueDamage || 0);

  return {
    damage: Math.max(1, Math.floor(damage)),
    isCrit: isCrit,
    trueDamage: fixedTrueDmg
  };
},

  checkHit(attacker, defender) {
    // 绝对闪避：有概率完全闪避（不受命中影响）
    if (defender.absoluteDodgeRate && defender.absoluteDodgeRate > 0) {
      if (Math.random() * 100 < defender.absoluteDodgeRate) {
        return false;
      }
    }
    // 不可闪避的攻击
    if (attacker.undodgeable) return true;

    // 对抗比率公式：实际命中概率 = 命中率 / (命中率 + 闪避率)
    const hit = Math.max(1, attacker.hitRate || 70);
    const dodge = Math.max(1, defender.dodgeRate || 5);
    const chance = (hit / (hit + dodge)) * 100;
    
    // 保底：实际命中概率不低于5%，不高于95%
    const clampedChance = Math.min(95, Math.max(5, chance));
    return Math.random() * 100 < clampedChance;
  },

  applyStatus(unit, statusId, duration = 3, stacks = 1, sourceAttack = 0) {
    if (!unit.statuses) unit.statuses = [];

    // 免疫内伤/虚弱（九阳神功等）
    if (statusId === 'weaken' || statusId === 'internal_injury') {
      if (unit.activeSkills && unit.activeSkills.internal) {
        const internalSkill = GameData.skills.find(s => s.id === unit.activeSkills.internal);
        if (internalSkill && internalSkill.immuneInternalInjury) {
          return;
        }
      }
    }

    // Boss/精英抵抗及控制时长减半
    if (unit.isBoss !== undefined || unit.type) {
      const isBoss = unit.isBoss || unit.type === 'boss' || unit.type === 'worldboss';
      const isElite = unit.type === 'elite';
      let resistRate = 0;
      if (isBoss) {
        resistRate = 0.3 + Math.random() * 0.2;
      } else if (isElite) {
        resistRate = 0.1 + Math.random() * 0.1;
      }
      if (resistRate > 0 && Math.random() < resistRate) {
        return;
      }
      if (isBoss && (statusId === 'freeze' || statusId === 'stun' || statusId === 'bind')) {
        duration = Math.max(1, Math.ceil(duration / 2));
      }
    }

    const existing = unit.statuses.find(s => s.id === statusId);
    let maxStacks = 5;
    let displayName = statusId;

    if (statusId === 'taiChi') { maxStacks = 8; displayName = '太极劲'; }
    else if (statusId === 'frost') { maxStacks = 5; displayName = '霜寒'; }
    else if (statusId === 'poison') { maxStacks = 5; displayName = '中毒'; }
    else if (statusId === 'bleed') { maxStacks = 3; displayName = '流血'; }
    else if (statusId === 'armorBreak') { displayName = '破甲'; }
    else if (statusId === 'weaken') { displayName = '虚弱'; }
    else if (statusId === 'freeze') { displayName = '冰冻'; }
    else if (statusId === 'stun') { displayName = '眩晕'; }
    else if (statusId === 'bind') { displayName = '束缚'; }

    if (existing) {
      existing.duration = Math.max(existing.duration, duration);
      existing.stacks = Math.min((existing.stacks || 1) + stacks, maxStacks);
      if (statusId === 'poison' && sourceAttack > 0) {
        existing.sourceAttack = sourceAttack;
      }
    } else {
      const newStatus = {
        id: statusId,
        name: displayName,
        duration,
        stacks: Math.min(stacks, maxStacks),
        appliedAt: Date.now()
      };
      if (statusId === 'poison') {
        newStatus.sourceAttack = sourceAttack > 0 ? sourceAttack : (unit.attack || 10);
      }
      unit.statuses.push(newStatus);
    }
  },

  tickStatuses(unit, isPlayer) {
    if (!unit.statuses) return 0;
    let totalDamage = 0;
    unit.statuses = unit.statuses.filter(s => {
      if (s.id === 'poison') {
        const dmg = Math.floor((s.sourceAttack || unit.attack || 10) * 0.2 * (s.stacks || 1));
        unit.hp = Math.max(0, unit.hp - dmg);
        totalDamage += dmg;
      } else if (s.id === 'bleed') {
        const dmg = Math.floor((unit.maxHp || unit.hp) * 0.02 * (s.stacks || 1));
        unit.hp = Math.max(0, unit.hp - dmg);
        totalDamage += dmg;
      }
      s.duration--;
      return s.duration > 0;
    });
    return totalDamage;
  },

  getStatusEffect(unit, effectType) {
    // 保留接口，目前无全局效果查询逻辑
    return 0;
  },

  getPlayerCombatStats(player) {
    const base = this.getPlayerBaseStats(player);
    let undodgeable = false;
    const activeSkillId = player.activeSkills.weapon || player.activeSkills.fist;
    if (activeSkillId) {
      const skillData = GameData.skills.find(s => s.id === activeSkillId);
      if (skillData && skillData.undodgeable) undodgeable = true;
    }
    // ========== 流派加成 ==========
    const styleEff = this.getStyleEffects ? this.getStyleEffects(player) : {};
    if (styleEff.critRate) base.critRate = (base.critRate || 5) + styleEff.critRate;
    if (styleEff.critDamage) base.critDamage = (base.critDamage || 1.5) + styleEff.critDamage / 100;
    if (styleEff.freezeChance) base.freezeChance = styleEff.freezeChance;
    if (styleEff.frostDetonateBonus) base.frostDetonateBonus = styleEff.frostDetonateBonus;
    if (styleEff.counterDamage) base.counterDamage = styleEff.counterDamage;
    if (styleEff.comboChance) base.comboChance = styleEff.comboChance;
    if (styleEff.poisonDamage) base.poisonDamage = styleEff.poisonDamage;
    if (styleEff.hpBonus) {
      base.maxHp = Math.floor(base.maxHp * (1 + styleEff.hpBonus / 100));
    }
    // ========== 结束 ==========
    return {
      attack: base.attack,
      defense: base.defense,
      hitRate: base.hitRate,
      dodgeRate: base.dodgeRate,
      critRate: base.critRate,
      critDamage: base.critDamage,
      critResist: base.critResist || 0,
      critDmgResist: base.critDmgResist || 0,
      penetration: base.penetration,
      damageReduction: base.damageReduction,
      undodgeable: undodgeable,
      absoluteDodgeRate: base.absoluteDodgeRate || 0,
      comboRate: base.comboRate || 0       // P09：暴露连击率
    };
  },

  getEnemyCombatStats(enemy) {
    // 确保所有基本战斗属性都有默认值，特别是 NPC 数据可能来自不同的属性名
    const level = enemy.level || 1;
    return {
      attack: enemy.attack || 0,
      defense: enemy.defense || 0,
      penetration: enemy.penetration || 0,
      damageReduction: enemy.damageReduction || 0,
      critRate: enemy.critRate || 0,
      critDamage: enemy.critDamage || 1.5,
      critResist: enemy.critResist !== undefined ? enemy.critResist : BalanceData.getCritResist(level),
      critDmgResist: enemy.critDmgResist !== undefined ? enemy.critDmgResist : BalanceData.getCritDmgResist(level),
      hitRate: enemy.hitRate || 0,
      dodgeRate: enemy.dodgeRate || 0
    };
  },


  // ---------- 武学相关 ----------
  getSkillMaxLevel(player, skillId) {
    const skillData = GameData.skills.find(s => s.id === skillId);
    if (!skillData) return 500;
    if (skillData.category === 'basic' || skillData.type === 'knowledge') return 500;

    const baseSkillMap = {
      fist: 'basic_fist', sword: 'basic_sword', blade: 'basic_blade',
      staff: 'basic_staff', spear: 'basic_spear', dart: 'basic_dart',
      lightfoot: 'basic_lightfoot', internal: 'basic_internal'
    };
    const baseId = baseSkillMap[skillData.type];
    const baseSkill = player.skills.find(s => s.id === baseId);
    const baseLevel = baseSkill ? baseSkill.level : 0;
    const intBonus = Math.floor((player.comprehension || 10) / 10);

    let maxLv = baseLevel + intBonus;
// 保留绝学轮回加成（虽然轮回已删除，但代码还在，保留兼容）
if (player.preservedUltimate && player.preservedUltimate.skillId === skillId) {
    const rebornCount = player.preservedUltimate.rebornCount || 0;
    maxLv += rebornCount * 50;
}
// 加入角色等级限制
var maxLvl = (CoreData && CoreData.constants && CoreData.constants.maxLevel) || 500;
maxLv = Math.min(maxLv, maxLvl);
return Math.min(maxLvl, maxLv);
  },

// 基础武学升级消耗（平滑曲线，随等级渐进增长）
calcBasicSkillCost(level) {
    // 平滑公式：cost = level * (2 + level/100)，消除阶跃
    return Math.max(2, Math.floor(level * (2 + level / 100)));
},

// 内功升级消耗（平滑曲线）
calcInternalCost(level) {
    // 平滑公式：cost = level * (1.5 + level/200)，消除阶跃
    return Math.max(1, Math.floor(level * (1.5 + level / 200)));
},

// 轻功升级消耗（平滑曲线）
calcLightfootCost(level) {
    // 与内功相同曲线
    return Math.max(1, Math.floor(level * (1.5 + level / 200)));
},

calcCultivationCost(level, comprehension) {
    // 悟性减免上限50%
    const reduction = Math.min(0.5, (comprehension || 10) * 0.005);
    return Math.max(1, Math.floor(1.2 * (level + 1) * (1 - reduction)));
},

  // ---------- 状态效果统计 ----------
  getStatusEffectStats(unit) {
    const effects = {
      attackFixed: 0, attackPercent: 0,
      defenseFixed: 0, defensePercent: 0,
      hpFixed: 0, hpPercent: 0,
      mpFixed: 0, mpPercent: 0,
      hitFixed: 0, dodgeFixed: 0,
      critRate: 0, critDamage: 0
    };
    if (!unit.statuses) return effects;
    unit.statuses.forEach(s => {
      if (s.id === 'taiChi') {
        effects.defensePercent += 3 * (s.stacks || 1);
      } else if (s.id === 'frost') {
        effects.attackPercent -= 2 * (s.stacks || 1);
        effects.hitFixed -= 2 * (s.stacks || 1);
      } else if (s.id === 'armorBreak') {
        effects.defensePercent -= 20;
      } else if (s.id === 'weaken') {
        effects.attackPercent -= 20;
      } else if (s.id === 'spouse_assist') {
        effects.hpFixed += s.hpBonus || 0;
        effects.attackFixed += s.attackBonus || 0;
        effects.defenseFixed += s.defenseBonus || 0;
      }
    });
    return effects;
  },

  // ---------- 套装效果 ----------
  // 根据玩家已装备的物品匹配套装定义，逐档（2件/4件/6件）累加套装加成属性
  getSetEffects(player) {
    const effects = {
      attackPercent: 0, defensePercent: 0, allStat: 0, damageReduction: 0,
      killHeal: 0, counterCrit: false, lifesteal: 0, cooldownReduce: 0,
      comboRate: 0, comboDamage: 0, comboChance: 0, comboExtraHit: 0,
      counterDamage: 0, reflectRate: 0,
      pierce: 0, pierceDamage: 0, trueDamage: 0,
      freezeRate: 0, iceDamage: 0, freezeDuration: 0,
      dodge: 0, dodgeDamage: 0, absoluteDodge: 0,
      hp: 0, healOnHit: 0,
      poisonDamage: 0, poisonDuration: 0, poisonStacks: 0,
      controlRate: 0, controlDuration: 0, controlImmunity: 0,
      regen: 0, regenMp: 0
    };
    const equipment = player.equipment || {};
    const equippedIds = Object.values(equipment).filter(id => id);
    const sets = GameData.sets || [];
    sets.forEach(set => {
      const matched = set.pieces.filter(pieceId => equippedIds.includes(pieceId));
      const count = matched.length;

      if (count >= 2 && set.effects.two) {
        const t = set.effects.two;
        if (t.attack) effects.attackPercent += t.attack;
        if (t.defense) effects.defensePercent += t.defense;
        if (t.allStat) effects.allStat += t.allStat;
        if (t.dodge) effects.dodge = (effects.dodge || 0) + t.dodge;
        if (t.lifesteal) effects.lifesteal += t.lifesteal;
        if (t.comboRate) effects.comboRate += t.comboRate;
        if (t.pierce) effects.pierce += t.pierce;
        if (t.freezeRate) effects.freezeRate += t.freezeRate;
        if (t.hp) effects.hp += t.hp;
        if (t.poisonDamage) effects.poisonDamage += t.poisonDamage;
        if (t.trueDamage) effects.trueDamage += t.trueDamage;
        if (t.controlRate) effects.controlRate += t.controlRate;
      }
      if (count >= 4 && set.effects.four) {
        const f = set.effects.four;
        if (f.beastDamage) effects.attackPercent += f.beastDamage;
        if (f.taiChiStack) effects.defensePercent += f.taiChiStack * 3;
        if (f.allStat) effects.allStat += f.allStat;
        if (f.lowHpAttack) effects.attackPercent += f.lowHpAttack;
        if (f.counterDamage) effects.counterDamage = (effects.counterDamage || 0) + f.counterDamage;
        if (f.dragonDamage) effects.dragonDamagePercent = (effects.dragonDamagePercent || 0) + f.dragonDamage;
        if (f.critRate) effects.critRate = (effects.critRate || 0) + f.critRate;
        if (f.comboDamage) effects.comboDamage += f.comboDamage;
        if (f.pierceDamage) effects.pierceDamage += f.pierceDamage;
        if (f.iceDamage) effects.iceDamage += f.iceDamage;
        if (f.dodgeDamage) effects.dodgeDamage += f.dodgeDamage;
        if (f.damageReduction) effects.damageReduction += f.damageReduction;
        if (f.lifestealDamage) effects.lifesteal += f.lifestealDamage;
        if (f.trueDamagePercent) effects.trueDamage += f.trueDamagePercent;
        if (f.poisonDuration) effects.poisonDuration += f.poisonDuration;
        if (f.controlDuration) effects.controlDuration += f.controlDuration;
      }
      if (count >= 6 && set.effects.six) {
        const s = set.effects.six;
        if (s.killHeal) effects.killHeal += s.killHeal;
        if (s.counterCrit) effects.counterCrit = true;
        if (s.cooldownReduce) effects.cooldownReduce += s.cooldownReduce;
        if (s.taiChiReduction) effects.taiChiReduction = (effects.taiChiReduction || 0) + s.taiChiReduction;
        if (s.critDamage) effects.critDamage = (effects.critDamage || 0) + s.critDamage;
        if (s.comboChance) effects.comboChance += s.comboChance;
        if (s.comboExtraHit) effects.comboExtraHit += s.comboExtraHit;
        if (s.reflectRate) effects.reflectRate += s.reflectRate;
        if (s.trueDamage) effects.trueDamage += s.trueDamage;
        if (s.freezeDuration) effects.freezeDuration += s.freezeDuration;
        if (s.absoluteDodge) effects.absoluteDodge += s.absoluteDodge;
        if (s.healOnHit) effects.healOnHit += s.healOnHit;
        if (s.lifestealCrit) effects.lifesteal += s.lifestealCrit;
        if (s.trueDamageIgnore) effects.trueDamage += s.trueDamageIgnore;
        if (s.poisonStacks) effects.poisonStacks += s.poisonStacks;
        if (s.controlImmunity) effects.controlImmunity += s.controlImmunity;
      }
    });

    effects.damageReduction = (effects.damageReduction || 0) + (effects.taiChiReduction || 0);
    return effects;
  },

  //流派加成计算
  getStyleEffects(player) {
    const effects = {
      critRate: 0, critDamage: 0,
      freezeChance: 0, frostDetonateBonus: 0,
      dodge: 0, counterDamage: 0,
      comboChance: 0, comboExtraHit: 0,
      poisonDamage: 0, poisonStacks: 0,
      hpBonus: 0, thornsDamage: 0, healOnHit: 0
    };

    // 1. 套装效果
    const setEff = this.getSetEffects(player);
    for (const [key, value] of Object.entries(setEff)) {
      if (effects.hasOwnProperty(key)) effects[key] += value;
    }

    // 2. 装备流派词条累加（从已装备物品的词条中筛选流派词条）
    const equipment = player.equipment || {};
    for (const item of Object.values(equipment)) {
      if (!item) continue;
      const affixes = (typeof item === 'object' && item.affixes) ? item.affixes : [];
      for (const affix of affixes) {
        const affixDef = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(a => a.id === affix.id) : null;
        if (affixDef?.style && effects.hasOwnProperty(affixDef.stat)) {
          effects[affixDef.stat] += affix.value;
        }
      }
    }

    // 3. 当前武学流派加成
    const activeSkillId = player.activeSkills.weapon || player.activeSkills.fist;
    if (activeSkillId) {
      const skillData = GameData.skills.find(s => s.id === activeSkillId);
      if (skillData?.style && skillData.styleBonus) {
        const styles = Array.isArray(skillData.style) ? skillData.style : [skillData.style];
        styles.forEach(function(style) {
          var bonus = skillData.styleBonus / 100;
          switch (style) {
            case "crit": effects.critRate *= (1 + bonus); effects.critDamage *= (1 + bonus); break;
            case "ice": effects.freezeChance *= (1 + bonus); effects.frostDetonateBonus *= (1 + bonus); break;
            case "counter": effects.counterDamage *= (1 + bonus); break;
            case "combo": effects.comboChance *= (1 + bonus); break;
            case "poison": effects.poisonDamage *= (1 + bonus); break;
            case "tank": effects.hpBonus *= (1 + bonus); break;
          }
        });
      }
    }

    return effects;
  },

  // ---------- 玩家基础属性计算 ----------
  // 计算玩家的全部战斗属性（攻击/防御/命中/闪避/暴击/生命/内力等）
  // 分为4个阶段：①武学永久属性 → ②基础数值 → ③装备/词条/宝石 → ④流派/内功/轻功/套装加成
getPlayerBaseStats(player) {
    // ========== 阶段1：计算所有武学提供的永久属性奖励（臂力/定力/根骨/身法） ==========
    const effectiveAttr = {
        str: player.attributes?.str || 10,
        agi: player.attributes?.agi || 10,
        vit: player.attributes?.vit || 10,
        foc: player.attributes?.foc || 10
    };

    // 获取当前装备的进阶武学ID列表
    const equippedIds = [
      player.activeSkills?.fist,
      player.activeSkills?.weapon,
      player.activeSkills?.weapon2,
      player.activeSkills?.lightfoot,
      player.activeSkills?.internal,
      player.activeSkills?.internal2
    ].filter(id => id);

    (player.skills || []).forEach(skill => {
        const skillData = GameData.skills.find(sd => sd.id === skill.id);
        if (!skillData) return;

        // 进阶武学（内功/轻功/外功）只有装备了才计算属性
        if (skillData.category !== 'basic') {
          if (!equippedIds.includes(skill.id)) return;
        }

        // 基础外功每10级额外奖励（只生效当前装备武器类型对应的那门）
        if (skillData.attrRewardPer10Lv && skillData.category === 'basic' && skillData.type !== 'internal' && skillData.type !== 'lightfoot') {
            // 获取当前装备的武器类型
            const activeWeaponType = player.activeSkills?.weapon
              ? (GameData.skills.find(s => s.id === player.activeSkills.weapon) || {}).type
              : (player.activeSkills?.fist ? 'fist' : null);
            // 只有匹配的基础外功才生效
            if (skillData.type === activeWeaponType) {
                const levelTier = Math.floor(skill.level / 10);
                for (const [attr, val] of Object.entries(skillData.attrRewardPer10Lv)) {
                    effectiveAttr[attr] = (effectiveAttr[attr] || 0) + val * levelTier;
                }
            }
        }

        // 内功/轻功的固定属性奖励（学会后永久生效）
        if (skillData.attrReward) {
            for (const [attr, val] of Object.entries(skillData.attrReward)) {
                if (attr === 'str' || attr === 'agi' || attr === 'vit' || attr === 'foc') {
                    effectiveAttr[attr] = (effectiveAttr[attr] || 0) + val;
                }
            }
        }
    });

    // ========== 2. 原有基础武学等级加成（和 effectiveAttr 叠加） =========
    const getSkillLv = (id) => player.skills.find(s => s.id === id)?.level || 1;
    const basicFist = getSkillLv('basic_fist');
    const basicSword = getSkillLv('basic_sword');
    const basicBlade = getSkillLv('basic_blade');
    const basicStaff = getSkillLv('basic_staff');
    const basicDart = getSkillLv('basic_dart');
    const basicInternal = getSkillLv('basic_internal');
    const basicLightfoot = getSkillLv('basic_lightfoot');
    const literacy = getSkillLv('literacy');

    const weaponSkills = [basicFist, basicSword, basicBlade, basicStaff, basicDart];
    const bonusStr = Math.floor(weaponSkills.reduce((sum, lv) => sum + Math.floor(lv / 10), 0));
    const bonusAgi = Math.floor(basicLightfoot / 10);
    const bonusVit = Math.floor(basicInternal / 10);
    const bonusInt = Math.floor(literacy / 10);

    // 提前扫描装备宝石+词条：基础属性（str/foc/vit/agi）必须在 effectiveStr 计算前累加
    for (const eq of Object.values(player.equipment || {})) {
      if (!eq || typeof eq !== 'object') continue;
      // 宝石
      const gems = eq.gems || [];
      for (const gem of gems) {
        const gemDef = GameData.gemPool && GameData.gemPool.find(function(g) { return g.id === gem.id; });
        if (!gemDef) continue;
        const val = gem.value || 0;
        if (gemDef.stat === 'str') effectiveAttr.str += val;
        else if (gemDef.stat === 'foc') effectiveAttr.foc += val;
        else if (gemDef.stat === 'vit') effectiveAttr.vit += val;
        else if (gemDef.stat === 'agi') effectiveAttr.agi += val;
      }
      // 词条（固定值类：臂力/身法/根骨/定力）
      const affixes = eq.affixes || [];
      for (const affix of affixes) {
        var affixDef2 = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(function(a) { return a.id === affix.id; }) : null;
        if (!affixDef2 || affixDef2.type !== 'fixed') continue;
        var val2 = affix.value || 0;
        if (affixDef2.stat === 'str') effectiveAttr.str += val2;
        else if (affixDef2.stat === 'foc') effectiveAttr.foc += val2;
        else if (affixDef2.stat === 'vit') effectiveAttr.vit += val2;
        else if (affixDef2.stat === 'agi') effectiveAttr.agi += val2;
      }
    }

    const effectiveStr = effectiveAttr.str + bonusStr;
    const effectiveAgi = effectiveAttr.agi + bonusAgi;
    const effectiveVit = effectiveAttr.vit + bonusVit;
    const effectiveInt = player.comprehension || 10;

    const internalSkillId = player.activeSkills?.internal;
    const internalSkillData = internalSkillId ? player.skills.find(s => s.id === internalSkillId) : null;
    const internalLevel = internalSkillData?.level || 0;

    const activeSkillId = player.activeSkills?.weapon || player.activeSkills?.fist;
    const activeSkillData = activeSkillId ? GameData.skills.find(s => s.id === activeSkillId) : null;
    const activeSkillLevel = activeSkillId ? getSkillLv(activeSkillId) : 0;

    const extraHitByBasic = (basicSword * 0.2) + (basicDart * 0.3);
    const extraCritByBasic = basicBlade * 0.1;
    const extraDefByBasic = basicStaff * 0.2;
    const extraDodgeByBasic = basicDart * 0.2;

    let baseComboRate = 0;

var basicPassiveBonus = { hitRate: 0, attackPercent: 0, critRate: 0, damagePercent: 0, dodgeRate: 0 };

    const statusEffects = this.getStatusEffectStats(player);
    let totalHpFixed = 0;
    let totalMpFixed = 0;
    let totalAttackFixed = 0;
    let totalDefenseFixed = 0;
    let equipHpFixed = 0, equipMpFixed = 0;
    let equipAttackFixed = 0, equipDefenseFixed = 0;
    let equipHitFixed = 0, equipDodgeFixed = 0;
    let masteryHit = 0, masteryDodge = 0, masteryCrit = 0, masteryCritDmg = 0;
    let totalPierce = 0;  // B7：穿甲

    const equipment = player.equipment || {};

    // 称号加成
    if (player.activeTitle) {
      const title = GameData.titles.find(t => t.id === player.activeTitle);
      if (title?.effects) {
        if (title.effects.hp) equipHpFixed += title.effects.hp;
        if (title.effects.attack) equipAttackFixed += title.effects.attack;
        if (title.effects.defense) equipDefenseFixed += title.effects.defense;
        if (title.effects.allStat) {
          equipAttackFixed += title.effects.allStat;
          equipDefenseFixed += title.effects.allStat;
          equipHpFixed += title.effects.allStat;
        }
        if (title.effects.lifesteal) masteryCrit = (masteryCrit || 0) + title.effects.lifesteal;
        if (title.effects.critDamage) masteryCritDmg += title.effects.critDamage;
        if (title.effects.dodge) equipDodgeFixed += title.effects.dodge;
      }
    }

    const setEffects = this.getSetEffects(player);

    let jianghuBonusPercent = 0;
    if (!player.sect) {
      const jianghuStacks = Math.min(20, player.jianghuStacks || 0);
      jianghuBonusPercent = jianghuStacks * 0.5;
    }

    const meridians = player.meridians || { ren: 0, du: 0, chong: 0, dai: 0 };
    const renPercent = meridians.ren * 1;
    const duPercent = meridians.du * 1;
    const chongDefPercent = meridians.chong * 3;
    const chongHpMpPercent = meridians.chong * 2;

    let skillAttackBonus = 0;
    if (activeSkillData && activeSkillData.attackPerLevel) {
      skillAttackBonus = Math.floor(activeSkillData.attackPerLevel * activeSkillLevel);
    }

    // 为 BalanceData 传入有效的属性
    const playerWithEffectiveAttr = { ...player, attributes: effectiveAttr };
    const baseMaxHp = BalanceData.calcMaxHp(playerWithEffectiveAttr);
    const baseMaxMp = BalanceData.calcMaxMp(playerWithEffectiveAttr);
    const baseAttack = BalanceData.calcAttack(playerWithEffectiveAttr);
    const baseDefense = BalanceData.calcDefense(playerWithEffectiveAttr);

    const agiHitValue = BalanceData.attrValues.agi.hitRate;
    const baseHit = 65 + effectiveAgi * agiHitValue + (effectiveInt || 10) * 0.2 + basicLightfoot / 25 + extraHitByBasic;

    const agiDodgeValue = BalanceData.attrValues.agi.dodgeRate;
    const baseDodge = 8 + effectiveAgi * agiDodgeValue + basicLightfoot / 30 + extraDodgeByBasic;

    let equipAttackPercent = 0, equipDefensePercent = 0;
    let equipHpPercent = 0, equipMpPercent = 0;

    // ========== 阶段3：遍历装备槽位，累加词条/宝石/强化属性 ==========
    for (const eq of Object.values(equipment)) {
      if (!eq || typeof eq !== 'object') continue;

      // 3a. 装备词条（百分比类）
      const affixes = eq.affixes || [];
      for (const affix of affixes) {
        const affixDef = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(a => a.id === affix.id) : null;
        if (!affixDef || affixDef.type !== 'percent') continue;
        const val = affix.value;
        if (affixDef.stat === 'attack') equipAttackPercent += val;
        else if (affixDef.stat === 'defense') equipDefensePercent += val;
        else if (affixDef.stat === 'hp') equipHpPercent += val;
        else if (affixDef.stat === 'mp') equipMpPercent += val;
      }

      const gems = eq.gems || [];
      for (const gem of gems) {
        const gemDef = GameData.gemPool && GameData.gemPool.find(g => g.id === gem.id);
        if (!gemDef) continue;
        const val = gem.value || 0;
        if (gemDef.stat === 'attack') equipAttackFixed += val;
        else if (gemDef.stat === 'defense') equipDefenseFixed += val;
        else if (gemDef.stat === 'hp') equipHpFixed += val;
        else if (gemDef.stat === 'mp') equipMpFixed += val;
        else if (gemDef.stat === 'hitRate') equipHitFixed += val;
        else if (gemDef.stat === 'dodgeRate') equipDodgeFixed += val;
        else if (gemDef.stat === 'critRate') masteryCrit += val;
        else if (gemDef.stat === 'critDamage') masteryCritDmg += val;
        else if (gemDef.stat === 'pierce') totalPierce += val;
      }

      // 3c. 装备基础属性（修复E1：红装基础数值必须生效）
      var ed = eq._equipData || eq.data || eq;
      // 品质优先取 wrapper 层（强化后更新），回退到 data 层（兼容旧数据）
      var effQuality = eq.quality || ed.quality || 'white';
      if (ed && ed.type) {
        // F01：特殊属性映射（覆盖全部16种special，修复前仅3种生效）
        var specVal = ed.baseSpecial || 0;
        var sp = ed.special || '';
        switch (sp) {
          case 'pierce': totalPierce += specVal * 100; break;
          case 'comboRate': baseComboRate = (baseComboRate || 0) + specVal * 100; break;
          case 'counterRate': if (setEffects) setEffects.counterRate = (setEffects.counterRate || 0) + specVal * 100; break;
          case 'critRate': masteryCrit += specVal * 100; break;
          case 'critDamage': masteryCritDmg += specVal * 100; break;
          case 'freezeRate': if (setEffects) setEffects.freezeRate = (setEffects.freezeRate || 0) + specVal * 100; break;
          case 'lifesteal': if (setEffects) setEffects.lifesteal = (setEffects.lifesteal || 0) + specVal * 100; break;
          case 'dodgeRate': equipDodgeFixed += specVal * 100; break;
          case 'reflectRate': if (setEffects) setEffects.reflectRate = (setEffects.reflectRate || 0) + specVal * 100; break;
          case 'regen': if (setEffects) setEffects.regen = (setEffects.regen || 0) + specVal; break;
          case 'regenMp': if (setEffects) setEffects.regenMp = (setEffects.regenMp || 0) + specVal; break;
          case 'damageReduction': if (setEffects) setEffects.damageReduction = (setEffects.damageReduction || 0) + specVal * 100; break;
          case 'trueDamage': if (setEffects) setEffects.trueDamage = (setEffects.trueDamage || 0) + specVal; break;
          case 'bleed': if (setEffects) setEffects.bleed = (setEffects.bleed || 0) + specVal * 100; break;
          case 'defenseRate': equipDefensePercent += specVal * 100; break;
          case 'blockRate': if (setEffects) setEffects.blockRate = (setEffects.blockRate || 0) + specVal * 100; break;
        }
        if (ed.type === 'weapon') {
          equipAttackFixed += (ed.baseAttack || 0);
          equipAttackPercent += ((ed.baseDmgBonus || 0) * 100);
        } else if (ed.type === 'armor') {
          equipHpFixed += (ed.baseHp || 0);
          equipDefenseFixed += (ed.baseDefense || 0);
        } else if (ed.type === 'pants') {
          equipMpFixed += (ed.baseMp || 0);
          equipDefenseFixed += (ed.baseDefense || 0);
        } else if (ed.type === 'necklace') {
          equipAttackFixed += (ed.baseAttack || 0);
          equipAttackPercent += ((ed.baseDmgBonus || 0) * 100);
          equipHitFixed += ((ed.baseHitRate || 0) * 100);
        } else if (ed.type === 'ring') {
          masteryCrit += ((ed.baseCritRate || 0) * 100);
          masteryCritDmg += ((ed.baseCritDamage || 0) * 100);
        } else if (ed.type === 'shoes') {
          equipDefenseFixed += (ed.baseDefense || 0);
          equipDodgeFixed += ((ed.baseDodgeRate || 0) * 100);
        }
      }
    }

    // ========== 阶段3收尾：将装备累加的固定值汇入总计变量 ==========
    totalAttackFixed += equipAttackFixed;
    totalDefenseFixed += equipDefenseFixed;
    totalHpFixed += equipHpFixed;
    totalMpFixed += equipMpFixed;

    let blessingAttackPercent = 0, blessingDefensePercent = 0;
    if (player.langhuanBlessing?.level > 0) {
      blessingAttackPercent = player.langhuanBlessing.level * 3;
      blessingDefensePercent = player.langhuanBlessing.level * 3;
    }

    let taibaiSwordBonusPercent = 0;
    if (internalSkillId === 'taibai_internal') {
      const taibaiData = GameData.skills.find(s => s.id === 'taibai_internal');
      if (taibaiData?.swordDamagePerLevel && activeSkillData?.type === 'sword') {
        taibaiSwordBonusPercent = internalSkillData.level * taibaiData.swordDamagePerLevel;
      }
    }

    let yunvMaleAtkPercent = 0, yunvMaleDefPercent = 0;
    if (internalSkillId === 'yunv_internal') {
      const yunvData = GameData.skills.find(s => s.id === 'yunv_internal');
      if (yunvData?.maleAttackBonus) {
        yunvMaleAtkPercent = internalSkillData.level * yunvData.maleAttackBonus;
      }
      if (yunvData?.maleDefenseBonus) {
        yunvMaleDefPercent = internalSkillData.level * yunvData.maleDefenseBonus;
      }
    }

    const isFist = (player.activeSkills?.fist != null && player.activeSkills?.weapon == null);
    const weaponDamagePercent = isFist ? duPercent : renPercent;

    const totalAttackPercent = equipAttackPercent + weaponDamagePercent + jianghuBonusPercent
      + setEffects.attackPercent + (setEffects.allStat || 0) + blessingAttackPercent
      + taibaiSwordBonusPercent + yunvMaleAtkPercent;
    const totalDefensePercent = equipDefensePercent + chongDefPercent + (setEffects.defensePercent || 0)
      + (statusEffects.defensePercent || 0) + (setEffects.allStat || 0) + blessingDefensePercent + yunvMaleDefPercent;
    const totalHpPercent = equipHpPercent + chongHpMpPercent + (statusEffects.hpPercent || 0);
    const totalMpPercent = equipMpPercent + chongHpMpPercent + (statusEffects.mpPercent || 0);

    var activeWeaponType = null;
    if (player.activeSkills && player.activeSkills.weapon) {
      var weaponSkillData = GameData.skills.find(function(s) { return s.id === player.activeSkills.weapon; });
      if (weaponSkillData) activeWeaponType = weaponSkillData.type;
    } else if (player.activeSkills && player.activeSkills.fist) {
      activeWeaponType = 'fist';
    }
    if (activeWeaponType) {
      var basicMap = { sword: 'basic_sword', blade: 'basic_blade', fist: 'basic_fist', staff: 'basic_staff', spear: 'basic_spear', dart: 'basic_dart' };
      var basicId = basicMap[activeWeaponType];
      if (basicId) {
        var basicSkill = player.skills.find(function(s) { return s.id === basicId; });
        if (basicSkill) {
          var basicSkillData = GameData.skills.find(function(s) { return s.id === basicId; });
          if (basicSkillData && basicSkillData.milestones) {
            basicSkillData.milestones.forEach(function(ms) {
              if (basicSkill.level >= ms.level) {
                var passiveData = SkillsBasic.passives && SkillsBasic.passives[ms.unlock];
                if (passiveData && passiveData.effect) {
                  var eff = passiveData.effect;
                  if (eff.hitRate) basicPassiveBonus.hitRate += eff.hitRate;
                  if (eff.attackPercent) basicPassiveBonus.attackPercent += eff.attackPercent;
                  if (eff.critRate) basicPassiveBonus.critRate += eff.critRate;
                  if (eff.damagePercent) basicPassiveBonus.damagePercent += eff.damagePercent;
                }
              }
            });
          }
        }
      }
      var basicLightfootSkill = player.skills.find(function(s) { return s.id === 'basic_lightfoot'; });
      if (basicLightfootSkill) {
        var lfData = GameData.skills.find(function(s) { return s.id === 'basic_lightfoot'; });
        if (lfData && lfData.milestones) {
          lfData.milestones.forEach(function(ms) {
            if (basicLightfootSkill.level >= ms.level) {
              var passiveData = SkillsBasic.passives && SkillsBasic.passives[ms.unlock];
              if (passiveData && passiveData.effect) {
                var eff = passiveData.effect;
                if (eff.dodgeRate) basicPassiveBonus.dodgeRate += eff.dodgeRate;
              }
            }
          });
        }
      }
    }

    const finalAttack = Math.floor((baseAttack + totalAttackFixed) * (1 + (totalAttackPercent + basicPassiveBonus.attackPercent + basicPassiveBonus.damagePercent) / 100));
    const finalDefense = Math.floor((baseDefense + totalDefenseFixed + extraDefByBasic) * (1 + totalDefensePercent / 100));
    const finalHit = Math.min(90, baseHit + equipHitFixed + (statusEffects.hitFixed || 0) + (setEffects.allStat || 0) * 0.5 + masteryHit + basicPassiveBonus.hitRate);

    let absoluteDodgeRate = 0;
    if (player.activeSkills?.lightfoot === 'lingbo_lightfoot') {
      const lingboSkill = player.skills.find(s => s.id === 'lingbo_lightfoot');
      const lingboData = GameData.skills.find(s => s.id === 'lingbo_lightfoot');
      if (lingboSkill && lingboData?.absoluteDodgePerLevel) {
        absoluteDodgeRate = lingboSkill.level * lingboData.absoluteDodgePerLevel;
      }
    }

    const finalDodge = Math.min(80, baseDodge + equipDodgeFixed + (statusEffects.dodgeFixed || 0) + (setEffects.dodgePercent || 0) + (setEffects.allStat || 0) * 0.5 + masteryDodge + basicPassiveBonus.dodgeRate);
    const finalCritRate = 5 + (statusEffects.critRate || 0) + (setEffects.allStat || 0) * 0.2 + extraCritByBasic + masteryCrit + basicPassiveBonus.critRate;
    const finalCritDamage = 1.5 + (statusEffects.critDamage || 0) / 100 + masteryCritDmg / 100;

    const internalId = player.activeSkills ? player.activeSkills.internal : null;
    const lightfootId = player.activeSkills ? player.activeSkills.lightfoot : null;
    const processPassive = function(skillId) {
      if (!skillId) return {};
      const data = GameData.skills.find(function(s) { return s.id === skillId; });
      const playerSkill = player.skills.find(function(s) { return s.id === skillId; });
      if (!data || !playerSkill) return {};
      return data.passiveBonus || {};
    };
    const internalPassive = processPassive(internalId);
    const lightfootPassive = processPassive(lightfootId);
    if (internalPassive.comboRate) baseComboRate = (baseComboRate || 0) + internalPassive.comboRate;
    if (internalPassive.critRate) masteryCrit += internalPassive.critRate;
    if (internalPassive.critDamage) masteryCritDmg += internalPassive.critDamage;
    if (lightfootPassive.dodgeRate) baseDodge += lightfootPassive.dodgeRate;
    if (lightfootPassive.comboRate) baseComboRate = (baseComboRate || 0) + lightfootPassive.comboRate;

    const finalMaxHp = Math.floor((baseMaxHp + totalHpFixed) * (1 + totalHpPercent / 100));
    const finalMaxMp = Math.floor((baseMaxMp + totalMpFixed) * (1 + totalMpPercent / 100));

    // 用于角色面板显示的属性加成（含宝石 + 内功 + 轻功）
    var internalAttrBonus = { str: 0, agi: 0, vit: 0, foc: 0 };
    // 宝石 + 词条贡献（从已穿装备汇总，用于角色面板显示）
    for (const eq2 of Object.values(player.equipment || {})) {
      if (!eq2 || typeof eq2 !== 'object') continue;
      // 宝石
      const gems2 = eq2.gems || [];
      for (const gem2 of gems2) {
        const gemDef2 = GameData.gemPool && GameData.gemPool.find(function(g) { return g.id === gem2.id; });
        if (!gemDef2) continue;
        const val2 = gem2.value || 0;
        if (gemDef2.stat === 'str') internalAttrBonus.str += val2;
        else if (gemDef2.stat === 'foc') internalAttrBonus.foc += val2;
        else if (gemDef2.stat === 'vit') internalAttrBonus.vit += val2;
        else if (gemDef2.stat === 'agi') internalAttrBonus.agi += val2;
      }
      // 词条（固定值类）
      const affixes2 = eq2.affixes || [];
      for (const affix2 of affixes2) {
        var affDef2 = GameData.affixPool ? Object.values(GameData.affixPool).flat().find(function(a) { return a.id === affix2.id; }) : null;
        if (!affDef2 || affDef2.type !== 'fixed') continue;
        var val3 = affix2.value || 0;
        if (affDef2.stat === 'str') internalAttrBonus.str += val3;
        else if (affDef2.stat === 'foc') internalAttrBonus.foc += val3;
        else if (affDef2.stat === 'vit') internalAttrBonus.vit += val3;
        else if (affDef2.stat === 'agi') internalAttrBonus.agi += val3;
      }
    }
    if (internalId) {
      var internalSkillObj = GameData.skills.find(function(s) { return s.id === internalId; });
      if (internalSkillObj && internalSkillObj.attrReward) {
        var ar = internalSkillObj.attrReward;
        if (ar.str) internalAttrBonus.str += ar.str;
        if (ar.agi) internalAttrBonus.agi += ar.agi;
        if (ar.vit) internalAttrBonus.vit += ar.vit;
        if (ar.foc) internalAttrBonus.foc += ar.foc;
      }
    }
    if (lightfootId) {
      var lfSkillData = GameData.skills.find(function(s) { return s.id === lightfootId; });
      if (lfSkillData && lfSkillData.attrReward) {
        var ar2 = lfSkillData.attrReward;
        if (ar2.str) internalAttrBonus.str += ar2.str;
        if (ar2.agi) internalAttrBonus.agi += ar2.agi;
        if (ar2.vit) internalAttrBonus.vit += ar2.vit;
        if (ar2.foc) internalAttrBonus.foc += ar2.foc;
      }
    }

    // 基础武学每10级 + 已装备进阶武学属性（与 effectiveAttr 对齐，用于角色面板显示）
    var activeWeaponType = player.activeSkills?.weapon
      ? (GameData.skills.find(function(s) { return s.id === player.activeSkills.weapon; }) || {}).type
      : (player.activeSkills?.fist ? 'fist' : null);
    (player.skills || []).forEach(function(sk) {
      var skData = GameData.skills.find(function(sd) { return sd.id === sk.id; });
      if (!skData) return;
      if (skData.attrRewardPer10Lv && skData.category === 'basic' && skData.type === activeWeaponType) {
        var lvTier = Math.floor(sk.level / 10);
        for (var ak in skData.attrRewardPer10Lv) {
          var v = skData.attrRewardPer10Lv[ak] * lvTier;
          if (ak === 'str') internalAttrBonus.str += v;
          else if (ak === 'agi') internalAttrBonus.agi += v;
          else if (ak === 'vit') internalAttrBonus.vit += v;
        }
      }
      if (skData.attrReward && equippedIds.indexOf(sk.id) !== -1) {
        var ar3 = skData.attrReward;
        if (ar3.str) internalAttrBonus.str += ar3.str;
        if (ar3.agi) internalAttrBonus.agi += ar3.agi;
        if (ar3.vit) internalAttrBonus.vit += ar3.vit;
        if (ar3.foc) internalAttrBonus.foc += ar3.foc;
      }
    });

    // ========== 阶段4：组装最终属性对象（基础 + 装备 + 流派 + 内功 + 轻功 + 套装 + 经脉） ==========
    return {
      comboRate: baseComboRate,
      maxHp: finalMaxHp,
      maxMp: finalMaxMp,
      attack: finalAttack,
      defense: finalDefense,
      hitRate: finalHit,
      dodgeRate: finalDodge,
      critRate: finalCritRate,
      critDamage: finalCritDamage,
      penetration: totalPierce,
      trueDamage: setEffects.trueDamage || 0,
      damageReduction: setEffects.damageReduction || 0,
      absoluteDodgeRate: absoluteDodgeRate,
      setEffects: setEffects,
      internalAttrBonus: internalAttrBonus
    };
  },

  applyMasteryLuck(player) {
    let luckBonus = 0;
    (player.skills || []).forEach(skill => {
      const mastery = MasteryData[skill.id];
      if (!mastery) return;
      if (skill.level >= 500 && mastery.r?.luck) luckBonus += mastery.r.luck;
      else if (skill.level >= 300 && mastery.d?.luck) luckBonus += mastery.d.luck;
      else if (skill.level >= 100 && mastery.s?.luck) luckBonus += mastery.s.luck;
    });
    player.fortune = Math.min(100, (player.fortune || 10) + luckBonus);
  },



  // 稀有采集概率
  calcRareGatherChance(baseProb, playerLuck) {
    const effectiveLuck = Math.min(playerLuck, 63);
    return Math.min(baseProb * (1 + effectiveLuck * 0.005), 50);
  },

  // 吸血上限
  // 吸血上限
  getLifestealLimit(unit) {
    const maxHp = unit.maxHp || 100;
    return {
      perHit: Math.floor(maxHp * 0.08),
      perTurn: Math.floor(maxHp * 0.20)
    };
  }, 

  // ---------- 新增函数 ----------
  getSkillStage(level) {
    const stages = [
      { min: 1, max: 99, name: "入门菜鸟" },
      { min: 100, max: 299, name: "融会贯通" },
      { min: 300, max: 499, name: "炉火纯青" },
      { min: 500, max: 500, name: "绝世风采" }
    ];
    for (let i = stages.length - 1; i >= 0; i--) {
      if (level >= stages[i].min) return stages[i];
    }
    return stages[0];
  },

  getBestSkillInfo(player) {
    const skills = player.skills || [];
    if (skills.length === 0) return { name: "无", level: 0, stageName: "" };
    
    // 优先使用基础内功等级
    const internalSkill = skills.find(s => s.id === 'basic_internal');
    const best = internalSkill || skills[0];
    
    const skillData = GameData.skills.find(sd => sd.id === best.id);
    const stage = this.getSkillStage(best.level);
    
    return {
      name: skillData ? skillData.name : best.id,
      level: best.level,
      stageName: stage.name
    };
  },

  // 计算玩家所有特殊属性（暴击/连击/吸血/穿甲/真伤/反击/冰控/回复等12项）
  // 来源：①装备词条 ②武学styleGrowth ③milestone效果 ④宝石特殊属性
  getPlayerSpecialStats(player) {
    const stats = {};
    const specialKeys = [
      "critRate","critDamage","comboRate","lifesteal","bleed",
      "pierce","trueDamage","counterRate","reflectRate",
      "freezeRate","regenHp","regenMp"
    ];
    for (const key of specialKeys) stats[key] = 0;
    
    stats.critRate = 5;
    stats.critDamage = 150;
    
    const eq = player.equipment || {};
    const slots = [eq.weapon, eq.armor, eq.pants, eq.necklace, eq.ring, eq.shoes];
    for (const slot of slots) {
      if (!slot || typeof slot !== "object") continue;
      const affixes = slot.affixes || [];
      for (const affix of affixes) {
        if (stats.hasOwnProperty(affix.stat)) stats[affix.stat] += affix.value;
      }
    }
    
    const activeIds = [
      player.activeSkills.fist,
      player.activeSkills.weapon,
      player.activeSkills.lightfoot,
      player.activeSkills.internal
    ].filter(function(id) { return id; });
    
    for (let i = 0; i < activeIds.length; i++) {
      const sid = activeIds[i];
      const sd = GameData.skills.find(function(s) { return s.id === sid; });
      const ps = player.skills.find(function(s) { return s.id === sid; });
      if (!sd || !ps || !sd.styleGrowth) continue;
      
      const growthKeys = Object.keys(sd.styleGrowth);
      for (let j = 0; j < growthKeys.length; j++) {
        const stat = growthKeys[j];
        const perLv = sd.styleGrowth[stat];
        if (stats.hasOwnProperty(stat)) stats[stat] += perLv * ps.level;
      }
      
      if (sd.milestones) {
        for (let k = 0; k < sd.milestones.length; k++) {
          const ms = sd.milestones[k];
          if (ps.level >= ms.level && ms.effects) {
            const effectKeys = Object.keys(ms.effects);
            for (let m = 0; m < effectKeys.length; m++) {
              const stat = effectKeys[m];
              if (stats.hasOwnProperty(stat)) stats[stat] += ms.effects[stat];
            }
          }
        }
      }
    }

  // 汇总镶嵌宝石的特殊属性（仅统计面板显示的特殊属性）
  const allEquipSlots = [
    player.equipment && player.equipment.weapon,
    player.equipment && player.equipment.armor,
    player.equipment && player.equipment.pants,
    player.equipment && player.equipment.necklace,
    player.equipment && player.equipment.ring,
    player.equipment && player.equipment.shoes
  ];
  const specialStatsList = (typeof CoreData !== 'undefined' && CoreData.SPECIAL_STATS) ? CoreData.SPECIAL_STATS : [];
  for (let i = 0; i < allEquipSlots.length; i++) {
    const eq = allEquipSlots[i];
    if (!eq || !eq.gems) continue;
    for (let j = 0; j < eq.gems.length; j++) {
      const gem = eq.gems[j];
      const gemDef = GameData.gemPool && GameData.gemPool.find(function(g) { return g.id === gem.id; });
      if (!gemDef) continue;
      const statName = gemDef.stat;
      const val = gem.value || 0;
      // 只累加特殊属性列表中的属性，避免基础属性污染
      if (specialStatsList.includes(statName) && typeof stats[statName] === 'number') {
        stats[statName] += val;
      }
    }
  }
    
    return stats;
  },

  // 临时装备生成：返回装备模板（无词条）
  generateRandomEquip(quality, level) {
    const equips = GameData.equipmentBase ? GameData.equipmentBase.filter(e => e.quality === quality) : [];
    if (equips.length === 0) return null;
    const template = equips[Math.floor(Math.random() * equips.length)];
    return { ...template, id: template.id + '_' + Date.now(), baseId: template.id };
  },

  // 装备词条生成
// 为装备生成随机词条列表（不重复，数量由 count 参数控制，留空则生成1条）
generateEquipmentAffixes(equipBaseId, equipType, existingAffixes, count) {
  count = count || 1;
  const affixes = [];
  const pool = CoreData.affixPool;
  if (!pool) return affixes;
  // S02：自动推断 equipType（如果未传或为undefined，从装备模板中获取）
  if (!equipType) {
    var template = ItemsData.equipmentTemplates.find(function(e) { return e.id === equipBaseId; });
    if (template) equipType = template.type;
  }
  const allAffixes = [].concat(pool.attributes || [], pool.percent || [], pool.special || []);
  const allowed = allAffixes.filter(a => (a.slots || []).includes(equipType));
  if (allowed.length === 0) return affixes;
  var existingIds = (existingAffixes || []).map(function(a) { return a.id; });
  var available = allowed.filter(function(a) { return !existingIds.includes(a.id); });
  for (var i = 0; i < count; i++) {
    if (available.length === 0) break;
    var candidate = this.randomPick(available);
    var valueRange = candidate.valueRange || [1, 5];
    var value = this.randomInt(valueRange[0], valueRange[1]);
    affixes.push({ id: candidate.id, name: candidate.name, value: value, stat: candidate.stat, type: candidate.type });
    // 从可用池中移除已选中的，避免重复词条
    existingIds.push(candidate.id);
    available = available.filter(function(a) { return a.id !== candidate.id; });
  }
  return affixes;
},

  // 用来替代 player.level 估算玩家战力
getPlayerPowerLevel(player) {
    const skills = player.skills || [];
    if (skills.length === 0) return 1;
    let total = 0;
    for (let i = 0; i < skills.length; i++) {
      const id = skills[i].id;
      // 只统计装备中的武学，避免全武学叠加
      const equippedIds = [
        player.activeSkills?.fist,
        player.activeSkills?.weapon,
        player.activeSkills?.weapon2,
        player.activeSkills?.lightfoot,
        player.activeSkills?.internal,
        player.activeSkills?.internal2
      ].filter(Boolean);
      if (equippedIds.includes(id)) {
        if (id === 'basic_internal' || id === 'basic_lightfoot') {
          total += skills[i].level * 0.2;
        } else {
          total += skills[i].level;
        }
      }
    }
    // 限制最大值
    var maxLvl2 = (CoreData && CoreData.constants && CoreData.constants.maxLevel) || 500;
    return Math.min(maxLvl2, Math.max(1, Math.floor(total / 3)));
},
  // ---------- 新增：战斗奖励计算与等级接口 ----------
  getExpForLevel(level) {
    const maxLevel = (CoreData && CoreData.constants && CoreData.constants.maxLevel) || 500;
    const clamped = Math.min(Math.max(level || 1, 1), maxLevel);
    if (clamped <= 1) return 0;
    return Math.floor(20 * (clamped - 1) * clamped);
  },

  getLevelFromExp(exp) {
    const maxLevel = (CoreData && CoreData.constants && CoreData.constants.maxLevel) || 500;
    const totalExp = Math.max(0, exp || 0);
    let current = 1;
    while (current < maxLevel && totalExp >= this.getExpForLevel(current + 1)) {
      current += 1;
    }
    return current;
  },

  checkLevelUp(player) {
    // 核心机制：等级完全以内功等级为准，exp只是累积数值不再决定等级
    // 此函数保留用于任务/事件的里程碑检查，不再修改 player.level
    if (!player) return player;
    player.exp = Math.max(0, player.exp || 0);

    // ========== 等级里程碑系统（基于exp记录修行进度） ==========
    if (CoreData && CoreData.levelMilestones) {
      player.achievedMilestones = player.achievedMilestones || [];
      const expLevel = this.getLevelFromExp(player.exp);
      const milestones = player.levelMilestones || [50, 100, 150, 200, 250, 300, 350, 400, 450, 500];
      for (const milestone of milestones) {
        if (expLevel >= milestone && !player.achievedMilestones.includes(milestone)) {
          player.achievedMilestones.push(milestone);
          if (typeof ToastManager !== 'undefined') {
            const bossCount = (player.killedBosses || []).length;
            ToastManager.show(`⭐ 修行里程碑 Lv.${milestone}！击杀Boss ${bossCount}个，总击杀${player.totalKills}次！`);
          }
        }
      }
    }
    return player;
  },

  calcBattleSilver(level) {
    return Math.max(10, Math.floor(level * 5 + Math.random() * level * 3));
  },

calcBattlePotential(level) {
    // 基础值提高，50级以上额外倍率增长
    let base = Math.max(20, Math.floor(level * 4 + Math.random() * level * 2));
    if (level > 50) base = Math.floor(base * (1 + (level - 50) * 0.02));
    return base;
},

// 根据部位和品质获取属性阶梯值
getEquipValueByStage(type, quality, attrType) {
  const stages = {
    weapon: {
      white:  { attack: 20, dmgBonus: 0.017, special: 0.017 },
      green:  { attack: 40, dmgBonus: 0.033, special: 0.033 },
      blue:   { attack: 60, dmgBonus: 0.05, special: 0.05 },
      purple: { attack: 80, dmgBonus: 0.067, special: 0.067 },
      orange: { attack: 100, dmgBonus: 0.083, special: 0.083 },
      red:    { attack: 120, dmgBonus: 0.10, special: 0.10 }
    },
    armor: {
      white:  { hp: 53, def: 10, special: 0.01 },
      green:  { hp: 107, def: 20, special: 0.02 },
      blue:   { hp: 160, def: 30, special: 0.03 },
      purple: { hp: 213, def: 40, special: 0.04 },
      orange: { hp: 267, def: 50, special: 0.05 },
      red:    { hp: 320, def: 60, special: 0.06 }
    },
    pants: {
      white:  { mp: 27, def: 7, special: 0.01 },
      green:  { mp: 53, def: 13, special: 0.02 },
      blue:   { mp: 200, def: 47, special: 0.07 },
      purple: { mp: 275, def: 62, special: 0.10 },
      orange: { mp: 350, def: 78, special: 0.13 },
      red:    { mp: 420, def: 94, special: 0.15 }
    },
    necklace: {
      white:  { attack: 30, dmgBonus: 0.02, special: 0.01 },
      green:  { attack: 48, dmgBonus: 0.03, special: 0.02 },
      blue:   { attack: 75, dmgBonus: 0.05, special: 0.03 },
      purple: { attack: 100, dmgBonus: 0.07, special: 0.05 },
      orange: { attack: 125, dmgBonus: 0.09, special: 0.06 },
      red:    { attack: 150, dmgBonus: 0.10, special: 0.07 }
    },
    ring: {
      white:  { critRate: 0.005, critDmg: 0.033, special: 0.005 },
      green:  { critRate: 0.011, critDmg: 0.067, special: 0.011 },
      blue:   { critRate: 0.03, critDmg: 0.25, special: 0.03 },
      purple: { critRate: 0.05, critDmg: 0.32, special: 0.05 },
      orange: { critRate: 0.06, critDmg: 0.40, special: 0.06 },
      red:    { critRate: 0.075, critDmg: 0.50, special: 0.075 }
    },
    shoes: {
      white:  { def: 5, dodge: 0.02, special: 0.005 },
      green:  { def: 11, dodge: 0.04, special: 0.011 },
      blue:   { def: 38, dodge: 0.07, special: 0.04 },
      purple: { def: 55, dodge: 0.10, special: 0.06 },
      orange: { def: 68, dodge: 0.12, special: 0.08 },
      red:    { def: 80, dodge: 0.15, special: 0.10 }
    }
  };
  return stages[type]?.[quality]?.[attrType] || 0;
},

// 随机孔位
randomGemSlots(type) {
  if (type === 'weapon') return Math.random() < 0.4 ? 3 : 2;
  return Math.random() < 0.3 ? 3 : 2;
},

// 随机前缀
rollPrefix(equipType) {
  const weaponPrefixes = ['逸动','残损','浴血','噬血','锋锐'];
  const armorPrefixes = ['均衡','轻盈','浑厚'];
  const pool = (equipType === 'weapon' || equipType === 'necklace' || equipType === 'ring') 
    ? weaponPrefixes : armorPrefixes;
  const name = pool[Math.floor(Math.random() * pool.length)];
  const level = Math.ceil(Math.random() * 6); // 1~6档
  return { name, level };
},

// 生成唯一装备实例（带词条和随机属性）
generateEquipInstance(baseId) {
  const template = ItemsData.equipmentTemplates.find(e => e.id === baseId);
  if (!template) return null;
  
  const uniqueId = this.generateId();
  const instance = {
    id: uniqueId,
    baseId: baseId,
    name: template.name,
    type: template.type,
    subType: template.subType || null,
    quality: template.quality || 'white',
    enhanceLevel: 0,
    maxEnhance: 18,
    gems: [],
    affixes: [],
    prefix: this.rollPrefix(template.type),
    prefixLevel: 0,
    gemSlots: this.randomGemSlots(template.type),
    special: template.special,
    // 基础属性初始为0，强化时动态计算
    baseAttack: template.baseAttack || 5,
    baseDefense: template.baseDefense || 3,
    baseHp: template.baseHp || 20,
    baseMp: template.baseMp || 10,
    baseHitRate: template.baseHitRate || 0,
    baseDodgeRate: template.baseDodgeRate || 0,
    baseCritRate: template.baseCritRate || 0,
    baseCritDamage: template.baseCritDamage || 0,
    baseDmgBonus: template.baseDmgBonus || (template.type === 'weapon' ? 0.01 : 0),
    baseSpecial: template.baseSpecial || (template.special ? 0.01 : 0)
  };
  // 前缀档位独立随机
  instance.prefixLevel = Math.ceil(Math.random() * 6);
  return instance;
},

// 生成一个宝石实例（包含品质、数值和允许的部位）
generateGem(gemId, quality) {
  const gemData = GameData.gemPool.find(g => g.id === gemId);
  if (!gemData) return null;
  const qualityIndex = ['white','green','blue','purple','orange','red'].indexOf(quality);
  if (qualityIndex === -1) return null;
  const value = gemData.qualityValues[qualityIndex];
  return {
    id: gemId,
    count: 1,
    quality: quality,
    value: value,
    allowedSlots: gemData.allowedSlots,
    stat: gemData.stat
  };
},

// 同步玩家属性并裁剪气血内力
syncPlayerStats(player) {
  const newStats = this.getPlayerBaseStats(player);
  player.maxHp = newStats.maxHp;
  player.maxMp = newStats.maxMp;
  if (player.hp > player.maxHp) player.hp = player.maxHp;
  if (player.mp > player.maxMp) player.mp = player.maxMp;
},

// 统一同步入口：等级同步 + 属性同步（S-01 修复基础）
syncPlayerFull(player) {
  if (!player) return;
  Utils.syncLevelToInternal(player);
  Utils.syncPlayerStats(player);
},

  getSystemText(key, fallback) {
    const pool = GameData.textPools && GameData.textPools.system ? GameData.textPools.system : {};
    return pool[key] || fallback || key;
  },
};

window.Utils = Utils;