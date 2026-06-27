const MasteryData = {
  "basic_fist":      { s: { atk:5 },    d: { atk:15 },          r: { atk:30, parry:3 } },
  "basic_sword":     { s: { hit:1 },    d: { hit:3 },           r: { hit:5, swordDmg:5 } },
  "basic_blade":     { s: { crit:0.5 }, d: { crit:1.5 },        r: { crit:3, bladeDmg:5 } },
  "basic_staff":     { s: { def:5 },    d: { def:15 },          r: { def:30, thorns:5 } },
  "basic_whip":      { s: { dodge:0.5 },d: { dodge:1.5 },       r: { dodge:3, disarm:5 } },
  "basic_dart":      { s: { hit:1 },    d: { hit:3 },           r: { hit:5, dartCrit:5 } },
  "basic_lightfoot": { s: { dodge:1 },  d: { dodge:3 },         r: { dodge:5, init:10 } },
  "basic_internal":  { s: { mp:50 },    d: { mp:150 },          r: { mp:300, mpRegen:5 } },
  "literacy":        { s: { cost:2 },   d: { cost:5, int:1 },   r: { cost:10, int:3, luck:5 } },
  "cun_quan":        { s: { atk:10 },   d: { atk:25 },          r: { atk:50, fistCrit:3 } },
  "xiami_fist":      { s: { atk:8 },    d: { atk:20 },          r: { atk:40, counter:5 } },
  "shazhu_blade":    { s: { atk:15 },   d: { atk:35 },          r: { atk:60, beastDmg:15 } },
  "liumang_staff":   { s: { def:8 },    d: { def:20 },          r: { def:40, thorns:8 } },
  "caihua_sword":    { s: { dodge:1 },  d: { dodge:2 },         r: { dodge:4, oppDmg:10 } },
  "toushi_dart":     { s: { hit:1 },    d: { hit:2 },           r: { hit:5, dartAtk:10 } },
  "caoshangfei_lightfoot": { s: { dodge:1 }, d: { dodge:2 },    r: { dodge:5, init:8 } },
  "yongchun_fist":   { s: { atk:20 },   d: { atk:45 },          r: { atk:70, combo:3 } },
  "tangshi_sword":   { s: { atk:15 },   d: { atk:35 },          r: { atk:60, critDmg:8 } },
  "kuangfeng_blade": { s: { atk:20 },   d: { atk:40 },          r: { atk:65, spd:5 } },
  "nvwang_whip":     { s: { dodge:1.5 },d: { dodge:3 },         r: { dodge:6, disarm:10 } },
  "fuai_whip":       { s: { atk:12 },   d: { atk:30 },          r: { atk:55, crit:3 } },
  "qimei_staff":     { s: { def:12 },   d: { def:30 },          r: { def:55, block:5 } },
  "taibai_internal": { s: { mp:200 },   d: { mp:500 },          r: { mp:1000, swordDmg:10, luck:2 } },
  "taiji_fist":      { s: { def:15 },   d: { def:40 },          r: { def:80, taiChiMax:1 } },
  "taiji_sword":     { s: { atk:20 },   d: { atk:50 },          r: { atk:90, block:5 } },
  "taiji_blade":     { s: { atk:18 },   d: { atk:45 },          r: { atk:80, def:20 } },
  "taiji_lightfoot": { s: { dodge:2 },  d: { dodge:5 },         r: { dodge:8, init:15 } },
  "taiji_internal":  { s: { mp:300 },   d: { mp:800 },          r: { mp:1500, hpRegen:2, luck:2 } },
  "gaibang_fist":    { s: { atk:25 },   d: { atk:60 },          r: { atk:120, comboDmg:15 } },
  "gaibang_staff":   { s: { atk:22 },   d: { atk:55 },          r: { atk:100, disarm:8 } },
  "gaibang_lightfoot":{s: { dodge:2.5 },d: { dodge:6 },         r: { dodge:10, combo:3 } },
  "gaibang_internal":{ s: { mp:350 },   d: { mp:900 },          r: { mp:1800, mpRegen:8 } },
  "xueshan_fist":    { s: { atk:18 },   d: { atk:45 },          r: { atk:80, freezeRate:5 } },
  "xueshan_sword":   { s: { atk:22 },   d: { atk:55 },          r: { atk:100, frostDet:20 } },
  "xueshan_lightfoot":{s:{ dodge:2 },   d: { dodge:5 },         r: { dodge:9, freezeRes:30 } },
  "xueshan_internal":{ s: { mp:250 },   d: { mp:600 },          r: { mp:1200, def:30 } },
  "xuedao_fist":     { s: { atk:20 },   d: { atk:50 },          r: { atk:90, lifesteal:3 } },
  "xuedao_blade":    { s: { atk:25 },   d: { atk:60 },          r: { atk:110, lifesteal:5 } },
  "xuedao_lightfoot":{ s: { dodge:1.5 },d: { dodge:4 },         r: { dodge:7, lifesteal:3 } },
  "xuedao_internal": { s: { mp:200 },   d: { mp:500 },          r: { mp:1000, lowHpAtk:8 } },
  "yunv_fist":       { s: { atk:18 },   d: { atk:40 },          r: { atk:75, maleDmg:15 } },
  "yunv_sword":      { s: { atk:22 },   d: { atk:50 },          r: { atk:95, dodge:3 } },
  "yunv_whip":       { s: { atk:20 },   d: { atk:45 },          r: { atk:85, disarm:8 } },
  "yunv_lightfoot":  { s: { dodge:2.5 },d: { dodge:6 },         r: { dodge:10, counterDmg:15 } },
  "yunv_internal":   { s: { mp:300 },   d: { mp:700 },          r: { mp:1400, maleAD:10 } },
  "xiaoyao_fist":    { s: { atk:25 },   d: { atk:55 },          r: { atk:100, crit:5 } },
  "xiaoyao_lightfoot":{s:{ dodge:2 },   d: { dodge:5 },         r: { dodge:8, init:20 } },
  "xiaoyao_internal":{ s: { mp:350 },   d: { mp:800 },          r: { mp:1600, mpRegen:8 } },
  "liangyi_sword":   { s: { atk:30 },   d: { atk:70 },          r: { atk:130, crit:8 } },
  "taiji_wuji_internal":{ s:{ mp:400 }, d: { mp:1000 },         r: { mp:2000, taiChiMax:2, luck:2 } },
  "zhen_long_fist":  { s: { atk:35 },   d: { atk:80 },          r: { atk:150, combo:10 } },
  "dagou_staff":     { s: { atk:30 },   d: { atk:70 },          r: { atk:120, disarm:12 } },
  "feixue_sword":    { s: { atk:30 },   d: { atk:70 },          r: { atk:130, freezeRate:8 } },
  "hanbing_fist":    { s: { atk:28 },   d: { atk:65 },          r: { atk:120, freezeRate:10 } },
  "xuemo_blade":     { s: { atk:35 },   d: { atk:80 },          r: { atk:150, lifesteal:8 } },
  "xiuluo_blade":    { s: { atk:32 },   d: { atk:75 },          r: { atk:140, killHeal:15 } },
  "yunv_suxin_sword":{ s: { atk:30 },   d: { atk:70 },          r: { atk:130, maleDmg:20 } },
  "tiannv_whip":     { s: { atk:28 },   d: { atk:65 },          r: { atk:120, disarm:15 } },
  "beiming_internal":{ s: { mp:500 },   d: { mp:1200 },         r: { mp:2500, absorb:10 } },
  "lingbo_lightfoot":{ s: { dodge:3 },  d: { dodge:8 },         r: { dodge:15, absDodge:5, luck:3 } },
  "xiaowuxiang_internal":{ s:{ mp:400 },d: { mp:1000 },         r: { mp:2000, allStat:2 } },
  "tianshan_fist":   { s: { atk:32 },   d: { atk:75 },          r: { atk:140, crit:8 } },
  "baihong_fist":    { s: { atk:28 },   d: { atk:65 },          r: { atk:120, pen:10 } },
  "jiuyang_internal":{ s: { mp:600 },   d: { mp:1500 },         r: { mp:3000, hpRegen:3 } },
  "jiuyin_internal": { s: { mp:500 },   d: { mp:1200 },         r: { mp:2500, allStat:3 } },
  "jiuyin_claw":     { s: { atk:30 },   d: { atk:70 },          r: { atk:130, poison:10 } },
  "dugu_sword":      { s: { atk:40 },   d: { atk:100 },         r: { atk:180, pen:15 } },
  "rulai_fist":      { s: { atk:45 },   d: { atk:110 },         r: { atk:200, aoeDmg:10, luck:3 } },
  "liumai_fist":     { s: { atk:35 },   d: { atk:85 },          r: { atk:150, rangeDmg:15 } },
  "anran_fist":      { s: { atk:30 },   d: { atk:70 },          r: { atk:130, lowHpAtk:20 } },
  "tanzhi_dart":     { s: { atk:25 },   d: { atk:60 },          r: { atk:110, sureHit:5 } },
  "bawang_staff":    { s: { atk:35 },   d: { atk:80 },          r: { atk:140, crit:8 } },
  "jinshe_sword":    { s: { atk:25 },   d: { atk:60 },          r: { atk:110, dodge:5 } },
  "liuxing_sword":   { s: { atk:30 },   d: { atk:75 },          r: { atk:140, crit:10 } }
};

// 全局精通加成系数：0.6（自动缩放所有数值）
(function() {
  for (const key of Object.keys(MasteryData)) {
    const entry = MasteryData[key];
    for (const tier of ['s', 'd', 'r']) {
      if (!entry[tier]) continue;
      for (const stat of Object.keys(entry[tier])) {
        if (typeof entry[tier][stat] === 'number') {
          entry[tier][stat] = Math.floor(entry[tier][stat] * 0.6);
        }
      }
    }
  }
})();