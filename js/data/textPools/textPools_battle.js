// ==================== 战斗文本描述 ====================
const TextPoolsBattle = {
  attack: {
    fist: {
      hit: [
        "你沉腰坠肘，一拳冲出，正中{enemy}！造成 {damage} 点伤害。",
        "你踏步上前，一记踢腿扫向{enemy}下盘！造成 {damage} 点伤害。",
        "你拳脚并用，连续数招打得{enemy}节节后退！造成 {damage} 点伤害。",
        "你右掌蓄力，猛然推出，掌风直扑{enemy}面门！造成 {damage} 点伤害。",
        "你身形一转，反手一拳挥出，正中{enemy}肩头！造成 {damage} 点伤害。"
      ],
      miss: [
        "{enemy} 身形一晃，躲开了你的拳头。",
        "你一拳挥出，却只擦过{enemy}的衣角。",
        "{enemy} 轻巧地避开了你的攻击。",
        "你的招式被{enemy}看破，轻松闪过。"
      ],
      crit: [
        "你眼中精光一闪，一拳正中{enemy}要害！暴击！造成 {damage} 点伤害！",
        "你这一拳势大力沉，{enemy}躲闪不及！暴击！造成 {damage} 点伤害！",
        "你抓住{enemy}破绽，拳劲如怒涛般轰出！暴击！造成 {damage} 点伤害！"
      ]
    },
    sword: {
      hit: [
        "你挺剑直刺，剑光如电，刺中{enemy}！造成 {damage} 点伤害。",
        "你长剑一撩，剑锋斜削而上，在{enemy}身上划出一道伤口！造成 {damage} 点伤害。",
        "你剑法稳健，一剑劈下，势大力沉！造成 {damage} 点伤害。",
        "你手腕轻抖，剑尖化作三点寒星，刺向{enemy}！造成 {damage} 点伤害。"
      ],
      miss: [
        "{enemy} 侧身一闪，你的剑锋堪堪擦过。",
        "你一剑刺出，却只刺中了空气。",
        "{enemy} 身形飘忽，你的剑招尽数落空。"
      ],
      crit: [
        "你剑势陡然凌厉，一剑刺中{enemy}心口！暴击！造成 {damage} 点伤害！",
        "剑光一闪，{enemy}身上血花飞溅！暴击！造成 {damage} 点伤害！",
        "你使出精妙剑招，一剑封喉！暴击！造成 {damage} 点伤害！"
      ]
    },
    blade: {
      hit: [
        "你挥刀猛劈，刀光如匹练，斩在{enemy}身上！造成 {damage} 点伤害。",
        "你横刀一砍，刀势凶狠，{enemy}举臂格挡却被震退！造成 {damage} 点伤害。",
        "你刀法刚猛，一刀斩下，虎虎生风！造成 {damage} 点伤害。",
        "你踏步欺身，反手一刀撩起，刀光过处血花溅！造成 {damage} 点伤害。"
      ],
      miss: [
        "你一刀劈下，{enemy}却早已跃开。",
        "刀锋划过，只砍中{enemy}的残影。",
        "{enemy} 兵器一格，将你的刀势卸到一旁。"
      ],
      crit: [
        "你怒吼一声，刀势暴涨，一刀深深斩入{enemy}身体！暴击！造成 {damage} 点伤害！",
        "刀光如雷霆般闪过，{enemy}身上出现一道深可见骨的伤口！暴击！造成 {damage} 点伤害！",
        "你抓住{enemy}破绽，全力一刀劈下！暴击！造成 {damage} 点伤害！"
      ]
    },
    staff: {
      hit: [
        "你长棍横扫，棍风呼啸，狠狠砸中{enemy}！造成 {damage} 点伤害。",
        "你棍尖疾点，戳向{enemy}胸口，内力透棍而出！造成 {damage} 点伤害。",
        "你棍法大开大合，一棍砸下，势如泰山压顶！造成 {damage} 点伤害。"
      ],
      miss: [
        "你一棍扫出，{enemy}低头避过。",
        "{enemy} 看准棍势，轻巧地跳到一旁。"
      ],
      crit: [
        "你棍法陡然加速，一棍正中{enemy}脑门！暴击！造成 {damage} 点伤害！",
        "你运足内力，长棍带着破空声砸下！暴击！造成 {damage} 点伤害！"
      ]
    },
    whip: {
      hit: [
        "你长鞭一抖，鞭梢如灵蛇出洞，抽中{enemy}！造成 {damage} 点伤害。",
        "你手腕一转，长鞭缠绕抽击，在{enemy}身上留下血痕！造成 {damage} 点伤害。",
        "你鞭法凌厉，一鞭抽出，破空有声！造成 {damage} 点伤害。"
      ],
      miss: [
        "你长鞭挥出，{enemy}向后一跃，轻松避开。",
        "鞭梢在空中打了个空，未能触及{enemy}。"
      ],
      crit: [
        "你鞭法忽变，一鞭抽中{enemy}要害！暴击！造成 {damage} 点伤害！",
        "长鞭如毒蛇般精准，狠狠咬中{enemy}！暴击！造成 {damage} 点伤害！"
      ]
    },
    spear: {
      hit: [
        "你挺枪直刺，枪出如龙，正中{enemy}！造成 {damage} 点伤害。",
        "你长枪横扫，枪风呼啸，打得{enemy}连连后退！造成 {damage} 点伤害。",
        "你枪法凌厉，一枪刺出，{enemy}避无可避！造成 {damage} 点伤害。"
      ],
      miss: [
        "{enemy} 侧身闪过，你的枪尖堪堪擦过。",
        "你一枪刺出，却只刺中了空气。"
      ],
      crit: [
        "你枪势如虹，一枪贯穿{enemy}！暴击！造成 {damage} 点伤害！",
        "枪尖一点寒芒先到，随后枪出如龙！暴击！造成 {damage} 点伤害！"
      ]
    },
    dart: {
      hit: [
        "你手腕一抖，暗器破空而出，正中{enemy}！造成 {damage} 点伤害。",
        "你指尖一弹，暗器悄无声息飞出，钉在{enemy}身上！造成 {damage} 点伤害。",
        "你身形一晃，暗器已从刁钻角度射出！造成 {damage} 点伤害。"
      ],
      miss: [
        "暗器飞出，{enemy}侧头闪过。",
        "{enemy} 挥动兵器，将暗器击落。"
      ],
      crit: [
        "你暗器手法精妙，一击命中{enemy}死穴！暴击！造成 {damage} 点伤害！",
        "暗器带着劲风，深深没入{enemy}身体！暴击！造成 {damage} 点伤害！"
      ]
    },
    enemy: {
      hit: [
        "{enemy} 向你扑来，造成了 {damage} 点伤害！",
        "{enemy} 发起猛攻，对你造成 {damage} 点伤害！",
        "{enemy} 一击命中，你损失了 {damage} 点生命。",
        "{enemy} 身形一晃，已到你面前，一招狠辣！造成 {damage} 点伤害。",
        "{enemy} 趁你不备，突施冷箭！造成 {damage} 点伤害。"
      ],
      miss: [
        "{enemy} 的攻击落空了！",
        "你灵巧地躲开了{enemy}的进攻。",
        "{enemy} 一击未中，你毫发无伤。",
        "你身形微侧，{enemy}的招式擦身而过。",
        "你眼明手快，堪堪闪过{enemy}的攻击！"
      ],
      crit: [
        "{enemy} 眼中凶光一闪，一击正中你的破绽！暴击！造成 {damage} 点伤害！",
        "{enemy} 攻势陡然凌厉，你猝不及防！暴击！造成 {damage} 点伤害！",
        "{enemy} 使出了全力一击！暴击！造成 {damage} 点伤害！"
      ],
      kill: [
        "{enemy} 仰天长啸，你无力再战……",
        "{enemy} 发出胜利的咆哮！",
        "你的视线渐渐模糊，{enemy}的身影越来越远……"
      ],
      slain: [
        "{enemy} 发出一声惨叫，轰然倒地！",
        "{enemy} 在你最后一击下灰飞烟灭！",
        "{enemy} 挣扎了几下，终于不再动弹。",
        "你收招而立，{enemy}已倒在血泊之中。"
      ],
      defeat: [
        "你击败了{enemy}！",
        "{enemy} 不是你的对手！",
        "你胜了！{enemy}败退而去。"
      ]
    },
    enemyTypes: {
      beast: {
        hit: [
          "{enemy} 张开血盆大口，向你咬来！造成 {damage} 点伤害。",
          "{enemy} 利爪一挥，在你身上留下几道血痕！造成 {damage} 点伤害。",
          "{enemy} 低吼一声，猛地撞向你！造成 {damage} 点伤害。"
        ],
        miss: [
          "{enemy} 扑了个空，在地上打了个滚。",
          "你侧身一闪，{enemy}的利爪只抓到空气。"
        ]
      },
      bandit: {
        hit: [
          "{enemy} 挥刀砍来，刀风凌厉！造成 {damage} 点伤害。",
          "{enemy} 一声大喝，手中兵器直取你要害！造成 {damage} 点伤害。",
          "{enemy} 狞笑着发起猛攻！造成 {damage} 点伤害。"
        ],
        miss: [
          "你格开{enemy}的兵器，化解了这招。",
          "{enemy} 一刀劈空，踉跄了一步。"
        ]
      },
      cultist: {
        hit: [
          "{enemy} 口中念念有词，一股诡异力量向你袭来！造成 {damage} 点伤害。",
          "{enemy} 双掌泛起血色，一掌印在你的胸口！造成 {damage} 点伤害。",
          "{enemy} 以诡异的身法欺近，掌力阴毒！造成 {damage} 点伤害。"
        ],
        miss: [
          "你识破了{enemy}的诡异步法，及时避开。",
          "{enemy} 的血掌打了个空，空气都为之凝滞。"
        ]
      },
      undead: {
        hit: [
          "{enemy} 发出凄厉的嘶吼，骨爪抓向你！造成 {damage} 点伤害。",
          "{enemy} 空洞的眼眶中绿光一闪，你感到一阵寒意！造成 {damage} 点伤害。",
          "{enemy} 无视疼痛地冲来，疯狂攻击！造成 {damage} 点伤害。"
        ],
        miss: [
          "{enemy} 动作僵硬，被你轻易闪过。",
          "你一剑逼退{enemy}，它的骨爪只抓到残影。"
        ]
      },
      elemental: {
        hit: [
          "{enemy} 凝聚元素之力，一道冲击波向你袭来！造成 {damage} 点伤害。",
          "{enemy} 周身元素翻涌，将你震退！造成 {damage} 点伤害。",
          "{enemy} 化作一团元素洪流，向你席卷而来！造成 {damage} 点伤害。"
        ],
        miss: [
          "{enemy} 的元素攻击被你灵巧地躲开。",
          "你预判了{enemy}的攻击轨迹，轻松避开。"
        ]
      },
      dragon: {
        hit: [
          "{enemy} 龙威爆发，利爪撕裂长空！造成 {damage} 点伤害。",
          "{enemy} 龙尾横扫，你被震得气血翻涌！造成 {damage} 点伤害。",
          "{enemy} 一口龙息喷吐而出！造成 {damage} 点伤害。"
        ],
        miss: [
          "你险之又险地躲过了{enemy}的致命一击！",
          "{enemy} 的龙爪拍下，你堪堪滚开。"
        ]
      }
    }
  },
    trick: {
      trick_tj_lanquewei: [
        "你双手虚抱，一招「揽雀尾」搭上{enemy}手臂，借力打力，将对方的力道尽数返还！造成 {damage} 点伤害。",
        "你以静制动，待{enemy}招式用老，手腕一翻，「揽雀尾」将其狠狠甩出！造成 {damage} 点伤害。"
      ],
      trick_tj_yunshou: [
        "你双手如穿花蝴蝶，「云手」连消带打，在{enemy}身上连拍数掌，造成 {damage} 点伤害，并进入招架姿态！",
        "你脚踏九宫，双手划出圆弧，「云手」卸尽攻势，反手一掌击中胸口！造成 {damage} 点伤害。"
      ],
      trick_tj_banlanchui: [
        "你左手一搬，右手一拦，进步一拳如重锤击出！「搬拦捶」！造成 {damage} 点伤害，劲力直透内腑！",
        "你拳势如搬山，拦劲如铁闸，最后一捶携风雷之势轰在{enemy}身上！造成 {damage} 点伤害。"
      ],
      trick_tj_zhidongdaxi: [
        "你剑走偏锋，「指东打西」虚虚实实，令{enemy}防不胜防！造成 {damage} 点伤害，命中降低。",
        "你剑势忽快忽慢，「指东打西」让{enemy}眼花缭乱，一剑已刺中要害！造成 {damage} 点伤害。"
      ],
      trick_tj_yuanzhuanruyi: [
        "你剑势圆转，「圆转如意」划出太极圆弧，剑气绵绵不绝，造成 {damage} 点伤害，并回复内力。",
        "你长剑一圈，「圆转如意」剑光化作太极圆弧，将{enemy}笼罩其中！造成 {damage} 点伤害。"
      ],
      trick_tj_xianrenzhilu: [
        "你剑尖一点，「仙人指路」剑气破空，{enemy}避无可避！造成 {damage} 点伤害。",
        "你剑法如仙，「仙人指路」一剑刺出，{enemy}只觉眼前一花，剑已及身！造成 {damage} 点伤害。"
      ],
      trick_tj_pifengzhanchi: [
        "你刀势虚无，「劈风展翅」一刀劈下，刀锋已至{enemy}身前！造成 {damage} 点伤害。",
        "你刀身轻颤，化作刀影，「劈风展翅」附加破甲效果！造成 {damage} 点伤害。"
      ],
      trick_tj_liuxingganyue: [
        "你刀随身转，「流星赶月」一刀快如闪电！造成 {damage} 点伤害，本回合闪避大增。",
        "你刀法如流星，「流星赶月」一刀斩出，身形飘忽！造成 {damage} 点伤害。"
      ],
      trick_tj_mantianfeixue: [
        "你刀法如云似雾，「满天飞雪」刀光笼罩，令{enemy}眼花缭乱！造成 {damage} 点伤害，无视大量防御。",
        "你刀势展开，刀光如满天飞雪，「满天飞雪」一刀斩下！造成 {damage} 点伤害。"
      ],
      trick_gb_kanglong: [
        "你深吸一口气，双掌齐出，「亢龙有悔」金色巨龙呼啸而出，狠狠撞向{enemy}！造成 {damage} 点伤害。",
        "你掌力排山倒海，「亢龙有悔」一掌震得{enemy}气血翻涌！造成 {damage} 点伤害。"
      ],
      trick_gb_jianlong: [
        "你掌力雄浑，「见龙在田」一掌拍出，势不可挡，造成 {damage} 点伤害，防御如纸！",
        "你掌法刚猛，「见龙在田」一掌击出，无视{enemy}大量防御！造成 {damage} 点伤害。"
      ],
      trick_gb_lishe: [
        "你大步上前，「利涉大川」掌劲如怒涛奔涌，{enemy}被震得连连后退！造成 {damage} 点伤害。",
        "你掌法如潮，「利涉大川」一掌接一掌，必定触发连击！造成 {damage} 点伤害。"
      ],
      trick_gb_bangdashuangquan: [
        "你竹棒翻飞，「棒打双犬」连消带打，逼得{enemy}手忙脚乱！造成 {damage} 点伤害。",
        "你棒尖轻点，「棒打双犬」精准刺中手腕，险些缴械！造成 {damage} 点伤害。"
      ],
      trick_gb_tianxiawugou: [
        "你棍影铺天盖地，「天下无狗」一棍扫出，{enemy}无所遁形！造成 {damage} 点伤害。",
        "你棍法如游龙，「天下无狗」无视防御，一棍重击！造成 {damage} 点伤害。"
      ],
      trick_gb_dagoudazhen: [
        "你棒法施展开来，如千军万马，「打狗大阵」将{enemy}团团围住！造成 {damage} 点伤害。",
        "你棍影重重，四面八方皆是棒影，「打狗大阵」令敌眼花缭乱！造成 {damage} 点伤害。"
      ],
      trick_xs_zhemei: [
        "你双手寒气森森，「折梅式」扣住{enemy}关节，冰寒之力侵入体内！造成 {damage} 点伤害，{enemy}被冻僵了！",
        "你手法迅捷，「折梅」连拿带打，寒气逼人！造成 {damage} 点伤害。"
      ],
      trick_xs_xueluowusheng: [
        "你掌风如冰雪扑面，「雪落无声」一掌按在胸口，冻意蔓延！造成 {damage} 点伤害，附加霜寒。",
        "你手法无声，「雪落无声」一掌拍出，{enemy}身上覆上一层寒霜！造成 {damage} 点伤害。"
      ],
      trick_xs_bingfengdiche: [
        "你双掌齐出，寒气凝聚，「冰封地彻」！{enemy}周身结起厚厚冰层！造成 {damage} 点伤害，并被冰冻。",
        "你双手化作冰晶，「冰封地彻」一抓之下，{enemy}关节冻结！造成 {damage} 点伤害。"
      ],
      trick_xs_bingfengsanchi: [
        "你剑锋过处，寒霜凝结，「冰封三尺」在{enemy}身上留下一道冰痕！造成 {damage} 点伤害，附加霜寒。",
        "你剑势凌厉如寒风，「冰封三尺」剑光过处，{enemy}动作一滞！造成 {damage} 点伤害。"
      ],
      trick_xs_fengxuemanian: [
        "你剑势展开，如漫天风雪，「风雪漫天」将{enemy}笼罩其中！造成 {damage} 点伤害，霜寒加剧。",
        "你剑法大开大合，「风雪漫天」剑影笼罩，寒意阵阵！造成 {damage} 点伤害。"
      ],
      trick_xs_xuebeng: [
        "你剑势一引，{enemy}体内霜寒之力瞬间爆发！「雪崩」！造成 {damage} 点伤害。",
        "你一剑挥出，剑气如雪崩倾泻，「雪崩」之势不可挡！造成 {damage} 点伤害。"
      ],
      trick_xd_xueshouyin: [
        "你掌风带血，「血手印」一掌拍出，掌劲阴毒，嗜血而回！造成 {damage} 点伤害。",
        "你双手化作血影，「血手印」正中{enemy}，一股吸力传来！造成 {damage} 点伤害。"
      ],
      trick_xd_xueshazhang: [
        "你掌力狠辣，「血煞掌」正中{enemy}，血光迸现！造成 {damage} 点伤害。",
        "你掌法凶残，「血煞掌」一击若能毙敌，将回复大量生命！造成 {damage} 点伤害。"
      ],
      trick_xd_xuemojiangshi: [
        "你周身血气翻涌，「血魔降世」一掌击出，血光冲天！造成 {damage} 点伤害，吸血效果翻倍。",
        "你如血魔降世，「血魔降世」掌力阴邪，疯狂吸取{enemy}鲜血！造成 {damage} 点伤害。"
      ],
      trick_xd_xueyingzhan: [
        "你刀光如血，「血影斩」一刀掠过，鲜血飞溅！造成 {damage} 点伤害，并吸取生命。",
        "你刀法迅捷，「血影斩」一刀斩出，刀身饮血！造成 {damage} 点伤害。"
      ],
      trick_xd_xueguangyishan: [
        "你身形一闪，刀光乍现，「血光一闪」！{enemy}身上血如泉涌！造成 {damage} 点伤害。",
        "你低吼一声，「血光一闪」刀势快如闪电！造成 {damage} 点伤害。"
      ],
      trick_xd_xuerenzhan: [
        "你眼中血光大盛，「血刃斩」一刀斩出，杀气凛然！必定暴击！造成 {damage} 点伤害。",
        "你刀势凶狠，「血刃斩」刀刀见血，越战越狂！造成 {damage} 点伤害。"
      ],
      trick_yn_yizhongxiangsi: [
        "你掌法优雅，「一种相思」轻飘飘一掌，却让{enemy}心中莫名一痛！造成 {damage} 点伤害。",
        "你素手纤纤，「一种相思」掌劲暗藏，{enemy}心神微荡！造成 {damage} 点伤害。"
      ],
      trick_yn_caixiameitou: [
        "你掌势连绵，「才下眉头」掌劲暗藏，降低{enemy}攻击！造成 {damage} 点伤害。",
        "你掌法轻柔，「才下眉头」一掌拍出，{enemy}只觉内力不畅！造成 {damage} 点伤害。"
      ],
      trick_yn_queshangxintou: [
        "你掌法如行云流水，「却上心头」一掌拍出，同时吸取生命！造成 {damage} 点伤害。",
        "你素心一掌，「却上心头」看似轻柔，实则暗劲汹涌，并回复自身！造成 {damage} 点伤害。"
      ],
      trick_yn_chunfengfurenzui: [
        "你剑法轻灵，「春风拂人醉」一剑刺出，剑光如春风拂面，却暗藏杀机！造成 {damage} 点伤害。",
        "你剑招轻盈，「春风拂人醉」若上回合闪避则威力倍增！造成 {damage} 点伤害。"
      ],
      trick_yn_liuyesuirenxiao: [
        "你身法如柳，「柳叶随人笑」剑随身转，轻灵飘逸！造成 {damage} 点伤害，闪避大增。",
        "你剑法姿态优美，「柳叶随人笑」剑光闪烁，难以命中！造成 {damage} 点伤害。"
      ],
      trick_yn_caidiezhuorenyi: [
        "你剑尖颤动，「彩蝶灼人衣」如彩蝶穿花，美丽而致命！造成 {damage} 点伤害。",
        "你剑走轻灵，「彩蝶灼人衣」必定触发闪避增伤，对男性更是致命！造成 {damage} 点伤害。"
      ],
      trick_yn_manyinzhulian: [
        "你长鞭如花蔓缠绕，「蔓引株连」缠住{enemy}兵器，猛地一拉！造成 {damage} 点伤害。",
        "你鞭法缭绕，「蔓引株连」一鞭抽出，概率缴械！造成 {damage} 点伤害。"
      ],
      trick_yn_wanziyanhong: [
        "你鞭影缤纷，「万紫嫣红」长鞭如百花绽放，束缚{enemy}行动！造成 {damage} 点伤害。",
        "你鞭法华丽，「万紫嫣红」一鞭抽出，概率束缚！造成 {damage} 点伤害。"
      ],
      trick_yn_hualuoliuhong: [
        "你鞭法如落花，「花落流红」一鞭抽出，同时判定缴械与束缚！造成 {damage} 点伤害。",
        "你长鞭如灵蛇，「花落流红」鞭影重重，{enemy}防不胜防！造成 {damage} 点伤害。"
      ],
      trick_xy_qishangzongjue: [
        "你一拳击出，「七伤总诀」拳劲蕴含七种内伤之力，{enemy}面露痛苦之色！造成 {damage} 点伤害。",
        "你拳势刚猛，「七伤总诀」拳力直透心肺，同时自身也微微一颤！造成 {damage} 点伤害。"
      ],
      trick_xy_sunxinjue: [
        "你拳势如刀，「损心诀」一拳击中{enemy}心脉，附加内伤！造成 {damage} 点伤害。",
        "你拳劲暗藏，「损心诀」伤敌先伤己，{enemy}攻击大幅降低！造成 {damage} 点伤害。"
      ],
      trick_xy_shangfeijue: [
        "你拳劲如锥，「伤肺诀」一拳击出，内伤持续三回合！造成 {damage} 点伤害。",
        "你拳法狠辣，「伤肺诀」重创{enemy}，部分伤害化为护盾！造成 {damage} 点伤害。"
      ],
      trick_ly_jipoxukong: [
        "你双剑齐出，「极破虚空」剑气撕裂长空！造成 {damage} 点伤害，暴击率大增。",
        "你左手阴剑右手阳剑，「极破虚空」剑气纵横！造成 {damage} 点伤害。"
      ],
      trick_ly_jidaohuigui: [
        "你剑势收敛，「极道回归」一剑斩出，太极劲尽数爆发！造成 {damage} 点伤害。",
        "你剑分阴阳，「极道回归」一剑封喉，消耗太极劲造成额外伤害！造成 {damage} 点伤害。"
      ],
      trick_ly_yinyangnizhuan: [
        "你阴阳逆转，「阴阳逆转」剑光如太极流转，伤敌愈己！造成 {damage} 点伤害。",
        "你双剑齐出，一黑一白剑芒交织，「阴阳逆转」破尽敌人防御！造成 {damage} 点伤害。"
      ],
      trick_zl_longzhanyuyie: [
        "你怒吼一声，「龙战于野」掌出如龙，金龙盘旋！必定连击！造成 {damage} 点伤害。",
        "你周身内力汹涌，「龙战于野」一掌击出，威势震天！造成 {damage} 点伤害。"
      ],
      trick_zl_shichengliulong: [
        "你双掌连环，「时乘六龙」掌影铺天盖地，连续重击！造成 {damage} 点伤害。",
        "你掌法如龙，「时乘六龙」一掌接一掌，连击可触发两次！造成 {damage} 点伤害。"
      ],
      trick_zl_diyangchufan: [
        "你掌力排山倒海，「羝羊触蕃」一掌将{enemy}轰飞！造成 {damage} 点伤害，无视大量防御。",
        "你怒吼一声，掌力化作龙形，「羝羊触蕃」一掌破防！造成 {damage} 点伤害。"
      ],
      trick_fx_xueluowushengji: [
        "你剑尖凝霜，「雪落无声·极」一剑刺出，引爆敌人体内寒气！造成 {damage} 点伤害。",
        "你剑光如雪，「雪落无声·极」无声无息，霜寒尽爆！造成 {damage} 点伤害。"
      ],
      trick_fx_bingfengtiandi: [
        "你剑光如飞雪，「冰封天地」剑势笼罩之处，万物冻结！造成 {damage} 点伤害。",
        "你一剑挥出，寒气凝成冰晶，「冰封天地」！造成 {damage} 点伤害。"
      ],
      trick_fx_feixuemanian: [
        "你一剑挥出，寒气凝成冰晶，「飞雪漫天」霜寒尽数炸裂！造成 {damage} 点伤害。",
        "你剑势如飞雪，「飞雪漫天」剑光笼罩全场！造成 {damage} 点伤害。"
      ],
      trick_hb_hanbingyizhang: [
        "你掌心凝聚寒冰之气，「寒冰一掌」正中{enemy}，瞬间冻僵！造成 {damage} 点伤害。",
        "你掌力阴寒，「寒冰一掌」拍出，{enemy}身上结起冰霜！造成 {damage} 点伤害。"
      ],
      trick_hb_mianzhangbingfeng: [
        "你掌力阴寒无比，「绵掌冰封」掌劲入体，{enemy}四肢僵硬！冰冻延长，防御降低。造成 {damage} 点伤害。",
        "你掌法绵密，「绵掌冰封」一掌接一掌，{enemy}被彻底冻住！造成 {damage} 点伤害。"
      ],
      trick_xm_xuehaiwuya: [
        "你双目赤红，「血海无涯」一刀劈下，血光如海！造成 {damage} 点伤害，吸血翻倍。",
        "你刀身泛起血色，「血海无涯」一刀斩出，鲜血如泉涌！造成 {damage} 点伤害。"
      ],
      trick_xm_xuemojiangshidao: [
        "你如血魔降世，「血魔降世·刀」一刀斩出，天地变色！造成 {damage} 点伤害。",
        "你周身血气翻涌，「血魔降世·刀」低血时威力倍增！造成 {damage} 点伤害。"
      ],
      trick_xm_shixuekuangdao: [
        "你周身血气翻涌，「嗜血狂刀」从敌人身上吸走鲜血化为己用！造成 {damage} 点伤害。",
        "你眼中血芒大盛，「嗜血狂刀」疯狂吸取{enemy}生命！造成 {damage} 点伤害。"
      ],
      trick_xl_xiuluozhan: [
        "你杀气腾腾，「修罗斩」一刀毙敌，鲜血涌入体内！造成 {damage} 点伤害。",
        "你刀法如修罗，「修罗斩」若击杀敌人则回复大量生命！造成 {damage} 点伤害。"
      ],
      trick_xl_xueshadao: [
        "你刀法如修罗临凡，「血煞刀」斩出，对残血敌人伤害倍增！造成 {damage} 点伤害。",
        "你刀势狠辣，「血煞刀」一刀斩下，必定暴击！造成 {damage} 点伤害。"
      ],
      trick_ys_shuangjianhebi: [
        "你与剑意合一，「双剑合璧」两道剑光交织，瞬间穿透{enemy}！造成 {damage} 点伤害。",
        "你剑心如素，「双剑合璧」双剑齐出，对男性伤害更高！造成 {damage} 点伤害。"
      ],
      trick_ys_suxinyijian: [
        "你剑心如素，「素心一剑」剑出无悔！必定暴击！造成 {damage} 点伤害。",
        "你一剑刺出，「素心一剑」朴实无华，却威力惊人！造成 {damage} 点伤害。"
      ],
      trick_ys_xichuangyehua: [
        "你剑法飘忽，「西窗夜话」剑光如情话绵绵，却招招致命！造成 {damage} 点伤害。",
        "你剑意绵绵，「西窗夜话」闪避后增伤翻倍！造成 {damage} 点伤害。"
      ],
      trick_tn_tiannvsanhua: [
        "你长鞭挥舞，「天女散花」鞭影化作万点寒星，笼罩{enemy}全身！造成 {damage} 点伤害。",
        "你鞭法如仙女散花，「天女散花」附加多层缴械判定！造成 {damage} 点伤害。"
      ],
      trick_tn_nichangyuyi: [
        "你鞭法如仙女起舞，「霓裳羽衣」一鞭抽出，美丽而致命！造成 {damage} 点伤害。",
        "你长鞭如霓裳，「霓裳羽衣」对男性必定缴械！造成 {damage} 点伤害。"
      ],
      trick_ts_yangguansandie: [
        "你掌分阴阳，「阳关三叠」掌力三重，一浪高过一浪！造成 {damage} 点伤害。",
        "你掌法精妙，「阳关三叠」一掌推出，后劲无穷！造成 {damage} 点伤害。"
      ],
      trick_ts_yangchunbaixue: [
        "你掌法精妙，「阳春白雪」看似轻灵，实则掌劲雄浑！必定暴击！造成 {damage} 点伤害。",
        "你双掌齐出，「阳春白雪」若敌内力不足则伤害倍增！造成 {damage} 点伤害。"
      ],
      trick_ts_yinyanglihe: [
        "你双掌齐出，「阴阳离合」掌力交织，无视大量防御！造成 {damage} 点伤害。",
        "你掌分阴阳，「阴阳离合」阴阳并济，{enemy}难以招架！造成 {damage} 点伤害。"
      ],
      trick_bh_baihongguanri: [
        "你掌力曲直如意，「白虹贯日」一掌拍出，掌劲竟绕开敌人格挡！造成 {damage} 点伤害。",
        "你掌法飘忽，「白虹贯日」无视闪避，直击{enemy}！造成 {damage} 点伤害。"
      ],
      trick_bh_quzhiruyi: [
        "你掌法飘忽，「曲直如意」掌力在空中转了个弯，正中{enemy}后心！造成 {damage} 点伤害。",
        "你掌力诡异，「曲直如意」无视格挡与部分防御！造成 {damage} 点伤害。"
      ],
      trick_cunquan_cunjin: [
        "你沉腰坠肘，一拳寸发，「寸劲」直击{enemy}胸腹！造成 {damage} 点伤害。",
        "你贴身短打，「寸拳」爆发，拳劲透体！造成 {damage} 点伤害。"
      ],
      trick_xiami_dalian: [
        "你如虾米乱蹦，「打脸」专攻面门，打得{enemy}鼻青脸肿！造成 {damage} 点伤害。",
        "你拳打脚踢，「打脸」毫无章法，却招招往脸上招呼！造成 {damage} 点伤害。"
      ],
      trick_xiami_luanquan: [
        "你如虾米乱蹦，「乱拳」毫无章法地挥出，{enemy}一时不知如何招架！造成 {damage} 点伤害。",
        "你拳脚并用，「乱拳」劈头盖脸砸下！造成 {damage} 点伤害。"
      ],
      trick_shazhu_kaitang: [
        "你抡起杀猪刀，「开膛」一刀划向{enemy}腹部！造成 {damage} 点伤害。",
        "你刀法利落，「开膛」一刀见血！造成 {damage} 点伤害。"
      ],
      trick_shazhu_bogu: [
        "你刀法利落，「剥骨」一刀贴着骨头削过，刀刀见肉！造成 {damage} 点伤害。",
        "你刀法精准，「剥骨」一刀剔下，{enemy}痛呼出声！造成 {damage} 点伤害。"
      ],
      trick_liumang_bangdayuanyang: [
        "你棍子乱挥，「棒打鸳鸯」一棍扫向{enemy}下盘！造成 {damage} 点伤害。",
        "你毫无章法，「棒打鸳鸯」乱棍砸下！造成 {damage} 点伤害。"
      ],
      trick_caihua_lashoucuihua: [
        "你剑走偏锋，「辣手摧花」一剑刺向{enemy}下身，阴险毒辣！造成 {damage} 点伤害。",
        "你剑法轻浮，「辣手摧花」剑招下流，令{enemy}又羞又怒！造成 {damage} 点伤害。"
      ],
      trick_toushi_jiyuji: [
        "你捡起石子，「击鱼技」运劲弹出，石子破空而去！造成 {damage} 点伤害。",
        "你手腕一抖，石子如飞蝗，「投石打穴」精准打中{enemy}穴道！造成 {damage} 点伤害。"
      ],
      trick_yongchun_rizichongquan: [
        "你拳速极快，「日字冲拳」连环击出，如暴风骤雨！造成 {damage} 点伤害。",
        "你摊手傍手，「日字冲拳」以快打慢，本回合可连击！造成 {damage} 点伤害。"
      ],
      trick_tangshi_jiangjinjiu: [
        "你剑招如诗，「将进酒」一剑刺出，剑光如黄河奔涌！造成 {damage} 点伤害。",
        "你剑法豪迈，「将进酒」一剑刺出，酒气冲天！造成 {damage} 点伤害。"
      ],
      trick_tangshi_xiakexing: [
        "你剑法潇洒，「侠客行」剑势豪迈，十步杀一人！造成 {damage} 点伤害。",
        "你剑招凌厉，「侠客行」一剑挥出，侠气凛然！造成 {damage} 点伤害。"
      ],
      trick_tangshi_jingxiangsi: [
        "你剑意绵绵，「静相思」剑光温柔，却暗藏致命杀机！造成 {damage} 点伤害。",
        "你剑法含情，「静相思」一剑刺出，{enemy}心神微荡！造成 {damage} 点伤害。"
      ],
      trick_kuangfeng_kuangfengzhan: [
        "你刀法如狂风席卷，「狂风斩」一刀快过一刀！造成 {damage} 点伤害。",
        "你刀势连绵，「狂风斩」刀光如风，席卷{enemy}！造成 {damage} 点伤害。"
      ],
      trick_nvwang_xunfu: [
        "你长鞭一抖，「驯服」一鞭抽出，鞭法狠辣！造成 {damage} 点伤害。",
        "你鞭法凌厉，「驯服」一鞭抽出，概率束缚{enemy}！造成 {damage} 点伤害。"
      ],
      trick_fuai_yanfuzhibian: [
        "你一鞭抽出，「严父之鞭」啪啪作响，教训不肖之徒！造成 {damage} 点伤害。",
        "你鞭法刚正，「严父之鞭」鞭鞭到肉，却不伤要害！造成 {damage} 点伤害。"
      ],
      trick_qimei_qimeiyisao: [
        "你棍长齐眉，「齐眉一扫」横扫千军！造成 {damage} 点伤害。",
        "你棍法稳健，「齐眉棍」攻守兼备，一棍扫出！造成 {damage} 点伤害。"
      ],
      trick_jy_jiuyinbaiguzhua: [
        "你五指成爪，「九阴白骨爪」阴风阵阵，直插{enemy}要害！造成 {damage} 点伤害，附加多层中毒。",
        "你爪法阴毒，「九阴白骨爪」划过{enemy}，毒素渗入伤口！造成 {damage} 点伤害。"
      ],
      trick_dg_pojianshi: [
        "你后发先至，「破剑式」直指{enemy}剑招破绽，一剑封喉！造成 {damage} 点伤害。",
        "你剑法如电，「破剑式」破尽{enemy}剑法！造成 {damage} 点伤害。"
      ],
      trick_dg_podaoshi: [
        "你剑法如风，「破刀式」轻描淡写破尽{enemy}刀法！造成 {damage} 点伤害。",
        "你一剑刺出，「破刀式」直击{enemy}刀招破绽！造成 {damage} 点伤害。"
      ],
      trick_dg_zongjueshi: [
        "你剑意通神，「总决式」一剑刺出，{enemy}一切招式皆无所遁形！造成 {damage} 点伤害。",
        "你剑法如神，「总决式」一剑破万法！造成 {damage} 点伤害。"
      ],
      trick_rl_foguangpuzhao: [
        "你双掌合十，「佛光普照」周身佛光万丈，一掌拍出！造成 {damage} 点伤害。",
        "你掌力如须弥山压顶，「佛光普照」一掌笼罩{enemy}！造成 {damage} 点伤害。"
      ],
      trick_rl_wanfochaozong: [
        "你双掌合十，「万佛朝宗」周身佛光万丈，一掌从天而降！造成 {damage} 点伤害。",
        "你掌力惊天，「万佛朝宗」全屏攻击，佛光普照！造成 {damage} 点伤害。"
      ],
      trick_lm_shaoshangjian: [
        "你拇指一捺，「少商剑」剑气雄浑，石破天惊！造成 {damage} 点伤害。",
        "你剑气如虹，「少商剑」远程攻击，不可闪避！造成 {damage} 点伤害。"
      ],
      trick_lm_zhongchongjian: [
        "你中指一弹，「中冲剑」剑气大开大阖，气势磅礴！造成 {damage} 点伤害。",
        "你剑气纵横，「中冲剑」一剑刺出，{enemy}避无可避！造成 {damage} 点伤害。"
      ],
      trick_lm_liumaiqifa: [
        "你六脉齐发，「六脉神剑」剑气纵横，笼罩{enemy}全身！造成 {damage} 点伤害。",
        "你十指连弹，「六脉齐发」剑气如雨，不可闪避！造成 {damage} 点伤害。"
      ],
      trick_ar_xingshizourou: [
        "你黯然神伤，「行尸走肉」一掌拍出，掌劲中蕴含无尽悲意！造成 {damage} 点伤害。",
        "你掌法凄凉，「行尸走肉」一掌击出，威力惊人！造成 {damage} 点伤害。"
      ],
      trick_ar_guxingzhiying: [
        "你形单影只，「孤形只影」掌法凄凉，威力却大得惊人！造成 {damage} 点伤害。",
        "你掌力悲愤，「孤形只影」低血时伤害翻倍！造成 {damage} 点伤害。"
      ],
      trick_tz_tanzhijinglei: [
        "你屈指一弹，「弹指惊雷」劲风破空，精准命中！造成 {damage} 点伤害。",
        "你指尖一弹，「弹指惊雷」必定命中！造成 {damage} 点伤害。"
      ],
      trick_tz_mantianhuayu: [
        "你指尖连弹，数道指风如箭，「漫天花雨」笼罩{enemy}！造成 {damage} 点伤害。",
        "你暗器手法精妙，「漫天花雨」群体攻击！造成 {damage} 点伤害。"
      ],
      trick_bw_bawangkangding: [
        "你长枪横扫，「霸王扛鼎」一枪砸下，势大力沉！造成 {damage} 点伤害。",
        "你枪法霸道，「霸王扛鼎」一枪重击！造成 {damage} 点伤害。"
      ],
      trick_bw_pofuchenzhou: [
        "你枪出如龙，「破釜沉舟」一枪直刺，有去无回！造成 {damage} 点伤害。",
        "你枪法决绝，「破釜沉舟」无视大量防御！造成 {damage} 点伤害。"
      ],
      trick_js_jinshetuxin: [
        "你剑法诡异，「金蛇吐信」剑尖颤动如蛇信，角度刁钻！造成 {damage} 点伤害。",
        "你剑如灵蛇，「金蛇吐信」一剑刺出，防不胜防！造成 {damage} 点伤害。"
      ],
      trick_js_jinshekuangwu: [
        "你剑如灵蛇，「金蛇狂舞」剑光蜿蜒，防不胜防！造成 {damage} 点伤害。",
        "你剑法诡异，「金蛇狂舞」剑势如蛇，难以捉摸！造成 {damage} 点伤害。"
      ],
      trick_lx_liuxingganyue: [
        "你剑光如流星，「流星赶月」一剑刺出，快若惊鸿！造成 {damage} 点伤害。",
        "你身法如电，「流星赶月」剑光一闪，{enemy}只觉眼前一花！造成 {damage} 点伤害。"
      ],
      trick_lx_hudiechuanhua: [
        "你身法如蝴蝶穿花，「蝴蝶穿花」剑随身转，飘忽不定！造成 {damage} 点伤害。",
        "你剑法轻灵，「蝴蝶穿花」闪避后追加一击！造成 {damage} 点伤害。"
      ],
      trick_lx_liuxinghudie: [
        "你剑势达到巅峰，「流星·蝴蝶」一剑刺出，如流星追月，蝴蝶翩跹！造成 {damage} 点伤害。",
        "你剑意合一，「流星·蝴蝶」必定暴击，无视闪避！造成 {damage} 点伤害。"
      ],
      default: [
        "你施展绝招，对{enemy}造成了 {damage} 点伤害。"
      ]
    },
  status: {
    poison: {
      apply: ["{enemy} 感到一阵晕眩，毒素在体内蔓延……", "毒药发作，{enemy} 面色发黑！"],
      tick: ["毒素侵蚀，{enemy} 损失了 {damage} 点生命。", "{enemy} 体内毒素发作，痛苦不堪！"],
      clear: ["{enemy} 体内的毒素终于消散。"]
    },
    bleed: {
      apply: ["{enemy} 伤口血流不止！", "鲜血从{enemy}的伤口不断涌出！"],
      tick: ["流血不止，{enemy} 损失了 {damage} 点生命。", "血液流失，{enemy} 愈发虚弱。"],
      clear: ["{enemy} 的伤口终于止血。"]
    },
    freeze: {
      apply: ["寒气侵入骨髓，{enemy} 被冻僵了！", "{enemy} 身上结起一层冰霜，动弹不得！"],
      tick: ["{enemy} 仍被冰冻，无法行动。"],
      shatter: ["咔嚓！冰冻破碎，{enemy} 受到了额外 {damage} 点伤害！", "冰层炸裂，碎片刺入{enemy}身体！"],
      clear: ["{enemy} 身上的冰层融化了。"]
    },
    armorBreak: {
      apply: ["{enemy} 的防御被击破，护甲碎裂！", "你一击打穿{enemy}的防御！"],
      clear: ["{enemy} 重整态势，防御恢复。"]
    },
    weaken: {
      apply: ["{enemy} 感到浑身无力，攻击下降了……", "你击中{enemy}气脉，使其内息紊乱。"],
      clear: ["{enemy} 恢复了气力。"]
    },
    stun: {
      apply: ["{enemy} 被打得眼冒金星，无法行动！", "你重击{enemy}头部，使其陷入眩晕！"],
      clear: ["{enemy} 晃了晃脑袋，清醒过来。"]
    },
    bind: {
      apply: ["{enemy} 被束缚住，难以移动！", "鞭索缠绕，{enemy} 行动受阻！"],
      clear: ["{enemy} 挣脱了束缚。"]
    },
    lifesteal: {
      trigger: ["血光闪过，你从伤口中吸取了 {heal} 点生命。", "嗜血之力发动，你恢复了 {heal} 点生命。"]
    },
    counter: {
      trigger: ["你身形一闪，反手就是一剑！造成 {damage} 点伤害。", "借着闪避之势，你一剑反击！造成 {damage} 点伤害。"]
    },
    thorns: {
      trigger: ["{enemy} 身上的反伤之力震伤了你，损失 {damage} 点生命。", "你被{enemy}的反震之力所伤！"]
    }
  },
  battleSpecial: { 
    narrowVictory: "你在绝境中撑住了最后一口气，敌人却先一步倒下！险胜！", 
    damageCapped: "青龙的龙威将你的部分攻击化解，仅造成了 {damage} 点有效伤害！", 
    damageFalloff: "青龙的龙威压制了你的攻势，伤害大幅降低！", 
    escapeFail: "逃跑失败！{enemy} 趁势追击！", 
    escapeSuccess: "你成功逃离了战斗。", 
    bossCannotEscape: "面对如此强敌，逃跑是不可能的！" 
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TextPoolsBattle;
}
window.TextPoolsBattle = TextPoolsBattle;