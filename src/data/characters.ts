// 人物关系板块数据 —— 《洛克王国：世界》卡洛西亚群像
// 来源：资料包《洛克王国世界_任务设计比赛_资料包.md》+ 公开百科/社区资料核实（恩佐、库伦、卡普、菲尔特词条）
// 注：标注「待考」的台词表示公开资料中暂无可靠原文，未做虚构。

export type Faction = 'kingdom' | 'dark' | 'spirit' | 'neutral';

export interface Character {
  id: string;
  name: string;
  /** 身份 / 头衔 */
  title: string;
  /** 阵营：王国 / 黑巫师 / 精灵 / 中立 */
  faction: Faction;
  /** 一段简介 */
  bio: string;
  /** 经典台词（来自资料；无可靠原文时标注待考） */
  quote: string;
  /** 台词出处备注 */
  quoteNote?: string;
}

export const factionMeta: Record<Faction, { label: string; badgeClass: string }> = {
  kingdom: {
    label: '王国',
    badgeClass: 'bg-[#2F5D50] text-[#FFFDF6] hover:bg-[#2F5D50]',
  },
  dark: {
    label: '黑巫师',
    badgeClass: 'bg-[#C0532F] text-[#FFFDF6] hover:bg-[#C0532F]',
  },
  spirit: {
    label: '精灵',
    badgeClass: 'bg-[#D9A441] text-[#2B2620] hover:bg-[#D9A441]',
  },
  neutral: {
    label: '中立',
    badgeClass: 'bg-[#8A9B84] text-[#FFFDF6] hover:bg-[#8A9B84]',
  },
};

export const characters: Character[] = [
  {
    id: 'roco',
    name: '洛克（玩家）',
    title: '魔法学院见习魔法师 · 新任精灵训练师',
    faction: 'kingdom',
    bio: '在洞窟中苏醒的少年，由向导鲁鲁引导修复洛克号飞艇、前往魔法学院，逐步揭开卡洛西亚大陆的黑暗危机。他的梦想是收集八大徽章、用魔法图鉴认识所有精灵，成为最伟大的魔法师。',
    quote: '「我就是最伟大的大魔法师洛克。」',
    quoteNote: '动画《洛克王国大冒险》口头禅',
  },
  {
    id: 'ruru',
    name: '鲁鲁向导',
    title: '新手向导 · 引路人',
    faction: 'kingdom',
    bio: '玩家在洞窟中苏醒后遇到的第一位向导。从修复洛克号飞艇到抵达魔法学院，鲁鲁一路陪伴，是玩家卡洛西亚之旅名副其实的引路人。',
    quote: '（经典台词待考）',
  },
  {
    id: 'griffin',
    name: '格里芬院长',
    title: '魔法学院院长 · 恩佐的养父',
    faction: 'kingdom',
    bio: '坐镇魔法学院的长者——学院既是剧情枢纽，也是传送枢纽。他把孤儿恩佐抚养成才，却亲眼看着最得意的养子误入歧途，如今把抗衡黑巫师之王的希望托付给新一代魔法师。',
    quote: '「恩佐曾经才华横溢，却误入歧途，成了威胁整个洛克王国的黑巫师之王。你是我们抗衡恩佐的希望，快成长起来吧！」',
  },
  {
    id: 'enzo',
    name: '恩佐',
    title: '黑巫师之王 · 第十三代首席魔法师',
    faction: 'dark',
    bio: 'IP 第一反派。格里芬院长的养子，曾是魔法学院最优秀的学生、洛克王国第十三代首席魔法师。因误杀好友玛格丽特、雪莉老师之死而黑化，被驱逐出王国后组建黑巫师势力。手游支线「雪莉的笔记」与禁书区《恩佐的日记》延续着这条暗线。',
    quote: '「如果……能重来……」',
    quoteNote: '反派独白，页游经典台词',
  },
  {
    id: 'sherry',
    name: '雪莉',
    title: '魔法学院教师 · 恩佐最敬重的人',
    faction: 'kingdom',
    bio: '恩佐少年时代唯一的温柔与光。她的失踪与死亡是恩佐黑化最直接的导火索；页游中她的牺牲以 QTE 剧情杀呈现，是系列最著名的「意难平」。手游支线「雪莉的笔记」仍在讲述她的故事。',
    quote: '「只有她的课，能让我忘记自己是怪物。」',
    quoteNote: '禁书区《恩佐的日记》中恩佐对雪莉老师的回忆',
  },
  {
    id: 'margaret',
    name: '玛格丽特',
    title: '恩佐的挚友',
    faction: 'kingdom',
    bio: '恩佐年少时最重要的朋友，却被恩佐亲手误杀。这场无法挽回的悲剧与雪莉之死一起，把天赋异禀的少年一步步推向黑巫师之路。',
    quote: '（经典台词待考）',
  },
  {
    id: 'claricia',
    name: '可丽希亚',
    title: '圣安德鲁王国小公主 · 魔法学院新生',
    faction: 'kingdom',
    bio: '国王圣安德鲁的独生女，粉色长发与小皇冠是她的标志。傲娇任性却善良重义，在飞往学院的飞空艇上与玩家初遇并发起教学对战；她还是玩家等级突破的导师，与洛克、菲尔特组成冒险铁三角。前作中曾被恩佐劫持，触发全服「营救公主」经典剧情。',
    quote: '「恩佐！你这大坏蛋！大混蛋！坏人了不起啊！」',
  },
  {
    id: 'felt',
    name: '菲尔特',
    title: '魔法学院学生 · 可丽希亚的青梅竹马',
    faction: 'kingdom',
    bio: '洛克与可丽希亚的挚友，铁三角之一。胆小爱哭、常被别人欺负，但心地善良；家里开餐馆，有一手好厨艺，梦想是成为伟大的魔法师。',
    quote: '「君子动口不动手啊啊啊。」',
    quoteNote: '动画《洛克王国大冒险》口头禅',
  },
  {
    id: 'dimo',
    name: '迪莫',
    title: 'IP 招牌精灵 · 洛克的伙伴',
    faction: 'spirit',
    bio: '洛克王国最具代表性的精灵，洛克的招牌伙伴。在《世界》中拥有超进化线（迪莫→圣光迪莫），可通过首领掉落的血脉碎片触发超进化任务。',
    quote: '（精灵伙伴，无台词设定）',
  },
  {
    id: 'jijiya',
    name: '急急鸭',
    title: '引导 NPC · 活的指引',
    faction: 'kingdom',
    bio: '与鲁鲁向导、飞艇管理员、执勤老师奥尔莉同属引导型 NPC，在旅途中为玩家提供「活的指引」，是任务指引系统的人格化担当。',
    quote: '（经典台词待考）',
  },
  {
    id: 'aolili',
    name: '奥尔莉',
    title: '魔法学院执勤老师',
    faction: 'kingdom',
    bio: '执勤老师，引导型 NPC 之一。魔法师之家顶部藏着与她相关的夜间限定隐藏互动：把时间调到夜晚、找到立方人上塔，才能与她对话。',
    quote: '（经典台词待考）',
  },
  {
    id: 'kulun',
    name: '库伦',
    title: '黑巫师 · 鸡牛部队队长',
    faction: 'dark',
    bio: '恩佐最器重、最忠心的学生，从恩佐的学长时代便追随左右，随其学习黑魔法，对火属性魔法造诣极高。页游新人剧情中，正是他在轻风山把前往王国的洛克（玩家）击落，此后频频出现在主线任务中。',
    quote: '（经典台词待考）',
  },
  {
    id: 'kapu',
    name: '卡普',
    title: '魔法学院高年级学生 · 风纪委员会会长',
    faction: 'kingdom',
    bio: '高傲冷静、智商极高的学院实力派。曾被卷入恩佐的日记世界、遭暗黑摄魂术操控而不得不与洛克为敌，最终与洛克、可丽希亚、菲尔特化敌为友，一同对抗恩佐。',
    quote: '（经典台词待考）',
  },
  {
    id: 'blackmen',
    name: '黑衣人组织',
    title: '黑暗势力 · 恩佐麾下（团体）',
    faction: 'dark',
    bio: '在卡洛西亚大陆蔓延的黑暗势力：制造「黑化精灵」、抢夺晨露、袭击居民，与噩梦侵蚀相互勾连，是各区域危机的直接执行者，也是主线「净化黑化精灵」循环的对手。页游传统中即恩佐麾下黑巫师势力（库伦、鸡牛部队等）的延伸。',
    quote: '「他们给我留下不好的回忆，让我胆子都变小了。」',
    quoteNote: '空灵兽谈及黑衣人与恩佐',
  },
];

export type RelationGroup = 'enzo' | 'academy';

export interface Relation {
  id: string;
  /** Character.id */
  from: string;
  /** Character.id */
  to: string;
  /** 关系短标签 */
  label: string;
  /** 关系说明 */
  detail: string;
  /** 分组：恩佐暗线 / 学院与玩家 */
  group: RelationGroup;
}

export const relations: Relation[] = [
  {
    id: 'enzo-griffin',
    from: 'enzo',
    to: 'griffin',
    label: '养父子 · 师徒决裂',
    detail: '格里芬将孤儿恩佐抚养成人、倾囊相授；恩佐被驱逐出王国后父子反目，成为院长心中最大的遗憾。',
    group: 'enzo',
  },
  {
    id: 'enzo-sherry',
    from: 'enzo',
    to: 'sherry',
    label: '师生 · 黑化导火索',
    detail: '雪莉老师的失踪与死亡，让天真的天才少年一步步变成黑巫师之王。',
    group: 'enzo',
  },
  {
    id: 'enzo-margaret',
    from: 'enzo',
    to: 'margaret',
    label: '挚友 · 误杀',
    detail: '误杀好友玛格丽特，是恩佐无法回头的第一道伤痕。',
    group: 'enzo',
  },
  {
    id: 'enzo-blackmen',
    from: 'enzo',
    to: 'blackmen',
    label: '首领 · 意志延伸',
    detail: '黑衣人组织是恩佐意志在大陆各地的延伸，负责制造黑化精灵与区域危机。',
    group: 'enzo',
  },
  {
    id: 'enzo-kulun',
    from: 'enzo',
    to: 'kulun',
    label: '主从 · 最忠心的追随者',
    detail: '库伦自恩佐的学长时代便追随左右，随其学习黑魔法，是黑巫师阵营的元老。',
    group: 'enzo',
  },
  {
    id: 'enzo-kapu',
    from: 'enzo',
    to: 'kapu',
    label: '操控 · 暗黑摄魂术',
    detail: '卡普曾被卷入恩佐的日记世界、遭暗黑摄魂术操控，被迫与洛克为敌。',
    group: 'enzo',
  },
  {
    id: 'enzo-roco',
    from: 'enzo',
    to: 'roco',
    label: '宿敌 · 主线对峙',
    detail: '玩家作为学院新任魔法师，被格里芬视为抗衡恩佐的希望，主线终焉决战多反转。',
    group: 'enzo',
  },
  {
    id: 'enzo-claricia',
    from: 'enzo',
    to: 'claricia',
    label: '前作旧怨 · 劫持公主',
    detail: '页游经典剧情中，恩佐曾劫持可丽希亚公主，触发全服「营救公主」任务。',
    group: 'enzo',
  },
  {
    id: 'griffin-roco',
    from: 'griffin',
    to: 'roco',
    label: '托付 · 成长的期待',
    detail: '「你是我们抗衡恩佐的希望，快成长起来吧！」——院长把王国的未来交给玩家。',
    group: 'academy',
  },
  {
    id: 'ruru-roco',
    from: 'ruru',
    to: 'roco',
    label: '引路人',
    detail: '从洞窟苏醒到修复飞艇，鲁鲁是玩家旅途的第一位向导。',
    group: 'academy',
  },
  {
    id: 'roco-claricia',
    from: 'roco',
    to: 'claricia',
    label: '铁三角 · 试炼导师',
    detail: '飞空艇初遇的教学对战之后，她一路陪伴并考核玩家的等级突破。',
    group: 'academy',
  },
  {
    id: 'roco-felt',
    from: 'roco',
    to: 'felt',
    label: '铁三角 · 挚友',
    detail: '与可丽希亚一起，组成玩家最熟悉的冒险三人组。',
    group: 'academy',
  },
  {
    id: 'claricia-felt',
    from: 'claricia',
    to: 'felt',
    label: '青梅竹马',
    detail: '公主与她的「跟班」，吵吵闹闹却始终并肩。',
    group: 'academy',
  },
  {
    id: 'roco-dimo',
    from: 'roco',
    to: 'dimo',
    label: '招牌伙伴',
    detail: 'IP 门面精灵与主角的经典组合，超进化线贯穿养成。',
    group: 'academy',
  },
  {
    id: 'roco-jijiya',
    from: 'roco',
    to: 'jijiya',
    label: '旅途指引',
    detail: '急急鸭等引导型 NPC 承担「活的指引」，让任务系统有了人格。',
    group: 'academy',
  },
  {
    id: 'roco-aolili',
    from: 'roco',
    to: 'aolili',
    label: '夜限互动 · 执勤老师',
    detail: '夜晚登上魔法师之家顶部，才能触发与奥尔莉的隐藏对话。',
    group: 'academy',
  },
  {
    id: 'kapu-roco',
    from: 'kapu',
    to: 'roco',
    label: '化敌为友',
    detail: '从被操控的对手，到共同对抗恩佐的伙伴。',
    group: 'academy',
  },
];
