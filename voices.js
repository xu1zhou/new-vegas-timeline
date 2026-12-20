(() => {
  // Character keys match the timeline. Each range is a scene with identifiable speech.
  // Format: start+length, with timestamps in m:ss or h:mm:ss and lengths in seconds.
  const ranges = {
    '本尼': '4:26+6 8:39:28+14',
    '米切尔医生': '4:57+24 5:33+14 6:23+24 7:50+12 9:51+12 10:43+13 12:37+21 12:58+17 13:49+13',
    '维克托': '15:03+23 16:18+10 4:25:20+12 8:30:56+12 10:09:06+19',
    '桑妮·斯迈尔斯': '23:44+16 24:51+12 26:18+12 29:39+12 39:11+16 39:46+32 40:28+18 1:46:11+22',
    '特鲁迪': '46:04+15 46:30+12 49:18+12',
    '老皮特': '17:44+12 1:48:10+14',
    '切特': '21:07+12',
    '林戈': '1:42:15+14 1:44:37+14 1:52:33+19',
    '乔·科布': '45:52+12',
    '海斯中尉': '58:23+14 1:57:39+12',
    '约翰逊·纳什': '1:02:48+14',
    '副警长比格尔': '1:12:33+14 1:13:58+14',
    '普里姆·斯利姆': '1:06:17+13',
    '迈耶斯': '1:17:27+13 1:18:33+12',
    '埃迪': '1:19:34+13',
    '奈特少校': '1:38:44+13',
    '杰克逊游骑兵': '1:41:07+13',
    '奥利弗·斯旺尼克': '1:58:54+32',
    '沃尔普斯': '2:01:05+18 2:02:46+16 2:04:36+13',
    '珍妮·梅': '2:16:35+14',
    '克里夫·布里斯科': '2:24:49+13',
    '曼尼·巴尔加斯': '2:26:02+13',
    '杰森·布莱特': '2:37:05+15 2:39:48+18 2:58:29+17 3:12:47+17',
    '戴维森': '2:43:23+15 2:54:46+13',
    '哈兰德': '2:45:45+14',
    '克里斯·哈弗瑟姆': '3:01:08+13 3:03:17+13 3:05:02+13 3:12:10+13',
    '吉布森老太太': '3:06:57+14 3:09:21+12',
    '惠特利博士': '3:09:46+13',
    'Fantastic': '3:18:08+16 3:19:02+13 3:27:54+13',
    '阿斯特中士': '3:28:52+13 3:30:15+14 3:42:30+13',
    '凯尔·爱德华兹': '3:40:05+14',
    '洛根': '3:36:43+13 3:54:57+13',
    'Boxcars': '3:44:21+18 3:45:36+12',
    '米洛游骑兵': '4:10:25+13',
    '杰索普': '4:22:33+15',
    '维罗妮卡': '4:27:09+14 4:27:46+14 4:28:36+14 4:59:47+12 6:33:41+5 6:42:33+14 7:03:51+13 7:05:34+14',
    '塔比莎': '4:42:54+13',
    '尼尔': '4:33:43+14 4:44:21+13 4:49:49+13',
    '爱丽丝·麦克拉弗蒂': '4:56:38+14 6:23:44+14',
    '托马斯·希尔登': '5:03:21+13 5:31:01+13',
    '安吉拉·威廉斯': '5:06:00+13 5:30:02+13',
    '基莉': '5:24:26+13 5:29:01+13',
    '许上校': '5:31:33+13 5:36:14+13',
    '博伊德中尉': '5:39:19+13 5:45:19+13 5:51:30+13 5:52:55+13',
    '赛勒斯': '5:42:15+10 5:43:42+10',
    '柯蒂斯上尉': '5:46:40+13',
    '斯特林': '5:47:56+13',
    '蕾奎尔': '6:01:54+13 6:18:24+13',
    '珀尔': '6:00:11+13 6:19:08+13',
    '洛亚尔': '6:11:33+15 6:26:16+13 6:31:34+13',
    '阿盖尔': '6:03:11+13',
    '皮特': '6:04:53+17',
    '杰克〔爆破帮〕': '6:13:02+14 6:14:29+14 6:25:13+13',
    '珍妮特': '6:22:56+13 6:25:48+13',
    '拉莫斯': '6:36:05+13',
    '麦克纳马拉': '7:14:55+14 7:36:07+13 7:42:41+13 7:56:13+13 7:57:53+13 10:16:45+13',
    '哈丁': '7:16:36+13',
    '洛伦佐': '7:43:26+13 7:55:26+13',
    '伊布森': '8:08:57+13',
    '麦克雷迪军士长': '7:08:44+13 7:09:20+13',
    '麦格斯': '7:10:08+13 7:11:03+13 7:12:28+13 7:12:50+13 7:14:20+13',
    '菲利普·莱姆': '8:11:57+13 8:22:41+13',
    '塞缪尔·库克': '8:13:25+13',
    '帕帕·汗': '9:24:17+15 9:45:39+13',
    '雷吉斯': '8:28:48+13 9:24:45+13 9:43:59+13',
    '卡尔': '8:29:25+13',
    '斯旺克': '8:33:36+18 8:37:39+13',
    '好好先生': '8:41:12+15 8:42:30+13 8:43:26+13 8:46:12+13 8:46:41+13',
    '豪斯先生': '10:11:02+14 10:11:56+13',
    '克罗克大使': '8:51:28+15 8:59:12+14 9:18:26+13',
    '佩瑟': '9:01:18+13',
    '国王': '9:02:09+15 9:15:45+13 9:17:27+13',
    '奥里斯': '9:04:20+13',
    '朱莉·法卡斯': '9:11:19+13',
    '伊丽莎白·基兰': '9:13:23+13',
    '卡珊德拉·摩尔': '9:20:23+14 9:49:23+14 10:07:12+13 10:13:42+13 10:17:43+13 10:33:17+13',
    '梅丽莎': '9:35:33+13',
    '杰克〔大汗帮〕': '9:36:23+13',
    '卢库鲁斯': '9:38:08+13',
    '凯撒': '9:40:41+18 9:42:34+13 9:43:25+13',
    '卡奇诺': '9:53:42+13 9:56:13+13 10:02:45+13 10:06:33+13',
    '特罗伊克': '9:57:47+13 10:00:34+13',
    '格兰特游骑兵': '10:18:35+13 10:19:01+13',
    '亚伦·金博尔': '10:25:31+15 10:27:40+13 10:29:54+13',
    '李·奥利弗将军': '10:53:23+16',
    '拉尼厄斯': '10:50:00+18'
  };

  const clipRanges = (rangesText) => rangesText.split(' ').map(range => {
    const [time, length] = range.split('+');
    const seconds = time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
    return { time, seconds, end: seconds + Number(length) };
  });
  const byCharacter = new Map(Object.entries(ranges)
    .filter(([tag]) => entriesByTag.has(tag))
    .map(([tag, times]) => [tag, clipRanges(times)]));
  let originalVisible = false;
  let clipTimer;
  let captionRetry;
  const language = document.querySelector('header a[hreflang]');
  const label = (zh, en) => english ? en : zh;

  document.head.append(element('style', [
    '.voice-panel{padding:.05rem .8rem .75rem}',
    '.voice-panel h3{margin:.55rem 0 .35rem;font-size:1rem}',
    '.voice-panel p{margin:.45rem 0}',
    '.voice-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.4rem;padding:0;list-style:none}',
    '.voice-play{width:100%;text-align:left;font-variant-numeric:tabular-nums}',
    '.voice-panel details{margin-top:.8rem}',
    '.voice-panel .voice-caption[aria-pressed=true]{font-weight:bold}'
  ].join('')));

  function applyCaptions() {
    if (!readyToSeek) return;
    if (!originalVisible) {
      player.setOption?.('captions', 'track', {});
      player.unloadModule?.('captions');
      return;
    }
    player.loadModule?.('captions');
    const tracks = player.getOption?.('captions', 'tracklist') || [];
    const track = tracks.find(item => item.languageCode === 'en');
    player.setOption?.('captions', 'track', track || { languageCode: 'en', kind: 'asr' });
  }

  function refreshCaptions() {
    clearTimeout(captionRetry);
    applyCaptions();
    captionRetry = setTimeout(applyCaptions, 550);
  }

  function stopClipTracking() {
    clearInterval(clipTimer);
    clearTimeout(captionRetry);
  }

  const chooseTimelineMoment = chooseMoment;
  chooseMoment = function (entry) {
    stopClipTracking();
    chooseTimelineMoment(entry);
  };

  function playClip(tag, clip) {
    const entry = { ...clip, title: tag, enTitle: englishNames[tag] || tag };
    chooseMoment(entry);
    if (window.matchMedia('(max-width: 850px)').matches) {
      document.getElementById('player-panel').scrollIntoView({ block: 'start' });
    }
    const requestedAt = performance.now();
    let started = false;
    clipTimer = setInterval(() => {
      if (mode !== 'people' || (performance.now() - requestedAt > 45000 && !started)) {
        stopClipTracking();
        return;
      }
      if (!readyToSeek || player.getPlayerState() !== 1) return;
      const seconds = player.getCurrentTime();
      if (!started && seconds >= entry.seconds - 1 && seconds < entry.end) {
        started = true;
        refreshCaptions();
      }
      if (started && seconds >= entry.end - .05) {
        player.pauseVideo();
        stopClipTracking();
      }
    }, 100);
  }

  function updatePersonLink(tag) {
    if (!hostedPage) return;
    const url = new URL(location.href);
    const target = language && new URL(language.href);
    for (const address of [url, target].filter(Boolean)) {
      if (mode === 'people') address.searchParams.set('view', 'people');
      else if (address.searchParams.get('view') === 'people') address.searchParams.delete('view');
      if (tag && mode === 'people') address.searchParams.set('person', tag);
      else address.searchParams.delete('person');
    }
    if (language) language.href = target.href;
    history.replaceState(null, '', url);
  }

  function updateCaptionButtons() {
    for (const button of results.querySelectorAll('.voice-caption')) {
      button.textContent = originalVisible ? label('隐藏原文', 'Hide original') : label('显示原文', 'Show original');
      button.setAttribute('aria-pressed', String(originalVisible));
    }
  }

  function drawPerson(tag, clips, moments) {
    const panel = element('div', '', 'voice-panel');
    panel.append(element('h3', label('原声片段', 'Original voice clips')));
    if (clips.length) {
      const toggle = element('button', '', 'voice-caption');
      toggle.type = 'button';
      toggle.addEventListener('click', () => {
        originalVisible = !originalVisible;
        updateCaptionButtons();
        refreshCaptions();
      });
      panel.append(toggle, element('p', label(
        '默认隐藏英文字幕。片段在页面播放器播放，到结尾自动暂停。原文使用 YouTube 英文自动字幕。',
        'English captions are hidden by default. Clips play in the page player and pause at the end. The original text comes from YouTube’s automatic English captions.'), 'status'));
      const list = element('ol', '', 'voice-list');
      for (const clip of clips) {
        const row = element('li');
        const timeRange = clip.time + '–' + prettyTime(clip.end);
        if (hostedPage) {
          const play = element('button', '▶ ' + timeRange, 'voice-play');
          play.type = 'button';
          play.setAttribute('aria-label', label('播放 ', 'Play ') + timeRange);
          play.addEventListener('click', () => playClip(tag, clip));
          row.append(play);
        } else {
          const play = element('a', timeRange);
          play.href = video + '?t=' + clip.seconds;
          row.append(play);
        }
        list.append(row);
      }
      panel.append(list);
    } else {
      panel.append(element('p', label('暂未找到能确认说话人的原声片段。', 'No voice clips with a confirmed speaker yet.'), 'status'));
    }
    const related = element('details');
    related.append(element('summary', label('相关剧情时间点', 'Related timeline moments')));
    related.addEventListener('toggle', () => {
      if (related.open && related.children.length === 1) related.append(listEntries(moments));
    });
    panel.append(related);
    return panel;
  }

  const drawPreviousView = render;
  render = function () {
    if (mode !== 'people') {
      stopClipTracking();
      drawPreviousView();
      updatePersonLink();
      return;
    }
    story.setAttribute('aria-pressed', 'false');
    people.setAttribute('aria-pressed', 'true');
    document.getElementById('quests')?.setAttribute('aria-pressed', 'false');
    navigation.replaceChildren();
    results.replaceChildren();
    const term = normalize(query.value);
    const groups = [...entriesByTag].filter(([tag]) => selectedTag ? tag === selectedTag :
      normalize([tag, englishNames[tag], aliases[tag]].join(' ')).includes(term));
    if (!groups.length) {
      drawPreviousView();
      updatePersonLink();
      return;
    }
    groups.sort(([a, momentsA], [b, momentsB]) => (byCharacter.get(b)?.length || 0) - (byCharacter.get(a)?.length || 0)
      || momentsB.length - momentsA.length || sectionSort.compare(tagName(a) || a, tagName(b) || b));
    status.textContent = label('展开人物听原声。字幕没有说话人标签，片段会继续补录。',
      'Open a character to hear the original voice. This index covers identified clips from a transcript without speaker labels.');
    for (const [tag, moments] of groups) {
      const clips = byCharacter.get(tag) || [];
      const group = element('details');
      const title = element('summary', tagName(tag) || tag);
      title.append(element('span', ' · ' + clips.length + label(' 段原声', clips.length === 1 ? ' voice clip' : ' voice clips')));
      group.append(title);
      function populate() {
        if (group.children.length === 1) group.append(drawPerson(tag, clips, moments));
        updateCaptionButtons();
      }
      group.open = selectedTag === tag || (!!term && groups.length <= 3);
      group.addEventListener('toggle', () => {
        if (group.open && results.contains(group)) {
          populate();
          updatePersonLink(tag);
        }
      });
      results.append(group);
      if (group.open) populate();
    }
    updatePersonLink(selectedTag);
  };

  const params = new URLSearchParams(location.search);
  if (params.get('view') === 'people') {
    mode = 'people';
    const tag = params.get('person');
    if (entriesByTag.has(tag)) {
      selectedTag = tag;
      query.value = tagName(tag) || tag;
    }
  }
  render();
  const initialClip = byCharacter.get(selectedTag)?.find(clip => String(clip.seconds) === params.get('t'));
  if (initialClip && hostedPage) playClip(selectedTag, initialClip);
})();
