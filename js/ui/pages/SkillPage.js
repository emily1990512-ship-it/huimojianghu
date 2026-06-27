// js/ui/pages/SkillPage.js
// 武学页面渲染 + 修炼/装备/遗忘/绝招/详情弹窗（新武学体系）

const SkillPage = {
  activeCategory: 'all',

  // 中文名称兜底映射（所有已知武学ID → 中文名）
  SKILL_NAME_FALLBACK: {
    'basic_fist': '基本拳脚', 'basic_sword': '基本剑法', 'basic_blade': '基本刀法',
    'basic_staff': '基本棍法', 'basic_spear': '基本枪法', 'basic_dart': '基本暗器',
    'basic_internal': '基本内功', 'basic_lightfoot': '基本轻功', 'literacy': '读书识字',
    'xiami_fist': '虾米拳法', 'shazhu_blade': '杀猪刀法', 'liumang_staff': '流氓棍法',
    'caihua_sword': '采花剑法', 'toushi_dart': '投石术', 'caoshangfei_lightfoot': '草上飞',
    'tangshi_sword': '唐诗剑法', 'nvwang_whip': '女王鞭法', 'fuai_whip': '父爱鞭法',
    'qinglian_sword': '青莲剑法', 'qiushui_sword': '秋水剑法', 'luoyan_sword': '落雁剑法',
    'dugu_sword': '独孤九剑', 'taiji_sword': '太极剑法', 'bingxin_sword': '冰心剑法',
    'xiaoyao_sword': '逍遥剑法', 'junzi_sword': '君子剑法', 'liangyi_sword': '两仪剑法',
    'liuxing_sword': '流星蝴蝶剑', 'kuangfeng_blade': '狂风刀法', 'xuemo_blade': '血魔刀法',
    'xuanxu_blade': '玄虚刀法', 'xiuluo_blade': '修罗刀法', 'tulong_blade': '屠龙刀法',
    'yinyang_blade': '阴阳刀法', 'pojie_blade': '破戒刀法', 'ranmu_blade': '燃木刀法',
    'wuhu_blade': '五虎断门刀', 'yidao_blade': '一刀流', 'liuxing_fist': '流星拳',
    'taiji_fist': '太极拳', 'rulai_fist': '如来神掌', 'xianglong_fist': '降龙十八掌',
    'hanbing_fist': '寒冰绵掌', 'qishang_fist': '七伤拳', 'tiancan_fist': '天残脚',
    'qianshou_fist': '千手如来', 'jiuyin_fist': '九阴白骨爪', 'jingang_fist': '金刚不坏功',
    'qimei_staff': '齐眉棍法', 'dagou_staff': '打狗棍法', 'fumo_staff': '伏魔棍',
    'wuji_staff': '无极棍', 'fanjiang_staff': '翻江棍', 'jingangchu_staff': '金刚杵',
    'pozhen_staff': '破阵棍', 'liuhe_staff': '六合棍', 'fengmo_staff': '疯魔棍',
    'liangtian_staff': '量天棍', 'bawang_spear': '霸王枪法', 'yuejia_spear': '岳家枪法',
    'bagua_spear': '八卦枪法', 'baji_spear': '八极枪法', 'pojun_spear': '破军枪法',
    'liaoyuan_spear': '燎原枪法', 'benlei_spear': '奔雷枪法', 'lietian_spear': '裂天枪法',
    'jingshen_spear': '惊神枪法', 'xuezhan_spear': '血战枪法', 'baoyu_dart': '暴雨梨花',
    'kongque_dart': '孔雀翎', 'xiaoli_dart': '小李飞刀', 'shengsi_dart': '生死符',
    'hansha_dart': '含沙射影', 'bingpo_dart': '冰魄银针', 'zhuihun_dart': '追魂钉',
    'yanwang_dart': '阎王令', 'xiuli_dart': '袖里箭', 'tianluo_dart': '天罗地网',
    'taibai_internal': '太白仙经', 'taiji_internal': '太极神功', 'sihai_internal': '四海经',
    'bingxin_internal': '冰心诀', 'shixue_internal': '嗜血经', 'xiaowuxiang_internal': '小无相功',
    'jiuyang_internal': '九阳神功', 'jiuyin_internal': '九阴真经', 'yijin_internal': '易筋经',
    'longxiang_internal': '龙象般若功', 'beiming_internal': '北冥神功', 'tiangang_internal': '天罡正气诀',
    'xiaoyao_lightfoot': '逍遥游', 'tiyun_lightfoot': '梯云纵', 'taxue_lightfoot': '踏雪无痕',
    'xueying_lightfoot': '血影步', 'feidie_lightfoot': '飞蝶舞步', 'lingbo_lightfoot': '凌波微步',
    'yiwei_lightfoot': '一苇渡江', 'babu_lightfoot': '八步赶蝉', 'shenxing_lightfoot': '神行百变',
    'guiying_lightfoot': '鬼影迷踪', 'yanxing_lightfoot': '雁行功', 'tianluo_lightfoot': '天罗步'
  },

  render(engine, ui) {
    const player = engine.getState('player');
    const skills = player.skills || [];

    let headerHtml = this._renderEquippedHeader(engine, player);

    const categories = [
      { id: 'all', name: '全部' },
      { id: 'wugong', name: '武功' },
      { id: 'neigong', name: '内功' },
      { id: 'qinggong', name: '轻功' },
      { id: 'special', name: '特殊' }
    ];
    let catBtns = '';
    categories.forEach(cat => {
      const isActive = SkillPage.activeCategory === cat.id;
      catBtns += `<button class="skill-category-btn ${isActive ? 'active' : ''}" data-cat="${cat.id}">${cat.name}</button>`;
    });

    const filteredSkills = this._filterSkills(skills, SkillPage.activeCategory);
    let listHtml = '';
    if (filteredSkills.length === 0) {
      listHtml = '<div style="padding:20px; text-align:center; color:#aaa;">此分类下暂无武学</div>';
    } else {
      filteredSkills.forEach(s => {
        const skillData = GameData.skills.find(sd => sd.id === s.id);
        if (!skillData) return;
        const maxLevel = window.Utils.getSkillMaxLevel(player, s.id);
        const currentStage = s.stage || 1;
        const stageName = skillData.stageNames ? skillData.stageNames[currentStage] : this._getDefaultStageName(currentStage);

        // 判断是否可修炼：基础武学、内功、轻功可直接修炼，外功需要突破后提升阶段
        const canCultivate = skillData.category === 'basic' || skillData.category === 'special' || skillData.type === 'internal' || skillData.type === 'lightfoot' || skillData.type === 'knowledge' || (s.stage && s.stage >= 1);
        const needBreakthrough = !canCultivate && (skillData.category === 'advanced' || skillData.category === 'ultimate');

        listHtml += `
          <div class="skill-entry">
            <div class="skill-entry-info">
              <div class="skill-entry-name">📜 ${skillData.name} <span style="font-size:12px; color:#c87030;">[${stageName}]</span></div>
              <div class="skill-entry-level">Lv.${s.level} / ${maxLevel}</div>
            </div>
            <div class="skill-entry-actions">
              ${canCultivate
                ? `<button class="btn-small cultivate-skill-btn" data-skill-id="${s.id}">修炼</button>`
                : `<button class="btn-small breakthrough-skill-btn" data-skill-id="${s.id}">突破</button>`}
              <button class="btn-small skill-detail-btn" data-skill-id="${s.id}">详情</button>
              <button class="btn-small equip-skill-btn" data-skill-id="${s.id}" data-slot="auto">装备</button>
              <button class="btn-small forget-skill-btn" data-skill-id="${s.id}">遗忘</button>
            </div>
          </div>`;
      });
    }

    return `
      <div class="panel-card">
        <div class="panel-title" title="查看、修炼、突破、装备武学。基础武学和内功/轻功可直接修炼升级，外功需要「突破」解锁新阶段。同名内功不可重复装备。">📚 武学典籍</div>
        ${headerHtml}
        <div class="skill-layout">
          <div class="skill-category-bar">${catBtns}</div>
          <div class="skill-list-panel">${listHtml}</div>
        </div>
      </div>`;
  },

  _getDefaultStageName(stage) {
    const names = { 1: '入门', 2: '进阶', 3: '精通', 4: '圆满' };
    return names[stage] || `第${stage}阶段`;
  },

  _renderEquippedHeader(engine, player) {
    // P07：中文兜底映射
    const SKILL_NAME_FALLBACK = {
      'basic_fist': '基本拳脚', 'basic_sword': '基本剑法', 'basic_blade': '基本刀法',
      'basic_staff': '基本棍法', 'basic_spear': '基本枪法', 'basic_dart': '基本暗器',
      'basic_internal': '基本内功', 'basic_lightfoot': '基本轻功', 'literacy': '读书识字',
      'xiami_fist': '虾米拳法', 'shazhu_blade': '杀猪刀法', 'liumang_staff': '流氓棍法',
      'caihua_sword': '采花剑法', 'toushi_dart': '投石术', 'caoshangfei_lightfoot': '草上飞',
      'tangshi_sword': '唐诗剑法', 'nvwang_whip': '女王鞭法', 'fuai_whip': '父爱鞭法'
    };
    const getSkillName = (id) => {
      if (!id) return '无';
      const sd = GameData.skills.find(s => s.id === id);
      return sd?.name || SKILL_NAME_FALLBACK[id] || id;
    };

    const fist = player.activeSkills.fist;
    const weapon = player.activeSkills.weapon;
    const weapon2 = player.activeSkills.weapon2;
    const lightfoot = player.activeSkills.lightfoot;
    const internal = player.activeSkills.internal;
    const internal2 = player.activeSkills.internal2;

    // 外功显示
    let attackHtml = '';
    if (weapon) {
      attackHtml += `<div>主武器：${getSkillName(weapon)} <button class="btn-small equip-skill-btn" data-slot="weapon" style="margin-left:8px;">更换</button></div>`;
    } else {
      attackHtml += `<div>主武器：未装备 <button class="btn-small equip-skill-btn" data-slot="weapon" style="margin-left:8px;">装备</button></div>`;
    }
    if (weapon2) {
      attackHtml += `<div>副武器：${getSkillName(weapon2)} <button class="btn-small equip-skill-btn" data-slot="weapon2" style="margin-left:8px;">更换</button></div>`;
    } else {
      attackHtml += `<div>副武器：未装备 <button class="btn-small equip-skill-btn" data-slot="weapon2" style="margin-left:8px;">装备</button></div>`;
    }
    if (fist) {
      attackHtml += `<div>拳脚：${getSkillName(fist)} <button class="btn-small equip-skill-btn" data-slot="fist" style="margin-left:8px;">更换</button></div>`;
    }

    return `
      <div class="skill-book-header">
        <div class="skill-book-icon">📖</div>
        <div class="skill-book-info">
          <div style="display:grid; gap:6px;">
            ${attackHtml}
            <div>轻功：${getSkillName(lightfoot) || '未装备'} <button class="btn-small equip-skill-btn" data-slot="lightfoot" style="margin-left:8px;">更换</button></div>
            <div>内功一：${getSkillName(internal) || '未装备'} <button class="btn-small equip-skill-btn" data-slot="internal" style="margin-left:8px;">更换</button></div>
            <div>内功二：${getSkillName(internal2) || '未装备'} <button class="btn-small equip-skill-btn" data-slot="internal2" style="margin-left:8px;">更换</button></div>
          </div>
        </div>
      </div>`;
  },

  _filterSkills(skills, categoryId) {
    return skills.filter(s => {
      const data = GameData.skills.find(sd => sd.id === s.id);
      if (!data) return false;
      switch (categoryId) {
        case 'wugong': return ['fist','sword','blade','staff','spear','dart'].includes(data.type);
        case 'neigong':  return data.type === 'internal';
        case 'qinggong': return data.type === 'lightfoot';
        case 'special':  return data.type === 'knowledge';
        default: return true;
      }
    });
  },

  // ========== 修炼弹窗 ==========
  showCultivateModal(engine, ui, skillId) {
    const player = engine.getState('player');
    const skill = player.skills.find(s => s.id === skillId);
    const skillData = GameData.skills.find(s => s.id === skillId);
    if (!skill || !skillData) return;

    const maxLevel = window.Utils.getSkillMaxLevel(player, skillId);
    if (skill.level >= maxLevel) {
      ToastManager.show('已达当前阶段最高等级，请突破后再修炼');
      return;
    }

    // ========== 等级约束检查 ==========
    // 约束1：基础外功/基础轻功等级不可超过基础内功等级
    if (skillData.category === 'basic' && skillData.type !== 'internal') {
      const internalSkill = player.skills.find(s => s.id === 'basic_internal');
      const internalLevel = internalSkill ? internalSkill.level : 0;
      if (skill.level >= internalLevel) {
        ToastManager.show(`基础内功等级（Lv.${internalLevel}）不足！基础武学等级不可超过基础内功等级。`);
        return;
      }
    }
    // 约束2：进阶武学等级不可超过前置基础武学等级
    if (skillData.breakthrough && skillData.breakthrough.requireSkill) {
      const prereqId = skillData.breakthrough.requireSkill;
      const prereqSkill = player.skills.find(s => s.id === prereqId);
      const prereqLevel = prereqSkill ? prereqSkill.level : 0;
      if (skill.level >= prereqLevel) {
        const prereqName = GameData.skills.find(s => s.id === prereqId)?.name || prereqId;
        ToastManager.show(`前置武学「${prereqName}」等级（Lv.${prereqLevel}）不足！进阶武学等级不可超过前置基础武学等级。`);
        return;
      }
    }

    // 计算单次消耗
    let cost;
    if (skillData.category === 'basic') {
      cost = window.Utils.calcBasicSkillCost(skill.level);
    } else if (skillData.type === 'internal') {
      cost = window.Utils.calcInternalCost(skill.level);
    } else if (skillData.type === 'lightfoot') {
      cost = window.Utils.calcLightfootCost(skill.level);
    } else {
      // 外功使用通用消耗
      cost = window.Utils.calcCultivationCost(skill.level, player.comprehension || 10);
    }
    var reduction = Math.min(0.5, (player.comprehension || 10) * 0.005);
    cost = Math.max(1, Math.floor(cost * (1 - reduction)));
    // 散人潜能消耗-15%
    if (!player.sect) { cost = Math.max(1, Math.floor(cost * 0.85)); }

    const requiredExp = 100 + skill.level * 2;

    const content = `
      <div style="line-height:1.8;">
        <p><strong>${skillData.name}</strong> Lv.${skill.level}/${maxLevel}</p>
        <p>当前熟练度：${skill.exp}/${requiredExp}</p>
        <p>单次修炼消耗：${cost} 潜能</p>
        <p>当前潜能：${player.potential}</p>
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="cultivate-one">直升一级</button>
        <button class="btn" id="cultivate-ten" style="background:#f5c542; color:#1a1a2e; font-weight:bold;">直升十级</button>
        <button class="btn" id="cultivate-close">关闭</button>
      </div>
    `;
    ModalManager.show(content, '修炼');

    // 直升（每次循环内重检约束 + 重算消耗）
    const doLevelUp = (times) => {
      let leveled = 0;
      for (let i = 0; i < times; i++) {
        const currentMax = window.Utils.getSkillMaxLevel(player, skillId);
        if (skill.level >= currentMax) break;
        // B4：重检等级约束（避免直升十级绕过上限）
        if (skillData.category === 'basic' && skillData.type !== 'internal') {
          var internalSkill2 = player.skills.find(function(s) { return s.id === 'basic_internal'; });
          var internalLevel2 = internalSkill2 ? internalSkill2.level : 0;
          if (skill.level >= internalLevel2) break;
        }
        if (skillData.breakthrough && skillData.breakthrough.requireSkill) {
          var prereqSkill2 = player.skills.find(function(s) { return s.id === skillData.breakthrough.requireSkill; });
          var prereqLevel2 = prereqSkill2 ? prereqSkill2.level : 0;
          if (skill.level >= prereqLevel2) break;
        }
        // 重算消耗（skill.level 已变）
        var curCost;
        if (skillData.category === 'basic') curCost = window.Utils.calcBasicSkillCost(skill.level);
        else if (skillData.type === 'internal') curCost = window.Utils.calcInternalCost(skill.level);
        else if (skillData.type === 'lightfoot') curCost = window.Utils.calcLightfootCost(skill.level);
        else curCost = window.Utils.calcCultivationCost(skill.level, player.comprehension || 10);
        var reduction2 = Math.min(0.5, (player.comprehension || 10) * 0.005);
        curCost = Math.max(1, Math.floor(curCost * (1 - reduction2)));
        if (!player.sect) { curCost = Math.max(1, Math.floor(curCost * 0.85)); }
        const reqExp = 100 + skill.level * 2;
        const remainingExp = reqExp - skill.exp;
        const needPot = remainingExp * curCost;
        if (player.potential < needPot) break;
        player.potential -= needPot;
        skill.exp = reqExp;
        skill.level += 1;
        skill.exp = Math.max(0, skill.exp - reqExp);
        leveled++;
        // 基础内功每级给属性点
        if (skillId === 'basic_internal') {
          player.freeAttrPoints += 5;
        }
      }
      engine.setState('player', player);
      window.Utils.syncLevelToInternal(player);
      engine.setState('player', player);
      window.Utils.syncPlayerStats(player);  // P05：修炼后同步属性
      engine.setState('player', player);
      if (leveled > 0) {
        const attrMsg = (skillId === 'basic_internal') ? `获得 ${5 * leveled} 属性点，` : '';
        ToastManager.show(`${skillData.name} 提升至 ${skill.level} 级（${attrMsg}消耗潜能）`);
        engine.addLog(`你潜心修炼，${skillData.name} 提升至 ${skill.level} 级。`);
        // 内功等级任务目标检测
        if (skillData.type === 'internal' && typeof ui !== 'undefined') {
          ui.updateQuestProgress('reach_internal', skill.level, 1);
        }
        // 活江湖事件记录（整百级）
        if (skill.level % 100 === 0) {
          JianghuEngine.recordEvent('skill_milestone', { skill_id: skillId, skill_name: skillData.name, skill_type: skillData.type, level: skill.level });
        }
      } else {
      ToastManager.show(window.Utils.getSystemText('insufficientPotential', '潜能不足'));
      }
      ModalManager.hide();
      SkillPage.showCultivateModal(engine, ui, skillId);
    };

    document.getElementById('cultivate-one').addEventListener('click', () => doLevelUp(1));
    document.getElementById('cultivate-ten').addEventListener('click', () => doLevelUp(10));
    document.getElementById('cultivate-close').addEventListener('click', () => ModalManager.hide());
  },

  // ========== 突破弹窗 ==========
  showBreakthroughModal(engine, ui, skillId) {
    const player = engine.getState('player');
    const skill = player.skills.find(s => s.id === skillId);
    const skillData = GameData.skills.find(s => s.id === skillId);
    if (!skill || !skillData) return;

    const currentStage = skill.stage || 1;
    const breakthroughData = skillData.breakthrough;
    if (!breakthroughData) {
      ToastManager.show('该武学无法突破');
      return;
    }

    // 查找下一阶段
    const nextStageConfig = breakthroughData.stages.find(s => s.stage === currentStage + 1);
    if (!nextStageConfig) {
      ToastManager.show('已达最高阶段');
      return;
    }

    // 检查基础武学等级要求
    let conditionsMet = true;
    let conditionText = '';
    const requireSkillId = breakthroughData.requireSkill;
    let requiredLevel = 0;
    if (requireSkillId) {
      const basicSkill = player.skills.find(s => s.id === requireSkillId);
      requiredLevel = nextStageConfig.basicLevel || 0;
      if (!basicSkill || basicSkill.level < requiredLevel) {
        conditionsMet = false;
        conditionText = `需要${GameData.skills.find(s=>s.id===requireSkillId)?.name}达到${requiredLevel}级`;
      }
    } else {
      // 内功/轻功没有 requireSkill，改用 stage.level
      requiredLevel = nextStageConfig.level || 0;
      if (skill.level < requiredLevel) {
        conditionsMet = false;
        conditionText = `需要自身等级达到${requiredLevel}级`;
      }
    }

    // 检查真章消耗
    const sealCost = nextStageConfig.itemCost || {};
    let hasSeals = true;
    let sealText = '';
    for (const [sealId, count] of Object.entries(sealCost)) {
      const seal = player.inventory?.find(i => i.id === sealId);
      if (!seal || seal.count < count) {
        hasSeals = false;
        sealText += `${GameData.items.find(i=>i.id===sealId)?.name || sealId}不足(${seal?.count||0}/${count}) `;
      }
    }

    const canBreakthrough = conditionsMet && hasSeals;

    const content = `
      <div style="line-height:1.8;">
        <p><strong>${skillData.name}</strong> 突破至第${currentStage + 1}阶段</p>
        <p>当前阶段：第${currentStage}阶段</p>
        ${breakthroughData.requireSkill ? `<p>要求：${GameData.skills.find(s=>s.id===breakthroughData.requireSkill)?.name} ≥ ${nextStageConfig.basicLevel || nextStageConfig.level}级</p>` : `<p>要求：自身等级 ≥ ${nextStageConfig.level || 0}级</p>`}
        <p>消耗：</p>
        <ul>
          ${Object.entries(sealCost).map(([id, cnt]) => `<li>${GameData.items.find(i=>i.id===id)?.name || id} x${cnt}</li>`).join('')}
        </ul>
        ${!conditionsMet ? `<p style="color:#ff6b6b;">${conditionText}</p>` : ''}
        ${!hasSeals ? `<p style="color:#ff6b6b;">${sealText}</p>` : ''}
      </div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="breakthrough-confirm" ${canBreakthrough ? '' : 'disabled'}>突破</button>
        <button class="btn" id="breakthrough-cancel">取消</button>
      </div>
    `;
    ModalManager.show(content, `突破·${skillData.name}`);

    document.getElementById('breakthrough-cancel').addEventListener('click', () => ModalManager.hide());
    if (canBreakthrough) {
      document.getElementById('breakthrough-confirm').addEventListener('click', () => {
        // 扣除真章
        for (const [sealId, count] of Object.entries(sealCost)) {
          const seal = player.inventory.find(i => i.id === sealId);
          seal.count -= count;
          if (seal.count <= 0) player.inventory = player.inventory.filter(i => i.id !== sealId);
        }
        // 提升阶段
        skill.stage = currentStage + 1;
        engine.setState('player', player);
        ToastManager.show(`${skillData.name} 突破至第${currentStage + 1}阶段！`);
        engine.addLog(`你成功突破，${skillData.name}进入第${currentStage + 1}阶段。`);
        ModalManager.hide();
        ui.renderPage('skill');
      });
    }
  },

  // ========== 详情弹窗 ==========
  showSkillDetailModal(engine, ui, skillId) {
    const player = engine.getState('player');
    const skill = player.skills.find(s => s.id === skillId);
    if (!skill) return;
    const data = GameData.skills.find(sd => sd.id === skillId);
    if (!data) return;

    const maxLevel = window.Utils.getSkillMaxLevel(player, skillId);
    const currentStage = skill.stage || 1;
    const stageName = data.stageNames ? data.stageNames[currentStage] : this._getDefaultStageName(currentStage);
    const typeNames = { fist:'拳脚', sword:'剑法', blade:'刀法', staff:'棍法', spear:'枪法', dart:'暗器', lightfoot:'轻功', internal:'内功', knowledge:'知识' };
    const catNames = { basic:'基础', advanced:'进阶', ultimate:'绝学' };
    const trickTypeNames = { active:'主动技', buff:'增益技', defense:'防御技', counter:'反击技', passive:'被动技' };

    const desc = data.desc || '暂无详细描述';

    // 属性加成
    let attrHtml = '';
    if (data.attrRewardPer10Lv) {
      const attrNames = { str:'臂力', agi:'身法', vit:'根骨', foc:'定力' };
      for (const [key, val] of Object.entries(data.attrRewardPer10Lv)) {
        if (val > 0) attrHtml += `<span style="margin-left:8px;">${attrNames[key] || key} +${val}/10级</span>`;
      }
    }
    if (data.attrReward) {
      const specialNames = { str:'臂力', agi:'身法', vit:'根骨', foc:'定力', critRate:'暴击率', critDamage:'暴伤', comboRate:'连击率', lifesteal:'吸血率', pierce:'穿甲率', freezeRate:'冰控率', counterRate:'反击率', dodgeRate:'闪避率', hitRate:'命中率', defensePercent:'防御%', hpPercent:'生命%' };
      for (const [key, val] of Object.entries(data.attrReward)) {
        if (val > 0) attrHtml += `<span style="margin-left:8px;">${specialNames[key] || key} +${val}</span>`;
      }
    }

    // 招式列表
    var tricksHtml = '';
    var allTricks = (GameData.tricks || []).filter(function(t) { return t && t.skillId === skillId; });
    if (allTricks.length > 0) {
      // 按阶段分组
      var stages = {};
      for (var ti = 0; ti < allTricks.length; ti++) {
        var tr = allTricks[ti];
        var stg = tr.stage || 1;
        if (!stages[stg]) stages[stg] = [];
        stages[stg].push(tr);
      }
      var stageOrder = Object.keys(stages).sort(function(a,b) { return a - b; });
      for (var si = 0; si < stageOrder.length; si++) {
        var stgNum = stageOrder[si];
        var stgTricks = stages[stgNum];
        var stgLabel = stgNum == 1 ? '入门' : stgNum == 2 ? '进阶' : stgNum == 3 ? '精通' : stgNum == 4 ? '圆满' : '第'+stgNum+'阶';
        var isUnlocked = currentStage >= stgNum;
        tricksHtml += '<div style="margin-bottom:8px; padding:6px; background:' + (isUnlocked ? 'rgba(100,180,100,0.08)' : 'rgba(0,0,0,0.04)') + '; border-left:3px solid ' + (isUnlocked ? '#4a8a4a' : '#aaa') + ';">';
        tricksHtml += '<div style="font-weight:bold; font-size:13px; color:' + (isUnlocked ? '#2d5a2d' : '#888') + ';">📌 ' + stgLabel + '阶段' + (isUnlocked ? ' ✅' : ' 🔒') + '</div>';
        for (var tj = 0; tj < stgTricks.length; tj++) {
          var tr2 = stgTricks[tj];
          var typeName = trickTypeNames[tr2.type] || tr2.type || '技能';
          var dmgText = tr2.damageMultiplier ? '伤害倍率：' + tr2.damageMultiplier.toFixed(1) + '倍' : '';
          var mpText = tr2.mpCost ? '消耗：💧' + tr2.mpCost : '';
          var cdText = tr2.cooldown ? '冷却：⏱' + tr2.cooldown + '回合' : '';
          var hpText = tr2.hpCostPercent ? '消耗：❤️' + tr2.hpCostPercent + '%' : '';
          var unlockText = '';
          if (tr2.basicSkillLevel) unlockText += '需基础武学 Lv.' + tr2.basicSkillLevel;
          if (tr2.sealCost) unlockText += (unlockText?'，':'') + '真章×' + tr2.sealCost;
          tricksHtml += '<div style="margin:4px 0; padding:4px 8px; background:rgba(255,255,255,0.6); border-radius:3px;">';
          tricksHtml += '<div style="font-weight:bold;">' + (tr2.name || tr2.id) + ' <span style="font-size:11px; color:#5a4a32;">[' + typeName + ']</span></div>';
          if (dmgText || mpText || hpText || cdText) {
            tricksHtml += '<div style="font-size:11px; color:#666;">' + [dmgText, mpText, hpText, cdText].filter(Boolean).join(' | ') + '</div>';
          }
          if (tr2.effectDesc) tricksHtml += '<div style="font-size:11px; color:#4a6a2a;">' + tr2.effectDesc + '</div>';
          if (unlockText) tricksHtml += '<div style="font-size:11px; color:#c87030;">🔓 ' + unlockText + '</div>';
          tricksHtml += '</div>';
        }
        tricksHtml += '</div>';
      }
    } else {
      tricksHtml = '<div style="color:#aaa; font-size:12px;">该武学暂无招式数据</div>';
    }

    const content = `
      <div style="line-height:1.6; font-size:13px; max-height:65vh; overflow-y:auto;">
        <p><strong style="font-size:16px;">${data.name}</strong> <span style="color:#aaa;">(${typeNames[data.type] || data.type} · ${catNames[data.category] || data.category})</span></p>
        <p style="color:#5a4a32; margin-bottom:4px;">${desc}</p>
        ${attrHtml ? '<p style="font-size:12px; color:#5a4a32;">' + attrHtml + '</p>' : ''}
        <hr style="margin:8px 0;">
        <p style="font-size:12px;">当前：Lv.${skill.level} / ${maxLevel} | 第${currentStage}阶段 · ${stageName}</p>
        <hr style="margin:8px 0;">
        <p style="font-weight:bold;">招式详情：</p>
        ${tricksHtml}
      </div>
      <div class="modal-buttons">
        <button class="btn" id="skill-detail-close">关闭</button>
      </div>`;
    ModalManager.show(content, '武学详情·' + data.name);
    document.getElementById('skill-detail-close').addEventListener('click', () => ModalManager.hide());
  },

  // 装备弹窗
  showEquipSkillModal(engine, ui, slot) {
    const player = engine.getState('player');
    const skills = player.skills || [];
    let availableSkills = [];

    if (slot === 'weapon' || slot === 'weapon2') {
      var otherSlot = slot === 'weapon' ? player.activeSkills.weapon2 : player.activeSkills.weapon;
      // F12：获取当前装备的武器类型用于预过滤
      var playerWeaponType = null;
      var playerWeaponEquip = player.equipment?.weapon;
      if (playerWeaponEquip) {
        var wepData = playerWeaponEquip._equipData || playerWeaponEquip.data || playerWeaponEquip;
        playerWeaponType = wepData?.type || wepData?.subType;
      }
      availableSkills = skills.filter(s => {
        const data = GameData.skills.find(sd => sd.id === s.id);
        if (!data) return false;
        // 基础武学不可装备到武器槽
        if (data.category === 'basic') return false;
        // 已装备在另一个槽位的武学不可重复装备
        if (s.id === otherSlot) return false;
        // F12：按当前武器类型预过滤（未装备武器则不过滤）
        if (!['sword','blade','staff','spear','dart'].includes(data.type)) return false;
        if (playerWeaponType && data.type !== playerWeaponType && data.type !== 'fist') return false;
        return true;
      });
    } else if (slot === 'fist') {
      availableSkills = skills.filter(s => {
        const data = GameData.skills.find(sd => sd.id === s.id);
        return data && data.type === 'fist';
      });
    } else if (slot === 'lightfoot') {
      availableSkills = skills.filter(s => {
        const data = GameData.skills.find(sd => sd.id === s.id);
        return data && data.type === 'lightfoot';
      });
    } else if (slot === 'internal' || slot === 'internal2') {
      var otherInternal = slot === 'internal' ? player.activeSkills.internal2 : player.activeSkills.internal;
      availableSkills = skills.filter(s => {
        const data = GameData.skills.find(sd => sd.id === s.id);
        if (!data || data.type !== 'internal') return false;
        if (s.id === otherInternal) return false;
        return true;
      });
    } else if (slot === 'auto') {
      // 自动判断
      availableSkills = skills.filter(s => {
        const data = GameData.skills.find(sd => sd.id === s.id);
        if (!data) return false;
        if (['fist','sword','blade','staff','spear','dart'].includes(data.type)) {
          if (data.type === 'fist') {
            return !player.activeSkills.fist;
          } else {
            return !player.activeSkills.weapon;
          }
        }
        return false;
      });
    }

    if (availableSkills.length === 0) { ToastManager.show('没有可装备的武学'); return; }

    let html = `<div style="max-height:300px; overflow-y:auto;">`;
    availableSkills.forEach(s => {
      const data = GameData.skills.find(sd => sd.id === s.id);
      html += `<div class="list-item"><span>${data?.name || SKILL_NAME_FALLBACK[s.id] || s.id} Lv.${s.level}</span><button class="btn-small confirm-equip-btn" data-skill-id="${s.id}">装备</button></div>`;
    });
    html += `</div><div class="modal-buttons"><button class="btn" id="equip-close">取消</button></div>`;
    ModalManager.show(html, '选择武学');
    document.getElementById('equip-close').addEventListener('click', () => ModalManager.hide());
    document.querySelectorAll('.confirm-equip-btn').forEach(btn => btn.addEventListener('click', (e) => {
      const skId = e.target.dataset.skillId;
      const sd = GameData.skills.find(s => s.id === skId);
      if (!sd) return;
      
      const player = engine.getState('player');
      const equipment = player.equipment || {};
      const weaponEquip = equipment.weapon;
      
      // 检查武器匹配
      if (sd.type !== 'fist' && sd.type !== 'lightfoot' && sd.type !== 'internal') {
        // 这是武器外功，检查装备的武器类型
        if (!weaponEquip) {
          ToastManager.show('请先装备对应类型的武器');
          return;
        }
        const weaponData = typeof weaponEquip === 'object' ? (weaponEquip._equipData || weaponEquip.data || weaponEquip) : GameData.equipmentBase?.find(e => e.id === (typeof weaponEquip === 'object' ? weaponEquip.id : weaponEquip));
        const weaponType = weaponData?.type || weaponData?.subType;
        if (weaponType !== sd.type) {
const weaponTypeNames = { sword: '剑', blade: '刀', staff: '棍', spear: '枪', dart: '暗器', fist: '拳脚' };
const skillTypeNames = { sword: '剑法', blade: '刀法', staff: '棍法', spear: '枪法', dart: '暗器', fist: '拳脚' };
          ToastManager.show(`${skillTypeNames[sd.type] || sd.type}需要装备${weaponTypeNames[sd.type] || sd.type}类武器`);
          return;
        }
      }
      
      if (sd.type === 'fist') {
        engine.setState('player.activeSkills.fist', skId);
        engine.setState('player.activeSkills.weapon', null);
        engine.setState('player.activeSkills.weapon2', null);
      } else if (['sword','blade','staff','spear','dart'].includes(sd.type)) {
        if (slot === 'weapon2') {
          engine.setState('player.activeSkills.weapon2', skId);
        } else {
          engine.setState('player.activeSkills.weapon', skId);
          engine.setState('player.activeSkills.fist', null);
        }
      } else if (sd.type === 'lightfoot') {
        engine.setState('player.activeSkills.lightfoot', skId);
      } else if (sd.type === 'internal') {
        if (slot === 'internal2') {
          engine.setState('player.activeSkills.internal2', skId);
        } else {
          engine.setState('player.activeSkills.internal', skId);
        }
      }
          const updatedPlayer = engine.getState("player");
          window.Utils.syncPlayerFull(updatedPlayer);
          engine.setState("player", updatedPlayer);
      ModalManager.hide();
      ui.renderPage('skill');
      ToastManager.show(`已装备 ${sd.name}`);
    }));
  },

  // 遗忘
  showForgetSkillModal(engine, ui, skillId) {
    const player = engine.getState('player');
    const skill = player.skills.find(s => s.id === skillId);
    const skillData = GameData.skills.find(sd => sd.id === skillId);
    if (!skill || !skillData) return;
    const hasPill = player.inventory?.some(item => item.id === 'item_forget_pill' && item.count > 0);
    if (!hasPill) { ToastManager.show('需要遗忘丹'); return; }
    let totalSpent = 0;
    for (let lv = 1; lv < skill.level; lv++) {
      let cost;
      if (skillData.category === 'basic') cost = window.Utils.calcBasicSkillCost(lv);
      else if (skillData.type === 'internal') cost = window.Utils.calcInternalCost(lv);
      else if (skillData.type === 'lightfoot') cost = window.Utils.calcLightfootCost(lv);
      else cost = window.Utils.calcCultivationCost(lv, player.comprehension || 10);
      totalSpent += cost;
    }
    const returnPotential = Math.floor(totalSpent * 0.3);
    const content = `<div style="line-height:1.8;"><p>确定遗忘「${skillData.name}」吗？</p><p>将返还 ${returnPotential} 潜能，消耗遗忘丹×1。</p></div><div class="modal-buttons"><button class="btn btn-primary" id="forget-confirm">确认</button><button class="btn" id="forget-cancel">取消</button></div>`;
    ModalManager.show(content, '遗忘武学');
    document.getElementById('forget-cancel').addEventListener('click', () => ModalManager.hide());
    document.getElementById('forget-confirm').addEventListener('click', () => {
      const pill = player.inventory.find(item => item.id === 'item_forget_pill');
      if (pill) pill.count--;
      if (pill && pill.count <= 0) player.inventory = player.inventory.filter(item => item.id !== 'item_forget_pill');
      player.skills = player.skills.filter(s => s.id !== skillId);
      if (player.activeSkills.fist === skillId) player.activeSkills.fist = null;
      if (player.activeSkills.weapon === skillId) player.activeSkills.weapon = null;
      if (player.activeSkills.weapon2 === skillId) player.activeSkills.weapon2 = null;
      if (player.activeSkills.lightfoot === skillId) player.activeSkills.lightfoot = null;
      if (player.activeSkills.internal === skillId) player.activeSkills.internal = null;
      if (player.activeSkills.internal2 === skillId) player.activeSkills.internal2 = null;
      player.potential += returnPotential;
      window.Utils.syncPlayerFull(player);  // P15：遗忘后同步属性+等级
      engine.setState('player', player);
      ModalManager.hide();
      ui.renderPage('skill');
      ToastManager.show(`已遗忘 ${skillData.name}，返还 ${returnPotential} 潜能`);
      engine.addLog(`你遗忘了${skillData.name}。`);
    });
  }
};