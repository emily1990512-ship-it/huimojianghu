// ==================== 六大门派专属剧情（青龙镇世） ====================
const SectLoreData = {
  // 各派5条专属任务，接在主线 main_044「六派探秘」之后
  // 前置条件：已完成 main_044 + 是该门派弟子 + 内功达到对应门槛

  // ========== 森罗剑谷 ==========
  sword: [
    {
      id: "sect_sword_001", name: "剑谷遗命", type: "sect", levelReq: 120,
      sectId: "senluo",
      objectives: [
        { type: "talk", target: "menghua_avatar", desc: "向梦蝶化身了解剑谷密室" },
        { type: "talk", target: "yinyang_zi", desc: "请阴阳子打开密室石门的机关" }
      ],
      rewards: { exp: 8000, silver: 3000, potential: 500, item: "shard_liumai", count: 1 },
      nextQuest: "sect_sword_002",
      questText: {
        accept: "梦蝶化身从袖中取出一把生了锈的钥匙：「剑谷有个密室，只有内功到了一定境界的弟子才能进。不是防外人——是防自己人进去得太早。」",
        complete: "阴阳子推开石门，密室中陈列着一件上古手札，封面上用剑气刻着两个字——「守门」。"
      }
    },
    {
      id: "sect_sword_002", name: "第一块碎片", type: "sect", levelReq: 130,
      sectId: "senluo",
      objectives: [
        { type: "talk", target: "dugu_qiubai", desc: "前往剑冢，与独孤求败对话" },
        { type: "activate_eye", target: "eye_sword", desc: "击败守护者，激活天梯·剑" }
      ],
      rewards: { exp: 15000, silver: 5000, potential: 1000, sectSpecial: "sword_cap_up" },
      nextQuest: "sect_sword_003",
      questText: {
        accept: "手札中画着一张图：剑冢深处的一柄锈剑。独孤求败守了它三十年。阴阳子说：『不是我们请他守的——是他自己选的。他说只有用剑的人，才配过剑的考验。』",
        complete: "独孤求败收剑入鞘：「剑谷祖师的遗命，到我这一剑为止。从现在开始，守灵眼的不是剑——是人。」"
      }
    },
    {
      id: "sect_sword_003", name: "隐世剑客", type: "sect", levelReq: 150,
      sectId: "senluo",
      objectives: [
        { type: "talk", target: "xiaoyao_zi", desc: "去逍遥谷请教逍遥子的剑道" },
        { type: "talk", target: "xinghun", desc: "在流星崖向星魂验证记忆碎片" }
      ],
      rewards: { exp: 20000, silver: 4000, potential: 1500 },
      nextQuest: "sect_sword_004",
      questText: {
        accept: "灵眼激活后，一段残影流入你的脑海。那是剑谷祖师的身影——但还有一个模糊的人影站在他身边。逍遥子抚琴的手突然停了：『你看见的那个人……很像我师父。』",
        complete: "星魂指着夜空说：『六百年前的星象里，有一颗不存在的流星。那不是星——是天梯破碎时溅出的一块灵石。它划过剑谷上空，带走了那个人的名字。』"
      }
    },
    {
      id: "sect_sword_004", name: "守口如瓶", type: "sect", levelReq: 180,
      sectId: "senluo",
      objectives: [
        { type: "npc_favor", target: "menghua_avatar", minFavor: 300, desc: "将梦蝶化身的好感提升至300" },
        { type: "talk", target: "menghua_avatar", desc: "在高好感下再次询问真相" }
      ],
      rewards: { exp: 25000, silver: 6000, potential: 2000 },
      nextQuest: "sect_sword_005",
      questText: {
        accept: "梦蝶化身叹了口气：『你一定在想，为什么我不愿意说那件事。不是我不想说——是祖训规定，只有达到生死之交的人才能知道。告诉不该知道的人，会毁了整个剑谷。』",
        complete: "他拿出一封泛黄的信：「祖师的亲笔。他说——砍断天梯的那个掌门，曾是剑谷最好的朋友。而现在，他的名字不能从剑谷人口中说出，因为剑谷欠了他一条命。」"
      }
    },
    {
      id: "sect_sword_005", name: "万剑归宗", type: "sect", levelReq: 220,
      sectId: "senluo",
      objectives: [
        { type: "reach_internal", targetLevel: 300, desc: "内功达到300级" },
        { type: "talk", target: "menghua_avatar", desc: "在剑谷密室与祖师的残剑共鸣" }
      ],
      rewards: { exp: 40000, silver: 10000, potential: 5000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "你的内功已经深厚到能和那把残剑共鸣了。剑在密室中震颤，发出了六百年来第一声剑鸣——然后一个虚影从剑身上站了起来。那是剑谷祖师的残魂。",
        complete: "残魂开口：『我的后辈，你终于到了这里。天梯的八块碎片，你收集了几块？不要在找到所有碎片之前追究那个名字——那个名字会吞噬你。现在，让剑告诉你答案——去封魔棍院，破军手里，有一根断了的棍子，那是当年封印之战留下的。』"
      }
    }
  ],

  // ========== 金刚禅院 ==========
  zen: [
    {
      id: "sect_zen_001", name: "藏经阁之谜", type: "sect", levelReq: 120,
      sectId: "jingang",
      objectives: [
        { type: "talk", target: "numu_buddha", desc: "向怒目佛请求进入藏经阁顶楼" },
        { type: "collect", item: "herb_lingzhi", count: 3, desc: "为禅院采集灵芝 x3 作为贡品" }
      ],
      rewards: { exp: 8000, silver: 2000, potential: 600, item: "shard_liumai", count: 1 },
      nextQuest: "sect_zen_002",
      questText: {
        accept: "怒目佛瞪着你，额头青筋暴起——但那是他认真思考的表情：「藏经阁顶楼封了六百年。上一次打开，还是上一代主持圆寂那天。你想进？可以。先证明你不是另有所图。」",
        complete: "怒目佛收下灵芝，拿出了一把铁钥匙：「拿去吧。但记住——顶楼的经，用眼看，不要用手翻。它们太老了，一碰就碎。」"
      }
    },
    {
      id: "sect_zen_002", name: "古经残页", type: "sect", levelReq: 135,
      sectId: "jingang",
      objectives: [
        { type: "talk", target: "sweeping_monk", desc: "携古经前往无名古寺请教扫地僧" },
        { type: "activate_eye", target: "eye_zen", desc: "击败守护者，激活天梯·禅" }
      ],
      rewards: { exp: 16000, silver: 4000, potential: 1200, sectSpecial: "internal_eff_up" },
      nextQuest: "sect_zen_003",
      questText: {
        accept: "在藏经阁顶楼的暗格里，一页残经压在佛像底座下。不是经文——是一页日记。上面只写了一句话：『天梯是活物。它被人从根上砍断了。它没有死。它只是裂成了八个伤口。』笔迹不是僧人的。",
        complete: "扫地僧接过古经，沉默了许久，然后放下扫帚：「你们寺的藏经阁里，藏的不是佛法——是第六百年前一个少林弃徒的忏悔录。」"
      }
    },
    {
      id: "sect_zen_003", name: "佛门弃徒", type: "sect", levelReq: 160,
      sectId: "jingang",
      objectives: [
        { type: "talk", target: "tiancan_zi", desc: "向天残子打探少林的旧事" },
        { type: "talk", target: "monk_pojie", desc: "向破戒僧了解当年弃徒的身份" }
      ],
      rewards: { exp: 20000, silver: 5000, potential: 1500 },
      nextQuest: "sect_zen_004",
      questText: {
        accept: "天残子一只空袖管在风中飘动：「少林……六百年没出过叛徒。但出过一个被除名的。不是因为他犯了戒——是因为他发现了一个不该发现的真相，然后说了出来。」",
        complete: "破戒僧放下酒壶：「那个人是我师祖。他被逐出少林，不是因为破戒——是因为他在藏经阁的夹墙里找到了一封密信。那封信是六大掌门联名写的。你自己猜猜上面写了什么。」"
      }
    },
    {
      id: "sect_zen_004", name: "怒目佛的心", type: "sect", levelReq: 190,
      sectId: "jingang",
      objectives: [
        { type: "npc_favor", target: "numu_buddha", minFavor: 300, desc: "将怒目佛的好感提升至300" },
        { type: "talk", target: "numu_buddha", desc: "向怒目佛询问当年的六大掌门密信" }
      ],
      rewards: { exp: 25000, silver: 6000, potential: 2000 },
      nextQuest: "sect_zen_005",
      questText: {
        accept: "怒目佛双手合十：「我在佛前发了毒誓——这个秘密，只告诉生死之交。不是我怕谁——是这个真相会杀人。六百年前因为它被逐出一位高僧，今天我不想再让任何人因它而死。」",
        complete: "怒目佛低声念了一句佛号：「那封密信是为了保护那个砍断天梯的人——不是因为他有罪，而是因为他用砍断天梯的方式，阻止了一场更大的浩劫。至于浩劫是什么——它还在酝酿。天梯修复之时，浩劫就会降临。」"
      }
    },
    {
      id: "sect_zen_005", name: "佛光启天", type: "sect", levelReq: 230,
      sectId: "jingang",
      objectives: [
        { type: "reach_internal", targetLevel: 320, desc: "内功达到320级" },
        { type: "talk", target: "sweeping_monk", desc: "回无名古寺向扫地僧求证天机" }
      ],
      rewards: { exp: 40000, silver: 10000, potential: 5000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "你的内功已接近穿透禅境。扫地僧在古寺中等着你：「施主，你手上有一本古经，心中有一个浩劫。现在，让老衲告诉你——那浩劫不是来自天上，而是来自地下。天梯的根部，封印着一个远古的存在。」",
        complete: "扫地僧翻开古经最后一页：「这上面画着一个法阵。当年六大掌门联手所画，以天梯灵木为阵眼，镇压了地下的东西。那个掌门砍断天梯——不是为了毁它，是为了封印它。他牺牲了所有人的飞升梦，换来了六百年太平。」"
      }
    }
  ],

  // ========== 血煞刀谷 ==========
  blade: [
    {
      id: "sect_blade_001", name: "刀谷密诏", type: "sect", levelReq: 125,
      sectId: "xuesha",
      objectives: [
        { type: "talk", target: "xuehun", desc: "向血魂了解刀谷祖师遗物" },
        { type: "kill", target: "mob_cultist_fist", count: 5, desc: "清剿闯入刀谷禁地的教徒 x5" }
      ],
      rewards: { exp: 9000, silver: 4000, potential: 500, item: "shard_liumai", count: 1 },
      nextQuest: "sect_blade_002",
      questText: {
        accept: "血魂从刀鞘上抠下一小块干涸的血迹：「这是祖师遗诏上沾的血。诏书我们看不懂——不是字的问题，是我们不敢看。你想看？行。先把禁地里的教徒清了，他们已经被诏书的气味吸引来了。」",
        complete: "禁地静了。血魂展开了一卷沾满干血的布帛——上面只写了四句话：『吾斩天梯，世人皆以为恶。吾不辩。六百年后，当有人集齐八块碎片，让他去无名古寺。那里有人知道真相。』"
      }
    },
    {
      id: "sect_blade_002", name: "血刀之名", type: "sect", levelReq: 145,
      sectId: "xuesha",
      objectives: [
        { type: "talk", target: "xuedao_laozu", desc: "向血刀老祖追问祖师刀的真名" },
        { type: "activate_eye", target: "eye_blood", desc: "击败守护者，激活天梯·血" }
      ],
      rewards: { exp: 18000, silver: 6000, potential: 1200, sectSpecial: "blade_crit_up" },
      nextQuest: "sect_blade_003",
      questText: {
        accept: "血刀老祖的血眼瞪着你：「你想知道砍断天梯那把血刀的名字？那是我们刀谷的圣物——血煞诛天刃。但老子不会告诉你执刀人是谁。因为知道他名字的人，都被那把刀反噬了。包括我。」",
        complete: "血刀老祖擦掉嘴角的血：「灵眼激活了……你比老子想象的有种。但我还是不能告诉你名字。不是我不想——是我说了之后，我的血会逆流而死。我体内有那把刀的刀意枷锁。」"
      }
    },
    {
      id: "sect_blade_003", name: "残页追踪", type: "sect", levelReq: 170,
      sectId: "xuesha",
      objectives: [
        { type: "talk", target: "daokuang", desc: "请刀狂帮忙解读残页" },
        { type: "kill", target: "mob_cultist_blade", count: 8, desc: "击败残页引来的哈拉奥刀卫 x8" }
      ],
      rewards: { exp: 22000, silver: 5000, potential: 1500 },
      nextQuest: "sect_blade_004",
      questText: {
        accept: "刀狂一把夺过残页，额头渗出汗珠：「这张纸……被祭炼过。翻开它的人会被念力追踪。你感觉到没有——有什么东西正在靠近我们。是哈拉奥教的人。残页上的血引，一直通到哈拉奥的巢穴深处。」",
        complete: "击败最后一名刀卫，刀狂检查了尸体：「果然——哈拉奥教徒在收集天梯碎片的气味。他们想要的不止是碎片本身，他们想找到天梯的根。那个被封印的存在在召唤他们。」"
      }
    },
    {
      id: "sect_blade_004", name: "刀意枷锁", type: "sect", levelReq: 200,
      sectId: "xuesha",
      objectives: [
        { type: "npc_favor", target: "xuedao_laozu", minFavor: 300, desc: "将血刀老祖的好感提升至300" },
        { type: "talk", target: "xuedao_laozu", desc: "用好感冲开血刀老祖的刀意枷锁" }
      ],
      rewards: { exp: 28000, silver: 7000, potential: 2000 },
      nextQuest: "sect_blade_005",
      questText: {
        accept: "血刀老祖盘坐血池中，面色苍白：「别说老子不讲情面。你对我够意思——现在老子用血为你冲开枷锁的关窍。但记住——我冲开之后说的名字，你听完就走。这个名字有诅咒。」",
        complete: "血刀老祖猛地喷出一口血——血在空中凝成一个人名，然后散成血雾。那个名字只存在了一瞬间。你倒吸一口凉气——然后默默记在了心底。"
      }
    },
    {
      id: "sect_blade_005", name: "刀解天机", type: "sect", levelReq: 240,
      sectId: "xuesha",
      objectives: [
        { type: "reach_internal", targetLevel: 350, desc: "内功达到350级" },
        { type: "talk", target: "xuedao_laozu", desc: "最后一次向血刀老祖请教天梯与封印" }
      ],
      rewards: { exp: 45000, silver: 15000, potential: 5000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "血刀老祖此刻已几乎被刀意吞没，但他还是挤出了一个笑：「你内力够强了。老子可以告诉你——封印下面是什么。那不是魔，不是神——是一个被天梯灵气养大的远古凶兽。它一旦苏醒，会顺着天梯爬上来。所以那位掌门……砍断了梯。他堵住了妖兽的路。」",
        complete: "血刀老祖的眼中闪过一丝清明：「你收集的八块碎片，是封印的钥匙。一旦你用五百级内功重铸天梯，封印就会解开。所以你要在天梯修复的同时，用飞升者的觉悟加固封印。这不是选择——是你唯一的活路。」"
      }
    }
  ],

  // ========== 霸王枪营 ==========
  spear: [
    {
      id: "sect_spear_001", name: "北疆古碑", type: "sect", levelReq: 120,
      sectId: "bawang",
      objectives: [
        { type: "talk", target: "bawang_soul", desc: "向霸王魂了解北疆遗迹的事" },
        { type: "talk", target: "north_veteran", desc: "去北疆烽火台找老卒确认遗迹位置" }
      ],
      rewards: { exp: 8000, silver: 3000, potential: 500, item: "shard_liumai", count: 1 },
      nextQuest: "sect_spear_002",
      questText: {
        accept: "霸王魂一把拍在你的肩头：「小子，你有种就去北疆烽火台——那儿有一块断碑，是六百年前天梯碎片砸下来时留下的。碑上刻着当年的遇难者名单。有一个人的名字被凿掉了。你帮我去看看，那个人叫什么。」",
        complete: "老卒用枪杆铲开风沙，露出石碑：「碑上是霸州城三百口人的名字。被凿掉的那个——是当年霸州守将。他不是死于天灾，是在碎片砸下来的时候，用一杆霸王枪顶住了一块落石，救了全城的人。」"
      }
    },
    {
      id: "sect_spear_002", name: "烽火灵眼", type: "sect", levelReq: 140,
      sectId: "bawang",
      objectives: [
        { type: "talk", target: "north_veteran", desc: "与老卒切磋枪法取得守护者资格" },
        { type: "activate_eye", target: "eye_overlord", desc: "击败守护者，激活天梯·霸" }
      ],
      rewards: { exp: 18000, silver: 5000, potential: 1200, sectSpecial: "spear_hit_up" },
      nextQuest: "sect_spear_003",
      questText: {
        accept: "老卒提起枪：「灵眼就在烽火台下一丈的沙土里——六百年没人动过。不是找不到，是没人能打过我。你想要？过来，陪老卒战三百回合。你赢了，它就是你的。」",
        complete: "老卒大笑着把枪插进地里：「成了！六百年了，老子终于可以卸下这身破甲。灵眼归你了——老卒也该喝口酒了。」"
      }
    },
    {
      id: "sect_spear_003", name: "老卒的回忆", type: "sect", levelReq: 170,
      sectId: "bawang",
      objectives: [
        { type: "talk", target: "north_veteran", desc: "听老卒讲祖辈传下来的碎片回忆" },
        { type: "talk", target: "starfire_elder", desc: "去星火密林向星火老人求教燎原枪的故事" }
      ],
      rewards: { exp: 22000, silver: 4000, potential: 1500 },
      nextQuest: "sect_spear_004",
      questText: {
        accept: "老卒坐下，脸上刀疤一抽一抽的：「俺爷爷的爷爷的爷爷——亲眼看见天梯碎片掉下来。不是一块一块掉——是像瀑布一样。最大的那块砸在了北疆，砸出了一个几丈深的大坑。坑里冒的不是水——是灵气。那个坑，后来就变成了琅嬛福地。」",
        complete: "星火老人往火里添了一根柴：「燎原枪法传到我这一辈，口诀里头多了六个字：『霸王回马，顶天』。我一直不知道是什么意思。原来不是顶敌人的枪——是顶住掉落的天。」"
      }
    },
    {
      id: "sect_spear_004", name: "霸王魂的真意", type: "sect", levelReq: 200,
      sectId: "bawang",
      objectives: [
        { type: "npc_favor", target: "bawang_soul", minFavor: 300, desc: "将霸王魂的好感提升至300" },
        { type: "talk", target: "bawang_soul", desc: "在演武场向霸王魂请教霸王的真意" }
      ],
      rewards: { exp: 28000, silver: 7000, potential: 2000 },
      nextQuest: "sect_spear_005",
      questText: {
        accept: "霸王魂抽出他的霸王枪，枪尖指着天：「你以为霸王的真意是什么？力拔山兮？不对。霸王之所以是霸王——是因为他在天下人都退缩的时候，一个人扛起了一座山。你找灵眼，就是在扛山。不瞒你说——扛到最后，你得连天梯一起扛起来。」",
        complete: "霸王魂拍着你的肩膀：「现在我可以告诉你了——当年那位霸州守将，是我的祖先。他扛住了落石，死在碑上。但他的霸王魂留在了枪里。这把枪现在在你手里。去用吧——用霸王魂顶住天梯。」"
      }
    },
    {
      id: "sect_spear_005", name: "顶天之人", type: "sect", levelReq: 250,
      sectId: "bawang",
      objectives: [
        { type: "reach_internal", targetLevel: 380, desc: "内功达到380级" },
        { type: "talk", target: "bawang_soul", desc: "在古战场进行最后的枪法传承" }
      ],
      rewards: { exp: 45000, silver: 12000, potential: 5000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "霸王魂站在古战场中间，身后是千百杆插在黄土里的枪。每一杆枪上刻着一个战死的霸王枪兵的名字。他说：『霸王枪营的每一个人，都曾经选择顶住什么东西——有人顶住敌人，有人顶住恐惧，有人顶住绝望。你要顶住什么？』",
        complete: "你把枪举过头顶，感受着来自六百年前的那股气。霸王魂大笑：『好！就是这股气！天梯断了六百年——不是因为没有力量，是因为没有人愿意顶住那股妖兽的压迫。现在你愿意顶，霸王枪营的兵——在两千年历史里，第一次把枪尖对准天梯。』"
      }
    }
  ],

  // ========== 封魔棍院 ==========
  staff: [
    {
      id: "sect_staff_001", name: "封魔的真相", type: "sect", levelReq: 120,
      sectId: "fengmo",
      objectives: [
        { type: "talk", target: "fengmo_zi", desc: "向封魔子请教封魔棍院的由来" },
        { type: "talk", target: "pojun", desc: "向破军了解禁地封印" }
      ],
      rewards: { exp: 8000, silver: 3000, potential: 500, item: "shard_liumai", count: 1 },
      nextQuest: "sect_staff_002",
      questText: {
        accept: "封魔子敲了敲他身前的三根石柱：「封魔棍院的朋友们看到这石柱都以为是镇魔的。不是。这是镇引的。引是一种力量——天梯碎片的灵气会像磁铁一样吸引妖兽。石柱就是截断这种吸力的墙。」",
        complete: "破军的棍子在封印上轻轻一碰，便震出一圈无形的波纹：「四百年前，封魔院的封印裂过一次。那一夜，方圆百里的妖兽一起发了狂。死了一百二十个棍僧，才把裂缝补上。所以你知道——为什么砍断天梯的人没有错。」"
      }
    },
    {
      id: "sect_staff_002", name: "碎片的怒吼", type: "sect", levelReq: 145,
      sectId: "fengmo",
      objectives: [
        { type: "talk", target: "pojun", desc: "与破军一同加固封印——实战考验" },
        { type: "activate_eye", target: "eye_seal", desc: "击败守护者，激活天梯·封" }
      ],
      rewards: { exp: 20000, silver: 6000, potential: 1500, sectSpecial: "staff_aoe_up" },
      nextQuest: "sect_staff_003",
      questText: {
        accept: "破军的棍子插进了封印的裂缝中：「这片碎片是八块里最不安分的一块。六百年来，它一直在释放一种低频的波动——人类听不见，但妖兽可以。每一波释放，都有妖兽从地底钻出来。我们管这个叫『碎片的怒吼』。」",
        complete: "灵眼激活，碎片的怒吼终于平息。破军抹了一把汗：「这块碎片——是当年最靠近树根的那块。它见证了一切。包括那个砍树的人的脸。」"
      }
    },
    {
      id: "sect_staff_003", name: "棍僧的牺牲", type: "sect", levelReq: 175,
      sectId: "fengmo",
      objectives: [
        { type: "talk", target: "fengmo_zi", desc: "阅读封魔院历代棍僧牺牲名录" },
        { type: "kill", target: "mob_wolf", count: 10, desc: "在封魔院外围清除被碎片引来的妖兽 x10" }
      ],
      rewards: { exp: 24000, silver: 5000, potential: 1800 },
      nextQuest: "sect_staff_004",
      questText: {
        accept: "一本厚得能当砖头的名录摊在面前。封魔子一页一页翻：「四百年前一百二十人。三百年前五十八人。两百年前三十人。一百年前——两个人。你知道为什么数字越来越小？不是碎片变弱了——是我们把它的杀气渐渐磨光了。磨的代价是人命。」",
        complete: "清理完最后一只被吸引来的妖兽，封魔子合上名录：「他们的名字不在江湖上流传——但天梯修复的那一天，我会把这本书烧给天。让天知道——这些无名棍僧，也是顶住天的人。」"
      }
    },
    {
      id: "sect_staff_004", name: "守天人", type: "sect", levelReq: 210,
      sectId: "fengmo",
      objectives: [
        { type: "npc_favor", target: "fengmo_zi", minFavor: 300, desc: "将封魔子的好感提升至300" },
        { type: "talk", target: "fengmo_zi", desc: "询问封魔子是否知道那个砍树的人现在在何处" }
      ],
      rewards: { exp: 30000, silver: 8000, potential: 2200 },
      nextQuest: "sect_staff_005",
      questText: {
        accept: "封魔子将那本厚厚的名录塞进怀里——好感深厚，他看着你像看师兄一样：「那个人没死。他只是消失了。六百年——对于我们修武之人，内功深厚到一定程度，是可以活很久的。尤其是一个——五百级内功的掌门。」",
        complete: "封魔子叹了一口气：「他把自己封在了琅嬛福地七十层的最深处——和天梯的根在一起。他在用自己的命，镇压那个妖兽的入口。六百年。一动不能动。他用砍断天梯的方式，把自己和妖兽一起关在了地底。」"
      }
    },
    {
      id: "sect_staff_005", name: "最后的封印", type: "sect", levelReq: 260,
      sectId: "fengmo",
      objectives: [
        { type: "reach_internal", targetLevel: 400, desc: "内功达到400级" },
        { type: "talk", target: "pojun", desc: "在封印前完成最后一层加固仪式" }
      ],
      rewards: { exp: 50000, silver: 15000, potential: 6000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "破军用棍在石柱上刻下你的名字——封魔院第四代守天人。「你知道吗——如果天梯修好了，封印就会转移。那个老不死的掌门就可以从琅嬛底下出来了。我不想他死——六百年够他受的了。」",
        complete: "封印加固完成。破军收起棍子，第一次在你面前放下防备：「我记住你了。天梯重铸那天，如果妖兽从封印里冲出来——我会用我这条命帮你顶住三秒。这三秒——你必须飞升。」"
      }
    }
  ],

  // ========== 阴雨楼 ==========
  dart: [
    {
      id: "sect_dart_001", name: "密道机关", type: "sect", levelReq: 120,
      sectId: "yinyu",
      objectives: [
        { type: "talk", target: "tang_aotian", desc: "向唐傲天询问阴雨楼密道的秘密" },
        { type: "talk", target: "li_mochou", desc: "请李莫愁打开通往湖底的暗门机关" }
      ],
      rewards: { exp: 8000, silver: 3000, potential: 500, item: "shard_liumai", count: 1 },
      nextQuest: "sect_dart_002",
      questText: {
        accept: "唐傲天掐灭了手中的烟杆：「阴雨楼不是谁随便建的。这楼的地基——是一个倒三角的机关阵，直通湖底。湖底有一条暗涌，六百年来没人能进去。祖师在暗涌尽头藏了一样东西——和天梯有关。你以为为什么阴雨楼常年烟雨迷蒙？因为那东西在哭。」",
        complete: "李莫愁在暗门前按下七个机关——每一个对应一个音符：「湖底的暗涌是活的。它会根据进入者的杀气调节水流——杀气越重，阻力越大。你用杀意进去，会被淹死。空着手进去，反而能游过去。」"
      }
    },
    {
      id: "sect_dart_002", name: "湖心残宫", type: "sect", levelReq: 140,
      sectId: "yinyu",
      objectives: [
        { type: "talk", target: "tianshan_tonglao", desc: "前往灵鹫宫遗迹寻找凌波遗言" },
        { type: "activate_eye", target: "eye_dark", desc: "击败守护者，激活天梯·暗" }
      ],
      rewards: { exp: 20000, silver: 7000, potential: 1500, sectSpecial: "dart_poison_up" },
      nextQuest: "sect_dart_003",
      questText: {
        accept: "密道尽头的石壁上，刻着一幅画——一个女人站在天梯顶端，前方是云海，后面是断裂的天梯。画的右下角有两个模糊的字：凌波。这是最后一位飞升者的遗笔。她当时离飞升只有一步之遥。",
        complete: "灵眼激活。天山童姥把凌波的暗器传承交到你手里：「她没能飞升——但她把飞升的秘密留在了暗器里。每一枚暗器上都刻着一个字。你自己拼吧。」"
      }
    },
    {
      id: "sect_dart_003", name: "拼字游戏", type: "sect", levelReq: 170,
      sectId: "yinyu",
      objectives: [
        { type: "talk", target: "tianshan_tonglao", desc: "向天山童姥请教凌波暗器上刻的字" },
        { type: "collect", item: "mat_silk", count: 10, desc: "收集丝绸包裹暗器以防毒气侵蚀字迹 x10" }
      ],
      rewards: { exp: 22000, silver: 4000, potential: 1500 },
      nextQuest: "sect_dart_004",
      questText: {
        accept: "在天山童姥的指点下，你开始拼合暗器上的字。十二枚暗器，每枚一行字。拼出来之后，第一行写着：『飞升者的觉悟不是力量，而是失——』后面的字被毒气蚀掉了。你需要用丝绸封存暗器，防止进一步腐蚀。",
        complete: "暗器全部包裹完毕。剩下的字重见天日：『失败过的人，才知道天有多高。』这是凌波的最后一句话——她在坠下天梯之前，把觉悟刻在了她最熟悉的东西上。"
      }
    },
    {
      id: "sect_dart_004", name: "烟雨中的启示", type: "sect", levelReq: 210,
      sectId: "yinyu",
      objectives: [
        { type: "npc_favor", target: "tang_aotian", minFavor: 300, desc: "将唐傲天的好感提升至300" },
        { type: "talk", target: "tang_aotian", desc: "在高好感下请教阴雨楼祖师的最终秘密" }
      ],
      rewards: { exp: 30000, silver: 8000, potential: 2200 },
      nextQuest: "sect_dart_005",
      questText: {
        accept: "唐傲天看着窗外烟雨——他很少露出这种表情，像是一个失去了什么的人：「好感够了，老子就告诉你。阴雨楼的祖师一辈子都在后悔——后悔当年没有在天梯断之前把她恋人送上去。她的恋人就是那个砍树的人。」",
        complete: "唐傲天猛吸了一口烟：「凌波是阴雨楼的祖师。她的恋人——是当年六大门派中刀法最强的掌门。他在砍断天梯之前，给了凌波那块碎片。他说：『我下去之后，你就用这块碎片去找我。』然后他一刀剁了天梯的根，坠入了琅嬛地底。再也没上来。」"
      }
    },
    {
      id: "sect_dart_005", name: "烟消雨散", type: "sect", levelReq: 260,
      sectId: "yinyu",
      objectives: [
        { type: "reach_internal", targetLevel: 420, desc: "内功达到420级" },
        { type: "talk", target: "tianshan_tonglao", desc: "带着凌波的遗言去琅嬛福地70层" }
      ],
      rewards: { exp: 50000, silver: 15000, potential: 6000, item: "shard_choice", count: 5 },
      nextQuest: null,
      questText: {
        accept: "天山童姥把凌波的遗物——一枚小小的飞镖——放进你的手心里：「这是凌波当年没用出去的最后一枚暗器。她说留给她自己。但六百年了，她没用。你替她用吧。带着它去琅嬛福地下面的地底——他应该还没死。你比我先到——帮我告诉他，有个女人等了他六百年。」",
        complete: "握住飞镖的那一刻，你感受到一股穿透了六百年的思念。那不是武学的传承——那是一个飞升者放弃飞升的全部理由。现在你明白了飞升者的觉悟——不是力量，而是失去。失去过最珍视的东西，才能懂得天梯的重量。"
      }
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SectLoreData;
}