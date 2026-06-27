// ==================== 灵眼数据（青龙镇世） ====================
const SpiritEyesData = {
  // 8处灵眼，按内功等级门槛排列
  eyes: [
    {
      id: "eye_origin",
      name: "天梯·始",
      mapId: "village_north",
      internalReq: 10,
      guardianNpcId: null,  // 无守护者，直接激活
      description: "沧逝镇北郊的一株枯木下，隐隐泛起微光。那是天梯的起点。",
      memoryTitle: "第一缕光",
      memoryText: "上古时期，天地之间有道梯。不是石阶，不是绳索——是一株通天的灵木，根扎琅嬛福地第七十层，冠抵九天之上。人人皆可攀爬，以武入道。内功满五百级者，拾级而上，天梯自开，飞升成仙。那是人族最辉煌的年代。",
      rewardText: "灵眼「天梯·始」已激活。你感应到了一丝古老的气息——天梯真的存在过。",
      potentialPerSec: 1
    },
    {
      id: "eye_sword",
      name: "天梯·剑",
      mapId: "sword_cemetery",
      internalReq: 60,
      guardianNpcId: "dugu_qiubai",
      guardianCombatName: "独孤求败（灵眼守护）",
      guardianCombat: { hp: 20000, maxHp: 20000, attack: 350, defense: 200, hitRate: 90, dodgeRate: 30, critRate: 15, exp: 5000, silver: 3000, skills: ["trick_dg_wanjiangguiyi"], isSpiritGuardian: true },
      description: "剑冢之中，一柄锈剑直插石中，剑身上流淌着不属于这个时代的光芒。独孤求败守在旁边，沉默如铁。",
      memoryTitle: "守门人之剑",
      memoryText: "森罗剑谷的祖师，是天梯的守门人之一。他手持一柄星陨剑，负责考验每一位求道者。他的剑意锋利无比——但不是用来杀人，而是用来劈开迷惑。他说：『剑是问心的工具。你的剑，问过你自己的心吗？』天梯断裂后，他将第一块碎片封入剑冢深处，用残剑镇压，等待下一个内功五百级的求道者。",
      rewardText: "灵眼「天梯·剑」已激活。独孤求败收剑入鞘：「你通过了剑的考验。守门人的使命——传给你了。」",
      potentialPerSec: 2
    },
    {
      id: "eye_zen",
      name: "天梯·禅",
      mapId: "nameless_monastery",
      internalReq: 110,
      guardianNpcId: "sweeping_monk",
      guardianCombatName: "扫地僧（灵眼守护）",
      guardianCombat: { hp: 50000, maxHp: 50000, attack: 550, defense: 350, hitRate: 92, dodgeRate: 25, critRate: 18, exp: 12000, silver: 6000, skills: ["trick_jc_jingangchuluo"], isSpiritGuardian: true },
      description: "无名古寺中，扫地僧停住了扫帚。他身前的青砖地面上，有一道寸许宽的裂缝——裂缝中渗出了淡淡的青光。『这是六百年来我扫过的第一千零八十片落叶。今天，落叶下面，天亮了。』",
      memoryTitle: "灵木之心",
      memoryText: "天梯是一株活物。它的根深入大地，汲取天地灵气；它的枝干是台阶，它的叶子是星光。它不是被人造出来的——它是天地孕育的生灵。所以它断了之后没有消失，而是碎成了八块，散落在八处灵气汇聚之地。每一块碎片都是活的，都在等待。等待有人能让它重新生根。但有人害怕它活过来。那个人的刀……砍在了树根上。",
      rewardText: "灵眼「天梯·禅」已激活。扫地僧合十：「阿弥陀佛。老衲守了六百年，终于谢幕了。」",
      potentialPerSec: 3
    },
    {
      id: "eye_blood",
      name: "天梯·血",
      mapId: "xuedao_tan",
      internalReq: 160,
      guardianNpcId: "xuedao_laozu",
      guardianCombatName: "血刀老祖（灵眼守护）",
      guardianCombat: { hp: 100000, maxHp: 100000, attack: 800, defense: 500, hitRate: 93, dodgeRate: 20, critRate: 22, exp: 25000, silver: 10000, skills: [], isSpiritGuardian: true },
      description: "血刀祭坛上，鲜血沿着石槽流入一个古老的凹痕。那道凹痕隐隐发光，拼成了半个残缺的图案。血刀老祖的血眼死死盯着它：「这血引……就是当年砍断天梯的人流的。他的血滴进了树根。」",
      memoryTitle: "刀痕",
      memoryText: "砍断天梯的，是当年六大门派中的一位掌门。不是魔教，不是外敌——是守护者之一。他用一把血红色的刀，一刀斩断了天梯灵木的根。这把刀至今还插在树桩上。没人知道他为什么这么做。有人说他嫉妒飞升者，有人说他看到了未来的灾祸，有人说他只是疯了。但血刀老祖说——他知道这个人是谁。他不说，不是因为忠诚，而是因为他的命和这个秘密捆在一起。",
      rewardText: "灵眼「天梯·血」已激活。血刀老祖吐了一口血沫：「你比我更疯。但老子敬你。」",
      potentialPerSec: 4
    },
    {
      id: "eye_overlord",
      name: "天梯·霸",
      mapId: "north_fortress",
      internalReq: 220,
      guardianNpcId: "north_veteran",
      guardianCombatName: "边塞老卒（灵眼守护）",
      guardianCombat: { hp: 180000, maxHp: 180000, attack: 1200, defense: 700, hitRate: 94, dodgeRate: 18, critRate: 25, exp: 45000, silver: 18000, skills: ["trick_bj_baoqiang"], isSpiritGuardian: true },
      description: "北疆烽火台上，风沙中露出了一块残破的碑石。老卒用枪杆敲了敲碑面：「看见了吗？这上面的纹路——不是刀痕，是流星砸的。六百年前，天梯碎片像流星一样落下来，砸毁了俺祖上的城。」",
      memoryTitle: "星落",
      memoryText: "天梯断裂的那一刻，八块碎片连同千万根断枝破空而下。那不是坠落——那是天塌了。碎片穿过云层，穿过罡风，砸毁了北疆三座城池。遍地焦土，死者无数。幸存者说，他们看见一个身影站在天梯断裂处，长袍猎猎，手握一柄血刀。他的脸被烟尘遮住了，但所有人都认出了那把刀——那是六大掌门之一的东西。他的名字，被刻在了北疆的耻辱柱上，但六百年风雨之后，字迹已经模糊了。",
      rewardText: "灵眼「天梯·霸」已激活。老卒端起一碗酒：「你是这六百年来第一个在风沙里听见天梯声音的人。」",
      potentialPerSec: 5
    },
    {
      id: "eye_seal",
      name: "天梯·封",
      mapId: "fengmo_yard",
      internalReq: 290,
      guardianNpcId: "pojun",
      guardianCombatName: "破军（灵眼守护）",
      guardianCombat: { hp: 300000, maxHp: 300000, attack: 1800, defense: 900, hitRate: 95, dodgeRate: 15, critRate: 28, exp: 70000, silver: 25000, skills: ["trick_fj_fanjiangdaohai"], isSpiritGuardian: true },
      description: "封魔棍院的密室里，三根石柱镇住了一个东西——第四块天梯碎片。碎片周围的空气扭曲变形，隐隐传来低沉的妖兽咆哮。破军的手按在棍身上：「封魔院镇压的，从来不是魔——是碎片引来的妖。」",
      memoryTitle: "引妖",
      memoryText: "天梯碎片散发的灵气，不止修行者能感应。妖兽也能。越大的碎片，引来的妖兽越强。当年碎片坠落时，无数妖兽从深山里涌出，疯狂地撕咬碎片、吞噬灵气。六大门派不得不在每处碎片落地的地方设下禁制——用武学镇妖，用人命填坑。封魔棍院的祖师在封印第四块碎片时力竭而亡，临死前把棍子插进地心：「封的不是魔，是人妖之间的墙。」",
      rewardText: "灵眼「天梯·封」已激活。破军松开了棍子：「封印六百年，今天算我出师了。」",
      potentialPerSec: 6
    },
    {
      id: "eye_dark",
      name: "天梯·暗",
      mapId: "lingjiu_palace",
      internalReq: 360,
      guardianNpcId: "tianshan_tonglao",
      guardianCombatName: "天山童姥（灵眼守护）",
      guardianCombat: { hp: 500000, maxHp: 500000, attack: 2600, defense: 1200, hitRate: 96, dodgeRate: 22, critRate: 30, exp: 100000, silver: 35000, skills: ["trick_ss_shengsifu"], isSpiritGuardian: true },
      description: "灵鹫宫废墟深处，石壁上的暗器机关全被触发过——密密麻麻的毒针、飞刀、铁蒺藜。它们指向同一个位置：石壁上嵌着一块发光的木片。天山童姥冷笑：「最后一位飞升者是个女人。她在飞升前，把重铸天梯的方法刻在了这个碎片里——但你们这六百年来的蠢货，谁也看不懂。」",
      memoryTitle: "最后一位飞升者",
      memoryText: "她叫凌波，是阴雨楼的初代掌门。她是天梯断裂前最后一个走上天梯的人。天梯断的时候，她已经走到了顶端——只差一步就飞升了。但她没有走。她在天梯断裂的瞬间，用毕生功力将重铸之法封印进了一块碎片，然后从云端坠下，把碎片投入了灵鹫宫的密道。她说：『我已经来不及了。但后来的人，应该有机会。』六百年后，天山童姥守着她的遗言，等一个看懂的来者。",
      rewardText: "灵眼「天梯·暗」已激活。天山童姥哼了一声：「总算来了一个不那么蠢的。」",
      potentialPerSec: 7
    },
    {
      id: "eye_ruin",
      name: "天梯·墟",
      mapId: "east_sea",
      internalReq: 450,
      guardianNpcId: "japanese_samurai",
      guardianCombatName: "东瀛武士（灵眼守护）",
      guardianCombat: { hp: 800000, maxHp: 800000, attack: 3800, defense: 1600, hitRate: 97, dodgeRate: 28, critRate: 32, exp: 150000, silver: 50000, skills: ["trick_yd_yidaoliangduan"], isSpiritGuardian: true },
      description: "东海的礁石被海浪拍打了六百年。东瀛武士一直站立在最大的那块礁石上，面对大海的另一侧——大海的另一边，隐约能看到一座塔的残骸，高入云端。『那是天梯的另一端。断的那端掉进了海里，沉到了对岸。我从对岸来。我在这站了六百年，只为等一个人——一个能把两端接起来的人。』",
      memoryTitle: "对岸",
      memoryText: "天梯不是单向的。它连接了两个世界。在另一端的大陆上，天梯的残骸倒插进海底，形成了一座倒塔。倒塔里封印着来自另一个世界的武学——那不是人间的武功。东瀛武士是六百年前从那片大陆渡海而来的最后一个传人。他的刀法叫「一刀两断」，但他已经六百年没有拔刀了。他说：『拔了也没用。没有另一端的天梯，这把刀劈不开此岸的天。』",
      rewardText: "灵眼「天梯·墟」已激活。东瀛武士缓缓拔出了那把六百年未出鞘的刀：「天梯两端已经呼应。此岸的剑气，彼岸已经听见了。」",
      potentialPerSec: 8
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SpiritEyesData;
}