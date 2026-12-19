// Each quest uses the existing video timestamps. A moment can belong to two quests.
(() => {
  const categories = [
    {
      zh: "开场与主线", en: "Opening and main story",
      quests: [
        ["Ain't That a Kick in the Head", "从米切尔医生家醒来"],
        ["They Went That-a-Way", "追查本尼"],
        ["Ring-a-Ding-Ding!", "在托普斯赌场找到本尼"]
      ]
    },
    {
      zh: "NCR 路线", en: "NCR route",
      quests: [
        ["Things That Go Boom", "说服爆破帮支持 NCR"],
        ["King's Gambit", "调停自由城与 NCR 的冲突"],
        ["For the Republic, Part 2", "摩尔上校的决战前任务"],
        ["You'll Know It When It Happens", "保护金博尔总统"],
        ["Eureka!", "NCR 决战与结局"]
      ]
    },
    {
      zh: "支线与同伴任务", en: "Side and companion quests",
      quests: [
        ["Back in the Saddle", "桑妮的射击训练"],
        ["By a Campfire on the Trail", "采草药、制作治疗粉"],
        ["Ghost Town Gunfight", "帮助林戈保卫清泉镇"],
        ["My Kind of Town", "为普里姆找新警长"],
        ["I Fought the Law", "接触火药帮头目埃迪"],
        ["Can You Find It in Your Heart?", "替杰克逊游骑兵清路"],
        ["Cold, Cold Heart", "见证尼普顿惨案"],
        ["Come Fly With Me", "帮助光明追随者发射火箭"],
        ["ED-E My Love", "追查 ED-E 的录音与来历"],
        ["That Lucky Old Sun", "恢复太阳神一号发电"],
        ["We Will All Go Together", "搜光镇士兵的身份牌"],
        ["Wheel of Fortune", "跟洛根搜查搜光镇"],
        ["Booted", "打听被军团抓走的俘虏"],
        ["Back in Your Own Backyard", "纳尔逊的 NCR 人质"],
        ["Boulder City Showdown", "化解博尔德城人质对峙"],
        ["Crazy, Crazy, Crazy", "尼尔、塔比莎与黑山"],
        ["You Can Depend on Me", "猩红商队的发票"],
        ["There Stands the Grass", "22 号避难所的研究资料"],
        ["Silus Treatment", "审问军团俘虏赛勒斯"],
        ["I Put a Spell on You", "调查麦卡伦营地的内鬼"],
        ["Volare!", "赢得爆破帮信任、打捞 B-29"],
        ["Ant Misbehavin'", "清理内利斯发电机房的巨蚁"],
        ["Young Hearts", "帮杰克与珍妮特见面"],
        ["I Could Make You Care", "维罗妮卡为兄弟会寻找出路"],
        ["Flags of Our Foul-Ups", "训练高尔夫营地的杂牌小队"],
        ["Still in the Dark", "调查兄弟会巡逻队、修复地堡"],
        ["Eyesight to the Blind", "麦克纳马拉交代入会差事"],
        ["Why Can't We Be Friends?", "19 号避难所逃犯的去向"],
        ["Oh My Papa", "劝大汗帮脱离军团"],
        ["G.I. Blues", "替国王调查自由城袭击"],
        ["How Little We Know", "揭开奥默塔家族的赌场阴谋"]
      ]
    },
    {
      zh: "其他阵营路线的接触片段", en: "Other faction routes shown in the video",
      quests: [
        ["Wild Card: Ace in the Hole", "见到好好先生，了解独立路线"],
        ["Render Unto Caesar", "渡河到堡垒，与凯撒见面"]
      ]
    }
  ];

  const arcs = {
    "Ain't That a Kick in the Head": [["信使从枪伤中醒来，米切尔医生先确认身份。", "The Courier wakes after being shot, and Doc Mitchell checks their identity.", ["4:57"]], ["体能、认知和病历检查确认信使能独自行动。", "Physical, cognitive and medical checks establish that the Courier can leave.", ["6:39", "7:50", "10:43"]], null, ["医生交还随身物品。铂金芯片的字条把故事引向追查枪手。", "Doc returns the Courier's belongings. The Platinum Chip note points toward the next investigation.", ["12:58"]]],
    "They Went That-a-Way": [["桑妮指向普里姆，信使抵达时发现 NCR 已经封路。", "Sunny points the Courier toward Primm, where the NCR has blocked access.", ["40:28", "57:01"]], ["从纳什和获救的比格尔一路追到诺瓦克。曼尼提出用一次帮忙交换情报。", "Nash and the rescued Beagle lead to Novac, where Manny wants a favor in exchange for information.", ["1:02:48", "1:12:33", "2:16:35", "2:26:02"]], ["线索转成博尔德城的人质对峙。认识本尼的杰索普正被 NCR 围住。", "The trail turns into a hostage standoff in Boulder City. The NCR has surrounded Jessup, who knows Benny.", ["4:19:43"]], ["与杰索普谈妥放人，得到本尼去了哪里的新线索。", "Jessup agrees to release the hostages and gives the Courier a lead on where Benny went.", ["4:22:33"]]],
    "Ring-a-Ding-Ding!": [["进入赌城大道，追查在托普斯酒店的本尼。", "The Courier enters the Strip and tracks Benny to The Tops.", ["8:31:08", "8:32:10"]], ["斯旺克同意让本尼去套房，隔开其他帮众。", "Swank agrees to get Benny to his suite and keep the other Chairmen out of it.", ["8:37:00"]], ["本尼认出信使，出乎意料地提出两人合作。", "Benny recognizes the Courier and unexpectedly proposes working together.", ["8:39:23"]], null],
    "Things That Go Boom": [["珀尔认可此前的帮助，爆破帮开始愿意谈自己的目标。", "Pearl recognizes the Courier's help, and the Boomers open up about their goal.", ["6:19:08"]], ["洛亚尔提出打捞湖底轰炸机，信使取得打捞所需装备。", "Loyal proposes raising the bomber and gives the Courier the equipment.", ["6:26:16"]], ["轰炸机打捞后，爆破帮有了在战场上提供空中支援的条件。", "Recovering the bomber gives the Boomers a way to provide air support.", ["6:31:28"]], ["克罗克提出争取爆破帮支援，内利斯的成果接入 NCR 的战前外交。", "Crocker raises the question of Boomer support, linking the work at Nellis to the NCR's diplomacy.", ["8:51:28"]]],
    "King's Gambit": [["克罗克请信使调查自由城里针对 NCR 居民的暴力事件。", "Crocker asks the Courier to investigate attacks on NCR civilians in Freeside.", ["8:59:12"]], ["接触国王，再从朱莉那里找到 NCR 救济站这条线索。", "The Courier meets the King, then gets a lead on the NCR relief station from Julie.", ["9:01:18", "9:11:19"]], ["国王得知车站已经开火，请信使赶去表明愿意合作。", "The King learns that shots have been fired and sends the Courier to offer cooperation.", ["9:15:33"]], ["局势缓和，国王愿意欠信使一个人情，后续可以向克罗克回报。", "The standoff eases and the King offers the Courier a favor, with the result to report to Crocker.", ["9:17:27"]]],
    "For the Republic, Part 2": [["摩尔上校开始把决战前的阵营问题交给信使。", "Colonel Moore assigns the Courier faction matters ahead of the battle.", ["9:20:23"]], ["先劝大汗帮撤离，再处理奥默塔家族的计划，最后进入幸运 38 处置豪斯。", "The Courier persuades the Khans to leave, deals with the Omerta plot, and confronts House in the Lucky 38.", ["9:24:17", "9:45:39", "9:49:23", "10:04:42", "10:07:12", "10:09:14", "10:11:02"]], ["豪斯的问题解决后，摩尔把目标转向钢铁兄弟会。信使有机会用谈判推进。", "With House dealt with, Moore turns to the Brotherhood. The Courier has a chance to pursue a negotiated outcome.", ["10:13:42"]], ["麦克纳马拉同意与 NCR 休战，兄弟会愿意协助守坝。", "McNamara agrees to a truce with the NCR and offers Brotherhood support at the Dam.", ["10:16:45"]]],
    "You'll Know It When It Happens": [["格兰特交代总统视察的安保安排。", "Ranger Grant briefs the Courier on security for the president's visit.", ["10:18:35"]], ["金博尔开始演说。信使在会场内继续关注安保。", "Kimball begins his speech while the Courier monitors the venue.", ["10:25:03"]], null, ["演说进入尾声，视频接着呈现离场与安保收尾。", "The speech wraps up and the video follows the departure and final security checks.", ["10:30:20"]]],
    "Eureka!": [["摩尔交代守住胡佛大坝的最后任务。", "Moore gives the final briefing for the defense of Hoover Dam.", ["10:33:17"]], ["大坝开战。阿尔法小队加入，协助向东岸推进。", "Fighting breaks out, and Alpha Squad joins the push toward the east bank.", ["10:35:33", "10:44:19"]], ["信使直面军团指挥官拉尼厄斯。", "The Courier confronts Legion commander Lanius.", ["10:50:00"]], ["奥利弗确认胜利。结局旁白交代莫哈维各地与阵营的去向。", "Oliver confirms the victory, and the ending explains what happens to the Mojave's communities and factions.", ["10:53:23", "10:54:47", "10:55:35", "10:56:43", "10:58:10", "10:59:36"]]],
    "Back in the Saddle": [["在酒馆外见到桑妮和夏延，桑妮先教基础射击。", "The Courier meets Sunny and Cheyenne and starts with basic target practice.", ["23:44"]], null, ["桑妮把练习带到水源地，从打瓶子改为面对壁虎。", "Sunny takes the lesson to the water sources, trading bottles for live geckos.", ["26:18"]], null],
    "By a Campfire on the Trail": [["桑妮说明需要哪两种草药以及到哪里找。", "Sunny explains which two ingredients are needed and where to find them.", ["29:39"]], ["信使把草药带到营火，桑妮开始讲怎么制作。", "The Courier brings the ingredients to the campfire, and Sunny explains how to use them.", ["39:11"]], null, ["治疗粉制作完成，桑妮肯定结果，再把话题引到酒馆。", "The healing powder is made. Sunny approves and points the Courier toward the saloon.", ["39:46"]]],
    "Ghost Town Gunfight": [["乔·科布逼特鲁迪交出林戈，全镇都被卷进冲突。", "Joe Cobb demands that Trudy hand over Ringo, drawing the town into the dispute.", ["45:52", "46:30"]], ["林戈和信使重新开始谈话，解释处境并请求帮忙。", "Ringo and the Courier start over. Ringo explains his predicament and asks for help.", ["1:42:15", "1:44:37"]], ["桑妮判断即使交人，科布也不会罢休。信使转而争取镇民支持。", "Sunny doubts Cobb would leave them alone even if they handed over Ringo. The Courier seeks help from the town.", ["1:46:23"]], ["镇民击退火药帮，林戈当面道谢，回应了最初的求援。", "The residents repel the Powder Gangers, and Ringo thanks the Courier for answering his request.", ["1:51:52", "1:52:33"]]],
    "My Kind of Town": [["逃犯占领普里姆，信使找到被捆住的副警长。", "Escaped convicts overrun Primm, and the Courier finds the deputy tied up.", ["1:10:51", "1:12:33"]], ["比格尔获救后，镇子仍要解决谁来当警长。", "After Beagle is rescued, Primm still needs to decide who will become sheriff.", ["1:13:58"]], ["迈耶斯愿意考虑接任，但条件是 NCR 先给特赦。", "Meyers considers the job, but only if the NCR pardons him.", ["1:17:27"]], ["视频走的是 NCR 接管路线，麦吉中士接任。", "This playthrough takes the NCR takeover route, with Sergeant McGee installed.", ["1:57:39"]]],
    "I Fought the Law": [["信使见到火药帮头目埃迪，听到他对来访者的戒备。", "The Courier meets Eddie, the Powder Gangers' suspicious leader.", ["1:19:34"]], null, ["叙事转向 NCR 攻打惩教所，埃迪成为军方目标。", "The story shifts to the NCR assault on the correctional facility, with Eddie as its target.", ["1:22:15"]], ["NCR 士兵确认埃迪已死，这条冲突在视频里有了结果。", "An NCR soldier confirms Eddie is dead, resolving the conflict shown in the video.", ["1:29:31"]]],
    "Can You Find It in Your Heart?": [["到莫哈维前哨站，听说商队出行受阻。", "At the Mojave Outpost, the Courier learns that caravan traffic has stopped.", ["1:36:41"]], ["杰克逊交代需要把北面的道路清出来。", "Jackson asks the Courier to clear the north road so caravans can move again.", ["1:41:07"]], null, null],
    "Cold, Cold Heart": [["尼普顿幸存者兴高采烈地说自己中了彩票，信使还不知道镇里发生了什么。", "A Nipton survivor celebrates winning the lottery before the Courier learns what happened in town.", ["1:58:54"]], null, ["沃尔普斯解释所谓彩票决定的是镇民如何受罚。", "Vulpes reveals that the lottery determined how the townspeople would be punished.", ["2:01:05"]], ["沃尔普斯把惨案与军团下一步攻势联系起来。视频索引未定位到向 NCR 转述消息的交付。", "Vulpes connects the massacre to the Legion's coming offensive. A hand-in to the NCR has not been identified in the video.", ["2:04:36"]]],
    "Come Fly With Me": [["曼尼让信使调查 REPCONN 的尸鬼，答应提供本尼的线索。", "Manny asks the Courier to investigate the REPCONN ghouls in exchange for a lead on Benny.", ["2:26:02"]], ["从狂暴尸鬼地带进入楼上，再调查夜行者寻找的隐身小子去了哪里。", "The Courier reaches the upper floors through feral territory, then investigates what happened to the nightkin's Stealth Boys.", ["2:30:32", "2:36:16", "2:43:23", "2:45:45", "2:54:46"]], ["驱散威胁后，任务变成帮杰森落实「大旅程」。克里斯的处境和火箭零件成了新问题。", "Once the threat is cleared, the job becomes helping Jason launch the Great Journey. Chris and the missing rocket parts become the new concerns.", ["2:58:29", "3:01:08", "3:05:02", "3:06:57"]], ["交回零件。杰森宣布登船，追随者准备发射。", "The Courier turns in the parts. Jason announces boarding and the Followers prepare to launch.", ["3:12:10"]]],
    "ED-E My Love": [["惠特利的录音提供了 ED-E 身份和研究项目的线索。", "Whitley's recording reveals a lead on ED-E's identity and research project.", ["3:09:46"]], null, ["兄弟会对 ED-E 的资料感兴趣，提出接手研究。", "The Brotherhood takes an interest in ED-E's data and asks to examine it.", ["7:27:43"]], null],
    "That Lucky Old Sun": [["NCR 告诉信使太阳神一号供电不足。", "The NCR tells the Courier that HELIOS One is producing too little power.", ["3:15:42"]], ["听完 Fantastic 的要求后，前往电站内部处理控制系统。", "After hearing Fantastic's request, the Courier heads inside to work on the controls.", ["3:18:08", "3:22:38"]], null, ["向 Fantastic 回报电站处理结果。", "The Courier reports the result back to Fantastic.", ["3:27:54"]]],
    "We Will All Go Together": [["阿斯特交代搜光镇的辐射事故，请信使取回士兵的身份牌。", "Astor explains the radiation incident and asks for the soldiers' dog tags.", ["3:28:52"]], null, ["见到保持理智的爱德华兹。他不愿交出身份牌，回收任务变成要与幸存者交涉。", "Edwards is still lucid and refuses to hand over his tag, turning recovery into a negotiation with a survivor.", ["3:40:05"]], null],
    "Wheel of Fortune": [["洛根缺乏辐射防护，需要有人帮忙才能继续搜查。", "Logan needs radiation protection before his team can search the town.", ["3:36:43"]], ["洛根交出消防站钥匙，队伍转入搜查和交战。", "Logan hands over the fire station key and the team starts its search amid fighting.", ["3:54:57"]], null, null],
    "Booted": [["Boxcars 说有幸存者被军团带走，为营救提供线索。", "Boxcars says that survivors were taken by the Legion, providing a lead for a rescue.", ["3:44:21"]], null, null, null],
    "Back in Your Own Backyard": [["米洛交代纳尔逊封锁线内有被军团扣押的 NCR 士兵。", "Milo explains that the Legion is holding NCR soldiers inside the Nelson blockade.", ["4:10:25"]], null, null, null],
    "Boulder City Showdown": [["两名 NCR 士兵被扣作人质，大汗帮被围在废墟内。", "Two NCR soldiers are held hostage as the Great Khans are surrounded in the ruins.", ["4:19:43"]], null, null, ["信使用谈判换取放人，杰索普也交出了与本尼有关的线索。", "The Courier negotiates the hostages' release and gets a lead about Benny from Jessup.", ["4:22:33"]]],
    "Crazy, Crazy, Crazy": [["尼尔提醒信使塔比莎的广播和黑山对外来者的敌意。", "Neil warns about Tabitha's broadcasts and Black Mountain's hostility to outsiders.", ["4:33:43"]], ["信使抵达山顶，广播与交火交织在一起。", "The Courier reaches the summit, where the broadcast and fighting overlap.", ["4:42:54"]], ["尼尔决定引开隐身守卫，让信使趁机深入据点。", "Neil offers to lure away the cloaked guards so the Courier can enter.", ["4:44:21"]], ["信使向尼尔复命，尼尔决定留下引导还在赶来的变种人。", "The Courier reports back. Neil stays to redirect mutants who are still coming.", ["4:49:49"]]],
    "You Can Depend on Me": [["麦克拉弗蒂交给信使一张要送到麦卡伦的发票。", "McLafferty gives the Courier an invoice to deliver to Camp McCarran.", ["4:56:38"]], null, null, ["信使接触收件人希尔登。话题随即进入 22 号避难所的新委托。", "The Courier meets the recipient, Hildern, and the conversation moves to his Vault 22 assignment.", ["5:03:21"]]],
    "There Stands the Grass": [["希尔登想要 22 号避难所的研究成果来改善农业。", "Hildern wants Vault 22's research to improve agriculture.", ["5:03:21"]], ["威廉斯提到失踪的基莉，信使到避难所内搜寻。", "Williams mentions the missing researcher Keely, and the Courier searches the vault.", ["5:06:00", "5:08:44"]], ["找到基莉之后，拿数据的任务增加了处理孢子的目标。", "Finding Keely adds a new objective: dealing with the spores.", ["5:24:26"]], ["基莉要求删除资料，威廉斯和希尔登随后对处理结果作出回应。", "Keely asks that the data be erased. Williams and Hildern react afterward.", ["5:29:01"]]],
    "Silus Treatment": [["博伊德交代被俘的军团军官和审讯目标。", "Boyd briefs the Courier on the captured Legion officer and the purpose of the interrogation.", ["5:36:14"]], null, null, ["与赛勒斯交谈后回去复命，博伊德评价审讯结果。", "The Courier questions Silus and reports back. Boyd evaluates the result.", ["5:40:48"]]],
    "I Put a Spell on You": [["柯蒂斯介绍麦卡伦营地的内鬼调查。", "Curtis introduces the investigation into a mole at Camp McCarran.", ["5:46:40"]], ["博伊德的线索把调查指向有人在深夜进入的塔台。", "Boyd's lead points to someone entering the control tower at night.", ["5:52:55"]], ["塔台传出泄密通话，巡逻路线遭到泄露。", "A radio transmission from the tower reveals that a patrol route is being leaked.", ["5:54:55"]], null],
    "Volare!": [["闯过炮火抵达内利斯，珀尔让信使先为爆破帮做事。", "After passing the bombardment, the Courier reaches Nellis and Pearl offers a chance to help.", ["5:59:27"]], ["珀尔承认对方已经帮了不少忙，爆破帮开始信任信使。", "Pearl recognizes what the Courier has done and the Boomers begin to trust them.", ["6:19:08"]], ["洛亚尔讲出爆破帮真正的愿望：把 B-29 从米德湖打捞起来。", "Loyal reveals the Boomers' real goal: recovering the B-29 from Lake Mead.", ["6:26:16"]], ["打捞后回去谈如何把飞机重新组装起来。", "After the salvage, the conversation turns to getting the bomber back together.", ["6:31:28"]]],
    "Ant Misbehavin'": [["蕾奎尔解释发电机房为何停摆，把巨蚁问题交给信使。", "Raquel explains why the generators have stopped and asks the Courier to deal with the giant ants.", ["6:01:54"]], null, null, ["信使报告巨蚁已清理，蕾奎尔会让人处理蚁卵和发电机。", "The Courier reports that the ants are gone, and Raquel plans to send someone for the eggs and generators.", ["6:18:24"]]],
    "Young Hearts": [["杰克承认自己在远处看见过珍妮特，想认识她。", "Jack admits he spotted Janet from a distance and wants to meet her.", ["6:13:02"]], null, ["要赴约，得先解决珍妮特的合约和进内利斯的通行问题。", "To make the meeting happen, the Courier has to sort out Janet's contract and passage to Nellis.", ["6:20:53"]], ["杰克和珍妮特见面，分别向信使道谢。", "Jack and Janet meet and both thank the Courier.", ["6:25:13"]]],
    "I Could Make You Care": [["维罗妮卡带信使进地堡，提出兄弟会闭门自守的难题。", "Veronica takes the Courier into the bunker and raises the Brotherhood's isolation as a problem.", ["6:33:41", "6:38:30"]], ["她列出可能说服长老的技术，信使出发寻找。", "She names technologies that might sway the Elder, and the Courier goes to find them.", ["6:42:33", "6:48:44"]], ["即使拿到技术，长老也没有接受改革的主张。", "Even with the technology in hand, the Elder does not accept the case for reform.", ["7:03:51"]], ["问题回到维罗妮卡本人：她开始权衡留下还是另寻去处。", "The question comes back to Veronica herself, as she weighs staying against finding another home.", ["7:05:34"]]],
    "Flags of Our Foul-Ups": [["高尔夫营地军士长交代杂牌小队的问题。", "The sergeant at Camp Golf explains the problem with the Misfits.", ["7:08:44"]], ["小队进靶场训练，视频展示射击及后续考核。", "The squad trains at the range, with shooting practice and another inspection to pass.", ["7:12:28"]], null, null],
    "Still in the Dark": [["麦克纳马拉让信使找回失踪巡逻队的线索。", "McNamara asks the Courier to look into the missing patrols.", ["7:14:55"]], ["哈丁质疑封锁，信使查巡逻队并交回斥候报告。", "Hardin challenges the lockdown while the Courier tracks the patrols and collects the scouts' reports.", ["7:16:36", "7:24:07", "7:36:07", "7:39:20"]], ["调查之外，地堡还有更迫切的问题：空气过滤系统需要零件。", "The investigation gives way to an urgent practical problem: the bunker's air filters need parts.", ["7:42:41", "7:46:05"]], ["交回维修零件，长老根据带回的报告重新评估封锁。", "The Courier hands over the parts, and the Elder reassesses the lockdown using the reports.", ["7:55:26"]]],
    "Eyesight to the Blind": [["麦克纳马拉提出新的入会差事，目标指向黑山。", "McNamara gives the Courier another Brotherhood initiation assignment involving Black Mountain.", ["7:57:53"]], null, null, null],
    "Why Can't We Be Friends?": [["19 号避难所的逃犯在投降问题上发生分歧，库克拒绝放人。", "The Vault 19 escapees are split over surrender, and Cook refuses to let the others go.", ["8:11:57"]], null, null, ["硫磺洞被封，库克失去筹码。对话转向安排剩余逃犯的去向。", "Sealing the sulfur caves removes Cook's leverage. The conversation turns to where the remaining escapees can go.", ["8:22:41"]]],
    "Oh My Papa": [["进入红岩峡谷，了解大汗帮与 NCR 的旧仇，以及军团使者的影响。", "At Red Rock Canyon, the Courier learns about the Khans' grievances and the Legion envoy's influence.", ["8:23:24", "8:28:48"]], ["劝帕帕·汗重新考虑同盟，并争取部族成员的支持。", "The Courier asks Papa Khan to reconsider the alliance and seeks support among tribal members.", ["9:24:17", "9:35:33", "9:36:23"]], ["雷吉斯得知军团对大汗帮的真实态度，同意反对结盟。", "Regis learns how the Legion really regards the Khans and agrees to oppose the alliance.", ["9:43:59"]], ["帕帕·汗决定带部族离开，另找未来。", "Papa Khan decides to lead the tribe elsewhere to seek a different future.", ["9:45:39"]]],
    "G.I. Blues": [["信使在自由城接触国王帮，经佩瑟引见去见国王。", "The Courier approaches the Kings in Freeside and gets to see the King through Pacer.", ["9:01:18"]], ["先看出护卫奥里斯的骗局，随后访问伤者与救济站线索。", "After looking into Orris's bodyguard racket, the Courier interviews the injured and follows the relief station lead.", ["9:04:20", "9:09:29", "9:11:19"]], ["调查演变成车站枪战，国王改为派信使去现场调停。", "The investigation becomes a shootout at the station, and the King sends the Courier to intervene.", ["9:15:33"]], ["国王承诺以后还信使一个人情。", "The King offers to repay the Courier with a favor.", ["9:17:27"]]],
    "How Little We Know": [["摩尔交代奥默塔家族疑似密会，信使进 Gomorrah 找人。", "Moore raises suspicions about the Omertas' meetings, and the Courier enters Gomorrah to investigate.", ["9:49:23", "9:51:13"]], ["从卡奇诺的日记和特罗伊克的讲述查到赌场内部的安排。", "Cachino's journal and Troike's story expose the casino's internal arrangements.", ["9:56:13", "9:57:47"]], ["武器已经毁掉，卡奇诺主张下一步直接对付老板。", "With the weapons destroyed, Cachino argues that the bosses are the next target.", ["10:02:11"]], ["大萨尔与尼禄摊牌，说出军团要他们在赌城制造牵制。", "Big Sal and Nero reveal that Caesar wanted them to create a diversion on the Strip.", ["10:04:42"]]],
    "Wild Card: Ace in the Hole": [["在本尼的秘密工作室见到好好先生。", "The Courier meets Yes Man in Benny's hidden workshop.", ["8:41:12"]], ["好好先生解释铂金芯片和本尼原本的夺权计划。", "Yes Man explains the Platinum Chip and Benny's takeover plan.", ["8:42:30"]], ["信使听到可以把计划转为新维加斯独立路线的可能性。", "The Courier learns that the plan could be used to make New Vegas independent.", ["8:46:12"]], null],
    "Render Unto Caesar": [["信使得到军团的赦免与召见。", "The Courier receives a Legion pardon and a summons.", ["8:49:08"]], ["卢库鲁斯带信使渡河进入军团堡垒。", "Lucullus escorts the Courier across the river to the Fort.", ["9:38:08"]], ["凯撒亲自交办地下设施的任务，铂金芯片派上了新用场。", "Caesar orders the Courier to investigate the bunker, giving the Platinum Chip a new purpose.", ["9:40:41"]], null],
  };
  const supplemental = [{"time": "39:46", "seconds": 2386, "title": "桑妮确认治疗粉制作成功", "enTitle": "Sunny confirms the healing powder worked"}, {"time": "1:29:31", "seconds": 5371, "title": "士兵确认埃迪已死", "enTitle": "An NCR soldier confirms Eddie is dead"}, {"time": "1:46:23", "seconds": 6383, "title": "桑妮判断交人也解决不了威胁", "enTitle": "Sunny doubts Cobb will leave Goodsprings alone"}, {"time": "1:52:33", "seconds": 6753, "title": "林戈在枪战后道谢", "enTitle": "Ringo thanks the Courier after the fight"}, {"time": "5:54:55", "seconds": 21295, "title": "塔台传出泄露巡逻调动的通话", "enTitle": "The control tower transmission leaks patrol movements"}, {"time": "6:18:24", "seconds": 22704, "title": "向蕾奎尔报告巨蚁已清理", "enTitle": "Report the giant ants' removal to Raquel"}];
  const knownTimes = new Set(all.map(entry => entry.time));
  const timeline = [...all, ...supplemental.map(entry => ({
    ...entry, tags: [], note: '', enNote: '',
    search: normalize([entry.time, entry.title, entry.enTitle].join(' '))
  }))];
  const byTime = new Map(timeline.map(entry => [entry.time, entry]));
  const catalog = categories.map(category => ({
    ...category,
    quests: category.quests.map(([title, description]) => {
      const stages = arcs[title].map(phase => phase && ({
        zh: phase[0], en: phase[1], entries: phase[2].map(time => byTime.get(time))
      }));
      return {title, description, stages, entries: stages.flatMap(phase => phase ? phase.entries : [])};
    })
  }));
  const button = element('button', english ? 'Quests' : '任务 / Quests');
  button.type = 'button';
  button.id = 'quests';
  people.after(button);
  people.parentElement.style.flexWrap = 'wrap';

  const phaseNames = english ? ['Set-up', 'Development', 'Turning point', 'Outcome'] : ['起', '承', '转', '合'];
  function drawArc(quest) {
    const arc = element('div', '', 'quest-arc');
    quest.stages.forEach((phase, index) => {
      const block = element('section', '', 'quest-phase');
      const title = element('h3', phaseNames[index]);
      block.append(title);
      if (phase) {
        block.append(element('p', english ? phase.en : phase.zh));
        const links = listEntries(phase.entries);
        if (hostedPage) for (const link of links.querySelectorAll('a.time')) {
          const url = new URL(link.href);
          url.searchParams.set('view', 'quests');
          link.href = url.href;
        }
        block.append(links);
      } else {
        block.append(element('p', english
          ? 'No timestamp verified for this phase.'
          : '这一阶段暂未定位到对应片段。', 'status'));
      }
      arc.append(block);
    });
    return arc;
  }

  const arcStyle = element('style', `
    .quest-arc { padding: 0 .72rem .58rem; }
    .quest-phase { border-left: 2px solid var(--line, #bbcabd); margin: 0 0 .68rem; padding: .35rem .65rem; }
    .quest-phase h3 { font-size: .9rem; margin: 0 0 .24rem; }
    .quest-phase p { margin: 0 0 .35rem; }
    .quest-phase .entry { padding-inline: 0; }
  `);
  document.head.append(arcStyle);

  function drawQuests() {
    const term = normalize(query.value);
    navigation.replaceChildren();
    results.replaceChildren();
    const matching = catalog.map(category => ({
      ...category,
      quests: category.quests.filter(quest =>
        quest.entries.length && (normalize([quest.title, quest.description, ...quest.stages.flatMap(phase => phase ? [phase.zh, phase.en] : [])].join(' ')).includes(term)
          || quest.entries.some(entry => entry.search.includes(term))))
    })).filter(category => category.quests.length);
    const count = matching.reduce((total, category) => total + category.quests.length, 0);
    status.textContent = english
      ? (count ? 'Showing ' + count + (count === 1 ? ' quest' : ' quests') : 'No matching quests.')
      : (count ? '显示 ' + count + ' 项任务' : '没有匹配的任务。');
    if (!count) return;

    results.append(element('p', english
      ? 'Open a quest to see its set-up, development, turning point and outcome. Some phases have no verified timestamp.'
      : '展开任务可看起、承、转、合。视频只出现部分情节时，未定位的阶段会明确标出。', 'status'));
    for (const category of matching) {
      results.append(element('h2', english ? category.en : category.zh));
      for (const quest of category.quests) {
        const group = element('details');
        const heading = element('summary', quest.title);
        const countText = english
          ? quest.entries.length + (quest.entries.length === 1 ? ' moment' : ' moments')
          : quest.entries.length + ' 个时间点';
        const caption = english ? '' : quest.description + ' · ';
        heading.append(element('span', ' ' + caption + quest.entries[0].time + ' · ' + countText));
        group.append(heading);
        group.addEventListener('toggle', () => {
          if (group.open && group.children.length === 1) group.append(drawArc(quest));
        });
        group.open = !!term && count <= 4;
        if (group.open) group.append(drawArc(quest));
        results.append(group);
      }
    }
  }

  // Use the same search field, character buttons, and player links in all three views.
  const languageLink = document.querySelector('header a[hreflang]');
  const drawExistingView = render;
  render = function () {
    const showingQuests = mode === 'quests';
    button.setAttribute('aria-pressed', showingQuests);
    if (hostedPage) {
      const url = new URL(location.href);
      const wasShowingQuests = url.searchParams.get('view') === 'quests';
      if (showingQuests !== wasShowingQuests) {
        if (showingQuests) url.searchParams.set('view', 'quests');
        else url.searchParams.delete('view');
        history.replaceState(null, '', url);
      }
    }
    if (languageLink && hostedPage) {
      const target = new URL(languageLink.href);
      if (showingQuests) target.searchParams.set('view', 'quests');
      else target.searchParams.delete('view');
      languageLink.href = target.href;
    }
    if (!showingQuests) {
      drawExistingView();
      return;
    }
    story.setAttribute('aria-pressed', false);
    people.setAttribute('aria-pressed', false);
    drawQuests();
  };

  button.addEventListener('click', () => {
    mode = 'quests';
    selectedTag = null;
    render();
  });
  const params = new URLSearchParams(location.search);
  if (params.get('view') === 'quests') mode = 'quests';
  render();
  if (hostedPage) {
    const extraMoment = timeline.find(entry => String(entry.seconds) === params.get('t') && !knownTimes.has(entry.time));
    if (extraMoment) chooseMoment(extraMoment);
  }
})();
