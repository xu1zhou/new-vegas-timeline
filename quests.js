// Each quest uses the existing video timestamps. A moment can belong to two quests.
(() => {
  const categories = [
    {
      zh: "开场与主线", en: "Opening and main story",
      quests: [
        ["Ain't That a Kick in the Head", "从米切尔医生家醒来", "4:57 6:39 7:50 10:43 12:58"],
        ["They Went That-a-Way", "追查本尼", "40:28 57:01 1:02:48 1:12:33 2:16:35 2:26:02 4:19:43 4:22:33"],
        ["Ring-a-Ding-Ding!", "在托普斯赌场找到本尼", "8:31:08 8:32:10 8:37:00 8:39:23"]
      ]
    },
    {
      zh: "NCR 路线", en: "NCR route",
      quests: [
        ["Things That Go Boom", "说服爆破帮支持 NCR", "6:19:08 6:26:16 6:31:28 8:51:28"],
        ["King's Gambit", "调停自由城与 NCR 的冲突", "8:59:12 9:01:18 9:11:19 9:15:33 9:17:27"],
        ["For the Republic, Part 2", "摩尔上校的决战前任务", "9:20:23 9:24:17 9:45:39 9:49:23 10:04:42 10:07:12 10:09:14 10:11:02 10:13:42 10:16:45"],
        ["You'll Know It When It Happens", "保护金博尔总统", "10:18:35 10:25:03 10:30:20"],
        ["Eureka!", "NCR 决战与结局", "10:33:17 10:35:33 10:44:19 10:50:00 10:53:23 10:54:47 10:55:35 10:56:43 10:58:10 10:59:36"]
      ]
    },
    {
      zh: "支线与同伴任务", en: "Side and companion quests",
      quests: [
        ["Back in the Saddle", "桑妮的射击训练", "23:44 26:18"],
        ["By a Campfire on the Trail", "采草药、制作治疗粉", "29:39 39:11"],
        ["Ghost Town Gunfight", "帮助林戈保卫清泉镇", "45:52 46:30 1:42:15 1:44:37 1:51:52"],
        ["My Kind of Town", "为普里姆找新警长", "1:10:51 1:12:33 1:13:58 1:17:27 1:57:39"],
        ["I Fought the Law", "接触火药帮头目埃迪", "1:19:34 1:22:15"],
        ["Can You Find It in Your Heart?", "替杰克逊游骑兵清路", "1:36:41 1:41:07"],
        ["Cold, Cold Heart", "见证尼普顿惨案", "1:58:54 2:01:05 2:04:36"],
        ["Come Fly With Me", "帮助光明追随者发射火箭", "2:26:02 2:30:32 2:36:16 2:43:23 2:45:45 2:54:46 2:58:29 3:01:08 3:05:02 3:06:57 3:12:10"],
        ["ED-E My Love", "追查 ED-E 的录音与来历", "3:09:46 7:27:43"],
        ["That Lucky Old Sun", "恢复太阳神一号发电", "3:15:42 3:18:08 3:22:38 3:27:54"],
        ["We Will All Go Together", "搜光镇士兵的身份牌", "3:28:52 3:40:05"],
        ["Wheel of Fortune", "跟洛根搜查搜光镇", "3:36:43 3:54:57"],
        ["Booted", "打听被军团抓走的俘虏", "3:44:21"],
        ["Back in Your Own Backyard", "纳尔逊的 NCR 人质", "4:10:25"],
        ["Boulder City Showdown", "化解博尔德城人质对峙", "4:19:43 4:22:33"],
        ["Crazy, Crazy, Crazy", "尼尔、塔比莎与黑山", "4:33:43 4:42:54 4:44:21 4:49:49"],
        ["You Can Depend on Me", "猩红商队的发票", "4:56:38 5:03:21"],
        ["There Stands the Grass", "22 号避难所的研究资料", "5:03:21 5:06:00 5:08:44 5:24:26 5:29:01"],
        ["Silus Treatment", "审问军团俘虏赛勒斯", "5:36:14 5:40:48"],
        ["I Put a Spell on You", "调查麦卡伦营地的内鬼", "5:46:40 5:52:55"],
        ["Volare!", "赢得爆破帮信任、打捞 B-29", "5:59:27 6:19:08 6:26:16 6:31:28"],
        ["Ant Misbehavin'", "清理内利斯发电机房的巨蚁", "6:01:54"],
        ["Young Hearts", "帮杰克与珍妮特见面", "6:13:02 6:20:53 6:25:13"],
        ["I Could Make You Care", "维罗妮卡为兄弟会寻找出路", "6:33:41 6:38:30 6:42:33 6:48:44 7:03:51 7:05:34"],
        ["Flags of Our Foul-Ups", "训练高尔夫营地的杂牌小队", "7:08:44 7:12:28"],
        ["Still in the Dark", "调查兄弟会巡逻队、修复地堡", "7:14:55 7:16:36 7:24:07 7:36:07 7:39:20 7:42:41 7:46:05 7:55:26"],
        ["Eyesight to the Blind", "麦克纳马拉交代入会差事", "7:57:53"],
        ["Why Can't We Be Friends?", "19 号避难所逃犯的去向", "8:11:57 8:22:41"],
        ["Oh My Papa", "劝大汗帮脱离军团", "8:23:24 8:28:48 9:24:17 9:35:33 9:36:23 9:43:59 9:45:39"],
        ["G.I. Blues", "替国王调查自由城袭击", "9:01:18 9:04:20 9:09:29 9:11:19 9:15:33 9:17:27"],
        ["How Little We Know", "揭开奥默塔家族的赌场阴谋", "9:49:23 9:51:13 9:56:13 9:57:47 10:02:11 10:04:42"]
      ]
    },
    {
      zh: "其他阵营路线的接触片段", en: "Other faction routes shown in the video",
      quests: [
        ["Wild Card: Ace in the Hole", "见到好好先生，了解独立路线", "8:41:12 8:42:30 8:46:12"],
        ["Render Unto Caesar", "渡河到堡垒，与凯撒见面", "8:49:08 9:38:08 9:40:41"]
      ]
    }
  ];

  const byTime = new Map(all.map(entry => [entry.time, entry]));
  const catalog = categories.map(category => ({
    ...category,
    quests: category.quests.map(([title, description, times]) => ({
      title, description,
      entries: times.split(' ').map(time => byTime.get(time)).filter(Boolean)
    }))
  }));
  const button = element('button', english ? 'Quests' : '任务 / Quests');
  button.type = 'button';
  button.id = 'quests';
  people.after(button);
  people.parentElement.style.flexWrap = 'wrap';

  function drawQuests() {
    const term = normalize(query.value);
    navigation.replaceChildren();
    results.replaceChildren();
    const matching = catalog.map(category => ({
      ...category,
      quests: category.quests.filter(quest =>
        quest.entries.length && (normalize(quest.title + quest.description).includes(term)
          || quest.entries.some(entry => entry.search.includes(term))))
    })).filter(category => category.quests.length);
    const count = matching.reduce((total, category) => total + category.quests.length, 0);
    status.textContent = english
      ? (count ? 'Showing ' + count + (count === 1 ? ' quest' : ' quests') : 'No matching quests.')
      : (count ? '显示 ' + count + ' 项任务' : '没有匹配的任务。');
    if (!count) return;

    results.append(element('p', english
      ? 'These timestamps cover the parts of each quest shown in this video. Some quests only appear in part.'
      : '按此视频实际出现的任务片段整理，部分任务只收录了接取或其中几个步骤。', 'status'));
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
        group.append(listEntries(quest.entries));
        group.open = !!term && count <= 4;
        results.append(group);
      }
    }
  }

  // Use the same search field, character buttons, and player links in all three views.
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
  const languageLink = document.querySelector('header a[hreflang]');
  if (languageLink && hostedPage) {
    languageLink.addEventListener('click', () => {
      const target = new URL(languageLink.href);
      if (mode === 'quests') target.searchParams.set('view', 'quests');
      else target.searchParams.delete('view');
      languageLink.href = target.href;
    });
  }
  if (new URLSearchParams(location.search).get('view') === 'quests') mode = 'quests';
  render();
})();
