
const designSources = {
  symphonyDev: ['Dancing Dragon Games · 开发者列出的灵感来源','https://www.reddit.com/r/JRPG/comments/s5is0v/'],
  symphony: ['Steam · 《战争交响曲》小队战术与用户评价','https://store.steampowered.com/app/1488200/Symphony_of_War_The_Nephilim_Saga/?l=schinese'],
  symphony2: ['Hooded Horse · 《战争交响曲 2》','https://www.hoodedhorse.com/games/symphony-of-war-2'],
  kalpaChart: ['国元证券 · 2021 年 3 月中国 iOS 游戏畅销榜','https://pdf.dfcfw.com/pdf/H3_AP202103261476768300_1.pdf#page=6'],
  kalpaRules: ['178 游戏网 · 《天地劫》护卫机制实测','https://k.sina.cn/article_1649185463_624c92b702000wi99.html'],
  unicornSales: ['Atlus · 《圣兽之王》全球销量里程碑','https://www.atlus.co.jp/news/27826/'],
  origin: ['铃木隆志访谈 · 初代开发起源','https://www.timeextension.com/features/the-making-of-langrisser-warsong-fire-emblems-oft-ignored-rival'],
  series: ['日版系列官网 · 各代版本','https://www.langrisser.com/series/'],
  studio: ['主创访谈 · 《梦幻骑士》十五周年','https://dengekionline.com/elem/000/000/952/952044/'],
  art: ['漆原智志访谈 · 设计提案的流向','https://www.famitsu.com/news/201811/09167249.html'],
  three: ['Saturn 原版实机资料 · Ⅲ 操作译文','https://gamefaqs.gamespot.com/saturn/574213-langrisser-iii/faqs/72788'],
  four: ['Saturn 原版资料 · Ⅳ 行动规则','https://gamefaqs.gamespot.com/saturn/574215-langrisser-iv/faqs/4990'],
  five: ['Saturn 版 Ⅴ · 日文说明书档案','https://bdjogos.com.br/manuais/726-langrisser-v-the-end-of-legend-sega-saturn-manual-jpn.pdf#page=22'],
  portable: ['便携战棋史 · DC 与 WS 版对照','https://www.superjumpmagazine.com/the-history-of-portable-tactical-rpgs-part-2-game-boy-rivals-1989-2006/'],
  reincarnation: ['任天堂 3DS 官方软件目录 · 转生','https://www.nintendo.com/jp/games/howtodl/prepaidcard/img/3dscat_all.pdf#page=63'],
  mobileInterview: ['紫龙官方 · 手游开发者访谈','https://prtimes.jp/main/html/rd/p/000000010.000040910.html'],
  blackjack: ['紫龙官方 · BlackJack Studio 战棋作品','https://news.zlongame.com/zlxw/17990.jhtml'],
  kalpa: ['王一访谈 · 梦战与天地劫的规则与开发','https://www.taptap.cn/moment/80272203664329713'],
  seaInterview: ['Famitsu · 《剑之海》开发团队访谈','https://www.famitsu.com/article/202607/81440?page=1'],
  seaLog: ['BlackJack Studio · 开发日志与剧情访谈','https://steamcommunity.com/app/4808030/allnews/?l=schinese'],
  seaTrial: ['BlackJack Studio · 首测探索与战斗说明','https://www.taptap.cn/moment/838427118642660277'],
  fePair: ['任天堂 · 《觉醒》Pair Up 操作手册','https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_3ds_2/fire_emblem__awakening_1/ElectronicManual_Nintendo3DS_FireEmblemAwakening_EN.pdf#page=35'],
  fates: ['任天堂 · 《if》攻阵和防阵','https://www.nintendo.co.jp/3ds/bfwj/detail/manual_bfxj.pdf'],
  houses: ['任天堂 · 《风花雪月》官方资料','https://www.nintendo.com/us/store/products/fire-emblem-three-houses-switch/'],
  ogre: ['Square Enix · Ogre Battle 与 Tactics Ogre','https://www.square-enix-games.com/en_US/news/tactics-ogre-reborn'],
  fft: ['Square Enix · 《最终幻想战略版》开发资料','https://www.square-enix-games.com/en_US/games/final-fantasy-tactics-the-ivalice-chronicles'],
  conv: ['XD · 制作人谈《铃兰之剑》对《皇家骑士团》的致敬','https://store.steampowered.com/news/posts/?enddate=1692266712&feed=steam_community_announcements'],
  convGame: ['XD · 《铃兰之剑》战场和剧情系统','https://store.steampowered.com/app/2526380/Sword_of_Convallaria/'],
  unicorn: ['SEGA · 《圣兽之王》探索、解放与招募','https://www.sega.jp/topics/detail/231116_4/'],
  unicornBattle: ['SEGA · 《圣兽之王》战场与自动交锋','https://www.sega.jp/topics/detail/240215_6/'],
  vanilla: ['Atlus · Vanillaware 作品与《圣兽之王》','https://unicornoverlord.atlus.com/'],
  dos: ['Larian · 《神界：原罪2》地表与高低差','https://cdn.uc.assets.prezly.com/ed1500da-fb58-471d-8321-c3f223dacdfb/-/inline/no/DOS2-Release-Fact-Sheet.pdf#page=7'],
  bg3: ['Larian · 《博德之门3》的环境互动','https://baldursgate3.game/about'],
  trailsFC: ['Falcom · 《空之轨迹 FC》委托系统','https://www.falcom.co.jp/sorafc_psp/system02.html'],
  trailsFirst: ['Falcom · 《空之轨迹 the 1st》','https://www.falcom.co.jp/sora/story/'],
  octopath: ['Square Enix · 西木康智与《八方旅人》','https://www.square-enix-games.com/en_GB/tagged/products%3AOCTOPATH%20TRAVELER%20II'],
};

const designWorks = [
  {id:'origins', index:0, year:'1987–1990', name:'Masaya 前史', phase:'系列前身', image:'p0', hook:'从电脑战争模拟到奇幻军团战棋',
    summary:'《Elthlead》《盖亚的纹章》《Dione》《Guyframe》都被初代设计者铃木隆志点名。初代承接同社的策略设计经验，也沿用了前史中他创作的部分角色。',
    sources:['origin','extreme'], pictures:['p1','p2'],
    branches:[
      ['influence','主创确认','《Elthlead》与《盖亚的纹章》','前者奠定 Masaya 奇幻战争模拟的起点，后者继续铺陈盖亚与早期世界观；西格哈特、波赞鲁等角色后来重现。',['origin','extreme'],'p1'],
      ['influence','主创确认','《Dione》与《Guyframe》','铃木隆志将两作列入初代的内部渊源。其中《Guyframe》的机甲设定，后来被直接回收进四、五代的古代兵器线。',['origin','extreme'],'p2'],
      ['heritage','发展为','《梦幻模拟战 I》','将领的个人成长、佣兵编制和指挥范围，成为这条线最容易识别的设计。',['origin','classic'],'p3',[], 'i'],
    ]},
  {id:'i', index:3, year:'1991', name:'梦幻模拟战 I', phase:'经典正传', hook:'确立将领、佣兵和指挥范围',
    summary:'让单位的判断同时涉及将领、佣兵、地形和兵种克制。受访主创明确将源头指向 Masaya 内部作品，并否认早期《火焰之纹章》影响初代开发。',
    sources:['origin','classic'],
    branches:[
      ['influence','主创确认','Masaya 前史','《Elthlead》《盖亚的纹章》《Dione》《Guyframe》构成铃木在访谈中承认的来源。',['origin'],'p0',[], 'origins'],
      ['compare','同期对照','《火焰之纹章 暗黑龙与光之剑》','同样把角色成长带入格子战场。火纹围绕单个角色调度，初代梦战围绕将领及其佣兵调度。',['origin'],'',[
        ['heritage','同系列演进','《火焰之纹章 觉醒》 → 《if》','同系列后来发展出双人配对及攻阵、防阵，可与《剑之海》的双将调度比较。',['fePair','fates'],'design-fe',[],'sea'],
      ]],
      ['influence','来自经典梦战的对外影响','《战争交响曲：尼菲林传奇》','开发者将《梦战》《火焰之纹章》《奥迦战役》等共同列为灵感，未指定梦战代次。可具体比较的是将领与士兵作为一支小队参与战术；《战争交响曲》进一步设计了小队阵形和成员配比。',['symphonyDev','symphony'],'design-symphony',[
        ['heritage','已公布续作','《战争交响曲 2：Dominion》','继续发展可定制的小队与大规模战术作战，发行方预计 2027 年推出。',['symphony2']],
      ]],
      ['heritage','系列延续','《光辉的末裔》与《梦幻模拟战 II》','前者将初代带到 PC Engine，后者在 Mega Drive 继续发展将领和佣兵体系。',['series','classic'],'p4',[],'ii'],
    ]},
  {id:'ii', index:5, year:'1994', name:'梦幻模拟战 II', phase:'经典正传', hook:'兵种相克、转职与战役目标',
    summary:'沿用初代将兵、地形、职业和兵种相克，把艾尔文与帝国诸将带入后来反复被改编的战争故事。通常所说的四大阵营路线，要到《Der》的重编才完整出现。',
    sources:['series','classic'],
    branches:[
      ['heritage','来自系列','《梦幻模拟战 I》','兵种相克与指挥官邻近加成，继续影响队伍如何推进。',['classic'],'p3',[],'i'],
      ['heritage','重编为','《Der Langrisser》','由二代剧本重编出阵营分歧，让效忠对象进一步决定同行人物、战役与结局。',['series'],'p6',[],'der'],
      ['heritage','后续重制','《Langrisser I & II》','现代版继续重写和扩充路线，并提供经典人设与重制版的切换选项。',['jp','remake'],'p16',[],'remake'],
    ]},
  {id:'der', index:6, year:'1995–1996', name:'Der Langrisser', phase:'二代重编', hook:'阵营选择改变战争路径',
    summary:'《Der》以光辉、帝国、黑暗与独立等路线，使阵营决定会打哪些仗、和谁并肩。它是看懂梦战多阵营叙事的关键一站。',
    sources:['series','classic'],
    branches:[
      ['heritage','重编来源','《梦幻模拟战 II》','沿用二代世界与主角群，再用不同阵营重排战役和结局。',['series'],'p5',[],'ii'],
      ['compare','同年对照','《皇家骑士团2》','1995 年的两种分歧战棋。梦战侧重阵营与战友的转换，《皇家骑士团2》让政治选择显著改变后续路线。',['ogre','series'],'design-ogre',[
        ['heritage','系列重制','《皇家骑士团 Reborn》','保留多路线结构，并重新调整战斗规则与易用性。',['ogre'],'design-ogre'],
        ['influence','制作人确认的致敬','《铃兰之剑》','制作人公开谈到对《皇家骑士团》的致敬；当代产品以多个势力与可重复体验的故事战役延伸这一路径。',['conv','convGame'],'design-convallaria'],
        ['studio','核心主创延续','《最终幻想战略版》','松野泰己等主创继续在另一 IP 中发展政治战记和职业战棋。',['conv','fft'],'design-fft'],
      ]],
      ['heritage','系列延续','《IV》与《转生》','系列后来又在不同战斗规则和世界线里重用多势力分歧。',['series','reincarnation'],'p8',[],'iv'],
    ]},
  {id:'iii', index:7, year:'1996', name:'梦幻模拟战 III', phase:'经典正传', hook:'同步行动与好感度',
    summary:'第三代把战争拉回圣剑诞生的年代。战斗尝试先下达指令、再同步执行，将兵团如何同时展开变成新的判断题。',
    sources:['three','series'],
    branches:[
      ['heritage','人物关系','好感度与告白','对话中的选择会改变同伴的好感度，影响最后能否告白。四代和五代也保留了培养感情、走向不同个人结局的设计。',['three'],'figure17:露娜'],
      ['heritage','来自系列','《I》《II》的将领与佣兵','保留部队指挥，但用同时行动改变玩家判断行动先后的方式。',['three','classic'],'p5'],
      ['compare','后继作品对照','《梦幻骑士》','两作都围绕指令、时间与站位做文章。《梦幻骑士》进一步把战斗与 RPG 事件直接揉在一起。',['studio','three'],'design-grow',[
        ['studio','团队及美术延续','Career Soft 与漆原智志','有前梦战主创的新团队分支。漆原称自己在梦战阶段提出的部分提案后来用在《梦幻骑士》中。',['studio','art'],'design-grow'],
      ]],
      ['heritage','后续设定复用','《剑之海》','开发日志确认迪哈尔特以格列哈特身份回归，破邪之剑也与第三代既有设定相关。',['seaLog'],'sea-shot-1',[],'sea'],
    ]},
  {id:'iv', index:8, year:'1997', name:'梦幻模拟战 IV', phase:'经典正传', hook:'阵营分歧与判断力行动制并行',
    summary:'第四代将舞台扩展到伊雷斯。选择继续改变路线，战斗加入判断力与行动节奏，处理等待、施法和再次行动的取舍。',
    sources:['four','series'],
    branches:[
      ['heritage','系列里的双重来路','《Der》的路线与《III》的时序实验','第四代延续前者的多路线，并把第三代尝试过的时间因素改写成新的行动规则。',['series','three','four'],'p7',[],'iii'],
      ['compare','同年机制对照','《最终幻想战略版》','两作都让行动时机成为战术资源。梦战仍围绕将领与佣兵，FFT 则以个体职业和战场高度强化队形与行动。',['four','fft'],'design-fft',[
        ['heritage','现代版本','《最终幻想战略版：伊瓦利斯编年史》','原作的现代版提供经典与增强模式，可对照老战棋如何保留规则与降低操作门槛。',['fft'],'design-fft'],
      ]],
      ['heritage','延续为','《梦幻模拟战 V》','后续作品继续调整按单位判断行动机会的体系，并与四代一起收入 PlayStation 合集。',['five','series'],'p9',[],'v'],
    ]},
  {id:'v', index:9, year:'1998', name:'梦幻模拟战 V', phase:'经典正传', hook:'细化行动顺序，为经典五代收官',
    summary:'第五代继续调整第四代的判断力与行动节奏，将战斗实验放进西格玛与拉姆达的伊雷斯故事，并在后续合集与四代并置。',
    sources:['five','series','four'],
    branches:[
      ['heritage','直接续作','《梦幻模拟战 IV》','沿用伊雷斯大战背景并延续时间化行动规则，四代和五代后来在 PS《Final Edition》合刊。',['series','five'],'p8',[],'iv'],
      ['studio','主创项目的后续','《梦幻骑士》系列','离开梦战主线的团队继续做战术化 RPG、即时战斗与群像故事，漆原智志也再次参与角色设计。',['studio','art'],'design-grow',[
        ['heritage','同系列续作','《梦幻骑士 IV》《梦幻骑士 V》《梦幻骑士 VI》','四代继续铺陈大国战争，五代实验 3D、六代延续其世界及系统。',['studio'],'design-grow'],
      ]],
    ]},
  {id:'dc', index:10, year:'1999', name:'千年纪 · Dreamcast', phase:'系列外传', hook:'以实时战术重做一次系列外传',
    summary:'Dreamcast 版另开世界、角色与战斗方式，采用实时战术。它和后来的掌机《千年纪 WS》是分别研究的两部作品。',
    sources:['series','portable'],
    branches:[
      ['compare','机制对照','《传说的奥迦战役》','以实时推进统领部队，是同代战术 RPG 可以并读的方向。两边的地图、编队和交战规则各有体系。',['ogre','portable'],'',[
        ['heritage','同系列演进','《皇家骑士团2》','在同一系列中切换到等距视角的回合制和多线政治叙事。',['ogre'],'design-ogre'],
        ['compare','后继同类','《圣兽之王》','战前编成加实时调兵，构成这类部队层战术的一种现代写法。',['unicornBattle'],'design-unicorn'],
      ]],
      ['heritage','IP 内容回收','手游「命运重铸」','2025 年末手游在时空裂缝中重新取用 DC 版的人物与故事。',['dc','dcNext'],'mobile-dc',[],'mobile'],
    ]},
  {id:'ws', index:11, year:'2000', name:'千年纪 WS', phase:'系列外传', hook:'掌机重拾回合制与小队战术',
    summary:'WonderSwan 版重新采用回合制，独立组织战役与角色成长。把它与 DC 版并排看，可以看到同一时期 IP 对实时和回合两条路的尝试。',
    sources:['series','portable'],
    branches:[
      ['heritage','系列内部回看','经典回合战棋','回到逐回合调度这条主轴，用便携平台容纳战斗和成长。',['portable','classic'],'p5'],
      ['heritage','IP 内容回收','手游「重启！千年轮纪」','手游 2024 年开放 WS 时空裂缝，后续版本重新演绎掌机外传。',['ws'],'mobile-ws',[],'mobile'],
    ]},
  {id:'tensei', index:14, year:'2015', name:'梦幻模拟战 转生', phase:'系列外传', hook:'3DS 重用光辉、帝国和黑暗分歧',
    summary:'以新世界和新角色再次组织光辉、帝国、黑暗三势力。最清楚的内部联系是阵营设计延续和角色回归。',
    sources:['series','reincarnation','mobile'],
    branches:[
      ['heritage','设计传统','《Der》的阵营战记','用同一 IP 的光辉、帝国与黑暗叙事语汇，重新组织新的战争与队伍。',['series','reincarnation'],'p6',[],'der'],
      ['compare','同期同平台','《火焰之纹章 if》','同在 3DS 上把阵营抉择作为核心卖点，并以攻阵、防阵深化双人战术。',['fates','reincarnation']],
      ['heritage','角色复用','手游「转生」阵容','阿雷斯等新世界线人物进入手游，使外传角色重新参与持续更新的内容。',['mobile'],'figure17:阿雷斯',[],'mobile'],
    ]},
  {id:'mobile', index:15, year:'2018', name:'梦幻模拟战手游', phase:'现代产品', hook:'经典战棋进入持续运营和跨代收集',
    summary:'保留将兵、相克与地形，加入原创主线和跨代回访。时空裂缝为经典关卡提供入口，联动、英雄培养与对战为长期运营提供内容。',
    sources:['mobileInterview','mobile'],
    branches:[
      ['heritage','改编来源','《I》至《V》及外传','经典作品提供角色、战役和世界观，时空裂缝将它们转译为手游关卡。',['mobileInterview','ws','dc'],'p6'],
      ['studio','同团队，规则可对照','《天地劫：幽城再临》','BlackJack 延续经典 IP 重述和持续运营战棋。两作都能以护卫替邻近队友承伤，天地劫进一步以职业、天赋和状态组织护卫与反制。国元证券报告记录其于 2021 年 3 月 14 日登上中国 iOS 游戏畅销榜第 4 名。',['blackjack','kalpa','kalpaRules','kalpaChart'],'design-kalpa',[
        ['studio','同工作室后续实验','《钢岚》','同工作室转向机甲题材，把战棋策略落到机甲部件破坏与机师编队上。',['blackjack'],'design-steel'],
      ]],
      ['compare','同代产品对照','《铃兰之剑》','同样在移动端与 PC 组织战棋内容。《铃兰》尤其适合对照分支战役与长期养成如何共存。',['convGame','mobile'],'design-convallaria'],
      ['heritage','IP 续作','《剑之海》','同工作室继续使用经典将兵和 IP 角色，并把双将、探索与地形操作推到体验前台。',['seaInterview','seaTrial'],'sea-shot-1',[],'sea'],
    ]},
  {id:'remake', index:16, year:'2019–2020', name:'Langrisser I & II', phase:'现代重制', hook:'重编早期作品并保留经典美术入口',
    summary:'两部早期作品在现代平台重新发行，保留经典人设选项，并对图像、音乐、战斗和分歧做了现代化处理。',
    sources:['jp','remake','classic'],
    branches:[
      ['heritage','重制来源','初代、二代与既有分歧传统','保留将兵指挥与相克，借助全新表现层向新玩家重新介绍早期梦战。',['jp','classic'],'p3',[],'i'],
      ['compare','重制方法对照','《皇家骑士团 Reborn》','可对照如何处理旧规则、旧美术和现代易用性。同为经典战棋现代发行，两者各自选择重做的层级。',['ogre','remake'],'design-ogre'],
    ]},
  {id:'sea', index:17, year:'2026 · 首测', name:'梦战：剑之海', phase:'现代新作', hook:'双将混编、连续探索与可改造的战场',
    summary:'延续将领带兵和系列经典角色，并把双将换位、双兵种编成、城镇遗迹探索与可破坏地形放进同一场冒险里。',
    sources:['sea','seaInterview','seaTrial','seaLog'], pictures:['sea-shot-0','sea-shot-2','sea-shot-3'],
    branches:[
      ['heritage','主创确认的系列传承','《梦幻模拟战》经典作与手游','将兵和对冲演出来自梦战谱系。首测允许换主副将，职业技能形态与部队职责可随位置改变。开发日志提出协力技与指定技能共用冷却，不再要求羁绊双方同队。',['seaInterview','seaLog','classic'],'p3',[],'mobile'],
      ['compare','编队与冒险','《圣兽之王》','两作都把探索、招募和前后排编成连起来。圣兽依赖战前作战配置与自动交锋，剑之海强调棋盘中的临阵换将和手动操作。Atlus 于 2024 年 9 月宣布《圣兽之王》全球销量突破 100 万。',['unicorn','unicornBattle','sea','unicornSales'],'design-unicorn',[
        ['compare','往前追溯同类','《传说的奥迦战役》','实时指挥小队、接敌后结算，可与《圣兽之王》的部队层战术并读。',['ogre','unicornBattle']],
        ['studio','同工作室美术','《龙之皇冠》《十三机兵防卫圈》','Vanillaware 的手绘角色立绘与动画可供视觉比对，作品之间有不同玩法主轴。',['vanilla','unicornBattle']],
      ]],
      ['compare','双人位置切换','《火焰之纹章 觉醒》','Pair Up 中两名角色成组，能够切换主位。剑之海进一步让两位将领各带兵种，换位改变整个部队的战术职责。',['fePair','sea'],'design-fe',[
        ['heritage','同系列后续','《火焰之纹章 if》','攻阵和防阵将相邻协攻与同格支援分作不同决策，让双人位置有明确用途。',['fates']],
        ['compare','同系列叙事参照','《火焰之纹章 风花雪月》','势力选择影响所见故事与阵营队伍，可用于对照“故事立场如何进入战棋系统”。',['houses']],
      ]],
      ['compare','环境进入战术','《神界：原罪2》','地面元素与高低差可以改变行动和攻击。剑之海展示了冻河、毁桥与分阶段损坏的堡垒，开发方案还给部分地形改造增加冷却代价。',['dos','seaLog'],'design-dos',[
        ['studio','同工作室延展','《博德之门3》','Larian 在 D&D 规则下继续使用扩展的环境互动。',['bg3'],'design-bg3'],
        ['compare','战棋同类','《铃兰之剑》','同样把地形条件和战场道具放进战术计算里，让环境重新成为过关的关键。',['convGame'],'design-convallaria'],
      ]],
      ['compare','城镇与委托节奏','《空之轨迹 FC》','委托、NPC 与旅行让地方故事逐步进入主线。剑之海把部分探索发现做成兵种、装备与队友，能直接影响后续战斗选择。',['trailsFC','seaTrial'],'design-trails',[
        ['heritage','同作重制','《空之轨迹 the 1st》','用现代演出重构原作旅程。图示为重制版截图。',['trailsFirst'],'design-trails'],
        ['studio','同系列另篇与联动','《零之轨迹》','同一系列下的另一篇章，也已与梦战手游展开联动，罗伊德、缇欧与莉夏均已实装。',['falcom','trails'],'mobile-trails',[],'mobile'],
      ]],
      ['studio','明确的音乐主创联系','《八方旅人》','西木康智为两个系列作曲。《剑之海》邀请他创作全新配乐。',['sea','octopath'],'design-octopath'],
    ]},
];

const designHighlights = [
  ['i','design-symphony','《战争交响曲：尼菲林传奇》','开发者确认的外部借鉴','经典梦战是多项灵感之一。该作以可编成小队承接将兵乐趣，Steam 超过 7,000 条英文评测、94% 好评（2026 年 12 月查阅），发行方已公布续作。',['symphonyDev','symphony','symphony2']],
  ['mobile','design-kalpa','《天地劫：幽城再临》','同团队玩法延续','护卫承伤和经典 IP 改编是最直观的延续。2021 年 3 月 14 日居中国 iOS 游戏畅销榜第 4。',['kalpa','kalpaRules','kalpaChart']],
  ['sea','design-unicorn','《圣兽之王》','成功的同类对照','探索、招募与小队编成的对照样本。Atlus 公布全球销量突破 100 万。',['unicorn','unicornSales']],
];

const designRelations = {
  heritage: '系列传承',
  influence: '确认借鉴',
  studio: '团队／主创关联',
  compare: '同类对照',
};
const designLineStyles = {
  heritage: ['#47735b', []],
  influence: ['#a36321', []],
  studio: ['#926249', [2, 5]],
  compare: ['#757c70', [6, 5]],
};
const designInputRoles = new Set([
  '主创确认','来自系列','重编来源','系列里的双重来路','直接续作',
  '系列内部回看','设计传统','改编来源','重制来源','主创确认的系列传承',
]);
const designById = new Map(designWorks.map(work => [work.id, work]));
let designId = 'i';
let designFilter = 'all';
let designNodes = new Map();
let designEdges = [];
let designResize;

function designLinksOld(ids) {
  return '<div class="source-links">'+ids.map(id => {
    const source = designSources[id];
    return source ? '<a href="'+e(source[1])+'" target="_blank" rel="noopener">'+e(source[0])+' ↗</a>' : link(id);
  }).join('')+'</div>';
}

function designLinks(ids){return ''}
function renderDesign(i,topic){
 const work=designWorks.find(w=>w.index===i);
 const extras=i===3?['origins']:i===5?['der','remake']:[];
 const ids=[work.id,...extras];
 designId=ids.includes(topic)?topic:work.id;
 designFilter='all';
 const pick=ids.length>1?'<div class="choices pick15">'+ids.map(id=>'<button data-lineage="'+id+'">'+e(designById.get(id).name)+'</button>').join('')+'</div>':'';
 $('#family15').innerHTML='<h3>游戏设计谱系</h3>'+pick+
    '<div class="design-filter">'+
      '<div class="design-key" aria-label="图例">'+Object.entries(designRelations).map(([type,label]) =>
        '<span class="design-key-'+type+'">'+e(label)+'</span>').join('')+
        '<span class="design-key-direction">箭头指向承接方</span></div>'+
      choices([['all','全部关系'],['evidence','可证实的关联'],['compare','同类对照']],'design-filter',designFilter,'筛选设计关系')+
    '</div>'+
    '<div id="design-branches" role="region" aria-label="游戏设计节点图"></div>'+
    '<div class="case15"></div>';
 function select(id){
 designId=id;
 $('#family15').querySelectorAll('[data-lineage]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.lineage===id);b.onclick=()=>select(b.dataset.lineage)});
 updateDesignBranches();
 const sample=designHighlights.find(x=>x[0]===id);
 $('.case15').hidden=true;$('.case15').innerHTML=sample?photoButton(sample[1])+'<div><small>'+e(sample[3])+'</small>'+h(sample[2])+p(({i:'开发团队把梦战列为灵感来源之一。它把散布在将领周围的士兵编进同一支小队，保留了先编队、再指挥的两层决策。',mobile:'同一团队在《天地劫》中也让队友替身边的单位承受攻击。护卫范围改变了脆弱角色能走到哪里。',sea:'两作都让玩家在旅途中招募伙伴，再把相遇的人编成小队。这是设计上的对照。'})[id])+'</div>':'';
 }
 select(designId);
}
function designNodeButton(id) {
  const node = designNodes.get(id);
  return '<button type="button" class="design-map-node design-key-'+node.type+
    (node.primary?' design-map-root':'')+'" data-design-node="'+id+'"'+
    (node.primary?' id="design-work-title"':'')+' aria-controls="sheet18">'+
    (node.image ? renderImage(node.image,' ','loading="lazy"') : '')+
    '<span class="design-node-copy"><small>'+e(node.label)+'</small><strong>'+e(node.title)+'</strong></span>'+
    '</button>';
}

function addDesignBranch(branch,id) {
  const [type,label,title,copy,sources,image,children = [],jump] = branch;
  designNodes.set(id,{type,label,title,copy,sources,image,jump});
  return children.map((child,index)=>{
    const childId = id+'-'+index;
    addDesignBranch(child,childId);
    designEdges.push({
      left:id,
      right:childId,
      type:child[0],
      direction:child[0]==='heritage'||child[0]==='influence' ? 'right' : '',
    });
    return childId;
  });
}

function updateDesignBranches() {
  const work = designById.get(designId);
  const visible = work.branches.map((branch,index)=>({branch,id:'branch-'+index})).filter(({branch:[type]}) =>
    designFilter === 'all' || (designFilter === 'compare' ? type === 'compare' : type !== 'compare')
  );
  designNodes = new Map();
  designEdges = [];
  designNodes.set('root',{
    primary:true,type:'heritage',label:work.year+' · '+work.phase,title:work.name,
    hook:work.hook,copy:work.summary,sources:work.sources,image:work.image||eraVisual(work.index),pictures:work.pictures,
  });
  const origins = [];
  const families = [];
  for (const {branch,id} of visible) {
    const children = addDesignBranch(branch,id);
    const [type,label] = branch;
    if (designInputRoles.has(label) && !children.length) {
      origins.push(id);
      designEdges.push({left:id,right:'root',type,direction:'right'});
      continue;
    }
    families.push({id,children});
    designEdges.push({left:'root',right:id,type,direction:type==='heritage'||type==='influence'?'right':''});
  }
  const incoming = origins.map(designNodeButton).join('');
  const outgoing = families.map(({id,children})=>
    '<div class="design-family">'+designNodeButton(id)+
    (children.length?'<div class="design-descendants" role="group" aria-label="'+e(designNodes.get(id).title)+'的后续与同类">'+children.map(designNodeButton).join('')+'</div>':'')+
    '</div>'
  ).join('');
  $('#design-branches').innerHTML = '<div class="design-map">'+
    '<div class="design-map-head" aria-hidden="true"><span>设计来源</span><span>梦战节点</span><span>关联作品</span><span>进一步演进</span></div>'+
    '<div class="design-plot"><canvas aria-hidden="true"></canvas>'+
      '<div class="design-origin" role="group" aria-label="设计来源">'+(incoming||'<p class="design-no-origin">'+(designFilter==='compare'?'来源已按筛选隐藏':'此节点暂未整理可核实的直接来源')+'</p>')+'</div>'+
      '<div class="design-center">'+designNodeButton('root')+'<p>'+e(work.hook)+'</p></div>'+
      '<div class="design-families" role="group" aria-label="关联作品与进一步演进">'+(outgoing||'<p class="design-no-origin">这一代暂无此类连接。可切换到全部关系。</p>')+'</div>'+
    '</div></div>';
  for (const control of $('#family15').querySelectorAll('[data-design-filter]')) {
    control.setAttribute('aria-pressed',control.dataset.designFilter===designFilter);
  }
  designResize?.disconnect();
  designResize = new ResizeObserver(drawDesignGraph);
  designResize.observe($('.design-plot'));
  drawDesignGraph();
}

function drawDesignGraph() {
  const plot = $('.design-plot');
  if (!plot?.clientWidth) return;
  const canvas = plot.querySelector('canvas');
  const bounds = plot.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const width = bounds.width;
  const height = bounds.height;
  canvas.width = Math.round(width*ratio);
  canvas.height = Math.round(height*ratio);
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  const boxes = new Map([...plot.querySelectorAll('[data-design-node]')].map(node=>
    [node.dataset.designNode,node.getBoundingClientRect()]
  ));
  for (const {left,right,type,direction} of designEdges) {
    const a = boxes.get(left);
    const b = boxes.get(right);
    const midY = rect => rect.top+rect.height/2-bounds.top;
    const horizontal = a.right<=b.left;
    const x1 = (horizontal?a.right:a.left)-bounds.left;
    const x2 = b.left-bounds.left;
    const y1 = midY(a);
    const y2 = midY(b);
    const [color,dashes] = designLineStyles[type];
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = type==='compare'?1.5:2.25;
    ctx.setLineDash(dashes);
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    if (horizontal) {
      const turn = x1+(x2-x1)*0.48;
      ctx.bezierCurveTo(turn,y1,turn,y2,x2,y2);
    } else {
      // On narrow screens the rail runs vertically down the left edge.
      const trunk = Math.min(x1,x2)-9-(type==='compare'?3:0);
      ctx.lineTo(trunk,y1);
      ctx.lineTo(trunk,y2);
      ctx.lineTo(x2,y2);
    }
    ctx.stroke();
    if (direction==='right') {
      ctx.beginPath();
      ctx.moveTo(x2,y2);
      ctx.lineTo(x2-8,y2+3.5);
      ctx.lineTo(x2-8,y2-3.5);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function showDesignNode(id) {
  const node = designNodes.get(id);
  if (!node) return;
  const images = [node.image,...(node.pictures||[])].filter(Boolean);
  sheet18('游戏设计谱系',node.title,
    '<div class="design-node-detail">'+stamp(node.primary?node.label:designRelations[node.type]+' · '+node.label)+
    (node.hook?'<h4>'+e(node.hook)+'</h4>':'')+p(node.copy)+plates(images,images.length>1)+
    (node.jump?'<a class="design-case-jump" href="#design/'+e(node.jump)+'">打开这个梦战节点 →</a>':'')+
    (node.primary?$('.case15')?.innerHTML||'':'')+'</div>');
}

function applyDesignFilter(value) {
  designFilter = value;
  updateDesignBranches();
}

const cultureSources = {
  choaniki:['版权方 extreme · 《超兄贵》','https://www.e-xtreme.co.jp/service/ip/choaniki/'],
  shrine:['梦战专题站 · MD 二代隐藏关','https://langrisser.org/md2/7.htm'],
  title:['梦战专题站 · 二代标题彩蛋','https://www.langrisser.org/md2/8.htm'],
  gym:['紫龙资料站 · 兄贵健身房','https://news.zlongame.com/jx/carbonPutong/20180524/4852.html'],
  photo:['紫龙公告 · 兄贵照相馆','https://mz.zlongame.com/jx/mzgg/20200810/12378.html'],
  baby:['《剑之海》官方版主 · 兄贵宝宝','https://www.taptap.cn/moment/839178414098222432'],
  nicknames:['港澳台代理转载 · NGA 玩家外号整理','https://levelone.com.hk/lg-nicknames/'],
  glossary:['哔哩哔哩 BWIKI · 玩家术语','https://wiki.biligame.com/langrisser/%E6%9C%AF%E8%AF%AD%E8%AF%8D%E6%9D%A1'],
  bahamut:['巴哈姆特 · 玩家外号整理','https://forum.gamer.com.tw/C.php?bsn=33596&snA=18017'],
  beginner:['2018 年游民星空 · 三小强攻略','https://www.gamersky.com/handbook/201808/1087299.shtml?tag=wap'],
  aimeeda:['哔哩哔哩 BWIKI · 艾梅达技能资料','https://wiki.biligame.com/langrisser/%E8%89%BE%E6%A2%85%E8%BE%BE'],
  awakening:['紫龙 · 手游 2.0 觉醒公告','https://mz.zlongame.com/jx/mzgg/20190814/7403.html'],
  builds:['哔哩哔哩 BWIKI · 玩家配装实例','https://wiki.biligame.com/langrisser/%E9%85%8D%E8%A3%85/%E9%86%92%E8%A7%89%E8%80%85/%E6%97%A0CD3C'],
  arena:['紫龙 · 巅峰竞技场禁选公告','https://mz.zlongame.com/jx/mzgg/20240814/21733.html'],
  box:['GameRes · 长线运营与十五人盒子','https://www.gameres.com/forum/t/915229'],
  wsChapter:['紫龙 · 千年纪 WS「恶魔降临」更新','https://news.zlongame.com/jx/mzgg/20250224/23659.html'],
  oldAnnouncement:['紫龙 · 上线前公开的时空裂缝','https://news.zlongame.com/qqhglzl/3941.jhtml'],
  mediaReview:['GameRefinery · 2019 年手游评选','https://www.gamerefinery.com/analysts-picks-best-mobile-games-2019/'],
  reviews:['TapTap · 国服玩家评价','https://www.taptap.cn/app/61035/review'],
  reviewStrategy:['TapTap · 长线玩家评价样例','https://www.taptap.cn/review/46183966'],
  reviewFriction:['TapTap · 新人体验评价样例','https://www.taptap.cn/review/50805021'],
  reviewGacha:['TapTap · 策略与抽卡评价样例','https://www.taptap.cn/review/50158234'],
  reviewJapan:['TapTap · 日服玩家评价样例','https://www.taptap.cn/app/161608/review'],
  elwin:['哔哩哔哩 BWIKI · 艾尔文 SP 与觉醒','https://wiki.biligame.com/langrisser/%E8%89%BE%E5%B0%94%E6%96%87'],
  fifth:['紫龙 · 五周年与艾梅达重塑公告','https://mz.zlongame.com/jx/mzgg/20230802/17380.html'],
  seasons:['紫龙 · S27 赛季及新地图公告','https://mz.zlongame.com/jx/mzgg/20260916/27142.html'],
  arenaFair:['紫龙 · 巅峰 S27 违规处理公告','https://mz.zlongame.com/jx/mzgg/20261021/27434.html'],
};

const anikiStages = [
  {
    era:'1994 · MD《梦幻模拟战 II》',
    title:'筋肉神殿',
    copy:'同属 Masaya 的《超兄贵》进入二代隐藏关。用密技还能让两位兄贵代替标题里的罗马数字 Ⅱ。',
    image:'culture-md2-shrine', gallery:['culture-md2-title'], sources:['shrine','title','choaniki'], work:'design/ii', workLabel:'看二代设计谱系',
  },
  {
    era:'2018 起 · 《梦幻模拟战》手游',
    title:'兄贵健身房',
    copy:'六位兄贵轮番守着练兵材料，玩家称之为“刷兄贵”。手游周年还开过“兄贵照相馆”。',
    image:'culture-gym-boss', gallery:['culture-gym-map'], sources:['gym','photo'], work:'mobile', workLabel:'看手游与新作',
  },
  {
    era:'2026 · 《剑之海》首测',
    title:'兄贵宝宝',
    copy:'树木、花丛或稻草人的异动会暴露兄贵宝宝。互动可解除伪装并拿到奖励。',
    image:'culture-sea-aniki', gallery:['culture-sea-reward'], sources:['baby'], work:'design/sea', workLabel:'看新作设计',
  },
];

const cultureCategories = {'all':'全部','nickname':'角色外号','gameplay':'攻略黑话','community':'玩家二创'};
const cultureTerms = [
  {tag:'nickname', title:'25、25文、二五仔', subject:'艾尔文', query:'25仔 二五文',
    copy:'社区整理把这个叫法与艾尔文的名字联想、以及《Der》里可选择不同阵营的路线联系起来。在攻略里，“25”通常直接指角色。最早提出这一叫法的玩家暂无可考来源。',
    people:['艾尔文'], sources:['nicknames','glossary','bahamut','series']},
  {tag:'nickname', title:'三小强', subject:'马修、格尼尔、艾梅达', query:'黑毛 黄毛 粉毛',
    copy:'手游开局主角三人组。黑毛指马修，黄毛指格尼尔，粉毛指艾梅达。2018 年的攻略已用“三小强”讨论三人的养成，外号来自玩家共同经历的开局。',
    people:['马修','格尼尔','艾梅达'], sources:['beginner','glossary']},
  {tag:'nickname', title:'波波与女波波', subject:'波赞鲁、丽可丽丝', query:'波萝 菠萝 波鲁赞 魔王',
    copy:'“波波”是波赞鲁的口语简称，社区也用“女波波”或“波萝”来指丽可丽丝。熟人式称呼随魔王形象被带到另一个角色身上。',
    people:['波赞鲁','丽可丽丝'], sources:['nicknames','glossary','bahamut']},
  {tag:'nickname', title:'二哈、D桑', subject:'迪哈尔特', query:'迪哈 二哈 D桑 格列哈特',
    copy:'玩家整理中都指《梦幻模拟战 III》主角迪哈尔特。两种称呼的首发出处和具体起因仍待考证。《剑之海》开发日志另外确认，格列哈特就是同一人物的新身份。',
    people:['迪哈尔特','格列哈特（迪哈尔特）'], sources:['nicknames','bahamut','seaLog']},
  {tag:'nickname', title:'辣个男人', subject:'利昂', query:'那个男人 大陆最强骑士 里昂',
    copy:'部分中文论坛用“那个男人”或“辣个男人”调侃利昂。更容易验证的正式称谓是“大陆最强的骑士”，也是手游重现的经典战役名。',
    people:['利昂'], sources:['bahamut','oldAnnouncement']},
  {tag:'nickname', title:'奶骑', subject:'蒂亚莉丝', query:'奶骑 小奶骑 治疗',
    copy:'从骑乘外观与治疗支援定位取来的简称。它常见于阵容攻略，直接告诉队友讨论的是哪位治疗角色。',
    people:['蒂亚莉丝'], sources:['nicknames','glossary']},
  {tag:'nickname', title:'小红帽与白毛', subject:'埃格贝尔特、泽瑞达', query:'小红帽 白毛 老红帽',
    copy:'红帽指埃格贝尔特的显眼帽饰，白毛常指泽瑞达的银白发。两者以外观当记忆点，实际所指应结合梦战讨论的语境。',
    people:['埃格贝尔特','泽瑞达'], sources:['nicknames','glossary']},
  {tag:'gameplay', title:'3C', subject:'技能占用 3 点 Cost', query:'3cost 觉醒 永恒的辉光',
    copy:'手游把觉醒阶段解锁的 3 Cost 技能简称为“3C”。例如艾尔文的“永恒的辉光”。社区用它快速讨论配装和出手时机。',
    people:['艾尔文'], sources:['awakening','elwin','builds']},
  {tag:'gameplay', title:'盒子、BP', subject:'巅峰竞技场的候选阵容与禁选', query:'盒子 Ban Pick 十五人',
    copy:'“盒子”通常指巅峰竞技场事先组好的 15 人候选阵容；BP 是禁用和选择（Ban/Pick）。玩家会用“带进盒子”讨论一个英雄是否值得占用候选位。',
    picture:'p15', people:[], sources:['box','arena']},
  {tag:'community', title:'吐槽大师', subject:'艾梅达的人设进入技能名', query:'粉毛 终极吐槽 吐槽大会',
    copy:'艾梅达的官方技能用“吐槽大师”“终极吐槽”等名称，把队伍里的吐槽担当做成战斗里能看见的弱化效果。攻略引用的是实际技能，也在重复角色的喜剧标签。',
    people:['艾梅达'], sources:['aimeeda','beginner']},

];

const mobileReputation = [
  {title:'战棋值得琢磨', image:'p15', imageNote:'手游战场画面',
   copy:'兵种、站位、技能和关卡目标能组合出多种解法。2019 年独立媒体肯定了战术深度，国服长评也提到解开高难关的成就感。',
   sources:['mediaReview','reviewStrategy','reviewFriction']},
  {title:'经典值得回来重温', image:'series2', imageNote:'经典二代 · 漆原智志插画',
   copy:'时空裂缝把熟悉角色、原作战役和阵营路线变成可重玩的内容。日服玩家评价具体点到帝国路线及利昂声优的延续。',
   sources:['oldAnnouncement','reviewJapan','wsChapter']},
  {title:'喜欢的老角色还能继续用', image:'figure17:艾尔文', imageNote:'手游角色 · 艾尔文',
   copy:'觉醒和 SP 重塑让艾尔文等旧角色有了新打法。玩家也提到兵营等养成进度偏慢。',
   sources:['elwin','fifth','reviews']},
  {title:'持续有内容可玩、可讨论', image:'mobile-trails', imageNote:'2026 年《零之轨迹》联动',
   copy:'八周年仍有剧本、联动和巅峰赛季更新。玩家有高难关可拆解、有角色可讨论，也有禁选对局可复盘。',
   sources:['anniv','trails','seasons','box']},
];

function cultureLinks(ids) {return '';
}

function cultureImages(keys, css='') {
  return '<div class="culture-images '+css+'">'+keys.map(key=>photoButton(key)).join('')+'</div>';
}

let cultureCategory = 'all';
let cultureQuery = '';
const nicknames26={"艾尔文": "25 25文 25仔 二五文 二五仔 三姓家奴 帝国打工人 零元购", "海恩": "正宫 真女主", "利昂": "辣个男人 里昂", "利亚特": "小绿帽 绿帽哥", "巴尔加斯": "光头", "索尼娅": "小摩托", "利斯塔": "海贼王 钩子", "埃格贝尔特": "小红帽", "波赞鲁": "波波", "丽可丽丝": "女波波", "迪哈尔特": "二哈 D桑", "蒂亚莉丝": "奶骑", "露娜": "弓露娜 飞露娜", "弗拉基亚": "变化鸡 千面搅屎棍", "雪露法妮尔": "大公主", "安洁丽娜": "二公主", "兰迪乌斯": "蓝迪 绿迪", "古巨拉": "狗子", "克拉蕾特": "小雪莉", "马修": "三小强 黑毛", "格尼尔": "三小强 黄毛", "艾梅达": "三小强 吐槽大师", "泽瑞达": "白毛", "雪莉": "落跑公主", "基斯": "吉斯 社畜"};
const biographies26=[["雾风", "东渡的剑客", "雾风从东方渡海而来，随身带着一把刀，也带着一桩家仇。", "雾风", "梦战 III", ["雾风第一次跟弗拉基亚交手，没能报仇。他从东方一路追到艾露萨利亚，练剑时想的都是下一次碰上那位魔女，怎样才能赢。", "跟着迪哈尔特行军久了，他开始怀疑，即使杀了弗拉基亚，家乡还有什么在等他。等到魔女化成巨龙拦路，站在他身边的已经有了一群同伴。", "战后，雾风回乡重建家园。临行前，他把随身的刀「虎彻」留给了迪哈尔特。"]], ["加艾鲁", "元帅梦", "加艾鲁一直惦记着元帅的位子。论起打败仗后该由谁担责，他倒很有主意。", "", "群像", ["吃了败仗，加艾鲁原以为会受罚。亚鲁特缪拉却把飞空艇交给他，指望他从空中接应地面部队。帝国军里，很少有人能得到这样的第二次机会。", "加艾鲁看重的是军功。战局一坏，他急着撇清自己的责任。后来黑暗势力许给他更大的权力，他便调转兵锋，向当初提拔他的元帅下手。"]], ["巴拉尔群臣", "巴拉尔的王命", "父王的命令越来越古怪。芙蕾雅身边的将领中，谁敢第一个抗命？", "", "群像", ["维达尔王的命令一道比一道残酷，巴拉尔的将领们各有各的应对。有人领命出征，把疑虑留在军帐里。迪欧斯对国王彻底失望，干脆离开了。", "后来芙蕾雅亲自请他回来，他一度回绝。公主要他效力的那个国家，正是他不愿再替它打仗的巴拉尔。直到他相信芙蕾雅有意改变父亲的做法，才答应重新出仕。"]], ["亚鲁特缪拉", "浮空城的奇袭", "迪哈尔特举行授勋礼时，亚鲁特缪拉的部队已经到了城下。", "亚鲁特缪拉", "梦战 III", ["攻打拉卡斯时，亚鲁特缪拉选中了迪哈尔特受封的那天。浮空城陷落，幸存的骑士四散逃亡。到了两国谈妥停战、各自准备撤军时，元帅却连身边的人也保不住了。", "安娜被魔族掳走，加艾鲁又在背后发难。法娜为救元帅丧命。亚鲁特缪拉拿起魔剑阿鲁哈萨特，想要挽回失去的一切，最终成了新的波赞鲁。"]], ["索菲亚", "女神之门", "拉卡斯的反抗军里，有一位能听见女神声音的少女。", "索菲亚", "梦战 III", ["索菲亚的父亲法贝尔是大祭司。拉卡斯陷入战火后，索菲亚离开熟悉的神殿，跟着反抗军在各地奔走。一路上，士兵们最先领教的是她疗伤的本领。", "等到众人向女神之门进发，队伍里再多一名剑士也解决不了眼前的难题。要借女神的力量对抗魔剑，得靠索菲亚这样的巫女替人们传达心愿。"]], ["莉法妮", "魔法师的笔记", "莉法妮一路随军研究魔法，后世的魔法师尊她为近代魔法的始祖。", "莉法妮", "梦战 III", ["迪哈尔特认识莉法妮时，她已经在琢磨一件很费工夫的事。自己能够施放的魔法，换个人来学，究竟该从哪一步教起？", "她把施法的过程逐一推演，写成后来者也能读懂的公式。几百年后，年轻魔法师仍在沿用她的研究。后世称她为「近代魔法始祖」，说的就是这份留给学生的功课。"]], ["三代群像", "留下断后的人", "浮空城失守后，迪哈尔特能带人撤出，多亏了留在身后的那批人。", "", "群像", ["三代里有些将领，玩家只在对面见过。战局不利时，他们先让部下撤走，自己留下拦住复国军。玩家追上去打倒敌将，刚刚脱身的那批士兵也就失去了统帅。", "同样的事后来也发生在复国军一方。雷蒙德带着众人打回故国，刚做了国王，又把灵魂留在圣剑里。儿子路因接过王位时，父亲已无法在身边教他怎样治国。"]], ["艾尔文", "霸者线的王座", "帝国倒了，魔族也败了。艾尔文把最后一战留给了女神。", "艾尔文", "梦战 II", ["在《Der》的独立路线里，艾尔文借过帝国的兵，也接受过魔族的援助。索尼娅率军赶到时，曾帮他扭转战局。到争夺双剑时，连波赞鲁也无法再号令他。", "打败皇帝和魔族之后，艾尔文还要面对杰西卡与女神。过去陪他寻找圣剑的人，如今要阻止他挥剑。", "霸者的结局也有分别。有人肯留在身边的艾尔文，和众叛亲离的孤王，走过的是同一条称霸之路。"]], ["帝国军", "帝国线的结局", "利昂和艾尔文终于并肩作战。这一次，挡住他们去路的是光辉军。", "", "群像", ["艾尔文投奔帝国后，最先变的是战场上的旗色。青龙骑士团可以放心交给利昂，过去一起从萨尔拉斯出发的伙伴，却要设法挡住帝国军。", "皇帝和魔族的合作也没维持到最后。索尼娅可以随众人讨伐波赞鲁，夺回魔剑。等战争结束，帝国做到了巴恩哈特当初许诺的统一，光辉军却再也等不到艾尔文归队了。"]], ["巴尔加斯", "没赶上的团聚", "巴尔加斯奉命迎战光辉军时，妻子快要生了。", "巴尔加斯", "梦战 II", ["炎龙军团奉命拦截光辉军，巴尔加斯的妻子眼看就要临盆。部下知道这件事，劝他回家。平日冲锋总在最前面的军团长，这回有了一个谁都能接受的离队理由。", "巴尔加斯还是留下了。士兵们跟着他打过那么多仗，他不愿让他们独自迎战圣剑的继承人。走光辉路线的玩家要继续前进，就得亲手击败这位急着回家的父亲。"]], ["伊梅尔达", "冰龙军团长", "伊梅尔达坐上了帝国四将军的位子。她还想再往上走。", "伊梅尔达", "梦战 II", ["伊梅尔达统率冰龙军团，战败的副官很难得到她的宽恕。她对别人要求严苛，替自己打算时却留足了余地。", "帝国一旦显出败相，她考虑的是手里还有多少兵，能不能带着残部撤回北方。利昂愿意陪皇帝守到最后，伊梅尔达却想给自己留一支足以东山再起的军队。"]], ["伊梅尔达", "从法师到骑兵", "手游典藏版的伊梅尔达骑上了战马。早期的开场动画里也能找到她统率骑兵的身影。", "伊梅尔达", "梦战 II", ["提到冰龙军团，人们常先想起一排能用魔法远远打击敌军的法师。手游里的伊梅尔达换上典藏形态，骑上战马，连靠近敌人的方式也变了。", "这副打扮有迹可循。早期电脑版本的开场动画里，就能看到她率领骑兵的身影。把那段动画和手游的立绘放在一起，倒像是终于轮到她亲自带队冲锋了。"]], ["马库雷", "港口重逢", "马库雷喊了一声「玛丽安蒂尔」。眼前的妹妹只记得自己叫拉姆达。", "", "群像", ["基扎洛夫的实验给马库雷留下了一副经过改造的身体。他一边躲避追兵，一边学着驾驭这副身体。逃出来以后，他还得找到也被带走的妹妹。", "在港口，马库雷认出了玛丽安蒂尔。可他喊出妹妹的名字，对方却只认得实验室里的代号「拉姆达」。对马库雷来说，兄妹失散的日子到这天就结束了。对拉姆达来说，哥哥还是个陌生人。"]], ["法娜与安娜", "帝国姐妹", "法娜跟随元帅出征，妹妹安娜却落入魔族手中。", "法娜", "梦战 III", ["法娜随亚鲁特缪拉征战，妹妹安娜在后方侍奉神明。两国将要停战时，魔族绑走了安娜，法娜只得向不久前还在交战的迪哈尔特一行求助。", "救出妹妹，姐妹俩也没能安稳相聚多久。加艾鲁突袭，法娜为保护元帅而死。后来元帅握住魔剑，姐姐拼命救下来的人，成了安娜和同伴不得不面对的敌人。"]], ["艾马林克", "元帅走后", "亚鲁特缪拉离开后，守住利古里亚的重担落在了艾马林克肩上。", "艾马林克", "梦战 III", ["艾马林克带骑兵打仗，尤其善于抓住对方追得太急的时机。一旦敌军拉长队伍，他便能回身包抄，让追兵反倒落进包围。", "等到加艾鲁背叛、法娜战死，元帅又离开帝国，骑兵再快也追不回这场变故。艾马林克选择留下，收拾残部，守着利古里亚等元帅回来。"]], ["芙蕾雅", "公主的军令", "芙蕾雅奉父王之命出征，在敌阵中看见了老朋友迪哈尔特。", "芙蕾雅", "梦战 III", ["芙蕾雅在战场上认出了迪哈尔特。两人早就相识，可她身后站着奉王命出征的巴拉尔军。交战失利时，还是黑骑士赶来，才把她从险境里救了出去。", "回到军中，她越来越难解释父王的命令。等她查到魔族在背后操纵国王，战场上又多了一个难题。她得说服那些已经对王室失望的旧臣，再信她一次。"]], ["古巨拉", "最后的圣兽", "从守护圣地到替队友挡刀，古巨拉每换一种形态，打法也跟着变。", "古巨拉", "梦战 III", ["三代寻找古巨拉的那一关，巴拉尔军也在找它。双方抢着往前赶，谁先找到这头圣兽，比谁消灭的敌人多更要紧。", "轮到玩家指挥古巨拉，才会发现它能变出好几副模样。手游沿用了这个设定，把不同形态分到各条职业线上。队伍要下水作战，或是要有人替同伴扛住攻击，带的可以是同一头圣兽。"]], ["贝蒂", "兰斯的妹妹", "重制版给了贝蒂一条自己的路线。哥哥决定跟雷丁走，她还得替达尔希斯打算。", "贝蒂", "梦战 I", ["贝蒂小时候最崇拜的人是哥哥兰斯。做一名帝国骑士、替达尔希斯出战，对她来说，原本就是追随哥哥最自然的办法。", "《Ⅰ＆Ⅱ》重制版让兄妹碰上了一个难题。魔物现身，兰斯愿意暂时放下旧怨，和雷丁联手。贝蒂却还记得，眼前这位王子率军打进了自己的国家。她和哥哥从这里走上了不同的路。"]], ["杰西卡", "杰西卡门下", "海恩跟她学魔法，埃格贝尔特也曾是她的学生。后来两人在战场上各为其主。", "杰西卡", "梦战 Ⅱ", ["埃格贝尔特跟杰西卡学魔法时，师徒俩最难谈拢的是何时出手。学生想趁黑暗势力还没恢复就主动进攻。离开老师后，他把这个主张带到了巴恩哈特身边。", "多年后，杰西卡又在寻找圣剑的队伍里遇见一个有天分的年轻人。MD 版《梦战Ⅱ》的部分结局写到，海恩在战后拜她为师。", "两人都进过杰西卡门下，拜师却隔着一场战争。海恩和埃格贝尔特交手时，还没有这层同门关系。"]], ["海恩", "海恩跟谁走", "海恩跑来请艾尔文救莉亚娜。到后来，连莉亚娜都可能离队，他却还在。", "海恩", "梦战 II", ["萨尔拉斯出事那天，海恩急着找人救莉亚娜。村里跟他一起长大的姑娘被帝国军盯上了，他能请来的帮手，是个叫艾尔文的流浪剑士。", "到了《Der》，艾尔文可以接受利昂的邀约。莉亚娜和雪莉会离开，最初为了莉亚娜才来求助的海恩却跟着艾尔文进了帝国。玩家叫他「真女主」，多半是在替这份交情打趣。", "海恩自己从小想当的是大魔法师。MD 版的部分结局给了他一个好去处，战争结束后，他成了杰西卡的学生。"]], ["利昂", "青龙骑士团的邀请", "利昂想替皇帝找个能并肩作战的人。他看中了几次拦下自己的艾尔文。", "利昂", "梦战 II", ["利昂第一次带兵出现在萨尔拉斯，艾尔文得从他手里救人。后来魔物袭村，旧伤未愈的利昂又带着副官利亚特赶去救援。这回，正在村里迎战魔物的也是艾尔文。", "两人都愿意为村民拔剑。利昂相信，只要巴恩哈特统一大陆，各地就不用再靠过路的剑士救急。所以在《Der》里，他向这个几次坏了帝国大事的人发出了邀请。"]], ["维拉", "尘土里的援军", "维拉让马匹扬起尘土。敌军远远望见，以为援兵已经赶到。", "维拉", "梦战 IV", ["维拉赶回去时，塞蕾娜还在苦守。真正的援军来不及赶到，他就先让马匹扬起一片尘土。隔得远，敌军看得见烟尘，却数不清后面究竟跟着多少人。", "对面迟疑的这点工夫，足够守军重整队伍。等到援兵赶上，维拉下令追击。刚才还被围在城里的那支队伍，转眼间追到了敌人身后。"]], ["塞蕾娜", "等到反攻那一刻", "塞蕾娜苦守了这么久，维拉回来后的命令却是出城追击。", "塞蕾娜", "梦战 IV", ["提督维拉不在，守军只能听塞蕾娜调遣。敌军一轮接一轮地攻来，她得把队伍留在阵地上，既不能让对方冲进城，也不能把最后一点兵力耗在反击上。", "等维拉带着漫天烟尘出现，敌人误以为大军已到，开始动摇。塞蕾娜接到的下一道命令是追击。维拉能临时唱这出戏，靠的是她手里还有一支能出城作战的队伍。"]], ["迪哈尔特", "授勋那天", "迪哈尔特刚受封为骑士，拉卡斯的浮空城就失守了。", "迪哈尔特", "梦战 III", ["授勋礼上，迪哈尔特刚刚成为拉卡斯的骑士，利古里亚的飞空艇便攻了进来。浮空城陷落，他带着幸存者逃出王城，投奔雷蒙德。", "复国军一面争夺女神之门，一面寻找盟友。昔日的敌将亚鲁特缪拉一度愿意停战，老朋友芙蕾雅却还得奉命与他交锋。", "等到魔剑落入元帅手中，打回王城已经不够了。迪哈尔特最终带上寄宿着西格哈特灵魂的圣剑，去迎战新一任波赞鲁。"]], ["阿卡娅", "草原上的西卡族", "跟着阿卡娅离开草原，西卡族的往事也渐渐浮出水面。", "", "群像", ["迪哈尔特一行赶到西卡族祭坛时，大族长已经开始主持仪式。众人闯入祭场，才把阿卡娅救了出来。她随后跟着这群外乡人离开了草原。", "到了手游里，西卡族的故事还在继续。一次婚礼上，魔族前来捣乱，阿卡娅和银狼联手把它们赶走。上一次有人闯进仪式是为了救她，这回轮到她护着一对新人成婚。"]], ["拉古与古罗布", "魔族的使者", "拉古和古罗布挑起人类各国的战事，让本可以联手的两支军队打了起来。", "", "群像", ["维达尔王陷入痛苦时，拉古找到了接近他的机会。此后，由国王亲口下达的命令，一道道把巴拉尔推向战争。连最忠心的臣子也很难分清，自己究竟在替谁效命。", "古罗布和拉古追随的是暗之王子。等到法娜遇害、亚鲁特缪拉在愤怒中拿起魔剑，魔族便又有了一位可以效忠的波赞鲁。"]], ["蒂亚莉丝", "战旗之下", "蒂亚莉丝年纪最小。手游里，前排的骑兵敢往前冲，常常是因为她刚给过治疗。", "蒂亚莉丝", "梦战 III", ["浮空城陷落那天，蒂亚莉丝失去了父亲。跟着迪哈尔特逃出来的时候，她还是个孩子，却已经能在交战中用魔法迎敌，替负伤的同伴疗伤。", "拉卡斯复国后，她继续跟着众人讨伐魔族。多年后，手游玩家叫她「奶骑」。独角兽跑得快，前排骑兵冲出去多远，她就能追上去把治疗送到多远。"]], ["银狼", "反抗军的耳目", "打探军情、穿过敌人的岗哨，这些差事银狼最拿手。", "银狼", "梦战 III", ["银狼手下有一支熟悉拉卡斯各地道路的队伍。复国军缺兵时，他们能直接参战。两军隔着关卡互相猜测动向时，银狼还有别的用处。", "迪哈尔特要打听失踪者的去向，可以托银狼分头找人。可连他也没能及时查到杰利奥鲁的下落。后来师徒重逢，那位失踪的老师已经披上了黑骑士的铠甲。"]], ["露娜", "接过父亲的军令", "父亲战死后，露娜要替整支反抗军决定下一步往哪走。", "露娜", "梦战 III", ["露娜刚接手指挥，就碰上两拨敌军。合兵硬打，复国军得同时对付两边。她先仔细看了看对方究竟是怎样凑到一起的。", "两边暂时肯联手，各自想要的东西却不同。露娜的主意是先拆散这层合作，再分别迎击。迪哈尔特听完，便把这场仗交给她来指挥。"]], ["雷丁", "撤出王城", "初代第一关，父王还在城里迎敌，玩家却得亲手把雷丁送出城。", "雷丁", "梦战 I", ["王城被攻破时，伊尔扎克要儿子先走。初代开场，玩家眼看着父王和沃尔科夫留在身后，得亲手把雷丁往城外送。", "后来雷丁借来援军，夺回王城，越过瓦尔河向达尔希斯进军。他还碰到过一支洗劫村庄的队伍。查清来历才知道，那是附近领主派来催租的私兵。", "夺回一座城有明确的胜负条件。等他坐上父亲的位子，这些打着领主旗号进村的人也归他管了。"]], ["兰斯", "兰斯的去处", "一路追着雷丁打的帝国骑士，战后带着巴尔迪亚的娜姆去了北方。", "兰斯", "梦战 I", ["雷丁刚逃出王城时，身后追得最紧的就是兰斯。等到巴尔迪亚军反攻，两人在河岸又交了一次手。先前的追兵成了挡在雷丁面前的守将。", "魔物出现后，兰斯终于同雷丁站到了一边。战后他谢绝封地，和娜姆一起北上。后来雪莉出身的卡尔萨斯王国，便由这位帝国骑士和巴尔迪亚的侍卫共同建立。"]], ["克丽丝", "牧师也能打", "把克丽丝留在后排加血，很容易错过她和敌人贴身交手的样子。", "克丽丝", "梦战 I", ["雷丁在逃亡途中遇见了正在各地游历的克丽丝。年轻的见习僧侣跟着队伍一路走，伤兵自然要找她。等到兰斯追上来，雷丁才见识到她近身交手的本领。", "老玩家拿她开玩笑，说是「你不信圣光，我也略懂拳脚」。让克丽丝带兵顶到前排，打完一轮再给自己人疗伤，就知道这句玩笑是怎么来的了。"]], ["雪莉", "出走的公主", "雪莉骑上天马就能离开王宫，留在卡尔萨斯的人可有得忙了。", "雪莉", "梦战 II", ["雪莉嫌王宫拘束，常骑着天马跑出去。等卡尔萨斯遭到围攻，留守的基斯却把全军的目标定得很简单，守到公主回来。", "等她赶回去，城里的守军多了一支能越过山地直扑敌后的部队。她身边还有教过她剑术的老将阿伦。平日最让人操心的那个人，偏偏是守城时大家最盼着见到的人。"]], ["洛加与索尼娅", "兄妹重逢", "洛加终于找到了妹妹。索尼娅已经拿起武器，站在了人类的对面。", "洛加", "梦战 II", ["洛加四处打听妹妹的下落。再见面时，索尼娅已经投向魔族。她有一半魔族血统，从小受过人类的排斥。哥哥盼着她回去，她却不相信哥哥明白自己经历过什么。", "在战场上，玩家可以让洛加走到她身边劝说。第一次谈话未必能留住她。《Der》的不同路线里，兄妹有时还得交手，有时终于能并肩出战。"]], ["埃格贝尔特", "从杰西卡门下到帝国", "埃格贝尔特曾跟随杰西卡学习魔法，后来却替巴恩哈特谋划夺取魔剑。", "埃格贝尔特", "梦战 II", ["埃格贝尔特学魔法时，常和老师杰西卡争论一件事。既然知道黑暗势力早晚会回来，为什么要等到魔族动手才迎战？", "后来他遇到了巴恩哈特。佣兵出身的皇帝需要一位能替他谋划全局的军师，埃格贝尔特则看中了帝国调动大军的能力。两人一路扩张版图，最后连魔剑也列入了计划。", "等杰西卡再遇见这个学生，他已经能以整个黑龙魔导师团的力量，阻拦老师和光辉军了。"]], ["杰利奥鲁与蕾拉", "黑骑士的真名", "杰利奥鲁失踪后，迪哈尔特与一名黑骑士几度交手，直到最后才认出自己的老师。", "杰利奥鲁&蕾拉", "梦战 III", ["杰利奥鲁失踪以后，迪哈尔特托银狼四处寻人，一直没有音讯。与此同时，巴拉尔军中出现了一名黑骑士，好几次在战局最险的时候救走芙蕾雅。", "揭开面甲，迪哈尔特才认出自己的老师。后来，杰利奥鲁摆脱了魔族的控制，以黑骑士的身份赶回拉斐尔城，救下了蕾拉和城里的居民。", "战后，他把自己的手链交给蕾拉，托词说是杰利奥鲁留下的遗物。蕾拉终于等到了爱人的消息，却不知道送来消息的人就是他。"]], ["雷蒙德父子", "雷蒙德与路因", "父亲雷蒙德收留了迪哈尔特，儿子路因则成了雷丁这一支王族的先祖。", "", "群像", ["浮空城失守后，雷蒙德子爵收留了迪哈尔特。他能调动大军迎击利古里亚的主力，也肯让儿子路因跟着迪哈尔特，在一场场小规模交战中学着带兵。", "战后，雷蒙德成了艾露斯利德的开国君主，改名西格哈特。后来他为铸剑献出了灵魂，路因接过父亲的王位。", "初代的雷丁继承了路因这一支的血脉。他守护的圣剑里，住着自己那位开国先祖。"]], ["艾尔文", "给帝国打工", "答应利昂的邀请后，艾尔文得带着帝国军去攻打昔日的伙伴。", "艾尔文", "梦战 II", ["玩家把艾尔文加入帝国说成「跳槽」，利昂自然就是登门挖人的那一位。此前艾尔文是个流浪剑士，遇上不平事，拔剑帮忙，打完还能接着赶路。", "进了帝国，今天奉命迎击光辉军，明天又要赶往维尔泽利亚讨伐魔族。最尴尬的差事还得数迎战老朋友。帝国当初去萨尔拉斯抢人，是他挡在莉亚娜前面。如今轮到他替帝国开路了。"]], ["波赞鲁", "暗之王子", "每隔几代，波赞鲁就会再度现身。这个称号背后，藏过多少人的名字？", "波赞鲁", "梦战 I", ["《梦战Ⅱ》里，光辉军和帝国军忙着争夺圣剑时，波赞鲁身边已经有了拉娜和索尼娅。一位是光之巫女的孪生姐姐，另一位有一半人类血统。两人原本都和对面的人有亲缘。", "三代又往前追了一层。法娜遇害后，帝国元帅亚鲁特缪拉握住魔剑，成了新的波赞鲁。暗之王子会一再出现，正因为这个名字可以换一个人来继承。"]], ["巴恩哈特", "佣兵出身的皇帝", "巴恩哈特从佣兵一路打到皇位，打算用同样的办法结束大陆的混战。", "巴恩哈特", "梦战 II", ["巴恩哈特靠替人打仗为生，见过领主们怎样争夺领地。后来他自己做了皇帝，打算把各国并进同一个帝国，让大陆上再也没有诸侯可争。", "利昂愿意替他冲锋，埃格贝尔特替他谋划夺剑。两人追随的是同一位皇帝，对魔剑却各有顾虑。巴恩哈特相信自己能驾驭那股力量，愿意拿刚建立的帝国冒这个险。", "在《Der》里，艾尔文也有机会站到皇帝这一边，亲自打完这场统一战争。"]], ["幽瞳幻惑使", "幽瞳幻惑使的打法", "换位后还能再行动。弗拉基亚该把这一回合留给敌人，还是留给队友？", "幽瞳幻惑使", "LLR 典藏形态", ["幽瞳幻惑使能和目标互换位置，换完还可以再次行动。出手前先看目标脚下那一格。换过去能打到谁，原先站在那儿的单位又会落在哪里，往往比这一击能打多少血更要紧。", "遇到身上挂满强化效果的对手，可以接上单体攻击，先把对方的强化转成弱化。若队友急需解围，她也能利用换位靠近伤员，替周围的部队回血、驱散弱化。"]], ["娜姆", "娜姆与兰斯", "王城陷落时，娜姆护着雷丁突围。后来，她和追击王子的兰斯成了夫妻。", "娜姆", "梦战 I", ["娜姆在王城担任侍卫时，最紧要的差事是把雷丁活着送出去。王子带着援军回来，她又跟着他收复故土。那一路上，帝国骑士兰斯多次挡在他们面前。", "魔物来袭，双方才有机会并肩作战。战后，娜姆和兰斯一起离开巴尔迪亚，北上建立了卡尔萨斯。到了二代，这个国家的公主雪莉又骑着天马出现在光辉军中。"]], ["弗拉基亚", "冒名者", "弗拉基亚混进王宫，只需要一张守卫认得的脸。", "弗拉基亚", "梦战 III", ["弗拉基亚最难对付的本领是变成别人。只要借来一张熟悉的脸，她便能接近一国的君主，也能让雾风在战场上失去冷静。雾风追了她那么远，一认出仇人就想独自冲过去。", "真到了正面交锋，她又把远程炮车藏在重兵后方。迪哈尔特一行得稳住阵脚，一点点拆掉这层掩护。等到手下的魔物接连倒下，魔女索性化身巨龙，亲自拦路。"]], ["莉亚娜", "巫女的选择", "莉亚娜在萨尔拉斯长大。再见到姐姐时，拉娜已经成了暗之巫女。", "莉亚娜", "梦战 II", ["萨尔拉斯的见习巫女莉亚娜有个失散多年的双胞胎姐姐。等姐妹重逢，拉娜已经替波赞鲁效力。要把姐姐带回来，莉亚娜得一次次走到两军交锋的地方。", "在《Der》的分支里，她还会试着劝艾尔文回头。艾尔文若执意替帝国出战，她便离开队伍，即使当初救她的人正是艾尔文。", "有的结局写到了战后。莉亚娜办起孤儿院，收留那些在战争里失去家人的孩子。"]], ["达尔希斯群像", "达尔希斯的败军", "帝国战败，兰斯和贝蒂这对兄妹各自选了一条路。", "", "群像", ["从达尔希斯一方看，突袭巴尔迪亚几乎样样顺利。加里乌斯率军攻入王城，伊尔扎克战死，圣剑也落入帝国手中。漏掉的只有一个人，逃出城的王子雷丁。", "于是兰斯得一路追赶，设法在王子搬来援军之前拦下他。等雷丁带兵回来，达尔希斯军只得从攻城改为守城。开战时抢下的先机，就耗在这一来一回之间。"]], ["利奇", "离开村子的那天", "蕾伽尔被掳走，利奇和兰迪乌斯追着妹妹的下落，一路走到了两国交战的前线。", "利奇", "梦战 IV", ["基扎洛夫把请愿的村民当成叛军，派兵血洗村庄。蕾伽尔被掳走，利奇和兰迪乌斯逃过一劫。两人离开家，原本只想把妹妹找回来。", "路上，他们从联邦军手中救下了卡昆西斯的双胞胎公主。利奇第一次见到安洁丽娜和雪露法妮尔，后来竟一路跟到她们的国家，担起了护卫的职责。村子里的少年就这样卷进了两国的战争。"]], ["光与混沌", "两位神的代言人", "露茜莉丝有杰西卡，卡奥斯有波赞鲁。两位代言人在人间各自做了些什么？", "", "群像", ["露茜莉丝派杰西卡引导光辉后裔，卡奥斯则借波赞鲁在人间活动。圣剑可以封住魔剑，黑暗王子也能被击败，可过了几代，杰西卡还得再找一位愿意拔剑的人。", "三代给出过一种解释。亚鲁特缪拉失去法娜时，最迫切的愿望是把她救回来。魔剑恰好能让他相信这件事办得到。只要还有人愿意为这样的愿望付出代价，卡奥斯就有机会再找到一位代言人。"]], ["巴尔迪亚王国", "巴尔迪亚的遗迹", "雷丁曾经夺回的王城，到了艾尔文寻找圣剑的年代，已经只剩遗迹。", "", "群像", ["达尔希斯军打进王城，伊尔扎克没有把所有人都留在身边。他让沃尔科夫护送王子突围，指明要雷丁去找霍金公爵。王城之外，还有人能借给王子一支军队。", "雷丁果然带兵回来，收复了巴尔迪亚。可到了《梦战Ⅱ》，艾尔文循着圣剑的下落再来，王城只剩遗迹。", "几百年前，雷丁要把圣剑带回巴尔迪亚。几百年后，他的后人艾尔文来到同一个地方，把剑带了出去。"]]],jokes26=[["正传", "沃尔科夫挡箭", "雷丁、沃尔科夫", "初代第一关，王子得先逃出城。老玩家说的「挡箭」，就是让老骑士留在追兵和雷丁之间。后来再开一局，有人偏想试试，能不能让两个人都走出去？"], ["正传", "硬刚利昂", "梦战 II 第一关", "村民还在逃，攻略却在算怎么打赢青龙骑士团长。有人一遍遍存档读档，把「第一关强杀利昂」当成自己的隐藏胜利条件。"], ["正传", "旅游博主、战争英雄变老赖", "艾尔文", "玩家把两个人的战后生活放在一起算账，莉亚娜忙着照料孤儿，艾尔文又去流浪了。孤儿院的事，怎么全落在一个人身上？"], ["正传", "独角兽暗恋", "雪莉", "天马公主为什么去学回复魔法？有玩家替她想了个理由，换条转职路线，队里就多一个能陪艾尔文走下去的治疗。这是玩家对职业选择的想象。"], ["正传", "单身老社畜", "吉斯、基斯", "有玩家为了看吉斯出门邂逅未来妻子的结局，读档时先查他的撤退次数。堂堂飞兵统帅，连姻缘也得看出勤记录。"], ["正传", "政治联姻？", "雷丁、克丽丝、娜姆", "讨论雷丁为什么选择克丽丝时，有人连教会的支持都算了进去。把恋爱剧情当成王国外交来读，是玩家开的玩笑。"], ["正传", "祖先竟是我自己", "利昂、迪哈尔特", "二代开局被利昂追，三代却要亲自培养他的先祖迪哈尔特。按发行顺序玩到这里，老玩家才反应过来，自己也给青龙骑士团出过力。"], ["外号", "黑毛、黄毛、粉毛", "马修、格尼尔、艾梅达", "「黄毛护卫，粉毛回血，黑毛上前。」早期攻略里，三个人的发色就能写完一回合的指令。"], ["外号", "唯一副官", "利亚特", "青龙骑士团长身边那顶绿帽子太好认，玩家拿他开玩笑，帝国的副官里怎么总是你出镜？"], ["社区", "卖梗电商", "周年直播", "老玩家给巴尔加斯取名「光头」，周年直播索性拿洗发水做起了广告。听到商品名，再看代言人，笑点就到了。"], ["社区", "跨界脑洞三巨头", "樱花大战、战场女武神、宇宙骑士", "光武机甲能不能转职？战车怎么开上方格地图？宇宙骑士又能在一回合里动几次？玩家把这三次联动放在一起，比较原作的招牌动作怎样变成战棋规则。"], ["彩蛋", "名字怎么来的？", "Fantasy Simulation", "卡带上的日文「ファンタジーシミュレーション」说的是奇幻模拟游戏。中文圈流传一种说法，早年有人把类型说明当成了标题。译名的确切来历仍有争议。"], ["彩蛋", "洗脸盆垫肩", "漆原智志", "男骑士的肩甲宽到进门要侧身，女骑士的盔甲却被笑称「省铁」。老玩家用这对反差认画风。"], ["彩蛋", "女神问答", "开局重来", "为了换个初始职业或多拿一件装备，有人拿小本子把答案抄了下来。魔导石、加速靴能不能拿到，还得看具体版本。"], ["彩蛋", "开局先跑", "雷丁、迪哈尔特", "一代逃出王城，三代刚受封就得撤。再加上二代开场营救巫女，玩家把这几种开场合称「跑路、抢牧师」。"], ["彩蛋", "红发祖传", "雷丁、艾尔文", "两位红发剑士前后拿起圣剑，发色也就成了老玩家认亲的玩笑。光辉后裔当然还有其他发色。"], ["彩蛋", "魔族劳模又回来了", "波赞鲁", "上一代刚打倒暗之王子，下一代又听见这个名字。玩家借灰太狼的口头禅打趣他。波赞鲁的称号确实能换人继承。"], ["彩蛋", "隐藏商店", "选关与秘籍", "卡带旁常压着一张抄满方向键的小纸条。选关、买稀有道具、试全魔法，各平台的暗号并不通用。"], ["彩蛋", "全员 99", "魔导石与转生之石", "转职路线走到头，再用道具重练。有人借反复转职和经验结算挑战属性上限，「全员 99」成了练级党的口号。"], ["彩蛋", "人呢？打出屏幕了", "MD 二代", "小兵挤作一团，挨打时张嘴后跳，连指挥官也会被一路挤出画面。那几秒钟的小人对冲，比战报还让人印象深。"], ["彩蛋", "LUNGRISSER？", "卡带上的英文名", "翻看早期包装，有玩家注意到 LUNGRISSER 的拼法，北美初代又叫 Warsong。后来熟悉的 Langrisser，和日文标题「ラングリッサー」指向同一把圣剑。"], ["彩蛋", "PS2 版「索尼背锅」", "三代 PS2 版", "玩家拿移植版的服装改动和选关秘籍开玩笑，顺手把账记在平台头上。「背锅」是调侃，谁拍板改的还得另查。"], ["彩蛋", "天书翻译", "三代 PC 中文版", "老玩家吐槽，字都认识，人名和地名一换译法就跟不上了。有关韩文转译的说法也在玩家间流传。"], ["彩蛋", "中世纪机战", "魔动巨兵", "从《Guyframe》的机甲到五代的卫星兵器，玩着玩着，骑士与魔法师也要操心红月轨道。于是有人问，下一作要不要去《超级机器人大战》串个门？"], ["正传", "25文、二五仔、三姓家奴", "艾尔文", "《Der》里可以离开光辉军加入帝国，后来又有机会自立。不同路线上的选择被玩家拼在一起，便有了「艾路萨莉亚头号二五仔」。攻略里的 25、25文也指他。"], ["正传", "零元购大师", "艾尔文", "打完仗先别走。领主的椅子、水井、雪莉家和杰西卡的房间，都有人特意绕过去搜一格。玩家把沿途捡隐藏道具叫作「零元购」。"], ["正传", "正宫真女主", "海恩", "清秀头像让一些看不懂日文的玩家误认了他的性别。后来艾尔文几度改换阵营，留到最后的往往还是海恩。「真正的女主角」说的是这份交情。"], ["正传", "异界肌肉法师", "海恩", "海恩施展魔法招来了兄贵，自己却被带去练肌肉。等杰西卡在四代隐藏关撞见他，隔了两百年，昔日的小法师竟在学「桃色突袭」。"], ["正传", "辣个男人、战场推土机", "利昂", "二代骑兵冲锋时拖着残像，步兵一排排倒下。后来攻略里只写「辣个男人」，玩家也认得是青龙骑士团长。"], ["正传", "光头暖男、模范丈夫", "巴尔加斯", "炎龙兵团长在阵前硬得像堵墙，回家却只惦记妻子和刚出生的女儿。光辉线再遇巴尔加斯，知道他家里有人等着，反倒下不了手。"], ["正传", "落跑公主、皇家街溜子", "雪莉", "卡尔萨斯的王宫留不住雪莉。别人出城要等军令，公主一骑上天马，倒得派人去找她。"], ["正传", "卡尔萨斯老社畜", "基斯", "吉斯得追着偷跑的公主四处奔波。等战争结束，他还要修城、清魔兽。玩家算了算，卡尔萨斯最忙的职位恐怕就是飞兵统帅。"], ["正传", "战棋变 Galgame、端水翻车", "梦战 III", "好感度和告白让战棋玩出了恋爱游戏的味道。想把每个人都照顾到，最后却独自离开的玩家，把这叫作「端水失败」。"], ["正传", "筋肉（笑）城", "梦战 IV", "隐藏关「筋肉（笑）城」里，城墙上的笑字也值得派主角去调查。玩家还记得四色外星人，以及宝箱里铁哑铃和魔法比基尼的二选一。"], ["正传", "呗园抢麦练级", "梦战 V", "隐藏关「呗园」把唱歌也变成了战术。玩家利用唱歌时兄贵不主动进攻的空当，堵住路口慢慢练级。"], ["正传", "帝国打工人", "艾尔文", "玩家把加入帝国叫「跳槽」，把利昂伸出的手叫「入职邀请」。从前想方设法要打倒的将军，转眼成了同事。"], ["正传", "利昂模拟战", "利昂、里昂", "早期手游里，利昂突击之后还能再走三格。队友刚赶到，他已经打完撤回来了。老玩家干脆用他的名字给游戏改名。"], ["正传", "小绿帽、绿帽哥", "利亚特、利亚德", "青龙骑士团的副官常戴绿色帽子。这个外号看帽子就懂，和感情经历无关。"], ["正传", "没人想当伊梅尔达的下一任副官", "伊梅尔达", "冰龙军团长处置败将时毫不留情。玩家看完剧情，替她手下的人捏了把汗，谁还敢接这份差事？"], ["正传", "传送跑路大师、极度护短", "杰西卡", "遇到麻烦就传送，收拾残局的活留给光辉后裔。玩家一边抱怨老师会派活，一边又说她偏爱海恩和利斯塔。"], ["正传", "你不信圣光，我也略懂拳脚", "克丽丝", "一代的圣职者也能站上前线。克丽丝既能打又能恢复，玩家管她迎战兰斯叫「物理超度」。"], ["正传", "年轻人就该自己创业", "兰斯与娜姆", "战后两人远走建国。放到人物志的玩笑里，兰斯谢绝了现成的职位，拉上合伙人娜姆，创办了卡尔萨斯。"], ["外号", "三小强", "马修、艾梅达、格尼尔", "手游开场就能凑齐这支队伍。抽到的英雄换了好几轮，回到主线，带路的依然是他们三个。"], ["外号", "奶骑", "蒂亚莉丝", "骑着独角兽的治疗者。队友喊「带奶骑」，通常就指她。"], ["外号", "波波、女波波", "波赞鲁、丽可丽丝", "波波是魔王的昵称。丽可丽丝也和黑暗力量有关，因而有了女波波、波萝的叫法。"], ["外号", "二哈、D桑", "迪哈尔特", "一个取名字的谐音，一个用英文名首字母加日语敬称。"], ["外号", "小红帽、白毛", "埃格贝尔特、泽瑞达", "前者看兜帽，后者看发色。两位都是靠外观就能在攻略里对上号的角色。"], ["外号", "大公主、二公主", "雪露法妮尔、安洁丽娜", "卡昆西斯的双生姐妹，姐姐擅长魔法，妹妹擅长飞行。"], ["外号", "狗子", "古巨拉", "圣兽的样子像只大狗。竞技场里有人说「先禁狗」，说的就是他。"], ["外号", "蓝迪、绿迪", "兰迪乌斯", "蓝色骑兵图标和绿色枪兵图标，指向同一个人的两种职业路线。"], ["外号", "小雪莉", "克拉蕾特", "同为卡尔萨斯公主，同样擅长飞行，还都喜欢溜出王宫。"], ["外号", "黑骑士、狗男女", "杰利奥鲁与蕾拉", "悲剧里的两个人到了手游共用一张卡。后一个称呼是玩家对双人卡的戏称。"], ["外号", "变化鸡", "弗拉基亚", "一会儿是熟人，一会儿又是敌军。千面魔女的变身本领让玩家给她起了这个绰号。"], ["外号", "吐槽大师", "艾梅达", "队伍里的吐槽担当连技能都叫「吐槽大师」，还有一招「终极吐槽」。"], ["外号", "小摩托", "索尼娅", "皮肤里换上了机车。看见攻略里「上摩托」，别去兵营找坐骑。"], ["外号", "海贼王、钩子", "利斯塔、莱斯特、雷斯塔", "一个外号来自海盗身份，另一个来自把敌人钩过来的技能。"], ["外号", "弓露娜、飞露娜", "露娜", "同一个人，走弓骑还是飞兵路线，会改变射程和走位。看攻略先看前面那个字。"], ["攻略", "红石头、蓝石头、红马", "兵种", "分别是熔岩巨人、水晶塑造者和皇家骑兵。最后一个看的是骑兵的红色铠甲。"], ["攻略", "白嫖弓", "乌勒尔之弓", "射程加一格，能站在部分敌人的反击距离之外输出。"], ["攻略", "3C", "觉醒技能", "占三点技能容量的技能。塞进一招 3C，往往得给其他技能腾位置。"], ["攻略", "超绝", "超绝强化", "给同阵营的队友提供强化。攻略里问「谁带超绝」，就是在定队伍里谁负责这一招。"], ["攻略", "盒子、BP", "巅峰竞技场", "盒子是备选的十五人阵容。BP 指双方轮流禁用和选人，进地图前较量已经开始。"], ["攻略", "过T、莽阵、龟阵", "竞技场打法", "突破或绕开护卫去打后排叫过 T。高速压上是莽阵，靠多名护卫和治疗拖回合反击是龟阵。"], ["攻略", "时钟、清风、满月", "附魔", "时钟看技能冷却能否刷新，清风盼额外移动，满月则希望把血量维持在高位来保住属性加成。"], ["攻略", "开荒三句真言", "早期推图口诀", "「前期抽姐妹，兵营只练魔女，尽量只抽单 UP。」当年玩家想把资源留给远程法师。这句老口诀有版本背景。"], ["攻略", "跑片", "命运之扉", "每天去刷英雄碎片，慢慢升星。有人算的是能省多少抽，有人算的是还要跑几个月。"], ["攻略", "双 UP 坑、歪池", "召唤", "两位英雄同时提高出现概率，偏偏总抽到另一个。玩家说「歪了」，说的就是没抽中目标。"], ["攻略", "大心、SP、铸纹", "养成", "大心指心之羁绊的深层强化，SP 让老英雄换一套形态与技能，铸纹则能进一步解锁角色能力。"], ["攻略", "短腿家族", "跑图", "少了利昂、元帅或加速辅助，每次进秘境都要花几回合赶路。全队还在挪格子，骑兵早就到终点了。"], ["攻略", "断腿与抄作业", "看攻略", "给敌人减移动力叫断腿。照着通关视频逐回合走叫抄作业，最怕自己的清风多触发一次。"], ["社区", "紫龙历", "卡池排期", "玩家用往期双 UP、精选池和联动的间隔推算下一期。猜中了叫「紫龙历」，排期变了就得重算。"], ["社区", "伏尔泰事件", "空之轨迹", "约修亚的女装皮肤与公主联盟归属曾引起争论。社区回忆里，回应邮件引用了与伏尔泰相关的名言，这场争议也因此得名。"], ["社区", "轨迹模拟战", "跨界联动", "从《空之轨迹》《闪之轨迹》到《黎之轨迹》《零之轨迹》，隔几年又能在梦战里见到熟面孔。老玩家笑说，留在梦战也能追完轨迹。"], ["社区", "幽游白书双池争议", "幽游白书", "部分玩家记住的是两轮召唤，也有人遗憾联动剧情与音乐不够丰富。社区常把这两件事放在一起谈。"], ["新作", "二哈换马甲", "格列哈特", "三代的迪哈尔特在《剑之海》有了新身份「格列哈特」。沿着「二哈」这个外号，又有人问，这次还要不要为告白结局端水？"], ["新作", "兄贵宝宝捉迷藏", "首测探索", "花丛自己晃了起来，稻草人也有点可疑。老玩家当年满地找隐藏关，现在要在地图上找伪装起来的小兄贵。"], ["新作", "不讲武德的逃课", "地形玩法", "玩家把冻河改道、断桥拦路或破墙抄近道叫作「逃课」。地图上那条最显眼的路，未必是最快的路。"], ["新作", "一点都不卷？", "评论区接梗", "看完实机，有人问「你们是一点都不卷吗？」不妨接一句「不卷 3D，卷脑子」，再看看同一场战斗，换个主将能省下几回合。"]];
const archive26=JSON.parse(document.getElementById('plates26').textContent);
function newPlate26(key){
 const item=archive26[key];
 if(!item.src){
  const bin=atob(item.data),arr=new Uint8Array(bin.length);
  for(let i=0;i<arr.length;i++)arr[i]=bin.charCodeAt(i);
  item.src=URL.createObjectURL(new Blob([arr],{type:'image/png'}));delete item.data;
 }
 return item.src;
}
function addArts26(){
 const music=$('#music'),art=$('#visual');
 for(const element of [music,art]){element.classList.remove('view');element.hidden=false}
 $('#sound14').append(music);$('#paint14').append(art);
 renderMusic();renderVisual();
 music.querySelector('h2').textContent='历代唱片室';
 const pages=document.createElement('section');pages.id='album26';art.append(pages);
 pages.innerHTML='<h3>历代画集</h3><nav class="chips26" aria-label="画集分卷"></nav><div class="prints26"></div>';
 const groups=['初代','二代','三代','四代','五代','重制版','漆原智志经典','剑之海','千年纪','转生','手游','封面','历代实机','群岛风景','联动海报'];
 const entries=Object.entries(archive26).map(([id,x])=>({name:x.name,group:x.group,id}));
 Object.keys(images).filter(k=>k.startsWith('classic:')).forEach(k=>entries.push({name:k.slice(8),group:6,key:k,label:'漆原智志经典人设'}));
 Object.keys(images).filter(k=>k.startsWith('remake:')).forEach(k=>entries.push({name:k.slice(7),group:5,key:k}));
 [['sea-chris-art','克丽丝 · 设计细节'],['sea-citrus-art','希崔丝 · 设计细节'],['sea-memory','克丽丝 · 记忆英灵']].forEach(([key,name])=>entries.push({key,name,group:7}));
 const grid=pages.querySelector('.prints26'),tabs=pages.querySelector('nav');
 function add(group,name,key,label){entries.push({group,name,key,label})}
 ['雷丁 克丽丝 兰斯 娜姆 杰西卡','艾尔文 莉亚娜 利昂 雪莉 海恩 巴恩哈特','迪哈尔特 露娜 索菲亚 莉法妮','兰迪乌斯 蕾伽尔 安洁丽娜 雪露法妮尔 兰芳特','西格玛 拉姆达 克拉蕾特 欧米伽 雷因法鲁斯','','','','达奇 琳 席昂 沙里克','阿雷斯 丽可丽丝','马修 格尼尔 艾梅达'].forEach((line,i)=>{
 if(line)for(const name of line.split(' '))if(!entries.some(x=>x.name===name&&x.group===i))add(i,name,'@'+name,'角色立绘')
 });
 for(const k of Object.keys(images))if(k.startsWith('sea15'))add(7,k.slice(5),k,'角色原画');
 ['i','ii','der','iii','iv','v','remake12','dc','millennium'].forEach((k,i)=>add(11,['梦战 Ⅰ','梦战 Ⅱ','梦战 Ⅱ · Der','梦战 Ⅲ','梦战 Ⅳ','梦战 Ⅴ','梦战 Ⅰ & Ⅱ','千年纪','千年纪 WS'][i],k==='dc'?k:'#'+k,['MD','MD','SFC','SS','PS','SS','PS','DC','WS'][i]));
 ['艾露斯利德','盖亚的纹章','Guyframe','梦战 Ⅰ','光辉的末裔','梦战 Ⅱ','Der','梦战 Ⅲ','梦战 Ⅳ','梦战 Ⅴ','千年纪','千年纪 WS','','','转生','手游','Ⅰ & Ⅱ 重制版'].forEach((n,i)=>{if(n)add(12,n,'p'+i,'游戏画面')});
 for(let i=0;i<6;i++){const key='sea-shot-'+i;add(13,'剑之海',key,'场景 '+(i+1))}
 const loaded=new Set();
 function change(group){
  if(group===14&&!loaded.has(group)){
   loadPosters33();
   for(const row of [...posters24].reverse())row.urls.forEach(src=>entries.push({src,group,name:row.ip,label:row.date}));
   loaded.add(group)
  }
  for(const b of tabs.children)b.setAttribute('aria-pressed',Number(b.dataset.group)===group);
  grid.replaceChildren();grid.classList.toggle('wide26',[6,12,13,14].includes(group));
  const items=entries.filter(x=>x.group===group);
  const label=x=>x.label||(['手游立绘','手游立绘','手游立绘','手游立绘','手游立绘','重制版','经典人设','剑之海'][group]);
  const picture=x=>'<img loading="lazy" alt="'+e(x.name)+'" src="'+(x.src||(x.key?art28(x.key):newPlate26(x.id)))+'">';
  function open(n){
   const x=items[n];
   showDetail(x.name+' · '+label(x),'<div class="large26">'+picture(x)+'</div><nav class="retro33"><button class="rim33">上一张</button><span>'+(n+1)+' / '+items.length+'</span><button class="rim33">下一张</button></nav>');
   $('#dialog-body').querySelectorAll('button.rim33').forEach((b,i)=>b.onclick=()=>open((n+(i?1:-1)+items.length)%items.length))
  }
  items.forEach((x,i)=>{
   const b=document.createElement('button');
   b.innerHTML='<span>'+picture(x)+'</span><b>'+e(x.name)+'</b><small>'+e(label(x))+'</small>';
   b.onclick=()=>open(i);grid.append(b);
  });
 }
 for(const i of [6,11,0,1,2,3,4,10,7,12,13,14,8,9,5]){const b=document.createElement('button');b.dataset.group=i;b.textContent=groups[i];b.onclick=()=>change(i);tabs.append(b)}change(6)
}

document.addEventListener('DOMContentLoaded',()=>{
 const url='https://notebook.google.com/notebook/5af58006-e208-4488-8335-59d30a345e2b/preview';
 const ask=document.createElement('a');ask.href=url;ask.target="_blank";ask.rel="noopener noreferrer";ask.id='ask33';ask.innerHTML='<svg class="ask-ico50" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/><path d="M10.2 8.2a2 2 0 1 1 2.4 1.95c-.55.14-.85.46-.85 1v.45m0 2.5h.01"/></svg><b>资料问答</b>';document.body.append(ask);
});

const frames35=['assets/media/img_d28f08290b.webp','assets/media/img_eda415de9c.webp'];
function portraits35(row){
 const [name,title,,cast]=row;
 const groups={
 '巴拉尔群臣':['迪欧斯','芙蕾雅'],'三代群像':['迪哈尔特','露娜','路因'],'帝国军':['巴恩哈特','利昂','巴尔加斯'],
 '马库雷':['麦克雷恩'],'阿卡娅':['亚卡'],'雷蒙德父子':['路因'],'达尔希斯群像':['兰斯','贝蒂'],'光与混沌':['露茜莉丝','卡奥斯'],'巴尔迪亚王国':['雷丁','娜姆','杰西卡'],
 '法娜与安娜':['法娜','安娜'],'洛加与索尼娅':['洛加','索尼娅'],'加艾鲁':['加艾鲁'],'拉古与古罗布':['拉古','古罗布']
 };
 const people=groups[name]||[title==='从法师到骑兵'?'冰渊凌御者':cast];
 return '<span class="faces35">'+people.map(n=>{
 const shot={加艾鲁:[0,182,480],拉古:[1,206,542],古罗布:[1,1100,477]}[n];
 const label=({亚卡:'阿卡娅',麦克雷恩:'马库雷'})[n]||n;
 const src=shot?'<img alt="'+label+'" src="'+frames35[shot[0]]+'" style="border-radius:0!important;--x:'+(-100*shot[1]/1280)+'%;--y:'+(-100*shot[2]/680)+'%">':renderImage((name==='光与混沌'?'classic:':'person:')+n,label,'loading="lazy"');
 return '<span style="border-radius:50%!important" class="face35'+(shot?' frame35':'')+'" title="'+e(label)+'">'+src+'</span>'
 }).join('')+'</span>'
}
function lives26(){
 const tab=$('#showLives'),query=$('#char-query'),panel=document.createElement('section');
 panel.onclick=ev=>{
 const btn=ev.target.closest('[data-read33]');if(!btn)return;
 const row=biographies26[+btn.dataset.read33],[name,title,,,category,paragraphs]=row;
 showDetail(name+' · '+title,'<article class="story33"><div class="by35">'+portraits35(row)+'<small>'+e(category)+'</small></div>'+paragraphs.map(x=>'<p>'+e(x)+'</p>').join('')+'</article>');
 $('#dialog-body').scrollTop=0;dialog.scrollTop=0;
 };
 panel.id='lives26';panel.hidden=true;$('#names12').after(panel);
 panel.innerHTML='<div class="biohead26"><h3>人物志</h3><output></output></div><div class="pages26"></div>';
 function write(){
 const q=query.value.trim().toLowerCase();
 const matched=biographies26.filter(r=>(r.join(' ')+' '+(nicknames26[r[3]]||'')).toLowerCase().includes(q));
 panel.querySelector('output').textContent=matched.length+' 篇';
 const pages=panel.querySelector('.pages26');
 pages.innerHTML=matched.map(row=>{const [name,title,body,cast,category]=row;
 return '<article><header>'+portraits35(row)+'<div><small>'+e(category)+'</small><h4>'+e(name)+'</h4></div></header><h5>'+e(title)+'</h5>'+p(body)+'<button class="rim33" data-read33="'+biographies26.indexOf(row)+'">阅读全文</button></article>'
 }).join('')||'<p>没有找到相关人物志，请试试其他名字。</p>'
 }
 tab.onclick=()=>{
  $('#names12').hidden=true;$('#map12').hidden=true;if($('#gates50'))$('#gates50').hidden=true;panel.hidden=false;
  for(const b of document.querySelectorAll('.finder12 nav button'))b.setAttribute('aria-pressed',b===tab);
  query.placeholder='搜人物志或故事';write()
 };
 query.oninput=()=>{if(!panel.hidden)write();else if($('#gates50')&&!$('#gates50').hidden)$('#gates50').refresh50();else $('#showNames').click();};
}
const gallery28=new Map(jokes26.map((r,i)=>[r[1],["p3", "@利昂", "@艾尔文/@莉亚娜", "@雪莉", "+基斯", "@雷丁/@克丽丝/@娜姆", "@迪哈尔特/@利昂", "@马修/@格尼尔/@艾梅达", "@利亚德", "+巴尔加斯", "!2/!9/!20", "#i", "classic-key-1", "classic:露茜莉丝", "series1", "classic:雷丁/classic:艾尔文", "classic:波赞鲁", "p6", "p7", "p5", "#ii", "series3", "p7", "p2", "classic:艾尔文", "series2", "classic:海恩", "+海恩", "classic:利昂", "classic:巴尔加斯", "classic:雪莉", "+基斯", "@迪哈尔特", "#iv", "#v", "classic:艾尔文/classic:巴恩哈特", "classic:利昂", "@利亚德", "classic:伊梅尔达", "classic:杰西卡", "classic:克丽丝", "classic:兰斯/classic:娜姆", "@马修/@艾梅达/@格尼尔", "+蒂亚莉丝", "classic:波赞鲁/@丽可丽丝", "@迪哈尔特", "classic:埃格贝尔特/@泽瑞达", "+雪露法妮尔/+安洁丽娜", "@古巨拉", "@兰迪乌斯", "+克拉蕾特", "@杰利奥鲁&蕾拉", "+弗拉基亚", "@艾梅达", "classic:索尼娅", "@利斯塔", "+露娜", "culture-gym-map", "+露娜", "@艾梅达", "classic:巴恩哈特", "p15", "@兰迪乌斯/+蒂亚莉丝", "@泽瑞达", "classic:莉亚娜/classic:拉娜", "@马修", "@雪露法妮尔/@安洁丽娜", "@艾尔文", "mobile-captain", "p15", "mobile-ws", "!1", "!22", "!3", "sea15格列哈特", "culture-sea-aniki", "sea-shot-2", "sea-shot-4"][i]]));
const urls28=new Map();
function art28(k){
 if(urls28.has(k))return urls28.get(k);
 let src;
 if(k.startsWith('@'))src=stand17[k.slice(1)];
 else if(k.startsWith('#'))src=arcadeCovers[k.slice(1)][0];
 else if(k.startsWith('+'))src=newPlate26(Object.keys(archive26).find(i=>archive26[i].name===k.slice(1)));
 else if(k==='dc')src='assets/media/img_713df6fd25.webp';
 else if(k.startsWith('!')){
 const item=posters24?.find(x=>x.ip===db.collab.find(x=>x.id===Number(k.slice(1))).ip);
 if(item)src=item.urls[0];
 else{const [type,b64]=JSON.parse($('#posters24').textContent).find(r=>r[0]===Number(k.slice(1)))[2][0];src=type==='url'?b64:'data:'+type+';base64,'+b64}
 }else src=images[k][0].startsWith('assets/')?images[k][0]:'data:image/webp;base64,'+images[k][0];
 if(src.startsWith('data:')){
 const [mime,b64]=src.split(','),buf=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
 src=URL.createObjectURL(new Blob([buf],{type:mime.split(';')[0].slice(5)}))
 }
 urls28.set(k,src);return src;
}
function picture28(keys,title){
 const group=keys.split('/');
 const imgs=group.map(k=>{
 const kind=k.startsWith('person:')?'icon28':/^[@+]|^(?:remake|classic):|^sea15/.test(k)?'stand28':k.startsWith('#')||k==='dc'||/^series/.test(k)?'cover28':'still28';
 const label=k[0]==='!'?db.collab.find(x=>x.id===Number(k.slice(1))).ip:k==='dc'?'千年纪 DC 版封面':k[0]==='#'?title+' · 游戏封面':k.replace(/^[@+]|^sea15|^(?:remake|classic):|^person:/,'');
 return '<img class="'+kind+'" loading="lazy" decoding="async" alt="'+e(kind==='still28'||k.startsWith('series')?imageLabel(k):label)+'" src="'+art28(k)+'">'
 }).join('');
 return '<button type="button" class="illustration28" data-zoom28="'+e(title)+'" aria-label="放大配图 · '+e(title)+'">'+imgs+'</button>'
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-zoom28]');if(!b)return;
 showDetail(b.dataset.zoom28,'<div class="zoom28">'+b.innerHTML.replaceAll('loading="lazy"','loading="eager"')+'</div>')
});
function artist28(work){
 const both=work===undefined;
 const caption=both?'1999 · Dreamcast　／　2000 · WonderSwan':work===10?'1999 · Dreamcast':'2000 · WonderSwan';
 const text=both?'介错（介錯）是太田仁与七户辉正共用的笔名。他们也创作了漫画《钢铁天使》和《神无月的巫女》。两部《千年纪》的角色设计和封面插画都由这对搭档负责。':'《千年纪》的角色设计、封面插画由漫画家组合介错（太田仁、七户辉正）负责。';
 const note=work===11?'席昂接过主角的位置。掌机的黑白战场上，铠甲的颜色退去，人物得靠发型、衣摆和武器的轮廓让人认出来。':'看 DC 封面的中央，两道蓝色剑光向外分开，剑柄之间正好露出达奇的脸。身后几个人物只画到肩头，靠发色和视线将拥挤的群像分出远近。';
 return '<section class="artist28"><figure>'+picture28(both?'dc/#millennium':work===10?'dc':'#millennium','介错 · 千年纪封面')+'<figcaption>'+caption+'</figcaption></figure><div><small>KAISHAKU　 /　角色设计</small><h3>介错与《千年纪》</h3>'+p(text)+p(note)+'</div></section>'
}

const poster36='assets/media/img_25698a1307.webp';
const games38=[
 ['初代 · PCE','40533-chou-aniki-super-big-brothers','pcecd','1992 年的横版射击。韦驮天和弁天带着两位健美搭档出击。'],
 ['爆烈乱斗篇 · SFC','22669-chou-aniki-bakuretsu-rantou-hen-japan','snes','1995 年的格斗外传，飞上擂台，和对手正面交锋。'],
 ['男人的魂札 · WS','31465-chou-aniki-otoko-no-tamafuda-j-m','wonderswan','掌机上的卡牌对战。肌肉也能打成一手好牌。'],
 ['究极无敌银河最强男 · PS','41502-chou-aniki-kyuukyoku-muteki-ginga-saikyou-otoko','psx','真人演出登场。留心画面里飞过来的每一张脸。']
 ];
const covers38=["assets/media/img_96027f9650.webp", "assets/media/img_20a6d812f2.webp", "assets/media/img_db4891fbb6.webp", "assets/media/img_e9704653ab.webp"];
const labels38=[['超兄贵','1992','PCE CD','横版射击'],['爆烈乱斗篇','1995','SFC','空中格斗'],['男人的魂札','2000','WS','卡牌对战'],['究极无敌银河最强男','1995','PS','横版射击']];
const portrait43='assets/media/img_311532b7dd.webp';
function renderAniki38(){
const story=[
 ['藏在「Ⅱ」里的两位兄贵','MD 版《梦幻模拟战Ⅱ》的标题出现前，同时按住右、下和 B 键。等画面亮起来，看一眼剑柄旁边。负责给游戏编号的两道竖线，换成了并肩站立的阿顿和萨姆逊。','想和他们交手，要等到第 12 关。以地图左上角为起点，让艾尔文走到横 4、纵 6 的位置。战后选 YES，队伍就会拐进「筋肉神殿」。两位昔日的飞行搭档已经当上指挥官，身边还跟着一队队士兵。','隐藏关 ?1 · 筋肉神殿','标题秘籍 · 右＋下＋B'],
 ['从隐藏关到兄贵健身房','手游里，老玩家说要去「刷兄贵」，多半是兵营缺材料了。想给雪莉练飞兵，就去找洛基。想给利昂练骑兵，得等萨姆森的训练开放。主机上费心寻找的对手，成了每周按日子见面的教练。','2020 年二周年预热时，官方又开了「兄贵照相馆」。完成每日任务，攒次数，一块块点亮相片。以前把秘籍抄在本子上的人，这次得记着每天回来拼图。','秘境 · 兄贵健身房','兵营训练地图'],
 ['藏在风景里的兄贵宝宝','《剑之海》首测里，兄贵宝宝会扮成树木、花丛和稻草人。走过去时，留意哪一棵树忽然扭了扭，哪一丛花在闪。靠近后，还可能听到笑声或哭声。','它们不在任务清单上。上前调查，伪装解除，才能看见小家伙的真面目。二代的老玩家知道在地图上找某一格，这回要找的，是风景里不合拍的那一下。','首测探索画面','解除伪装后的奖励']
];
const intros=[
 '韦驮天与弁天迎战银河健美冠军。阿顿和萨姆逊以僚机的身份随行，这对搭档后来出现在《梦战Ⅱ》的标题画面里。',
 '阿顿、萨姆逊和昔日搭档同场比武。擂台搬到空中，交手时得同时留意对手的高度和距离。',
 '掌机版把系列人物印上了卡牌。对局前要编排自己的牌组，再根据对手出的牌决定下一手。',
 '真人拍摄的面孔和肌肉被拼进飞行器与巨型敌人的造型中。这部作品把初代的健美表演搬进了实拍影像。'
];
const link39=(i,src)=>`<a class="art39" href="#muscle/play/${i}" data-play39="${i}" aria-label="试玩《${labels38[i][0]}》"><img src="${src}" alt="${labels38[i][0]}"><span><svg viewBox="0 0 20 20" aria-hidden="true" width="14" height="14"><path d="M5 3L17 10 5 17Z" fill="currentColor"/></svg>试玩</span></a>`;
return `<div class="feature38"><header class="mast38"><div><small>MASAYA　 /　 CHO ANIKI</small><h2>筋肉神殿♂</h2><p>阿顿和萨姆逊最早是射击游戏里的飞行搭档。两年后，他们闯进《梦幻模拟战Ⅱ》，连标题里的「Ⅱ」也换成了他俩。</p></div>${link39(0,poster36)}</header>
${anikiStages.map((x,i)=>`<section class="spread38"><div><small>${x.era}</small><h3>${story[i][0]}</h3><p>${story[i][1]}</p><p>${story[i][2]}</p></div><figure>${[x.image,x.gallery[0]].map((key,j)=>'<div>'+photoButton(key)+'<figcaption>'+story[i][j+3]+'</figcaption></div>').join('')}</figure></section>${i===0?`<section class="inter38 arc43"><small>SEGA SATURN　 /　 隐藏剧本</small>
<h3>从蓝色光点到卡拉 OK 店</h3>
<article><b>Ⅲ</b><div><h4>迪哈尔特的健美考试</h4><p>第 27 话的地图上有三个蓝色光点。让迪哈尔特依次走向东、南、西，先参拜，再跳舞，最后摆一个健美姿势。做完全套，隐藏剧本「男の美学と女王様」才会向这位拉卡斯骑士敞开大门。</p></div></article>
<article><b>Ⅳ</b><div><h4>筋肉（笑）城里的老熟人</h4><p>城名里的「笑」字也占着地图上的一格。让兰迪乌斯亲自去调查，还能找到道具。更叫人意外的是，二代的魔法师海恩竟然也在兄贵的世界里，正要跟主角一行争那条回去的路。</p><p>海恩在这里是隐藏剧情的客串。他的本传故事仍在艾尔文的时代。</p></div></article>
<article><b>Ⅴ</b><div><h4>呗园 · 麦克风交给谁</h4><p>第 15 关拿到的招待券写着「五人、三十分钟」。克拉蕾特想去唱歌，一行人到了店里才发现，兄贵已经占了场子。双方干脆比赛，看谁能先让全队唱完。</p><p>限时三十回合。<strong>拿着麦克风的人会成为兄贵的目标。</strong>于是，队友要替歌手挡路，还得想好下一支麦克风传给谁。</p></div></article>
</section>
`:i===1?`<section class="gym43"><small>兄贵健身房　 /　 训练日历</small><h3>练兵材料去哪找</h3><div>${[['周一 · 周四','安东','步兵','琼斯','弓兵、刺客'],['周二 · 周五','巴兰','枪兵','洛基','飞兵、水兵'],['周三 · 周六','萨姆森','骑兵','尼姆','僧兵、魔物、法师']].map(([day,a,b,c,d])=>'<article><h4>'+day+'</h4><span><b>'+a+'</b>'+b+'</span><span><b>'+c+'</b>'+d+'</span></article>').join('')}</div><p>周日六间训练室全部开放。</p></section>
<section class="inter38"><small>2019　 /　 Ⅰ &amp; Ⅱ 重制版</small><h3>谁给神殿里的兄贵配了音？</h3><p>二代重制时，筋肉神殿也跟着回来了。阿顿由杉田智和配音，萨姆逊由マフィア梶田配音。两位曾经靠一张标题画面逗笑玩家的老搭档，这次开口就能认出来。</p></section>`:''}`).join('')}
<section class="spread38"><div><small>1992　 /　 PC ENGINE</small><h3>初代《超兄贵》</h3><p>日语里的「兄貴」可以叫亲哥哥，也可以称呼自己敬重的大哥。Masaya 给它加上一个「超」字，做成了一款横版射击游戏。中文玩家后来聊起梦战，单说「兄贵」，大家就知道指的是那群摆着健美姿势的肌肉男。</p><p>初代《超兄贵》里，银河健美大赛的十连冠得主有个难题。他的母星快耗尽了蛋白粉。为了保住这一身肌肉，帝王打起了别的星球的主意。</p><p>玩家操纵韦驮天或弁天迎战。飞到身边帮忙的两架「僚机」长着光头、胸肌和一身晒得发亮的皮肤。他们就是阿顿与萨姆逊。后来《爱·超兄贵》干脆让这对搭档站到了主角的位置。</p></div><figure>${link39(0,covers38[0])}<figcaption>1992　·　PCE CD　·　横版射击</figcaption></figure></section>
<section class="works39"><small>GAME SELECTION　 /　 作品选介</small><h3>格斗、实拍与卡牌外传</h3><div>${[1,3,2].map(i=>`<article>${link39(i,covers38[i])}<small>${labels38[i].slice(1).join('　·　')}</small><h4>${labels38[i][0]}</h4><p>${intros[i]}</p></article>`).join('')}</div></section>
<section class="inter38"><small>舞台与声音　 /　 CAMP</small><h3>健美造型与叶山宏治的配乐</h3><div class="two36"><p>健美比赛有一套庄重的仪式。走到台前，转身，绷紧肌肉，让灯光沿着肩背滑下来。把整套动作搬到宇宙里，两位大哥照做，一点也没觉得哪里不对。这种把夸张演得煞有介事的趣味，常被称作「坎普」。</p><p>叶山宏治给《超兄贵》写音乐，也把人声当作节拍来用。听《兄貴と私》，短促的喊声一遍遍钻进鼓点。关掉画面，耳边那股健身房里互相打气的劲儿还在。</p></div></section>
<section class="web43">
<small>网络文化　 /　 同一个称呼，两段来历</small>
<h3>从「兄貴」到「哲♂学」</h3>
<p>日语里的「兄貴」可以指哥哥，也可以用来称呼自己佩服的大哥。1994 年《梦战Ⅱ》里的笑点，先看一眼标题就懂了。两个健美先生摆好架势，郑重其事地替游戏充当罗马数字。后来弹幕里的「兄贵」，还有另一段来历。</p>
<div class="duo43"><figure><img src="${portrait43}" loading="lazy" alt="比利·海灵顿在东京的活动照片"><figcaption>比利·海灵顿　东京，2011<br>摄影 Danny Choo · <a href="https://commons.wikimedia.org/wiki/File:Billy_Herrington.jpg" target="_blank" rel="noopener">图片出处</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a></figcaption></figure>
<div><h4>2007　比利·海灵顿与空耳剪辑</h4>
<p>日本视频站 Niconico 上，有人把比利·海灵顿（Billy Herrington）出演的男性成人影片里的摔跤片段剪了出来。观众把英语对白听成日语，再配上字幕，这叫「空耳」。一句听起来像「歪みねぇな」的台词，后来成了夸人够厉害的弹幕。</p>
<p>剪辑者把人声、拍击声切成节拍，配上熟悉的游戏音乐。传到中文社区，「比利王」「哲♂学」也跟着流行起来。有人玩男性之间的暧昧梗，有人专门来听节奏和空耳。</p>
<h4>2010 / 2018　红头巾与「香蕉君」</h4>
<p>里卡多·米洛斯（Ricardo Milos）的舞蹈片段在 2010 年传到 Niconico，2018 年又随短视频混剪走红。屏幕里本来放着别的内容，音乐一转，戴红头巾的舞者突然入镜。中文观众熟悉的「香蕉君」，就常在这个节拍上登场。</p></div></div>
<blockquote>《梦战》的筋肉神殿早在这些视频流行前就已出现。后来两边的观众借用了同一个称呼。健美表演可以有不同的解读，单凭肌肉、姿势或一句「兄贵」，推断不出一个人的性取向。</blockquote>
</section>
<footer class="code40"><small>MD　 /　 梦幻模拟战Ⅱ</small><h3>《筋肉方块》隐藏口令</h3><div><button data-code40="ArrowLeft" aria-label="左">←</button><button data-code40="ArrowRight" aria-label="右">→</button><button data-code40="Enter">回车</button><button data-code40="KeyC">C</button></div><p>MD 二代在读档画面用这组按键选关。本站用它打开小游戏，回车代替 Start。<br>依次输入或点按上方按键。三连消有特别来宾。</p></footer></div>`;
}
function renderMuscle38(){
$('#muscle').innerHTML=`${renderAniki38()}<section class="play38" hidden><header><small>MASAYA　 /　 CHO ANIKI</small><h2>超兄贵试玩室</h2></header><div class="shelf38">${[0,1,3,2].map(i=>`<button data-cc36="${i}" aria-pressed="false"><img src="${covers38[i]}" alt=""><span><small>${labels38[i][1]}　·　${labels38[i][2]}</small><strong>${labels38[i][0]}</strong></span></button>`).join('')}</div>
<section class="tv38"><div class="bar38"><button id="back38">返回专题</button><b></b><button id="pick38" aria-expanded="false">切换游戏</button><button id="go36">重试</button><a id="direct36" target="_blank" rel="noopener noreferrer">独立窗口</a><button id="full38">进入全屏</button></div><div class="screen38"></div></section><p id="desc38"></p></section>`;

const room=$('#muscle .play38'),shelf=room.querySelector('.shelf38'),pick=$('#pick38');
room.querySelector('.bar38').after(shelf);
function choose(open){shelf.hidden=!open;pick.setAttribute('aria-expanded',open);pick.textContent=open?'收起':'切换游戏'}
choose(false);
const enter=()=>{if(room.requestFullscreen&&!document.fullscreenElement)room.requestFullscreen().catch(()=>{})};
let last39=null;
for(const link of document.querySelectorAll('#muscle [data-play39]'))link.onclick=ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;
 ev.preventDefault();last39=link;history.pushState(null,'',link.hash);navigate();enter();
};
$('#back38').onclick=()=>{
 if(last39){history.back();return}
 history.replaceState(null,'','#muscle');navigate()
};
room.restore39=()=>{
 const origin=last39;last39=null;
 if(origin)requestAnimationFrame(()=>{if(activeView==='muscle'&&room.hidden){origin.focus({preventScroll:true});origin.scrollIntoView({block:'center',behavior:'instant'})}})
};
pick.onclick=()=>choose(shelf.hidden);
for(const b of room.querySelectorAll('[data-cc36]'))b.onclick=()=>{
 const id=b.dataset.cc36;history.replaceState(null,'','#muscle/play/'+id);play38(id);choose(false)
};
$('#full38').onclick=()=>document.fullscreenElement?document.exitFullscreen():enter();
if(!room.requestFullscreen)$('#full38').hidden=true;
document.addEventListener('fullscreenchange',()=>$('#full38').textContent=document.fullscreenElement===room?'退出全屏':'进入全屏');
}
function room38(target,part,id){
 const room=$('#muscle .play38');if(!room)return;
 const playing=target==='muscle'&&(part==='play'||/^[0-3]$/.test(part));
 document.body.classList.toggle('playing38',playing);
 room.hidden=!playing;
 $('#muscle .feature38').hidden=playing;
 if(playing){
  if(!$('#muscle .shelf38').hidden)$('#pick38').click();
  play38(part==='play'?id:part)
 }else{
  if(document.fullscreenElement&&room.contains(document.fullscreenElement))document.exitFullscreen().catch(()=>{});
  $('.screen38').replaceChildren();if(target==='muscle')room.restore39()
 }
}
function play38(id){
const i=['0','1','2','3'].includes(id)?Number(id):0;
const [name,slug,system,desc]=games38[i];$('#muscle .play38').dataset.game=i;
for(const b of $('#muscle').querySelectorAll('[data-cc36]'))b.setAttribute('aria-pressed',Number(b.dataset.cc36)===i);
$('.bar38 b').textContent=labels38[i][0]+' · '+labels38[i][3];
$('#desc38').textContent=desc+'　如长时间停在 Loading，请重试或使用独立窗口。';
$('#direct36').href='https://www.retrogames.cc/'+system+'-games/'+slug.replace(/^\d+-/,'')+'.html';
$('#go36').onclick=()=>play38(String(i));
const f=document.createElement('iframe');f.title=name;f.src='https://www.retrogames.cc/embed/'+slug+'.html';f.allowFullscreen=true;f.allow='cross-origin-isolated; gamepad';f.scrolling='no';
$('.screen38').replaceChildren(f);waiting=false;deck.pause();
}
function renderCulture(){
 const root=$('#culture');
 root.innerHTML='<header class="biohead26"><h2>梦战梗百科</h2><input type="search" id="culture-query" aria-label="搜索梗百科" placeholder="搜人物、外号或攻略黑话"></header><nav class="chips26" aria-label="梗百科分类"></nav><div id="culture-results" aria-live="polite"></div>';
 const nav=root.querySelector('nav');
 ['全部','彩蛋','正传','外号','攻略','新作'].forEach((key,i)=>{let b=document.createElement('button');b.textContent=['全部','历代彩蛋','正传名场面','手游外号','攻略与运营','剑之海'][i];b.onclick=()=>{cultureCategory=key;updateCulture();};nav.append(b)});
 cultureCategory='全部';cultureQuery='';updateCulture();
}
function updateCulture(){
 const norm=v=>v.normalize('NFKC').replace(/[\s·「」《》、，。！?？]+/g,'').toLowerCase();
 const query=cultureQuery.trim().split(/\s+/).map(norm);
 const aliases={'轨迹模拟战':'空轨 闪轨 黎轨 零轨','旅游博主、战争英雄变老赖':'红发色魔','异界肌肉法师':'练了两百年肌肉','幽游白书双池争议':'双池劝退 第二次弃坑潮','跨界脑洞三巨头':'光武战车与三动 一回合三动 开坦克','战棋变 Galgame、端水翻车':'端水大师翻车 单身狗 孤家寡人','传送跑路大师、极度护短':'雷斯塔','正宫真女主':'正宫娘娘 海恩才是正宫','硬刚利昂':'SL强杀利昂','筋肉（笑）城':'墙上的（笑）','双 UP 坑、歪池':'双UP坑'};
 const rows=jokes26.filter(([tag,title,name,body])=>{
 const matches=cultureCategory==='全部'||tag===cultureCategory||cultureCategory==='攻略'&&tag==='社区'||cultureCategory==='外号'&&['25文、二五仔、三姓家奴','小绿帽、绿帽哥','光头暖男、模范丈夫','辣个男人、战场推土机'].includes(title);
 const text=norm([title,name,body,aliases[title]||'',...name.split('、').map(n=>nicknames26[n]||''),...cultureTerms.filter(t=>t.title===title||t.subject===name).map(t=>t.query)].join(' '));
 return matches&&query.every(x=>text.includes(x))
 });


 document.querySelectorAll('#culture .chips26 button').forEach((b,i)=>b.setAttribute('aria-pressed',['全部','彩蛋','正传','外号','攻略','新作'][i]===cultureCategory));
 $('#culture-results').innerHTML=rows.map(([tag,title,name,body])=>'<article>'+picture28(gallery28.get(title),title)+'<small>'+e(tag)+'　/　'+e(name)+'</small><h4>'+e(title)+'</h4>'+p(body)+'</article>').join('')|| (hero.hidden?'<p>没有找到这个词，试试角色名或其他分类。</p>':'');
}
function renderBrandReputation() {
  const cards = mobileReputation.map(item=>'<article class="brand-rep-card">'+
    '<figure>'+photoButton(item.image)+'<figcaption>'+e(item.imageNote)+'</figcaption></figure>'+
    '<div><h5>'+e(item.title)+'</h5>'+p(item.copy)+cultureLinks(item.sources)+'</div></article>'
  ).join('');
  return '<section id="brand-reputation" class="brand-reputation" tabindex="-1" aria-labelledby="brand-reputation-title">'+
    '<div class="brand-rep-head"><h4 id="brand-reputation-title">手游积累的口碑</h4>'+
    '<p>《剑之海》最能承接的是玩家对战棋解题、经典角色和关卡再演绎的期待。养成、抽卡和竞技在公开评价中也各有争议。</p></div>'+
    '<div class="brand-rep-grid">'+cards+'</div>'+
    '<div class="brand-rep-friction"><h5>容易损耗口碑的体验</h5><ul>'+
    '<li><strong>新手与回归门槛。</strong>兵营、附魔及多层角色养成需要投入，部分回归玩家也提到功能集中涌现。</li>'+
    '<li><strong>抽卡落差。</strong>评价里同时有对免费资源的认可，以及对卡池歪卡、拿不到目标角色的挫败。</li>'+
    '<li><strong>竞技分化。</strong>禁选给核心玩家留下复盘空间；对阵容的培养要求和公平争议也会影响体验。</li></ul>'+
    cultureLinks(['reviews','reviewFriction','reviewGacha','arenaFair'])+'</div>'+
    '<p class="brand-rep-note">资料口径 · 2019 年媒体评测、国服公开长评、日服评价样例及 2026 年运营公告。公开评价为定性样本，满意度比例未知。</p></section>';
}

'use strict';
const db = JSON.parse(document.querySelector('#archive-data').textContent);
const images = JSON.parse(document.querySelector('#archive-images').textContent);
const $ = selector => document.querySelector(selector);
const e = value => String(value ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const values = obj => Object.values(obj);
const keys = obj => Object.keys(obj);
const p = value => value ? '<p>' + e(value) + '</p>' : '';
const h = value => '<h3>' + e(value) + '</h3>';
const stamp = (value, type='') => '<span class="stamp ' + type + '">' + e(value) + '</span>';
const card = html => '<article class="card">' + html + '</article>';
const grid = (html, three=false) => '<div class="grid' + (three?' three':'') + '">' + html + '</div>';
const head = (title,body) => '<header class="view-head"><h2>' + e(title) + '</h2>' + p(body) + '</header>';
const section = (title,body) => '<div class="section"><h3>' + e(title) + '</h3>' + body + '</div>';
const detail=(title,body)=>'<article class="note14"><h4>'+e(title)+'</h4>'+body+'</article>';
const kv = pairs => '<dl>' + pairs.filter(([,v])=>v).map(([k,v])=>'<dt>'+e(k)+'</dt><dd>'+e(v)+'</dd>').join('') + '</dl>';
const button = (label, data, value, active=false) => '<button type="button" data-'+data+'="'+e(value)+'" aria-pressed="'+active+'">'+e(label)+'</button>';
const choices = (entries, data, current, label) => '<div class="choices" role="group" aria-label="'+e(label)+'">'+entries.map(([value,name])=>button(name,data,value,value===current)).join('')+'</div>';
const select = (id, label, entries, current='') => '<label for="'+id+'">'+e(label)+'<select id="'+id+'">'+entries.map(([v,t])=>'<option value="'+e(v)+'"'+(v===current?' selected':'')+'>'+e(t)+'</option>').join('')+'</select></label>';

const refs=()=>'';
const web = {
  extreme:['版权方 Masaya 目录','https://www.e-xtreme.co.jp/service/ip/masaya/'],
  elthlead:['日本媒体艺术数据库 · Elthlead','https://mediaarts-db.artmuseums.go.jp/id/M736159?lang=en'],
  ir:['extreme 股东资料 · 系列年表','https://ir-library.kitaishihon.com/IrLibrary/6033_newsletter_2019Q4_jbat.pdf#page=3'],
  remake:['NIS America · I & II 重制','https://www.nisamerica.com/games/langrisser'],
  jp:['日本版《I & II》官网','https://www.langrisser.com/1_2/'],
  classic:['NIS America · 经典版本对照','https://nisamerica.com/langrisser-1-2/classic/'],
  mobile:['紫龙 · 手游官网','https://mz.zlongame.com/'],
  news:['紫龙 · 手游运营公告','https://news.zlongame.com/jx/mzgg/index.html'],
  ws:['紫龙 · 千年纪 WS 裂缝开放','https://news.zlongame.com/jx/mzgg/20240612/19643.html'],
  dc:['紫龙 · DC 命运重铸开启','https://news.zlongame.com/jx/mzgg/20251231/25709.html'],
  dcNext:['紫龙 · DC 命运重铸续篇','https://news.zlongame.com/jx/mzgg/20260909/27117.html'],
  anniv:['紫龙 · 八周年庆典前瞻','https://mz.zlongame.com/jx/mzgg/20260805/26902.html'],
  client:['紫龙 · 2025 客户端升级','https://news.zlongame.com/jx/mzgg/20250521/24097.html'],
  captain:['紫龙 · 名将联动公告','https://mz.zlongame.com/jx/mzgg/20240710/20016.html'],
  captainHK:['官方代理 · 上尉密令联动','https://levelone.com.hk/lg-newversion-0917/'],
  license:['国家新闻出版署 · 2026 年 5 月游戏审批','https://www.nppa.gov.cn/bsfw/jggs/yxspjg/gcwlyxspxx/202605/t20260526_991461.html'],
  mobileRights:['extreme · 中国版手游发行公示','https://www.e-xtreme.co.jp/wp-content/uploads/2018/08/fbff3da0010f45b6bb886108619fcd2f.pdf'],
  trails:['紫龙 · 零之轨迹联动公告','https://news.zlongame.com/jx/mzgg/20261202/27604.html'],
  falcom:['Falcom · 零之轨迹联动公告','https://www.falcom.co.jp/page/wp-content/uploads/2026/11/202611_Langrisser_Zeronokiseki.pdf'],
  sea:['TapTap · 剑之海预约和玩法','https://www.taptap.cn/app/880659'],
  steam:['Steam · 剑之海商店与发行状态','https://store.steampowered.com/app/4808030/Langrisser_Sea_of_Sword/'],
  reveal:['BlackJack Studio · 首曝','https://www.taptap.cn/moment/826758263881075510?group_id=1299787'],
  test:['剑之海官方 · 启程首测公告','https://www.taptap.cn/moment/835900018845026679?group_id=1299787'],
  dev:['剑之海官方 · 开发进度','https://www.taptap.cn/app/880659/topic?type=official'],
  motion:['巴哈姆特电玩疯 · 首测实机','https://www.youtube.com/watch?v=wJDDe8kRNqk'],
  bilibili:['Bilibili 游戏中心 · 梦幻模拟战','https://app.biligame.com/page/detail_share.html?id=206'],
};
const link = (id, label) => web[id] ? '<a class="external" href="'+e(web[id][1])+'" target="_blank" rel="noopener">'+e(label || web[id][0])+' ↗</a>' : '';
const links = (...ids) => '';
const badgeNotice = text => '<div class="notice">'+e(text)+'</div>';
Object.assign(images,{"series1": ["assets/media/raw_660a56726b.webp", "https://mz.zlongame.com/OnLine_Download/index.html", "\u68a6\u5e7b\u6a21\u62df\u6218 1 \u00b7 \u7d2b\u9f99\u5b98\u7f51\u5386\u4ee3\u4f5c\u54c1\u63d2\u753b", "https://mz.zlongame.com/OnLine_Download/images/time1.jpg", 480, 480], "series2": ["assets/media/raw_4fecd379d3.webp", "https://mz.zlongame.com/OnLine_Download/index.html", "\u68a6\u5e7b\u6a21\u62df\u6218 2 \u00b7 \u7d2b\u9f99\u5b98\u7f51\u5386\u4ee3\u4f5c\u54c1\u63d2\u753b", "https://mz.zlongame.com/OnLine_Download/images/time2.jpg", 480, 480], "series3": ["assets/media/raw_2e04440988.webp", "https://mz.zlongame.com/OnLine_Download/index.html", "\u68a6\u5e7b\u6a21\u62df\u6218 3 \u00b7 \u7d2b\u9f99\u5b98\u7f51\u5386\u4ee3\u4f5c\u54c1\u63d2\u753b", "https://mz.zlongame.com/OnLine_Download/images/time3.jpg", 480, 480], "series4": ["assets/media/raw_dda0d5885d.webp", "https://mz.zlongame.com/OnLine_Download/index.html", "\u68a6\u5e7b\u6a21\u62df\u6218 4 \u00b7 \u7d2b\u9f99\u5b98\u7f51\u5386\u4ee3\u4f5c\u54c1\u63d2\u753b", "https://mz.zlongame.com/OnLine_Download/images/time4.jpg", 480, 480], "series5": ["assets/media/raw_c3c3a098a8.webp", "https://mz.zlongame.com/OnLine_Download/index.html", "\u68a6\u5e7b\u6a21\u62df\u6218 5 \u00b7 \u7d2b\u9f99\u5b98\u7f51\u5386\u4ee3\u4f5c\u54c1\u63d2\u753b", "https://mz.zlongame.com/OnLine_Download/images/time5.jpg", 480, 480]});
const illustrationLabels={
  p0:'1987 · Elthlead',p1:'盖亚的纹章',p2:'Guyframe · PC-88',p3:'初代 · Mega Drive',p4:'光辉的末裔 · PC Engine',p5:'Ⅱ · Mega Drive',p6:'Der · Super Famicom',p7:'Ⅲ · Sega Saturn',p8:'Ⅳ · Sega Saturn',p9:'Ⅴ · Sega Saturn',p10:'千年纪 · Dreamcast',p11:'千年纪 WS · WonderSwan',p14:'转生 · Nintendo 3DS',p15:'梦幻模拟战 · 手游',p16:'I & II · 现代重制',
  'der-fx':'Der · PC-FX','crest-pce':'盖亚的纹章 · PC Engine','guyframe-pce':'Guyframe · PC Engine',
  'sea-shot-0':'剑之海 · 商店画面 01','sea-shot-1':'剑之海 · 城镇探索','sea-shot-2':'剑之海 · 商店画面 03','sea-shot-3':'剑之海 · 商店画面 04','sea-shot-4':'剑之海 · 商店画面 05','sea-shot-5':'剑之海 · 商店画面 06',
  'sea-memory':'剑之海 · 记忆英灵克丽丝','sea-chris-art':'克丽丝 · 焕新设计细节','sea-citrus-art':'希崔丝 · 焕新设计细节',
  'classic-key-0':'《I & II》· 初代经典人设','classic-key-1':'《I & II》· 二代经典人设',
  'remake-key-0':'《I & II》重制 · 雷丁与克丽丝','remake-key-1':'《I & II》重制 · 艾尔文','remake-key-2':'《I & II》重制 · 莉亚娜',
};
const imageLabel = key => illustrationLabels[key] || (/^(person|remake|classic|graph|figure17):/.test(key)?key.split(':')[1]:images[key]?.[2] || key);
const renderImage = (key,alt,attributes='') => {
  const img=images[key];
  if(key?.startsWith('figure17:'))return '<img src="'+stand17[key.slice(9)]+'" alt="'+e(alt||key.slice(9))+'" decoding="async" '+attributes+'>';
  return img ? '<img src="'+(img[0].startsWith('assets/')||img[0].startsWith('data:')||img[0].startsWith('http')?img[0]:'data:image/'+((key==="person:利斯塔"||key.startsWith("sea15"))?"png":key.startsWith("series")?"jpeg":"webp")+';base64,'+img[0])+'" alt="'+e(alt || imageLabel(key))+'" width="'+img[4]+'" height="'+img[5]+'" decoding="async" '+attributes+'>' : '';
};
const photoButton = (key, css='') => images[key] ? '<button type="button" class="'+css+'" data-image="'+e(key)+'" aria-label="放大 '+e(imageLabel(key))+'">'+renderImage(key,'','loading="lazy"')+'</button>' : '';
function plate(key,caption=true){
  const img=images[key];
  return img?'<figure class="plate">'+photoButton(key)+(caption?'<figcaption><strong>'+e(imageLabel(key))+'</strong><small>'+e(img[2])+'</small></figcaption>':'')+'</figure>':'';
}
function plates(ids,strip=false){
  const valid=ids.filter(key=>images[key]);
  if(!valid.length)return '';
  return '<div class="'+(strip?'plate-strip':'plate-grid')+'">'+valid.map(key=>plate(key)).join('')+'</div>';
}
const eraVisual = i => i===17?'sea-shot-1':'p'+i;
const classicGallery=['p3','p4','p5','p6','p7','p8','p9'];
const seaGallery=['sea-shot-0','sea-shot-1','sea-shot-2','sea-shot-3','sea-shot-4','sea-shot-5'];
const illustratedCharacters=Object.keys(images).filter(k=>k.startsWith('person:')).length;
function imageDetail(key){
  const img=images[key];
  if(!img)return;
  const previous=dialog.open?{title:$('#dialog-title').textContent,html:$('#dialog-body').innerHTML,focused:document.activeElement?.dataset.image}:null;
  showDetail(imageLabel(key),renderImage(key,'','class="lightbox-img"')+
    '<div class="lightbox-credit">'+e(img[2])+' <a href="'+e(img[1])+'" target="_blank" rel="noopener">查看图片来源 ↗</a>'+
    (previous?'<button type="button" data-gallery-back>返回档案</button>':'')+'</div>');
  if(previous) photoPrevious=previous;
}
let photoPrevious=null;

const nav = [
  ['overview','总览',''],
  ['strategy','品牌战略','品牌资产、市场口径与传播方案'],
  ['quiz','圣剑试炼','按代自选问答记忆与艾宾浩斯错题库'],
  ['timeline','作品编年','现实发售与经典五代'],
  ['design','游戏设计谱系','历代玩法的来源、后续与同类作品'],
  ['world','世界与剧情','双神双剑、十幕因果与四条路线'],
  ['characters','人物与谱系','214 条图鉴与跨代关系'],
  ['muscle','筋肉神殿♂',''],['culture','梗文化','兄贵的跨代演变、角色外号与攻略黑话'],
  ['tactics','战棋与体验','兵种沙盘、地形和女神问答'],
  ['arcade','怀旧试玩','原版画面与浏览器模拟器'],
  ['mobile','手游与新作','版本、联动与《剑之海》'],
  ['visual','视觉图鉴',''],['music','音乐试听',''],
  ['arts','游戏艺术',''],['archive','影像与文献',''],['sources','版本考证','资料分工、冲突和核验记录'],
];
const mainNav=[['overview','首页'],['timeline','历代作品'],['world','剧情编年'],['characters','人物谱系'],['arcade','怀旧馆'],['arts','游戏艺术'],['strategy','品牌屋']];
$('#nav').innerHTML = mainNav.map(([id,name])=>'<a href="#'+id+'">'+e(name)+'</a>').join('');
const inkIcons={
overview:'M3 11 12 3l9 8M5 10v11h14V10M10 21v-7h4v7',
timeline:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
characters:'M9 3h6v6H9zM12 9v4H5v3M12 13h7v3M2 16h6v5H2zM16 16h6v5h-6z',
arcade:'M8 6h8q4 0 5 10t-6-1H9q-7 11-6 1T8 6M6 11h5M8.5 8.5v5M16 11h.2M18 9h.2',
world:'M12 22V12L4 4M12 12l8-8M4 10V4h6M14 4h6v6',
music:'M8 17V6l12-3v12M8 17a3 3 0 1 1-3-3h3M20 15a3 3 0 1 1-3-3h3',
visual:'M2 4h20v16H2zM3 17l6-7 5 5 3-3 5 5M15 8h1',
tactics:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
quiz:'M12 3l2 4v9h-4V7zM8 16h8M12 16v5'
};
function glyph(key){return '<svg class="ink" aria-hidden="true" viewBox="0 0 24 24"><path d="'+(inkIcons[key]||inkIcons.timeline)+'"/></svg>';}
function markLinks(root){
 for(const a of root.querySelectorAll('a[href^="#"]')){
 if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',glyph(a.hash.slice(1)));
 }
}
inkIcons.arts=inkIcons.visual;
const contents31={
 timeline:[['经典五代','1'],['千年纪','work-10'],['手游联动','work-15/collab'],['剑之海','work-17']],
 world:[['纯剧情放映室','theater'],['圣剑创生','era-2'],['阵营分歧','light'],['双月真相','era-6'],['世界设定','lore']],
 characters:[['关系图',''],['人物名录','names'],['人物志','lives'],['命运之扉','gates']],
 arcade:[['怀旧试玩',''],['梦战梗百科','#culture'],['筋肉神殿♂','#muscle']],
 arts:[['美术',''],['历代画集','album'],['音乐','music'],['唱片室','music/player']]
};
function place31(id,part){
 const target={
 overview:{shelf:'.shelf',cast:'#journey'},
 strategy:{house:'#brand-house',motifs:'#motifs31',history:'#brand-history',studio:'#studio31',reputation:'#brand-reputation',project:'#project31'},
 arts:{album:'#album26',kaishaku:'#paint14 .artist28',eras:'#paint14 .eras16'},
 world:{lore:'#world-lens',theater:'#story-theater'}
 }[id]?.[part];
 if(id==='characters'&&!graphNodes.has(part)){
  const tab=part==='names'?'#showNames':part==='lives'?'#showLives':part==='gates'?'#showGates':'#showGraph';
  if($(tab).getAttribute('aria-pressed')!=='true')$(tab).click();
  if(part==='mentors'||part==='magic'||(!part&&(graphThread||graphType))){
    graphMode='main';graphSelected='';graphThread=part==='magic'?'magic32':'';graphType=part==='mentors'?'mentor':'';renderGraph()
  }
 }
 if(id==='culture'){
  const index=['','eggs','story','names','terms','sea'].indexOf(part||'');
  cultureQuery='';$('#culture-query').value='';
  $('#culture .chips26').children[Math.max(0,index)].click()
 }
 const dest=target?$(target):id==='world'&&part?.startsWith('era-')?document.querySelectorAll('#world .scene11')[Number(part.slice(4))]:null;
 if(dest)dest.scrollIntoView({block:'start',behavior:'instant'});
}
function setup31(){
 const bar=$('#nav'),tabs=[...bar.children],fly=document.createElement('nav');
 bar.setAttribute('role','navigation');bar.setAttribute('aria-label','主导航');
 fly.id='fly31';fly.style.setProperty('border-radius','20px','important');fly.setAttribute('aria-label','章节导航');fly.hidden=true;document.body.append(fly);
 let current=null,timer,pressed;
 const cancel=()=>clearTimeout(timer);
 function shut(){
 cancel();if(!current)return;
 current.setAttribute('aria-expanded','false');current=null;fly.hidden=true;
 }
 const later=()=>{cancel();timer=setTimeout(shut,170)};
 function reveal(a){
 cancel();if(a===current)return;
 shut();current=a;
 const key=a.hash.slice(1),list=contents31[key],r=a.getBoundingClientRect();
 a.setAttribute('aria-expanded','true');
 fly.dataset.cols=list.length>7?'2':'1';
 fly.innerHTML=list.map(([t,s])=>{const url=s.startsWith('#')?s:a.hash+(s?'/'+s:'');return '<a href="'+url+'"'+(url===(location.hash||'#overview')?' aria-current="location"':'')+'>'+t+'</a>'}).join('');
 for(const item of fly.children)item.style.setProperty('border-radius','11px','important');fly.hidden=false;
 const x=Math.min(innerWidth-fly.offsetWidth-10,Math.max(10,r.left+r.width/2-fly.offsetWidth/2));
 fly.style.left=x+'px';fly.style.top=(r.bottom+4)+'px';
 fly.style.maxHeight=Math.max(80,innerHeight-r.bottom-18)+'px';
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 fly.getAnimations().forEach(m=>m.cancel());
 fly.animate([{opacity:.12,transform:'translateY(-6px)',clipPath:'inset(0 0 78% round 20px)'},{opacity:1,transform:'translateY(0)',clipPath:'inset(0 round 20px)'}],{duration:270,easing:'cubic-bezier(.22,1,.36,1)'})
 }
 }
 function follow(ev,a){
 if(ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
 shut();
 if(a.hash===location.hash){ev.preventDefault();navigate()}
 }
 for(const a of tabs){
 if(!contents31[a.hash.slice(1)]){a.onpointerenter=shut;a.onclick=e=>follow(e,a);continue}
 a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','fly31');
 a.onpointerenter=e=>{if(e.pointerType==='mouse')reveal(a)};
 a.onpointerleave=later;
 a.onpointerdown=e=>pressed=e.pointerType;
 a.onclick=e=>{
 if(e.detail&&pressed!=='mouse'&&current!==a){e.preventDefault();reveal(a)}
 else follow(e,a)
 };
 a.onkeydown=e=>{if(['ArrowDown','ArrowUp',' '].includes(e.key)){e.preventDefault();reveal(a);(e.key==='ArrowUp'?fly.lastChild:fly.firstChild).focus({preventScroll:true})}};
 }
 fly.onpointerenter=cancel;fly.onpointerleave=later;
 fly.onclick=e=>{const a=e.target.closest('a');if(a)follow(e,a)};
 fly.onkeydown=e=>{
 const links=[...fly.children],i=links.indexOf(e.target);
 if(e.key==='Tab'&&((e.shiftKey&&i===0)||(!e.shiftKey&&i===links.length-1))){
 e.preventDefault();const back=current;shut();(e.shiftKey?back:back.nextElementSibling||$('#songName')).focus();return}
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
 e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?links.length-1:i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1);links[(j+links.length)%links.length].focus()}
 };
 addEventListener('keydown',e=>{if(current&&e.key==='Escape'){const a=current;shut();a.focus({preventScroll:true})}});
 for(const k of ['focusin','pointerdown'])document.addEventListener(k,e=>{if(current&&!fly.contains(e.target)&&!current.contains(e.target))shut()});
 for(const k of ['resize','hashchange','scroll'])addEventListener(k,shut,{passive:true});
 bar.addEventListener('scroll',shut,{passive:true});
}
setup31();

const leadImages=['assets/media/img_8a3583ea8c.webp', 'assets/media/img_4381e4c260.webp', 'assets/media/img_c5f7c65aec.webp', 'assets/media/img_adb4ff737e.webp', 'assets/media/img_d948007445.webp'];
const otherArt={"克丽丝": "assets/media/img_01ed8b7bd8.webp", "莉亚娜": "assets/media/img_dfeaba526f.webp", "露娜": "assets/media/img_1596981dbd.webp", "蕾伽尔": "assets/media/img_d4c9a12bbf.webp", "拉姆达": "assets/media/img_b910e55056.webp", "马修": "assets/media/img_64a2bfcf7f.webp", "艾梅达": "assets/media/img_872ac06a93.webp", "伊塔": "assets/media/img_f1dc76c116.webp", "无名者": "assets/media/img_ead43bece0.webp"};
const pairs={
 3:[['雷丁','巴尔迪亚王子'],['克丽丝','巡礼中的见习僧侣']],
 5:[['艾尔文','流浪剑士'],['莉亚娜','光之巫女']],
 7:[['迪哈尔特','拉卡斯王国骑士'],['露娜','拉卡斯王国军师']],
 8:[['兰迪乌斯','戈塔尔村的青年'],['蕾伽尔','兰迪乌斯的义妹']],
 9:[['西格玛','改造实验体 Σ'],['拉姆达','改造实验体 Λ']],
 15:[['马修','铸剑者军团的少年剑士'],['艾梅达','铸剑者军团的神官']],
 17:[['无名者','失去三年记忆的沙漠王国王子'],['伊塔','王子的妹妹 · 刺客统帅']]
};
Object.assign(otherArt,{"兰斯": "assets/media/img_d9f014934e.webp", "利昂": "assets/media/img_4c736e3894.webp", "莉法妮": "assets/media/img_e277afb2ce.webp", "安洁丽娜": "assets/media/img_d86c0b7507.webp", "欧米伽": "assets/media/img_1d236e3d5e.webp", "格尼尔": "assets/media/img_17f84e4f6f.webp", "阿雷斯": "assets/media/img_e1d1eb8718.webp", "丽可丽丝": "assets/media/img_e25a4ca3f7.webp", "席昂": "assets/media/img_cc02d1d6c2.webp", "沙里克": "assets/media/img_deebfc0604.webp", "达奇": "assets/media/img_1d04ca2e7d.webp", "琳": "assets/media/img_d9c933a88a.webp"});
pairs[3].push(['兰斯','达尔希斯帝国的骑士']);
pairs[5].push(['利昂','雷卡尔特帝国青龙骑士团团长']);
pairs[7].push(['莉法妮','拉卡斯王国的魔法师']);
pairs[8].push(['安洁丽娜','卡昆西斯王国双生公主中的妹妹']);
pairs[9].push(['欧米伽','基扎洛夫的改造实验体 Ω']);
pairs[10]=[['达奇','塞拉姆王国被剥夺身份的王子'],['琳','与达奇同行的流浪法师']];
pairs[11]=[['席昂','在陆河马牧场长大的神剑术传人'],['沙里克','绝锋影骑 · 手游职业']];
pairs[14]=[['阿雷斯','圣剑的继承者'],['丽可丽丝','阿雷斯的妹妹']];
pairs[15].push(['格尼尔','铸剑者军团的枪兵 · 马修的儿时伙伴'],['罗兰','罪人王之子 · 托伊瓦尔的旅人'],['普蕾茜亚','琥珀遗迹中苏醒的少女'],['安德里奥','护卫罗兰的枪骑士']);
Object.assign(otherArt,{"罗兰":"assets/media/stand_roland.webp","普蕾茜亚":"assets/media/stand_precia.webp","安德里奥":"assets/media/stand_andriole.webp","利亚德":"assets/media/stand_liad.webp","泽瑞达":"assets/media/stand_zerida.webp","古巨拉":"assets/media/stand_jugler.webp","杰利奥鲁&蕾拉":"assets/media/stand_gerold.webp","利斯塔":"assets/media/stand_lester.webp"});
Object.assign(otherArt,{"\u5a1c\u59c6": "assets/media/img_5ebbddd4bc.webp", "\u6770\u897f\u5361": "assets/media/img_63170371b2.webp", "\u96ea\u8389": "assets/media/img_a0f722a79d.webp", "\u6d77\u6069": "assets/media/img_d4a87bdb5f.webp", "\u5df4\u6069\u54c8\u7279": "assets/media/img_92eb9b3f2d.webp", "\u7d22\u83f2\u4e9a": "assets/media/img_fd46ea27f9.webp", "\u96ea\u9732\u6cd5\u59ae\u5c14": "assets/media/img_baf74eaeb4.webp", "\u5170\u82b3\u7279": "assets/media/img_f653220502.webp", "\u514b\u62c9\u857e\u7279": "assets/media/img_48dc8ffbe4.webp", "\u96f7\u56e0\u6cd5\u9c81\u65af": "assets/media/img_7be17c8307.webp"});
pairs[3].push(...[["\u5a1c\u59c6", "\u5df4\u5c14\u8fea\u4e9a\u738b\u56fd\u4f8d\u536b"], ["\u6770\u897f\u5361", "\u5df4\u5c14\u8fea\u4e9a\u738b\u56fd\u7684\u9b54\u6cd5\u5e08"]]);pairs[5].push(...[["\u96ea\u8389", "\u5361\u5c14\u8428\u65af\u738b\u56fd\u516c\u4e3b"], ["\u6d77\u6069", "\u8428\u5c14\u62c9\u65af\u6751\u7684\u9b54\u6cd5\u5b66\u5f92"], ["\u5df4\u6069\u54c8\u7279", "\u96f7\u5361\u5c14\u7279\u5e1d\u56fd\u7687\u5e1d"]]);pairs[7].push(...[["\u7d22\u83f2\u4e9a", "\u5149\u4e4b\u5deb\u5973"]]);pairs[8].push(...[["\u96ea\u9732\u6cd5\u59ae\u5c14", "\u5361\u6606\u897f\u65af\u738b\u56fd\u53cc\u751f\u516c\u4e3b\u4e2d\u7684\u59d0\u59d0"], ["\u5170\u82b3\u7279", "\u96f7\u6839\u5e03\u9c81\u514b\u8054\u90a6\u5c06\u519b"]]);pairs[9].push(...[["\u514b\u62c9\u857e\u7279", "\u5361\u5c14\u8428\u65af\u738b\u56fd\u516c\u4e3b"], ["\u96f7\u56e0\u6cd5\u9c81\u65af", "\u7ea2\u6708\u4e4b\u6c11\u7684\u738b\u5b50"]]);Object.assign(images,{"sea15无名者": ["assets/media/raw_1d36f6335d.webp", "https://wiki.biligame.com/jzh/%E4%B8%BB%E4%BA%BA%E5%85%AC/%E5%89%91%E5%A3%AB%E7%BB%9F%E5%B8%85", "无名者 · 剑之海 BWIKI", "https://patchwiki.biligame.com/images/jzh/a/ad/5e69utw3vgrd7jaqg6ilo1c67iy4im8.png", 1600, 2048], "sea15雪莉": ["assets/media/raw_906f91f721.webp", "https://wiki.biligame.com/jzh/%E9%9B%AA%E8%8E%89/%E8%90%BD%E8%B7%91%E5%85%AC%E4%B8%BB", "雪莉 · 剑之海 BWIKI", "https://patchwiki.biligame.com/images/jzh/2/2c/dy5zswv0tb105exfs34safjzgs6zdp2.png", 1600, 2048], "sea15克丽丝": ["assets/media/raw_e1c5770290.webp", "https://wiki.biligame.com/jzh/%E5%85%8B%E4%B8%BD%E4%B8%9D/%E5%A5%B3%E6%AD%A6%E7%A5%9E", "克丽丝 · 剑之海 BWIKI", "https://patchwiki.biligame.com/images/jzh/2/26/e4gmwvckpzk5xmgv5jn8aflf385n25j.png", 1600, 2048], "sea15希崔丝": ["assets/media/raw_d5c9678911.webp", "https://wiki.biligame.com/jzh/%E5%B8%8C%E5%B4%94%E4%B8%9D/%E7%A6%81%E5%8D%AB%E7%BB%9F%E5%B8%85", "希崔丝 · 剑之海 BWIKI", "https://patchwiki.biligame.com/images/jzh/5/56/fiz47crjklx8v7kqtjen9p6o1b5u2dp.png", 1600, 2048], "sea15格列哈特": ["assets/media/raw_0c88e14404.webp", "https://wiki.biligame.com/jzh/%E6%A0%BC%E5%88%97%E5%93%88%E7%89%B9/%E8%87%AA%E7%94%B1%E9%AA%91%E5%B0%86", "格列哈特 · 剑之海 BWIKI", "https://patchwiki.biligame.com/images/jzh/b/b2/oga1mb6i68qemaovk49p7gown6px6tv.png", 1600, 2048]});
otherArt['无名者']=images['sea15无名者'][0].startsWith('assets/')?images['sea15无名者'][0]:'data:image/png;base64,'+images['sea15无名者'][0];
images['sea15伊塔']=[otherArt['伊塔'].startsWith('assets/')?otherArt['伊塔']:otherArt['伊塔'].split(',')[1],'https://wiki.biligame.com/jzh/伊塔/刺客统帅','伊塔 · 剑之海 BWIKI','',1600,2048];
let heroTimer;
const inkObserver=new ResizeObserver(entries=>entries.forEach(({target})=>target.fitInk?.()));
function centerInk(img){
 function align(){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,128,128);
 const pix=ctx.getImageData(0,0,128,128).data;
 let l=128,r=0;
 for(let i=0;i<16384;i++)if(pix[i*4+3]>40){l=Math.min(l,i%128);r=Math.max(r,i%128)}
 if(l>=r)return;
 const shift=(127-l-r)/256;
 const fit=()=>{if(img.clientWidth&&img.clientHeight)img.style.objectPosition='calc(50% + '+shift*Math.min(img.clientWidth,img.clientHeight*img.naturalWidth/img.naturalHeight)+'px) center'};
 img.fitInk=fit;inkObserver.observe(img);fit();
 }
 if(img.complete&&img.naturalWidth)align();else img.onload=align
}
const monograms20={3:'I',5:'II',7:'III',8:'IV',9:'V',10:'DC',11:'WS',14:'RE',15:'M',17:'SEA'};
const latin20={3:'Langrisser I',5:'Langrisser II / Der',7:'Langrisser III',8:'Langrisser IV',9:'Langrisser V',10:'Millennium · Dreamcast',11:'Millennium · WonderSwan',14:'Re:Incarnation',15:'Langrisser Mobile',17:'Sea of Swords'};
function mark20(id){let text=monograms20[id]||'';return '<span class="mark20" data-emblem="'+text+'" data-len="'+text.length+'" aria-hidden="true">'+text+'</span>'}
function showCast(index,catalog=false){
 clearInterval(heroTimer);
 const box=$('#castHero');box.querySelectorAll('img').forEach(x=>inkObserver.unobserve(x));
 const series=({4:3,6:5})[index]??index;
 const pair=pairs[series];box.dataset.series=series;
 box.hidden=!pair;
 if(!pair){box.innerHTML='';return;}
 const name=db.products[index][1].replace(/[《》]/g,'');
 const data=pair.map(([who,role],i)=>{
 const src=otherArt[who]||leadImages[classicIndex.indexOf(series)];
 return '<div class="cast-slide" '+(i?'hidden':'')+'><div class="cast-name"><small lang="en">'+latin20[series]+'</small><h2>'+who+'</h2><p>'+role+'</p><span class="by20">'+e(name)+'　／　'+e(String(db.products[index][0]).slice(0,4))+'</span></div><div class="cast-figure '+(series===17?'clean15':'')+'">'+mark20(series)+'<img src="'+src+'" alt="'+who+'全身立绘"></div></div>';
 });
 box.innerHTML=data.join('')+'<div class="cast-controls"><span>出场人物</span>'+pair.map(([who],i)=>'<button aria-pressed="'+(!i)+'">'+who+'</button>').join('')+'</div>';
 let selected=0;
 box.querySelectorAll('.cast-figure:not(.prince) img').forEach(centerInk);const tabs=box.querySelectorAll('button');
 const slides=box.querySelectorAll('.cast-slide');
 function change(i){selected=i;slides.forEach((el,j)=>{el.hidden=i!==j;tabs[j].setAttribute('aria-pressed',i===j)});}
 function cycle(){
 clearInterval(heroTimer);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)heroTimer=setInterval(()=>{if(document.hidden||dialog.open)return;
 if(catalog&&selected===pair.length-1){
   featuredWork=published[(published.indexOf(index)+1)%published.length];
   showCast(featuredWork,true);
 }else change((selected+1)%pair.length)},5500);
 }
 pair.forEach((_,i)=>{tabs[i].onclick=()=>{change(i);cycle()}});
 cycle();
}
function featureBook(id){
 return id==='2'?'<details class="fork"><summary>'+glyph('world')+'阅读阵营分歧</summary><div class="branch">'+routes.map(([k,label])=>'<a href="#world/'+k+'">'+label+'</a>').join('')+'</div></details>':'<a class="bio-link" href="#characters/'+['ledin','elwin','dieharte','landius','sigma'][id-1]+'">'+glyph('characters')+'人物关系</a>';
}
const enterObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');enterObserver.unobserve(entry.target)}
},{rootMargin:'0px 0px 40px 0px'});
function styleChapters(chapter){
 for(const part of chapter.querySelectorAll(':scope > .section,.journey-item,:scope > .art-spread,:scope > .art-tone,.edition-story')){
 if(!part.classList.contains('in-view'))enterObserver.observe(part);
 }
 const rail=chapter.querySelector('.chapter-index');
 if(rail&&!rail.dataset.built){
 rail.dataset.built='1';
 for(const b of rail.querySelectorAll('button'))b.insertAdjacentHTML('afterbegin',glyph(chapter.id));
 }
}
const rendered = new Set(['overview']);
let activeView = 'overview';
const dialog = $('#detail');
let dialogTrigger;
function showDetail(title, body){
  if(!dialog.open) dialogTrigger = document.activeElement;
  $('#dialog-title').textContent = title;
  $('#dialog-body').innerHTML = body;

  if(!dialog.open) dialog.showModal();
  dialog.querySelector('button').focus();
}
dialog.addEventListener('close',()=>{photoPrevious=null;if(dialogTrigger?.isConnected)dialogTrigger.focus();});
function navigate(){
 const keepWorkY=activeView==='timeline'&&/^#timeline\/[^/]+$/.test(location.hash);
 const savedY=window.scrollY;
 closeSheet18();
  let [id, designWork,topic15] = location.hash.slice(1).split('/');if(['music','visual','media'].includes(id)){topic15=id==='music'?'player':'';designWork=id==='music'?'music':'gallery';id='arts';history.replaceState(null,'','#arts/'+designWork+(topic15?'/player':''))}
 if(id==='design'){
 const work=designById.get(designWork)||designById.get('i');
 const parent=({0:3,6:5,16:5})[work.index]||work.index;
 id='timeline';designWork=workHash(parent).split('/')[1];topic15=work.id;
 history.replaceState(null,'','#timeline/'+designWork+'/'+topic15);
 }
  const read38=id==='aniki';
  if(read38){id='muscle';history.replaceState(null,'','#muscle')}
  const target = nav.some(row=>row[0]===id) ? id : id==='media'?'visual':'overview';
  clearInterval(heroTimer);
  visit40(target,designWork);
  const anchor=$('#return-demo');
  if(anchor)anchor.replaceWith($('#try-rule').firstElementChild);
  if(activeView==='music' && target!=='music') stopAudio();
  if(activeView==='arcade' && target!=='arcade') closeArcade();
  const returningToArcade = target==='arcade' && rendered.has(target) && activeView!==target;
  if(target==='arcade'&&designWork!==undefined&&arcadeGames[Number(designWork)]){
    if(rendered.has('arcade')){arcadeIndex=Number(designWork);arcadePlatform=arcadeTitle().platform;showArcadeEdition()}
    else{arcadeIndex=Number(designWork);arcadePlatform=arcadeTitle().platform}
  }
  activeView = target;
  if(!rendered.has(target)){ views[target](); rendered.add(target); }
  for(const el of document.querySelectorAll('.view')) el.hidden = el.id!==target;
  room38(target,designWork,topic15);

 const museum=['arcade','culture','muscle'].includes(target);
 const main39=document.getElementById('main');
 main39.classList.toggle('museum39',museum);
 if(museum&&!document.getElementById('museumTabs'))main39.insertAdjacentHTML('afterbegin','<nav class="retro33" id="museumTabs" aria-label="怀旧馆"><a href="#arcade">怀旧试玩</a><a href="#culture">梦战梗百科</a><a href="#muscle">筋肉神殿♂</a></nav>');
 const tabs39=document.getElementById('museumTabs');
 if(tabs39){
   tabs39.hidden=!museum||document.body.classList.contains('playing38');
   for(const a of tabs39.children)a.setAttribute('aria-current',a.hash==='#'+target?'page':'false');
 }
 const brandSub=['strategy','quiz'].includes(target);
 const existingBrandTabs=document.getElementById('brandTabs');
 if(!brandSub){
   if(existingBrandTabs)existingBrandTabs.remove();
 }else{
   if(!existingBrandTabs)$('#main').insertAdjacentHTML('afterbegin','<nav class="retro33" id="brandTabs" aria-label="品牌屋"><a href="#strategy">品牌屋</a><a href="#quiz">圣剑试炼</a></nav>');
   const brandTabs=document.getElementById('brandTabs');
   if(brandTabs){
     brandTabs.hidden=false;
     for(const a of brandTabs.children)a.setAttribute('aria-current',a.hash==='#'+target?'page':'false');
   }
 }
 if(returningToArcade) startOnlineArcade();
  if(target==='arts'){
 const music=designWork==='music';
 $('#sound14').hidden=!music;$('#paint14').hidden=music;
 document.querySelectorAll('#arts .art-tabs a').forEach((a,i)=>a.setAttribute('aria-current',i===Number(music)?'page':'false'));
 }
 if(target==='timeline')openEdition(designWork,topic15);
  
  document.body.classList.toggle('coast',target==='overview');document.body.classList.toggle('play33',target==='arcade');
  const workLinks=document.querySelector('#timeline .work-links');if(workLinks)markLinks(workLinks);
  if(target==='world'&&routes.some(([k])=>k===designWork)){routeKey=designWork;updateRoute();}
  if(target==='characters'&&graphNodes.has(designWork)){$('#showGraph').click();graphMode='main';graphSelected=designWork;graphThread='';graphType='';renderGraph();}
  for(const a of document.querySelectorAll('#nav a')) {
    if(a.hash==='#'+({music:'arts',visual:'arts',design:'design',aniki:'arcade',muscle:'arcade',culture:'arcade',tactics:'timeline',world:'world',mobile:'timeline',arts:'arts',archive:'arts',sources:'arts',strategy:'strategy',quiz:'strategy'}[target]||target)) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  {
    const bar=$('#nav');
    const current=bar.querySelector('[aria-current]');
    const bounds=bar.getBoundingClientRect();
    const position=current.getBoundingClientRect();
    if(position.right>bounds.right || position.left<bounds.left){
      bar.scrollLeft+=position.left-bounds.left-(bar.clientWidth-position.width)/2;
    }
  }
  const chapter=document.getElementById(target);
 const labels20={world:'Chronicle',arts:'Fine Arts',strategy:'Legacy',music:'Record Room',characters:'Genealogy',visual:'Portraits',timeline:'The Works',arcade:'Play Room'};
 const label20=chapter.querySelector('h2');
 if(labels20[target]&&label20)label20.setAttribute('data-title20',labels20[target]);

  if(target!=='arcade' && !chapter.querySelector('.chapter-index')){
    const sections=[...chapter.querySelectorAll(':scope > .section')].filter(x=>x.querySelector(':scope > h3'));
    if(sections.length>1){const index=document.createElement('nav');index.className='chapter-index';index.setAttribute('aria-label','本页目录');
    for(const section of sections){const b=document.createElement('button');b.textContent=section.querySelector('h3').textContent;b.onclick=()=>section.scrollIntoView({block:'start'});index.append(b);}
    sections[0].before(index);}
  }
  document.body.dataset.page=target;
 if(!chapter.querySelector('.way10')&&!['culture','aniki','muscle','quiz'].includes(target)&&!mainNav.some(([k])=>k===target)){
 const parent=['archive','visual','music','strategy','sources'].includes(target)?'arts':'timeline';
 chapter.insertAdjacentHTML('afterbegin','<div class="way10"><a href="#'+parent+'">'+(parent==='arts'?'游戏艺术':'历代作品')+'</a>　／　'+nav.find(([k])=>k===target)[1]+'</div>');
 }
 if(target==='strategy')chooseBrand10($('#brand-house'))
 if(target==='sources'&&!chapter.dataset.edit){
 chapter.dataset.edit='yes';
 const parts=[...chapter.querySelectorAll(':scope > .section')],buttons=[...chapter.querySelectorAll('.chapter-index button')];
 if(parts.length===buttons.length&&buttons.length)buttons.forEach((b,j)=>{b.onclick=()=>{parts.forEach((el,k)=>{el.hidden=j!==k;buttons[k].setAttribute('aria-pressed',j===k)})};if(j===1)b.onclick()});
 }
 if(!keepWorkY&&!matchMedia('(prefers-reduced-motion:reduce)').matches)chapter.animate([{opacity:.32},{opacity:1}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
 edition44(target,chapter,designWork);styleChapters(chapter);
  if(dialog.open) dialog.close();
  window.scrollTo({top:keepWorkY?savedY:0,behavior:"instant"});
  if(location.hash) $('#'+target).focus({preventScroll:true});
  if(target==='world'&&routes.some(([key])=>key===designWork))$('#routes').scrollIntoView({block:'start'});
 if(target==='timeline'&&topic15)$(topic15==='reserve'&&$('#reserve21')?'#reserve21':topic15==='collab'&&$('#guest19')?'#guest19':topic15==='story'?'#story15':topic15==='legend'?'#leaf15-7':'#family15').scrollIntoView({block:'start'});
  if(target==='characters'&&graphNodes.has(designWork))document.querySelector('.graph-node[aria-pressed=true]')?.scrollIntoView({block:'center',inline:'center'});
  place31(target,designWork);if(read38)requestAnimationFrame(()=>$('.feature38').scrollIntoView({block:'start'}));
 
 if(target==='arts'&&(designWork==='gallery'||topic15==='player'))requestAnimationFrame(()=>$(designWork==='gallery'?'#visual':'#music').scrollIntoView({block:'start'}));
 
}
let timelineAxis = 'release';
let productFilter = '';
const classicNames = [['1','初代 I'],['2','Ⅱ / Der'],['3','Ⅲ'],['4','Ⅳ'],['5','Ⅴ']];
const storyOrder = ['Ⅲ · 圣剑起源','Ⅰ · 巴尔迪亚','Ⅱ / Der · 双剑抉择','Ⅳ · 伊雷斯','Ⅴ · 红月终章','手游 · 铸剑者'];
function timelineRail(ids, label) {
  const short={0:'Elthlead',3:'初代 Ⅰ',5:'Ⅱ',6:'Der',7:'Ⅲ',8:'Ⅳ',9:'Ⅴ',10:'千年纪',14:'转生',15:'手游',16:'I & II 重制',17:'剑之海'};
  return '<div class="timeline-rail" aria-label="'+e(label)+'">'+ids.map(id=>
    '<button type="button" data-product="'+id+'"><small>'+e(db.products[id][0])+'</small><strong>'+e(short[id])+'</strong></button>'
  ).join('')+'</div>';
}
const productCategories = [...new Set(db.products.map(x=>x[2]))];
const timeRow = (date, title, copy, tail='', visual='') => '<article class="time-row'+(images[visual]?' has-thumb':'')+'"><div class="time">'+e(date)+'</div><div><div>'+h(title)+p(copy)+tail+'</div>'+photoButton(visual,'timeline-thumb')+'</div></article>';
const classicIndex=[3,5,7,8,9];
const published=[3,5,7,8,9,10,11,14,15,17];
function workHash(i){return '#timeline/'+(classicIndex.includes(i)?classicIndex.indexOf(i)+1:'work-'+i)}
const workNames=['I','II','III','IV','V','千年纪 DC','千年纪 WS','转生','手游','剑之海'];
const editorial={
3:['巴尔迪亚王城','雷丁奉命撤离，沃尔科夫留下断后。','夺回王城','兰斯从追兵变成盟友。','指挥范围','选择指挥官移动的格数，观察佣兵与指挥官的距离。','第一关的出口','初代的第一道难题是撤退。沃尔科夫能挡住追兵，雷丁得趁机走到出口。','p3'],
5:['萨尔拉斯村','海恩向艾尔文求援。莉亚娜正被帝国军追捕。','青龙骑士团','利昂愿意让艾尔文加入帝国军。《Der》从这里改变了同伴与敌人的关系。','兵种相克','步兵、枪兵和骑兵之间的克制关系。','二五仔艾尔文','玩家把艾尔文的名字和《Der》多次改换阵营的机会联系起来，叫他“二五仔”。','culture-md2-shrine'],
7:['浮空城','迪哈尔特的授勋仪式遭到突袭，拉卡斯王国陷入战火。','破邪之剑','在露娜等人的协助下，迪哈尔特踏上复国之路。故事也交代了圣剑的来历。','军团行动','指挥官先下达命令，部队随后一起行动。','第三代的年代','按发售顺序是第三部，按故事顺序却在雷丁之前。','p7'],
8:['戈塔尔村','村庄遭袭，兰迪乌斯和利奇踏上寻找蕾伽尔的旅程。','卡昆西斯','两人遇见双生公主，卷入卡昆西斯与雷根布鲁克之间的战争。','行动顺序','土星版允许指挥官和佣兵分开行动。','同队不同步','指挥官已向前移动，佣兵却可能仍在原地。移植版对行动顺序作了调整。','p8'],
9:['研究所','西格玛从实验设施中苏醒，与拉姆达一起逃离。','红月','追寻身世的旅途逐渐指向克利姆索尼亚与两把剑的来历。','军团行动','回看四代与五代对行动先后的处理。','实验体的名字','西格玛和拉姆达的代号来自希腊字母 Σ 和 Λ。','p9'],
10:['塞拉姆','达奇失去王子身份，和流浪法师琳一起出海。','神剑士','为拯救塞拉姆，达奇踏上寻找神剑士力量的旅程。','达奇的航程','选择旅程节点，查看达奇与琳的行程。','同名的两部作品','Dreamcast 版和次年的 WS 版拥有不同的主人公与故事。','p10'],
11:['牧场','席昂从小在牧场长大，跟随鲁克曼学习神剑术。','双子巫女','牧场遇袭，两位巫女的出现让席昂开始了解自己的身世。','战役记录','按事件回看席昂的旅程。','天命降临','2024 年 6 月，手游时空裂缝重访了这段故事。','culture-ws-story'],
14:['村庄遇袭','阿雷斯的故乡遭到帝国军袭击，丽可丽丝被带走。','圣剑','阿雷斯拔出圣剑，接下来要决定同谁一起战斗。','三方阵营','光辉、帝国与黑暗的选择影响同行者。','再次相遇','手游的人物档案收录了阿雷斯和丽可丽丝等人的新版本。','p14'],
15:['铸剑者军团','马修、艾梅达与格尼尔一同离开故乡，寻找重铸圣剑的办法。','时空裂缝','三人的旅程连接起历代战役。','英雄职业与士兵搭配','英雄和士兵的类型共同影响交锋。','三小强','黑毛、粉毛、黄毛，分别指马修、艾梅达和格尼尔。','culture-gym-map'],
17:['遗忘之海','无名者丢失了过去三年的记忆。伊塔知道他们故国的往事。','记忆英灵','古代遗迹中的英灵，让来自不同年代的人再次相遇。','双将编队与地形破坏','在战场示意图中切换前后排，观察地形带来的变化。','兄贵宝宝','系列隐藏关里的兄贵，在新作的公开资料里换了一副模样。','culture-sea-aniki']};
function workChooser(){
 return '<nav class="edition-strip" aria-label="历代作品">'+published.map((i,n)=>'<a data-work="'+i+'" href="'+workHash(i)+'">'+workNames[n]+'</a>').join('')+'</nav>';
}
let featuredWork=3;
const shots11={
 3:['p3','指挥范围','佣兵留在雷丁身边，能得到攻防加成。击倒敌方指挥官，他带领的佣兵也会一起退场。'],
 5:['p5','兵种相克系统','骑兵追击步兵，枪兵拦住骑兵，步兵又能突破枪阵。海恩的魔法可以先削弱挡路的整支部队。'],
 7:['p7','军团同步行动','先给各军团下令，双方再同时行动。骑兵冲到指定位置时，对面的军团也可能已经转向。'],
 8:['p8','判断力与行动顺序','土星版把指挥官和佣兵的行动拆开。主将已经前进，士兵却可能还没轮到行动。'],
 9:['p9','军团行动制','五代保留行动先后的差异，把佣兵和主将重新编成一起行动的军团。'],
 15:['p15','英雄职业与士兵搭配','英雄和士兵在同一格作战。换一队士兵，同一名英雄能应对的敌人也会改变。'],
 17:['sea-shot-2','双将编队与地形破坏','一支队伍可以在战斗中交换主副将。遇到桥梁或城墙，还要考虑改变地形后双方的行军路线。']
};
function spread11(i){
 const [key,title,copy]=shots11[i];
 return '<figure class="battle11">'+photoButton(key)+'<figcaption><h3>'+title+'</h3>'+p(copy)+'</figcaption></figure>'
}
const book15={"0": ["太古前史", "双月战争与艾露斯利德", [["盖亚与红月", "在雷丁出生以前，盖亚的人类早已和红月上的克利姆索人打过一场战争。双方拥有能驱动巨型兵器的魔导技术。红月一度占据上风，地上的反抗者借助古代机甲扭转了战局。战后，红月沿着新的轨道运行，每隔约两百年便再次接近盖亚。"], ["被记作神话的战争", "文明毁灭后，人们用光之女神露茜莉丝与混沌神卡奥斯的对立解释灾难。魔剑阿鲁哈萨特也被当成黑暗力量的象征。直到五代，地上的人才重新认识到，它还能启动古代文明留下的兵器。"], ["暗之王子的名字", "《艾露斯利德》里的西格哈特迎战暗之王子波赞鲁。到了三代，人们才知道，一具肉身死去，波赞鲁的意志仍能寻找下一个宿主。西格哈特要留给后人的，也得是一件能传下去的武器。"], ["从魔法到机甲", "从《艾露斯利德》《盖亚的纹章》读到《Guyframe》，战场上出现了巨大的机甲。五代再提起红月时，故事又绕回了这条线。后人供奉的圣物，曾经是古代人操纵机器的钥匙。"]]], "7": ["时空裂缝 · 第 9—12 章", "迪哈尔特与圣剑的诞生", [["授勋当日，浮空城陷落", "迪哈尔特刚被授予骑士称号，利古里亚帝国的亚鲁特缪拉便率军攻入拉卡斯。浮空城失守，巴拉尔王国也趁机发兵。逃出王城的迪哈尔特投奔叔父雷蒙德，以一支游击队开始反攻。"], ["露娜接过指挥权", "父亲战死后，露娜接过指挥重任，成了反抗军的军师。迪哈尔特带着蒂亚莉丝、索菲亚等人收复失地，迎面而来的巴拉尔军中，却有他从前熟悉的身影。"], ["芙蕾雅的两难", "巴拉尔公主芙蕾雅和迪哈尔特曾互有情意。如今父王下令出兵，她若让路，便要背弃自己的国家。迪哈尔特每向故乡走近一步，两个人就离正面交锋更近一步。"], ["魔剑找到了新的主人", "亚鲁特缪拉试图以自己的方式结束帝国的困局。法娜遭到背叛后，他在悲愤中求助于魔剑。力量给了他复仇的机会，也让暗之王子的意志侵入他的命运。帕乌鲁随后又夺取了波赞鲁之名。"], ["国王的灵魂", "雷蒙德以西格哈特之名重建光明王国。为了让人类拥有抗衡魔剑的力量，他自愿献出灵魂。在露茜莉丝的帮助下，破邪之剑与王的灵魂结合，成为圣剑兰古利萨。"], ["光辉后裔", "迪哈尔特与同伴击败暗黑势力，索菲亚参与封印魔剑。战争中结下的家族关系延续到巴尔迪亚。后来雷丁从王室继承的，既有守护圣剑的责任，也有让这把剑重新觉醒的可能。"]]], "3": ["时空裂缝 · 第 6—8 章", "巴尔迪亚王子与失落的圣剑", [["带着败局离开王城", "数百年后，达尔希斯皇帝迪高斯为了夺取圣剑，突袭巴尔迪亚。王城防线崩溃，国王命雷丁突围。老骑士沃尔科夫留下断后，雷丁只能把父王和仍在战斗的将士留在身后。"], ["追兵与援军", "失去王城后，雷丁向萨尔拉斯求援，途中结识巡礼中的克丽丝。娜姆、杰西卡和各地援军陆续会合。帝国骑士兰斯屡次追击，迫使这支临时集结的军队在行军途中迎战。"], ["圣剑失而复得", "雷丁重返巴尔迪亚，夺回兰古利萨，又向帝国腹地进军。迪高斯败亡后，魔物仍在各地出没。一直站在对面的兰斯也开始与雷丁并肩作战。王城已经收复，战争却还没有结束。"], ["维尔泽利亚的决战", "波赞鲁借大陆战乱为卡奥斯降临创造了机会。雷丁与克丽丝等人进入维尔泽利亚，先后迎战暗之王子和混沌神。圣剑再次压制了黑暗。此后巴尔迪亚逐渐淡出历史，雷丁的血脉却延续到了流浪剑士艾尔文身上。"], ["卡尔萨斯的第一代国王与王后", "王城陷落时，娜姆护送雷丁突围，兰斯奉帝国之命追击。战后，两人结为夫妻，建立了卡尔萨斯王国。数百年后，那个总想溜出王宫去冒险的公主雪莉，正是他们的后人。"]]], "5": ["时空裂缝 · 第 1—3 章光辉线 ／ 第 4—5 章帝国线", "艾尔文与四条道路", [["萨尔拉斯的相遇", "流浪剑士艾尔文应海恩之请，救下被帝国军追捕的莉亚娜。她是光之巫女，也是解开魔剑封印的关键。雪莉和杰西卡相继加入，艾尔文开始追寻巴尔迪亚遗迹中的圣剑。"], ["利昂为何伸出手", "巴恩哈特出身微寒，亲眼见过诸侯混战给百姓留下的苦日子。他打算用一支军队、一条政令结束乱世。青龙骑士团长利昂认同这条路，也盼着与自己交过手的艾尔文能同他一道走。"], ["姐妹分在两军", "莉亚娜有个孪生姐姐。拉娜幼年被波赞鲁带走，长大后成了暗之巫女。把她从控制中唤回的人，除了妹妹，还有帝国骑士利昂。对艾尔文来说，利昂正挡在通往帝都的路上。对拉娜来说，他是自己最牵挂的人。"], ["光辉线 · 守住同伴", "艾尔文拒绝招揽，与莉亚娜、雪莉等人寻找兰古利萨。他必须战胜敬重的利昂，攻入帝国与巴恩哈特决战。皇帝倒下后，波赞鲁与卡奥斯仍在维尔泽利亚等待。光辉军的最后一战关系到双剑能否再次封印。"], ["帝国线 · 为统一而战", "接受利昂的邀请，意味着艾尔文必须与昔日并肩作战的人交锋。他帮助帝国击败各地的反抗力量，又转身对付试图利用帝国的魔族。巴恩哈特终于有机会结束割据，代价却由所有被征服的人共同承担。"], ["暗黑线 · 与魔族同行", "艾尔文离开帝国，转向波赞鲁和索尼娅。曾经被人类排斥的索尼娅让他看到另一面的仇恨。在这条路上，艾尔文向光辉军与帝国开战，昔日所守护的秩序成了他要推翻的目标。"], ["独立线 · 拒绝神明的支配", "掌握双剑后，艾尔文也可以拒绝继续为波赞鲁效力。他与海恩等人自立，先后迎战帝国、魔族与光辉军，最终挑战女神。人类能摆脱神意的干涉，但艾尔文本人的力量又该由谁约束？"], ["通往伊雷斯", "四条路各有结局。四代接续的是双剑被封入贤者水晶的历史。莉亚娜与拉娜守护的封印，约两百年后在另一片大陆重新成为争夺的目标。"]]], "8": ["时空裂缝 · 第 13—16 章", "贤者水晶与伊雷斯的战争", [["从一笔重税开始", "贤者水晶流落伊雷斯，藏在兰迪乌斯生活的村庄。雷根布鲁克联邦的基扎洛夫为夺取水晶加征重税，再以镇压反抗为名出兵。村庄遭到血洗，拥有强大魔力的蕾伽尔也被掳走。"], ["寻找蕾伽尔", "兰迪乌斯和利奇踏上营救之路。蕾伽尔是利奇的亲妹妹，也是与兰迪乌斯一起长大的义妹。两人在逃亡中救下卡昆西斯的双生公主雪露法妮尔与安洁丽娜，从此卷入联邦和王国的战争。"], ["卡昆西斯的双生公主", "姐姐雪露法妮尔长于魔法，危急时还要替王室拿主意。妹妹安洁丽娜擅长飞行，习惯冲在队伍前面。兰迪乌斯原本只想带妹妹回家，救下这对姐妹后，他也得为她们的家园而战。"], ["敌军中的亲人", "联邦名将兰芳特逐渐发现，自己效忠的国家正在被基扎洛夫利用。跟随他的女将艾米莉与兰迪乌斯有着另一层关系。她是兰迪乌斯失散的亲姐姐，姐弟的身世又牵出从红月来到地面的克利姆索人。"], ["元帅的实验室", "基扎洛夫用战争掩护魔导研究，试图同时控制贤者水晶、古代兵器和经过改造的人类。阵营选择决定兰迪乌斯能和谁并肩。即使在他与兰芳特联手挫败元帅的道路上，研究所里仍有尚未苏醒的实验体。"]]], "9": ["时空裂缝 · 第 17—22 章", "西格玛、拉姆达与红月的最后一次逼近", [["研究所遇袭", "四代的战事尚未完全结束，基扎洛夫的研究所便遭到袭击。西格玛与拉姆达从培养装置里醒来，带着陌生的代号逃出实验室。另一名改造人欧米伽追了上来。他把击败西格玛当成证明自己存在价值的唯一办法。"], ["克拉蕾特认出了他", "卡尔萨斯公主克拉蕾特像先祖雪莉一样，常常把宫廷礼节丢在脑后，独自出门冒险。这一次，她认出了连自己名字都记不得的西格玛。他原是骑士维尔纳，曾因误会被她刺成重伤，才落入基扎洛夫手里。"], ["拉姆达的另一个名字", "马库雷一直在找失散的妹妹。再次相见，她已换了发色，连「玛丽安蒂尔」这个名字也不认得了。马库雷认出了她，研究所留给她的代号却只有「拉姆达」。"], ["红月也有人想活下去", "布琳达的出现让一行人看见红月内部的分歧。面对魔力枯竭的危机，雷因法鲁斯想从地面取得足够的能量，挽救自己的族群。若计划实施，盖亚上的居民就要替红月承担毁灭性的后果。"], ["双剑的另一重用途", "世界树输送的能量、红月的轨道与卫星兵器佩利亚逐渐连成一条线。过去人们用神话讲述的圣剑与魔剑，竟能干预古代魔导系统的运行。几代人争夺的两把剑，又把世界带回太古战争的起点。"], ["圣剑最后的回应", "西格玛和同伴阻止雷因法鲁斯的计划。为截断灾难，他用尽自己释放圣剑力量的机会，使双剑熔合，失去原有的力量。圣剑之灵救回了维尔纳。等到一百五十年后波赞鲁再度出现，人们却已经没有一把现成的圣剑可以拔出。"]]], "10": ["伊尔米尼亚 · Dreamcast", "达奇出海寻找神剑士", [["两位神留下的碎片", "在达奇的故乡，神剑的来历与光神伊露米斯、暗神蒂沃尔有关。两位神留下的碎片化作神剑。王国陷入危机时，达奇要找的是继承这股力量的神剑士。"], ["被剥夺身份的王子", "伊尔米尼亚流传着古代文明苏尔库坦覆灭的故事。对塞拉姆的达奇而言，眼前却有更切身的危机。他失去了王子的身份，也失去了靠王命调动军队的资格。为了拯救故国，他和流浪法师琳一起出海，寻找神剑士留下的力量。"], ["五方争夺的大陆", "从海上到各国领地，达奇遇到的领袖各有打算。有人想恢复故国，有人想借战争建立新的秩序。以不同的领袖出发，昨天曾经求援的城镇，今天就可能变成必须攻下的据点。"], ["过去的盟友", "传奇英雄路德米亚与阿里奥斯走向决裂，光明会的野心也逐渐显露。随着伊莎拉二世的败亡，争夺大陆的各方终于有机会重建家园。手游的「命运重铸」重新讲述了这段历史。"]]], "11": ["时空裂缝 · 第 23 章起", "席昂与最后的世纪", [["从牧场到战场", "席昂跟随鲁克曼学习神剑术，在牧场度过童年。袭击打破了平静，双子巫女的到来又牵出了他的身世。席昂和缇雅娜等人离开故乡，卷入新帝国与共和国的冲突。古代魔族也在这场战争中重新现身。"], ["伊尔米尼亚的遗迹", "席昂和妮面对的这片大陆上，还留着古代文明苏尔库坦的遗迹。眼前的战争牵出了更久远的往事，消失在传说里的圣剑与魔剑也再度现身。"], ["正义之择", "席昂想给敌人一次活下来的机会，结果却牵连塞姆兄妹坠崖。站在他这一边看，宽恕意味着战争还有停止的可能。换到塞姆的立场，同一个决定却让最亲近的人付出了代价。"], ["皇女与大天使之心", "新帝国第三皇女蕾贝尔背负着皇室的责任，阿莉娅则愿意以极端手段换取和平。冲突最终指向大天使的核心。席昂必须回答的问题也变了。即使有一种力量足以终结战争，谁有权替所有人决定该付出什么？"]]], "14": ["盖尔帕伊斯 · 独立故事", "洪水之后的圣剑继承者", [["淹没的大陆", "大洪水吞没了旧世界，幸存者在群岛之间重建家园。光之方舟、帝国与暗黑势力争夺有限的土地。阿雷斯原本只想守住自己的村子，帝国的袭击却夺走了家园，丽可丽丝也被带走。"], ["谁要带走丽可丽丝", "阿雷斯拔出圣剑，只想找回从小一起长大的丽可丽丝。暗黑教团看中的却是她与波赞鲁的联系。等到阿雷斯和迈娅同行，光之方舟、帝国和暗黑势力都已卷入这场追逐。"], ["三种结局的代价", "光辉之路要守住遭受侵袭的人们，帝国之路要面对统一与征服的界线，暗黑之路则把原来的敌人变成同伴。阿雷斯与丽可丽丝能否再次站在一起，随他的选择而改变。手游第三部重新讲述了这片大陆的故事。"]]], "15": ["五代结局 150 年后 · 手游原创主线", "铸剑者军团与门扉彼端", [["第一部　失去圣剑的大陆", "双剑沉寂后，艾露萨利亚迎来了漫长的和平。波赞鲁却提前复活，打算用战争中的怨念和少女泽瑞达重铸魔剑。马修、艾梅达和格尼尔离开故乡，在杰西卡的指引下组建铸剑者军团，踏上搜集圣剑碎片的旅途。"], ["泽瑞达想过的生活", "马修继承了兰迪乌斯的血脉，自己也与黑暗力量有着难解的联系。波赞鲁唤醒魔剑，是要借它毁灭世界。可马修认识的泽瑞达，正是魔剑化成的少女。他越想保住她的性命，就越难照着先人的办法处置魔剑。"], ["当圣剑也有了名字", "在女神的祝福下，圣剑的剑灵以尤利娅的姿态苏醒。历代英雄可以把双剑一同封印。轮到铸剑者军团时，站在他们面前的却是两个有名字、有牵挂的人。"], ["第二部　伊雷斯的水晶病", "双剑即将封印时，红色彗星坠落，红蓝双月再度出现在天空。军团来到伊雷斯，见到受水晶病、饥荒和叛乱困扰的王国。罗泽希尔必须挽救自己的人民，马修则在寻求更强力量时，给另一个自己维坦留下了诞生的机会。"], ["第三部　盖尔帕伊斯的玛娜危机", "水晶病的线索指向坠毁星舰的魔动炉。马修追踪逐渐拥有独立意志的维坦，前往玛娜日益枯竭的盖尔帕伊斯。阿雷斯与丽可丽丝卷入各国对资源的争夺。马修也再次遇见失去记忆的泽瑞达，走到诺伦神树下，为三部曲的旅程画上句号。"], ["第四部　门扉彼端的托伊瓦尔", "马修三部曲结束后，故事转到另一片大陆托伊瓦尔。奥兹古斯皇帝泰兰提尔攻破王宫、斩杀罪人王，少年罗兰在圣辉爆发时被送进古代遗迹。他在那里唤醒了沉睡于琥珀中的失忆少女普蕾茜亚，随后与护卫骑士安德里奥同行。一行人穿过平原、高原与海岛，在奥兹古斯帝国和塞布里克王国的战火之间，逐渐触及不同世界彼此相连的秘密。"]]], "17": ["已公开剧情 · 与经典主线的年代关系未公布", "沙漠王国最后的留影", [["被夺走的三年", "沙漠之都陷落，无名者失去了过去三年的记忆。妹妹伊塔仍记得故国与亲人。两人踏上复国之路，却只有一个人记得他们为何走到今天。"], ["被海夺走的名字", "无名者忘了过去三年，格列哈特却连自己的名字也被遗忘之海夺走了。三代里那位在浮空城受封的骑士迪哈尔特，如今以格列哈特的身份，陪兄妹继续赶路。"], ["遗迹里的旧友", "在古代遗迹深处，无名者能与封存的记忆产生共鸣。曾陪雷丁走过复国之路的克丽丝、曾在利昂面前作出选择的艾尔文，便以记忆英灵的身份再次入队。"]]]};
function story15(i){
 const art={0:'crest-pce',3:'classic:雷丁',5:'classic:利昂',7:'series3',8:'series4',9:'series5',10:'mobile-dc',11:'mobile-ws',14:'p14',15:'figure17:马修',17:'sea-memory'};
 function leaf(j){
 const [period,title,rows]=book15[j];
 const names={0:'前史',7:'Ⅲ',3:'Ⅰ',5:'Ⅱ ／ Der',8:'Ⅳ',9:'Ⅴ',15:'手游主线',10:'千年纪 DC',11:'千年纪 WS',14:'转生',17:'剑之海'};
 const next=({0:7,7:3,3:5,5:8,8:9,9:15})[j];
 return '<article class="leaf15" id="leaf15-'+j+'"><header><small class="index20">ERA　'+String([0,7,3,5,8,9,15,10,11,14,17].indexOf(j)).padStart(2,'0')+'</small><small>'+period+'</small><h3>'+title+'</h3>'+photoButton(art[j])+'</header><div>'+rows.map(([head,copy])=>'<section><h4>'+head+'</h4>'+p(copy)+'</section>').join('')+(next&&j!==0?'<a class="next15" href="'+workHash(next)+'/story">下一幕　'+names[next]+' · '+book15[next][1]+'</a>':'')+'</div></article>'
 }
 $('#story15').innerHTML=(i===7?leaf(0):'')+leaf(i);

}
function openEdition(key,topic15){
 const raw=/^[1-5]$/.test(key)?classicIndex[Number(key)-1]:Number(key?.match(/^work-(\d+)$/)?.[1]);
 const i=published.includes(raw)?raw:featuredWork;
 featuredWork=i;
 showCast(i);
 document.querySelectorAll('[data-work]').forEach(a=>a.setAttribute('aria-current',Number(a.dataset.work)===i?'page':'false'));
 const tab=$('.edition-strip [aria-current=page]');
 const bar=$('.edition-strip');
 bar.scrollLeft=tab.offsetLeft-(bar.clientWidth-tab.offsetWidth)/2;
 const [year,title,cat,platform,developer,desc,era,src,official]=db.products[i];
 const [position,innovation,mechanic,legacy,impact,shot,memory]={
 3:['1991 年，Masaya 把早期电脑战争模拟中的大规模交锋带到 MD。这一作在北美以《Warsong》之名发行。玩家既要培养有名字、能转职的将领，也要指挥他们麾下各自占格的佣兵。','指挥范围与斩首战术','佣兵在指挥官身边获得攻防加成。集中兵力击倒敌将，就能让他的整支部队退场。要是敌将只剩一口气，绕过前排直取主将，能省下好几轮交锋。','佣兵后来站在哪儿','二代沿用了这套将兵关系。后来即使手游把英雄和士兵合到同一格，出战前依然要为将领选择兵种。','p3','第一关的胜利条件是让雷丁逃出王城。沃尔科夫留下断后，给王子争取撤离的时间。'],
 5:['二代把一场战斗的难题提前到出击之前。选择职业、雇用佣兵、判断敌军配置，都可能改变过关路线。《Der》再把选择权交给玩家，连交战双方也可以改变。','兵种相克与职业路线','枪兵拦骑兵，骑兵追步兵，步兵突破枪阵。转职会改变可带的佣兵，魔导石又让高级职业练满的角色有机会重走成长路线。','《Der》改变了敌友关系','1994 年的 MD 版沿着光辉军的故事前进。1995 年的《Der》让利昂的邀请成为可以接受的选择。四代与《转生》继续用阵营分歧改变同行者。','p5','开场要救莉亚娜，有人却反复读档挑战利昂。隐藏关的兄贵后来还成了手游健身房的常客。'],
 7:['1996 年，系列从 MD 走上世嘉土星。三代把战场上的双方放进同一段时间，也让战场外的对话影响同伴的感情。','同时下令，预判交锋','玩家先为各军团指定行动。命令开始执行，对手也在移动。骑兵冲到目标位置时，敌军可能已经转向。','好感度与告白','同伴问起一件事，迪哈尔特怎样回答，会影响对方的好感度。一路积累的选择决定了最后的告白能否成功。四代、五代继续让同行者的感情走向个人结局。','p7','三代考验对敌人去向的预判。四代保留时间差，改用判断力决定谁能先行动。'],
 8:['四代把《Der》的阵营分歧和三代的时间实验放进同一场战争。玩家既要决定帮助哪一方，也要估计下一次出手的时机。','判断力与行动顺序','土星版中，指挥官和佣兵可能先后行动。主将抢先占住要地，身后的士兵却还没有跟上，反而留下空当。','五代接过未完的战争','五代延续判断力系统，重新安排将领与佣兵的行动。基扎洛夫的实验室也从四代的阴谋中心，变成五代主人公的出发地。','p8','同一场战斗在土星版和后来的移植版里，行动顺序可能不同。'],
 9:['五代为土星时期的军团战斗做了一次取舍。它保留四代的判断力，又让将领和士兵作为一支部队行动，减少反复等候和分散下令。','军团行动与施法时机','先行动的法师未必先命中。选定范围后还有一段咏唱时间，等魔法生效，敌军可能已经离开目标区域。','双剑消失之后','手游把开篇放在五代结局 150 年后。马修一行要收集碎片重铸圣剑，五代的结局由此成了新故事的起点。','p9','西格玛和拉姆达的名字来自希腊字母 Σ 与 Λ。两人的身世把实验室与红月连在了一起。'],
 10:['Dreamcast 版《千年纪》另起世界与主人公，尝试把军团作战放进连续推进的时间里。','实时战术','达奇与琳出海寻找神剑士的力量。交战时局势会随时间变化，玩家必须及时调整部队命令。','实时战术的分岔','次年的 WonderSwan 版改回回合制，换由席昂担任主角。手游后来以「命运重铸」重新讲述达奇的故事。','p10','两部《千年纪》的主角、剧情和战斗规则各自独立。'],
 11:['掌机版《千年纪》以席昂的身世为主线，把系列的回合制战斗带到 WonderSwan。','掌机上的小队战斗','和前一年的实时战术不同，玩家可以停下来判断队伍位置，再逐回合推进。战役和角色成长围绕新的队伍展开。','时空裂缝中的席昂','2024 年，手游通过时空裂缝重访这段故事。许多手游玩家由此认识了席昂与双子巫女。','p11','牧场遇袭是席昂旅程的开端。'],
 14:['《转生》把系列带到 3DS。时隔多年，重新起步的团队换了画师与世界设定，却把《Der》最有辨识度的阵营选择留了下来。','三方阵营','故乡遇袭后，阿雷斯拔出圣剑。光辉、帝国和黑暗三方的选择改变了同行者，也改变了接下来要面对的敌人。','盖尔帕伊斯的重逢','手游第三部再度启用阿雷斯、丽可丽丝和盖尔帕伊斯，让铸剑者军团走进《转生》的世界。','p14','玩家把波赞鲁叫作「波波」，也给丽可丽丝起了「女波波」的绰号。'],
 15:['2018 年，手游打破了每一代各自组队的限制。新主线承接五代，时空裂缝则允许玩家带着跨时代的队伍重打旧战役。','一格里的十一人','在 MD 上，指挥官过桥后，还要逐队安排佣兵。手游把一名英雄和十名士兵放进同一格，一次移动就能整队过桥。兵营里练哪种兵、这一战带谁出门，依然决定了谁能守住桥头。','老英雄的新打法','魔法从消耗 MP 改为等待技能冷却。艾尔文、雪莉等人后来又有了 SP 形态。配上占用三点技能容量的觉醒技，玩家得重新决定哪些旧技能值得留下。','p15','马修、艾梅达和格尼尔被称为「三小强」。黑毛、粉毛、黄毛说的就是他们的发色。'],
 17:['《剑之海》把城镇、遗迹和军团战斗接在同一段旅途中。玩家跟随无名者与伊塔追寻故国的往事。','双将混编','同一支队伍可以搭配两名将领与两类士兵。根据敌军配置交换主副将，让同一队人承担不同任务。','与历代的联系','初代让玩家围绕一名指挥官安排佣兵，手游让英雄和士兵共同占格。《剑之海》把选择带进战斗中，交锋时仍能换将。','sea-shot-4','古代遗迹中封存着记忆英灵，艾尔文等旧友由此再度登场。']
 }[i];
 const lead=classicIndex.includes(i)?'series'+(classicIndex.indexOf(i)+1):({10:'mobile-dc',11:'mobile-ws',14:'p14',15:'culture-gym-map',17:'sea-shot-0'})[i];
 const hero=i===14?'<img alt="阿雷斯" src="'+otherArt['阿雷斯']+'">':photoButton(lead);
 $('#classic-info').innerHTML='<section class="book-intro"><div class="box-stage">'+hero+'</div><div><time>'+year+(i===17?' 首次公开':'')+'　／　'+e(platform.split('；')[0])+'</time><h2>'+e(title)+'</h2>'+p(position)+'</div></section><section class="work14"><figure>'+photoButton(shot)+'</figure><div><h3>'+innovation+'</h3>'+p(mechanic)+'<h3>'+legacy+'</h3>'+p(impact)+'</div></section><aside class="memory14">'+e(memory)+'</aside>';
 $('#classic-info').insertAdjacentHTML('beforeend',i===15?'<section id="story15"></section><section id="family15"></section>':'<section id="family15"></section><section id="story15"></section>');
 renderDesign(i,topic15);
 story15(i);
 if(i===10||i===11)$('#family15').insertAdjacentHTML('beforebegin',artist28(i));
 if(i===17) $('.work14>div').insertAdjacentHTML('beforeend','<p class="minor15"><b>地形破坏</b>　桥梁被毁后，双方都得重新选路。换将决定谁来迎战，地形则改变他们在哪里相遇。</p>');
 if(i===17)$('#family15').insertAdjacentHTML('beforebegin','<section id="reserve21">'+renderImage('sea-shot-0','剑之海的沿岸村落')+'<div><small>SEA OF SWORDS　 /　预约开放中</small><h3>梦战 · 剑之海</h3><p>与伊塔同行，穿过迷雾，寻找失落的记忆。</p><a href="https://jzh.zlongame.com/" target="_blank" rel="noopener">官网预约</a></div></section>');
 if(i===15)guests19();
 const jump=document.createElement('nav');jump.className='loc15';
 (i===15?[['作品与创新','.book-intro'],['完整故事','#story15'],['设计谱系','#family15'],['手游联动','#guest19']]:[['作品与创新','.book-intro'],['设计谱系','#family15'],['完整故事','#story15']]).forEach(([t,k])=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>$(k).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});jump.append(b)});
 $('#classic-info').prepend(jump);
}
let posters24;function loadPosters33(){if(!posters24)posters24=JSON.parse(document.getElementById('posters24').textContent).map(row=>{
 const [id,date,art,scene,story]=row;
 const item=db.collab.find(a=>a.id===id)||{ip:id===23?'肯德基':'丸龟制面',chars:''};
 const chars=id===10?'古巨拉限定皮肤「毛茸茸霸权」':item.chars;
 const urls=art.map(([type,data])=>{
 if(type==='url')return data;
 const raw=atob(data),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return URL.createObjectURL(new Blob([bytes],{type}));
 });
 return {date,urls,scene,story,chars,ip:item.ip,trails:item.isTrails};
 }).reverse();
}
function guests19(){
 const section=document.createElement('section');section.id='guest19';
 $('#family15').after(section);
 loadPosters33(); section.innerHTML='<div class="head24"><h3>手游联动</h3><input type="search" aria-label="查联动作品或角色" placeholder="搜索作品、角色或年份"></div><output aria-live="polite"></output><div class="wall24"></div>';
 const input=section.querySelector('input'),wall=section.querySelector('.wall24');
 function draw(){
 const q=input.value.toLowerCase().trim().replaceAll(' ','');
 const list=posters24.filter(x=>(x.date+x.ip+x.scene+x.chars+x.story+(x.trails?'轨迹系列':'')).toLowerCase().replaceAll(' ','').includes(q));
 section.querySelector('output').textContent=list.length?list.length+' 次活动　·　'+list.reduce((n,x)=>n+x.urls.length,0)+' 张宣传图':'未找到活动，请换一个作品名或角色名。';
 wall.replaceChildren();
 list.forEach(x=>{
 const card=document.createElement('article');
 const photo=(url,i)=>'<img src="'+url+'" loading="lazy" alt="'+e(x.ip)+'联动宣传图 '+(i+1)+'">';
 card.innerHTML='<button aria-label="查看'+e(x.ip)+'联动大图"><span>'+photo(x.urls[0],0)+(x.urls.length>1?'<em>'+x.urls.length+' 张</em>':'')+'</span><time>'+x.date+'</time><b>'+e(x.ip)+'</b><small>'+e(x.scene)+'</small></button>'+(x.chars?'<p>'+e(x.chars.replaceAll('&',' ＆ '))+'</p>':'')+'<p>'+e(x.story)+'</p>';
 card.querySelector('button').onclick=()=>showDetail(x.ip+'　'+x.date,'<div class="prints24">'+x.urls.map(photo).join('')+h(x.scene)+p(x.story)+(x.chars?p(x.chars):'')+'</div>');
 wall.append(card);
 });
 }
 input.oninput=draw;draw();
}
function renderTimeline(){
 $('#timeline').innerHTML='<div id="castHero"></div>'+workChooser()+'<div id="classic-info"></div>';
}
const routes = [['light','光辉'],['empire','帝国'],['dark','黑暗'],['indep','独立／霸者']];
let lens = 'myth';
let loreKey = 'gaia';
let routeKey = 'light';

const storyCinema50={
 aid:'117789209729401',bvid:'BV1GyUPzzEaG',
 groups:[
  {id:'1',name:'梦战 Ⅰ · 雷丁',eps:[[1,'44466045799','《梦战1》01-雷丁','91:18'],[2,'44466047268','《梦战1》02-雷丁','68:54'],[3,'44466178649','《梦战1》03-雷丁','16:55']]},
  {id:'2a',name:'梦战 Ⅱ · 光辉线',eps:[[4,'44465652670','《梦战2》前半/光辉线 01','44:06'],[5,'44465718657','《梦战2》前半/光辉线 02','96:14'],[6,'44466178714','《梦战2》前半/光辉线 03','40:06'],[7,'44466178724','《梦战2》前半/光辉线 04','53:15'],[8,'44466767829','《梦战2》前半/光辉线 05','103:45']]},
  {id:'2b',name:'梦战 Ⅱ · 帝国与霸者',eps:[[9,'44467030933','《梦战2》后半/帝国与霸者 01','51:55'],[10,'44467095075','《梦战2》后半/帝国与霸者 02','70:35']]},
  {id:'3',name:'梦战 Ⅲ · 迪哈尔特',eps:[[11,'44467293488','《梦战3》01-迪哈尔特','74:24'],[12,'44467487437','《梦战3》02-迪哈尔特','96:14'],[13,'44467554271','《梦战3》03-迪哈尔特','56:27']]},
  {id:'4',name:'梦战 Ⅳ · 兰迪乌斯',eps:[[14,'44467683336','《梦战4》01-兰迪乌斯','49:57'],[15,'44467816691','《梦战4》02-兰迪乌斯','103:45'],[16,'44467881268','《梦战4》03-兰迪乌斯','90:52']]},
  {id:'5',name:'梦战 Ⅴ · 西格玛',eps:[[17,'44468078020','《梦战5》01-西格玛','67:13'],[18,'44468536808','《梦战5》02-西格玛','101:26'],[19,'44468666508','《梦战5》03-西格玛','79:24'],[20,'44468929403','《梦战5》04-西格玛','65:14'],[21,'44468994180','《梦战5》05-西格玛','71:59'],[22,'44469060800','《梦战5》06-西格玛','66:22']]},
  {id:'ws',name:'千年纪 WS · 席昂',eps:[[23,'44469127387','《千年纪WS》01-席恩','16:22'],[24,'44469190720','《千年纪WS》02-席恩','19:28'],[25,'44469256310','《千年纪WS》03-席恩','28:36'],[26,'44469324507','《千年纪WS》04-席恩','34:55']]}
 ]
};
const gateCinema50={
 aid:'117789310458048',bvid:'BV1erUPzrEJk',
 eras:['全部','梦战 Ⅰ','梦战 Ⅱ','梦战 Ⅲ','梦战 Ⅳ','梦战 Ⅴ','千年纪','转生','手游'],
 eps:[
  // 按作品出场时间排序（1991 初代 → 2021 手游第三部）
  [7,'44469586755','波赞鲁','07:20','梦战 Ⅰ','1991'],
  [6,'44469585681','贝蒂','11:50','梦战 Ⅰ','1991'],
  [4,'44469584509','巴恩哈特','07:11','梦战 Ⅱ','1994'],
  [2,'44469521346','埃格贝尔特','05:38','梦战 Ⅱ','1994'],
  [5,'44469585308','巴尔加斯','04:31','梦战 Ⅱ','1994'],
  [33,'44469979787','伊梅尔达','17:11','梦战 Ⅱ','1994'],
  [25,'44469913338','索尼娅','19:04','梦战 Ⅱ','1994'],
  [32,'44469979689','亚鲁特缪拉','09:56','梦战 Ⅲ','1996'],
  [9,'44469651555','法娜','12:12','梦战 Ⅲ','1996'],
  [13,'44469716655','杰利奥鲁&蕾拉','12:41','梦战 Ⅲ','1996'],
  [34,'44470043823','银狼','10:28','梦战 Ⅲ','1996'],
  [15,'44469717023','兰迪乌斯','13:39','梦战 Ⅳ','1997'],
  [11,'44469716147','基扎洛夫','18:37','梦战 Ⅳ','1997'],
  [22,'44469849578','莉丝蒂尔','10:17','梦战 Ⅳ','1997'],
  [29,'44469977216','维拉玖','13:03','梦战 Ⅳ','1997'],
  [30,'44469977297','西格玛','16:20','梦战 Ⅴ','1998'],
  [14,'44469716944','拉姆达','10:35','梦战 Ⅴ','1998'],
  [23,'44469911803','欧米伽','17:27','梦战 Ⅴ','1998'],
  [16,'44469718577','雷因法鲁斯','28:30','梦战 Ⅴ','1998'],
  [28,'44469915006','维尔纳','23:19','梦战 Ⅴ','1998'],
  [31,'44469978571','席昂','13:54','千年纪','2000'],
  [1,'44469520782','阿雷斯','13:14','转生','2015'],
  [3,'44469521369','奥托克拉托四世','22:23','转生','2015'],
  [10,'44469653374','弗洛朗蒂娅','17:07','转生','2015'],
  [18,'44469780976','卢克蕾蒂娅','26:13','转生','2015'],
  [17,'44469718658','蕾娜塔','17:56','转生','2015'],
  [19,'44469781051','罗莎莉娅','18:44','转生','2015'],
  [27,'44469914453','托娃','27:21','转生','2015'],
  [12,'44469716716','降生之光','24:44','转生','2015'],
  [37,'44470108716','泽瑞达','11:12','手游','2018'],
  [35,'44470044960','尤利娅','15:27','手游','2018'],
  [20,'44469783809','罗泽希尔','16:05','手游','2019'],
  [24,'44469912557','树之贤者','22:50','手游','2019'],
  [8,'44469587648','超越之人','20:09','手游','2019'],
  [21,'44469846521','谜之骑士','18:17','手游','2019'],
  [26,'44469914025','铁血总帅','37:09','手游','2021'],
  [36,'44470046473','尤弥尔','15:13','手游','2021']
 ]
};
function biliSrc50(aid,bvid,cid,p){return 'https://player.bilibili.com/player.html?isOutside=true&aid='+aid+'&bvid='+bvid+'&cid='+cid+'&p='+p+'&autoplay=0';}
function biliPage50(bvid,p){return 'https://www.bilibili.com/video/'+bvid+'/?p='+p;}
function findGate50(name){
 const alias={'杰利奥鲁蕾拉':'杰利奥鲁&蕾拉','妮丝蒂尔':'莉丝蒂尔','席恩':'席昂'};
 const norm=alias[name]||name;
 return gateCinema50.eps.find(x=>x[2]===norm);
}
function mountStoryTheater50(initialGroup='1'){
 const host=$('#story-theater');if(!host)return;
 let curGroup=initialGroup,curEp=storyCinema50.groups.find(g=>g.id===curGroup)?.eps[0]||storyCinema50.groups[0].eps[0];
 function draw(scroll=false){
  const g=storyCinema50.groups.find(x=>x.id===curGroup)||storyCinema50.groups[0];
  if(!g.eps.some(x=>x[0]===curEp[0]))curEp=g.eps[0];
  host.innerHTML='<div class="theater50-head"><div><small>STORY CINEMA　 /　 纯剧情放映室</small><h3>历代纯剧情映像</h3><p>整理自手游「时空裂缝」重制剧情，剪去战斗回合，按代次分集播放（共 26 集）。</p></div></div>'+
   '<div class="theater50-tabs" role="tablist">'+storyCinema50.groups.map(x=>'<button type="button" data-sg50="'+x.id+'" aria-pressed="'+(x.id===g.id)+'">'+e(x.name)+' <small>('+x.eps.length+')</small></button>').join('')+'</div>'+
   '<div class="theater50-body"><div><div class="theater50-stage"><iframe src="'+biliSrc50(storyCinema50.aid,storyCinema50.bvid,curEp[1],curEp[0])+'" loading="lazy" scrolling="no" frameborder="0" allowfullscreen="true" sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts allow-popups"></iframe></div>'+
   '<div class="theater50-meta"><span>正在播放：<strong>P'+curEp[0]+' · '+e(curEp[2])+'</strong>（'+curEp[3]+'）</span><a href="'+biliPage50(storyCinema50.bvid,curEp[0])+'" target="_blank" rel="noopener">去 B 站打开 ↗</a></div></div>'+
   '<div class="theater50-list">'+g.eps.map(ep=>'<button type="button" data-se50="'+ep[0]+'" aria-pressed="'+(ep[0]===curEp[0])+'"><b>P'+String(ep[0]).padStart(2,'0')+'　'+e(ep[2])+'</b><small>'+ep[3]+'</small></button>').join('')+'</div></div>';
  host.querySelectorAll('[data-sg50]').forEach(b=>b.onclick=()=>{curGroup=b.dataset.sg50;deck.pause();draw();});
  host.querySelectorAll('[data-se50]').forEach(b=>b.onclick=()=>{const pnum=Number(b.dataset.se50);curEp=g.eps.find(x=>x[0]===pnum)||curEp;deck.pause();draw();});
  if(scroll)host.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 }
 host.jump50=gid=>{curGroup=gid;curEp=(storyCinema50.groups.find(g=>g.id===gid)||storyCinema50.groups[0]).eps[0];deck.pause();draw(true);};
 draw();
}
function mountGateTheater50(){
 const tab=$('#showGates'),query=$('#char-query');
 if(!tab)return;
 const panel=document.createElement('section');
 panel.id='gates50';panel.hidden=true;panel.className='theater50';
 $('#lives26').after(panel);
 let curEra='全部';
 let curEp=gateCinema50.eps[0];
 function draw(){
  const q=(query?.value||'').trim().toLowerCase();
  const matched=gateCinema50.eps.filter(ep=>{
   if(curEra!=='全部'&&ep[4]!==curEra)return false;
   const row=findChar(ep[2]);
   const hay=(ep[2]+' '+ep[4]+' '+ep[5]+' '+(row?row[2]+' '+row[4]:'')+' '+(nicknames26[ep[2]]||'')).toLowerCase();
   return !q||hay.includes(q);
  });
  panel.innerHTML='<div class="theater50-head"><div><small>GATE OF FATE　 /　 核心角色个人剧情</small><h3>命运之扉 · 角色个人剧情</h3><p>收录 37 位核心角色的《命运之扉》个人剧情，剪去战斗回合，按作品出场时间排列。</p></div><output>'+matched.length+' / '+gateCinema50.eps.length+' 位角色</output></div>'+
   '<div class="theater50-tabs" role="tablist">'+gateCinema50.eras.map(er=>{
    const cnt=er==='全部'?gateCinema50.eps.length:gateCinema50.eps.filter(x=>x[4]===er).length;
    return '<button type="button" data-ger50="'+er+'" aria-pressed="'+(er===curEra)+'">'+e(er)+' <small>('+cnt+')</small></button>';
   }).join('')+'</div>'+
   '<div class="theater50-body"><div><div class="theater50-stage"><iframe src="'+biliSrc50(gateCinema50.aid,gateCinema50.bvid,curEp[1],curEp[0])+'" loading="lazy" scrolling="no" frameborder="0" allowfullscreen="true" sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts allow-popups"></iframe></div>'+
   '<div class="theater50-meta"><span>当前角色：<strong>'+e(curEp[2])+' · 命运之扉</strong>（'+e(curEp[4])+' · '+curEp[5]+' · '+curEp[3]+'）</span><a href="'+biliPage50(gateCinema50.bvid,curEp[0])+'" target="_blank" rel="noopener">去 B 站打开 ↗</a></div></div>'+
   '<div class="theater50-list">'+(matched.length?matched.map(ep=>{
    const key=['classic:'+ep[2],'person:'+ep[2],'graph:'+ep[2]].find(k=>images[k]);
    const ava=key?renderImage(key,ep[2],'loading="lazy"'):'<span class="ava-fallback50" aria-hidden="true">'+e(ep[2][0])+'</span>';
    return '<button type="button" data-ge50="'+ep[0]+'" aria-pressed="'+(ep[0]===curEp[0])+'">'+ava+'<b>'+e(ep[2])+'<span class="era50">'+e(ep[4])+' · '+ep[5]+'</span></b><small>'+ep[3]+'</small></button>';
   }).join(''):'<p style="padding:12px;opacity:.7">未找到匹配角色，请换个名字或切换代次试试。</p>')+'</div></div>';
  panel.querySelectorAll('[data-ger50]').forEach(b=>b.onclick=()=>{curEra=b.dataset.ger50;draw();});
  panel.querySelectorAll('[data-ge50]').forEach(b=>b.onclick=()=>{const pnum=Number(b.dataset.ge50);curEp=gateCinema50.eps.find(x=>x[0]===pnum)||curEp;deck.pause();draw();});
 }
 panel.openEp50=name=>{
  const found=findGate50(name);if(found)curEp=found;
  tab.click();
 };
 tab.onclick=()=>{
  $('#names12').hidden=true;$('#map12').hidden=true;$('#lives26').hidden=true;panel.hidden=false;
  for(const b of document.querySelectorAll('.finder12 nav button'))b.setAttribute('aria-pressed',b===tab);
  if(query)query.placeholder='搜命运之扉角色名';
  draw();
 };
 panel.refresh50=draw;
}

function renderWorld(){
 const dates13=['太古时代','前史','圣剑纪元的开端','距Ⅲ数百年','距Ⅰ数百年','距Ⅱ约两百年','与Ⅳ后期交叠','距Ⅴ终战一百五十年','平行篇章','遗忘之海'];
 const releases=['','1987—1990','1996','1991','1994 ／ Der 1995','1997','1998','2018','1999 ／ 2000','2026 年公开'];
 const art13=[['classic:露茜莉丝','classic:卡奥斯'],['crest-pce','classic:波赞鲁'],['series3'],['series1'],['series2'],['series4'],['series5'],['p15'],['mobile-dc','culture-ws-story'],['sea-memory','sea-shot-5']];
 const chapters=[
 ['远古','赤月每两百年归来一次','p2','太古战争改变了赤月的轨道。此后，每逢它逼近盖亚，黑暗势力就会再度活跃。数千年后，西格玛才知道，赤月上还有人等着地面送去救命的能量。'],
 ['艾露斯利德','西格哈特迎战黑暗王子','p0','在《艾露斯利德》里，光明王国的对手是波赞鲁。到了《Guyframe》，古代文明留下的魔神兵也走上了战场。'],
 ['Ⅲ','浮空城陷落，圣剑诞生','p7','迪哈尔特受封为骑士的那天，浮空城遭到突袭。复国途中，破邪之剑与西格哈特的灵魂一同铸成圣剑。索菲亚与同伴借它封印了魔剑。'],
 ['Ⅰ','雷丁重返巴尔迪亚','p3','达尔西斯帝国攻入巴尔迪亚。沃尔科夫留下断后，雷丁只能先走。追击他的兰斯后来成了盟友，雷丁带着援军重返故国，夺回圣剑，迎战卡奥斯。战后，兰斯与娜姆的故事延续到了卡尔萨斯王室。'],
 ['Ⅱ ／ Der','利昂向艾尔文伸出手','classic:利昂','艾尔文在村庄里救下莉亚娜，挡在他面前的是雷卡尔特帝国。利昂却向他伸出了手。皇帝巴恩哈特想用统一结束战争，艾尔文愿意为此与昔日的同伴交锋吗？'],
 ['Ⅳ','贤者水晶引燃伊雷斯战火','p8','沿光辉路线，双剑被封入贤者水晶。约两百年后，水晶失窃，流落伊雷斯。兰迪乌斯和利奇在逃亡途中遇到卡昆西斯的双生公主。追查村庄遇袭的缘由，线索指向基扎洛夫的实验室。'],
 ['Ⅴ','西格玛与拉姆达的身世之谜','p9','西格玛和拉姆达逃出实验室时，只记得自己的代号。随着维尔纳与玛丽安蒂尔这两个名字重见天日，基扎洛夫的实验也露出真相。此时，雷因法鲁斯正在设法向赤月输送能量。古代战争留下的危机再次逼近，西格玛让圣剑与魔剑熔为一体，封住了双剑的力量。'],
 ['手游','马修踏上重铸圣剑之旅','p15','波赞鲁再度现身。马修、艾梅达和格尼尔在杰西卡的指引下收集碎片，重铸圣剑。随后军团远赴伊雷斯，再前往《转生》的舞台盖尔帕伊斯，与阿雷斯和丽可丽丝相遇。第四部「门扉彼端」把舞台移向托伊瓦尔，罪人王之子罗兰在遗迹中唤醒普蕾茜亚，与护卫骑士安德里奥一起踏上新的旅途。'],
 ['千年纪','达奇的远航与席昂的故乡','culture-ws-story','达奇失去王子身份后与琳出海。另一部《千年纪》从席昂的牧场遇袭讲起。两段故事后来分别以「命运重铸」和时空裂缝的形式回到手游。'],
 ['剑之海','无名者遗失的三年','sea-shot-0','沙漠王国陷落，无名者失去了三年记忆。伊塔还记得故国的往事，兄妹在旅途中遇见来自其他时代的记忆英灵。']];
 const cinemaMap50={2:'3',3:'1',4:'2a',5:'4',6:'5',8:'ws'};
 $('#world').innerHTML='<header class="saga11">'+renderImage('sea-shot-4','战场')+'<div><h2>剧情编年</h2><p>从赤月战争到圣剑重铸</p><em>From the War of the Red Moon to the Reforging of the Sword</em></div></header><section id="story-theater" class="theater50"></section>'+chapters.map(([era,title,key,copy],i)=>(i===8?'<h3 class="parallel14">独立故事与新作</h3>':'')+'<article class="scene11"><figure class="ill13">'+mark20([0,0,7,3,5,8,9,15,11,17][i])+art13[i].map(k=>photoButton(k)).join('')+'</figure><div><span class="index20">CHRONICLE　'+['I','II','III','IV','V','VI','VII','VIII','IX','X'][i]+'</span><time>'+dates13[i]+'</time><small>'+era+(releases[i]?'　·　'+releases[i]+(i===9?'':' 年发行'):'')+'</small><h3>'+title+'</h3>'+p(copy)+'<aside>'+['露茜莉丝　卡奥斯','西格哈特　波赞鲁','迪哈尔特　索菲亚','雷丁　沃尔科夫　兰斯','艾尔文　利昂　莉亚娜','兰迪乌斯　利奇　蕾伽尔','西格玛　拉姆达　雷因法鲁斯','马修　艾梅达　格尼尔　／　第四部：罗兰　普蕾茜亚　安德里奥','达奇　琳　席昂','无名者　伊塔'][i]+'</aside><a class="more15" href="'+workHash([7,7,7,3,5,8,9,15,11,17][i])+(i===2?'/legend':'/story')+'">'+(i===8?'席昂的故事':i===9?'公开剧情':'阅读本幕全文')+'</a>'+(i===8?'<a class="more15" href="#timeline/work-10/story">达奇的故事</a>':i===7?'<a class="more15" href="#timeline/work-14/story">转生</a>':'')+(cinemaMap50[i]?'<button type="button" class="theater50-btn" data-jump-cinema="'+cinemaMap50[i]+'">▶ 看本代纯剧情</button>':'')+'</div></article>'+(i===4?'<div id="routes"></div>':'')).join('')+section('双神与双剑','<div id="world-lens"></div>');
 mountStoryTheater50('1');
 $('#world').querySelectorAll('[data-jump-cinema]').forEach(b=>b.onclick=()=>$('#story-theater')?.jump50(b.dataset.jumpCinema));
 updateWorld();updateRoute();
}
function updateWorld(){
  const v = db.lenses[lens];
  const lore = db.lore[loreKey];
 const subjects=[
 ['gaia','盖亚','classic:露茜莉丝','光之女神露茜莉丝守护的世界。'],
 ['crim','红月','classic:卡奥斯','赤月周期性接近盖亚，古代战争的余波延续至今。'],
 ['jessica','杰西卡','classic:杰西卡','跨越世代的魔导师，指引光之末裔。'],
 ['boser','波赞鲁','classic:波赞鲁','黑暗王子的名号，曾由不同的人继承。'],
 ['lang','圣剑','classic-key-0','雷丁夺回的圣剑，寄宿着西格哈特的灵魂。'],
 ['alh','魔剑','classic:巴恩哈特','巴恩哈特想借魔剑的力量统一大陆。']];
 $('#world-lens').innerHTML='<div class="codex13">'+subjects.map(([k,t,img,brief])=>'<button data-lore13="'+k+'">'+renderImage(img,t)+'<strong>'+t+'</strong><span>'+brief+'</span></button>').join('')+'</div>';
 $('#world-lens').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const [k,t,img]=subjects[i];showDetail(t,photoButton(img,'rel13')+p(db.lore[k].body)+detail('神话与古代文明',Object.values(db.lenses).map(x=>h(x.panelTitle)+p(x.t1)+p(x.t2)+p(x.t3)).join('')))});

}
function updateRoute(){
  const r = db.der[routeKey];
  const analysisOrder = {light:0,empire:2,dark:1,indep:3};
  const insight = db.derRead[analysisOrder[routeKey]];
  const routeArt={light:['艾尔文','莉亚娜','雪莉'],empire:['利昂','巴恩哈特','巴尔加斯'],dark:['波赞鲁','拉娜','索尼娅'],indep:['艾尔文','海恩','洛加']};
  $('#routes').innerHTML = '<svg class="fork12" viewBox="0 0 800 56" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M344 0V26H100V56M344 26H700V56M300 26V56M500 26V56" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'+choices(routes,'route',routeKey,'阵营路线')+card(stamp(r.tag)+h(r.name)+p(r.thesis)+kv([['同伴',r.allies],['对立方',r.opponents],['结局',r.outcome]])+
    '<div class="portrait-plates">'+routeArt[routeKey].map(name=>'<figure>'+photoButton('classic:'+name)+'<figcaption>'+name+'</figcaption></figure>').join('')+'</div>'+ 
    p(insight.stance)+refs(1,3,4,6,7));
}
function arcDetail(i){
  const x = db.arcs[i];
  showDetail(x.title,p(x.summary)+'<div class="choices subhead">'+x.cast.map(n=>button(n,'person',n)).join('')+'</div>'+refs(8));
}
const customAliases = {
  '纳姆':'娜姆','克莉丝':'克丽丝','克里斯':'克丽丝','克拉雷特':'克拉蕾特',
  '贝恩哈特':'巴恩哈特','洁西卡':'杰西卡','史考特':'斯科特','西格哈尔特':'西格哈特',
  '亚鲁特缪拉':'亚鲁特缪拉','波赞尔':'波赞鲁'
};
const charByName = new Map(db.chars.map(x=>[x[0],x]));
const findChar = name => charByName.get(name) || charByName.get(customAliases[name]) || db.chars.find(x=>x[1].toLowerCase()===name.toLowerCase());
const characters = {query:'',era:'',rank:'',faction:'',page:1};
const pageSize=24;
const eras = [...new Set(db.chars.map(x=>x[2]))];
const ranks = [...new Set(db.chars.map(x=>x[3]))];
const factions = [...new Set(db.chars.flatMap(x=>x[4].split(' / ')))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
const erasOrdered = ['梦战 I','梦战 II','梦战 III','梦战 IV','梦战 V','梦战：千年纪','梦战：转生','手游·第一部','手游·第二部','手游·第三部','手游·新章','LLR 典藏形态','梦战：剑之海'].filter(x=>eras.includes(x));
let graphMode='main';
let graphType='';
let graphThread='';
let graphSelected='';
images['person:利斯塔']=['assets/media/raw_c4cf409657.webp','https://wiki.biligame.com/langrisser/文件:头像_利斯塔.png','利斯塔 · BWIKI','',169,169];
function icon18(name){
 const paths={move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',play:'M6 3l15 9-15 9Z',undo:'M9 4L3 10l6 6M3 10h12a6 6 0 0 1 0 12',ok:'M4 12l5 5L20 6',swap:'M3 7h18l-4-4M21 17H3l4 4',menu:'M4 6h16M4 12h16M4 18h16',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',dots:'M5 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l5-5M13 7l6 9',reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',clear:'M3 4h18l-7 8v8l-4-2v-6zM17 15l5 5M22 15l-5 5',close:'M5 5l14 14M5 19L19 5'};
 return '<svg aria-hidden="true" class="ico18" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
}
function tool18(btn,icon,label){
 btn.className='tool18';btn.title=label;btn.setAttribute('aria-label',label);btn.innerHTML=icon18(icon)+'<span>'+label+'</span>';
}
function closeSheet18(){
 const sheet=document.getElementById('sheet18');
 if(!sheet)return;
 if(sheet.dataset.graph==='人物谱系'){
   graphSelected='';
   document.querySelectorAll('#graph-mount [data-node]').forEach(n=>{n.classList.remove('dim');n.setAttribute('aria-pressed','false')});
 }
 sheet.remove()
}
function sheet18(type,title,body){
 const old=document.getElementById('sheet18');
 const el=old||document.createElement('aside');
 el.id='sheet18';el.dataset.graph=type;el.setAttribute('aria-label',title);el.tabIndex=-1;
 el.innerHTML='<header><small>'+type+'</small><button aria-label="关闭详情">'+icon18('close')+'</button></header><h3>'+e(title)+'</h3>'+body;
 el.querySelector('header button').onclick=()=>{closeSheet18();if(type==='人物谱系')plotGraph()};
 if(!old)document.body.append(el);
 el.scrollTop=0;
}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!dialog.open)document.querySelector('#sheet18 header button')?.click()});
document.addEventListener('pointerdown',ev=>{if(!ev.target.closest('#sheet18,dialog,#graph-mount,#graph-controls,[data-node],[data-design-node]')&&!dialog.open)document.querySelector('#sheet18 header button')?.click()});
const graph = db.graph;
const stand17={...otherArt};
['雷丁','艾尔文','迪哈尔特','兰迪乌斯','西格玛'].forEach((n,i)=>stand17[n]=leadImages[i]);
for(const [name,src] of Object.entries(stand17)){
 if(!src)continue;
 images['figure17:'+name]=[src.startsWith('data:image/')?src.split(',')[1]:src,'',name+' · 角色立绘','',420,600];
}
graph.nodes.push(...[['egbert','埃格贝尔特','黑龙魔导师团团长',56],['lester','利斯塔','杰西卡的弟子',104],['keith','基斯','雪莉的老师',525]].map(([id,name,sub,y])=>({id,name,sub,x:500,y,w:116,era:'梦幻模拟战Ⅱ',desc:sub})));
graph.edges.push(...[['jessica','egbert','魔法师徒，后来分道扬镳'],['jessica','lester','师徒，与埃格贝尔特同窗'],['keith','cherie','传授兵法']].map(([from,to,label])=>({from,to,label,type:'mentor'})));

const hein32='《Der》光辉线里，海恩第一次向杰西卡拜师，被她婉拒。MD 版《梦战Ⅱ》的一种战后结局中，海恩如愿拜入她的门下，继续研究魔法。';
const profile32={
 '杰西卡':'海恩（MD 版部分结局收为弟子）；埃格贝尔特（昔日弟子）；利斯塔（弟子）',
 '海恩':'杰西卡（MD 版部分结局中的老师）',
 '基斯':'雪莉（兵法学生）'
};
for(const [name,rel] of Object.entries(profile32)){
 const row=db.chars.find(x=>x[0]===name);
 if(row)row[7]=name==='基斯'?row[7].replace('守护对象/公主','兵法学生、守护对象'):row[7]+'；'+rel
}
const loren32=graph.nodes.find(n=>n.id==='loren_scott');
Object.assign(loren32,{name:'洛伦',sub:'萨尔拉斯领主',desc:'斯科特的养父。帝国军进犯萨尔拉斯时，艾尔文一行协助他迎敌。'});
const ally32=graph.edges.find(x=>x.from==='loren_scott'&&x.to==='elwin');ally32.label='合力抵御帝国军';
graph.nodes.push(...[
 ['hein','海恩','见习魔法师',640,222,hein32],
 ['laird','利亚德','青龙骑士团副官',640,268,'也译利亚特。跟随利昂出征的青龙骑士团副官。'],
 ['aaron','阿伦','剑术老师',640,360,'侍奉洛伦的老剑士，教斯科特练剑。'],
 ['scott','斯科特','萨尔拉斯的年轻骑士',640,406,'洛伦的养子，跟随阿伦学习剑术。']
].map(([id,name,sub,x,y,desc])=>({id,name,sub,x,y,desc,w:116,era:'梦幻模拟战Ⅱ'})));
graph.nodes.find(n=>n.id==='jessica').desc='光之女神在人间的代行者。埃格贝尔特和利斯塔都曾跟随她学习魔法。'+hein32;
graph.edges.push(...[
 ['jessica','hein','MD 版部分结局，战后收徒','mentor'],
 ['aaron','scott','传授剑术','mentor'],
 ['loren_scott','scott','养父与养子'],
 ['hein','elwin','结伴旅行的挚友'],
 ['hein','liana_lana','与莉亚娜青梅竹马'],
 ['elwin','leon','《Der》中既可交锋，也可并肩'],
 ['elwin','cherie','光辉线并肩作战，帝国线分属敌我'],
 ['leon','laird','青龙骑士团的主将与副官'],
 ['leon','liana_lana','利昂与拉娜相恋'],
 ['bernhardt','egbert','黑龙魔导师团效忠帝国']
].map(([from,to,label,type='ally'])=>({from,to,label,type})));
graph.presets.magic32={nodes:['jessica','hein','lester','egbert']};
graph.presets.party32={nodes:['hein','elwin','liana_lana','cherie','leon','laird','keith','egbert','bernhardt']};
graph.presets.magic32.desc=hein32;
graph.presets.party32.desc='利昂向艾尔文发出邀请后，雪莉与青龙骑士团站在哪一边，随《Der》的路线而变。海恩仍然跟着艾尔文。';


// A work owns its lanes. Never place additions by copying another work's coordinates.
graph.nodes.push({id:'ruin',name:'路因',sub:'雷蒙多之子',era:'梦幻模拟战Ⅲ',y:292,desc:'迪哈尔特的表兄弟，两人并肩参加了拉卡斯复国战。守护圣剑的巴尔迪亚王家出自路因这一支。'});
const registry37=new Map(graph.nodes.map(n=>[n.id,n]));
Object.assign(registry37.get('dieharte'),{sub:'拉卡斯骑士',desc:'拉卡斯陷落后，迪哈尔特与路因等人集结复国军。到了二代，他的后裔利昂已是雷卡尔特帝国的青龙骑士团长。'});
registry37.get('bernhardt').name='巴恩哈特';
registry37.get('clarett').name='克拉蕾特';
registry37.get('keith').y=314;
graph.edges=graph.edges.filter(x=>!(x.from==='dieharte'&&x.to==='ledin'));
const side37=graph.edges.find(x=>x.from==='millennium_ws'&&x.to==='millennium_dc');
if(side37)Object.assign(side37,{type:'ally',label:'作品关联 · 《千年纪》掌机篇与主机篇'});
graph.extra.descendants.caption='路因一支传至雷丁与艾尔文。兰斯和娜姆建立了卡尔萨斯王国，雪莉与克拉蕾特都出自这个王家。';
graph.extra.descendants.edges.find(([a,b])=>a==='路因'&&b==='雷丁')[2]='路因是雷丁的先祖';
graph.edges.push({from:'ruin',to:'ledin',label:'路因是雷丁的先祖',type:'blood'},{from:'dieharte',to:'ruin',label:'表兄弟，同为复国军战友',type:'blood'});
graph.presets.leon.nodes.push('ruin');
graph.presets.leon.desc='雷丁与艾尔文出自路因一支。迪哈尔特的后裔利昂则选择效忠巴恩哈特。';
const empire37=graph.extra.empire;
empire37.nodes.push({id:'迪哈尔特',sub:'利昂的先祖',x:60,y:310});
empire37.edges=empire37.edges.filter(([a,b])=>a!=='亚鲁特缪拉'||b!=='利昂');
empire37.edges.push(['迪哈尔特','利昂','先祖与后裔']);
empire37.caption='利昂继承了迪哈尔特的血脉，却选择为帝国而战。和他并肩的炎龙兵团长巴尔加斯，也有自己的牵挂。';
for(const n of graph.nodes) for(const field of ['sub','desc'])n[field]=(n[field]||'').replaceAll('贝恩哈特','巴恩哈特').replaceAll('克拉雷特','克拉蕾特');
const lanes37=[
 ['前史 · 梦战 Ⅲ','lushiris chaos boser_first sieghart ruin faber crimzonia_origin','jessica altemuller paul_boser dieharte luna sophia'],
 ['梦战 Ⅰ','ledin narm_lance hawking'],
 ['梦战 Ⅱ / Der','egbert lester boser_return elwin leon bernhardt cherie loren_scott liana_lana','hein laird keith aaron scott'],
 ['梦战 Ⅳ','sage_crystal landius ricky_rachel lanford_twins gizarof mcclain'],
 ['梦战 Ⅴ','clarett renard rainforce brenda_virash sigma lambda omega'],
 ['手游','jessica_reborn gizarof_mem alpha_eps matthew almeda_grenier zerida_wehttam roland_isolde'],
 ['千年纪 · 转生 · 剑之海','millennium_ws millennium_dc sea_of_sword ares_licorice']
];
let col37=136;
graph.cols=lanes37.map(([label,...lanes])=>{
 const x=col37;
 for(const lane of lanes){
  for(const id of lane.split(' ')){
   const n=registry37.get(id);
   Object.assign(n,{x:col37+5,w:120,y:n.y*1.16,edition:label});
  }
  col37+=130;
 }
 return {x,w:col37-x,label};
});
graph.bands.forEach((b,i)=>{b.y*=1.16;b.h*=1.16;b.name=['神魔与法师','王室与诸将','巫女与双剑','伊雷斯与赤月','改造实验','手游与新篇'][i]});
let scale37=1;
const graphPresets = {magic32:'杰西卡门下',party32:'艾尔文与同伴',kalxath:'卡尔萨斯血脉',leon:'迪哈尔特与利昂',boser:'波赞鲁传承',sigma:'伊雷斯素体',crystal:'贤者水晶'};
const extraGraphs = {descendants:'光之后裔',swords:'光暗代行者',empire:'帝国群像',cyborgs:'改造人与宿命',crossover:'手游与新作'};
const edgeTypes = {mentor:['师徒传承','#71bcf1'],blood:['血缘','#dcb168'],ally:['同盟／对立等','#7dc4bf'],vessel:['容器／实验','#e3888f'],title:['称号／代行','#c29ee2']};
const graphNodes = new Map(graph.nodes.map(x=>[x.id,x]));
const nodeTitle = id => graphNodes.get(id)?.name || id;
const keyGraphNodes = new Set(['hein',
  'jessica','boser_return','dieharte','ledin','elwin','leon','bernhardt','cherie','landius',
  'gizarof','sigma','lambda','matthew','ares_licorice','millennium_ws','millennium_dc','sea_of_sword','roland_isolde',
  '杰西卡','波赞鲁','迪哈尔特','雷丁','克丽丝','艾尔文','利昂','巴恩哈特','雪莉','兰迪乌斯','基扎洛夫',
  '西格玛','拉姆达','马修','阿雷斯','丽可丽丝','席昂','男主角（无名者）','伊塔','格列哈特（迪哈尔特）','克丽丝（剑之海版）',
]);
const graphPortraits = {
  altemuller:['亚鲁特缪拉'],
  paul_boser:['remake:波赞鲁'],
  boser_return:['波赞鲁'],
  jessica_reborn:['graph:降生之光'],
  ledin:['雷丁','克丽丝'],
  bernhardt:['巴恩哈特'],
  narm_lance:['娜姆','兰斯','贝蒂'],
  clarett:['克拉蕾特'],
  loren_scott:[],
  liana_lana:['莉亚娜','拉娜'],
  ricky_rachel:['graph:里奇','蕾伽尔'],
  lanford_twins:['兰芳特','雪露法妮尔','安洁丽娜'],
  gizarof:['基扎洛夫'],
  brenda_virash:['布琳达','维拉玖'],
  gizarof_mem:['基扎洛夫'],
  mcclain:['麦克雷恩'],
  sigma:['西格玛'],
  lambda:['拉姆达'],
  alpha_eps:['阿尔法','穆','伊普西龙'],
  almeda_grenier:['艾梅达','格尼尔'],
  zerida_wehttam:['泽瑞达','维坦'],
  ares_licorice:['阿雷斯','丽可丽丝'],
  millennium_ws:['席昂','graph:塞姆','graph:玛卡艾拉'],
  millennium_dc:['达奇'],
  sea_of_sword:['男主角（无名者）','伊塔'],
  roland_isolde:['罗兰','伊索尔德'],
};
const graphAvatarCrops = {
 'sea15无名者':'0% 57% 73% 13%',
 'sea15伊塔':'3% 25% 55% 54%',
  'person:男主角（无名者）':'24% 20% 56% 63%',
  'person:伊塔':'3% 25% 55% 54%',
  'person:格列哈特（迪哈尔特）':'25% 18% 54% 61%',
  'person:克丽丝（剑之海版）':'27% 20% 53% 60%',
};
const graphNodeHeight = 54;
const graphY = y => Math.round(y*1.25);
function graphPortraitKeys(node){
 if(node.id==='sea_of_sword')return ['sea15无名者','sea15伊塔'];
  return (graphPortraits[node.id] || [node.name]).map(name=>{
    if(name.includes(':')) return name;
    return images['person:'+name] ? 'person:'+name : 'remake:'+name;
  }).filter(key=>images[key]);
}
function head18(key,name){
 const crop=graphAvatarCrops[key]||(key.startsWith('remake:')?'0% 30% 54% 30%':'');
 return renderImage(key,name,'class="head18" '+(crop?'style="object-view-box:inset('+crop+')"':''));
}
function graphNodeButton(node,dim){
  const key = keyGraphNodes.has(node.id);
  const portraits = graphPortraitKeys(node);
  const avatar = portraits.length ? '<span class="graph-avatars" data-count="'+portraits.length+'" aria-hidden="true">'+
    portraits.map(id=>head18(id,imageLabel(id))).join('')+'</span>' : '';
  return '<button type="button" class="graph-node'+(key?' graph-node-key':'')+(dim?' dim':'')+
    '" data-node="'+e(node.id)+'" aria-pressed="'+(graphSelected===node.id)+'" style="left:'+node.x+'px;top:'+graphY(node.y)+'px;width:'+node.w+'px;height:'+graphNodeHeight+'px"'+
    ' title="'+e((node.era?node.era+' · ':'')+node.name+' · '+node.sub)+'" aria-label="'+e(node.name+(key?'，重点人物':'')+'，'+node.sub)+'">'+
    avatar+'<span class="graph-node-label"><span>'+e(node.name)+'</span><small>'+e(node.sub)+'</small></span></button>';
}

function renderCharacters(){
  $('#characters').innerHTML =  '<header class="finder12"><h2>人物谱系</h2><nav><button id="showGraph">关系图</button><button id="showNames">人物名录</button><button id="showLives">人物志</button><button id="showGates">命运之扉</button></nav><input id="char-query" type="search" aria-label="检索人物" placeholder="搜索姓名、别名或阵营"></header><div id="map12"><div id="graph-controls"></div><div class="kin-layout"><div id="graph-mount"></div><div id="graph-notes"></div></div></div><div id="names12" hidden><div class="toolbar">'+
    select('char-era','作品／形态',[['','全部作品'],...erasOrdered.map(x=>[x,x])])+select('char-faction','阵营标签',[['','全部阵营'],...factions.map(x=>[x,x])])+
    select('char-rank','稀有度',[['','全部等级'],...ranks.map(x=>[x,x])])+'<button type="button" data-reset-chars>清除筛选</button></div>'+
    '<div class="illustrated-heading"><div id="char-count" class="result-count" aria-live="polite"></div></div><div id="char-results"></div><div id="char-pages" class="page-controls"></div>'+
    '<div id="char-dist" hidden></div></div>';
 function mode12(names){$('#lives26').hidden=true;if($('#gates50'))$('#gates50').hidden=true;$('#showLives').setAttribute('aria-pressed','false');$('#showGates')?.setAttribute('aria-pressed','false');$('#char-query').placeholder='搜索姓名、别名或阵营';
 $('#names12').hidden=!names;$('#map12').hidden=names;
 $('#showNames').setAttribute('aria-pressed',names);$('#showGraph').setAttribute('aria-pressed',!names);
 }
 $('#showNames').onclick=()=>mode12(true);$('#showGraph').onclick=()=>{mode12(false);plotGraph()};
 lives26();mountGateTheater50();
 mode12(false);
  updateCharacters();
  renderGraph();
  $('#characters').insertAdjacentHTML('beforeend',refs(2,3,7,8,9));
}
function charMatch(row){
  const aliases = db.aliases[row[0]] || Object.entries(db.aliases).find(([,a])=>a.includes(row[0]))?.flat() || [];
  const related = Object.entries(customAliases).filter(([,n])=>n===row[0]).map(([alias])=>alias);
  const text = [...row.slice(0,8),...aliases,...related,nicknames26[row[0]]||''].join(' ').toLowerCase();
  return characters.query.trim().toLowerCase().split(/\s+/).every(term=>text.includes(term)) &&
    (!characters.era || row[2]===characters.era) && (!characters.rank || row[3]===characters.rank) &&
    (!characters.faction || row[4].split(' / ').includes(characters.faction));
}
function portraitKey15(name){
 if(name==='艾尔文（剑之海·记忆英灵）')return 'person:艾尔文';
 const alias={'男主角（无名者）':'无名者','格列哈特（迪哈尔特）':'格列哈特','克丽丝（剑之海版）':'克丽丝','雪莉（剑之海版）':'雪莉','伊塔':'伊塔','希崔丝':'希崔丝'};
 return alias[name]?'sea15'+alias[name]:'person:'+name
}
function updateCharacters(){
  const rows = db.chars.filter(charMatch);
  const pages = Math.max(1,Math.ceil(rows.length/pageSize));
  characters.page = Math.min(pages,Math.max(1,characters.page));
  $('#char-count').textContent = '匹配 '+rows.length+' / '+db.chars.length+' 条档案（含典藏形态与新作公开角色）';
  $('#char-results').innerHTML = rows.length ? '<div class="character-grid">'+rows.slice((characters.page-1)*pageSize,characters.page*pageSize).map(row=>{
    const theme = row[2].includes('剑之海') ? 'sea' : row[4].includes('帝国之辉') ? 'empire' : row[4].includes('黑暗轮回') ? 'dark' : '';
    const art=renderImage(portraitKey15(row[0]),'','aria-hidden="true" loading="lazy"');
    const badge='<span class="seal '+theme+'" aria-hidden="true">'+e(row[0][0])+'</span>';
    return '<button type="button" class="character character-art" data-person="'+e(row[0])+'"><span class="character-frame '+theme+'">'+(art||badge)+(row[0]==='艾尔文（剑之海·记忆英灵）'?'<small class="ref25">手游头像</small>':'')+'</span><span class="character-caption"><b>'+e(row[0])+'</b><small>'+e(row[2]+' · '+row[3])+'</small></span></button>';
  }).join('')+'</div>' : '<p class="empty">没有匹配人物。可缩短关键词或清除筛选。</p>';
  $('#char-pages').innerHTML = pages>1 ? '<button type="button" data-person-page="-1" '+(characters.page===1?'disabled':'')+'>上一页</button><output>'+characters.page+' / '+pages+'</output><button type="button" data-person-page="1" '+(characters.page===pages?'disabled':'')+'>下一页</button>' : '';
  $('#char-dist').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.castEra===characters.era));
}
const edited36={"雷丁": "达尔希斯军攻入王城那天，雷丁奉父命突围，向霍金公爵求援。重返巴尔迪亚时，他已能独自统军。夺回圣剑兰古利萨后，他与克丽丝一路追到维尔泽利亚，迎战波赞鲁与卡奥斯。", "克丽丝": "在萨尔拉斯一带游历的见习僧侣。雷丁救下她后，她便随队出征。克丽丝能替伤兵疗伤，也能带兵迎敌，后来与雷丁结为夫妻。", "兰斯": "达尔希斯的骑士，起初奉命追击雷丁。魔物出现后，两人联手迎敌。战后兰斯谢绝封地，与娜姆北上建立卡尔萨斯王国。", "娜姆": "巴尔迪亚近卫骑士，王城陷落时护送雷丁突围。一路追击他们的兰斯，后来成了与她共建卡尔萨斯的伴侣。", "杰西卡": "光之女神在人间的代行者。她靠转生延续使命，几代光辉后裔都曾受她指引。埃格贝尔特早年向她学习魔法，后来投身帝国。《Der》光辉线里，她婉拒了海恩第一次拜师。MD 版二代的一种结局中，她在战后收下了这个学生。", "贝蒂": "《Ⅰ＆Ⅱ》重制版登场的达尔希斯近卫骑士，兰斯的义妹。她从小以哥哥为榜样。等兰斯决定与雷丁联手，贝蒂却无法忘记眼前的王子曾带兵攻进自己的国家。", "波赞鲁": "「暗之王子」由不同的人继承。三代里，亚鲁特缪拉在法娜遇害后握住魔剑，成了新的波赞鲁。到了二代，波赞鲁利用帝国与光辉军的争斗，试图让卡奥斯再度降临。", "艾尔文": "在萨尔拉斯救下莉亚娜的流浪剑士。追寻圣剑的途中，他得知自己是光辉后裔。《Der》里，利昂邀他加入帝国，玩家可以让他继续追随光辉军，也可以改投帝国、与魔族合作或走上独立称霸的道路。", "巴恩哈特": "佣兵出身的雷卡尔特皇帝。见惯了领主间的混战，他决心以武力统一大陆。为此，他愿意与波赞鲁合作，甚至亲自驾驭魔剑。", "利昂": "青龙骑士团团长，追随巴恩哈特征战各地。在萨尔拉斯，他奉命带走莉亚娜，第一次与艾尔文交手。后来两人又一起救过村民。《Der》让他有机会把这位对手请进帝国军。", "拉娜": "莉亚娜的双胞胎姐姐。姐妹自幼失散，拉娜被波赞鲁带走，成了暗之巫女。再见到妹妹时，她已站在魔族阵中。", "莉亚娜": "在萨尔拉斯长大的光之巫女。被帝国军追捕时得到海恩和艾尔文相助。后来她试图唤回失散的姐姐拉娜。若艾尔文投向帝国，莉亚娜也会为自己的信念与他分道扬镳。", "雪莉": "卡尔萨斯公主，常骑着天马离开王宫。她跟随艾尔文迎击帝国，故国被围时又赶回救援。守军将领基斯既是她的老师，也是最清楚她何时会偷偷溜走的人。", "巴尔加斯": "炎龙军团团长，打仗常冲在队伍最前面。奉命拦截光辉军时，妻子伊莉莎即将分娩。他没有接受部下让他先回家的好意。手游里，他的女儿艾米莉亚也拿起了盾牌。", "伊梅尔达": "冰龙军团团长，统率大批法师。她严惩战败的部下，也为自己留下退路。帝国局势恶化时，她曾考虑带着残兵回北方重整旗鼓。", "埃格贝尔特": "杰西卡的学生，主张趁黑暗势力尚未恢复就主动出击。离开老师后，他协助巴恩哈特建立雷卡尔特帝国，执掌黑龙魔导师团，并将魔剑纳入统一大陆的计划。", "海恩": "萨尔拉斯的魔法学徒。为了救莉亚娜，他跑去找艾尔文帮忙。《Der》里，即使艾尔文选择加入帝国，海恩仍会跟着他走。光辉线中他第一次拜师遭杰西卡婉拒，MD 版二代则有他在战后如愿拜师的结局。", "索尼娅": "洛加同母异父的妹妹。因为身上有魔族血统，她从小遭到人类排斥，后来投向波赞鲁。洛加在战场上找到她时，即使走到她身边劝说，也未必能让她回头。", "迪哈尔特": "受封为骑士当天，拉卡斯的浮空城遇袭。迪哈尔特带领幸存者投奔雷蒙德，集结复国军。等帝国元帅拿起魔剑，他也带着刚刚铸成的圣剑踏上了讨伐波赞鲁的路。", "蒂亚莉丝": "浮空城陷落后跟随迪哈尔特逃出的少女。她擅长攻击和治疗魔法，复国后仍随军讨伐魔族。手游中她骑着独角兽，能跟上冲在前面的骑兵。", "露娜": "军师托兰多的女儿。加入复国军后，她看出两路敌军合作得并不牢靠，建议迪哈尔特先拆散对方的同盟，再分别迎击。", "芙蕾雅": "巴拉尔公主，奉父王维达尔之命与旧识迪哈尔特交战。接连几道残酷的军令让她起疑，查到魔族的行踪后，她开始设法挽救父亲和王国。", "亚鲁特缪拉": "利古里亚元帅，率军攻陷拉卡斯浮空城。两国将要停战时，部下加艾鲁突然背叛，法娜为救他丧命。他拿起魔剑阿鲁哈萨托，成了新一任波赞鲁。", "法娜": "亚鲁特缪拉麾下的弓手，安娜的姐姐。妹妹被魔族掳走时，她曾向交战不久的迪哈尔特一行求助。后来加艾鲁发动突袭，法娜为保护元帅而死。", "路因": "雷蒙德的儿子，年少时便随迪哈尔特出征。父亲以西格哈特之名建立艾露斯利德，后来将灵魂寄于圣剑。路因继承王位，雷丁正是他的后人。", "杰利奥鲁&蕾拉": "迪哈尔特的剑术老师杰利奥鲁失踪后，以黑骑士的身份出现在敌阵。摆脱控制后，他救下恋人蕾拉，却只把自己的手链作为遗物交给她。手游将这对恋人编为一支部队。", "兰迪乌斯": "伊雷斯边境村庄长大的青年，身世与克里姆索人有关。义妹蕾伽尔被掳，他和利奇一路追查，卷入联邦与卡昆西斯的战争。手游里，年老的他隐居在世界树圣域。", "基扎洛夫": "雷根堡联邦元帅，利用两国战事搜寻古代魔导技术。他的实验室改造了多名俘虏。四代的战争接近尾声时，西格玛与拉姆达从那里逃了出来。", "安洁丽娜": "卡昆西斯双胞胎公主中的妹妹，喜欢骑乘飞龙。她与姐姐遭联邦军追击时遇见兰迪乌斯和利奇，后来几度率领飞兵出战。", "雪露法妮尔": "卡昆西斯双胞胎公主中的姐姐，擅长魔法。妹妹安洁丽娜常飞在队伍前面，她则要替王室应对联邦的攻势和国内的变局。", "蕾伽尔": "利奇的亲妹妹，兰迪乌斯的义妹。她的魔法天分引起基扎洛夫的注意。村庄遭袭后她被带走，两个哥哥从此踏上寻亲之路。", "兰芳特": "雷根堡联邦将领，曾与兰迪乌斯在战场相遇。察觉基扎洛夫在战争背后的图谋后，他开始与这位昔日的对手合作。", "维拉": "卡昆西斯提督，擅长调兵设伏。塞蕾娜苦守时，他让马匹扬起尘土，诱使敌人误以为援军已到，为守军争取了反攻的机会。", "西格玛": "从基扎洛夫的研究所醒来时，只记得自己的实验代号。他和拉姆达一同逃亡，逐渐找回维尔纳这个名字，也追查到双剑和赤月之间的联系。", "拉姆达": "本名玛丽安蒂尔，改造后失去记忆，能够听懂植物的声音。离开研究所后，她与西格玛同行。哥哥在港口叫出她的本名时，她还认不出他。", "欧米伽": "基扎洛夫制造的战斗改造人。他把同一座研究所出身的西格玛当成对手。即使两人都已离开实验室，他仍然执意要分出高下。", "克拉蕾特": "卡尔萨斯王女，雪莉的后人。她与西格玛一行结伴，擅长率飞兵越过障碍，直取敌阵后方。", "雷因法鲁斯": "来自赤月的克里姆索王族。为了挽救故乡，他来到伊雷斯寻找魔剑和太古文明留下的设施。重启这些设施的代价，却可能由地面上的人承担。", "阿雷斯": "青梅竹马的丽可丽丝被掳走后，阿雷斯拔出圣剑。《转生》的大陆早已被洪水分割成群岛，他要在光辉、帝国与暗黑势力之间选择盟友。", "丽可丽丝": "和阿雷斯一起长大的少女。她身上牵系着波赞鲁的转生，失散以后，两人再想回到过去的生活，得先面对各自的阵营。", "希尔达": "《转生》里统率帝国军的女元帅。她领兵在外，宰相弗洛朗蒂娅坐镇朝堂，两人并称「帝国双璧」。", "光之起源": "杰西卡在《转生》时代的姿态。她以白衣少女的面貌出现在阿雷斯面前，继续履行女神代行者的职责。", "席昂": "《千年纪 WS》的主人公之一。新帝国和共和国交战之际，古代魔族也开始活动。席昂和妮的旅程从这场混战中展开。", "妮": "与席昂同行的少女。她身上隐藏的力量引来各方关注，令两人的旅程卷入《千年纪》的诸国纷争。", "马修": "兰迪乌斯的后人。马修从故乡出发，和格尼尔、艾梅达一起寻找重铸圣剑的办法。途中他遇见了泽瑞达，那个一路想要封印的魔剑，从此有了一张熟悉的脸。", "泽瑞达": "魔剑阿鲁哈萨托的人形化身。和马修同行以后，她有了想要保护的人。可每当魔剑的力量失控，最先受威胁的也是身边的同伴。", "尤利娅": "圣剑兰古利萨的剑灵。她守护着双剑维持的秩序，而化身为少女的魔剑泽瑞达，也有了自己的愿望。", "艾梅达": "和马修、格尼尔一起长大的神官。她能听见圣剑的呼唤，也常在同伴出糗时抢先吐槽。到了战场上，替两人疗伤的还是她。", "格尼尔": "马修和艾梅达从小的玩伴。三人结伴出发时，他带上了盾。敌军一旦冲向队伍后排，最先迎上去的往往是格尼尔。", "艾米莉亚": "巴尔加斯与伊莉莎的女儿。二代里，炎龙将军临战前牵挂的那个孩子，到了手游里已经能举起圣盾、挥动战斧，替同伴挡下攻击。", "幼年杰西卡": "杰西卡再次转生后回到艾露萨利亚。身体退回童年，记忆却还在。眼前这个小女孩，曾经亲自教过几代人学习魔法。", "罗泽希尔": "伊雷斯的水晶女王，能借水晶净化魔法。战火重新烧到联邦时，她还得说服分散在各地的势力共同迎敌。", "树之贤者": "隐居于世界树圣域的老人，就是当年从边境村庄出走的兰迪乌斯。几十年过去，他仍在守护伊雷斯。", "阿尔法": "基扎洛夫早期制造的改造人之一。实验室用代号称呼他，在妹妹穆面前，他还有一个更在意的称呼，哥哥。", "穆": "能听见草木声音的少女。哥哥阿尔法一直惦记着她，穆也用自己的治愈能力照顾这位从实验室里走出来的家人。", "伊普西龙": "基扎洛夫制造的改造人，剑路难以捉摸。实验室的主人已经离去，他仍然执意完成基扎洛夫留下的计划。", "邪神库鲁加": "借基扎洛夫的肉身活动，藏在伊雷斯接连发生的变故背后。手游第二部中，马修一行终于要直面这位试图重塑世界秩序的邪神。", "维坦": "马修的另一面。面对同一道难题，维坦往往更愿意采取决绝的手段。唯独在保护泽瑞达这件事上，两人从未有过分歧。", "光影剑魄": "圣剑和魔剑共鸣、融合后的形态。过去只能由不同的人分别执掌的两股力量，在这里寄于同一副身躯。", "觉醒者": "沉睡于盖尔帕伊斯大陆深处，曾见过多个文明兴起又消亡。她所掌握的星辰魔力，可以追溯到这片大陆的太古时代。", "罗兰": "罪人王之子，从小被父亲幽禁在王宫里。奥兹古斯皇帝泰兰提尔攻破宫殿那天，罗兰体内的圣辉将他送进古代遗迹，唤醒普蕾茜亚后，他开始在托伊瓦尔追查王室与遗迹的旧事。", "普蕾茜亚": "沉睡在遗迹巨大琥珀里的失忆少女，被罗兰意外唤醒。她能令时间近乎静止或回溯，与罪人王有一段尚未解开的渊源。", "安德里奥": "跟在罗兰身边的护卫骑士。平时话不多，枪术利落，战局再乱也始终守在队伍前面。", "伊索尔德": "在托伊瓦尔名望极高的女将。她背负着古老的誓言，在帝国与各方势力的角力中，与宰相杰斯走向了不同的立场。", "泰兰提尔": "奥兹古斯帝国的开国皇帝，身负屠龙血脉与百年诅咒。他亲手攻破王宫斩杀罪人王，拉开了托伊瓦尔的战火。", "塔布莉丝": "塞布里克王子艾维斯的未婚妻，率领「艾姆索斯」追查托伊瓦尔遗迹背后的阴谋。", "初真泽瑞达": "摆脱毁灭诅咒后的泽瑞达。魔剑曾带来的威胁已经远去，她还记得自己与马修和伙伴们一起旅行的日子。", "艾什琳": "手游「雷光蛇影的鸣响」篇登场的英雄，与桑德雷萨一同加入新章。", "桑德雷萨": "与艾什琳在「雷光蛇影的鸣响」篇同期登场。雷光亮起时，蛇影会沿着她的攻击轨迹现身。", "冰渊凌御者": "另一个时空里的伊梅尔达。昔日的冰龙军团长驾驭冰渊之力，骑上战马，以手游首位典藏英雄的身份登场。", "辉耀圣召使": "初代克丽丝的典藏形态。昔日跟着雷丁远征的见习僧侣，如今以圣召使的身份借用女神的力量。", "炎龙破灭者": "巴尔加斯的典藏形态。炎龙军团的将军换上炎龙战甲，依然习惯站在部下前面迎敌。", "秘法全知者": "手游典藏英雄，兼修「缔造」与「全视」两种秘法。", "男主角（无名者）": "遗忘之海夺走了他近三年的记忆。他带着尚未觉醒的破邪之剑，与妹妹伊塔沿海岸寻找失落的往事。", "伊塔": "无名者的妹妹。她一直在独自调查遗忘之海，也掌握着哥哥已经忘记的线索。两人在微光灯塔继续追查失忆的缘由。", "格列哈特（迪哈尔特）": "被遗忘之海夺去真名的迪哈尔特。三代玩家熟悉的红围巾还在，这次他以格列哈特的名字和无名者同行。", "艾尔文（剑之海·记忆英灵）": "昔日的流浪剑士以记忆英灵的身份沉睡在古代遗迹里。无名者探索遗迹时，可以通过共鸣唤醒他。", "克丽丝（剑之海版）": "随雷丁远征的克丽丝在《剑之海》里化作记忆英灵。玩家沿途探索古代遗迹时，有机会与她重逢。", "雪莉（剑之海版）": "卡尔萨斯的飞马公主在《剑之海》重新登场。新版立绘调整了她的神态和身体朝向，披风顺着飞行的方向扬起。", "希崔丝": "《剑之海》新登场的角色。公开的设计稿里可以看到她的服饰细节，以及新版立绘对姿态和轮廓的调整。"};
for(const row of db.chars){if(Object.hasOwn(edited36,row[0]))row[6]=edited36[row[0]]}
function personDetail(name){
  const row=findChar(name);
  if(!row){
    const graphNode = graph.nodes.find(x=>x.name===name || x.name.includes(name));
    showDetail(name, graphNode ? p(graphNode.desc)+refs(9) : p('暂无人物小传。')+refs(2));
    return;
  }
  const sup = db.supplement[row[0]];
  const rels=new Map();
  for(const rel of [row[7],sup?.[1]].filter(Boolean).join('；').split(/[；;]/)){
   const who=rel.split(/[（(]/)[0].trim();
   if(who&&!rels.has(who))rels.set(who,rel.trim())
  }
  const relation=Array.from(rels.values()).join('；');
  const pieces = relation.split(/[；;]/).map(x=>x.trim()).filter(Boolean);
  const related = [...new Set(pieces.map(s=>s.replace(/[（(].*$/,'').trim()).filter(n=>n && findChar(n) && n!==row[0]))];
  const key=portraitKey15(row[0]);
  const bio=stamp(row[2]+' · '+row[3])+kv([['英文名',row[1]],['阵营',row[4]],['人物速写',row[5]],['人物关系',relation]])+p(edited36[row[0]]||row[6]);
  const sheet=images[key]?'<div class="portrait-sheet">'+plate(key,false)+'<div>'+bio+'</div></div>':bio;
  const alternate=activeView!=='characters'&&images['classic:'+row[0]] ? '<div class="section"><h4>漆原智志经典人设</h4><div class="portrait-alt">'+plate('classic:'+row[0])+'</div></div>':'';
  const gateEp=findGate50(row[0]);
  const gateBox=gateEp?'<div class="theater50-inline"><button type="button" class="theater50-btn" id="openGate50">▶ 观看《命运之扉》纯剧情（'+gateEp[3]+'）</button> <a href="'+biliPage50(gateCinema50.bvid,gateEp[0])+'" target="_blank" rel="noopener" style="margin-left:10px;font-size:13px;color:#8b5e1a">去 B 站打开 ↗</a><div id="gateSlot50"></div></div>':'';
  showDetail(row[0],sheet+gateBox+alternate+
    (related.length?'<div class="choices subhead">'+related.map(n=>button(n,'person',n)).join('')+'</div>':''));
  if(gateEp){const btn=$('#openGate50');if(btn)btn.onclick=()=>{deck.pause();btn.remove();$('#gateSlot50').innerHTML='<div class="theater50-stage"><iframe src="'+biliSrc50(gateCinema50.aid,gateCinema50.bvid,gateEp[1],gateEp[0])+'" scrolling="no" frameborder="0" allowfullscreen="true" sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts allow-popups"></iframe></div>';};}
}
let dotMode=true;const movedNodes=new Map();
function plotGraph(){
  document.getElementById('sheet18')?.remove();
  const main = graphMode==='main';
  const group = graph.extra[graphMode];
  const initialNodes = main ? graph.nodes : group.nodes.map(x=>({id:x.id,name:x.id,sub:x.sub,x:x.x-38,y:x.y,w:105}));
  const compact=main&&!!(graphType||graphThread);
  const layoutKey=[graphMode,graphType,graphThread].join(':')+':';
  const host=$('#graph-mount');
  const avail=host.clientWidth||Math.round(innerWidth*.92);
  let nodes=initialNodes.map(n=>({...n,x:main?n.x-110:n.x+24}));

  const edgeList = main ? graph.edges : group.edges.map(([from,to,label])=>({from,to,label,type:'ally'}));
  const allowed=main&&graphThread?new Set(graph.presets[graphThread].nodes):null;
  const edges=edgeList.filter(x=>(!main||!graphType||x.type===graphType)&&(!allowed||allowed.has(x.from)&&allowed.has(x.to)));
  const keep=new Set(edges.flatMap(t=>[t.from,t.to]));
  let width=main?col37-104:920,height=graphY(main?1288:Math.max(...nodes.map(x=>x.y))+70);
  if(compact){
    nodes=nodes.filter(n=>allowed&&!graphType?allowed.has(n.id):keep.has(n.id));
    width=Math.max(302,avail-4);
    const cols=Math.max(2,Math.min(6,Math.floor(width/156)));
    const lines=[];
    const seen=new Set();
    for(const node of nodes){
      if(seen.has(node.id))continue;
      const queue=[node.id],part=[];
      while(queue.length){
        const v=queue.shift();if(seen.has(v))continue;
        seen.add(v);part.push(v);
        for(const edge of edges){if(edge.from===v)queue.push(edge.to);if(edge.to===v)queue.push(edge.from)}
      }
      if(graphType==='mentor'||graphThread==='magic32'){
          const teacher=part.find(id=>edges.some(x=>x.from===id));
          lines.push([teacher]);const students=part.filter(id=>id!==teacher);while(students.length)lines.push(students.splice(0,cols));
        }else while(part.length)lines.push(part.splice(0,cols));
    }
    lines.forEach((line,r)=>line.forEach((id,c)=>{
      const n=nodes.find(t=>t.id===id);if(!n)return;
      n.w=Math.min(138,width/cols-8);n.x=width/2+(c-(line.length-1)/2)*Math.min(205,width/cols)-n.w/2;n.y=30+r*94;
    }));
    height=Math.max(155,lines.length*118+25);
    if(graphType==='mentor'&&!graphThread&&width>=820){
      const xy={jessica:[.30,28],egbert:[.11,132],lester:[.30,132],hein:[.49,132],keith:[.68,28],cherie:[.68,132],aaron:[.88,28],scott:[.88,132]};
      for(const node of nodes){const pos=xy[node.id];if(!pos)continue;node.x=width*pos[0]-node.w/2;node.y=pos[1]}
      height=265;
    }
  }
  for(const n of nodes){
    const pos=movedNodes.get(layoutKey+n.id);
    if(pos){n.x=Math.min(pos.x,width-n.w);n.y=Math.min(pos.y,(height-graphNodeHeight)/1.25)}
  }
  host.classList.toggle('filtered17',compact);
  $('#graph-controls .graph-key').hidden=!!compact;
  if(!nodes.length){host.innerHTML='<p class="empty">这条线索中没有这种关系。<button id="reset17">查看全部关系</button></p>';$('#reset17').onclick=()=>{graphType='';renderGraph()};$('#graph-notes').innerHTML='';return}

  const byId = new Map(nodes.map(n=>[n.id,n]));
  const focused = new Set();
  if(graphSelected){
    focused.add(graphSelected);
    edges.forEach(x=>{
      if(x.from===graphSelected) focused.add(x.to);
      if(x.to===graphSelected) focused.add(x.from);
    });
  } else if(graphThread && main) {
    graph.presets[graphThread].nodes.forEach(id=>focused.add(id));
  } else if(graphType && main) {
    edges.forEach(x=>{focused.add(x.from);focused.add(x.to);});
  }
  const element = $('#graph-mount');
  const old = element.querySelector('.graph-frame');
  const previous = old&&old.dataset.layout===layoutKey ? [old.scrollLeft,old.scrollTop] : [0,0];
  element.innerHTML = '<div class="graph-frame" tabindex="0" aria-label="拖动头像调整位置，拖动空白处平移，点击查看人物关系"><div class="graph-stage" style="width:'+width+'px;height:'+height+'px"><canvas aria-hidden="true" width="'+width+'" height="'+height+'"></canvas>'+nodes.map(n=>graphNodeButton(n,focused.size&&!focused.has(n.id))).join('')+'</div></div>';
  const ctx = element.querySelector('canvas').getContext('2d');
  function drawEdges(){
  ctx.clearRect(0,0,width,height);
  ctx.globalAlpha=1;ctx.lineWidth=1;ctx.setLineDash([]);
  if(main&&!compact){
    for(const [i,band] of graph.bands.entries()){
      const dark=document.documentElement.id==='royal';ctx.fillStyle=dark?(i%2?'#141c2b':'#192335'):(i%2?'#f4f0e4':'#eeefe6');
      ctx.fillRect(0,graphY(band.y),width,graphY(band.h));
      ctx.font='600 13px sans-serif';ctx.fillStyle=dark?'#c6cfdf':'#46564c';
      ctx.save();ctx.font='11px sans-serif';[...band.name].forEach((c,j)=>ctx.fillText(c,5,graphY(band.y)+15+j*14));ctx.restore();
    }
    for(const col of graph.cols){
      ctx.strokeStyle=document.documentElement.id==='royal'?'#39475e':'#d4d2c3';
      ctx.beginPath();ctx.moveTo(col.x-110,0);ctx.lineTo(col.x-110,height);ctx.stroke();
      ctx.fillStyle=document.documentElement.id==='royal'?'#edd7a6':'#5b5140';ctx.font='600 11px sans-serif';
      
    }
  }
  for(const x of edges){
    const a=byId.get(x.from), b=byId.get(x.to);
    if(!a || !b) continue;
    const bright = !focused.size || focused.has(a.id)&&focused.has(b.id);
    ctx.strokeStyle=edgeTypes[x.type]?.[1] || edgeTypes.ally[1];
    ctx.globalAlpha=bright?.80:.16;
    ctx.lineWidth=bright?1.8:1;
    ctx.setLineDash(x.type==='title'?[4,4]:[]);
    const start=[a.x+a.w/2,graphY(a.y)+graphNodeHeight/2], end=[b.x+b.w/2,graphY(b.y)+graphNodeHeight/2];
    const mid=(start[0]+end[0])/2;
    if(compact&&start[1]===end[1]&&Math.abs(end[0]-start[0])>240){
      ctx.beginPath();ctx.moveTo(...start);ctx.bezierCurveTo(start[0],start[1]-78,end[0],end[1]-78,...end);ctx.stroke();continue
    }
    ctx.beginPath();ctx.moveTo(...start);
    ctx.bezierCurveTo(mid,start[1],mid,end[1],...end);
    ctx.stroke();
  }
  }
  element.querySelector('canvas').refreshTheme=drawEdges;drawEdges();
  const stage=element.querySelector('.graph-stage');

  const frame=element.querySelector('.graph-frame');
  stage.style.zoom=scale37;
  if(main&&!compact)stage.insertAdjacentHTML('afterbegin','<div class="era37">'+graph.cols.map(c=>'<span style="left:'+(c.x-110)+'px;width:'+c.w+'px">'+e(c.label)+'</span>').join('')+'</div>');
  stage.ondragstart=()=>false;
  let drag,raf,blockClick=false;
  stage.addEventListener('click',ev=>{
    if(blockClick&&ev.detail){ev.preventDefault();ev.stopImmediatePropagation();blockClick=false}
    else if(!ev.target.closest('[data-node]'))document.querySelector('#sheet18 header button')?.click();
  },true);
  stage.onpointerdown=ev=>{
    if(drag||!ev.isPrimary||ev.button!==0)return;
    blockClick=false;
    const btn=ev.target.closest('[data-node]'),n=btn&&byId.get(btn.dataset.node);
    drag={id:ev.pointerId,btn,n,sx:ev.clientX,sy:ev.clientY,x:n?n.x:frame.scrollLeft,y:n?graphY(n.y):frame.scrollTop,ratio:stage.getBoundingClientRect().width/width};
    (btn||stage).setPointerCapture(ev.pointerId);
  };
  stage.onpointermove=ev=>{
    if(!drag||drag.id!==ev.pointerId)return;
    const {btn,n,x,y,sx,sy,ratio}=drag,dx=ev.clientX-sx,dy=ev.clientY-sy;
    if(!blockClick&&Math.hypot(dx,dy)<4)return;
    blockClick=true;
    stage.classList.add('moving37');
    if(!btn){frame.scrollLeft=x-dx;frame.scrollTop=y-dy;return}
    btn.classList.add('raised37');
    n.x=Math.max(0,Math.min(width-n.w,x+dx/ratio));
    n.y=Math.max(main&&!compact?40:0,Math.min(height-graphNodeHeight,y+dy/ratio))/1.25;
    btn.style.left=n.x+'px';btn.style.top=graphY(n.y)+'px';
    movedNodes.set(layoutKey+n.id,{x:n.x,y:n.y});
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;drawEdges()});
  };
  stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=ev=>{
    if(drag?.id!==ev.pointerId)return;
    drag.btn?.classList.remove('raised37');stage.classList.remove('moving37');drag=null;
    
  };
  frame.dataset.layout=layoutKey;frame.scrollLeft=previous[0];frame.scrollTop=previous[1];
  const selected=byId.get(graphSelected);
  if(selected){
    const connected = edges.filter(x=>x.from===selected.id || x.to===selected.id);
    const portraits=graphPortraitKeys(selected);
    $('#graph-notes').innerHTML='';
    const faces=portraits.map(k=>head18(k,selected.name)).join('');
    sheet18(selected.era||'人物谱系',selected.name,(faces?'<div class="faces18">'+faces+'</div>':'')+p(selected.desc||selected.sub)+'<div class="ties18">'+connected.map(x=>{const id=x.from===selected.id?x.to:x.from;const other=byId.get(id);const avatar=graphPortraitKeys(other)[0];return '<button data-node="'+e(id)+'">'+(avatar?head18(avatar,other.name):'')+'<span>'+e(other.name)+'<small>'+e(x.label)+'</small></span></button>'}).join('')+'</div>'+(findChar(selected.name)?button('人物档案','person',selected.name):''));
  } else $('#graph-notes').innerHTML=compact&&graphType==='mentor'?'<div class="mentor17">'+edges.map(t=>'<span>'+e(byId.get(t.from).name)+'　→　'+e(byId.get(t.to).name)+'<small>'+e(t.label)+'</small></span>').join('')+'</div>':main&&graphThread?p(graph.presets[graphThread].desc):main?'':p(group.caption);
}
let size17;
window.addEventListener('resize',()=>{clearTimeout(size17);size17=setTimeout(()=>{if(activeView==='characters'&&$('#graph-mount')?.clientWidth&&(graphType||graphThread))plotGraph()},150)});
function renderGraph(){
  const main = graphMode==='main';
  $('#graph-controls').innerHTML = '<div class="toolbar">'+select('graph-mode','图谱',[['main','跨代总图'],...Object.entries(extraGraphs)],graphMode)+
    (main ? select('graph-type','关系类型',[['','全部关系'],...Object.entries(edgeTypes).map(([k,[v]])=>[k,v])],graphType)+
      select('graph-thread','专题线索',[['','全部线索'],...Object.entries(graphPresets)],graphThread) : '')+'</div>'+
    '<div class="graph-key"><span><i class="node-key" aria-hidden="true"></i>重点人物 · 历代主角与关键人物</span>'+
    (main ? values(edgeTypes).map(([name,color])=>'<span><i class="line-key" style="--key:'+color+'"></i>'+e(name)+'</span>').join('') : '')+'</div>';
  const shape=document.createElement('button');
  const toggleShape=()=>{ $('#graph-mount').classList.toggle('dots',dotMode);tool18(shape,dotMode?'grid':'dots',dotMode?'卡片图':'点状图');};
  shape.onclick=()=>{dotMode=!dotMode;toggleShape();};
  const tools=document.createElement('div');tools.className='tools19';
  const toolbar=$('#graph-controls .toolbar');
  toolbar.querySelectorAll('label').forEach((l,i)=>{const name=l.firstChild.textContent;l.firstChild.remove();l.title=name;l.querySelector('select').setAttribute('aria-label',name);l.insertAdjacentHTML('afterbegin',icon18(['dots','swap','menu'][i]))});
  toolbar.append(tools);toggleShape();tools.append(shape);
  const reset=document.createElement('button');tool18(reset,'reset','复位节点');reset.onclick=()=>{scale37=1;graphSelected='';document.querySelector('.graph-frame')?.scrollTo(0,0);for(const k of movedNodes.keys())if(k.startsWith(graphMode+':'))movedNodes.delete(k);renderGraph()};
  tools.append(reset);
  const zoom37=document.createElement('div');zoom37.className='zoom37';
  tools.before(zoom37);
  for(const [step,text,title] of [[-1,'−','缩小'],[0,Math.round(scale37*100)+'%','适应宽度或恢复原始比例'],[1,'+','放大']]){
    const control=document.createElement('button');control.textContent=text;control.title=title;control.setAttribute('aria-label',title);
    zoom37.append(control);
    control.onclick=()=>{
      const f=$('.graph-frame'),s=$('.graph-stage');if(!f)return;
      const old=scale37;
      scale37=step?Math.max(.25,Math.min(1.8,Math.round((old+.1*step)*10)/10)):old===1?Math.max(.25,Math.min(1,(f.clientWidth-2)/s.offsetWidth)):1;
      const x=(f.scrollLeft+f.clientWidth/2)/old,y=(f.scrollTop+f.clientHeight/2)/old;
      s.style.zoom=scale37;f.scrollLeft=step?x*scale37-f.clientWidth/2:0;f.scrollTop=step?y*scale37-f.clientHeight/2:0;
      zoom37.children[1].textContent=Math.round(scale37*100)+'%';
    };
  }
  if(main){const clear=document.createElement('button');tool18(clear,'clear','清除筛选');clear.onclick=()=>{graphType=graphThread=graphSelected='';renderGraph()};reset.after(clear)}
  plotGraph();
}
let mechanic = 'md';
const mechNames = [['md','MD Ⅰ–Ⅱ'],['ss3','土星 Ⅲ'],['ss45','Ⅳ–Ⅴ'],['mobile','手游'],['sea','剑之海']];
let tacticMode = 'gen2';
let terrain = 'plain';
let attacker = '';
let defender = '';
let caseMode='bridge';
let caseChanged=false;
let dualChanged=false;
const terrainNotes = {
  plain:'平原：适合观察兵种基础关系与机动差异。',
  forest:'森林：地形影响移动与防御，骑兵通常更容易受限。',
  water:'水域：不同单位通行方式不同。水兵与飞兵的表现须按具体作品判断。',
  wall:'墙垣：可以形成掩护或阻隔。《剑之海》另有可主动破坏的地形。',
};
const quizAnswers = [];
function renderTactics(){
  $('#tactics').innerHTML=head('军团的演变','')+Object.keys(shots11).map(i=>spread11(i)).join('')+section('女神问答','<div id="quiz"></div>');
 updateQuiz();
}
function updateMechanic(){
  const m=db.mechanisms[mechanic];
  $('#mechanics').innerHTML = choices(mechNames,'mechanic',mechanic,'军团机制阶段')+card(stamp(m.badge)+p(m.desc)+plates(({md:['p3','p5'],ss3:['p7'],ss45:['p8','p9'],mobile:['p15'],sea:['sea-shot-2','sea-shot-3','sea-shot-4']})[mechanic])+refs(3,4,6,7)+(mechanic==='sea'?links('sea'):''));
}
function updateSandbox(){
  const stage=db.tactics[tacticMode];
  const nodes=stage.nodes;
  attacker=nodes.some(x=>x.id===attacker)?attacker:nodes[0].id;
  defender=nodes.some(x=>x.id===defender)?defender:nodes[1].id;
  $('#sandbox').innerHTML = choices([['gen1','初代 MD'],['gen2','经典后续规则'],['mob','手游规则']],'tactic-mode',tacticMode,'规则版本')+
    '<div class="split">'+card(h(stage.title)+p(stage.desc)+kv([['克制示意',stage.edges.map(x=>x.text).join(' → ')]])+detail('各兵种说明',kv(nodes.map(x=>[x.label,x.detail])))+refs(4,6))+
    card(h('对阵推演')+'<div class="toolbar">'+select('attacker','进攻方',nodes.map(x=>[x.id,x.label]),attacker)+select('defender','防守方',nodes.map(x=>[x.id,x.label]),defender)+
    select('terrain','地形',[['plain','平原'],['forest','森林'],['water','水域'],['wall','墙垣']],terrain)+'</div><div id="battle-result" aria-live="polite"></div>')+'</div>'+
    badgeNotice('这是合集规则的简化演示。兵种与地形按各作品版本读取，Tercio 只作为资料的战术类比。');
  updateSandboxResult();
}
function updateSandboxResult(){
  const stage=db.tactics[tacticMode];
  const a=stage.nodes.findIndex(x=>x.id===attacker), b=stage.nodes.findIndex(x=>x.id===defender);
  const forward = stage.edges.some(x=>x.from===a && x.to===b);
  const reverse = stage.edges.some(x=>x.from===b && x.to===a);
  const verdict = forward && reverse ? '存在双向相克示意' : forward ? '进攻方具备基础兵种优势' : reverse ? '防守方具备基础兵种优势' : '所选规则图未列出这对兵种的直接克制';
  $('#battle-result').innerHTML = '<strong>'+e(verdict)+'</strong>'+p(terrainNotes[terrain]);
}
function updateBattlefield(){
  const bridge = caseMode==='bridge';
  const layout = Array.from({length:28},(_,i)=>{
    let css='',label='';
    if(bridge && i%7===3) css='river';
    if(!bridge && i%7===3) css='wall';
    if(i===10){css=caseChanged?(bridge?'river':'rubble'):(bridge?'bridge':'wall');label=caseChanged?(bridge?'断桥':'缺口'):(bridge?'石桥':'城墙');}
    if(i===8){css='unit';label=dualChanged?'副将':'主将';}
    if(i===12){css='enemy';label='敌军';}
    return '<span class="cell '+css+'">'+e(label)+'</span>';
  }).join('');
  $('#battlefield').innerHTML = choices([['bridge','截断石桥'],['wall','破坏城墙']],'case-mode',caseMode,'场景')+
    '<div class="split">'+card('<div class="case-map" role="img" aria-label="'+e((bridge?'石桥':'城墙')+(caseChanged?'，已改变地形':'，地形完好'))+'">'+layout+'</div>'+
    '<div class="choices">'+button(caseChanged?'复原地形':bridge?'斩断石桥':'轰开缺口','case-change','toggle')+button('交换主／副将','case-dual','toggle',dualChanged)+'</div>')+
    card(h('战场状态')+'<div aria-live="polite">'+p(caseChanged ? bridge?'石桥断开，过河路线被切断。':'城墙出现缺口，单位获得新的推进路线。' : bridge?'石桥连通两岸。':'城墙阻断正面通路。')+
    p(dualChanged?'当前由副将上前。主／副将位变化可影响技能和战术定位。':'当前由主将带队，另一名将领可在战中替换。')+'</div>'+links('sea','motion'))+'</div>';
}
function updateQuiz(){
  const index=quizAnswers.length;
  if(index<db.quiz.length){
    const item=db.quiz[index];
    $('#quiz').innerHTML = card(stamp('第 '+(index+1)+' / '+db.quiz.length+' 题')+h(item.q.replace(/^第[一二三四]问 · /,''))+
      '<div class="choices">'+item.opts.map((x,i)=>button(x.text,'answer',i)).join('')+'</div>'+
      (index?button('上一题','quiz-back','back'):''));
    return;
  }
  const totals = new Map();
  quizAnswers.forEach(x=>totals.set(x,(totals.get(x)||0)+1));
  const high=Math.max(...totals.values());
  const results=[...totals].filter(([,n])=>n===high).map(([key])=>db.quizResults[key]);
  $('#quiz').innerHTML = grid(results.map(r=>card(stamp(r.badge)+h(r.title)+p(r.desc)+p(r.stat))).join(''))+
    '<div class="choices subhead">'+button('重做问答','quiz-reset','reset')+'</div>'+refs(6);
}
const systems = [
  ['经典回看','时空裂缝浓缩历代关卡。随版本更新，支线模块扩展至《转生》《千年纪》等作品。'],
  ['养成与保值','3C 觉醒、SP 重铸、专属装备和铸纹延长部分老英雄的使用周期。'],
  ['策略生态','巅峰竞技场提供选禁博弈。高难 PVE、挑战副本和门扉叙事维持不同类型的长期内容。'],
  ['发行与经营','国服上线后扩展至多个区服。抽卡、皮肤及联动承担商业化，版本与活动口径以所在区服公告为准。']
];
let crossType='';
let crossQuery='';
function renderMobile(){
  const m=db.mobile;
  const records=[
    ['2018.08',m[0].ver,'国服 iOS 于 8 月 2 日开放，安卓于 8 月 16 日开放。“时空裂缝”让玩家重温经典作品关卡。','艾路萨莉亚 · 铸剑者军团',['mobile','mobileRights']],
    ['2019',m[1].ver,m[1].summary,m[1].stage,['news']],
    ['2021',m[2].ver,m[2].summary,m[2].stage,['news']],
    ['2022',m[3].ver,m[3].summary,m[3].stage,['news']],
    ['2023–24','Ver 5.0–6.0',m[4].summary,m[4].stage,['news']],
    ['2024.06','《千年纪 WS》时空裂缝开放','6 月 13 日开放「天命降临」。席昂与缇雅娜进入国服手游。','时空裂缝',['ws']],
    ['2025.05','客户端升级','5 月 22 日官方发布客户端升级。资料记为 32 位转 64 位；此处以官方指引支持的升级节点为准。','客户端',['client']],
    ['2025.08','七周年阶段','资料使用 Ver 7.0 概括此阶段。WS 裂缝此前已在 2024 年开放。','周年运营',['ws','news']],
    ['2026.01','《千年纪 DC》命运重铸','1 月 1 日国服更新开启该剧情线，达奇与琳登场；同年 9 月公告记录续篇。','时空彼端',['dc','dcNext']],
    ['2026.08','八周年阶段','8 月 6 日更新开启八周年庆典前瞻。资料以 Ver 8.0 概括此阶段。','周年运营',['anniv']],
    ['2026.12','Ver 8.8.0 · 《零之轨迹》联动','国服 12 月 3 日更新。联动角色包括罗伊德、缇欧与莉夏。','轨迹联动',['mobile','trails','falcom']]
  ];
  $('#mobile').innerHTML = head('手游与新作','对照 2018 年上线的手游和《剑之海》。')+
    section('手游版本与主线','<div class="timeline">'+records.map(([date,title,copy,stage,ids])=>
      timeRow(date,title,copy,kv([['舞台／模块',stage]])+links(...ids))).join('')+'</div>' +
      detail('手游剧情',db.mobileStory.slice(0,4).map(x=>kv([[x.title,x.detail]])).join('')+refs(5))+refs(3,5,6))+
    section('手游画面',plates(['p15','mobile-dc','mobile-ws','mobile-captain','mobile-trails'],true))+
    section('长线运营机制',grid(systems.map(([t,b])=>card(h(t)+p(b))).join(''))+refs(3,4,5,6,7))+
    section('跨界联动档案','<p class="lead">收录 22 条联动。轨迹子系列分列，复刻场次不重复计数。</p>'+
      '<div class="toolbar"><label class="grow">联动作品或角色<input id="collab-query" type="search" placeholder="如 空之轨迹、艾丝蒂尔"></label>'+
      select('collab-type','联动筛选',[['','全部'],['game','游戏'],['anime','动画／漫画'],['trails','轨迹系列']])+'</div>'+
      '<div id="collab-results"></div>'+refs(4,5,6,7))+
    section('《梦战：剑之海》',card(stamp('官方预约 · Steam 发售日待公布','official')+kv([
      ['2026.05.25','移动与客户端获批，国新出审〔2026〕1173 号。'],
      ['2026.07.16','公开概念先导片并开启预约，由 BlackJack Studio 开发。'],
      ['2026.07.22','开发团队放出实机并公布首测招募信息。'],
      ['2026.08.20','安卓与 PC 启动限量、删档、不计费的启程首测。'],
      ['首测后','官方陆续发布角色立绘、玩法与测试反馈的开发进度。'],
      ['已公开机制','双将同队、混编两类兵种、主副将切换、自由探索。'],
      ['公开故事','无名者与伊塔在迷雾中追索记忆。经典角色以新面貌登场。配乐由西木康智领衔。']
    ])+plates(seaGallery)+links('license','reveal','test','sea','dev','steam')+'<a href="#tactics">了解双将与动态地形示意 →</a>'));
  updateCollabs();
  $('#mobile').insertAdjacentHTML('beforeend',detail('《剑之海》官方商店主视觉','<figure class="hero-figure"><img src="assets/media/img_5ea632384c.webp" alt="《梦战：剑之海》官方商店公开画面"><figcaption><a href="https://store.steampowered.com/app/4808030/Langrisser_Sea_of_Sword/" target="_blank" rel="noopener">《梦战：剑之海》公开画面 · Steam</a></figcaption></figure>'));
}
function updateCollabs(){
  const query=crossQuery.trim().toLowerCase();
  const rows=db.collab.filter(x=>(!crossType || (crossType==='trails'?x.isTrails:x.type===crossType)) &&
    [x.ip,x.chars,x.note].join(' ').toLowerCase().includes(query));
  $('#collab-results').innerHTML = '<p class="result-count" aria-live="polite">'+rows.length+' 条联动</p>'+
    (rows.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">作品</th><th scope="col">收录角色</th><th scope="col">联动故事</th></tr></thead><tbody>'+
      rows.map(x=>'<tr><td><strong>'+e(x.ip)+'</strong></td><td>'+e(x.chars)+'</td><td>'+e(x.note)+(x.id===22?' '+link('trails','官方公告'): x.ip.includes('上尉密令')?' '+link('captain','国服公告')+' '+link('captainHK','港澳台公告'):'')+'</td></tr>').join('')+
      '</tbody></table></div>':'<p class="empty">没有匹配联动。</p>');
}
const checkLabels = [
  '复杂数值与隐藏机制交给攻略内容，短视频优先展示能看懂的战术变化。',
  '美术介绍突出手绘线条、场景工艺与棋盘辨识度。',
  '定位回到军团战棋和《Der》的阵营分歧。',
  '面向新玩家，用具体战术抉择和故事冲突交代入坑理由。',
  '重要宣发节点同时展示经典玩法的延续和新一代的探索方式。',
  '联动审核应考察美术风格、受众重合和角色改编空间。',
];
const audiences = [
  ['all','全盘统筹','先展示探索和双将编队，再用军团战棋、经典人物和音乐说明系列传承。'],
  ['og','系列老玩家','从主将与佣兵、阵营抉择、经典人物与音乐切入。'],
  ['new','新玩家','用一次可见的战术翻盘开场，再介绍换将、地形和探索。']
];
function chooseBrand10(el){
 document.querySelectorAll('.brand-jump button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.brandJump===el.id))
}
function renderStrategy(){
const page=$('#strategy');
page.innerHTML=`<div class="house36">
<header id="brand-house" class="brand-section crown36"><div><small>品牌精髓　 /　 BRAND ESSENCE</small>
<h2>剑锋所指，<br>唯忠于你的抉择</h2>
<p>神明定下秩序，霸主划定疆界；而在这片战场上，决定胜负与立场的，始终是执剑之人自己的意志。</p></div>
${renderImage('figure17:艾尔文','艾尔文')}</header>
<section class="line36 brand-pos50"><div><small>核心定位　 /　 BRAND POSITIONING</small><h3>将领带兵的硬派浪漫军团战棋</h3>
<p>比起侧重单兵养成的小队战棋，或冷峻沉重的政治群像剧，《梦幻模拟战》走出了一条不同的路：<strong>主将带佣兵正面对冲的军团战棋</strong>，加上<strong>允许玩家自己选边的骑士故事</strong>。</p>
<p>从主机五部曲到手游，玩家面对的始终是两件事：怎么调动手里的兵，以及愿意站在哪一边。《剑之海》的大地图探索与双将切换，把这两件事带到了新的舞台上。</p></div>
<figure class="brand-art50">${photoButton('series2')}<figcaption>《梦幻模拟战 Ⅱ》经典视觉 · 漆原智志</figcaption></figure></section>
<section class="pill36" id="motifs31">
<article>${picture28('p5','二代战场')}<small>策略骨架　 /　 军团指挥</small><h4>主将带兵的军团博弈</h4><p><strong>指挥官与佣兵的双层编制</strong>决定了战场的尺度。步、枪、骑循环克制，地形修正和指挥范围又会改变局部优势。一队枪兵要不要离开主将去抢桥，取决于它能在桥头独自撑多久。</p><p>多阶树状转职决定将领未来能带的兵、能学的魔法。魔导石让老将有机会重走其他职业路线，把战前培养带进下一场交锋。</p></article>
<article>${picture28('p6','Der Langrisser')}<small>叙事格局　 /　 立场与宿命</small><h4>双剑宿命与多线抉择</h4><p>圣剑与魔剑彼此牵制。骑士与魔法的世界逐渐揭开远古文明、双月与魔导科技的历史。<strong>凡人能否挣脱神明安排的宿命</strong>，也成了艾尔文必须亲自面对的问题。</p><p>《Der》的光辉、帝国、暗黑与独立路线，让同一个人既能与你并肩，也能成为你的敌人。利昂始终效忠皇帝，骑士的浪漫与悲剧都在这份忠诚里。</p></article>
<article>${picture28('classic-key-0','经典角色原画')}<small>感官与文化　 /　 社群暗号</small><h4>九十年代硬派美学与冷幽默</h4><p>漆原智志笔下，明亮的金属高光勾出宽阔肩甲，成熟唯美的线条留给人物的脸。岩垂德行用<strong>摇滚节奏与交响旋律</strong>，让人一听前奏就想起骑兵出阵。</p><p>女神问答让开局像一场宣誓。等阿顿和萨姆逊顶替了标题里的罗马数字，严肃的骑士史诗又容得下一场肌肉喜剧。</p></article>
</section>
<section class="line36" id="studio31"><small>双重价值　 /　 BENEFITS</small><h3>玩法与情感价值</h3><div class="brand-split50">
<article><figure class="brand-plate50">${photoButton('sea-shot-2')}<figcaption>军团交锋与地形博弈</figcaption></figure><h4>策略价值</h4><p><strong>看得懂规则，算得出险胜。</strong>兵种、距离、地形与指挥加成允许玩家反复推演，以弱胜强。手游把英雄和士兵收进同一格，双方满编交锋时仍有 22 个单位参与实时演算。</p><p>长线养成保留转职和练兵的取舍；进入巅峰竞技场，双方的较量从禁用与选将便已开始。</p></article>
<article><figure class="brand-duo50"><div>${photoButton('classic:艾尔文')}${photoButton('classic:利昂')}</div><figcaption>光辉与帝国的分叉口 · 漆原智志经典原画</figcaption></figure><h4>情感价值</h4><p><strong>握在自己手里的命运分叉口。</strong>你可以认同对手的理想，也必须承担与旧友拔剑相向的代价。看清代价之后，依然自己做决定——这是《Der》当年最打动人的一点。</p><p>对老玩家而言，一段摇滚铜管的前奏、一次「女神问答」或一句「刷兄贵」，就是跨越三十年的接头暗号。</p></article></div></section>
<section class="line36 identity36"><small>品牌个性与标志性资产　 /　 PERSONALITY &amp; DBAs</small><h3>硬派 · 浪漫 · 宏大 · 冷幽默</h3>
<div class="brand-dba50">
<figure>${photoButton('classic:巴恩哈特')}<figcaption><b>硬派 Hardcore</b><span>宽肩重铠与帝国阵列</span></figcaption></figure>
<figure>${photoButton('series1')}<figcaption><b>浪漫 Romantic</b><span>圣剑誓言与骑士羁绊</span></figcaption></figure>
<figure>${photoButton('series3')}<figcaption><b>宏大 Epic</b><span>跨越数代的大陆战争</span></figcaption></figure>
<figure>${photoButton('culture-md2-shrine')}<figcaption><b>冷幽默 Witty</b><span>藏进正传的筋肉神殿</span></figcaption></figure>
</div>
<div class="two36"><p><strong>硬派 Hardcore　／　浪漫 Romantic</strong><br>主将与佣兵的阵列，高光金属肩甲，圣剑兰古利萨与魔剑阿鲁哈萨托。人物的誓言和战术上的得失，常常在同一场战斗里见分晓。</p><p><strong>宏大 Epic　／　冷幽默 Witty</strong><br>摇滚交响主旋律贯穿大陆战争，女神问答把每位玩家带进传说。偶尔撞见的兄贵彩蛋，让这部史诗有了自己的笑声。</p></div></section>
<section class="line36" id="brand-reputation"><small>目标受众与洞察　 /　 TARGET AUDIENCE &amp; INSIGHT</small><h3>核心玩家与新玩家</h3><div class="brand-split50">
<article><figure class="brand-plate50">${photoButton('classic-key-1')}<figcaption>经典五代记忆 · 漆原智志原画</figcaption></figure><h4>核心玩家</h4><p>以 30 至 45 岁、经历过主机与 PC 黄金时代的深度战棋玩家为核心。熟悉《罗德斯岛战记》或《轨迹》式日系奇幻美学，惦记着角色的命运，也愿意为了保住一支部队反复读档。</p></article>
<article><figure class="brand-plate50">${photoButton('sea-shot-1')}<figcaption>《剑之海》大地图探索与手绘工艺</figcaption></figure><h4>潜在玩家</h4><p>喜欢 SRPG 与 JRPG，逐渐厌倦自动挂机、数值碾压与偏低幼的角色设计。他们想靠判断改变战果，也希望看见有各自立场、有过往、有牵挂的成熟群像。</p></article></div></section>
<section class="line36 brand-section" id="brand-history"><small>品牌信任状　 /　 REASONS TO BELIEVE</small><h3>从《艾露斯利德》到《剑之海》</h3>
<div class="three36 brand-rtb50"><article><figure class="brand-plate50">${photoButton('series5')}</figure><h4>历史血脉</h4><p>自 1987 年前身《Elthlead》起跨越近四十载，1991 年 MD 初代正式定名《梦幻模拟战》。</p><p>中文玩家常将它与《火焰纹章》《皇家骑士团》并称为「日式 SRPG 三杰」。</p></article>
<article id="project31"><figure class="brand-plate50">${photoButton('p15')}</figure><h4>长线验证</h4><p>2018 年紫龙游戏旗下 BlackJack Studio 推出手游，开服首月流水约 6 亿元；运营八年仍稳居国内战棋前列，并把正传五部曲、历代外传和原创主线都汇集到了同一部作品里。</p></article>
<article><figure class="brand-plate50">${photoButton('sea-shot-0')}</figure><h4>血统延续</h4><p>新作《剑之海》由日方版权方 extreme 授权监修；视觉承袭硬派奇幻基因，听觉则由岩垂德行的经典旋律一路衔接到西木康智的新作管弦。</p><p>2026 年 7 月《剑之海》首曝当日，extreme 股价一度涨停。</p></article></div></section>
<section class="line36 compare38"><small>横向比较　 /　 SRPG</small><h3>日式 SRPG 三杰对照</h3><div class="three36 brand-rtb50">
<article><figure class="brand-plate50">${photoButton('series4')}</figure><h4>梦幻模拟战</h4><dl><dt>军团指挥</dt><dd>主将率佣兵方阵冲锋，兵种相克、阵形与指挥范围共同决定局部优势。</dd><dt>浪漫英雄史诗</dt><dd>圣魔双剑与远古科幻交织。跨阵营的选择，把骑士道、凡人抗争和同伴的命运放在眼前。</dd><dt>美术与音乐</dt><dd>九十年代高光铠甲、激昂的摇滚交响乐和兄贵彩蛋。</dd></dl><b>军团策略 · 成人浪漫 · 立场抉择</b></article>
<article><figure class="brand-plate50">${photoButton('design-fe')}</figure><h4>火焰纹章</h4><dl><dt>精锐小队养成</dt><dd>逐个培养角色，安排武器、职业与支援关系。经典模式下，战死可能意味着永久失去同伴。</dd><dt>成长与家国</dt><dd>从王道冒险到《风花雪月》的学院生活，昔日同窗的羁绊会受到家国立场的考验。</dd><dt>美术与音乐</dt><dd>近作鲜明的日系幻想群像，以角色主题与战场音乐连接日常和战争。</dd></dl><b>角色培养与同伴羁绊</b></article>
<article><figure class="brand-plate50">${photoButton('design-ogre')}</figure><h4>皇家骑士团</h4><dl><dt>地形与顺位</dt><dd>高低差、朝向、职业搭配与行动顺位（WT），改变每一步的机会与代价。</dd><dt>政治与战争</dt><dd>族群冲突、权力背叛与残酷的历史选择，让主角不得不面对战争对普通人的伤害。</dd><dt>美术与音乐</dt><dd>吉田明彦富有绘画质感的人物原画，配以沉郁、厚重的管弦乐。</dd></dl><b>政治悲剧与战争反思</b></article></div>
<p>比起另两部作品，《梦战》一边让你带整支军团打仗，一边又把阵营选择权交到你手里——既要算清每一步进退，也要面对巴尔加斯的家书和利昂的立场。</p></section></div>`;
}
const checked = new Set();
try{
  const stored=JSON.parse(localStorage.getItem('langrisser-dossier-checks') || '[]');
  if(Array.isArray(stored)) stored.filter(i=>Number.isInteger(i)&&i>=0&&i<checkLabels.length).forEach(i=>checked.add(i));
}catch{}
const isChecked = i=>checked.has(i);
function updateCheckCount(){
  $('#check-count').textContent = checked.size+' / '+checkLabels.length+' 条已勾选';
  try{localStorage.setItem('langrisser-dossier-checks',JSON.stringify([...checked]));}catch{}
}
function updateAudience(){
  $('#audience-choice').innerHTML = choices(audiences.map(([id,name])=>[id,name]),'audience',audience,'受众视角')+p(audiences.find(x=>x[0]===audience)[2]);
}
const mediaBooks=[
  ['《Legend of Langrisser》','漆原智志经典时期代表画集（1998 年学研社出版），收齐正传五部曲核心插图。',4,7],
  ['《CELL WORKS》与《GLOSS & SHADOW》','前者保留漆原智志早年赛璐珞原画稿，后者收录 2015 年以来新作与梦战新绘。',3,4,7],
  ['系列设定集与土星版五代说明书','核对角色血脉、职业规则与日文原始术语最直接的一手纸本资料。',3,4,7],
  ['角川 Sneaker 文库系列小说','纸井中执笔的官方小说与外传，把多分支路线整理成了连贯的文字正史。',4,7],
  ['主创访谈与开发史','涵盖漆原智志、岩垂德行、早期 Masaya 开发者及紫龙制作人关于画风、配乐与玩法演变的访谈。',4,6,7]
];
let audioContext;
let audioNodes=[];
let audioTimer=0;
let audioRequest=0;
function stopAudio(){
  audioRequest++;
  clearTimeout(audioTimer);audioTimer=0;
  for(const osc of audioNodes){try{osc.stop();}catch{}}
  audioNodes=[];
  const live=$('#audio-live');
  if(live) live.textContent='等待选择试听';
  const stop=$('[data-stop-audio]');
  if(stop) stop.disabled=true;
}
async function playAudio(id){
  waiting=false;deck.pause();
  const item=db.ost.find(x=>x.id===id);
  if(!item) return;
  stopAudio();
  const request=audioRequest;
  const live=$('#audio-live');
  try{
    audioContext ||= new AudioContext();
    await audioContext.resume();
    if(request!==audioRequest) return;
    const duration=30/item.bpm;
    const start=audioContext.currentTime+.08;
    const semitones={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
    for(const [i,note] of item.notes.entries()){
      const parts=/^([A-G])(#?)([0-9])$/.exec(note);
      if(!parts) continue;
      const [,letter,sharp,oct]=parts;
      const midi=12*(Number(oct)+1)+semitones[letter]+(sharp?1:0);
      const at=start+i*duration;
      const osc=audioContext.createOscillator();
      const gain=audioContext.createGain();
      osc.type=id==='md91'?'triangle':'sine';
      osc.frequency.value=440*2**((midi-69)/12);
      gain.gain.setValueAtTime(.001,at);
      gain.gain.linearRampToValueAtTime(.13,at+.03);
      gain.gain.exponentialRampToValueAtTime(.001,at+duration*.92);
      osc.connect(gain).connect(audioContext.destination);
      osc.onended=()=>{osc.disconnect();gain.disconnect();};
      osc.start(at);osc.stop(at+duration);
      audioNodes.push(osc);
    }
    live.textContent='正在试听 · '+item.title;
    $('[data-stop-audio]').disabled=false;
    audioTimer=setTimeout(()=>{
      audioNodes=[];
      live.textContent='试听结束';
      $('[data-stop-audio]').disabled=true;
    },(item.notes.length*duration+.15)*1000);
  }catch{
    if(request===audioRequest) live.textContent='浏览器未能开启声音，请检查音频权限。';
  }
}
const folios=['无名者','伊塔','克丽丝','希崔丝','雪莉','格列哈特'].map(n=>[n,'sea15'+n]);
function showFolio(i){const [name,key]=folios[i];const prev=$('#folio-picture img');if(prev)inkObserver.unobserve(prev);$('#folio-name').textContent=name;$('#folio-picture').innerHTML=photoButton(key);centerInk($('#folio-picture img'));$('#folio-credit').textContent=['剑士统帅','刺客统帅','女武神','禁卫统帅','落跑公主','自由骑将'][i];$('#folio-link').hidden=true;document.querySelectorAll('[data-folio]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));}
function renderVisual(){ $('#visual').innerHTML='<div class="folio"><div class="folio-copy"><h2>剑之海 · 角色画册</h2><h3 id="folio-name"></h3><p id="folio-credit"></p><a id="folio-link" href="https://wiki.biligame.com/jzh/伊塔/刺客统帅">查看伊塔 Wiki ↗</a><div class="folio-list">'+folios.map(([name],i)=>'<button data-folio="'+i+'">'+e(name)+'</button>').join('')+'</div></div><div class="folio20">'+mark20(17)+'<div id="folio-picture"></div></div></div>';$('#visual').onclick=ev=>{const b=ev.target.closest('[data-folio]');if(b)showFolio(Number(b.dataset.folio));};showFolio(0);}
function renderMusic(){const groups=[...new Set(songbook.map(t=>t[0]))];$('#music').innerHTML=head('唱片室','')+'<div class="album-stage"><img id="album-cover" alt="作品封面"><div class="album-disc"></div><div><h3 id="album-title"></h3><button id="album-prev">上一曲</button><button id="album-play">播放</button><button id="album-next">下一曲</button></div></div>'+'<div class="listen">'+glyph('music')+'<strong id="nowTitle"></strong><input type="range" id="seekSong" min="0" max="1000" value="0" aria-label="播放进度"><output id="songClock"></output></div>'+'<div class="crate12"><nav></nav><div class="tracks12"></div><div class="pages12"></div></div><div hidden><button data-stop-audio></button><span id="audio-live"></span></div>';
 const nav=$('.crate12 nav'),list=$('.tracks12'),pages=$('.pages12');
 function browse(group,page=0){
 const rows=songbook.map(([g,name],i)=>({g,name,i})).filter(t=>t.g===group),total=Math.ceil(rows.length/5);
 [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',groups[i]===group));
 list.innerHTML=rows.slice(page*5,page*5+5).map(({name,i},j)=>'<button data-song="'+i+'" aria-pressed="'+(i===song)+'"><small>'+String(page*5+j+1).padStart(2,'0')+'</small>'+e(name)+'</button>').join('');
 pages.innerHTML=total>1?'<button aria-label="上一页">‹</button> '+(page+1)+' / '+total+' <button aria-label="下一页">›</button>':'';
 if(total>1){pages.firstChild.onclick=()=>browse(group,(page+total-1)%total);pages.lastChild.onclick=()=>browse(group,(page+1)%total)}
 }
 groups.forEach(g=>{let b=document.createElement('button');b.textContent=g;b.onclick=()=>browse(g);nav.append(b)});
 nav.follow=()=>{const g=songbook[song][0];browse(g,Math.floor(songbook.slice(0,song).filter(t=>t[0]===g).length/5))};
 nav.follow();syncSong();}
function renderLibrary(){$('#archive').innerHTML='<h2>影像与文献</h2>'+section('美术与声音的阶段变化',grid(values(db.art).map(x=>card(h(x.title)+x.paragraphs.map(p).join(''))).join(''))+links('classic','sea')+refs(3,4,6,7))+
    section('预告、实机与版本视频',grid([
      ['《剑之海》先导与商店视频','官方公布的先导与商店影音。',['reveal','steam']],
      ['启程首测实机','巴哈姆特电玩疯录制，收录战斗、角色培养、自由探索和遗迹。',['motion','test']],
      ['手游视频入口','紫龙官网与游戏中心提供版本宣传和联动资料。',['mobile','bilibili']],
      ['《I & II》重制版','发行商预告、经典／重制选项及游戏介绍。',['remake','classic']]
    ].map(([title,text,ids])=>card(h(title)+p(text)+links(...ids))).join('')))+
    section('纸本、说明书和采访线索','<div class="stack">'+mediaBooks.map(([title,copy,...ids])=>card(h(title)+p(copy)+refs(...ids))).join('')+'</div>'+
      '');
}
const sourceContribution=[
  ['战略与传播','历史阶段、阿克五维、资产盘点、品牌屋、符号学与创作者分工。'],
  ['战略与局部谱系','五张关系专题图，76 条图鉴补充，人物与阵营的战略解读。'],
  ['多维编年','历代产品、美术四阶段、四条剧情路线、八段手游节点。'],
  ['典藏调研','经典版本差异、纸本书目、战术场景和创作者访谈线索。'],
  ['深度调研','经典五代详档、22 条联动底表、资料的存疑清单。'],
  ['影音增强','三套兵种规则、女神问答、五段合成试听。'],
  ['IP 发展调研','五个军团机制阶段、档案目录与长线经营梳理。'],
  ['人物图鉴','214 条图鉴作为人物底表，七组故事与跨代角色。'],
  ['人物与因果图谱','46 个节点、54 条关系、六条谱系泳道、十幕因果编年。']
];
const conflicts = [
  ['《剑之海》公测／首测','8 月 20 日为安卓、PC 限量删档不计费首测。Steam 发售日待公布。',['license','test','steam']],
  ['手游 2018 上线时间','紫龙国服公告分列 iOS 8 月 2 日、安卓 8 月 16 日。',['mobile']],
  ['《Guyframe》首发与家用机版','版权方目录记录 1988 PC-8801 版与 1990 PC Engine 版。合集里只用 1990 年代表作品时补上早期电脑版。',['extreme','elthlead']],
  ['手游《千年纪》内容的开放时间','官方国服公告显示，WS 时空裂缝于 2024 年 6 月开放，DC「命运重铸」于 2026 年 1 月开启。资料将两者概括为 2025、2026 周年节点。',['ws','dc','dcNext']],
  ['《I & II》2019／2020','日本版 2019 年发行，NIS America 版为 2020 年 3 月。',['jp','remake']],
  ['联动数量','22 条是资料底表归并后的收录数。轨迹系列拆成四个合作作品，复刻可跨多个活动窗口。',['trails','falcom','captain','captainHK']],
  ['人物与设定','不同译名进入检索别名。图谱血缘、称号继承、手游职业稀有度和路线承接沿用各资料解释，具体争议可回查资料及原作。',[]],
  ['商业数字与荣誉','6 亿与 1,300 万为第三方转引估算，股价、排名与播放量保留为待核验线索。品牌分数来自资料主观评估。',[]],
  ['早期网游、版权与版本细目','《Schwarz》的运营状态、厂商合同、股权节点、各地代理日期与早期版本中的数值规则，保留资料口径及待核验状态。',[]]
];
function renderSources(){
  $('#sources').innerHTML = head('版本考证','发行记录、图像出处与存疑条目')+
    section('版本差异','<div class="stack">'+conflicts.map(([title,text,ids])=>card(h(title)+p(text)+(ids.length?links(...ids):''))).join('')+'</div>')+
    section('图片出处',card(p('实机来自系列官网、版权方与 Steam。手游头像来自紫龙资料站、BWiki 与 Banner News。新作角色图来自开发公告。点图可查出处。')+
      '<div class="source-links"><a href="https://www.langrisser.com/series/" target="_blank" rel="noopener">日版系列官网 ↗</a><a href="https://wiki.biligame.com/langrisser/" target="_blank" rel="noopener">哔哩哔哩 BWIKI ↗</a><a href="https://bannernews.github.io/langrisser/heroes_en.html" target="_blank" rel="noopener">Banner News ↗</a><a href="https://steamcommunity.com/app/4808030/announcements" target="_blank" rel="noopener">剑之海开发进度 ↗</a></div>'))+
    section('官网与档案馆',card(links(...keys(web).filter(k=>k!=='motion'))))+
    section('待核实条目',db.sourceAudit.filter(x=>x.level!=='real').map(x=>detail(x.topic,p(x.detail))).join('')+refs(5));
}
const arcadeCDN = 'https://cdn.emulatorjs.org/4.2.3/data/';
const arcadeSystems = {
  md: {name:'Mega Drive', core:'segaMD', extensions:['md','gen','smd','bin','zip','7z'], help:'选择 MD 卡带镜像（MD、GEN、SMD、BIN 或压缩包）。'},
  sfc: {name:'Super Famicom', core:'snes', extensions:['sfc','smc','zip','7z'], help:'选择 SFC 卡带镜像（SFC、SMC 或压缩包）。'},
  ss: {name:'Sega Saturn', core:'segaSaturn', extensions:['cue','iso','zip','7z'], help:'光盘有多条音轨时，把 CUE 和它引用的 BIN 放进同一 ZIP，再打开 ZIP。', bios:'saturn_bios.bin'},
  ps: {name:'PlayStation', core:'psx', extensions:['cue','chd','pbp','iso','zip','7z'], help:'优先尝试单碟 CHD，或包含 CUE 和全部 BIN 音轨的 ZIP。日版建议使用对应的日版 BIOS。', bios:'scph5500.bin'},
  ws: {name:'WonderSwan', core:'wswan', extensions:['ws','wsc','zip','7z'], help:'WonderSwan 在线版由第三方页面运行。'},
};
const arcadeCovers = {"millennium": ["assets/media/img_346ab3a7ae.webp", "https://retrogamesnexus.com/images/games/cover/wonderswan/langrisser-millennium.webp"], "iii": ["assets/media/img_5ab90ad0d8.webp", "https://retrogamesnexus.com/images/games/cover/sega-saturn/langrisser-iii.webp"], "i": ["assets/media/img_d981404603.webp", "https://retrogamesnexus.com/images/games/cover/genesis/langrisser.webp"], "v": ["assets/media/img_71848c181e.webp", "https://retrogamesnexus.com/images/games/cover/sega-saturn/langrisser-v.webp"], "remake12": ["assets/media/img_80d9e0a0ee.webp", "https://retrogamesnexus.com/images/games/cover/playstation/langrisser-i-ii.webp"], "iv": ["assets/media/img_78adc57fd9.webp", "https://retrogamesnexus.com/images/games/cover/playstation/langrisser-iv.webp"], "ii": ["assets/media/img_54023a46e9.webp", "https://retrogamesnexus.com/images/games/cover/genesis/langrisser-ii.webp"], "der": ["assets/media/img_3553f61729.webp", "https://retrogamesnexus.com/images/games/cover/snes/der-langrisser.webp"]};
const arcadeGames = [
  {id:'i', title:'梦幻模拟战 I', short:'梦战 I · MD', image:'p3', platform:'md', year:'1991', scene:'第一关，先把王子送出去', copy:'帝国军已经攻进巴尔迪亚。老骑士沃尔科夫护着雷丁往出口走。还想回头多打两队？先看看这关的胜利条件。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser', ops:[['方向键','移动光标 / 导航'],['A','确认 / 攻击'],['B','取消 / 撤退'],['C','菜单 / 特殊行动']]},
  {id:'ii', title:'梦幻模拟战 II', short:'梦战 II · MD', image:'p5', platform:'md', year:'1994', scene:'萨尔拉斯村，救莉亚娜要紧', copy:'海恩来求援，艾尔文在村里第一次撞上青龙骑士团。护送莉亚娜才是正事。至于有没有人开场就想挑战利昂，老玩家心里都有数。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-ii', ops:[['方向键','菜单导航 / 部队移动'],['A','确认 / 行动'],['B','取消 / 后退'],['C','部队指令 / 特殊能力'],['Start','暂停 / 主菜单']]},
  {id:'der', title:'Der Langrisser', short:'梦战 II · Der SFC', image:'p6', platform:'sfc', year:'1995', scene:'利昂来邀，你答应吗', copy:'同一场战争可以走向光辉、帝国、黑暗或独立。玩家嘴里的「二五仔艾尔文」，就从这些分歧里来。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/der-langrisser', ops:[['方向键','移动光标 / 选择单位'],['A','确认 / 选择'],['B','取消 / 返回'],['X','打开指令菜单'],['L / R','切换单位 / 菜单选项']]},
  {id:'iii', title:'梦幻模拟战 III', short:'梦战 III · SS', image:'p7', platform:'ss', year:'1996', scene:'浮空城出事了', copy:'城遭突袭，迪哈尔特被卷进战争。从这里往后，才能看到圣剑兰古利萨是怎样来到世上的。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-iii', ops:[['方向键','菜单导航 / 单位移动'],['A','确认 / 选择'],['B','取消 / 返回'],['C','单位指令 / 详细信息'],['X / Y','菜单 / 特殊动作']]},
  {id:'iv', title:'梦幻模拟战 IV', short:'梦战 IV · PS', image:'p8', platform:'ps', year:'1999', scene:'村庄遇袭，兰迪乌斯出战', copy:'联邦军闯进兰迪乌斯生活的村庄。战棋还是那些格子，这次轮到谁先动，要看行动顺序。', ps:true, onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-iv', onlinePlatform:'ps', ops:[['方向键','菜单导航 / 单位移动'],['×','确认 / 选择'],['○','取消 / 返回'],['□','单位信息 / 战术选项'],['△','游戏菜单 / 状态']]},
  {id:'v', title:'梦幻模拟战 V', short:'梦战 V · SS', image:'p9', platform:'ss', year:'1998', scene:'实验体 066，从研究所出去', copy:'西格玛和拉姆达从研究所逃出来。兜了一圈，梦战又从「先跑」开场，这次连圣剑和魔剑背后的来历都得重新想一遍。', ps:true, onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-v', ops:[['方向键','光标移动 / 单位选择'],['A','确认 / 选择'],['B','取消 /（战斗中）攻击'],['C','菜单 / 信息'],['X','滚动地图'],['Y','地图视角切换']]},
  {id:'millennium', title:'梦幻模拟战 千年纪', short:'梦战 千年纪', image:'p9', platform:'ws', year:'2000', scene:'WonderSwan 掌机上的另一条战线', copy:'WonderSwan 上的回合制外传。画面褪去色彩，靠职业图标和地形排兵布阵，主角换成了牧场长大的席昂。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-millennium', ops:[['方向键','移动光标 / 导航菜单'],['A','确认 / 选择单位 / 攻击'],['B','取消 / 返回'],['Start','暂停 / 游戏菜单']]},
  {id:'remake12', title:'梦幻模拟战 I & II（1997 PS 合集版）', short:'I & II · PS 合集', image:'p5', platform:'ps', year:'1997', scene:'1997 年 PlayStation 初代与二代合集', copy:'1997 年登陆初代 PlayStation 的一、二代重编合集（非 2019 现代重制版），把雷丁与艾尔文两段旅程收进同一张光盘。', onlineEmbed:'https://retrogamesnexus.com/zh/embed/games/langrisser-i-ii', ops:[['方向键','移动光标 / 选择'],['×','确认 / 指令'],['○','取消 / 返回'],['□','单位信息'],['△','游戏菜单']]},
];
let arcadeIndex = 1;
let arcadePlatform = 'md';
let arcadeFrame = null;
let arcadeTimeout = null;
let arcadeBios = null;
const arcadeTitle = () => arcadeGames[arcadeIndex];
const arcadeSystem = () => arcadeSystems[arcadePlatform];
const arcadeStatus = text => { $('#arcade-status').textContent = text; };
function closeArcade() {
  clearTimeout(arcadeTimeout);
  arcadeFrame?.remove();
  arcadeFrame = null;
  $('#arcade-preview').hidden = false;
  $('#arcade-stop').hidden = true;
  $('#arcade-caption').textContent = '游戏实机预览';
  arcadeStatus('已退回选作。');
}
function startOnlineArcade() {
  const item = arcadeTitle();
  if (!item.onlineEmbed || item.platform !== arcadePlatform) return false;
  closeArcade();
  const frame = document.createElement('iframe');
  frame.title = item.title + ' 在线试玩（Retro Games Nexus）';
  frame.loading = 'eager';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = "autoplay; gamepad; fullscreen 'none'";
  const retry=$('#retry33'),out=$('#open33'),tip=$('#tip33');
 out.href=item.onlineEmbed;retry.onclick=startOnlineArcade;
 tip.textContent='点「开始游戏」，有语言选项时选「简体中文」';
 const slow=setTimeout(()=>{if(arcadeFrame===frame)tip.textContent='若画面空白或拒绝连接，请重试或打开独立窗口'},12000);
 frame.onload=()=>clearTimeout(slow);
 if(!window.checked33){
 const c=document.createElement('canvas'),gl=c.getContext('webgl2')||c.getContext('webgl');
 window.checked33=gl?'ok':'missing';gl?.getExtension('WEBGL_lose_context')?.loseContext();
 }
 if(window.checked33==='missing'){clearTimeout(slow);tip.textContent='WebGL 不可用，请开启浏览器硬件加速后重试'};
 frame.onerror=()=>{clearTimeout(slow);if(arcadeFrame===frame)tip.textContent='连接失败，请重试或用独立窗口打开'};
 frame.src = item.onlineEmbed;
  arcadeFrame = frame;
  animateArcadeMedium();
  $('#arcade-screen').append(frame);
  $('#arcade-preview').hidden = true;
  $('#arcade-stop').hidden = false;
  $('#arcade-caption').textContent = '在线试玩 · Retro Games Nexus';
  arcadeStatus('点击电视画面里的「开始游戏」，按提示选择语言。');
  return true;
}
function animateArcadeMedium(){}
function showArcadeEdition() {
  const item = arcadeTitle(), platform = arcadeSystem(), image = images[item.image];
  const [cover, credit] = arcadeCovers[item.id];
  $('#arcade').style.setProperty('--box-art','url("'+cover+'")');
  $('#arcade-poster').src = cover;
  $('#arcade-poster').alt = item.title+' 封面';
  $('#arcade-meta').textContent = platform.name;
  $('#arcade-title').textContent = item.title;
  $('#arcade-scene').textContent = item.scene;
  $('#arcade-copy').textContent = item.copy;
  const preview = new Image();
  preview.src = cover;
  preview.alt = item.title+' 封面';
  $('#arcade-preview').replaceChildren(preview);
  $('#arcade-credit').href = credit;
  $('#arcade-credit span').textContent = '查看本作封面';
  $('#arcade-versions').hidden = !item.ps;
  $('#arcade-version').value = arcadePlatform;
  $('#arcade-rom').accept = platform.extensions.map(ext=>'.'+ext).join(',');
  $('#arcade-game-help').textContent = platform.help;
  $('#arcade-bios-row').hidden = !platform.bios;
  $('#arcade-bios-name').textContent = platform.bios ? '可选 · '+platform.bios : '';
  const online = Boolean(item.onlineEmbed && item.platform === arcadePlatform);
  $('#arcade .arcade-console').classList.toggle('online-edition',online);
  const pairs = [...(online ? item.ops : arcadeGames.find(game=>game.platform===arcadePlatform).ops)];
  if(!pairs.some(([key])=>key==='Start'))pairs.push(['Start','开始游戏']);
  const keyboardLayouts = {
    md:{A:'S',B:'X',C:'Z',X:'A',Y:'Q',Z:'E'}, ss:{A:'S',B:'X',C:'Z',X:'A',Y:'Q',Z:'E',L:'Tab',R:'R','X / Y':'A / Q'},
    ps:{'×':'X','○':'Z','□':'S','△':'A',Select:'V',L1:'Q',R1:'E',L2:'Tab',R2:'R','左摇杆 ↑ ↓ ← →':'T G F H','右摇杆 ↑ ↓ ← →':'I K J L'},
    sfc:{A:'Z',B:'X',X:'A',Y:'S',Select:'V',L:'Q',R:'E','L / R':'Q / E'}, ws:{A:'Z',B:'X','副方向 ↑ ↓ ← →':'R Tab Q E'}
  };
  const keys = {...keyboardLayouts[arcadePlatform],方向键:'↑ ↓ ← →',Start:'Enter'};
  const panel=$('#keymap18'),keyboard=$('#keys18');
  const mapRows=rows=>rows.map(([name,key])=>'<div><span>'+e(name)+'</span><kbd>'+e(key)+'</kbd></div>').join('');
  const setPanel=open=>{panel.hidden=!open;keyboard.setAttribute('aria-expanded',String(open))};
  setPanel(false);
  keyboard.onclick=()=>setPanel(panel.hidden);
  panel.innerHTML='<header><strong>'+e(item.short.split(' · ')[0])+' · 默认键盘</strong><button aria-label="关闭按键表">'+icon18('close')+'</button></header><section>'+mapRows([['方向键','↑ ↓ ← →'],['开始','Enter'],...Object.entries(keyboardLayouts[arcadePlatform]).filter(([k])=>!k.includes('/')).map(([k,v])=>[k==='Select'?'选择':k,v])])+'</section><footer>'+mapRows([['快速存档','1'],['快速读档','2'],['切换存档槽','3']])+'</footer><small>更改按键请打开模拟器工具栏的「控制设置」。</small>';
  panel.querySelector('button').onclick=()=>{setPanel(false);keyboard.focus({preventScroll:true})};
  const keyboardPairs = pairs.map(([key,label])=>[keys[key]||key,label,key]);
  keyboardPairs.unshift(keyboardPairs.pop());if(!keyboardPairs[0][1].includes('开始'))keyboardPairs[0][1]='开始 / 暂停';
  const split = Math.ceil(keyboardPairs.length/2);
  for(const [side,rows] of [['left',keyboardPairs.slice(0,split)],['right',keyboardPairs.slice(split)]]) {
    $('#arcade-'+side).innerHTML=rows.map(([key,label,pad])=>{
     const symbol=pad==='方向键'?'move':pad==='Start'?'play':/取消/.test(label)?'undo':/确认/.test(label)?'ok':/滚动|切换/.test(label)?'swap':'menu';
     const caps=key.split(/ *\/ *| +/).map(k=>'<kbd>'+e(k)+'</kbd>').join('');
     return '<div class="command18"><div class="keys18">'+caps+'</div><span>'+icon18(symbol)+e(label.replaceAll(' / ',' · '))+'</span></div>';
    }).join('');
  }
  $('#arcade-start').textContent = online ? '重新启动' : '选择本地游戏文件';
  $('#arcade-start').hidden = false;
  $('#arcade-online-note').hidden = !item.onlineEmbed;
  $('#arcade-open-online').href = item.onlineEmbed || '#';
  $('#arcade-open-online').textContent = online ? '在新窗口打开此游戏 ↗' : '打开站方游戏页 ↗';
  $('#arcade-rom').hidden = true;
  $('#arcade-rom').disabled = online;
  $('#arcade-ops').innerHTML = (online ? item.ops : arcadeGames.find(game=>game.platform===arcadePlatform).ops).map(([key,action])=>`<div class="arcade-op"><kbd>${e(key)}</kbd><span>${e(action)}</span></div>`).join('');
  $('#arcade-ops-note').textContent = online ? '以上为手柄键。用键盘时，点游戏工具栏的「控制设置」查看或修改对应按键。' : '当前平台未提供站方在线版，以下按键说明为对应主机手柄布局。';
  for (const tab of document.querySelectorAll('.arcade-edition')) {
    const active=Number(tab.dataset.arcadeEdition)===arcadeIndex;
    tab.setAttribute('aria-pressed',String(active));
    if(active)requestAnimationFrame(()=>{const rail=tab.parentElement;rail.scrollLeft+=tab.getBoundingClientRect().left-rail.getBoundingClientRect().left-(rail.clientWidth-tab.offsetWidth)/2});
  }
}
function selectArcadeEdition(index) {
  if (!arcadeGames[index] || (index === arcadeIndex && arcadePlatform === arcadeGames[index].platform && arcadeFrame)) return;
  closeArcade();
  arcadeIndex = index;
  arcadePlatform = arcadeTitle().platform;
  arcadeBios = null;
  showArcadeEdition();
  startOnlineArcade();
  
}
function renderArcade() {
  $('#arcade').innerHTML = `
    <header class="arcade-intro">
      <div><h2>怀旧试玩室</h2><p></p><p id="arcade-local-link" hidden><a style="color:#ffe2a2" href="http://127.0.0.1:19797/#arcade">用本机网页版打开试玩室 ↗</a></p></div><img id="arcade-poster" alt="">
    </header>
    <div class="arcade-console">
      <aside class="arcade-rail" id="arcade-left" aria-label="默认键盘操作"></aside>
      <aside class="arcade-rail" id="arcade-right" aria-label="默认键盘操作"></aside>
      <figure class="arcade-tv">
        <div class="arcade-bar"><span><i id="tip33">点「开始游戏」，有语言选项时选「简体中文」</i></span><button id="retry33" type="button">重试</button><a id="open33" target="_blank" rel="noopener">独立窗口</a><button type="button" id="keys18" aria-label="全部按键" aria-expanded="false"><svg class="ico18" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="5" width="22" height="14" rx="3"/><path d="M5 9h1m2 0h1m2 0h1m2 0h1m2 0h1M5 12h1m2 0h1m2 0h1m2 0h1m2 0h1M8 15h8"/></svg><span>全部按键</span></button><button type="button" id="arcade-wide">进入全屏</button></div>
        <div id="keymap18" hidden></div><div class="arcade-bezel"><div class="arcade-screen"  id="arcade-screen"><div class="arcade-preview" id="arcade-preview"></div></div></div>

        <figcaption><span id="arcade-caption">游戏实机预览</span><a id="arcade-credit" target="_blank" rel="noopener"><span></span> ↗</a></figcaption>
      </figure>
      <div class="arcade-desk">
        <div class="eyebrow" id="arcade-meta"></div>
        <h3 id="arcade-title"></h3>
        <p class="arcade-scene" id="arcade-scene"></p>
        <p id="arcade-copy"></p>
        <label class="arcade-version" id="arcade-versions" for="arcade-version" hidden>模拟平台
          <select id="arcade-version"><option value="ss">Sega Saturn</option><option value="ps">PlayStation</option></select>
        </label>
        <section class="arcade-ops" aria-labelledby="arcade-ops-title">
          <h4 id="arcade-ops-title">核心操作</h4>
          <div class="arcade-ops-grid" id="arcade-ops"></div>
          <p class="arcade-ops-note" id="arcade-ops-note"></p>
        </section>
      <div class="arcade-controls">
          <button type="button" id="arcade-start" class="arcade-start">选择游戏文件</button>
          <button type="button" id="arcade-stop" class="arcade-stop" hidden>退出模拟器</button>
          <input type="file" id="arcade-rom" hidden>
        </div>
        <aside class="arcade-source-note" id="arcade-online-note" hidden>在线试玩由第三方 Retro Games Nexus 提供。该站称支持网页嵌入；其服务条款同时说明游戏内容由第三方提供，版权归原权利人。<br><a id="arcade-open-online" href="#" target="_blank" rel="noopener">在新窗口打开此游戏 ↗</a> · <a href="https://retrogamesnexus.com/terms-of-service" target="_blank" rel="noopener">服务条款</a></aside>
        <p class="arcade-status" id="arcade-status" aria-live="polite"></p>
        <details class="arcade-help">
          <summary>文件格式、操作与存档</summary>
          <p id="arcade-game-help"></p>
          <p>游戏镜像在浏览器本地读取。首次加载模拟器需要联网。进入后可用模拟器菜单设置键盘、手柄与触屏按键，并导出即时存档。</p>
          <div class="arcade-bios" id="arcade-bios-row" hidden>
            <button type="button" id="arcade-pick-bios">选择本地 BIOS</button>
            <input type="file" id="arcade-bios" accept=".bin,.bios,.rom" hidden>
            <small id="arcade-bios-name"></small>
          </div>
          <p><a href="https://emulatorjs.org/docs/getting-started/" target="_blank" rel="noopener">EmulatorJS 使用说明 ↗</a></p>
        </details>
      </div>
    </div>
    <section class="arcade-shelf" aria-label="选择作品">
      <h3>选一部梦战</h3>
      <div class="arcade-shelf-grid">${arcadeGames.map((game,index)=>`<button type="button" class="arcade-edition" data-arcade-edition="${index}" aria-pressed="false">
        <img src="${arcadeCovers[game.id][0]}" alt="">
        <span><small>${game.year}</small><strong>${['梦战 Ⅰ','梦战 Ⅱ','梦战 Ⅱ 分歧篇','梦战 Ⅲ','梦战 Ⅳ PS','梦战 Ⅴ','千年纪 WS','梦战 Ⅰ＆Ⅱ PS'][index]}</strong></span>
      </button>`).join('')}</div>
    </section>`;
  $('#arcade-local-link').hidden = location.protocol !== 'file:';
  const consoleArea = $('#arcade .arcade-console');
  const wideButton = $('#arcade-wide');
  const syncWide = () => {
    const wide = document.fullscreenElement === consoleArea || consoleArea.classList.contains('wide-play');
    wideButton.textContent = wide ? '退出全屏' : '进入全屏';
    wideButton.setAttribute('aria-pressed', String(wide));
  };
  wideButton.onclick = async () => {
    if(document.fullscreenElement === consoleArea) await document.exitFullscreen();
    else if(consoleArea.classList.contains('wide-play')) consoleArea.classList.remove('wide-play');
    else try { await consoleArea.requestFullscreen(); } catch { consoleArea.classList.add('wide-play'); }
    syncWide();
  };
  document.addEventListener('fullscreenchange',syncWide);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){$('#keymap18').hidden=true;$('#keys18').setAttribute('aria-expanded','false');consoleArea.classList.remove('wide-play');syncWide();}
  });
  consoleArea.before($('#arcade .arcade-shelf'));
  $('#arcade-start').addEventListener('click',()=>{
    if (startOnlineArcade()) return;
    $('#arcade-rom').click();
  });
  $('#arcade-pick-bios').addEventListener('click',()=>$('#arcade-bios').click());
  $('#arcade-stop').addEventListener('click',()=>{closeArcade();$('#arcade-start').focus();});
  $('#arcade-version').addEventListener('change',event=>{
    closeArcade();
    arcadePlatform = event.currentTarget.value;
    arcadeBios = null;
    showArcadeEdition();
    startOnlineArcade();
  });
  $('#arcade-bios').addEventListener('change',event=>{
    const chosen = event.currentTarget.files[0];
    event.currentTarget.value = '';
    if (!chosen || !chosen.size) return;
    arcadeBios = new File([chosen],arcadeSystem().bios,{type:'application/octet-stream'});
    $('#arcade-bios-name').textContent = '已选 '+chosen.name+'。下次启动时使用。';
  });
  $('#arcade-rom').addEventListener('change',event=>{
    const file = event.currentTarget.files[0];
    event.currentTarget.value = '';
    if (file) startArcade(file);
  });
  closeArcade();
  showArcadeEdition();
  startOnlineArcade();
}
function startArcade(file) {
  const system = arcadeSystem();
  const ext = file.name.split('.').pop().toLowerCase();
  if (!file.size || !system.extensions.includes(ext)) {
    arcadeStatus('这个文件无法用于 '+system.name+'。'+system.help);
    return;
  }
  if (ext === 'cue') {
    arcadeStatus('CUE 需要同目录的轨道文件。请把 CUE 与它引用的 BIN 一起打包成 ZIP。');
    return;
  }
  closeArcade();
  const frame = document.createElement('iframe');
  frame.title = arcadeTitle().title + ' 模拟器';
  frame.allow = 'autoplay *; fullscreen *; gamepad *';
  frame.srcdoc = `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <style>html,body,#game{width:100%;height:100%;margin:0;background:#111912;color:#fbf4df}body{overflow:hidden}</style>
    <div id="game" aria-label="游戏画面"></div>
    <script>
      const report = (state, detail = '') => parent.postMessage({arcadePlayer:state,detail}, '*');
      addEventListener('message', function configure(event) {
        if (event.source !== parent || !event.data?.arcadeConfig) return;
        removeEventListener('message', configure);
        Object.assign(window, event.data.arcadeConfig, {
          EJS_player:'#game', EJS_pathtodata:${JSON.stringify(arcadeCDN)}, EJS_language:'zh-CN',
          EJS_color:'#67512e', EJS_startButtonName:'开机', EJS_threads:false, EJS_CacheLimit:0,
          EJS_ready:()=>report('ready'),
          EJS_onGameStart:()=>report('playing'),
        });
        if (window.EJS_biosUrl) window.EJS_DEBUG_XX = true;
        // Some browsers deny gamepad access to a locally opened HTML file.
        try { navigator.getGamepads?.(); }
        catch (error) {
          if (error.name === 'SecurityError') {
            Object.defineProperty(navigator,'getGamepads',{value:()=>[],configurable:true});
          } else {
            throw error;
          }
        }
        const watch = new MutationObserver(()=>{
          const error = document.querySelector('.ejs_error_text');
          if (error) {report('error',error.textContent);watch.disconnect();}
        });
        watch.observe(document.getElementById('game'),{subtree:true,childList:true,attributes:true});
        const loader = document.createElement('script');
        loader.src = EJS_pathtodata + 'loader.js';
        loader.onerror = ()=>report('error','无法加载模拟器组件，请检查网络。');
        document.head.append(loader);
      });
    <\/script></html>`;
  const config = {
    EJS_core:system.core,
    EJS_gameUrl:file,
    EJS_gameName:'Langrisser-'+arcadeTitle().id+'-'+arcadePlatform+'-'+file.name+'-'+file.size,
    EJS_biosUrl:arcadeBios || '',
  };
  frame.addEventListener('load',()=>frame.contentWindow?.postMessage({arcadeConfig:config},'*'),{once:true});
  arcadeFrame = frame;
  $('#arcade-screen').append(frame);
  $('#arcade-preview').hidden = true;
  $('#arcade-stop').hidden = false;
  $('#arcade-caption').textContent = '浏览器模拟器';
  arcadeStatus('正在加载模拟器…');
  arcadeTimeout = setTimeout(()=>arcadeStatus('加载时间较长。若电视内仍没有开机按钮，可退出后重新选择文件。'),30000);
}
window.addEventListener('message',event=>{
  if (!arcadeFrame || event.source !== arcadeFrame.contentWindow || !event.data?.arcadePlayer) return;
  clearTimeout(arcadeTimeout);
  const {arcadePlayer,detail} = event.data;
  if (arcadePlayer === 'ready') arcadeStatus('模拟器已就绪。点电视里的「开机」进入游戏。');
  if (arcadePlayer === 'playing') arcadeStatus('游戏已启动。切走前可从模拟器菜单导出存档。');
  if (arcadePlayer === 'error') arcadeStatus('模拟器启动失败。请检查文件、BIOS 和网络后重试。'+(detail ? ' '+detail : ''));
});

function renderArts(){
 const songs=['Knights Errant','Leon','Aniki'];
 const art=$('#arts');
 art.innerHTML=`
 <nav class="art-tabs" aria-label="游戏艺术"><a href="#arts">美术</a><a href="#arts/music">音乐</a></nav>
 <div id="paint14"><div id="painter14"></div>
 <section class="ink16"><div><h3>经典版雷丁与艾尔文</h3><p>雷丁正对着你，黑披风从两肩直垂下来。艾尔文侧过身，披风被风掀起，肩甲上的金边也顺势往上挑。把两人的脸遮住，光看披风就能认出谁是谁。</p></div><div class="duo16">${['雷丁','艾尔文'].map((n,i)=>'<figure>'+mark20(i===0?3:5)+photoButton('classic-key-'+i)+'<figcaption>'+n+'</figcaption></figure>').join('')}</div></section>
 <section class="eras16"><h3>从赛璐珞到手绘群岛</h3></section>
 <section class="land10"><h3>战场与城镇</h3><figure>${photoButton('p5')}<figcaption>Ⅱ　交战双方的兵力、兵种与攻防修正同屏显示。</figcaption></figure><figure>${photoButton('sea-shot-1')}<figcaption>剑之海　从海岸俯瞰群山，沿道路辨认城镇和据点。</figcaption></figure></section>
 <section class="art-spread soundessay"><div class="disc-art"> ${renderImage('p5','二代战场')} </div><div class="listen19"><h3>角色主题曲</h3>${songs.map((name,i)=>'<button class="art-track" data-song="'+songbook.findIndex(x=>x[1]===name)+'">'+glyph('music')+name+'<small>'+['流浪骑士','利昂','兄贵'][i]+'</small></button>'+p(['留意旋律拖长的那几拍，底下的贝斯还在往前跑。','低音反复踏着同一个节拍，铜管般的主旋律从上面压过来。听听这段行进的节奏里，青龙骑士团长的主题怎样透出悲壮。','一进筋肉神殿，合成器就蹦蹦跳跳地响起来了。'][i])).join('')}</div></section>
 <section class="books11"><article><h3>经典画集里的光影与层次</h3><p>1998 年出版的《Legend of Langrisser》收齐了经典五代的代表插图。翻开跨页群像能很直观地看到漆原智志的画法：银甲边缘拉出一道硬亮的高光，深色披风压在后排人物之间，哪怕十几个人挤在同一幅画里，谁在前谁在后也一眼分得清。</p></article><figure><img id="bookcover15" alt="Legend of Langrisser 画集封面"><figcaption>Legend of Langrisser　·　1998</figcaption></figure></section></div>`;
 const faces10=['assets/media/img_eba4a3a697.webp'];
 faces10[1]='assets/media/img_7c6ca915b8.webp';
 faces10[2]='assets/media/img_4ebde31cfc.webp';
 const cover15='assets/media/img_0284c47548.webp';
 function portrait(i,name,en,role,copy){
 const credit=i===0?'<figcaption>Japan Expo Sud · 2010<br>© Georges Seguin (Okki)　<a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="license" target="_blank">CC BY-SA 3.0</a></figcaption>':'';
 return '<article class="author14 portrait15-'+i+'"><figure><img class="face15" alt="'+name+'" src="'+faces10[i]+'">'+credit+'</figure><div><small>'+en+'</small><h3>'+name+'</h3><strong>'+role+'</strong><h4 class="theme19">'+['硬边高光与宽肩铠甲','把摇滚装进 MD 芯片','大地图旅途的管弦声'][i]+'</h4>'+p(copy)+'</div></article>';
 }
 $('#painter14').innerHTML=portrait(0,'漆原智志','Satoshi Urushihara','初代至Ⅴ代角色设计','雷丁肩头那道弯弯的白线，画的是光落在银甲上的样子。再看他的红发，亮面和暗面之间几乎没有过渡。这种干净的分色，在漆原智志为前五代画的插图里很常见。');
 art.insertAdjacentHTML('beforeend','<div id="sound14" hidden>'+portrait(1,'岩垂德行','Noriyuki Iwadare','经典系列作曲家','给初代配乐时，岩垂德行手头正好有一批做《After Burner II》时攒下的吉他音色。为什么给骑士和魔法师配上摇滚乐？他在访谈里提到了 MD 同时能发出多少个声音。')+'<div id="classic14"></div>'+portrait(2,'西木康智','Yasunori Nishiki','《梦战：剑之海》新作配乐','《剑之海》请来了《歧路旅人》的作曲家西木康智。战斗结束后，镜头还会跟着队伍走进城镇、经过海岸。这些路上的音乐，和交战时听到的有什么不同？')+'<div class="sea14">'+photoButton('sea-shot-0')+'<div><h3>从战场走向海岸的配乐</h3>'+p('《剑之海》先导片里，镜头从人物一路拉向迷雾笼罩的海岸，配乐也从低沉铺底慢慢推开。比起当年 MD 上紧凑急促的行军摇滚，西木康智给这段旅途留出了更开阔的管弦空间。')+'</div></div></div>');
 $('#classic14').append(art.querySelector('.soundessay'));
 const opening=document.createElement('div');opening.className='gallery-title';
 opening.innerHTML='<h2>游戏艺术</h2>';
 opening.append(art.querySelector('.art-tabs'));art.prepend(opening);
 const evolution=[["1991—1995", "漆原智志 · 初代与二代的硬边铠甲", "series1", "初代 · 漆原智志", "几位骑士肩并肩站在一起，银甲、长发和披风层层相叠。漆原智志沿肩甲外缘留下一道细白线，又把发丝上的亮光画成一束一束。顺着高光看过去，前排的肩甲在哪里收住，后排的长发从哪里垂下，都分得清。"], ["1996—1998", "漆原智志 · 土星三部曲的群像笔触", "series3", "三代 · 漆原智志", "进入 32 位土星时代，角色数量大增，漆原智志在保留标志性金属反光与宽肩轮廓的同时，进一步放开了服饰纹样与披风层次，留下经典五代最饱满的群像记忆。"], ["2018", "手游雷丁 · 走出对话框", "mobile", "手游 · 雷丁", "回到手游的雷丁，红发和向两侧伸展的银甲依旧醒目。画面从头像扩展到全身，手臂指向前方，披风被甩到身后。过去藏在对话框之外的动作，现在也能看见了。"], ["2026", "无名者 · 披风背后的海风", "sea15无名者", "剑之海 · 无名者", "无名者的肩甲贴着上臂，披风却一直飘到画面右边。还没看见海，先看出了风向。"]];
 art.querySelector('.eras16').insertAdjacentHTML('beforeend',evolution.map(([year,title,k,cap,copy],idx)=>'<article><figure>'+mark20([3,7,15,17][idx])+(k==='mobile'?'<img alt="手游雷丁" src="'+leadImages[0]+'">':photoButton(k))+'<figcaption>'+cap+'</figcaption></figure><div><time>'+year+'</time><h4>'+title+'</h4>'+p(copy)+'</div></article>').join(''));
 // 介错《千年纪》画风仅在千年纪单作页展示，美术主展厅聚焦漆原智志至手游/剑之海脉络
 function interview14(el,key,label){
 const x=db.interviews[key];
 const q=document.createElement('blockquote');q.className='voice18';
 q.innerHTML='<p>'+e(x.quote.replace(/[“”]/g,''))+'</p><cite>'+e(x.cite.replace(/^—— */,'').replace('｜',' · '))+'</cite>';
 el.append(q);
 }
 interview14($('#painter14 .author14>div'),'urushihara','访谈　续作要换画风吗？');
 interview14($('#sound14 .author14>div'),'iwadare','访谈　MD 上为什么选摇滚？');
 $('#sound14 .portrait15-2>div').insertAdjacentHTML('beforeend','<blockquote class="voice18"><p>我希望旋律能清晰地凸显出来，同时又让人感受到管弦乐的质感。</p><cite>西木康智谈《歧路旅人》 · 《Fami通》2018 年 7 月 12 日访谈，日文译摘</cite></blockquote>');
 $('#bookcover15').src=cover15;
 interview14(art.querySelector('.books11 article'),'women1990','访谈　九十年代的制作现场');
 addArts26();syncSong();
}
const views={arts:renderArts,archive:renderLibrary,arcade:renderArcade,timeline:renderTimeline,design:renderDesign,muscle:renderMuscle38,culture:renderCulture,world:renderWorld,characters:renderCharacters,tactics:renderTactics,mobile:renderMobile,strategy:renderStrategy,visual:renderVisual,music:renderMusic,sources:renderSources,quiz:()=>{if(window.renderQuizTrial){window.renderQuizTrial();return;}const r=document.getElementById('quiz');if(r)r.innerHTML='<div class="qt-shell"><div class="qt-empty">正在载入「圣剑试炼」模块…</div></div>';const s=document.createElement('script');s.src='js/quiz.js?v=20261216q';s.onload=()=>window.renderQuizTrial&&window.renderQuizTrial();document.head.appendChild(s);}};
function productDetail(index){
  const [year,title,category,platform,dev,description,story,src,official]=db.products[index];
  showDetail(title,plate(eraVisual(index))+stamp(category)+kv([['现实发行',year],['平台',platform],['开发／发行关联',dev],['内部时序',story]])+
    p(designWorks.find(w=>w.index===Number(index))?.summary||description)+(official?links(official):'')+refs(...src));
}
const handlers={
  close:()=>dialog.close(),
  image:imageDetail,
  designFilter:applyDesignFilter,
  designNode:showDesignNode,
  arcadeEdition:value=>selectArcadeEdition(Number(value)),
  cultureCategory:value=>{cultureCategory=value;updateCulture();},
  galleryBack:()=>{
    if(!photoPrevious)return;
    const previous=photoPrevious;
    photoPrevious=null;
    showDetail(previous.title,previous.html);
    const origin=[...$('#dialog-body').querySelectorAll('[data-image]')].find(b=>b.dataset.image===previous.focused);
    origin?.focus();
  },

  classic:value=>{location.hash='timeline/'+value;},
  product:productDetail,
  arc:arcDetail,
  lens:value=>{lens=value;updateWorld();},
  lore:value=>{loreKey=value;updateWorld();},
  route:value=>{routeKey=value;updateRoute();},
  person:personDetail,
  personPage:value=>{characters.page+=Number(value);updateCharacters();},
  castEra:value=>{characters.era=characters.era===value?'':value;$('#char-era').value=characters.era;characters.page=1;updateCharacters();},
  resetChars:()=>{
    Object.assign(characters,{query:'',era:'',rank:'',faction:'',page:1});
    for(const id of ['char-query','char-era','char-faction','char-rank']) $('#'+id).value='';
    updateCharacters();
  },
  node:value=>{
    graphSelected=value;plotGraph();
    const frame=$('.graph-frame');
    const node=[...frame.querySelectorAll('[data-node]')].find(x=>x.dataset.node===value);
    if(!node) return;
    const bounds=frame.getBoundingClientRect(), rect=node.getBoundingClientRect();
    if(rect.left<bounds.left || rect.right>bounds.right) frame.scrollLeft+=(rect.left+rect.right-bounds.left-bounds.right)/2;
    if(rect.top<bounds.top+40*scale37 || rect.bottom>bounds.bottom) frame.scrollTop+=(rect.top+rect.bottom-bounds.top-bounds.bottom)/2;
    node.focus({preventScroll:true});
  },
  mechanic:value=>{mechanic=value;updateMechanic();},
  tacticMode:value=>{tacticMode=value;attacker='';defender='';updateSandbox();},
  caseMode:value=>{caseMode=value;caseChanged=false;updateBattlefield();},
  caseChange:()=>{caseChanged=!caseChanged;updateBattlefield();},
  caseDual:()=>{dualChanged=!dualChanged;updateBattlefield();},
  answer:value=>{quizAnswers.push(db.quiz[quizAnswers.length].opts[value].faction);updateQuiz();$('#quiz button').focus();},
  quizBack:()=>{quizAnswers.pop();updateQuiz();$('#quiz button').focus();},
  quizReset:()=>{quizAnswers.length=0;updateQuiz();$('#quiz button').focus();},
  audience:value=>{audience=value;updateAudience();},
  brandJump:id=>{
    const target=document.getElementById(id);
    if(!target)return;
    if(target.closest('.brand-section'))chooseBrand10(target);
    target.scrollIntoView({block:'start'});
    target.focus({preventScroll:true});
  },
  audio:playAudio,
  stopAudio:()=>{stopAudio();$('[data-audio]')?.focus();},
};
document.addEventListener('click',ev=>{
  const control=ev.target.closest('button');
  if(!control) return;
  const action=Object.keys(control.dataset).find(k=>Object.hasOwn(handlers,k));
  if(!action) return;
  const value=control.dataset[action];
  handlers[action](value);
  if(!control.isConnected && !['node','answer','quizBack','quizReset'].includes(action)){
    const replacement=[...document.querySelectorAll('.view:not([hidden]) button')].find(b=>b.dataset[action]===value);
    replacement?.focus({preventScroll:true});
  }
});
const filters={

  'char-era':value=>{characters.era=value;characters.page=1;updateCharacters();},
  'char-faction':value=>{characters.faction=value;characters.page=1;updateCharacters();},
  'char-rank':value=>{characters.rank=value;characters.page=1;updateCharacters();},
  'graph-mode':value=>{graphMode=value;graphSelected=graphType=graphThread='';renderGraph();$('#graph-mode').focus({preventScroll:true});},
  'graph-type':value=>{graphType=value;graphSelected='';plotGraph();},
  'graph-thread':value=>{graphThread=value;graphSelected='';plotGraph()},
  'collab-type':value=>{crossType=value;updateCollabs();},
  attacker:value=>{attacker=value;updateSandboxResult();},
  defender:value=>{defender=value;updateSandboxResult();},
  terrain:value=>{terrain=value;updateSandboxResult();},
};
document.addEventListener('change',ev=>{
  const input=ev.target;
  if(Object.hasOwn(filters,input.id)) filters[input.id](input.value);
  if(input.dataset.check!==undefined){
    const n=Number(input.dataset.check);
    if(input.checked) checked.add(n); else checked.delete(n);
    updateCheckCount();
  }
});
document.addEventListener('input',ev=>{
  if(ev.target.id==='char-query'){characters.query=ev.target.value;characters.page=1;updateCharacters();}
  if(ev.target.id==='culture-query'){cultureQuery=ev.target.value;cultureCategory='全部';updateCulture();}
  if(ev.target.id==='collab-query'){crossQuery=ev.target.value;updateCollabs();}
});
const chapterArt={strategy:'sea-shot-1',timeline:'p3',design:'p6',world:'sea-shot-2',characters:'sea-chris-art',culture:'p5',tactics:'sea-shot-3',mobile:'sea-shot-0',visual:'sea-citrus-art',music:'sea-shot-4',sources:'sea-memory'};
for(const [id,key] of Object.entries(chapterArt)){const img=document.createElement('div');img.innerHTML=renderImage(key);const src=img.querySelector('img')?.getAttribute('src');if(src)document.getElementById(id).style.setProperty('--scene','url("'+src+'")');}
window.addEventListener('hashchange',navigate);
const songbook=[["I · Warsong", "Introduction", "https://dn801301.us.archive.org/0/items/md_music_warsong/01%20-%20Introduction%20-%20Hiroshi%20Fujioka.mp3", "md_music_warsong"], ["I · Warsong", "Title ~ Player Phase 4", "https://dn801301.us.archive.org/0/items/md_music_warsong/02%20-%20Title%20~%20Player%20Phase%204%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Scenario Prologue", "https://dn801301.us.archive.org/0/items/md_music_warsong/03%20-%20Scenario%20Prologue%20-%20Isao%20Mizoguchi.mp3", "md_music_warsong"], ["I · Warsong", "Friendly Fight (Player Phase 1)", "https://dn801301.us.archive.org/0/items/md_music_warsong/04%20-%20Friendly%20Fight%20%28Player%20Phase%201%29%20-%20Hiroshi%20Fujioka.mp3", "md_music_warsong"], ["I · Warsong", "Hard Battle (Enemy Phase 1)", "https://dn801301.us.archive.org/0/items/md_music_warsong/05%20-%20Hard%20Battle%20%28Enemy%20Phase%201%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Kingdom Knight (Player Phase 2)", "https://dn801301.us.archive.org/0/items/md_music_warsong/06%20-%20Kingdom%20Knight%20%28Player%20Phase%202%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Enemy Attack (Enemy Phase 2)", "https://dn801301.us.archive.org/0/items/md_music_warsong/07%20-%20Enemy%20Attack%20%28Enemy%20Phase%202%29%20-%20Isao%20Mizoguchi.mp3", "md_music_warsong"], ["I · Warsong", "Scramble (Enemy Phase 3)", "https://dn801301.us.archive.org/0/items/md_music_warsong/08%20-%20Scramble%20%28Enemy%20Phase%203%29%20-%20Hiroshi%20Fujioka.mp3", "md_music_warsong"], ["I · Warsong", "Thought of the Holy (Player Phase 3)", "https://dn801301.us.archive.org/0/items/md_music_warsong/09%20-%20Thought%20of%20the%20Holy%20%28Player%20Phase%203%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Scenario Complete", "https://dn801301.us.archive.org/0/items/md_music_warsong/10%20-%20Scenario%20Complete%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Ending Theme (Part 1)", "https://dn801301.us.archive.org/0/items/md_music_warsong/11%20-%20Ending%20Theme%20%28Part%201%29%20-%20Hiroshi%20Fujioka.mp3", "md_music_warsong"], ["I · Warsong", "Ending Theme (Part 2)", "https://dn801301.us.archive.org/0/items/md_music_warsong/12%20-%20Ending%20Theme%20%28Part%202%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Game Over", "https://dn801301.us.archive.org/0/items/md_music_warsong/13%20-%20Game%20Over%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Unused (Sound Code 04)", "https://dn801301.us.archive.org/0/items/md_music_warsong/14%20-%20Unused%20%28Sound%20Code%2004%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_warsong"], ["I · Warsong", "Unused (Sound Code 05)", "https://dn801301.us.archive.org/0/items/md_music_warsong/15%20-%20Unused%20%28Sound%20Code%2005%29%20-%20Hiroshi%20Fujioka.mp3", "md_music_warsong"], ["I · Warsong", "Unused (Sound Code 0F)", "https://dn801301.us.archive.org/0/items/md_music_warsong/16%20-%20Unused%20%28Sound%20Code%200F%29%20-%20Isao%20Mizoguchi.mp3", "md_music_warsong"], ["II · Mega Drive", "Opening Theme (Part 1)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/01%20-%20Opening%20Theme%20%28Part%201%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Opening Theme (Part 2)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/02%20-%20Opening%20Theme%20%28Part%202%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Main Theme of Langrisser", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/03%20-%20Main%20Theme%20of%20Langrisser%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Neo Holy War", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/04%20-%20Neo%20Holy%20War%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Leon", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/05%20-%20Leon%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Knights Errant", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/06%20-%20Knight%27s%20Errand%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Bargas", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/07%20-%20Bargas%20-%20Isao%20Mizoguchi.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "One's Side", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/08%20-%20One%27s%20Side%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Morgan", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/09%20-%20Morgan%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "No Surrender", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/10%20-%20No%20Surrender%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Jessica", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/11%20-%20Jessica%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Ancient Magic", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/12%20-%20Ancient%20Magic%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "The Evil Person", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/13%20-%20The%20Evil%20Person%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Enemy Reinforcements", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/14%20-%20Enemy%20Reinforcements%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Riana", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/15%20-%20Riana%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Fight it Out", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/16%20-%20Fight%20it%20Out%20-%20Isao%20Mizoguchi.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Eggbert", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/17%20-%20Eggbert%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "The Legend of Sword", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/18%20-%20The%20Legend%20of%20Sword%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Shop", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/19%20-%20Shop%20-%20Isao%20Mizoguchi.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Imelda", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/20%20-%20Imelda%20-%20Isao%20Mizoguchi.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "The Dark Princess", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/21%20-%20The%20Dark%20Princess%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Bosel", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/22%20-%20Bosel%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Aniki", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/23%20-%20Aniki%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Soldier", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/24%20-%20Soldier%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Bernhardt", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/25%20-%20Bernhardt%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "The Last Battle", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/26%20-%20The%20Last%20Battle%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Ending Theme (Part 1)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/27%20-%20Ending%20Theme%20%28Part%201%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "A Story Forever (Part 1)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/28%20-%20A%20Story%20Forever%20%28Part%201%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "A Story Forever (Part 2)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/29%20-%20A%20Story%20Forever%20%28Part%202%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Ending Theme (Part 4)", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/30%20-%20Ending%20Theme%20%28Part%204%29%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["II · Mega Drive", "Requiem", "https://dn601300.us.archive.org/0/items/md_music_langrisser_ii/31%20-%20Requiem%20-%20Noriyuki%20Iwadare.mp3", "md_music_langrisser_ii"], ["千年纪 · Dreamcast", "Opening", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/01%20Opening.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Title", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/02%20Title.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Character Select", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/03%20Character%20Select.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle with the Party of Light", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/04%20Battle%20with%20the%20Party%20of%20Light.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Strategy Map , Taj", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/05%20Strategy%20Map%20%2C%20Taj.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Strategy Map , Sallune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/06%20Strategy%20Map%20%2C%20Sallune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Strategy Map , Nei", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/07%20Strategy%20Map%20%2C%20Nei.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Strategy Map , Masaribba", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/08%20Strategy%20Map%20%2C%20Masaribba.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Strategy Map , Lumatie", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/09%20Strategy%20Map%20%2C%20Lumatie.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Taj", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/10%20Event%20%2C%20Taj.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Sallune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/11%20Event%20%2C%20Sallune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Nei", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/12%20Event%20%2C%20Nei.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Masaribba", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/13%20Event%20%2C%20Masaribba.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Lumatie", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/14%20Event%20%2C%20Lumatie.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Event , Others", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/15%20Event%20%2C%20Others.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Save , Load", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/16%20Save%20%2C%20Load.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Game Over", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/17%20Game%20Over.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Plain", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/18%20Battle%20Map%20%2C%20Plain.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , River (Bridge)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/19%20Battle%20Map%20%2C%20River%20%28Bridge%29.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Desert", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/20%20Battle%20Map%20%2C%20Desert.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Coast,At Sea", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/21%20Battle%20Map%20%2C%20Coast%2CAt%20Sea.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Snow Plain", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/22%20Battle%20Map%20%2C%20Snow%20Plain.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Swamp", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/23%20Battle%20Map%20%2C%20Swamp.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Desert Land", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/24%20Battle%20Map%20%2C%20Desert%20Land.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Forest", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/25%20Battle%20Map%20%2C%20Forest.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle with Libras", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/26%20Battle%20with%20Libras.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Party of Light Event", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/27%20Party%20of%20Light%20Event.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Victory", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/28%20Battle%20Map%20%2C%20Victory.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Defeat", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/29%20Battle%20Map%20%2C%20Defeat.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle Map , Draw", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/30%20Battle%20Map%20%2C%20Draw.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Epilogue (Ending Event)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/31%20Epilogue%20%28Ending%20Event%29%20-%20Taj.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Epilogue (Ending Event)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/32%20Epilogue%20%28Ending%20Event%29%20-%20Sallune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Epilogue (Ending Event)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/33%20Epilogue%20%28Ending%20Event%29%20-%20Nei.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Epilogue (Ending Event)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/34%20Epilogue%20%28Ending%20Event%29%20-%20Masaribba.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Epilogue (Ending Event)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/35%20Epilogue%20%28Ending%20Event%29%20-%20Lumatie.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Libras Event", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/36%20Libras%20Event.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle with Ysyarar", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/37%20Battle%20with%20Ysyarar.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Pigeon (Game Version)", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/38%20Pigeon%20%28Game%20Version%29.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/39%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/40%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/41%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/42%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/43%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Unused Game Tune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%201/44%20Unused%20Game%20Tune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Title", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/01%20Title.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Selected Characters", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/02%20Selected%20Characters.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle of the Mark1", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/03%20Battle%20of%20the%20Mark1.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle of the Mark2", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/04%20Battle%20of%20the%20Mark2.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Fight a Battle, Against Libras", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/05%20Fight%20a%20Battle%2C%20Against%20Libras.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Battle At The Castle", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/06%20Battle%20At%20The%20Castle.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Fight It Out the Game", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/07%20Fight%20It%20Out%20the%20Game.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Theme of Taj", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/08%20Theme%20of%20Taj.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Theme of Sallune", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/09%20Theme%20of%20Sallune.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Theme of Nei", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/10%20Theme%20of%20Nei.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Theme of Masaribba", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/11%20Theme%20of%20Masaribba.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Theme of Lumatie", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/12%20Theme%20of%20Lumatie.mp3", "neca-30012-3"], ["千年纪 · Dreamcast", "Title Reprise", "https://dn601701.us.archive.org/0/items/neca-30012-3/Langrisser%20Millenium%20File/Disc%202/13%20Title%20Reprise.mp3", "neca-30012-3"], ["手游 · 官方试听", "Salvation ('Langrisser Mobile' Original Soundtrack)", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/bd/80/b8/bd80b834-1cc9-c99e-d7ad-d15a728dd475/mzaf_1639654930755322271.plus.aac.p.m4a", "https://music.apple.com/jp/album/salvation-langrisser-mobile-original-soundtrack/1688128153?i=1688128154&uo=4"], ["手游 · 官方试听", "Forgotten Memories", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/23/0f/8b/230f8b26-44c2-fd1c-772b-7cec7350bf12/mzaf_2229398945396043924.plus.aac.p.m4a", "https://music.apple.com/jp/album/forgotten-memories/1698626866?i=1698626867&uo=4"], ["手游 · 官方试听", "Forgotten Memories (Short Version)", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b9/e8/0e/b9e80e8d-aeb8-1b6e-d76d-dc7eddce234e/mzaf_1366811677947790158.plus.aac.p.m4a", "https://music.apple.com/jp/album/forgotten-memories-short-version/1698626866?i=1698626869&uo=4"], ["手游 · 官方试听", "Forgotten Memories (Instrumental)", "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/5e/dc/8f/5edc8f9a-dc12-cb0a-af0f-90f9552376b8/mzaf_8568268525395887617.plus.aac.p.m4a", "https://music.apple.com/jp/album/forgotten-memories-instrumental/1698626866?i=1698626868&uo=4"]];

const deck=document.getElementById('soundEngine');const player=new Plyr(deck,{controls:['play'],loadSprite:false,iconUrl:'',storage:{enabled:false},keyboard:{global:false},volume:.4,i18n:{play:'播放',pause:'暂停',seek:'播放进度'}});
deck.volume=.4;let song=songbook.findIndex(t=>t[1]==='Knights Errant'),waiting=false,failed=false;
const first36=song,sea36=songbook.length;
songbook.push(['剑之海 · 官网','剑之海 · 官网背景音乐','assets/audio/aud_08e2e2a9a8.mp3','https://jzh.zlongame.com/']);
const aniki40=songbook.findIndex(t=>t[1]==='Aniki');
songbook[aniki40][2]='assets/audio/aud_16dfff0b64.mp3';
let before40=null,resume40=false,audioTicket40=0;
function visit40(target,sub){
  const temple=target==='muscle', playing=temple&&(sub==='play'||/^[0-3]$/.test(sub));
  if(!temple||playing)close40();
  if(!temple&&before40){
    const prev=before40;before40=null;resume40=false;
    chooseSong(prev.index,true,prev.at,prev.play);return;
  }
  if(!temple)return;
  if(!before40){
    before40={index:song,at:deck.currentTime,play:!deck.paused||waiting||deck.readyState===0&&!failed};
    chooseSong(aniki40,true,0,!playing);
    resume40=playing;
  }else if(playing&&!document.body.classList.contains('playing38')){
    resume40=!deck.paused||waiting;waiting=false;deck.pause();
  }else if(!playing&&resume40){resume40=false;startSong(true)}
}
const egg40=document.getElementById('iron40');
let stop40=null,code40=0,delay40;
const keys40=['ArrowLeft','ArrowRight','Enter','KeyC'];
function reset40(){
 clearTimeout(delay40);code40=0;
 document.querySelectorAll('[data-code40]').forEach(b=>b.classList.remove('lit40'));
}
function close40(){
 reset40();if(egg40.open)egg40.close();
 stop40?.();stop40=null;
}
function tap40(k){
 if(k!==keys40[code40])reset40();
 if(k!==keys40[code40])return;
 document.querySelector('[data-code40="'+k+'"]')?.classList.add('lit40');
 clearTimeout(delay40);delay40=setTimeout(reset40,4500);
 if(++code40===keys40.length){
  reset40();if(waiting)startSong(true);
  egg40.showModal();stop40=iron40Game();
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-code40]');
 if(b&&activeView==='muscle'&&!egg40.open)tap40(b.dataset.code40);
});
window.addEventListener('keydown',ev=>{
 if(activeView!=='muscle'||egg40.open||document.body.classList.contains('playing38')||document.querySelector('dialog[open]')||ev.altKey||ev.metaKey||ev.ctrlKey||ev.isComposing||ev.target.closest('input,textarea,select,[contenteditable=true]'))return;
 const k=ev.key.toLowerCase()==='c'||ev.code==='KeyC'?'KeyC':ev.key;
 if(!code40&&k!=='ArrowLeft')return;
 if(keys40.includes(k)){ev.preventDefault();ev.stopImmediatePropagation()}
 if(!ev.repeat)tap40(k);
},true);
egg40.addEventListener('cancel',e=>{e.preventDefault();close40()});
egg40.addEventListener('click',e=>{if(e.target===egg40||e.target.closest('[data-exit40]'))close40()});
function iron40Game(){
 const q=s=>egg40.querySelector(s),canvas=q('.pit40 canvas'),ctx=canvas.getContext('2d'),nextCtx=q('.next40 canvas').getContext('2d'),fans=q('.crowd40').getContext('2d');
 let W=9;const H=22,U=30,colors=['#4de7fc','#ffda46','#c27bff','#ff9840','#598cff','#54e5a0','#ff5969'];
 // All geometry, including the preview and landing outline, derives from the same four cells.
 const shapes=[
  [[0,0],[1,0],[2,0],[3,0]], // I
  [[0,0],[1,0],[0,1],[1,1]], // O
  [[0,0],[1,0],[2,0],[1,1]], // T
  [[0,0],[0,1],[0,2],[1,2]], // L
  [[1,0],[1,1],[0,2],[1,2]], // J
  [[1,0],[2,0],[0,1],[1,1]], // S
  [[0,0],[1,0],[1,1],[2,1]]  // Z
 ];
 const spanOf=(m,d)=>1+Math.max(...m.map(p=>p[d]));
 let serial=0;
 const row=()=>Array(W).fill(-1),bag=[];
 // Compare legal landing profiles on a copy, leaving the live board and preview untouched.
 function fit49(v){
  let m=shapes[v],best=-Infinity;
  for(let rot=0;rot<(v===1?1:[0,5,6].includes(v)?2:4);rot++){
   const height=spanOf(m,1),width=spanOf(m,0);
   for(let x=0;x<=W-width;x++){
    let y=0;
    const fits=dy=>m.every(([a,b])=>board[dy+b]?.[x+a]===-1);
    if(!fits(0))continue;
    while(fits(y+1))y++;
    const copy=board.map(r=>r.slice());
    for(const [a,b] of m)copy[y+b][x+a]=1;
    const keep=copy.filter(r=>r.includes(-1)),full=H-keep.length;
    let holes=0,rough=0,lastHeight=0,peak=0,sum=0;
    for(let col=0;col<W;col++){
     let h=0;
     for(let j=0;j<keep.length;j++){
      if(keep[j][col]!==-1){if(!h)h=keep.length-j}
      else if(h)holes++
     }
     if(col)rough+=Math.abs(h-lastHeight);
     lastHeight=h;sum+=h;peak=Math.max(peak,h)
    }
    best=Math.max(best,full*55+full*full*9-holes*14-rough*1.5-peak*3-sum*.35+y*.25)
   }
   m=m.map(([x,y])=>[height-1-y,x])
  }
  return best
 }
 function roll(){
  if(!bag.length){bag.push(...shapes.keys());for(let j=bag.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[bag[j],bag[r]]=[bag[r],bag[j]]}}
  const top=board.findIndex(r=>r.some(v=>v!==-1));
  if(top<0&&round===0&&bag.length===7){
    const easy=bag.filter(v=>[0,1,2].includes(v));
    return bag.splice(bag.indexOf(easy[Math.floor(Math.random()*easy.length)]),1)[0]
  }
  const chance=[.86,.72,.52,.33,.17][Math.min(round,4)];
  if(top>=0&&bag.length>1&&Math.random()<Math.min(.97,chance+(top<8?.12:0))){
   let best=-Infinity,idx=bag.length-1;
   bag.forEach((v,i)=>{const merit=fit49(v)+Math.random()*2;if(merit>best){best=merit;idx=i}});
   return bag.splice(idx,1)[0]
  }
  return bag.pop()
 }
 let board,pair,next,score,lines,mode,timer=0,frame=0,last=0,pop=[],combo=0,hold=0;
 let lockTime=0,burst=[],gold=0,goal=0,awaken=0,won=false,tagTime=0,tag='',runId,ranked=false;
 let sound=!deck.muted&&deck.volume>0&&(!deck.paused||waiting),returnSong=!deck.paused||waiting;
 const audio=new (window.AudioContext||window.webkitAudioContext)(),master=audio.createGain();
 master.gain.value=sound?.23:0;master.connect(audio.destination);
 const samples=['assets/audio/aud_0fa0b3478f.mp3','assets/audio/aud_7e02e71475.mp3','assets/audio/aud_fb67f31b7b.mp3','assets/audio/aud_4280fb76ad.mp3'].map(src=>new Audio(src));
 const prize43=q('.prize43');
 let hits43=0;
 samples.push(new Audio('assets/audio/aud_6844ae21d3.mp3'),new Audio('assets/audio/aud_8f11d8ac22.mp3'),new Audio('assets/audio/aud_7f7335fd2d.mp3'),new Audio('assets/audio/aud_0be589e7f0.mp3'),new Audio('assets/audio/aud_0a92f0e7f4.mp3'),new Audio('assets/audio/aud_33dbcbc1f8.mp3'),new Audio('assets/audio/aud_33711e4c8f.mp3'));
 function reward43(){
  const main=[
   ['Ⅱ','兄贵出场！','标题里的两位大哥',0],
   ['🎤','麦克风到手！','呗园 · 快掩护我',1],
   ['💪','练兵材料到手','兄贵健身房',2],
   ['笑','找到隐藏道具！','筋肉（笑）城',0],
   ['🌿','抓到兄贵宝宝！','剑之海',1]
  ];
  const [icon,title,sub,sample]=combo===3?['photo','歪みねぇな！','比利王 · 三连消',3]:
    combo===4?['🍌','香蕉君登场','四连消 · 舞曲时间',4]:
    won&&tag.includes('+1500')?['🏆','黄金冠军','神殿挑战成功',6]:
    pop.length>=2||combo>=2?['Ⅱ','双倍兄贵！','筋肉神殿 · 合体',5]:main[hits43++%main.length];
  prize43.innerHTML=(icon==='photo'?'<img alt="比利·海灵顿 · Danny Choo 摄，CC BY-SA 2.0" src="'+portrait43+'">':'<i>'+icon+'</i>')+'<div>'+title+'<small>'+sub+'</small></div>';
  prize43.hidden=false;voice(4+sample);
  if(combo===4){beat=0;beatMs=0;tone(660,.26,'square',.15,1320)}
 }
 let beat=0,beatMs=0;
 function tone(f,d,type='square',gain=.18,to=f){
  if(!sound)return;
  const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.01)
 }
 const noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
 const wave=noise.getChannelData(0);for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1;
 function hiss(d,f,vol){
  if(!sound)return;
  const src=audio.createBufferSource(),g=audio.createGain(),b=audio.createBiquadFilter(),t=audio.currentTime;
  src.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=.9;
  src.connect(b);b.connect(g);g.connect(master);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);src.start();src.stop(t+d)
 }
 function voice(i){
  if(!sound)return;
  samples.forEach(s=>{if(!s.paused)s.pause()});const a=samples[i];a.currentTime=0;a.volume=.44;a.playbackRate=i===0?.84:1.04;a.play().catch(()=>{})
 }
 function jam(dt){
  beatMs-=dt;if(beatMs>0||!sound)return;
  beatMs=30000/(gold?174:awaken?160:128);
  const n=beat++%32,f=[82.41,65.41,98,73.42][n>>3];
  if(n%4===0||n%8===5)tone(148,.19,'sine',.8,39);
  if(n%4===2)hiss(.21,1650,.6);
  hiss(.07,7600,.27);
  tone(f*(n%4===3?2:1),.21,'sawtooth',.32);
  if([0,3,6].includes(n%8)){tone(f*2,.34,'sawtooth',.21);tone(f*3,.32,'sawtooth',.18)}
  if(n%2||awaken)tone(f*[4,6,8,9,8,6,5,6][n%8],.22,'square',.11);
  if(n===31&&beat%128===0)voice(3)
 }
 function beginMusic(){if(sound){audio.resume().catch(()=>{});waiting=false;deck.pause()}}
 beginMusic();
 function today(){const t=new Date();return 'muscle49-'+t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()}
 function list(){try{return JSON.parse(localStorage.getItem(today())||'[]')}catch{return []}}
 function save(){
  if(!score)return;
  const l=list().filter(r=>r.id!==runId);l.push({id:runId,s:score,n:lines});
  l.sort((a,b)=>b.s-a.s);try{localStorage.setItem(today(),JSON.stringify(l.slice(0,5)))}catch{}
 }
 const moves45=[
 ['兰古丽萨·圣裁','横扫底部 1–6 排，每命中一拍多扫一排。'],
 ['青龙骑士·突击','贯穿落点所在的 1–6 列，适合打通深井。'],
 ['魔剑·暗蚀','引爆落点附近 3×3 至 8×8 区域。']
 ];
 const gifts45=[
 ['魔导石','大招的基础范围扩大一格。'],
 ['光辉军需','每两次落块额外攒一点能量。'],
 ['重装护卫','施放技能后，下一次落块不会断连。'],
 ['卡尔萨斯的荣光','每次消行与破块的肌肉量提高 50%。'],
 ['疾风结界','普通拼块下降间隔延长 13%。'],
 ['破邪之力','技能每打碎一格，多拿 40 肌肉量。'],
 ['女神的恩赐','自然消行时，每行额外回复一点能量。'],
 ['光辉觉醒','每次晋级后获得十二秒觉醒加成。'],['兄贵应援','兄贵更常帮忙，补给时多得一点能量。'],['星印传承','缩短星印出现的间隔，技能和消行都能引爆。']
 ];
 const draft=q('.draft45'),power=q('[data-act40=power]'),counter=q('.meter45');
 let move45=-1,lv,energy,until,giant,round,options45,guard,after45,flash45,trail45;
 function fresh45(){
  rail47.hidden=true;magic49=null;history49='';slow49=0;commands49();flight48=drop48=warp48=null;lead48=0;bounty47.clear();q('.loot47').hidden=true;finish47=null;rail47.hidden=true;toast47.hidden=true;waves47=[];ally47='';force47=false;charged47=false;active47=1;widen47(9);
  move45=-1;lv=gifts45.map(()=>0);energy=0;until=8;turn46=0;event46=0;second46=null;shield46=false;freeze46=0;impact46=null;canvas.style.translate='';giant=null;round=0;guard=0;after45='';flash45=0;trail45=[];
  draft.hidden=true;prize43.hidden=true;
 }
 const rail47=q('.rail47'),beatCtx=rail47.getContext('2d'),toast47=q('.toast47');
 let steps47=0,limit47=0,change47=0,finish47=null,waves47=[],noticeTime47=0,mutated47=false;
 function notify47(label,kind='gold',duration=950){
  toast47.textContent=label;toast47.dataset.kind=kind;toast47.hidden=false;noticeTime47=duration;
  if(!reduced46)toast47.animate([{opacity:.4,transform:'scale(.86)'},{opacity:1,transform:'scale(1.08)',offset:.22},{transform:'scale(1)'}],{duration:250})
 }
 const chapter49=q('.chapter49'),warning49=q('.warning49'),upcoming49=q('.upcoming49');
 let magic49=null,delay49=0;
 function update46(){
  const rem=limit47-steps47,urgent=rem<=3;
  const hue=rem<0?'#ff644e':pair?.c===7?gems48[pair.kind]:colors[pair?.c??0];
  stage47.style.setProperty('--accent48',hue);
  panel46.dataset.alert=urgent?'red':'';
  panel46.innerHTML='剩余 <strong>'+Math.max(0,rem)+'</strong> 步';
  chapter49.textContent='第 '+(round+1)+' 关　'+phases[phase()];
  const upcoming=giant||finish47?'':until===1?'强化选择':orders[schedule46(turn46+1)];
  upcoming49.textContent=upcoming&&upcoming!==orders[0]?'下组 · '+upcoming:'';
  upcoming49.hidden=!upcoming49.textContent;
  const modes=['','易变 · '+(mutated47?'换姿完成':change47?'再走 '+Math.max(1,change47-steps47)+' 步换姿':'姿势锁定'),'急行 ×2.2','巨型 · '+(names48[pair?.kind]||'重装'),'双降 · 右侧自动','逆向　← 右移　→ 左移'];
  const danger=rem<0?'落地炸裂':rem===0?'再动一步炸裂':rem<=3?'即将超步':'';
  warning49.textContent=[modes[event46],danger].filter(Boolean).join(' ｜ ');
  warning49.hidden=!warning49.textContent;warning49.classList.toggle('danger49',urgent||event46===5);
  q('.shield49').textContent=shield46?'盾阵 · 双消破盾':'';
  q('.pad40').classList.toggle('reverse49',event46===5);
  q('[data-act40=left] small').textContent=event46===5?'右移':'左移';
  q('[data-act40=right] small').textContent=event46===5?'左移':'右移'
 }
 function drawMagic49(dt,live){
  const a=magic49;if(!a)return;
  if(live)a.t+=dt;
  const t=a.t/850;if(t>=1){magic49=null;return}
  const w=canvas.width,h=canvas.height;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,t*8,(1-t)*2);
  ctx.translate(a.x,a.y);
  const color=['#f8d15a','#80dcff','#da77fe'][a.type];
  function ray(x,y,X,Y,b,col){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=col;ctx.lineWidth=b;ctx.stroke()}
  function ring(r){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke()}
  const reach=1-Math.pow(1-t,4);
  if(!reduced46){
   if(a.type===0){
    for(let i=-1;i<=1;i++){const y=i*25;ray(-reach*w,y,reach*w,y,17*(1-t),color+'50');ray(-reach*w,y,reach*w,y,2,'#fff6c8')}
    ctx.rotate(t*.38);ring(58*reach);ring(82*reach)
   }else if(a.type===1){
    for(const x of [-35,0,35]){ray(x,-h*reach,x,h*reach,23*(1-t),color+'77');ray(x,-h*reach,x,h*reach,3,'#cffaff')}
    ctx.rotate(Math.PI/4);ring(72*reach)
   }else{
    ctx.rotate(t*2);ring(58*reach);ring(93*reach);
    for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ray(90*reach,0,-45*reach,78*reach,2,color)}
   }
   for(let i=0;i<22;i++){
    ctx.rotate(2*Math.PI/22);
    const r=(50+(i*61)%141)*reach;
    ray(r,0,r+19*(1-t),0,i%3?1:3,color)
   }
  }else ring(62);
  ctx.restore()
 }
 function step47(){
  steps47++;
  if(change47&&!mutated47&&steps47<change47&&change47-steps47<=3){notify47('换姿倒数 '+(change47-steps47),'gold',650);tone(360+steps47*33,.11,'triangle',.25)}
  if(change47&&!mutated47&&steps47>=change47){
   const candidates=shapes.map((m,i)=>i).filter(i=>i!==pair.c).sort(()=>Math.random()-.5);
   swap:for(const v of candidates)for(const dx of [0,-1,1,-2,2,3,-3]){
    const test={...pair,xy:shapes[v],c:v,rot:0,x:pair.x+dx};
    if(valid(test)){
     if(!reduced46)warp48={parts:cells(pair),t:0};pair=test;mutated47=true;notify47('换姿！ '+poseNames[v],'cyan');tone(435,.18,'triangle',.33,980);break swap
    }
   }
   if(!mutated47)change47=0;
  }
  if(steps47===limit47)notify47('再动一步就炸裂','red');
  if(steps47===limit47+1){notify47('超步！落地炸裂','red');tone(250,.19,'square',.2,70)}
  update46()
 }
 function scatter47(){
  const group=serial,origin=cells(pair),cols=origin.map(c=>c[0]);
  const min=Math.max(0,Math.min(...cols)-2),max=Math.min(second46?W-3:W-1,Math.max(...cols)+2);
  const bits=[],pic=document.createElement('canvas');pic.width=canvas.width;pic.height=canvas.height;
  tiles48(pic.getContext('2d'),origin,false,true);
  for(const [x,y] of origin){
   const choices=[];
   for(let col=min;col<=max;col++){
    const first=board.findIndex(r=>r[col]!==-1),landing=first<0?H-1:first-1;
    if(landing>=0)choices.push([col,landing])
   }
   if(!choices.length){bounty47.delete(group);state('end');stats();return false}
   const [cx,cy]=choices[Math.floor(Math.random()*choices.length)];
   const tile=document.createElement('canvas');tile.width=tile.height=30;
   tile.getContext('2d').drawImage(pic,x*30,y*30,30,30,0,0,30,30);
   bits.push({x:x*30+15,y:y*30+15,tx:cx*30+15,ty:cy*30+15,tile,spin:Math.random()<.5?-1:1,delay:Math.random()*95,lift:50+Math.random()*112,drift:Math.random()*120-60,hue:pair.c===7?gems48[pair.kind]:colors[pair.c]});
   board[cy][cx]={id:serial++*8+pair.c,chip:true,kind:pair.kind,flying:!reduced46,heavy:pair.c===7?group:undefined,sx:0,sy:0,rot:0};
   for(let i=0;i<8;i++)burst.push({x:x*30+15,y:y*30+15,dx:(cx-x)*90+Math.random()*120-60,dy:-Math.random()*220,life:.55})
  }
  if(!reduced46)flight48={elapsed:0,bits,parts:origin};
  hiss(.35,1150,.55);strike46(3,pair.x*30+24,pair.y*30+15,'炸裂');notify47('炸裂！碎块散落','red');return true
 }
 function chain47(cells47){
  const seen=new Set(),queue=[];
  function visit(x,y,d){
   const cell=board[y]?.[x],key=y*W+x;
   if(!cell||cell===-1||seen.has(key))return;
   seen.add(key);if(cell.star)queue.push([x,y,d]);
   if(d>0)board[y][x]=-1
  }
  for(const [x,y] of cells47)visit(x,y,0);
  let gain=0;
  for(const [x,y,d] of queue){
   gain+=120*(d+1);waves47.push({x,y,age:-d*115,depth:d+1});
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)visit(x+i,y+j,d+1)
  }
  if(queue.length){
   energy=Math.min(cap47,energy+Math.min(3,queue.length));score+=gain;
   notify47('星印爆连 ×'+queue.length+'  +'+gain,'gold',1200)
  }
 }
 function paint47(dt,live){
  if(live&&noticeTime47>0&&(noticeTime47-=dt)<=0)toast47.hidden=true;
  ctx.save();ctx.textAlign='center';ctx.font='bold 17px system-ui';
  board.forEach((row,y)=>row.forEach((v,x)=>{
   if(v.star){ctx.strokeStyle='#3a1326';ctx.lineWidth=4;ctx.strokeText('✦',x*30+16,y*30+21);ctx.fillStyle='#fff685';ctx.fillText('✦',x*30+16,y*30+21)}
  }));
  for(const w of waves47){
   if(live)w.age+=dt;if(w.age<0)continue;
   if(!w.played){tone(480+Math.min(7,w.depth)*90,.2,'triangle',.59,1260);w.played=true}
   const k=Math.min(1,w.age/430);
   ctx.globalAlpha=1-k;ctx.strokeStyle='#ffdc59';ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.arc(w.x*30+15,w.y*30+15,10+55*k,0,Math.PI*2);ctx.stroke()
  }
  waves47=waves47.filter(w=>w.age<430);ctx.restore()
 }
 const stage47=q('.stage40'),cap47=20;
 const art47=getComputedStyle(stage47,'::before').backgroundImage;for(const wing of stage47.querySelectorAll('.wingL47,.wingR47'))wing.style.backgroundImage=art47;
 const mass47=[
 ['###','###','#.#'],['####','##.#','#..#'],['..#..','#####','.###.','.###.'],['#####','#.#.#','#####','#...#'],['##..##','######','.####.','..##..'],['#######','..###..','..###..','.#####.','.#...#.']
 ].map(a=>a.flatMap((r,y)=>Array.from(r,(s,x)=>s==='#'?[x,y]:null).filter(Boolean)));
 function heavy47(n){return mass47[Math.min(mass47.length-1,Math.min(round,4)+(n>4&&round>0?1:0))]}
 let ally47='',charged47=false,active47=1,force47=false;
 function widen47(w){
  if(W<w){const offset=(w-W)/2;board=board.map(r=>[...Array(offset).fill(-1),...r,...Array(offset).fill(-1)])}
  W=w;canvas.width=W*30;canvas.height=H*30;ctx.imageSmoothingEnabled=false;
  stage47.style.setProperty('--span47','calc('+W*94/H+'% / var(--ratio49))');
  stage47.style.setProperty('--cols47',W);
  stage47.style.setProperty('--offset47',-(W-9)*.94+'%');
  stage47.classList.toggle('wide47',W>=13);
  if(W>9)notify47('兄贵扩场 · 每排 '+W+' 格','cyan',1650)
 }
 function prepare47(){
  const w=Math.min(15,9+2*Math.floor(round/2));
  if(w!==W)widen47(w);
  turn46=0;until=9;shield46=round>=2;
  ally47='';force47=false
 }
 function brothers47(){
  ally47='';
  if(round<2||event46||turn46!==5)return;
  const left=turn46===1;
  const friendly=Math.random()<.45+.12*lv[8];
  const name=left?'左侧兄贵':'右侧兄贵';
  if(friendly){
   if(left){energy=Math.min(cap47,energy+3+lv[8]);ally47=name+' · 能量 +'+(3+lv[8])}
   else {guard+=1;limit47+=3;ally47=name+' · 保连 / 步数 +3'}
  }else{
   if(left){limit47=Math.max(3,limit47-2);ally47=name+' · 捣乱 / 步数 −2'}
   else{force47=true;ally47=name+' · 捣乱 / 落速 ×1.6'}
  }
  const el=q(left?'.wingL47':'.wingR47');
  if(!reduced46)el.animate([{filter:'brightness(1)'},{filter:friendly?'brightness(2) saturate(1.4)':'sepia(1) brightness(1.6)'},{filter:'brightness(1)'}],{duration:850});
  notify47(ally47,friendly?'cyan':'red',1500)
 }
 const combo49=q('.combo49'),gauge49=q('.gauge49'),cast49=q('.cast49');
 const arts49=[['↓←↓→','疾风','重置步数'],['↓→↓←','时钟','停落 3 秒'],['←↓→↑','陨石','轰碎高点']];
 let history49='',slow49=0,armed49=-1;
 function commands49(input=''){
  history49=(history49+input).slice(-12);
  let best=-1;armed49=-1;
  const rows=arts49.map(([code,name,desc],idx)=>{
   let j=code.length-1;
   for(let i=history49.length-1;i>=0&&j>=0;i--)if(history49[i]===code[j])j--;
   if(j<0){
    let pos=history49.length;
    for(let n=code.length-1;n>=0;n--)pos=history49.lastIndexOf(code[n],pos-1);
    if(pos>best){best=pos;armed49=idx}
   }
   let hits=0;for(const k of history49)if(k===code[hits])hits++;
   return '<div><b>'+name+'</b><span><i>'+code.slice(0,hits)+'</i>'+code.slice(hits)+'</span><small>'+desc+'</small></div>'
  });
  combo49.innerHTML='<header>搓招　·　12 步内 + X</header>'+rows.join('')+'<output>'+(armed49>=0?'按 X · '+arts49[armed49][1]:history49||'方向键或 WASD')+'</output>';
  if(armed49>=0)combo49.querySelectorAll('div')[armed49].classList.add('armed49')
 }
 function special49(){
  if(armed49<0){notify47('按招式顺序输入，再按 X','cyan');return}
  const n=armed49;
  if(n===0){steps47=0;update46()}
  if(n===1){slow49=3000;lockTime=0;timer=0}
  if(n===2){
   const y=board.findIndex(r=>r.some(v=>v!==-1));
   if(y<0){notify47('场上还没有落块');return}
   const x=board[y].findIndex(v=>v!==-1),hit=[];
   for(let a=x;a<=Math.min(W-1,x+1);a++)for(let b=y;b<Math.min(y+2,H);b++)if(board[b][a]!==-1)hit.push([a,b]);
   chain47(hit);for(const [i,j] of hit)board[j][i]=-1;
   score+=hit.length*25;stats();strike46(2,x*30+15,y*30+15,'');
   magic49={t:0,type:2,x:x*30+15,y:y*30+15}
  }else magic49={t:0,type:n,x:(pair.x+.5*spanOf(pair.xy,0))*U,y:(pair.y+1)*U};
  notify47(arts49[n][1]+' · '+arts49[n][2],'cyan');tone(350,.3,'triangle',.55,1060);
  history49='';commands49()
 }
 function plan49(hits){
  const dest={...pair};while(valid({...dest,y:dest.y+1}))dest.y++;
  const level=active47-1+lv[0],size=Math.min(move45===0?H:W,1+level+hits+(move45===2?2:0));
  const cx=dest.x+Math.floor(spanOf(dest.xy,0)/2),cy=dest.y+spanOf(dest.xy,1)-1;
  const left=Math.min(W-size,Math.max(0,cx-Math.floor(size/2))),top=Math.min(H-size,Math.max(0,cy-Math.floor(size/2)));
  const x=move45===0?0:left,y=move45===0?H-size:move45===1?0:top;
  const w=move45===0?W:size,h=move45===1?H:size;
  const marked=[];
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(board[j][i]!==-1)marked.push([i,j]);
  return {x,y,w,h,marked,cx:move45===0?W/2-.5:cx,cy:move45===0?H-size/2-.5:cy,desc:['底部 '+h+' 排','落点 '+w+' 列','落点 '+w+'×'+h][move45]}
 }
 function preview49(){
  if(!pair||mode!=='run'||(!giant&&energy<cap47))return;
  const p=plan49(giant?.hits||0),m=plan49(5);
  ctx.save();ctx.fillStyle='#ffd67324';ctx.fillRect(p.x*U,p.y*U,p.w*U,p.h*U);
  ctx.strokeStyle='#ffd466';ctx.lineWidth=2;ctx.strokeRect(p.x*U+1,p.y*U+1,p.w*U-2,p.h*U-2);
  ctx.setLineDash([5,5]);ctx.strokeStyle='#fff2b2a0';ctx.strokeRect(m.x*U+1,m.y*U+1,m.w*U-2,m.h*U-2);ctx.restore()
 }
 function meter45(){
  const ready=energy>=cap47;
  power.disabled=mode!=='run'||(!giant&&!ready);
  power.querySelector('small').textContent=giant?'终拍':move45<0?'大招':moves45[move45][0];
  counter.textContent=giant?'跟拍':ready?'就绪':energy+'/20';
  power.style.setProperty('--fill45',100*energy/cap47+'%');
  stage47.classList.toggle('ready47',ready);
  power.classList.toggle('ready47',ready);
  const n=active47+lv[0]+(move45===2?2:0);
  const desc=['底部 '+n+'–'+(n+5)+' 排','落点 '+n+'–'+(n+5)+' 列','落点边长 '+n+'–'+(n+5)+' 格'][move45];
  gauge49.innerHTML='<header>'+(move45<0?'大招':moves45[move45][0])+'<b>'+(giant?'跟拍中':ready?'F 发动':energy+' / 20')+'</b></header><div>'+Array.from({length:20},(_,i)=>'<i class="'+(i<energy?'on':'')+'"></i>').join('')+'</div><small>'+(move45<0?'消行积攒能量':desc+' · 每拍 +1')+'</small>';
  power.title=move45<0?'选择大招':moves45[move45][1]+' '+gifts45.map(([n],i)=>lv[i]?n+'×'+lv[i]:'').filter(Boolean).join(' · ');
  if(ready&&!charged47){tone(660,.32,'triangle',.42,1320);tone(987,.45,'sine',.32,1480);notify47('F · 大招就绪','gold',1200)}
  charged47=ready
 }
 function offer45(){
  mode='draft';prize43.hidden=true;q('.veil40').hidden=true;draft.hidden=false;q('.pad40').inert=true;
  const opening=move45<0;
  const pool=gifts45.map((_,i)=>i).filter(i=>lv[i]<[2,2,2,Infinity,2,Infinity,2,1,3,2][i]);
  options45=opening?[0,1,2]:active47<3?[-1]:[];
  while(options45.length<3&&pool.length)options45.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  draft.innerHTML='<small>POWER CLUB　✦　'+(opening?'入场':('第 '+round+' 关'))+'</small><b>'+(opening?'选择主动技':'破阵 · 叠加强化')+'</b><p>'+(opening?'攒满 20 格按 F · 五拍命中越多，清除范围越大':'主动技　'+moves45[move45][0]+'  Lv.'+active47)+'</p>'+options45.map((v,i)=>{
   const [name,desc]=opening?moves45[v]:v<0?[moves45[move45][0],'扩大清场范围，提升技能得分。']:gifts45[v];
   const level=opening?1:v<0?active47+1:lv[v]+1;
   return '<button data-act40="pick'+i+'"><em>'+(i+1)+'</em><strong>'+(opening||v<0?'主动':'被动')+' · '+name+'　Lv.'+level+'</strong><span>'+desc+'</span></button>'
  }).join('')+'<small>'+(opening?'金线内按 A / S / D / F　·　实线为保底范围，虚线为上限':'被动可叠加 · 暂停查看本局组合')+'</small>';
  draft.querySelector('button').focus({preventScroll:true});meter45()
 }
 const bounty47=new Map();
 let prizeTime47=0;
 function pay47(){
  if(!bounty47.size)return;
  const count=new Map();
  for(const row of board)for(const v of row)if(v.heavy!==undefined)count.set(v.heavy,(count.get(v.heavy)||0)+1);
  let gain=0,completed=0,refund=0;
  for(const [id,r] of bounty47){
   const n=count.get(id)||0;
   gain+=(r.left-n)*25;r.left=n;
   if(!n){completed++;gain+=r.size*60;refund+=Math.ceil(r.size/5);bounty47.delete(id)}
  }
  if(gain){
   score+=gain;energy=Math.min(cap47,energy+refund);
   q('.loot47').hidden=false;prizeTime47=1850;
   q('.loot47').textContent=completed?'异形全破 ×'+completed+'　+'+gain+'　能量 +'+refund:'异形击破　+'+gain;
   tone(completed?750:550,.28,'triangle',.4,completed?1550:900);
  }
 }
 function pick45(i){
  if(mode!=='draft'||!Number.isInteger(options45[i]))return;
  const first=move45<0;
  if(first)move45=options45[i];else if(options45[i]<0)active47++;else lv[options45[i]]++;
  draft.hidden=true;q('.pad40').inert=false;beginMusic();tone(460,.2,'square',.13,950);
  if(first){state('run');tag='F · '+moves45[move45][0];tagTime=2000}
  else {prepare47();if(lv[7])awaken=12000;spawn()}
  meter45()
 }
 const phases=['边境哨战','青龙突袭','重装军阵','双翼夹击','魔剑狂潮'];
 const orders=['普通','易变','急行 ×2.2','巨型','双降','左右反转'];
 const reduced46=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let turn46,event46,budget46,second46,impact46,freeze46,shield46;
 const phase=()=>Math.min(4,round);
 const panel46=q('.orders46');
 function schedule46(turn){
  const plans=[
   [0,0,0,0,0,0,0,0],
   [0,0,0,3,0,0,0,0,0],
   [0,0,1,0,0,0,3,0,0],
   [0,2,0,0,3,0,0,1,0],
   [0,3,0,5,0,0,4,0,0],
   [0,2,0,4,0,3,0,5,0],
   [0,1,0,5,0,3,0,4,0],
   [0,4,0,2,0,5,0,3,0]];
  const p=plans[round<5?round:5+(round-5)%3];
  return p[turn%p.length]
 }
 function blitz46(){
  return Math.max(155,([630,525,450,360,285][phase()]-Math.min(60,lines*2))*(event46===2?.455:1)*(gold?.75:awaken?.88:1)*(1+lv[4]*.13)*(force47?.625:1)*(giant?1.45:1))
 }
 function strike46(power,x,y,message){
  impact46={power,x,y,message,time:0};freeze46=giant?0:power===3?92:power===2?54:24;
  tone(power===3?245:145,.17,'sine',power*.36,35);
  tone(380+power*130,.09,'triangle',.31,80);hiss(.045*power,2300,.31*power);
  if(power>1)tone(74,.34,'sawtooth',.27,32);
 }
 function paint46(dt,live){
  if(!impact46)return;
  const a=impact46;if(live)a.time+=dt;
  const k=a.time/425;
  if(k>=1){impact46=null;canvas.style.translate='';return}
  const kick=reduced46?0:Math.max(0,1-k*3)*a.power*2;
  canvas.style.translate=Math.round(Math.sin(k*52)*kick)+'px '+Math.round(Math.cos(k*46)*kick)+'px';
  ctx.save();ctx.translate(a.x,a.y);ctx.globalAlpha=1-k;
  ctx.strokeStyle=a.power===3?'#ffce4e':'#8dfaff';ctx.lineWidth=3*(1-k);
  if(!reduced46){
   ctx.beginPath();ctx.arc(0,0,10+105*k,0,2*Math.PI);ctx.stroke();
   for(let i=0;i<16;i++){ctx.rotate(Math.PI/8);ctx.fillStyle=i%2?'#fff6cc':'#ff9042';ctx.fillRect(12+k*(62+i%3*25),-1,(1-k)*a.power*8,3)}
  }
  ctx.restore()
 }
 const brigade46=['步兵','枪兵','骑兵','破阵'],keys46=['A','S','D','F'],enemy46=['枪兵','骑兵','步兵','巨像'];
 function born45(){
  const stage=phase(),count=5,seq=Array.from({length:count},()=>Math.floor(Math.random()*3));
  seq[count-1]=3;
  const gap=[850,790,740,695,640][stage];
  giant={seq,gap,window:[240,220,205,195,180][stage],clock:0,first:2050,i:0,beats:-3,hits:0,perfect:0,label:'',result:[],flash:0,size:stage<2?3:4,x:3,y:1};
  energy=0;history49='';commands49();rail47.hidden=false;prize43.hidden=true;tagTime=0;freeze46=0;update46();
  tone(147,.5,'sawtooth',.14,50)
 }
 function check46(key){
  const g=giant;if(!g||!['run','pop'].includes(mode)||g.i>=g.seq.length)return;
  const diff=g.clock-g.first-g.i*g.gap;
  if(diff< -g.gap*.5)return;
  const ok=key===g.seq[g.i]&&Math.abs(diff)<=g.window,crit=ok&&Math.abs(diff)<=g.window*.45;
  g.label=crit?'完美！':ok?'命中':key<0?'漏拍':key!==g.seq[g.i]?'错兵':'抢拍';
  g.flash=320;g.result.push(crit?2:ok?1:0);g.i++;
  if(ok){g.hits++;if(crit)g.perfect++;strike46(crit?3:2,W*15,100,g.label);const pts=crit?260:100;score+=pts;stats();notify47((crit?'完美！':'命中！')+' '+plan49(g.hits).desc,'cyan',450);tone(crit?880:660,.25,'triangle',.52,crit?1760:990);for(let j=0;j<24;j++)burst.push({x:W*15,y:110,dx:Math.random()*440-220,dy:Math.random()*W*30-200,life:.48})}
  else{tone(123,.19,'square',.23,54);hiss(.16,560,.24)}
  if(g.i===g.seq.length)g.end=g.clock+520
 }
 function tick45(dt){
  const g=giant;g.clock+=dt;g.flash=Math.max(0,g.flash-dt);
  const b=Math.floor((g.clock-g.first)/g.gap);
  if(b>g.beats&&b<g.seq.length){tone(210,.14,'sine',.72,55);hiss(.08,3400,.32);g.beats=b}
  if(g.i<g.seq.length&&g.clock>g.first+g.i*g.gap+g.window)check46(-1);
  if(g.end&&g.clock>=g.end)finish46()
 }
 function finish46(){
  const g=giant;giant=null;rail47.hidden=true;beatMs=0;beat=0;
  if(g.hits===5){awaken=Math.max(4500,awaken);voice(1)}
  fire45(g.hits);update46()
 }
 function show45(){
  const g=giant,c=beatCtx,unit=g.seq[Math.min(g.i,g.seq.length-1)];
  c.fillStyle='#08112afc';c.fillRect(0,0,320,290);c.textAlign='center';
  const text=(s,y,size,col)=>{c.fillStyle=col;c.font='900 '+size+'px system-ui';c.fillText(s,160,y,305)};
  text(moves45[move45][0]+'　'+g.hits+' / 5',29,19,'#ffce70');
  c.drawImage(athlete(1,0,g.flash>0),15,42,66,66);
  text(g.end?'结算':unit===3?'终拍':enemy46[unit]+'来袭',62,17,'#f6c9ac');
  text(keys46[unit]+'  '+brigade46[unit],102,35,'#fff9c9');
  const w=132*g.window/g.gap;
  c.fillStyle='#203957';c.fillRect(4,124,312,48);c.fillStyle='#997145';c.fillRect(160-w,124,w*2,48);
  c.fillStyle='#ffe18d';c.fillRect(158,113,4,70);
  g.seq.forEach((v,i)=>{
   const x=160+(g.first+i*g.gap-g.clock)*132/g.gap;
   if(x<-20||x>340)return;
   c.fillStyle=i>=g.i?'#ffe9b1':g.result[i]?'#7fffb8':'#fa6958';c.fillRect(x-17,131,34,34);
   c.fillStyle='#0d162d';c.font='900 22px monospace';c.fillText(keys46[v],x,156)
  });
  text(g.flash?g.label:'金区按键 · 末拍 F',209,22,g.flash&&g.result.at(-1)===0?'#ff825e':'#8afbeb');
  text(g.seq.map((v,i)=>i<g.i?g.result[i]?'✓':'×':keys46[v]).join('   '),245,21,'#ffe4ac');
  text('当前范围 · '+plan49(g.hits).desc,276,17,'#ffe5ae');c.restore()
 }
 function fire45(hits){
  const {cx,cy,marked,desc}=plan49(hits);
  magic49={t:0,type:move45,x:(cx+.5)*U,y:(cy+.5)*U};
  flash45=0;noticeTime47=0;toast47.hidden=true;trail45=marked.slice();chain47(marked);

  for(const [x,y] of marked)board[y][x]=-1;
  strike46(3,cx*30+15,Math.max(30,cy*30),moves45[move45][0]);
  const oldBoard=board;
  board=board.filter(r=>r.some(v=>v!==-1));
  while(board.length<H)board.unshift(row());
  if(!valid(pair)||(second46&&!valid(second46)))board=oldBoard;
  const gained=Math.round((marked.length*(35*active47+40*lv[5])*(1+hits*.2))*(1+.5*lv[3])*(gold?3:1)*(awaken?2:1));
  score+=gained;guard=lv[2];flash45=520;lockTime=0;timer=0;
  tag=moves45[move45][0]+' +'+gained;tagTime=2050;notify47(hits+'/5 · '+desc+' · 清除 '+marked.length+' 格 · +'+gained,'gold',1750);
  tone(90,.38,'sawtooth',.38,740);hiss(.45,1700,.5);
  for(const [x,y] of trail45)for(let i=0;i<5;i++)burst.push({x:x*30+15,y:y*30+15,dx:(Math.random()-.5)*310,dy:-Math.random()*235,life:.5});

  stats();meter45()
 }
 function fx45(dt,live){
  if(giant)show45();
  if(flash45<=0)return;
  if(live)flash45-=dt;
  ctx.save();ctx.globalAlpha=Math.max(0,flash45/520);ctx.fillStyle='#ffde75';
  for(const [x,y] of trail45){const k=15*(1-ctx.globalAlpha);ctx.fillRect(x*30+k,y*30+k,30-2*k,30-2*k)}
  ctx.textAlign='center';ctx.font='900 21px system-ui';ctx.lineWidth=5;ctx.strokeStyle='#23132c';
  ctx.restore()
 }

 function stats(){pay47();meter45();
  q('[data-score]').textContent=String(score).padStart(5,'0');q('[data-best]').textContent=Math.max(score,list()[0]?.s||0);q('[data-rows]').textContent=lines;
  q('[data-act40="sound"]').textContent=sound?'音乐开':'音乐关';
  if(until>1&&schedule46(turn46+1)===3){
   const m=heavy47(turn46+1);q('.next40 small').textContent=names48[mass47.indexOf(m)]+' · '+m.length+' 格';
   nextCtx.clearRect(0,0,120,90);nextCtx.save();const scale=Math.min(4/spanOf(m,0),3/spanOf(m,1));nextCtx.scale(scale,scale);
   piece40(nextCtx,m.map(([x,y])=>[x,y,7,x,y,0]));nextCtx.restore();return
  }
  q('.next40 small').textContent='下组 · '+poseNames[next];nextCtx.clearRect(0,0,120,90);
  const m=shapes[next],left=(4-spanOf(m,0))/2,top=(3-spanOf(m,1))/2;
  piece40(nextCtx,m.map(([x,y])=>[x+left,y+top,next,x,y,0]))
 }
 function state(m){
  mode=m;meter45();const active=m==='run'||m==='pop';
  q('.veil40').hidden=active;
  q('[data-act40="pause"]').disabled=m==='end';
  q('[data-act40="pause"]').textContent=m==='pause'?'继续':'暂停';
  if(!active){
   if(m==='end')save();
   q('.veil40 b').textContent=ranked?'今日肌肉量':m==='end'?'训练结束':m==='start'?'黄金神殿':'已暂停';
   q('.hint40').innerHTML=ranked?'<small>本机 · 今日前五</small>'+ (list().map((r,i)=>'<div>'+ (i+1)+'　'+Number(r.s)+'　'+Number(r.n)+' 行</div>').join('')||'<p>暂无纪录</p>'):m==='end'?'今日肌肉量　'+score+'<br>消除　'+lines+' 行':'填满横排即可消除<br>连续消除触发肌肉觉醒<br><br>一次消除两行，或累计消除六行，开启黄金神殿挑战';
   if(m==='pause'&&!ranked&&move45>=0){
   q('.hint40').innerHTML='<strong>主动 · '+moves45[move45][0]+' Lv.'+active47+'</strong><br>'+moves45[move45][1]+'<br>20 能量 · F 启动五拍。每中一拍扩大一格。<br>方向键或 WASD 搓招，12 次方向输入内按顺序完成，按 X 释放。<br><br>'+gifts45.map(([n],i)=>lv[i]?n+' ×'+lv[i]:'').filter(Boolean).join(' · ');
  }
  q('[data-act40="resume"]').textContent=ranked?'返回':m==='end'?'再来一局':m==='start'?'开始训练':'继续训练';
  }
 }
 function cells(a){return a.xy.map(([x,y])=>[x+a.x,y+a.y,a.c,x,y,a.rot||0,a.kind])}
 function valid(a){return cells(a).every(([x,y])=>x>=0&&x<W&&y>=0&&y<H&&board[y][x]===-1&&(!second46||a.escort||x<second46.x))}
 function move(dx,dy,r=false){
  const a={...pair,x:pair.x+dx,y:pair.y+dy};
  if(r){a.rot=((a.rot||0)+1)%4;const h=Math.max(...a.xy.map(p=>p[1]));a.xy=a.xy.map(([x,y])=>[h-y,x])}
  if(!valid(a))return false;pair=a;return true
 }
 function spawn(){
  second46=null;
  if(until===0){round++;offer45();return}
  event46=schedule46(turn46);
  steps47=0;mutated47=false;limit47=18-phase()+Math.floor((W-9)/2)+(event46===3?3:0);
  change47=event46===1?8:0;
  force47=false;ally47='';
  brothers47();
  const heavy=event46===3,m=heavy?heavy47(turn46):shapes[next];
  if(event46) {
   notify47(heavy?names48[mass47.indexOf(m)]+' · '+m.length+' 格':event46===4?'双降 · 右侧自动落下':event46===1?'第 8 步换姿':event46===5?'左右反转 · 仅此一块':'急行 · 速度 ×2.2',event46===5?'red':'gold',1250);
   tone(event46===5?240:510,.25,'triangle',.35,event46===5?130:950)
  }
  if(event46===4){
   const x=board.findIndex(r=>r[W-2]!==-1||r[W-1]!==-1);
   second46={x:W-2,y:0,c:1,xy:shapes[1],escort:true,t:0};
   if(x>=0&&x<2)second46=null;
  }
  pair={x:Math.floor(((second46?W-2:W)-spanOf(m,0))/2),y:0,c:heavy?7:next,xy:m,kind:heavy?mass47.indexOf(m):undefined};
  if(!heavy)next=roll();
  lead48=delay49=event46===5?1300:event46?850:force47?600:0;
  stage47.dataset.event48=event46;
  stage47.style.setProperty('--accent48',heavy?gems48[pair.kind]:colors[pair.c]);
  timer=lockTime=0;update46();stats();state(valid(pair)&&(event46!==4||second46)?'run':'end')
 }
 function reset(){
  fresh45();hits43=0;if(score)save();ranked=false;runId=Date.now();board=Array.from({length:H},row);score=lines=combo=gold=goal=awaken=tagTime=0;won=false;linesAt=0;serial=0;bag.length=0;next=roll();pop=[];burst=[];spawn();offer45();voice(0)
 }
 function lock(){
  if(pair.c===7)bounty47.set(serial,{size:pair.xy.length,left:pair.xy.length});
  if(steps47>limit47){if(!scatter47())return}
  else {
   let star=(turn46+1)%(4-lv[9])===0;
   for(const [x,y,v,sx,sy,rot] of cells(pair)){board[y][x]={id:serial*8+v,sx,sy,rot,kind:pair.kind,star,heavy:v===7?serial:undefined};star=false}
   if(!reduced46)for(const [x,y] of cells(pair))if(!pair.xy.some(([a,b])=>a+pair.x===x&&b+pair.y===y+1)){
    for(let j=0;j<4;j++)burst.push({x:x*30+15,y:y*30+28,dx:(j%2?1:-1)*(55+Math.random()*110),dy:-30-Math.random()*72,life:.2,hue:pair.c===7?gems48[pair.kind]:colors[pair.c]})
   }
   strike46(1,pair.x*30+30,Math.min(H*30-20,pair.y*30+30),'');serial++;
  }
  if(second46){
   while(valid({...second46,y:second46.y+1}))second46.y++;
   for(const [x,y,v,sx,sy,rot] of cells(second46))board[y][x]={id:serial*8+v,sx,sy,rot};
   serial++;second46=null;
  }
  if(flight48){pair=null;state('pop');hold=812;return}
  resolve48()
 }
 function resolve48(){
  turn46++;until=Math.max(0,until-1);energy=Math.min(cap47,energy+(turn46%2===0?1+lv[1]:0));
  pair=null;pop=board.flatMap((r,y)=>r.every(v=>v!==-1)?[y]:[]);
  if(pop.length===1&&shield46){
   const y=pop[0];board[y][Math.floor(Math.random()*W)]=-1;pop=[];shield46=false;
   tag='盾阵破裂 · 再补一格';tagTime=1600;strike46(2,W*15,y*30+15,tag)
  }
  if(!pop.length){if(guard)guard--;else combo=0;tone(105,.12,'triangle',.4,48);spawn();return}
  shield46=false;strike46(pop.length>1?3:2,W*15,pop[0]*30+15,'');
  chain47(pop.flatMap(y=>board[y].map((_,x)=>[x,y])));energy=Math.min(cap47,energy+pop.length*(2+lv[6]));lines+=pop.length;combo++;hold=560;
  score+=100*pop.length*pop.length*combo*(gold?3:1)*(1+.5*lv[3])*(awaken?2:1);
  if(gold)goal-=pop.length;
  if(combo>=2)awaken=9000;
  tag=combo>=2?'肌肉觉醒 ×'+combo:'完美展肌！';tagTime=2300;
  if(gold&&goal<=0){gold=0;won=true;score+=1500;tag='黄金冠军 +1500'}
  else if(!gold&&!won&&(pop.length>=2||lines-linesAt>=6)){gold=40000;goal=3;tag='黄金神殿开启'}
  reward43();
  hiss(1.8,1200,.85);
  for(let i=0;i<14;i++)tone(320+Math.random()*300,.6+Math.random()*.65,'sine',.06,750+Math.random()*460);
  for(const y of pop)for(let j=0;j<60;j++)burst.push({x:Math.random()*W*30,y:y*30+8,dx:(Math.random()-.5)*130,dy:-80-Math.random()*175,life:.6+Math.random()*.38});
  stats();state('pop')
 }
 function settle(){
  if(flight48){
   for(const bit of flight48.bits)board[Math.floor(bit.ty/U)][Math.floor(bit.tx/U)].flying=false;
   flight48=null;resolve48();return
  }
  if(after45==='advance'){after45='';prepare47();spawn();return}if(after45){after45="";offer45();return}board=board.filter((_,i)=>!pop.includes(i));while(board.length<H)board.unshift(row());pop=[];pay47();spawn()}
 function act(k){
  if(mode==='draft'){if(k.startsWith('pick'))pick45(+k.slice(4));return}
  if(giant&&['a','s','d','power'].includes(k)){check46(k==='power'?3:'asd'.indexOf(k));return}
  if(k==='power'&&mode==='run'){
   if(energy<20){notify47('还需 '+(20-energy)+' 点能量');return}
   if(!plan49(5).marked.length){notify47('范围内没有目标 · 调整落点');return}
   born45();return
  }
  if(k==='sound'){sound=!sound;master.gain.value=sound?.23:0;beginMusic();if(!sound)samples.forEach(a=>a.pause());stats();return}
  if(k==='reset'){reset();return}
  if(k==='rank'||ranked){save();ranked=!ranked;state(mode==='run'||mode==='pop'?'pause':mode);return}
  if(k==='resume'&&mode==='end'){reset();return}
  if(k==='pause'||k==='resume'){
   if(mode==='pause'||mode==='start')state(pop.length||after45||flight48?'pop':'run');else if(mode!=='end')state('pause');return
  }
  if(mode!=='run'||giant)return;
  if(k==='special'){special49();return}
  const dir={a:'←',d:'→',s:'↓',w:'↑',left:'←',right:'→',down:'↓',spin:'↑'}[k];
  if(dir)commands49(dir);
  if(event46===5)k=k==='left'?'right':k==='right'?'left':k;
  const before=pair;
  if(k==='left')move(-1,0);
  if(k==='right')move(1,0);
  if(k==='spin'){move(0,0,true)||move(-1,0,true)||move(1,0,true)||move(0,-1,true)||move(-2,0,true)||move(2,0,true)||move(0,-2,true)||move(0,-3,true);tone(400,.08,'square',.13,720)}
  if(pair!==before)step47()
  if(k==='down'){lead48=0;timer=0;if(!move(0,1))lock()}
  if(k==='drop'){const start=pair.y;while(move(0,1)){}
   if(!reduced46&&pair.y>start)drop48={t:0,h:pair.y-start,cells:cells(pair),color:pair.c===7?gems48[pair.kind]:colors[pair.c]};
   lock()}
 }
 // One athlete per piece. Coordinates are in the unrotated pose's local space.
 const poseNames=['鱼跃飞身','蟹步展背','大鹏展翅','仰天举臂','托腮侧坐','侧卧撩肩','斜指天际'];
 const poses=[
  // shoulders, waist, arm paths, leg paths, face angle
  [[34,15],[70,15],[[18,8,5,11],[18,22,5,19]],[[91,9,111,8,116,6],[91,21,111,22,116,24]],-1.57],
  [[30,20],[30,38],[[7,24,11,8],[53,24,49,8]],[[11,38,16,51,9,55],[49,38,44,51,51,55]],0],
  [[45,17],[45,36],[[22,19,5,13],[68,19,85,13]],[[38,45,39,54,35,56],[52,45,51,54,55,56]],0],
  [[15,36],[15,74],[[5,19,9,5],[25,19,21,5]],[[34,68,51,67,53,62],[35,81,52,82,55,76]],-.23],
  [[45,30],[45,73],[[35,16,40,5],[55,35,54,24]],[[27,69,10,68,6,63],[26,80,10,82,5,76]],.24],
  [[62,16],[41,40],[[40,20,36,26],[79,10,70,5]],[[24,38,10,53,5,52],[43,52,28,54,23,49]],.4],
  [[32,16],[49,42],[[17,16,5,6],[52,24,42,12]],[[47,53,61,54,68,51],[71,39,80,53,85,52]],-.38]
 ];
 const artCache=new Map();
 function athlete(v,rot,flex){
  const key=v+':'+rot+':'+Number(flex);if(artCache.has(key))return artCache.get(key);
  const m=shapes[v],w=spanOf(m,0)*30,h=spanOf(m,1)*30;
  const img=document.createElement('canvas');img.width=rot%2?h:w;img.height=rot%2?w:h;
  const c=img.getContext('2d');c.translate(img.width/2,img.height/2);c.rotate(rot*Math.PI/2);c.translate(-w/2,-h/2);
  const [shoulder,hip,arms,legs,angle]=poses[v],hue=colors[v];
  const ink='#200f20',low='#7c3625',tan='#c5642d',bronze='#ef9745',shine='#ffdc88',ivory='#fff7d8';
  function oval(x,y,a,b,col,tilt=0){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,tilt,0,Math.PI*2);c.fill()
  }
  function bar(x,y,X,Y,r,col){
   c.lineWidth=r;c.strokeStyle=col;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
  }
  function muscle(x,y,X,Y,r){
   const l=Math.hypot(X-x,Y-y),a=Math.atan2(Y-y,X-x);
   c.save();c.translate((x+X)/2,(y+Y)/2);c.rotate(a);
   oval(0,0,l*.62+1,r+1.1,ink);oval(0,0,l*.62,r,low);
   oval(-l*.06,-r*.15,l*.54,r*.78,tan);oval(-l*.08,-r*.32,l*.43,r*.52,bronze);
   oval(-l*.14,-r*.55,l*.22,r*.22,shine);c.restore()
  }
  const [x,y]=shoulder,[hx,hy]=hip,axis=Math.atan2(hy-y,hx-x)-Math.PI/2;
  const side=(a,k)=>[a[0]+Math.cos(axis)*k,a[1]+Math.sin(axis)*k];
  for(let i=0;i<2;i++){
   const sign=i?1:-1,[kx,ky,ax,ay,fx,fy]=legs[i],[px,py]=side(hip,4*sign);
   bar(px,py,kx,ky,8,low);muscle(px,py,kx,ky,5.7);muscle(kx,ky,ax,ay,4.1);
   oval(kx,ky,3.7,3.4,bronze);oval(kx-1,ky-1,1.5,1,shine);
   bar(ax,ay,fx,fy,7,ink);bar(ax,ay,fx,fy,5,hue);bar(ax,ay-1,fx,fy-1,1,ivory);
   bar(px,py,px*.64+kx*.36,py*.64+ky*.36,11,ink);
   bar(px,py,px*.64+kx*.36,py*.64+ky*.36,9,hue);
  }
  for(let i=0;i<2;i++){
   const sign=i?1:-1,[px,py]=side(shoulder,sign*(v===0?6:7));
   let [ex,ey,fx,fy]=arms[i];
   if(flex){fx+=(ex-fx)*.42;fy+=fy<ey?3:-7;ey+=i?1:-1}
   bar(px,py,ex,ey,6,low);muscle(px,py,ex,ey,flex?6.2:4.8);muscle(ex,ey,fx,fy,3.7);
   oval(ex,ey,3.5,3.5,tan);oval(fx,fy,4.1,4.1,ink);oval(fx,fy,3.2,3.2,bronze);
   bar(fx-1,fy-1,fx+1,fy-1,1.6,shine);
   const bx=.72*fx+.28*ex,by=.72*fy+.28*ey;
   bar(bx-(ey-fy)*.14,by+(ex-fx)*.14,bx+(ey-fy)*.14,by-(ex-fx)*.14,2.4,hue)
  }
  c.save();c.translate(x,y);c.rotate(axis);const len=Math.hypot(hx-x,hy-y),r=v===0?10:11;
  c.scale(1,len/30);
  for(const [a,b,col] of [[r+1,7.8,ink],[r,6.4,low],[r-1,5.4,bronze]]){
   c.fillStyle=col;c.beginPath();c.moveTo(-a,0);c.lineTo(a,0);c.lineTo(b,27);c.lineTo(-b,27);c.fill()
  }
  for(const sign of [-1,1]){
   const xx=sign*5.4;oval(xx,4.7,6,6.1,low);oval(xx,3.8,5.6,5,bronze);
   oval(xx-.6,2,4,2,shine);oval(xx-1,1.5,1.6,.8,ivory);
   for(let l=0;l<3;l++){oval(sign*2.8,12+l*4,2.9,2.45,low);oval(sign*2.8,11.5+l*4,2.45,1.9,bronze);oval(sign*2.8,11+l*4,1.7,.7,shine)}
  }
  bar(-6,26,6,26,5,ink);bar(-6,26,6,26,3,hue);oval(0,26,2,2,shine);
  c.restore();
  oval(x,y-3,3.5,3.5,low);
  if(v===4){muscle(54,35,54,24,3.5);oval(53,23,3.6,4,bronze)}
  if(v===6){bar(5,6,2,3,2,shine)}
  c.save();c.translate(...side(shoulder,0));c.rotate(angle+(flex?.12:0));c.translate(0,-8);
  oval(0,0,6,7.1,ink);oval(0,0,5.1,6.4,tan);oval(-.5,-1.5,4.3,4.6,bronze);
  oval(-1.3,-4.3,2.2,1.25,shine);oval(-1.7,-4.7,1,.7,ivory);
  if(v===3){oval(1,-2.6,4.7,3,bronze);oval(2,-3,2,1,shine);bar(-2,-2,0,-1,1.3,ink);bar(2,-1,4,-2,1.3,ink);oval(1,2,2.6,2,ink);oval(1,3,1.8,.7,'#ff866a')}
  else for(const sign of [-1,1]){bar(sign*3.9,-.5,sign*.7,.3,1.55,ink);oval(sign*2,1,.95,.8,ivory)}
  if(v!==3){bar(-2,4,2,4,flex?3:1.5,ink);bar(-1,3.6,1,3.6,.8,ivory)}
  c.restore();
  artCache.set(key,img);return img
 }
 let flight48=null,lead48=0,warp48=null,drop48=null;
 const names48=['铜墙','巨钳','战鹰','王冠','双峰','擎天'];
 const gems48=['#ffba43','#ff6373','#62edff','#ce87ff','#80fb92','#ffe36c'];
 const giantArt48=new Map();
 function giantPlate48(index,rot,flex){
  const key=[index,rot,+flex].join('/');
  if(giantArt48.has(key))return giantArt48.get(key);
  const m=mass47[index],w=spanOf(m,0)*30,h=spanOf(m,1)*30;
  const sheet=document.createElement('canvas');
  sheet.width=rot%2?h:w;sheet.height=rot%2?w:h;
  const c=sheet.getContext('2d');c.imageSmoothingEnabled=false;
  c.translate(sheet.width/2,sheet.height/2);c.rotate(rot*Math.PI/2);c.translate(-w/2,-h/2);
  const hue=gems48[index];
  for(const [x,y] of m){
   c.fillStyle='#1d142d';c.fillRect(x*30,y*30,30,30);c.fillStyle=hue+'66';c.fillRect(x*30+1,y*30+1,28,28);
   c.fillStyle=hue;c.fillRect(x*30+4,y*30+3,4,4);c.fillRect(x*30+22,y*30+23,4,4);
   c.fillStyle='#120e2455';c.fillRect(x*30+1,y*30+24,28,5)
  }
  // Compose intact poses inside each irregular silhouette, then rotate the entire formation.
  const casts=[
   [[1,0,0,0,90,62],[0,1,1,61,27,29],[0,1,62,61,27,29]],
   [[3,2,0,0,60,90],[4,0,60,0,60,90]],
   [[2,2,0,0,150,60],[1,0,30,60,90,60]],
   [[0,0,0,0,150,30],[4,2,0,30,60,90],[3,2,90,30,60,90],[0,1,60,30,30,60]],
   [[1,0,0,0,60,60],[1,0,120,0,60,60],[2,0,30,30,120,60],[0,0,60,90,60,30]],
   [[0,0,0,0,210,30],[1,0,60,30,90,60],[2,0,30,90,150,60]]
  ];
  for(const [v,r,x,y,a,b] of casts[index])c.drawImage(athlete(v,r,flex),x,y,a,b);
  giantArt48.set(key,sheet);return sheet
 }
 function tiles48(c,parts,ghost,pose){
  if(!parts.length)return;
  const v=parts[0][2]%8,rot=parts[0][5]||0,heavy=v===7;
  const index=parts[0][6]??Math.max(0,mass47.findIndex(m=>m.length===parts.length));
  const hue=heavy?gems48[index]:colors[v],art=heavy?giantPlate48(index,rot,pose):athlete(v,rot,pose);
  const has=(x,y)=>parts.some(p=>p[0]===x&&p[1]===y);
  c.save();c.imageSmoothingEnabled=false;
  for(const [x,y,_,sx,sy,,kind,chip] of parts){
   const l=x*30,t=y*30;
   c.fillStyle=hue+(ghost?'24':heavy?'42':'60');c.fillRect(l,t,30,30);
   if(!ghost){
    if(chip){
     c.fillStyle='#1d1934';c.fillRect(l+2,t+2,26,26);c.fillStyle=hue;
     c.beginPath();c.moveTo(l+15,t+4);c.lineTo(l+24,t+13);c.lineTo(l+18,t+14);c.lineTo(l+12,t+26);c.lineTo(l+14,t+16);c.lineTo(l+6,t+16);c.fill()
    }else c.drawImage(art,sx*30,sy*30,30,30,l,t,30,30)
    c.fillStyle=hue+'66';c.fillRect(l,t,30,1);c.fillRect(l,t,1,30)
   }
  }
  c.beginPath();
  for(const [x,y] of parts){
   const l=x*30+1,t=y*30+1,r=l+28,b=t+28;
   if(!has(x,y-1)){c.moveTo(l-1,t);c.lineTo(r+1,t)}
   if(!has(x,y+1)){c.moveTo(l-1,b);c.lineTo(r+1,b)}
   if(!has(x-1,y)){c.moveTo(l,t-1);c.lineTo(l,b+1)}
   if(!has(x+1,y)){c.moveTo(r,t-1);c.lineTo(r,b+1)}
  }
  if(ghost)c.setLineDash([6,3]);
  c.lineWidth=ghost?1.5:heavy?3:2;c.strokeStyle=ghost?hue+'bb':hue;c.stroke();c.restore()
 }
 function flightFrame48(){
  const f=flight48;if(!f)return;
  const life=f.elapsed;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(life<105){
   tiles48(ctx,f.parts,false,true);
   ctx.strokeStyle='#fffbd9';ctx.lineWidth=2.4;
   for(const [x,y] of f.parts){
    ctx.beginPath();ctx.moveTo(x*30,y*30);ctx.lineTo(x*30+17,y*30+11);ctx.lineTo(x*30+10,y*30+20);ctx.lineTo(x*30+30,y*30+30);ctx.stroke()
   }
  }else for(const p of f.bits){
   const k=Math.min(1,Math.max(0,(life-105-p.delay)/470)),arc=4*k*(1-k);
   const bounce=Math.min(1,Math.max(0,(life-575-p.delay)/135));
   const x=p.x+(p.tx-p.x)*k+p.drift*arc;
   const y=p.y+(p.ty-p.y)*k-p.lift*arc-Math.sin(bounce*Math.PI)*9;
   ctx.save();ctx.translate(Math.max(14,Math.min(canvas.width-14,x)),Math.max(14,y));
   ctx.rotate(p.spin*Math.PI*2*k);ctx.fillStyle=p.hue+'57';ctx.fillRect(-14,-14,28,28);
   if(k<.77){ctx.globalAlpha=1-k;ctx.drawImage(p.tile,0,0,30,30,-14,-14,28,28);ctx.globalAlpha=1}
   ctx.strokeStyle=p.hue;ctx.lineWidth=2;ctx.strokeRect(-14,-14,28,28);
   ctx.fillStyle=k<.7?'#fff5ac':p.hue;ctx.rotate(Math.PI/4);ctx.fillRect(-6,-6,12,12);ctx.restore();
   if(k===1&&!p.hit){p.hit=true;tone(120+Math.random()*85,.085,'triangle',.17,46);
    for(let j=0;j<5;j++)burst.push({x:p.tx,y:p.ty+9,dx:Math.random()*155-77,dy:-40-Math.random()*110,life:.2})
   }
  }
  ctx.restore()
 }
 function flair48(dt,live){
  flightFrame48();
  if(drop48){
   const d=drop48;ctx.save();ctx.globalAlpha=Math.max(0,1-d.t/170);
   for(const [x,y] of d.cells){
    const bottom=(y+1)*30,top=bottom-Math.min(d.h*30,165);
    const grad=ctx.createLinearGradient(0,top,0,bottom);grad.addColorStop(0,'transparent');grad.addColorStop(1,d.color+'a0');ctx.fillStyle=grad;
    ctx.fillRect(x*30+4,top,22,bottom-top)
   }
   ctx.restore();if(live&&(d.t+=dt)>=170)drop48=null
  }
  if(warp48){
   ctx.save();ctx.globalAlpha=Math.max(0,1-warp48.t/210)*.58;tiles48(ctx,warp48.parts,false,true);ctx.restore();
   if(live&&(warp48.t+=dt)>=210)warp48=null
  }
  if(pop.length&&hold>0){
   const progress=Math.min(1,(560-hold)/340);ctx.save();
   for(const y of pop){
    ctx.fillStyle='#fff9be';ctx.fillRect(canvas.width*(1-progress)/2,y*30+13,canvas.width*progress,4);
    ctx.fillStyle='#f8a83c';ctx.fillRect(canvas.width*(1-progress)/2,y*30+18,canvas.width*progress,2)
   }
   ctx.restore()
  }
 }

 const piece40=tiles48;
 function crowd(t){
  fans.clearRect(0,0,480,320);
  const power=awaken||gold||pop.length;
  for(let i=0;i<48;i++){
   let x=i*10,y=power?301-Math.round(6*Math.sin(i+t/80)):308;
   fans.fillStyle=i%3?'#0d1425':'#1a2237';
   fans.fillRect(x,y,7,9);fans.fillRect(x-2,y+8,11,17);
   if(power){fans.fillRect(x-3,y-5,3,18);fans.fillRect(x+8,y-7,3,20);fans.fillStyle='#ffd675';fans.fillRect(x,y,4,1)}
  }
 }
 function draw(t){
  const dt=Math.min(75,t-last);last=t;
  const live=mode==='run'||mode==='pop';
  if(live&&freeze46>0)freeze46-=dt;
  else if(live){
   if(!giant)jam(dt);awaken=Math.max(0,awaken-dt);tagTime=Math.max(0,tagTime-dt);
   if(!giant&&gold>0&&(gold=Math.max(0,gold-dt))===0){tag='挑战结束';tagTime=1800;linesAt=lines}
   if(giant)tick45(dt);else if(mode==='run'){
    if(slow49>0){slow49=Math.max(0,slow49-dt);lockTime=0}else if(lead48>0)lead48=Math.max(0,lead48-dt);else{
    if(second46&&!slow49&&(second46.t+=dt)>blitz46()*.72){second46.t=0;if(valid({...second46,y:second46.y+1}))second46.y++}
    timer+=dt;
    if(timer>blitz46()){timer=0;move(0,1)}
    if(valid({...pair,y:pair.y+1}))lockTime=0;
    else if((lockTime+=dt)>Math.max(370,480-25*phase()))lock()}
   }else {if(flight48)flight48.elapsed+=dt;if((hold-=dt)<=0)settle()}
  }
  if(tagTime<600||!live)prize43.hidden=true;
  const msg=giant?'命中 '+giant.hits+' / '+giant.seq.length:slow49>0?'时钟 · '+(slow49/1000).toFixed(1)+' 秒':tagTime>0?tag:gold?'黄金神殿 '+Math.ceil(gold/1000)+'s · 还差 '+goal+' 行':awaken?'肌肉觉醒！':won?'黄金冠军':'连消觉醒 · 双消入殿';
  if(q('[data-call40]').textContent!==msg)q('[data-call40]').textContent=msg;
  egg40.classList.toggle('gold40',gold>0);egg40.classList.toggle('rush40',awaken>0);
  crowd(live?t:0);ctx.clearRect(0,0,W*30,H*30);
  const groups=new Map();
  board.forEach((r,y)=>r.forEach((v,x)=>{if(v!==-1&&!v.flying){if(!groups.has(v.id))groups.set(v.id,[]);groups.get(v.id).push([x,y,v.id,v.sx,v.sy,v.rot,v.kind,v.chip])}}));
  for(const group of groups.values())piece40(ctx,group,false,pop.length>0&&hold<470);
  if(second46)piece40(ctx,cells(second46));
  if(pair&&mode!=='end'){
   const g={...pair};while(valid({...g,y:g.y+1}))g.y++;
   piece40(ctx,cells(g),true);piece40(ctx,cells(pair));
   if(lead48>0){
    const w=spanOf(pair.xy,0)*U, y=(pair.y+spanOf(pair.xy,1))*U+4;
    ctx.fillStyle='#141024';ctx.fillRect(pair.x*U,y,w,5);
    ctx.fillStyle='#fff2a8';ctx.fillRect(pair.x*U,y,w*lead48/Math.max(1,delay49),4)
   }
   if(steps47>limit47){
    ctx.save();ctx.globalAlpha=reduced46?.28:.22+.1*Math.cos(t/92);
    ctx.fillStyle='#ff4123';for(const [x,y] of cells(pair))ctx.fillRect(x*U,y*U,30,30);
    ctx.restore()
   }
  }
  preview49();fx45(dt,live);drawMagic49(dt,live);if(pop.length&&hold<170){ctx.fillStyle='#fff6aeaa';for(const y of pop)ctx.fillRect(0,y*30,W*30,30)}
  for(const p of burst){
   if(live){p.x+=dt*p.dx/1000;p.y+=dt*p.dy/1000;p.dy+=dt*.44;p.life-=dt/1000}
   ctx.fillStyle=p.hue||'#54d7ff';ctx.fillRect(Math.floor(p.x),Math.floor(p.y),3,4);ctx.fillStyle='#ecffff';ctx.fillRect(Math.floor(p.x)+1,Math.floor(p.y)-2,1,4)
  }
  burst=burst.filter(p=>p.life>0);
  flair48(dt,live);paint47(dt,live);if(live&&prizeTime47>0&&(prizeTime47-=dt)<=0)q('.loot47').hidden=true;paint46(dt,live);frame=requestAnimationFrame(draw)
 }
 let linesAt=0;
 const key=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'spin',ArrowDown:'down',Space:'drop',KeyA:'a',KeyS:'s',KeyD:'d',KeyF:'power',KeyX:'special',KeyW:'w',Digit1:'pick0',Digit2:'pick1',Digit3:'pick2',KeyP:'pause',KeyC:'spin',Enter:'resume'})[e.code];
  if(!k)return;if(e.code==='Enter'&&mode==='draft'&&e.target.closest('[data-act40^=pick]'))return;e.preventDefault();e.stopImmediatePropagation();
  if(k==='resume'&&['run','pop'].includes(mode))return;
  if(!e.repeat||['left','right','down'].includes(k))act(k);
 };
 const click=e=>{const b=e.target.closest('[data-act40]');if(b)act(b.dataset.act40)};
 const blur=()=>{if(mode==='run'||mode==='pop')state('pause')};
 egg40.addEventListener('click',click);window.addEventListener('keydown',key,true);window.addEventListener('blur',blur);
 reset();frame=requestAnimationFrame(draw);
 return ()=>{canvas.style.translate='';q('.pad40').inert=false;save();cancelAnimationFrame(frame);egg40.removeEventListener('click',click);window.removeEventListener('keydown',key,true);window.removeEventListener('blur',blur);samples.forEach(a=>a.pause());audio.close();if(returnSong&&activeView==='muscle'&&!location.hash.startsWith('#muscle/play')&&location.hash.startsWith('#muscle'))startSong(true)}
}

function step36(d){
 const i=song===first36&&d>0?sea36:song===sea36?first36+(d>0?1:0):song===first36+1&&d<0?sea36:(song+d+sea36)%sea36;
 chooseSong(i);
}
function stampClock(n){return Math.floor(n/60)+'∶'+String(Math.floor(n%60)).padStart(2,'0')}
function trackTime(){
 if(!$('#seekSong'))return;
 const length=isFinite(deck.duration)?deck.duration:0;
 $('#seekSong').value=length?1000*deck.currentTime/length:0;
 $('#songClock').textContent=stampClock(deck.currentTime)+' / '+stampClock(length);
}
deck.addEventListener('timeupdate',trackTime);
document.addEventListener('input',ev=>{if(ev.target.id==='seekSong'&&isFinite(deck.duration))deck.currentTime=deck.duration*ev.target.value/1000});
function syncSong(){if($('#nowTitle')){
 const album=$('#album-cover');
 const era=songbook[song][0];
 const jacket=era.startsWith('II')?'ii':era.startsWith('I ')?'i':era.includes('千年纪')?'millennium':null;
 const img=jacket?arcadeCovers[jacket][0]:document.querySelector('.mist img').src;
 if(album.getAttribute('src')!==img)album.src=img;
 $('#album-title').textContent=songbook[song][1];
 $('.album-disc').classList.toggle('playing',!deck.paused);
 $('#album-play').textContent=deck.paused?'播放':'暂停';
 $('#album-play').onclick=()=>{if(deck.paused)startSong();else deck.pause()};
 $('#album-prev').onclick=()=>step36(-1);$('#album-next').onclick=()=>step36(1);
 $('#nowTitle').textContent=era;trackTime();}$('#mini').classList.toggle('spinning',!deck.paused);document.querySelectorAll('[data-song]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.song)===song));}
async function startSong(auto=false){stopAudio();const token=++audioTicket40;try{failed=false;await deck.play();if(token!==audioTicket40)return;waiting=false;}catch(err){if(token!==audioTicket40||err.name==='AbortError')return;waiting=auto&&err.name==='NotAllowedError';failed=err.name!=='NotAllowedError';}syncSong();}
function chooseSong(i,auto=false,at=0,play=true){audioTicket40++;waiting=false;song=(i+songbook.length)%songbook.length;$('.crate12 nav')?.follow();$('#recordArt').innerHTML=renderImage(songbook[song][0].startsWith('I ·')?'p3':songbook[song][0].startsWith('II')?'p5':songbook[song][0].includes('手游')?'p15':'p10');deck.src=songbook[song][1]==='Knights Errant'?'assets/audio/aud_733c71eb28.mp3':songbook[song][2];deck.loop=!!before40&&song===aniki40;if(at>0)deck.currentTime=at;syncSong();if(play)startSong(auto);else deck.pause();}
$('#nextSong').onclick=()=>step36(1);$('#transport').addEventListener('click',()=>{waiting=false;stopAudio();},true);deck.onpause=deck.onplay=syncSong;deck.onended=()=>step36(1);
document.addEventListener('click',ev=>{const row=ev.target.closest('[data-song]');if(row)chooseSong(Number(row.dataset.song));else if(waiting&&!ev.target.closest('#transport,.album-stage'))startSong(true);});
document.addEventListener('keydown',ev=>{if(waiting&&!ev.repeat&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!ev.target.closest('button,a,input,select'))startSong(true);});
function buildExhibition(){
 const journey=$('#journey');
 const nodes13={3:'ledin',5:'elwin',7:'dieharte',8:'landius',9:'sigma',10:'millennium_dc',11:'millennium_ws',14:'ares_licorice',15:'matthew',16:'elwin',17:'sea_of_sword'};
 function people13(i){
 const cast=i===16?[...pairs[3].slice(0,2),...pairs[5].slice(0,2)]:pairs[i];
 journey.innerHTML='<div class="people13"><a href="#characters/'+nodes13[i]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="2.2"/><circle cx="6" cy="18" r="2.1"/><circle cx="18" cy="18" r="2.1"/><path d="M12 7.7v4.3M6 15.9v-1.4a2.5 2.5 0 0 1 2.5-2.5h7a2.5 2.5 0 0 1 2.5 2.5v1.4"/></svg><span>人物谱系</span></a><div>'+cast.map(([who,role])=>{
 const key=i===17?'sea15'+who:['person:'+who,'graph:'+who,'remake:'+who].find(k=>images[k]);
 const portrait=key?head18(key,who):'<span class="seal">'+e(who[0])+'</span>';
 return '<button>'+portrait+'<strong>'+who+'</strong><small>'+role+'</small></button>'}).join('')+'</div></div>';
 journey.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{const [who,role]=cast[j];if(findChar(who))personDetail(who);else showDetail(who,p(role)+p(graphNodes.get(nodes13[i]).desc))})
 }
 const shelf=$('#edition-shelf');
 const games=arcadeGames.map((g,i)=>[g.short,g.year,arcadeCovers[g.id][0],'#arcade/'+i,[3,5,5,7,8,9,11,16][i]]).concat([10,14,15,16,17].map(i=>[db.products[i][1],db.products[i][0],images[eraVisual(i)][0].startsWith('assets/')?images[eraVisual(i)][0]:'data:image/webp;base64,'+images[eraVisual(i)][0],i===16?'#arts':workHash(i),i])).sort((a,b)=>parseInt(a[1])-parseInt(b[1]));
 shelf.innerHTML='<button aria-label="上一部">‹</button><div class="stage12">'+games.map(([n,y,src,url])=>'<a draggable="false" href="'+url+'"><img draggable="false" loading="lazy" decoding="async" alt="'+e(n)+'" src="'+src+'"></a>').join('')+'</div><button aria-label="下一部">›</button><div class="caption12"></div>';
 const stage=shelf.children[1],items=[...stage.children],count=items.length;
 let pos=1,down=null,timer,drag=false;
 function focus12(n){
 pos=(n+count)%count;
 items.forEach((el,i)=>{let d=(i-pos+count)%count;if(d>count/2)d-=count;
 el.style.setProperty('--d',d);el.style.setProperty('--a',Math.abs(d));el.style.zIndex=10-Math.abs(d);el.style.visibility=Math.abs(d)>3?'hidden':'visible';el.tabIndex=d? -1:0;el.setAttribute('aria-hidden',!!d)});
 const [name,y,,url,index]=games[pos];
 const text=name.replace(/[《》]/g,'').replace(/^梦战 /,'梦幻模拟战 ').replace('千年纪','千年纪'+(index===11?' WS':index===10?' DC':''));
 shelf.lastElementChild.innerHTML='<time aria-hidden="true">'+String(y).slice(0,4)+'</time><strong>'+e(text)+'</strong><span>'+(index===17?'2026 首次公开　·　':String(y).slice(0,4)+' 年发行　·　')+(url.startsWith('#arcade')?'点击即可试玩':url==='#arts'?'查看重制人设':'查看作品档案')+'</span>';
 people13(index);
 }
 focus12(1);
 shelf.firstChild.onclick=()=>focus12(pos-1);shelf.children[2].onclick=()=>focus12(pos+1);
 shelf.onkeydown=ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();focus12(pos+(ev.key==='ArrowRight'?1:-1));items[pos].focus({preventScroll:true})}};
 stage.onpointerdown=ev=>{down=ev.clientX;drag=false};
 stage.onpointercancel=()=>down=null;
 stage.onpointerup=ev=>{if(down!==null&&Math.abs(ev.clientX-down)>28){drag=true;focus12(pos+(ev.clientX<down?1:-1))}down=null};
 stage.onclick=ev=>{let a=ev.target.closest('a');if(!a)return;if(drag&&ev.detail){ev.preventDefault();drag=false}else if(a!==items[pos]){ev.preventDefault();focus12(items.indexOf(a))}else if(games[pos][3]==='#arts'){setTimeout(()=>$('.studio')?.scrollIntoView(),150)}};
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden&&activeView==='overview'&&!shelf.matches(':hover,:focus-within')&&!journey.matches(':hover,:focus-within')&&down===null&&!dialog.open)focus12(pos+1)},4800);

}
window.start30&&window.start30(96);
const appear44=new IntersectionObserver(entries=>{
 for(const it of entries) if(it.isIntersecting){
  appear44.unobserve(it.target);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    it.target.animate([{opacity:.36,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:640,easing:'cubic-bezier(.22,1,.36,1)'})
 }
},{rootMargin:'0px 0px 32px'});
function edition44(id,root,mode){
 const one=q=>root.querySelector(q);
 const add=(el,html)=>el?.insertAdjacentHTML('afterbegin',html);
 const label=(a,b)=>'<div class="rubric44" aria-hidden="true">'+a+'<i></i>'+b+'</div>';
 appear44.disconnect();
 if(id==='overview'&&!one('.coast44')){
  const hero=one('.mist'),title=one('h1');
  title.innerHTML='<span class="prefix44">梦战</span><span class="sea44">剑之海</span>';
  title.setAttribute('aria-label','梦战·剑之海');
  one('.regalia20').append(one('.mist>div>p'));
  hero.insertAdjacentHTML('beforeend','<aside class="coast44" aria-hidden="true"><b>序章</b><i></i>PROLOGUE</aside>');
  add(one('.shelf'),label('LANGRISSER','COLLECTION'));
 }
 if(id==='timeline'){
  root.querySelectorAll('.cast-name:not(:has(.rubric44))').forEach(el=>{
    const info=el.querySelector('.by20');
    if(info)el.prepend(info);
    add(el,label('DRAMATIS PERSONAE','登场人物'))
  })
  const book=one('.book-intro>div:last-child');
  if(book&&!book.querySelector('.rubric44'))add(book,label('EDITION','作品卷首'));
 }
 if(id==='world'&&!one('.atlas44')){
  const strip=document.createElement('nav');strip.className='atlas44';strip.ariaLabel='编年章节';
  root.querySelectorAll('.scene11').forEach((scene,i)=>{
   const button=document.createElement('button');
   button.textContent=['双月','艾露斯利德','Ⅲ','Ⅰ','Ⅱ','Ⅳ','Ⅴ','手游','千年纪','剑之海'][i]||scene.querySelector('time').textContent;
   button.title=scene.querySelector('h3').innerText;button.onclick=()=>scene.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
   strip.append(button)
  });
  one('.saga11')?.after(strip)
 }
 if(id==='arts'){
  if(one('#music')&&one('#sound14').firstElementChild!==one('#music')) one('#sound14').prepend(one('#music'));
  const art=one('.portrait15-0 figure');
  if(art&&!art.querySelector('.plate44'))add(art,'<div class="plate44">'+photoButton('series1')+'</div>');
 }
 if(id==='strategy'&&!one('.emblem44')){
   add(one('.crown36'),'<span class="emblem44" aria-hidden="true">L</span>');
   root.querySelectorAll('.pill36 article').forEach((el,i)=>add(el,'<span class="folio44" aria-hidden="true">'+['Ⅰ','Ⅱ','Ⅲ'][i]+'</span>'))
 }
 if(id==='culture'&&!one('.rubric44'))add(one('header'),label('PLAYER’S NOTES','民间词典'));
 if(id==='arcade'&&!one('.rubric44'))add(one('.arcade-shelf'),label('LANGRISSER','主机游戏'));
 root.querySelectorAll('.work14,.shelf,.scene11,.eras16 article,.line36,.spread38,.ink16,.books11,.land10,.sea14,.pill36,.memory14').forEach(el=>{
   if(el.getBoundingClientRect().top>innerHeight)appear44.observe(el)
 })
}

buildExhibition();

chooseSong(song,true);
navigate();

