// ==================== 奇遇事件管理器 ====================
const EventManager = (function() {
  let engine = null;
  let ui = null;

  function init(engineInstance, uiInstance) {
    engine = engineInstance;
    ui = uiInstance;
  }

  function triggerEvent(mapData) {
    const player = engine.getState('player');
    const events = GameData.events || [];
    const available = events.filter(e => {
      if (e.type === 'sect' && e.sect !== player.sect) return false;
      if (e.map && e.map !== mapData.id) return false;

      if (e.time) {
        // 支持多种时间格式：'night'、'day'、具体时辰如'酉'、'戌'，或精确小时如'18'
        const now = new Date();
        const hour = now.getHours();
        let timeMatch = false;
        const times = Array.isArray(e.time) ? e.time : [e.time];
        for (const t of times) {
          if (t === 'night' && (hour >= 0 && hour < 6 || hour >= 18 && hour <= 23)) { timeMatch = true; break; }
          if (t === 'day' && (hour >= 6 && hour < 18)) { timeMatch = true; break; }
          // 地支时辰映射：子23-1, 丑1-3, 寅3-5, 卯5-7, 辰7-9, 巳9-11, 午11-13, 未13-15, 申15-17, 酉17-19, 戌19-21, 亥21-23
          const earthBranches = { '子':[23,1], '丑':[1,3], '寅':[3,5], '卯':[5,7], '辰':[7,9], '巳':[9,11], '午':[11,13], '未':[13,15], '申':[15,17], '酉':[17,19], '戌':[19,21], '亥':[21,23] };
          if (earthBranches[t]) {
            const [start, end] = earthBranches[t];
            if ((hour >= start && hour < end) || (t === '子' && (hour >= 23 || hour < 1))) { timeMatch = true; break; }
          }
          // 纯数字小时格式（如'18'表示18:00-18:59）
          if (/^\d+$/.test(t)) {
            const h = parseInt(t);
            if (hour === h) { timeMatch = true; break; }
          }
        }
        if (!timeMatch) return false;
      }

      return true;
    });
    if (available.length === 0) return false;

const fortune = player.fortune || 10;
const luckMultiplier = (10 + fortune * 0.3) / 10;

    const eventsWithWeight = available.map(e => ({
      event: e,
      weight: e.baseRate * luckMultiplier
    }));
    const totalWeight = eventsWithWeight.reduce((sum, item) => sum + item.weight, 0);

    let roll = Math.random() * totalWeight;
    let selected = null;
    for (const item of eventsWithWeight) {
      if (roll < item.weight) {
        selected = item.event;
        break;
      }
      roll -= item.weight;
    }
    if (!selected) return false;

    engine.addLog(`触发奇遇：${selected.name}`);
    showEventModal(selected);
    AchievementManager.checkLuckyAchievement(selected.baseRate / 100);
    return true;
  }

  function showEventModal(event) {
    let optionsHtml = '';
    event.options.forEach((opt, idx) => {
      optionsHtml += `<button class="btn event-option-btn" data-event-id="${event.id}" data-opt-idx="${idx}">${opt.text}</button>`;
    });

    const content = `
      <div style="line-height:1.8;">
        <p>${event.desc}</p>
      </div>
      <div class="modal-buttons" style="flex-wrap:wrap;">
        ${optionsHtml}
      </div>
    `;
    ModalManager.show(content, event.name);

    document.querySelectorAll('.event-option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const eventId = e.target.dataset.eventId;
        const optIdx = parseInt(e.target.dataset.optIdx);
        handleEventOption(eventId, optIdx);
      });
    });
  }

  function handleEventOption(eventId, optIdx) {
    const event = GameData.events.find(ev => ev.id === eventId);
    if (!event) return;
    const option = event.options[optIdx];
    const player = engine.getState('player');

    if (option.condition) {
      if (option.condition.silver && player.silver < option.condition.silver) {
        ToastManager.show('银两不足'); ModalManager.hide(); return;
      }
      if (option.condition.item) {
        const hasItem = player.inventory?.some(i => i.id === option.condition.item && i.count >= (option.condition.count || 1));
        if (!hasItem) { ToastManager.show('物品不足'); ModalManager.hide(); return; }
      }
      if (option.condition.intelligence && (player.comprehension || 10) < option.condition.intelligence) {
        ToastManager.show('悟性不足'); ModalManager.hide(); return;
      }
      if (option.condition.agility && (player.attributes.agi || 10) < option.condition.agility) {
        ToastManager.show('身法不足'); ModalManager.hide(); return;
      }
      if (option.condition.skill) {
        const skill = player.skills.find(s => s.id === option.condition.skill);
        if (!skill || skill.level < option.condition.minLevel) {
          ToastManager.show('武学等级不足'); ModalManager.hide(); return;
        }
      }
    }

    if (option.condition) {
      if (option.condition.item) {
        const item = player.inventory.find(i => i.id === option.condition.item);
        if (item) {
          item.count -= (option.condition.count || 1);
          if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== option.condition.item);
        }
      }
    }


    const action = option.action;
    let battleTriggered = false;

    if (action.type === 'costSilver') {
      player.silver -= action.value;
    } else if (action.type === 'costHpPercent') {
      player.hp = Math.max(1, player.hp - Math.floor(player.maxHp * action.value / 100));
    } else if (action.type === 'costItem') {
      const item = player.inventory.find(i => i.id === action.item);
      if (item) {
        item.count -= (action.count || 1);
        if (item.count <= 0) player.inventory = player.inventory.filter(i => i.id !== action.item);
      }
    } else if (action.type === 'reward') {
      action.items?.forEach(r => {
        if (r.id === 'silver') player.silver += r.count;
        else if (r.id === 'potential') player.potential += r.count;
        else {
          const itemData = GameData.items.find(it => it.id === r.id);
          const isEquip = itemData && window.Utils.isEquipType(itemData.type);
          if (isEquip) {
            for (let c = 0; c < (r.count || 1); c++) {
              const instance = window.Utils.generateEquipInstance(r.id);
              if (instance) {
                const affixes = window.Utils.generateEquipmentAffixes(r.id);
                const newItem = { id: instance.id, count: 1, _equipData: instance };
                if (affixes.length > 0) newItem.affixes = affixes;
                player.inventory.push(newItem);
              }
            }
          } else {
            const existing = player.inventory.find(i => i.id === r.id);
            if (existing) existing.count += r.count;
            else player.inventory.push({ id: r.id, count: r.count });
          }
        }
      });
      if (action.morality) {
        player.morality = (player.morality || 0) + action.morality;
      }
    } else if (action.type === 'skillExp') {
      action.skills.forEach(skillId => {
        const skill = player.skills.find(s => s.id === skillId);
        if (skill) {
          skill.exp += action.value;
          const requiredExp = 100 + skill.level * 2;
          while (skill.exp >= requiredExp) {
            skill.level += 1;
            skill.exp -= requiredExp;
          }
          engine.addLog(`${GameData.skills.find(sd => sd.id === skillId)?.name} 熟练度 +${action.value}`);
        }
      });
    } else if (action.type === 'skillLevelUp') {
      const upgradable = player.skills.filter(s => {
        const max = window.Utils.getSkillMaxLevel(player, s.id);
        return s.level < max;
      });
      if (upgradable.length > 0) {
        const skill = window.Utils.randomPick(upgradable);
        skill.level += 1;
        ToastManager.show(`${GameData.skills.find(sd => sd.id === skill.id)?.name} 等级 +1！`);
      }
    } else if (action.type === 'buff') {
      if (!player.buffs) player.buffs = [];
      player.buffs.push({
        id: action.buff,
        name: action.buff,
        duration: action.duration || 60,
        appliedAt: Date.now()
      });
      ToastManager.show(`获得临时增益效果！`);
    } else if (action.type === 'random') {
      const totalWeight = action.outcomes.reduce((sum, o) => sum + o.weight, 0);
      let roll = Math.random() * totalWeight;
      for (const outcome of action.outcomes) {
        if (roll < outcome.weight) {
          if (outcome.action.type === 'battle') {
            const enemy = BattleManager.createDynamicEnemy(outcome.action.enemy, player.level || 1);
            if (enemy) {
              ModalManager.hide();
              ui.showBattleModal(enemy);
              battleTriggered = true;
            }
          } else if (outcome.action.type === 'reward') {
            outcome.action.items?.forEach(r => {
              if (r.id === 'silver') player.silver += r.count;
              else if (r.id === 'potential') player.potential += r.count;
            else {
              const itemData = GameData.items.find(it => it.id === r.id);
              const isEquip = itemData && window.Utils.isEquipType(itemData.type);
              if (isEquip) {
                const instance = window.Utils.generateEquipInstance(r.id);
                if (instance) {
                  const affixes = window.Utils.generateEquipmentAffixes(r.id);
                  const newItem = { id: instance.id, count: 1, _equipData: instance };
                  if (affixes.length > 0) newItem.affixes = affixes;
                  player.inventory.push(newItem);
                }
              } else {
                const existing = player.inventory.find(i => i.id === r.id);
                if (existing) existing.count += r.count;
                else player.inventory.push({ id: r.id, count: r.count });
              }
            }
            });
            if (outcome.action.morality) {
              player.morality = (player.morality || 0) + outcome.action.morality;
            }
          }
          break;
        }
        roll -= outcome.weight;
      }
    } else if (action.type === 'battle') {
const enemy = BattleManager.createDynamicEnemy(action.enemy, Utils.getPlayerPowerLevel(player));
if (enemy) {
  ModalManager.hide();
  ui.showBattleModal(enemy);
}
    } else if (action.type === 'none' || action.type === 'close') {
      // 无事发生
    }

if (action.then) {
  const then = action.then;
  if (then.type === 'randomSkillLevelUp') {
    const upgradable = player.skills.filter(s => window.Utils.getSkillMaxLevel(player, s.id) > s.level);
    if (upgradable.length > 0) {
      const skill = window.Utils.randomPick(upgradable);
      skill.level += 1;
      ToastManager.show(`${GameData.skills.find(sd => sd.id === skill.id)?.name} 等级 +1！`);
    }
  } else if (then.type === 'reward') {
    then.items?.forEach(r => {
      // 同 action.type === 'reward' 的发放物品逻辑
      if (r.id === 'silver') player.silver += r.count;
      else if (r.id === 'potential') player.potential += r.count;
      else {
        const itemData = GameData.items.find(it => it.id === r.id);
        const isEquip = itemData && window.Utils.isEquipType(itemData.type);
        if (isEquip) {
          for (let c = 0; c < (r.count || 1); c++) {
            const instance = window.Utils.generateEquipInstance(r.id);
            if (instance) {
              const affixes = window.Utils.generateEquipmentAffixes(r.id);
              const newItem = { id: instance.id, count: 1, _equipData: instance };
              if (affixes.length > 0) newItem.affixes = affixes;
              player.inventory.push(newItem);
            }
          }
        } else {
          const existing = player.inventory.find(i => i.id === r.id);
          if (existing) existing.count += r.count;
          else player.inventory.push({ id: r.id, count: r.count });
        }
      }
    });
  } else if (then.type === 'buff') {
    if (!player.buffs) player.buffs = [];
    player.buffs.push({ id: then.buff, name: then.buff, duration: then.duration || 60, appliedAt: Date.now() });
  }
}

    if (!battleTriggered) {
      var updatedPlayerE = window.Utils.checkLevelUp(player);
      engine.setState('player', updatedPlayerE);
      // 构建详细奇遇日志
      let detailLog = `奇遇「${event.name}」完成。`;
      const action = option.action;
      if (action.type === 'reward' && action.items) {
        const itemsDesc = action.items.map(it => {
          if (it.id === 'silver') return `银两 +${it.count}`;
          if (it.id === 'exp') return `经验 +${it.count}`;
          const item = GameData.items.find(i => i.id === it.id);
          return item ? `${item.name} ×${it.count}` : it.id;
        }).join('，');
        detailLog += ` 获得：${itemsDesc}`;
      } else if (action.type === 'skillExp' && action.skills) {
        const skillNames = action.skills.map(sid => {
          const sd = GameData.skills.find(s => s.id === sid);
          return sd ? sd.name : sid;
        }).join('、');
        detailLog += ` ${skillNames} 熟练度 +${action.value}`;
      } else if (action.type === 'skillLevelUp') {
        detailLog += ` 随机武学等级 +1`;
      } else if (action.type === 'buff') {
        detailLog += ` 获得临时增益效果`;
      } else if (action.type === 'random') {
        // 随机结果（如偷取成功/失败）的日志在选项处理分支中已记录，此处不重复
      }
      engine.addLog(detailLog);
      ToastManager.show('奇遇完成');
      ModalManager.hide();
    } else {
      engine.setState('player', player);
    }
  }

  return {
    init,
    triggerEvent,
    showEventModal,
    handleEventOption
  };
})();

window.EventManager = EventManager;