// ==================== v3.0 引擎模块 ====================
const V3Engine = (function() {
  var engine, ui;

  function init(engineInst, uiInst) {
    engine = engineInst;
    ui = uiInst;
    WeatherEngine._init();
    SeasonEngine._init();
    BountyEngine._init();
    GrudgeEngine._init();
    WorldEventEngine._init();
    StatusEngine._init();
    FortuneEngine._init();
    RealmEngine._init();
    TournamentEngine._init();
    SectRankEngine._init();
  }

  // ========== 天气引擎 ==========
  var WeatherEngine = {
    _weathers: ['clear','rain','snow','fog','storm'],
    _current: 'clear',
    _timer: null,
    _overlayEl: null,

    _init: function() {
      var world = engine.getState('world');
      this._current = world.weather || 'clear';
      this._applyOverlay();
    },

    startCycle: function() {
      var self = this;
      if (this._timer) clearInterval(this._timer);
      this._timer = setInterval(function() {
        var idx = self._weathers.indexOf(self._current);
        self._current = self._weathers[(idx + 1) % self._weathers.length];
        engine.setState('world.weather', self._current);
        self._applyOverlay();
      }, 15 * 60 * 1000); // 15 分钟
      if (window._gameIntervals) window._gameIntervals.push(this._timer);
      return this._timer;
    },

    _applyOverlay: function() {
      if (!this._overlayEl) {
        this._overlayEl = document.createElement('div');
        this._overlayEl.className = 'weather-overlay';
        document.body.appendChild(this._overlayEl);
      }
      this._overlayEl.className = 'weather-overlay weather-' + this._current;
    },

    getCurrent: function() { return this._current; },
    getWeatherEffect: function() {
      switch(this._current) {
        case 'rain': return { fireMonster:-30, waterMonster:30, herbGather:50 };
        case 'snow': return { speed:-10, herbGather:-50, oreGather:30 };
        case 'fog': return { encounter:50, dodge:10, hit:-10 };
        case 'storm': return { encounter:100, monsterAtk:20, dropRate:100 };
        default: return {};
      }
    }
  };

  // ========== 季节引擎 ==========
  var SeasonEngine = {
    _seasons: ['spring','summer','autumn','winter'],
    _current: 'spring',
    _timer: null,

    _init: function() {
      var world = engine.getState('world');
      this._current = world.season || 'spring';
      // P06：启动时补推离线季节
      this._catchupOffline();
    },

    _catchupOffline: function() {
      var world = engine.getState('world');
      var offline = world.lastOfflineTime ? Date.now() - world.lastOfflineTime : 0;
      if (offline <= 0) return;
      var cycles = Math.floor(offline / (2 * 60 * 60 * 1000)); // 每 2 小时一个季节
      if (cycles > 0) {
        var idx = this._seasons.indexOf(this._current);
        this._current = this._seasons[(idx + cycles) % 4];
        engine.setState('world.season', this._current);
        // 补推 NPC 年龄
        this._advanceNpcAges(cycles);
      }
    },

    _advanceNpcAges: function(years) {
      var world = engine.getState('world');
      if (!world.npcAges) world.npcAges = {};
      var npcs = (typeof GameData !== 'undefined' ? GameData.npcs : []) || [];
      npcs.forEach(function(n) {
        if (!world.npcAges[n.id]) world.npcAges[n.id] = (n.age || 30);
        world.npcAges[n.id] += years;
      });
      engine.setState('world.npcAges', world.npcAges);
      // 检查退休/仙逝
      SectRankEngine.checkNpcAging();
      engine.saveGame();
    },

    startCycle: function() {
      var self = this;
      if (this._timer) clearInterval(this._timer);
      this._timer = setInterval(function() {
        var idx = self._seasons.indexOf(self._current);
        self._current = self._seasons[(idx + 1) % 4];
        engine.setState('world.season', self._current);
        self._advanceNpcAges(1);
        // 春季触发比武大会
        if (self._current === 'summer') TournamentEngine.trigger();
      }, 2 * 60 * 60 * 1000); // 2 小时
      if (window._gameIntervals) window._gameIntervals.push(this._timer);
      return this._timer;
    },

    getCurrent: function() { return this._current; },
    getSeasonEffect: function() {
      switch(this._current) {
        case 'spring': return { herbGather:30, npcMarriage:true };
        case 'summer': return { oreGather:30, monsterActive:true };
        case 'autumn': return { dropRate:20, bountyRewardDouble:true };
        case 'winter': return { monsterHp:30, rareMonster:50 };
        default: return {};
      }
    }
  };

  // ========== 悬赏引擎 ==========
  var BountyEngine = {
    _activeBounties: [],
    _timer: null,

    _init: function() {
      var world = engine.getState('world');
      this._activeBounties = world.activeBounties || [];
    },

    generateBounties: function() {
      var pool = (typeof GameData !== 'undefined' ? GameData.worldEventPool : []) || [];
      var bountyEvents = pool.filter(function(ev) {
        return ev.type === 'monster_invasion' || ev.type === 'caravan_ambush';
      });
      if (bountyEvents.length === 0) return [];
      // 随机选 3-5 个
      var count = 2 + Math.floor(Math.random() * 3);
      var selected = [];
      var poolCopy = bountyEvents.slice();
      for (var i = 0; i < count && poolCopy.length > 0; i++) {
        var idx = Math.floor(Math.random() * poolCopy.length);
        selected.push(Object.assign({}, poolCopy[idx], {
          bountyId: 'bounty_' + Date.now() + '_' + i,
          status: 'active',
          claimedBy: null,
          createdAt: Date.now(),
          timeLimit: poolCopy[idx].timeLimit || 10  // 分钟
        }));
        poolCopy.splice(idx, 1);
      }
      this._activeBounties = this._activeBounties.concat(selected);
      engine.setState('world.activeBounties', this._activeBounties);
      engine.saveGame();
      return selected;
    },

    checkNpcCompetition: function() {
      var now = Date.now();
      var npcs = (typeof GameData !== 'undefined' ? GameData.npcs : []) || [];
      var changed = false;
      for (var i = 0; i < this._activeBounties.length; i++) {
        var b = this._activeBounties[i];
        if (b.status !== 'active') continue;
        // P07：真空期保护：前 3 分钟 NPC 不抢
        if (now - b.createdAt < 3 * 60 * 1000) continue;
        // 超时自动完成
        if (now - b.createdAt > b.timeLimit * 60 * 1000) {
          b.status = 'expired';
          changed = true;
          continue;
        }
        // NPC 竞争：30-70% 成功
        if (!b.claimedBy && Math.random() < 0.15) {
          var successRate = 0.3 + Math.random() * 0.4;
          if (Math.random() < successRate) {
            var npc = npcs[Math.floor(Math.random() * npcs.length)];
            b.status = 'completed_by_npc';
            b.completedBy = npc ? npc.name : '无名侠客';
            b.completedAt = now;
            changed = true;
          }
        }
      }
      if (changed) {
        engine.setState('world.activeBounties', this._activeBounties);
        engine.saveGame();
      }
    },

    claimBounty: function(bountyId) {
      var player = engine.getState('player');
      for (var i = 0; i < this._activeBounties.length; i++) {
        if (this._activeBounties[i].bountyId === bountyId && this._activeBounties[i].status === 'active') {
          this._activeBounties[i].claimedBy = 'player';
          this._activeBounties[i].claimedAt = Date.now();
          engine.setState('world.activeBounties', this._activeBounties);
          return this._activeBounties[i];
        }
      }
      return null;
    },

    completeBounty: function(bountyId) {
      for (var i = 0; i < this._activeBounties.length; i++) {
        if (this._activeBounties[i].bountyId === bountyId) {
          this._activeBounties[i].status = 'completed';
          var world = engine.getState('world');
          if (!world.completedBounties) world.completedBounties = [];
          world.completedBounties.push({
            id: bountyId,
            title: this._activeBounties[i].title,
            completedBy: 'player',
            time: Date.now()
          });
          engine.setState('world.completedBounties', world.completedBounties);
          this._activeBounties.splice(i, 1);
          engine.setState('world.activeBounties', this._activeBounties);
          return true;
        }
      }
      return false;
    },

    getActiveBounties: function() { return this._activeBounties; },

    startCycle: function() {
      var self = this;
      if (this._timer) clearInterval(this._timer);
      this._timer = setInterval(function() {
        self.checkNpcCompetition();
        // 每 10 分钟刷新悬赏
        if (self._activeBounties.length < 3) self.generateBounties();
      }, 2 * 60 * 1000); // 每 2 分钟检查
      if (window._gameIntervals) window._gameIntervals.push(this._timer);
      return this._timer;
    }
  };

  // ========== 恩怨引擎 ==========
  var GrudgeEngine = {
    _init: function() {},

    checkRevenge: function(player, enemyNpcId) {
      if (!enemyNpcId) return null;
      var npcs = (typeof GameData !== 'undefined' ? GameData.npcs : []) || [];
      var enemy = npcs.find(function(n) { return n.id === enemyNpcId; });
      if (!enemy || !enemy.faction) return null;
      // 找同派系或同地图的 NPC 作为复仇者
      var allies = npcs.filter(function(n) {
        return n.id !== enemyNpcId && n.faction === enemy.faction;
      });
      if (allies.length === 0) return null;
      if (Math.random() < 0.3) {
        var avenger = allies[Math.floor(Math.random() * allies.length)];
        return { npcId: avenger.id, npcName: avenger.name, reason: '你伤了 ' + enemy.name };
      }
      return null;
    },

    triggerAmbush: function(player, mapId) {
      if (Math.random() > 0.05) return null;
      var npcs = (typeof GameData !== 'undefined' ? GameData.npcs : []) || [];
      var grudgeNpc = npcs.find(function(n) { return n.faction === 'evil' && n.map === mapId; });
      if (!grudgeNpc) return null;
      return { npcId: grudgeNpc.id, npcName: grudgeNpc.name, mapId: mapId };
    }
  };

  // ========== 世界事件引擎 ==========
  var WorldEventEngine = {
    _activeEvents: [],
    _timer: null,
    _messageQueue: [],

    _init: function() {},

    generateEvent: function() {
      var pool = (typeof GameData !== 'undefined' ? GameData.worldEventPool : []) || [];
      if (pool.length === 0) return null;
      var evt = Object.assign({}, pool[Math.floor(Math.random() * pool.length)], {
        eventId: 'evt_' + Date.now(),
        createdAt: Date.now(),
        status: 'active'
      });
      this._activeEvents.push(evt);
      this._messageQueue.push({ text: '【' + evt.title + '】' + (evt.map ? ' 地点：' + evt.map : '') + ' ⏱️ ' + (evt.timeLimit||10) + '分钟', time: Date.now() });
      engine.setState('world.activeEvents', this._activeEvents);
      return evt;
    },

    checkTimeout: function() {
      var now = Date.now();
      var changed = false;
      for (var i = 0; i < this._activeEvents.length; i++) {
        var evt = this._activeEvents[i];
        if (evt.status !== 'active') continue;
        if (now - evt.createdAt > (evt.timeLimit || 10) * 60 * 1000) {
          evt.status = 'expired';
          this._messageQueue.push({ text: '【' + evt.title + '】时间已过，事件已经结束。', time: now });
          changed = true;
        }
      }
      if (changed) engine.setState('world.activeEvents', this._activeEvents);
    },

    getActiveEvents: function() { return this._activeEvents.filter(function(e) { return e.status === 'active'; }); },
    getMessageQueue: function() { return this._messageQueue.slice(-10); },

    startCycle: function() {
      var self = this;
      if (this._timer) clearInterval(this._timer);
      this._timer = setInterval(function() {
        self.checkTimeout();
        if (Math.random() < 0.3) self.generateEvent();
      }, 5 * 60 * 1000); // 每 5 分钟
      if (window._gameIntervals) window._gameIntervals.push(this._timer);
      return this._timer;
    }
  };

  // ========== 玩家状态引擎 ==========
  var StatusEngine = {
    _init: function() {},

    ensureInjuries: function() {
      var player = engine.getState('player');
      if (!Array.isArray(player.injuries)) { player.injuries = []; engine.setState('player.injuries', player.injuries); }
      return player.injuries;
    },

    applyInjury: function(type) {
      var injuries = this.ensureInjuries();
      if (injuries.find(function(i) { return i.type === type; })) return; // 已有同类伤
      var durations = { light: 10, serious: 30, internal: 20, bone: 15, cold: 10 };
      injuries.push({ type: type, appliedAt: Date.now(), duration: durations[type] || 10 });
      engine.setState('player.injuries', injuries);
      engine.saveGame();
    },

    applyDefeatInjury: function() {
      var player = engine.getState('player');
      var injuries = this.ensureInjuries();
      if (injuries.find(function(i) { return i.type === 'serious'; })) {
        this.applyInjury('internal');
      } else if (injuries.find(function(i) { return i.type === 'light'; })) {
        this.applyInjury('serious');
      } else {
        this.applyInjury('light');
      }
    },

    getActiveInjuries: function() {
      return this.ensureInjuries().filter(function(i) {
        return (Date.now() - i.appliedAt) < i.duration * 60 * 1000;
      });
    },

    getInjuryEffects: function() {
      var effects = { maxHp: 0, maxMp: 0, attack: 0, hitRate: 0, dodgeRate: 0 };
      var injuries = this.getActiveInjuries();
      injuries.forEach(function(i) {
        switch(i.type) {
          case 'light': effects.maxHp -= 20; break;
          case 'serious': effects.maxHp -= 40; effects.maxMp -= 20; break;
          case 'internal': effects.attack -= 15; effects.hitRate -= 10; break;
          case 'bone': effects.attack -= 10; break; // 不能用武器，简单减攻击
          case 'cold': effects.hitRate -= 5; effects.dodgeRate -= 5; break;
        }
      });
      return effects;
    },

    // v3.1: 公开定时器方法
    tickHunger: function() { var player = engine.getState("player"); if (!player || player.hunger === undefined) return; if (player.hunger >= 100) return; player.hunger = Math.min(100, (player.hunger || 0) + 5); engine.setState("player.hunger", player.hunger); },
    tickInjuryRecovery: function() { var player = engine.getState("player"); if (!player || !Array.isArray(player.injuries)) return; var now = Date.now(); var recovered = false; player.injuries = player.injuries.filter(function(ij) { if (now - ij.appliedAt > ij.duration * 60 * 1000) { recovered = true; return false; } return true; }); if (recovered) { engine.setState("player.injuries", player.injuries); engine.saveGame(); } },

    updateHunger: function() {
      var player = engine.getState('player');
      if (player.hunger === undefined) player.hunger = 0;
      player.hunger = Math.min(100, (player.hunger || 0) + 5);
      engine.setState('player.hunger', player.hunger);
    },

    getHungerEffect: function() {
      var player = engine.getState('player');
      if ((player.hunger || 0) >= 100) return { hpDrain: 2 }; // 每 5 分钟 HP -2%
      return {};
    },

    startCycles: function() {
      var self = this;
      // 饥饿计时器
      var hungerTimer = setInterval(function() { self.updateHunger(); }, 10 * 60 * 1000);
      if (window._gameIntervals) window._gameIntervals.push(hungerTimer);
      // 伤势恢复计时器
      var healTimer = setInterval(function() {
        var player = engine.getState('player');
        if (Array.isArray(player.injuries)) {
          player.injuries = player.injuries.filter(function(i) {
            return (Date.now() - i.appliedAt) < i.duration * 60 * 1000;
          });
          engine.setState('player.injuries', player.injuries);
        }
      }, 10 * 60 * 1000);
      if (window._gameIntervals) window._gameIntervals.push(healTimer);
      return [hungerTimer, healTimer];
    }
  };

  // ========== 奇遇引擎 ==========
  var FortuneEngine = {
    _lastTriggered: 0,
    _cooldownSteps: 30,

    _init: function() {},

    check: function(player, targetMap) {
      if (Date.now() - this._lastTriggered < 10 * 1000) return null; // 10 秒冷却
      var fortune = player.fortune || 10;
      var baseRate = 1;
      var bonus = fortune * 0.01;
      var weatherBonus = WeatherEngine.getCurrent() === 'rain' ? 0.3 : 0;
      var nightBonus = new Date().getHours() < 6 || new Date().getHours() >= 21 ? 0.5 : 0;
      var charmBonus = (player.inventory || []).find(function(i) { return i.id === 'item_lucky_charm'; }) ? 1 : 0;
      var rate = baseRate + bonus + weatherBonus + nightBonus + charmBonus;
      if (Math.random() * 100 >= rate) return null;
      this._lastTriggered = Date.now();
      // P13：防重复
      if (!player.fortuneTriggered) player.fortuneTriggered = [];
      var fortuneTypes = ['hermit','ruins','treasure','animal','merchant','note','tablet'];
      var type = fortuneTypes[Math.floor(Math.random() * fortuneTypes.length)];
      var fortuneId = 'fortune_' + type + '_' + targetMap;
      if (player.fortuneTriggered.indexOf(fortuneId) !== -1) return null; // 已触发过
      player.fortuneTriggered.push(fortuneId);
      engine.setState('player.fortuneTriggered', player.fortuneTriggered);
      // 消耗幸运符
      if (charmBonus) {
        var charm = player.inventory.find(function(i) { return i.id === 'item_lucky_charm'; });
        if (charm) { charm.count--; if (charm.count <= 0) player.inventory = player.inventory.filter(function(i) { return i.id !== 'item_lucky_charm'; }); }
        engine.setState('player', player);
      }
      return { type: type, id: fortuneId, map: targetMap };
    }
  };

  // ========== 秘境引擎 ==========
  var RealmEngine = {
    _activeRealms: [],
    _timer: null,

    _init: function() {},

    generateRealm: function() {
      var maps = ['senluo_valley','jingang_temple','xuesha_valley','bawang_camp','fengmo_yard','taiji_mountain'];
      var mapId = maps[Math.floor(Math.random() * maps.length)];
      var realm = {
        realmId: 'realm_' + Date.now(),
        mapId: mapId,
        createdAt: Date.now(),
        expiresAt: Date.now() + 30 * 60 * 1000, // 30 分钟
        status: 'active',
        floors: 2 + Math.floor(Math.random() * 2) // 2-3 层
      };
      this._activeRealms.push(realm);
      engine.setState('world.activeRealms', this._activeRealms);
      WorldEventEngine._messageQueue.push({ text: '✨ 东方的天空出现了异象——' + mapId + '附近出现了秘境入口！', time: Date.now() });
      return realm;
    },

    getActiveRealms: function() {
      var now = Date.now();
      return this._activeRealms.filter(function(r) { return r.status === 'active' && now < r.expiresAt; });
    },

    startCycle: function() {
      var self = this;
      if (this._timer) clearInterval(this._timer);
      this._timer = setInterval(function() {
        if (Math.random() < 0.1) self.generateRealm();
        // 清理过期
        var now = Date.now();
        self._activeRealms.forEach(function(r) { if (now > r.expiresAt) r.status = 'expired'; });
      }, 15 * 60 * 1000);
      if (window._gameIntervals) window._gameIntervals.push(this._timer);
      return this._timer;
    }
  };

  // ========== 比武大会引擎 ==========
  var TournamentEngine = {
    _currentTournament: null,

    _init: function() {},

    trigger: function() {
      var pool = (typeof GameData !== 'undefined' ? GameData.tournamentBackupPool : []) || [];
      if (pool.length < 8) return null;
      // 选 16 个参赛者
      var participants = [];
      var poolCopy = pool.slice();
      for (var i = 0; i < 16 && poolCopy.length > 0; i++) {
        var idx = Math.floor(Math.random() * poolCopy.length);
        participants.push(poolCopy[idx]);
        poolCopy.splice(idx, 1);
      }
      this._currentTournament = {
        id: 'tournament_' + Date.now(),
        participants: participants,
        round: 1,
        matches: this._generateBracket(participants),
        status: 'active',
        bets: {}
      };
      WorldEventEngine._messageQueue.push({ text: '🏆 春季比武大会开始了！十六位武林高手齐聚，谁将夺得魁首？', time: Date.now() });
      return this._currentTournament;
    },

    _generateBracket: function(participants) {
      var matches = [];
      for (var i = 0; i < participants.length; i += 2) {
        matches.push({ fighter1: participants[i], fighter2: participants[i+1], winner: null, narrative: null });
      }
      return matches;
    },

    getCurrent: function() { return this._currentTournament; },

    simulateFight: function(fighter1, fighter2) {
      var hp1 = fighter1.combat.hp, hp2 = fighter2.combat.hp;
      var rounds = 3 + Math.floor(Math.random() * 4); // 3-6 回合
      var narrative = [];
      for (var r = 0; r < rounds; r++) {
        if (hp1 <= 0 || hp2 <= 0) break;
        var attacker = r % 2 === 0 ? fighter1 : fighter2;
        var defender = r % 2 === 0 ? fighter2 : fighter1;
        var defHp = r % 2 === 0 ? hp2 : hp1;
        var skill = attacker.skills[Math.floor(Math.random() * attacker.skills.length)] || '普通攻击';
        var dmg = Math.floor(attacker.combat.attack * (0.8 + Math.random() * 0.4));
        var isCrit = Math.random() < 0.15;
        var isDodge = Math.random() < (defender.combat.dodge || 5) / 100;
        if (isDodge) {
          narrative.push('第' + (r+1) + '回合：' + attacker.name + '一记"' + skill + '"，' + defender.name + '侧身避开！');
        } else {
          if (isCrit) { dmg = Math.floor(dmg * 1.8); narrative.push('第' + (r+1) + '回合：' + attacker.name + '一记"' + skill + '"——暴击！' + defender.name + '受到重创！'); }
          else narrative.push('第' + (r+1) + '回合：' + attacker.name + '一记"' + skill + '"，击中' + defender.name + '！');
          if (r % 2 === 0) hp2 -= dmg; else hp1 -= dmg;
        }
      }
      var winner = hp1 > hp2 ? fighter1 : fighter2;
      narrative.push('🎉 胜者：' + winner.name + '！');
      return { winner: winner, narrative: narrative.join('\n') };
    },

    placeBet: function(playerId, fighterName, amount) {
      if (!this._currentTournament) return false;
      var player = engine.getState('player');
      if ((player.silver || 0) < amount) return false;
      player.silver -= amount;
      if (!this._currentTournament.bets[playerId]) this._currentTournament.bets[playerId] = [];
      this._currentTournament.bets[playerId].push({ fighter: fighterName, amount: amount });
      engine.setState('player', player);
      return true;
    }
  };

  // ========== 说书人引擎 ==========
  var StorytellerEngine = {
    generateStory: function() {
      var world = engine.getState('world');
      var player = engine.getState('player');
      var stories = [];
      // 1. 最近完成的悬赏
      var bounties = world.completedBounties || [];
      if (bounties.length > 0) {
        var last = bounties[bounties.length - 1];
        stories.push('话说近日，' + (last.completedBy === 'player' ? '一位少年侠客' : last.completedBy) + '完成了一项壮举——' + (last.title || '为民除害') + '！');
      }
      // 2. NPC 死亡
      var deaths = world.npcDeaths || [];
      if (deaths.length > 0) {
        var lastDeath = deaths[deaths.length - 1];
        stories.push('江湖传闻，' + (lastDeath.name || '一位前辈') + '已于日前仙逝。一代' + (lastDeath.title || '豪杰') + '，就此陨落。');
      }
      // 3. 玩家名望
      if ((player.renown || 0) > 500) {
        stories.push('而这位少侠的威名，已传遍了顺天府——人人都知道，江湖上多了个了不得的人物。');
      } else if ((player.totalKills || 0) > 100) {
        stories.push('听说这位少侠手上已有百条性命——虽多是恶人，但也让人不敢小觑。');
      }
      return stories.length > 0 ? stories : ['今日江湖平静，暂无大事。欲知后事如何，且听下回分解。'];
    }
  };

  // ========== 门派地位引擎 ==========
  var SectRankEngine = {
    _init: function() {},

    getRankThreshold: function(rank) {
      var thresholds = { outer: 0, inner: 500, core: 2000, elder: 5000, leader: 10000 };
      return thresholds[rank] || 0;
    },

    getNextRank: function(currentRank) {
      var ranks = ['outer','inner','core','elder','leader'];
      var idx = ranks.indexOf(currentRank);
      return idx < ranks.length - 1 ? ranks[idx + 1] : null;
    },

    checkPromotion: function(player) {
      var current = player.sectRank || 'outer';
      var next = this.getNextRank(current);
      if (!next) return null;
      var needed = this.getRankThreshold(next);
      if ((player.sectContribution || 0) >= needed) {
        return { from: current, to: next };
      }
      return null;
    },

    promote: function() {
      var player = engine.getState('player');
      var promotion = this.checkPromotion(player);
      if (!promotion) return false;
      player.sectRank = promotion.to;
      player.renown = (player.renown || 0) + { inner: 100, core: 300, elder: 800, leader: 2000 }[promotion.to];
      engine.setState('player', player);
      engine.addLog('你被擢升为' + ({inner:'内门弟子',core:'亲传弟子',elder:'长老',leader:'掌门'}[promotion.to]) + '！');
      return true;
    },

    checkNpcAging: function() {
      var world = engine.getState('world');
      var npcAges = world.npcAges || {};
      var npcs = (typeof GameData !== 'undefined' ? GameData.npcs : []) || [];
      var changed = false;
      npcs.forEach(function(n) {
        var age = npcAges[n.id] || 35;
        // 退休判定（65+ 岁，10% 概率）
        if (age >= 65 && Math.random() < 0.1) {
          if (!world.retiredNpcIds) world.retiredNpcIds = [];
          if (world.retiredNpcIds.indexOf(n.id) === -1) {
            world.retiredNpcIds.push(n.id);
            changed = true;
          }
        }
        // 仙逝判定（80+ 岁，5% 概率）
        if (age >= 80 && Math.random() < 0.05) {
          if (!world.deadNpcIds) world.deadNpcIds = [];
          if (!world.npcDeaths) world.npcDeaths = [];
          if (world.deadNpcIds.indexOf(n.id) === -1) {
            world.deadNpcIds.push(n.id);
            world.npcDeaths.push({ id: n.id, name: n.name, age: age, time: Date.now() });
            changed = true;
          }
        }
      });
      if (changed) {
        engine.setState('world.retiredNpcIds', world.retiredNpcIds);
        engine.setState('world.deadNpcIds', world.deadNpcIds);
        engine.setState('world.npcDeaths', world.npcDeaths);
      }
    }
  };

  return {
    init: init,
    WeatherEngine: WeatherEngine,
    SeasonEngine: SeasonEngine,
    BountyEngine: BountyEngine,
    GrudgeEngine: GrudgeEngine,
    WorldEventEngine: WorldEventEngine,
    StatusEngine: StatusEngine,
    FortuneEngine: FortuneEngine,
    RealmEngine: RealmEngine,
    TournamentEngine: TournamentEngine,
    StorytellerEngine: StorytellerEngine,
    SectRankEngine: SectRankEngine
  };
})();
