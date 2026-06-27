// ==================== 系统提示等杂项文本 ====================
const TextPoolsSystem = {
  system: { 
    insufficientSilver: "银两不足。", insufficientGold: "金条不足。", insufficientPotential: "潜能不足。", insufficientMp: "内力不足。", inventoryFull: "背包已满，无法获得物品。", levelTooLow: "等级不足，无法进入。", ticketMissing: "缺少门票：{ticketName}。", cooldown: "{skillName} 还在冷却中。", skillMaxLevel: "{skillName} 已达最高等级。", conditionNotMet: "条件不满足。", saveSuccess: "存档成功。", loadSuccess: "读档成功。", resetConfirm: "确定要重置游戏吗？所有进度将丢失。", rebirthConfirm: "确定要轮回重生吗？你将失去当前等级和大部分武学。" 
  },
  ui: { 
    status: "状态", map: "地图", skill: "武学", bag: "背包", quest: "任务", social: "社交", activity: "活动", system: "系统", attack: "攻击", trick: "绝招", item: "物品", escape: "逃跑", equip: "装备", unequip: "卸下", cultivate: "修炼", upgrade: "升级", confirm: "确认", cancel: "取消", close: "关闭" 
  },
  meridian: { 
    upgradeSuccess: "你成功打通了{meridianName}第{level}级！", upgradeFail: "真元不足，无法升级{meridianName}。", restrictionHint: "经脉等级差不能超过2级，且冲脉与任督二脉平均等级差不能超过1级。" 
  },
  rebirth: { 
    guide: "你触摸轮回之秘，是否要放弃一切，重获新生？", confirm: "轮回后等级重置为1，大部分武学清空。你将获得属性点和真元，并可选择保留一本绝学。", success: "你历经轮回，重获新生。前世记忆化作无名笔记，将在日后逐步领悟。", preserveUltimate: "请选择一本要保留的绝学：", preservedHint: "该绝学将重置为1级，但修炼消耗降低30%，等级上限+50，伤害倍率永久+3%/轮回。" 
  },
  offline: { 
    welcome: "欢迎回来，{playerName}。", offlineTime: "你离开江湖已有 {hours} 小时 {minutes} 分钟。", gains: "离线期间，你潜心修炼，获得潜能 {potential} 点；自动采集获得材料若干；镖局分红获得银两 {silver} 两。", luckTrigger: "福缘触发：你在路边捡到了 {itemName}！", claim: "领取收益" 
  },
  partner: { 
    care: "{partnerName} 为你准备了 {itemName}，叮嘱你在江湖上小心。", dualCultivate: "你与 {partnerName} 双修，双方内力都有所精进。获得潜能 {potential} 点。", assist: "{partnerName} 应召前来助战！", assistEnd: "{partnerName} 助战时间结束，返回了住所。" 
  },
  marriage: { 
    propose: "你向 {partnerName} 求婚：「愿执子之手，与子偕老。」", proposeAccept: "{partnerName} 含羞点头：「我愿意。」", proposeReject: "{partnerName} 摇了摇头：「你我缘分未到。」", wedding: "在亲朋好友的见证下，你与 {partnerName} 喜结连理。获得称号「{partnerName}的伴侣」。", divorce: "你与 {partnerName} 和离，从此一别两宽。", widowed: "{partnerName} 不幸离世，你悲痛欲绝。习得「黯然销魂掌」的契机出现了……" 
  },
  signIn: { 
    success: "签到成功！获得 {rewards}。", alreadySigned: "今日已签到。", consecutive: "已连续签到 {days} 天。" 
  },
  leaderboard: { 
    virtual_dugu: "独孤求败·剑魔", virtual_shen: "沈万三·富甲天下", virtual_sweeper: "扫地僧·深藏不露", desc: "与本机历史数据和虚拟角色对比。" 
  },
  secretAchievement: {
    secret_01: "「谁说虾米不能成龙？」——你已领悟虾米拳法的精髓。",
    secret_02: "「真正的穷光蛋。」——身无分文，无物可卖。",
    secret_03: "「连自己都不放过。」——对自己使用爆竹10次。",
    secret_04: "「下流！」——偷看洗澡被发现，被小龙女追杀。",
    secret_05: "「今朝有酒今朝醉。」——喝掉李白赠送的所有美酒。",
    secret_06: "「你就是传说中的屠龙少年？」——对青龙造成最后一击。",
    secret_07: "「福报啊，福报。」——连续30天完成所有日常任务。",
    secret_08: "「阳寿玩游戏？」——触发概率低于1%的奇遇。",
    secret_09: "「你的脸黑得发亮。」——连续100次洗练未出橙色以上词条。",
    secret_10: "开发者留言：「别点了，快去修炼！」"
  },
  gather: { 
    success: "你采集到了 {itemName} × {count}。", rare: "你眼前一亮，发现了一株珍贵的 {itemName}！", fail: "采集失败，你什么也没有得到。", exhausted: "这里的资源已经被采光了，需要等待刷新。" 
  },
  craft: { 
    success: "你成功制作了 {itemName} × {count}。", fail: "制作失败，材料损耗。" 
  },
  autoBattle: { 
    strategyChanged: "自动战斗策略切换为：{strategy}。", balanced: "均衡", conservative: "保守", aggressive: "激进" 
  },
  reforge: { 
    start: "开始洗练装备……", result: "洗练完成！词条已更新。", lockedHint: "锁定词条需要消耗金条。" 
  },
  ticket: { 
    consumeConfirm: "确定要消耗 {ticketName} ×1 进入 {dungeonName} 吗？", consumeSuccess: "你使用了 {ticketName}，进入了 {dungeonName}。", insufficient: "缺少门票 {ticketName}，无法进入。" 
  },
  recharge: { 
    claimGold: "领取成功！获得 200 金条。", claimSilver: "领取成功！获得 10,000 银两。", claimPotential: "领取成功！获得 10,000 潜能。", claimAll: "领取成功！获得 200 金条、10,000 银两、10,000 潜能。", hint: "本游戏为单机测试版，所有领取不限次数。" 
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TextPoolsSystem;
}
window.TextPoolsSystem = TextPoolsSystem;