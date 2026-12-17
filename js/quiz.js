(function(){
  'use strict';

  const STORAGE_KEY = 'langrisser_trial_v1';
  const MASTERY_COUNT = 2; // 出现并答对 2 次即不再出现（错题连对 2 次出库）
  const EB_INTERVALS_DAYS = [1, 3, 7, 15, 30, 60]; // 艾宾浩斯遗忘曲线间隔（天）
  const DAY_MS = 86400000;

  let bank = null;
  let state = null;
  let session = null;
  let activeAudio = null;
  let autoTimer = null;
  let keyBound = false;

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const HL_KEY_RE = /(【[^】]+】|哪一句[^，？。]*?(?:硬伤|错误|偏差|写错了|违背了|不符|混淆)|哪一项[^，？。]*?(?:准确|反弹|错误|正确)|区别于|完全一致|永久死亡|最早|最核心|最根本|最标志性|真实身份|真实关系|真实身世|真正目的|直接原因|历史位置|核心定位|核心精髓|游戏内世界观编年史|公开发售)/g;
  const HL_TERMS = [
    '《[^》]+》', '「[^」]+」',
    '\\b(?:199[1-9]|2000|201[589]|150|200)\\s*(?:年)?',
    'BlackJack Studio', 'Career Soft', 'Der Langrisser', 'Knights Errant', 'Sega Saturn', 'Mega Drive',
    'Guyframe', 'Extreme', 'Warsong', 'Masaya', 'Growlanser', 'Wehttam', 'Matthew', 'Böser', 'Gaia', 'Leon', 'Aniki',
    'SSR', 'LLR', 'SFC', 'MD', 'SS', 'PS1', '3DS', 'SP', 'DBA',
    '第一部', '第二部', '第三部', '第四部', '经典五部曲', '经典五代', '四条阵营路线', '帝国四将军',
    '艾露萨莉亚大陆', '艾露萨莉亚', '耶雷斯大陆', '耶雷斯', '托伊瓦尔大陆', '托伊瓦尔', '托尔加姆', '行星盖亚', '盖亚',
    '克里姆索兰达', '克里姆索尼亚', '巴尔迪亚王国', '巴尔迪亚', '达尔希斯帝国', '达尔希斯',
    '雷卡尔特帝国', '雷卡尔特', '卡尔萨斯王国', '卡尔萨斯', '拉卡斯王国', '拉卡斯',
    '利古利亚帝国', '利古利亚', '卡昆西斯王国', '卡昆西斯', '雷吉奥斯联邦', '雷吉奥斯',
    '青龙骑士团', '黑龙魔导士团', '炎龙兵团', '冰龙兵团', '光辉军团', '铸剑者军团', '萨尔拉斯村', '戈塔尔村', '浮空城',
    '露茜莉丝之门', '卡奥斯之门', '破邪之剑', '暗之权杖', '魔导石', '世界树', '佩利亚', '甘多拉基路', '魔动巨兵', '齐格哈特', '贤者水晶', '光影剑魄', '格列哈特', '幼年杰西卡', '光之起源', '丽可丽丝', '索菲亚', '艾路斯利多',
    '女神问答', '时空裂缝', '超绝强化', '巅峰竞技场', '兄贵健身房', '行动顺序', '指挥范围',
    '漆原智志', '岩垂德行', '露茜莉丝', '阿鲁哈萨托', '兰古利萨', '巴恩哈特', '埃格贝尔特', '亚鲁特缪拉',
    '雪露法妮尔', '雷因法鲁斯', '玛丽安蒂尔', '安德里奥', '普蕾茜亚', '安洁丽娜', '蒂亚莉丝', '巴尔加斯', '伊梅尔达',
    '冰渊凌御者', '炎龙破灭者', '辉耀圣召使', '树之贤者',
    '兰迪乌斯', '迪哈尔特', '基扎洛夫', '克拉蕾特', '罗泽希尔', '艾米莉亚', '莉丝蒂尔', '沃尔科夫',
    '艾尔文', '莉亚娜', '波赞鲁', '杰西卡', '西格玛', '拉姆达', '欧米伽', '布琳达', '维拉玖', '艾梅达', '格尼尔', '泽瑞达',
    '尤利娅', '兰芳特', '古巨拉', '芙蕾雅', '蕾伽尔', '克丽丝', '索尼娅', '卡奥斯', '狄高斯', '紫龙游戏', '美赛亚', '超兄贵',
    '无名者', '伊塔', '剑之海', '维尔纳',
    '雷丁', '兰斯', '娜姆', '贝蒂', '海恩', '雪莉', '利昂', '拉娜', '露娜', '法娜', '马修', '罗兰', '维坦', '凪良', '火焰纹章'
  ];
  const HL_RE = new RegExp('(' + HL_TERMS.join('|') + ')', 'g');
  function fmtPrompt(s){
    const safe = esc(s);
    // Split on key-focus matches first so tags never nest
    return safe.split(HL_KEY_RE).map((part, idx) => {
      if (idx % 2 === 1) return '<strong class="qt-hl-key">' + part + '</strong>';
      return part.replace(HL_RE, '<strong class="qt-hl">$1</strong>');
    }).join('');
  }

  const norm = s => String(s || '')
    .trim().toLowerCase()
    .replace(/[\s·・•\-_—–.。，,、!！?？'’"“”()（）]/g, '');

  function defaultSettings(){
    return {
      autoAdvanceOnCorrect: true,
      ebbinghausEnabled: true,
    };
  }

  function loadStore(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.records) {
          parsed.settings = Object.assign(defaultSettings(), parsed.settings || {});
          return parsed;
        }
      }
    } catch(_){}
    return { schemaVersion: 3, records: {}, settings: defaultSettings() };
  }

  function saveStore(){
    try {
      state.schemaVersion = 3;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch(_){}
  }

  function getRec(qid){
    return state.records[qid] || null;
  }

  function ensureRec(qid){
    if (!state.records[qid]) {
      state.records[qid] = {
        wrongCount: 0,
        correctCount: 0,
        streak: 0,
        inMistakes: false,
        bookmarked: false,
        lastWrongAnswer: '',
        lastReviewedAt: 0,
        ebStage: 0,
        nextReviewAt: 0,
      };
    }
    return state.records[qid];
  }

  function isGraduated(rec){
    if (!rec || rec.inMistakes || rec.bookmarked) return false;
    return (rec.streak || 0) >= MASTERY_COUNT || (rec.correctCount || 0) >= MASTERY_COUNT;
  }

  function isDueEbbinghaus(rec, now){
    if (!state.settings.ebbinghausEnabled) return false;
    if (!rec || !rec.lastReviewedAt || rec.inMistakes || rec.bookmarked) return false;
    return rec.nextReviewAt > 0 && now >= rec.nextReviewAt;
  }

  function isMastered(rec, now){
    if (!isGraduated(rec)) return false;
    if (isDueEbbinghaus(rec, now)) return false;
    return true;
  }

  function fmtRelDate(ts){
    if (!state.settings.ebbinghausEnabled) return '已毕业（曲线关闭）';
    if (!ts) return '尚未复习';
    const diff = ts - Date.now();
    if (diff <= 0) {
      const overDays = Math.floor(-diff / DAY_MS);
      return overDays === 0 ? '今日到期' : `已逾期 ${overDays} 天`;
    }
    const days = Math.ceil(diff / DAY_MS);
    return `${days} 天后巩固`;
  }

  function fmtAgo(ts){
    if (!ts) return '—';
    const diff = Date.now() - ts;
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (diff < DAY_MS) return `${Math.floor(diff / 3600000)} 小时前`;
    return `${Math.floor(diff / DAY_MS)} 天前`;
  }

  function shuffle(arr){
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function clearTimersAndAudio(){
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch(_){}
      activeAudio = null;
    }
  }

  const ui = {
    tab: 'setup', // 'setup' | 'play' | 'summary' | 'mistakes'
    selectedLevels: new Set(['T0','T1','T2','T3']),
    selectedEras: new Set(['L1','L2','L3','L4','L5','LM','EX']),
    selectedTypes: new Set(['face','fill','lore','judge','multi','relation','audit','story','history','culture']),
    roleTier: 'all', // 'all' | 'core'
    count: 15, // 10 | 15 | 25 | 0
    mistakeFilterEra: 'ALL',
    mistakeFilterMode: 'active', // 'active' | 'due' | 'mastered' | 'all'
  };

  function matchesSetup(q){
    if (!ui.selectedLevels.has(q.level || 'T1')) return false;
    if (!ui.selectedEras.has(q.era) || !ui.selectedTypes.has(q.type)) return false;
    if (q.type === 'face' && ui.roleTier === 'core' && q.tier !== 'core') return false;
    return true;
  }

  function getStats(){
    const now = Date.now();
    let mistakes = 0, due = 0, mastered = 0, t0Total = 0, t0Mastered = 0;
    for (const q of bank.questions) {
      const r = getRec(q.id);
      const isT0 = q.level === 'T0';
      if (isT0) t0Total++;
      if (!r) continue;
      if (r.inMistakes || r.bookmarked) mistakes++;
      else if (isDueEbbinghaus(r, now)) due++;
      else if (isMastered(r, now)) {
        mastered++;
        if (isT0) t0Mastered++;
      }
    }
    const savedTotal = Object.keys(state.records || {}).length;
    return { total: bank.questions.length, mistakes, due, mastered, savedTotal, t0Total, t0Mastered };
  }

  function filterQuestions(mode){
    const now = Date.now();
    if (mode === 'mistakes') {
      return shuffle(bank.questions.filter(q => {
        const r = getRec(q.id);
        return r && (r.inMistakes || r.bookmarked);
      }));
    }
    if (mode === 't0_remain') {
      return shuffle(bank.questions.filter(q => {
        if (q.level !== 'T0') return false;
        const r = getRec(q.id);
        return !r || !isMastered(r, now);
      }));
    }
    if (mode === 'due') {
      return shuffle(bank.questions.filter(q => {
        const r = getRec(q.id);
        return r && (isDueEbbinghaus(r, now) || r.inMistakes || r.bookmarked);
      }));
    }
    // Normal mode: exclude mastered questions (答对 2 次后不再出现，除非艾宾浩斯到期)
    const pool = bank.questions.filter(matchesSetup);
    const bucketDue = [], bucketMistake = [], bucketProgress = [], bucketUnseen = [];
    for (const q of pool) {
      const r = getRec(q.id);
      if (!r) bucketUnseen.push(q);
      else if (r.inMistakes || r.bookmarked) bucketMistake.push(q);
      else if (isDueEbbinghaus(r, now)) bucketDue.push(q);
      else if (!isMastered(r, now)) bucketProgress.push(q); // 只答对 1 次，还需再出现 1 次
      // isMastered(r, now) => skip (两次出现答对即不再出现)
    }
    const ordered = [
      ...shuffle(bucketDue),
      ...shuffle(bucketMistake),
      ...shuffle(bucketProgress),
      ...shuffle(bucketUnseen),
    ];
    if (ui.count > 0 && ordered.length > ui.count) {
      return ordered.slice(0, ui.count);
    }
    return ordered;
  }

  function isFillQuestion(q){
    if (q.inputMode) return q.inputMode === 'fill';
    return q.type === 'fill' || (q.type === 'face' && (q.rarity === 'SSR' || q.rarity === 'LLR'));
  }

  function isJudgeQuestion(q){
    return q.inputMode === 'judge' || q.type === 'judge';
  }

  function isMultiQuestion(q){
    return q.inputMode === 'multi' || q.type === 'multi';
  }

  function startSession(mode, customList){
    clearTimersAndAudio();
    const list = customList || filterQuestions(mode);
    if (!list.length) return;
    session = {
      mode: mode || 'normal',
      items: list.map(q => {
        const fill = isFillQuestion(q);
        const judge = isJudgeQuestion(q);
        const multi = isMultiQuestion(q);
        let shuffledOpts = null;
        if (!fill && !judge && Array.isArray(q.options)) {
          if (multi) {
            const rightSet = new Set(q.answerIndices || []);
            shuffledOpts = shuffle(q.options.map((text, idx) => ({ text, isRight: rightSet.has(idx) })));
          } else {
            shuffledOpts = shuffle(q.options.map((text, idx) => ({ text, isRight: idx === q.answerIndex })));
          }
        }
        return {
          q,
          isFill: fill,
          isJudge: judge,
          isMulti: multi,
          shuffledOpts,
          selectedSet: new Set(),
          artIdx: 0,
          answered: false,
          lastCorrect: false,
          usedHint: 0,
          chosenIndex: -1,
          chosenBool: null,
          typedValue: '',
          graduated: false,
        };
      }),
      idx: 0,
    };
    ui.tab = 'play';
    render();
    const inp = document.querySelector('#quiz .qt-input');
    if (inp) inp.focus();
  }

  function recordOutcome(q, isCorrect, usedHint, userAnswer){
    const now = Date.now();
    const rec = ensureRec(q.id);
    rec.lastReviewedAt = now;
    let graduated = false;

    if (isCorrect) {
      rec.correctCount++;
      if (!usedHint) {
        rec.streak++;
        if (rec.inMistakes) {
          if (rec.streak >= MASTERY_COUNT) {
            rec.inMistakes = false;
            rec.bookmarked = false;
            rec.ebStage = 1;
            rec.nextReviewAt = now + EB_INTERVALS_DAYS[0] * DAY_MS;
            graduated = true;
          } else {
            rec.ebStage = 0;
            rec.nextReviewAt = now;
          }
        } else if (rec.streak >= MASTERY_COUNT) {
          rec.ebStage = Math.min((rec.ebStage || 0) + 1, EB_INTERVALS_DAYS.length - 1);
          rec.nextReviewAt = now + EB_INTERVALS_DAYS[rec.ebStage] * DAY_MS;
          if (rec.streak === MASTERY_COUNT) graduated = true;
        } else {
          // 答对 1 次，还未满 2 次
          rec.nextReviewAt = now;
        }
      } else {
        rec.nextReviewAt = now + DAY_MS;
      }
    } else {
      rec.wrongCount++;
      rec.streak = 0;
      rec.inMistakes = true;
      rec.lastWrongAnswer = userAnswer || '';
      rec.ebStage = 0;
      rec.nextReviewAt = now;
    }

    saveStore();
    return graduated;
  }

  function maybeAutoAdvance(item){
    if (item.lastCorrect && !item.usedHint && state.settings.autoAdvanceOnCorrect) {
      autoTimer = setTimeout(() => {
        autoTimer = null;
        nextQuestion();
      }, 420);
    }
  }

  function toggleMultiOpt(optIdx){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered || !item.isMulti || !item.shuffledOpts || !item.shuffledOpts[optIdx]) return;
    if (item.selectedSet.has(optIdx)) item.selectedSet.delete(optIdx);
    else item.selectedSet.add(optIdx);
    render();
  }

  function submitMulti(gaveUp){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered || !item.isMulti || !item.shuffledOpts) return;
    if (!gaveUp && item.selectedSet.size === 0) return;
    let isCorrect = false;
    if (!gaveUp) {
      isCorrect = item.shuffledOpts.every((opt, i) => opt.isRight === item.selectedSet.has(i));
    }
    item.answered = true;
    item.lastCorrect = isCorrect;
    item.userAnswer = gaveUp
      ? '（直接看答案）'
      : [...item.selectedSet].sort((a,b)=>a-b).map(i => item.shuffledOpts[i].text).join('；');
    item.graduated = recordOutcome(item.q, isCorrect, false, item.userAnswer);
    render();
    maybeAutoAdvance(item);
  }

  function submitJudge(valBool, gaveUp){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered || !item.isJudge) return;
    item.answered = true;
    item.chosenBool = gaveUp ? null : !!valBool;
    item.lastCorrect = !gaveUp && (!!valBool === !!item.q.answerBool);
    item.userAnswer = gaveUp ? '（直接看答案）' : (valBool ? '正确' : '错误');
    item.graduated = recordOutcome(item.q, item.lastCorrect, false, item.userAnswer);
    render();
    maybeAutoAdvance(item);
  }

  function giveUpChoice(){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered || !item.shuffledOpts) return;
    item.answered = true;
    item.chosenIndex = -1;
    item.lastCorrect = false;
    item.userAnswer = '（直接看答案）';
    item.graduated = recordOutcome(item.q, false, false, item.userAnswer);
    render();
  }

  function triggerHint(){
    if (!session) return;
    const cur = session.items[session.idx];
    if (cur.answered || !cur.isFill) return;
    if (cur.usedHint >= 2) {
      submitTextAnswer('', true);
      return;
    }
    const inp = document.querySelector('#quiz .qt-input');
    if (inp) cur.typedValue = inp.value;
    cur.usedHint = Math.min(2, cur.usedHint + 1);
    render();
    const inp2 = document.querySelector('#quiz .qt-input');
    if (inp2) inp2.focus();
  }

  function toggleArt(){
    if (!session) return;
    const cur = session.items[session.idx];
    const imgs = cur.q.imgs;
    if (!imgs || imgs.length < 2) return;
    const inp = document.querySelector('#quiz .qt-input');
    if (inp && !cur.answered) cur.typedValue = inp.value;
    cur.artIdx = (cur.artIdx + 1) % imgs.length;
    render();
    const inp2 = document.querySelector('#quiz .qt-input');
    if (inp2 && !cur.answered) inp2.focus();
  }

  function toggleBookmarkCurrent(){
    if (!session) return;
    const qid = session.items[session.idx].q.id;
    const rec = ensureRec(qid);
    rec.bookmarked = !rec.bookmarked;
    if (rec.bookmarked) rec.inMistakes = true;
    saveStore();
    render();
  }

  function submitChoice(optIdx){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered || !item.shuffledOpts) return;
    const picked = item.shuffledOpts[optIdx];
    if (!picked) return;
    item.answered = true;
    item.chosenIndex = optIdx;
    item.lastCorrect = !!picked.isRight;
    item.userAnswer = picked.text;
    item.graduated = recordOutcome(item.q, item.lastCorrect, false, picked.text);
    render();
    maybeAutoAdvance(item);
  }

  function submitTextAnswer(rawInput, gaveUp){
    if (!session) return;
    const item = session.items[session.idx];
    if (item.answered) return;
    const val = String(rawInput || '').trim();
    if (!gaveUp && !val) return;
    const valid = [item.q.answer, ...(item.q.aliases || [])].map(norm);
    const isCorrect = !gaveUp && valid.includes(norm(val));
    item.answered = true;
    item.typedValue = gaveUp ? '（放弃作答）' : val;
    item.userAnswer = item.typedValue;
    item.lastCorrect = isCorrect;
    item.graduated = recordOutcome(item.q, isCorrect, item.usedHint > 0, item.typedValue);
    render();
    maybeAutoAdvance(item);
  }

  function prevQuestion(){
    clearTimersAndAudio();
    if (!session || session.idx <= 0) return;
    session.idx--;
    render();
  }

  function nextQuestion(){
    clearTimersAndAudio();
    if (!session) return;
    if (session.idx + 1 >= session.items.length) {
      ui.tab = 'summary';
      render();
      return;
    }
    session.idx++;
    render();
    const cur = session.items[session.idx];
    if (cur && !cur.answered) {
      const inp = document.querySelector('#quiz .qt-input');
      if (inp) inp.focus();
    }
  }

  function exportBackup(){
    const payload = {
      schemaVersion: 3,
      bankVersion: bank ? bank.version : 3,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      records: state.records,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `langrisser-trial-save-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importBackupFile(file){
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || !parsed.records || typeof parsed.records !== 'object') {
          alert('文件格式不正确，未找到有效存档记录。');
          return;
        }
        // 兼容未来新题库：按题目 ID 智能合并，保留旧档与未知/未来 ID，取最近复习状态
        const incoming = parsed.records;
        const existing = state.records || {};
        const merged = Object.assign({}, existing);
        let added = 0, updated = 0;
        for (const [qid, rec] of Object.entries(incoming)) {
          if (!rec || typeof rec !== 'object') continue;
          const prev = merged[qid];
          if (!prev) {
            merged[qid] = rec;
            added++;
          } else if ((rec.lastReviewedAt || 0) >= (prev.lastReviewedAt || 0)) {
            merged[qid] = Object.assign({}, prev, rec);
            updated++;
          }
        }
        state = {
          schemaVersion: 3,
          records: merged,
          settings: Object.assign(defaultSettings(), state.settings, parsed.settings || {}),
        };
        saveStore();
        render();
        alert(`导入成功！合并新增 ${added} 条、更新 ${updated} 条记录（已兼容未来新题库 ID，未覆盖本地更新进度）。`);
      } catch(_) {
        alert('JSON 解析失败，请检查存档文件。');
      }
    };
    reader.readAsText(file);
  }

  function eraLabel(id){
    const f = bank.eras.find(e => e.id === id);
    return f ? f.label : id;
  }

  function typeLabel(id){
    const f = bank.types.find(t => t.id === id);
    return f ? f.label : id;
  }

  function renderTopBar(stats){
    const dueTag = stats.due > 0 ? `<span class="qt-badge-due">${stats.due}</span>` : '';
    const errTag = stats.mistakes > 0 ? `<span class="qt-badge-err">${stats.mistakes}</span>` : '';
    const ebOn = !!state.settings.ebbinghausEnabled;
    const t0Pct = stats.t0Total ? Math.round((stats.t0Mastered / stats.t0Total) * 100) : 0;
    const t0Remain = Math.max(0, stats.t0Total - stats.t0Mastered);
    return `
      <header class="qt-head">
        <div>
          <small>TRIAL OF LANGRISSER &nbsp;·&nbsp; 《剑之海》品牌营销 IP 内训</small>
          <h2>圣剑试炼</h2>
          <p>SSR / LLR 角色与核心通识为填空题，其余角色与地名/剧情均为选择、判断或多选。每题答对 <strong>2 次</strong>毕业不再出现；可按 T0–T3 营销梯度分阶训练，并随时导出/导入本地存档。</p>
        </div>
        <div class="qt-metrics">
          <div><b>${stats.mastered}</b><span>已掌握</span></div>
          <div class="${stats.mistakes ? 'is-warn' : ''}"><b>${stats.mistakes}</b><span>活跃错题</span></div>
          <div class="${ebOn && stats.due ? 'is-due' : ''}"><b>${ebOn ? stats.due : '关'}</b><span>${ebOn ? '曲线到期' : '遗忘曲线'}</span></div>
          <div><b>${stats.total}</b><span>题库总量</span></div>
        </div>
      </header>
      ${stats.t0Total ? `
        <div class="qt-t0-bar">
          <div class="qt-t0-info">
            <span class="qt-tag is-lvl is-t0">T0 红线通关度</span>
            <b>${stats.t0Mastered} / ${stats.t0Total}</b>
            <small>（${t0Pct}% · 对外写稿不踩雷及格线）</small>
          </div>
          <div class="qt-t0-track"><i style="width:${t0Pct}%"></i></div>
          ${t0Remain > 0
            ? `<button type="button" class="qt-btn-subtle" data-start="t0_remain">专攻未过 T0（${t0Remain}题）</button>`
            : `<span class="qt-t0-done">✓ T0 红线已全部通关</span>`}
        </div>
      ` : ''}
      <div class="qt-subbar">
        <nav class="qt-tabs" aria-label="试炼视图切换">
          <button type="button" data-tab="setup" aria-pressed="${ui.tab==='setup'||ui.tab==='play'||ui.tab==='summary'}">出题与试炼</button>
          <button type="button" data-tab="mistakes" aria-pressed="${ui.tab==='mistakes'}">本地错题库 ${errTag}${dueTag}</button>
        </nav>
        <div class="qt-save-inline">
          <button type="button" class="qt-btn-subtle" data-export="1" title="导出本地进度 JSON，可导入到线上新网页或未来新题库">导出存档</button>
          <label class="qt-btn-subtle qt-import-lbl" title="从 JSON 文件导入并合并答题记录（兼容新旧题库）">导入存档<input type="file" id="qt-import-top" accept=".json" hidden></label>
        </div>
      </div>
    `;
  }

  function renderSetup(stats){
    const allInScope = bank.questions.filter(matchesSetup);
    const activePool = filterQuestions('normal');
    const now = Date.now();
    const masteredInScope = allInScope.filter(q => isMastered(getRec(q.id), now)).length;
    const remainingCount = allInScope.length - masteredInScope;
    const poolDue = allInScope.filter(q => { const r = getRec(q.id); return r && (isDueEbbinghaus(r, now) || r.inMistakes || r.bookmarked); }).length;

    const levelsList = bank.levels || [
      { id: 'T0', label: 'T0 底线红线', sub: '对外宣发绝不可错' },
      { id: 'T1', label: 'T1 情怀钩子', sub: '高频角色、名梗与卖点' },
      { id: 'T2', label: 'T2 深度脉络', sub: '跨代血脉与师徒因果' },
      { id: 'T3', label: 'T3 战略口径', sub: 'IP周期与《剑之海》定位' },
    ];
    const levelBtns = levelsList.map(lv => {
      const cnt = bank.questions.filter(q => (q.level || 'T1') === lv.id).length;
      const on = ui.selectedLevels.has(lv.id);
      return `<button type="button" class="qt-chip qt-lvl-chip is-${lv.id.toLowerCase()}" data-level="${lv.id}" aria-pressed="${on}"><strong>${esc(lv.label)}</strong><small>${esc(lv.sub)} · ${cnt}题</small></button>`;
    }).join('');

    const eraBtns = bank.eras.map(e => {
      const cnt = bank.questions.filter(q => q.era === e.id && ui.selectedLevels.has(q.level || 'T1')).length;
      const on = ui.selectedEras.has(e.id);
      return `<button type="button" class="qt-chip" data-era="${e.id}" aria-pressed="${on}"><strong>${esc(e.label)}</strong><small>${esc(e.sub)} · ${cnt}题</small></button>`;
    }).join('');

    const typeBtns = bank.types.map(t => {
      const cnt = bank.questions.filter(q =>
        q.type === t.id && ui.selectedLevels.has(q.level || 'T1') && ui.selectedEras.has(q.era) &&
        !(q.type === 'face' && ui.roleTier === 'core' && q.tier !== 'core')
      ).length;
      const on = ui.selectedTypes.has(t.id);
      return `<button type="button" class="qt-pill" data-type="${t.id}" aria-pressed="${on}">${esc(t.label)} <small>(${cnt})</small></button>`;
    }).join('');

    const countBtns = [10, 15, 25, 0].map(n => `
      <button type="button" class="qt-pill" data-count="${n}" aria-pressed="${ui.count===n}">${n === 0 ? `全部未毕业 (${remainingCount})` : `${n} 题`}</button>
    `).join('');

    const autoOn = !!state.settings.autoAdvanceOnCorrect;
    const ebOn = !!state.settings.ebbinghausEnabled;

    return `
      <div class="qt-setup">
        ${ebOn && stats.due > 0 ? `
          <div class="qt-banner-due">
            <div>
              <strong>艾宾浩斯记忆曲线提醒</strong>
              <span>有 <b>${stats.due}</b> 道已学题目达到遗忘临界点，系统已自动将其排入待巩固队列。</span>
            </div>
            <button type="button" class="qt-btn-gold" data-start="due">立即巩固 (${stats.due + stats.mistakes})</button>
          </div>
        ` : ''}

        <section class="qt-group">
          <div class="qt-group-head">
            <h3><span>01</span> 选择营销掌握梯度（T0–T3）</h3>
            <div class="qt-quick">
              <button type="button" data-lvl-preset="all">全梯度</button>
              <button type="button" data-lvl-preset="t0">仅 T0 红线</button>
              <button type="button" data-lvl-preset="t01">T0+T1 营销高频</button>
            </div>
          </div>
          <div class="qt-lvl-grid">${levelBtns}</div>
        </section>

        <section class="qt-group">
          <div class="qt-group-head">
            <h3><span>02</span> 选择作品代际</h3>
            <div class="qt-quick">
              <button type="button" data-era-all="1">全选</button>
              <button type="button" data-era-classic="1">经典五代</button>
              <button type="button" data-era-all="0">清空</button>
            </div>
          </div>
          <div class="qt-era-grid">${eraBtns}</div>
        </section>

        <section class="qt-group">
          <div class="qt-group-head">
            <h3><span>03</span> 选择题型板块</h3>
          </div>
          <div class="qt-pill-row">${typeBtns}</div>
        </section>

        <section class="qt-group">
          <div class="qt-group-head">
            <h3><span>04</span> 角色重要度与记忆偏好</h3>
          </div>
          <div class="qt-prefs-row">
            <div class="qt-pill-row">
              <button type="button" class="qt-pill" data-tier="all" aria-pressed="${ui.roleTier==='all'}">全部角色（SSR/LLR填空 + SR/R选择）</button>
              <button type="button" class="qt-pill" data-tier="core" aria-pressed="${ui.roleTier==='core'}">仅 SSR / LLR / 神祇（全填空）</button>
            </div>
            <div class="qt-toggles-group">
              <button type="button" class="qt-toggle" data-toggle-auto="1" aria-pressed="${autoOn}">
                <i></i><span>答对直接下一题</span>
              </button>
              <button type="button" class="qt-toggle" data-toggle-eb="1" aria-pressed="${ebOn}">
                <i></i><span>艾宾浩斯遗忘曲线</span>
              </button>
            </div>
          </div>
        </section>

        <section class="qt-group">
          <div class="qt-group-head">
            <h3><span>05</span> 本轮题量</h3>
          </div>
          <div class="qt-pill-row">${countBtns}</div>
        </section>

        <div class="qt-launch">
          <button type="button" class="qt-btn-primary" data-start="normal" ${activePool.length ? '' : 'disabled'}>
            ${activePool.length
              ? `开始圣剑试炼（本轮 ${activePool.length} 题 · 待掌握 ${remainingCount} 题${poolDue ? ` · 含 ${poolDue} 题优先复习` : ''}）`
              : (allInScope.length ? '当前范围已全部掌握（可在错题库重练已掌握档案）' : '请至少选择 1 个代际与题型')}
          </button>
          ${stats.mistakes > 0 ? `
            <button type="button" class="qt-btn-ghost" data-start="mistakes">专攻错题本（${stats.mistakes} 题）</button>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderStreakDots(rec){
    if (!rec) return '';
    const s = Math.min(rec.streak || 0, MASTERY_COUNT);
    if (!rec.inMistakes && s >= MASTERY_COUNT) return '';
    const label = rec.inMistakes ? '出库进度' : '掌握进度';
    const dots = Array.from({ length: MASTERY_COUNT }, (_, i) =>
      `<i class="${i < s ? 'on' : ''}"></i>`
    ).join('');
    return `<span class="qt-streak" title="答对 ${MASTERY_COUNT} 次即毕业不再出现">${label} ${dots} <em>${s}/${MASTERY_COUNT}</em></span>`;
  }

  const preloadedImgs = new Set();
  function preloadUpcomingArt(){
    if (!session) return;
    for (let offset = 1; offset <= 2; offset++) {
      const nxt = session.items[session.idx + offset];
      if (!nxt || !nxt.q) continue;
      const urls = [];
      if (nxt.q.imgs) nxt.q.imgs.forEach(im => im.src && urls.push(im.src));
      else if (nxt.q.img) urls.push(nxt.q.img);
      if (nxt.q.pairImgs) nxt.q.pairImgs.forEach(u => u && urls.push(u));
      for (const u of urls) {
        if (!preloadedImgs.has(u)) {
          preloadedImgs.add(u);
          const im = new Image();
          im.decoding = 'async';
          im.src = u;
        }
      }
    }
  }

  function renderPlay(){
    preloadUpcomingArt();
    const item = session.items[session.idx];
    const q = item.q;
    const rec = getRec(q.id);
    const doneCount = session.items.filter(x => x.answered).length;
    const pct = Math.round((doneCount / session.items.length) * 100);
    const modeTitle = session.mode === 'mistakes' ? '错题专攻' : session.mode === 'due' ? '记忆曲线巩固' : '圣剑试炼';
    const isBookmarked = !!(rec && rec.bookmarked);
    const autoOn = !!state.settings.autoAdvanceOnCorrect;
    const hideExplanation = item.answered && item.lastCorrect && !item.usedHint && autoOn && !!autoTimer;

    let bodyHtml = '';

    if (q.type === 'face') {
      const imgs = q.imgs && q.imgs.length ? q.imgs : [{ label: '立绘', src: q.img, kind: q.imgKind || 'stand' }];
      const curImg = imgs[item.artIdx] || imgs[0];
      const imgClass = curImg.kind === 'stand' ? 'is-stand' : 'is-classic';
      const artSwitchHtml = imgs.length > 1 ? `
        <div class="qt-art-switch" role="group" aria-label="切换新旧立绘">
          ${imgs.map((im, i) => `
            <button type="button" data-art-idx="${i}" aria-pressed="${i===item.artIdx}">${esc(im.label)}</button>
          `).join('')}
        </div>
      ` : '';

      let rightPanel = '';
      if (item.isFill) {
        rightPanel = `
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          ${item.usedHint >= 1 ? `<div class="qt-hint"><b>线索 1：</b>${esc(q.hint1)}</div>` : ''}
          ${item.usedHint >= 2 ? `<div class="qt-hint"><b>线索 2：</b>${esc(q.hint2)}</div>` : ''}
          ${!item.answered ? `
            <form class="qt-face-form" id="qt-text-form">
              <input type="text" class="qt-input" autocomplete="off" placeholder="输入角色中文名（支持常见译名）…" value="${esc(item.typedValue)}">
              <div class="qt-face-actions">
                <button type="submit" class="qt-btn-primary">提交 <kbd>Enter</kbd></button>
                ${item.usedHint < 2 ? `<button type="button" class="qt-btn-ghost" data-hint="1">提示 (${item.usedHint}/2) <kbd>Tab</kbd></button>` : ''}
                <button type="button" class="qt-btn-subtle" data-giveup="1">看答案 <kbd>${item.usedHint >= 2 ? 'Tab / ⇧Enter' : '⇧Enter'}</kbd></button>
              </div>
            </form>
          ` : hideExplanation ? `
            <div class="qt-fast-ok">✓ 辨认正确：<b>${esc(q.answer)}</b>（即将进入下一题…）</div>
          ` : `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? (item.usedHint ? '答对了（已使用提示 · 明日再巩固）' : '辨认正确') : '辨认有误 · 已记入错题库'}</strong>
                <span>你的作答：${esc(item.typedValue)} &nbsp;｜&nbsp; 正确答案：<b>${esc(q.answer)}</b>${q.rarity ? ` <em class="qt-rarity">${esc(q.rarity)}</em>` : ''}</span>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往站内档案复盘 →</a>` : ''}
              </div>
            </div>
          `}
        `;
      } else {
        // Non-SSR/LLR face recognition => 4-choice MCQ!
        const letters = ['A', 'B', 'C', 'D'];
        const optsHtml = item.shuffledOpts.map((opt, idx) => {
          let cls = 'qt-opt';
          if (item.answered) {
            if (opt.isRight) cls += ' is-right';
            else if (idx === item.chosenIndex) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return `
            <button type="button" class="${cls}" data-opt="${idx}" ${item.answered ? 'disabled' : ''}>
              <i>${letters[idx]}</i>
              <span>${esc(opt.text)}</span>
            </button>
          `;
        }).join('');
        rightPanel = `
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          <div class="qt-opts qt-opts-2col">${optsHtml}</div>
          ${item.answered && !hideExplanation ? `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? '辨认正确' : '辨认有误 · 已记入错题库'}</strong>
                <span>正确答案：<b>${esc(q.answer)}</b>${q.rarity ? ` <em class="qt-rarity">${esc(q.rarity)}</em>` : ''}</span>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往站内档案复盘 →</a>` : ''}
              </div>
            </div>
          ` : ''}
        `;
      }

      bodyHtml = `
        <div class="qt-face-layout">
          <div class="qt-face-col">
            <figure class="qt-face-stage ${imgClass}">
              <img src="${esc(curImg.src)}" alt="待辨认角色立绘">
            </figure>
            ${artSwitchHtml}
          </div>
          <div class="qt-face-panel">${rightPanel}</div>
        </div>
      `;
    } else if (item.isFill) {
      const fillAudioHtml = q.audio ? `
        <div class="qt-audio-box">
          <button type="button" class="qt-audio-btn" data-audio="${esc(q.audio)}">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><polygon points="6,4 20,12 6,20" fill="currentColor"/></svg>
            <span>试听曲目片段</span>
          </button>
          <small>点击试听本地音频辅助作答（失焦态按 M 播/停）</small>
        </div>
      ` : '';
      bodyHtml = `
        <div class="qt-fill-card">
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          ${fillAudioHtml}
          ${item.usedHint >= 1 ? `<div class="qt-hint"><b>线索 1：</b>${esc(q.hint1)}</div>` : ''}
          ${item.usedHint >= 2 ? `<div class="qt-hint"><b>线索 2：</b>${esc(q.hint2)}</div>` : ''}
          ${!item.answered ? `
            <form class="qt-face-form" id="qt-text-form">
              <input type="text" class="qt-input" autocomplete="off" placeholder="输入关键词或名称（支持常见译名与中英文）…" value="${esc(item.typedValue)}">
              <div class="qt-face-actions">
                <button type="submit" class="qt-btn-primary">提交 <kbd>Enter</kbd></button>
                ${item.usedHint < 2 ? `<button type="button" class="qt-btn-ghost" data-hint="1">提示 (${item.usedHint}/2) <kbd>Tab</kbd></button>` : ''}
                <button type="button" class="qt-btn-subtle" data-giveup="1">看答案 <kbd>${item.usedHint >= 2 ? 'Tab / ⇧Enter' : '⇧Enter'}</kbd></button>
              </div>
            </form>
          ` : hideExplanation ? `
            <div class="qt-fast-ok">✓ 回答正确：<b>${esc(q.answer)}</b>（即将进入下一题…）</div>
          ` : `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? (item.usedHint ? '答对了（已使用提示 · 明日再巩固）' : '回答正确') : '回答有误 · 已记入错题库'}</strong>
                <span>你的作答：${esc(item.typedValue)} &nbsp;｜&nbsp; 正确答案：<b>${esc(q.answer)}</b></span>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往对应栏目查阅详情 →</a>` : ''}
              </div>
            </div>
          `}
        </div>
      `;
    } else if (item.isMulti) {
      const letters = ['A', 'B', 'C', 'D'];
      const optsHtml = item.shuffledOpts.map((opt, idx) => {
        const picked = item.selectedSet.has(idx);
        let cls = 'qt-opt qt-multi-opt';
        if (!item.answered && picked) cls += ' is-picked';
        if (item.answered) {
          if (opt.isRight && picked) cls += ' is-right';
          else if (opt.isRight && !picked) cls += ' is-missed';
          else if (!opt.isRight && picked) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        return `
          <button type="button" class="${cls}" data-multi-opt="${idx}" ${item.answered ? 'disabled' : ''}>
            <i>${picked ? '✓' : letters[idx]}</i>
            <span>${esc(opt.text)}</span>
          </button>
        `;
      }).join('');
      const rightList = item.shuffledOpts.filter(o => o.isRight).map(o => o.text).join('；');
      bodyHtml = `
        <div class="qt-mcq">
          <div class="qt-judge-eyebrow">多选排雷 · 可勾选 2–4 项，全选准确得分（1–4 勾选 · Enter 提交）</div>
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          <div class="qt-opts">${optsHtml}</div>
          ${!item.answered ? `
            <div class="qt-face-actions" style="margin-top:16px">
              <button type="button" class="qt-btn-primary" data-submit-multi="1" ${item.selectedSet.size ? '' : 'disabled'}>确认提交多选（已选 ${item.selectedSet.size} 项）<kbd>Enter</kbd></button>
            </div>
          ` : !hideExplanation ? `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? '多选全中' : '多选有误或漏选 · 已记入错题库'}</strong>
                <span>全部正确项：<b>${esc(rightList)}</b></span>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往对应栏目查阅详情 →</a>` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (item.isJudge) {
      const rightBool = !!q.answerBool;
      const clsT = item.answered ? (rightBool ? ' is-right' : (item.chosenBool === true ? ' is-wrong' : ' is-dim')) : '';
      const clsF = item.answered ? (!rightBool ? ' is-right' : (item.chosenBool === false ? ' is-wrong' : ' is-dim')) : '';
      bodyHtml = `
        <div class="qt-judge-card">
          <div class="qt-judge-eyebrow">红线排雷 · 判断以下陈述正误</div>
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          <div class="qt-judge-btns">
            <button type="button" class="qt-opt qt-judge-opt${clsT}" data-judge="1" ${item.answered ? 'disabled' : ''}>
              <i>1</i><span>✓ 正确（符合官方设定）</span><kbd>T</kbd>
            </button>
            <button type="button" class="qt-opt qt-judge-opt${clsF}" data-judge="0" ${item.answered ? 'disabled' : ''}>
              <i>2</i><span>× 错误（存在事实硬伤）</span><kbd>F</kbd>
            </button>
          </div>
          ${item.answered && !hideExplanation ? `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? '判断正确' : '判断有误 · 已记入错题库'}</strong>
                <span>正确答案：<b>${rightBool ? '✓ 正确' : '× 错误'}</b></span>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往对应栏目查阅详情 →</a>` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else {
      const letters = ['A', 'B', 'C', 'D'];
      const pairHtml = (q.type === 'relation' && Array.isArray(q.pair) && q.pair.length === 2) ? `
        <div class="qt-rel-banner">
          <div class="qt-rel-node">
            ${q.pairImgs && q.pairImgs[0] ? `<img src="${esc(q.pairImgs[0])}" alt="${esc(q.pair[0])}">` : ''}
            <b>${esc(q.pair[0])}</b>
          </div>
          <div class="qt-rel-link" aria-hidden="true">↔</div>
          <div class="qt-rel-node">
            ${q.pairImgs && q.pairImgs[1] ? `<img src="${esc(q.pairImgs[1])}" alt="${esc(q.pair[1])}">` : ''}
            <b>${esc(q.pair[1])}</b>
          </div>
        </div>
      ` : '';
      const audioHtml = q.audio ? `
        <div class="qt-audio-box">
          <button type="button" class="qt-audio-btn" data-audio="${esc(q.audio)}">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><polygon points="6,4 20,12 6,20" fill="currentColor"/></svg>
            <span>试听曲目片段</span>
          </button>
          <small>使用本地离线音频，可随时暂停</small>
        </div>
      ` : '';
      const optsHtml = item.shuffledOpts.map((opt, idx) => {
        let cls = 'qt-opt';
        if (item.answered) {
          if (opt.isRight) cls += ' is-right';
          else if (idx === item.chosenIndex) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        return `
          <button type="button" class="${cls}" data-opt="${idx}" ${item.answered ? 'disabled' : ''}>
            <i>${letters[idx]}</i>
            <span>${esc(opt.text)}</span>
          </button>
        `;
      }).join('');

      bodyHtml = `
        <div class="qt-mcq">
          ${pairHtml}
          <p class="qt-prompt">${fmtPrompt(q.prompt)}</p>
          ${audioHtml}
          <div class="qt-opts">${optsHtml}</div>
          ${item.answered && !hideExplanation ? `
            <div class="qt-answer-reveal ${item.lastCorrect ? 'is-ok' : 'is-bad'}">
              <div class="qt-verdict">
                <strong>${item.lastCorrect ? '回答正确' : '回答有误 · 已记入错题库'}</strong>
              </div>
              <p>${esc(q.explanation)}</p>
              <div class="qt-reveal-links">
                ${q.link ? `<a href="${esc(q.link)}">前往对应栏目查阅详情 →</a>` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    const gradMsg = item.answered && item.graduated
      ? `<div class="qt-grad-toast">已答对满 ${MASTERY_COUNT} 次，本题正式毕业不再常规出现${state.settings.ebbinghausEnabled ? '（将按艾宾浩斯遗忘曲线到期提醒）' : ''}！</div>`
      : '';

    const canPrev = session.idx > 0;
    const isLast = session.idx + 1 >= session.items.length;

    return `
      <div class="qt-stage">
        <div class="qt-stage-top">
          <div class="qt-stage-meta">
            <button type="button" class="qt-back" data-quit="1">← 返回配置</button>
            <span class="qt-tag">${esc(modeTitle)}</span>
            ${q.level ? `<span class="qt-tag is-lvl is-${q.level.toLowerCase()}">${esc(q.level)}</span>` : ''}
            <span class="qt-tag is-gold">${esc(eraLabel(q.era))}</span>
            <span class="qt-tag">${item.isFill ? '填空题' : item.isJudge ? '判断题' : item.isMulti ? '多选题' : q.type === 'lore' ? '核心设定' : q.type === 'relation' ? '关键关系' : q.type === 'audit' ? '审稿排雷' : '选择题'}</span>
            ${q.rarity && q.type === 'face' ? `<span class="qt-tag is-rarity">${esc(q.rarity)}</span>` : ''}
            ${renderStreakDots(rec)}
          </div>
          <div class="qt-stage-right">
            <button type="button" class="qt-toggle is-compact" data-toggle-auto="1" aria-pressed="${autoOn}" title="答对后不展示解析直接进入下一题">
              <i></i><span>答对直跳</span>
            </button>
            <div class="qt-progress-text">${session.idx + 1} / ${session.items.length}</div>
          </div>
        </div>
        <div class="qt-bar"><i style="width:${pct}%"></i></div>
        ${bodyHtml}
        ${gradMsg}
        <footer class="qt-stage-foot">
          <div class="qt-foot-left">
            <button type="button" class="qt-btn-subtle" data-prev="1" ${canPrev ? '' : 'disabled'}>← 上一题 <kbd>←</kbd></button>
            <button type="button" class="qt-btn-subtle" data-bookmark="${esc(q.id)}" aria-pressed="${isBookmarked}">
              ${isBookmarked ? '★ 已标薄弱' : '☆ 标记薄弱'} <kbd>B</kbd>
            </button>
            ${!item.answered && !item.isFill ? `<button type="button" class="qt-btn-subtle" data-giveup-choice="1">不会·看答案 <kbd>P</kbd></button>` : ''}
          </div>
          <div class="qt-foot-right">
            ${item.answered ? `
              <button type="button" class="qt-btn-primary" data-next="1">
                ${isLast ? '查看试炼结算' : '下一题'} <kbd>Enter</kbd>
              </button>
            ` : `
              <span class="qt-kbd-tip">${item.isFill ? 'Tab 提示(3次看答案) · ⇧Enter 看答案 · ⇧Tab 切立绘 · PgUp/Dn 切题' : item.isJudge ? '1/T 正确 · 2/F 错误 · P 看答案 · ←/→ 切题' : item.isMulti ? '1–4 勾选 · Enter 提交 · P 看答案 · ←/→ 切题' : '1–4 选答案 · P 看答案 · ←/→ 切题'}${q.imgs && q.imgs.length > 1 && !item.isFill ? ' · V 切立绘' : ''}${q.audio ? ' · M 听曲' : ''}</span>
              ${!isLast ? `<button type="button" class="qt-btn-subtle" data-next="1">跳过 <kbd>→</kbd></button>` : ''}
            `}
          </div>
        </footer>
      </div>
    `;
  }

  function renderSummary(){
    const answeredItems = session.items.filter(x => x.answered);
    const total = answeredItems.length;
    const right = answeredItems.filter(x => x.lastCorrect).length;
    const rate = total ? Math.round((right / total) * 100) : 0;
    const wrongItems = answeredItems.filter(x => !x.lastCorrect);
    const graduatedCount = answeredItems.filter(x => x.graduated).length;

    return `
      <div class="qt-summary">
        <div class="qt-summary-hero">
          <small>TRIAL COMPLETE · 试炼结算</small>
          <h3>本轮正确率 <b>${rate}%</b></h3>
          <p>共作答 ${total} 题，答对 ${right} 题，新收录/保留错题 ${wrongItems.length} 题${graduatedCount ? `，恭喜 <b>${graduatedCount}</b> 题满 2 次毕业出库` : ''}。</p>
          <div class="qt-launch">
            ${wrongItems.length ? `<button type="button" class="qt-btn-primary" data-retry-wrong="1">立刻重练本轮错题（${wrongItems.length}）</button>` : ''}
            <button type="button" class="qt-btn-ghost" data-tab="setup">返回出题配置</button>
            <button type="button" class="qt-btn-subtle" data-tab="mistakes">打开本地错题库</button>
          </div>
        </div>
        ${wrongItems.length ? `
          <div class="qt-summary-list">
            <h4>本轮错题速览</h4>
            ${wrongItems.map(it => `
              <article class="qt-row">
                <div class="qt-row-meta">
                  <span class="qt-tag is-gold">${esc(eraLabel(it.q.era))}</span>
                  <span class="qt-tag">${it.isFill ? '填空题' : '选择题'}</span>
                </div>
                <div class="qt-row-body">
                  <strong>${it.q.type === 'face' ? `认人：${esc(it.q.answer)}` : esc(it.q.prompt)}</strong>
                  <p>你的作答：<em>${esc(it.userAnswer || '')}</em> &nbsp;·&nbsp; 正解：<b>${esc(it.isJudge ? (it.q.answerBool ? '✓ 正确' : '× 错误') : it.isMulti ? (it.q.answerIndices || []).map(i => it.q.options[i]).join('；') : (it.q.type === 'face' || it.q.type === 'fill') ? it.q.answer : it.q.options[it.q.answerIndex])}</b></p>
                </div>
              </article>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderMistakes(){
    const now = Date.now();
    const list = bank.questions.filter(q => {
      const r = getRec(q.id);
      if (!r) return false;
      if (ui.mistakeFilterEra !== 'ALL' && q.era !== ui.mistakeFilterEra) return false;
      if (ui.mistakeFilterMode === 'active') return r.inMistakes || r.bookmarked;
      if (ui.mistakeFilterMode === 'due') return isDueEbbinghaus(r, now);
      if (ui.mistakeFilterMode === 'mastered') return isMastered(r, now);
      return true;
    }).sort((a, b) => {
      const ra = getRec(a.id), rb = getRec(b.id);
      return (rb.wrongCount - ra.wrongCount) || ((rb.lastReviewedAt || 0) - (ra.lastReviewedAt || 0));
    });

    const modeTabs = [
      ['active', '活跃错题（连对2次出库）'],
      ['due', '记忆曲线到期'],
      ['mastered', '已毕业掌握'],
      ['all', '全部已作答'],
    ].map(([id, label]) => `
      <button type="button" class="qt-pill" data-mf-mode="${id}" aria-pressed="${ui.mistakeFilterMode===id}">${label}</button>
    `).join('');

    const eraOpts = [
      `<option value="ALL"${ui.mistakeFilterEra==='ALL'?' selected':''}>全部代际</option>`,
      ...bank.eras.map(e => `<option value="${e.id}"${ui.mistakeFilterEra===e.id?' selected':''}>${esc(e.label)}</option>`)
    ].join('');

    const rowsHtml = list.length ? list.map(q => {
      const r = getRec(q.id);
      const ansText = isJudgeQuestion(q) ? (q.answerBool ? '✓ 正确' : '× 错误') : isMultiQuestion(q) ? (q.answerIndices || []).map(i => q.options[i]).join('；') : (q.type === 'face' || q.type === 'fill') ? q.answer : q.options[q.answerIndex];
      const statusBadge = r.inMistakes
        ? `<span class="qt-status is-err">错 ${r.wrongCount} 次 · 连对 ${r.streak}/${MASTERY_COUNT}</span>`
        : isDueEbbinghaus(r, now)
          ? `<span class="qt-status is-due">记忆曲线到期 · ${fmtRelDate(r.nextReviewAt)}</span>`
          : `<span class="qt-status is-ok">已掌握 · ${fmtRelDate(r.nextReviewAt)}</span>`;
      const thumbSrc = q.imgs && q.imgs.length ? q.imgs[0].src : q.img;
      return `
        <article class="qt-mcard">
          ${thumbSrc ? `<img class="qt-mthumb" src="${esc(thumbSrc)}" alt="${esc(q.answer || '')}">` : ''}
          <div class="qt-mbody">
            <div class="qt-row-meta">
              ${q.level ? `<span class="qt-tag is-lvl is-${q.level.toLowerCase()}">${esc(q.level)}</span>` : ''}
              <span class="qt-tag is-gold">${esc(eraLabel(q.era))}</span>
              <span class="qt-tag">${isFillQuestion(q) ? '填空题' : isJudgeQuestion(q) ? '判断题' : isMultiQuestion(q) ? '多选题' : '选择题'}</span>
              ${q.rarity ? `<span class="qt-tag is-rarity">${esc(q.rarity)}</span>` : ''}
              ${statusBadge}
              <small>上次复习：${fmtAgo(r.lastReviewedAt)}</small>
            </div>
            <h4>${q.type === 'face' ? `【看图认人】${esc(q.answer)}（${esc(q.hint1)}）` : esc(q.prompt)}</h4>
            <p class="qt-mans">正解：<b>${esc(ansText)}</b>${r.lastWrongAnswer ? ` &nbsp;｜&nbsp; 上次误答：<em>${esc(r.lastWrongAnswer)}</em>` : ''}</p>
            <p class="qt-mexp">${esc(q.explanation)}</p>
            <div class="qt-mactions">
              <button type="button" class="qt-btn-subtle" data-drill-one="${esc(q.id)}">单题重练</button>
              ${r.inMistakes || r.bookmarked ? `<button type="button" class="qt-btn-subtle" data-remove-m="${esc(q.id)}">移出错题本</button>` : `<button type="button" class="qt-btn-subtle" data-add-m="${esc(q.id)}">重新加入错题</button>`}
              ${q.link ? `<a href="${esc(q.link)}">查看站内档案 →</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('') : `<div class="qt-empty">当前筛选条件下暂无记录。去完成一轮试炼后，错题与已掌握档案会自动累积在这里。</div>`;

    return `
      <div class="qt-mistakes">
        <div class="qt-mtoolbar">
          <div class="qt-pill-row">${modeTabs}</div>
          <div class="qt-mtools-right">
            <select class="qt-select" id="qt-era-filter" aria-label="按代际筛选">${eraOpts}</select>
            ${list.length ? `<button type="button" class="qt-btn-primary" data-drill-filtered="1">重练当前列表（${list.length}）</button>` : ''}
          </div>
        </div>
        <div class="qt-mlist">${rowsHtml}</div>
        <footer class="qt-backup">
          <div>
            <strong>跨设备 / 未来题库兼容存档</strong>
            <span>存档按稳定题目 ID 保存，可随时导出 JSON 并无缝导入到线上新网页或未来扩充的新题库中（智能合并、不丢旧记录）。</span>
          </div>
          <div class="qt-backup-btns">
            <button type="button" class="qt-btn-subtle" data-export="1">导出存档 JSON</button>
            <label class="qt-btn-subtle qt-import-lbl">导入并合并 JSON<input type="file" id="qt-import-file" accept=".json" hidden></label>
            <button type="button" class="qt-btn-subtle is-danger" data-reset="1">清空记录</button>
          </div>
        </footer>
      </div>
    `;
  }

  function render(){
    const root = document.getElementById('quiz');
    if (!root || !bank) return;
    const stats = getStats();
    let content = '';
    if (ui.tab === 'setup') content = renderSetup(stats);
    else if (ui.tab === 'play') content = renderPlay();
    else if (ui.tab === 'summary') content = renderSummary();
    else if (ui.tab === 'mistakes') content = renderMistakes();

    root.innerHTML = `<div class="qt-shell">${renderTopBar(stats)}${content}</div>`;
    bindEvents(root);
  }

  function bindEvents(root){
    root.onclick = ev => {
      const t = ev.target.closest('button, a');
      if (!t || !root.contains(t)) return;

      if (t.dataset.tab) {
        clearTimersAndAudio();
        ui.tab = t.dataset.tab;
        render();
        return;
      }
      if (t.dataset.level) {
        const id = t.dataset.level;
        if (ui.selectedLevels.has(id)) ui.selectedLevels.delete(id);
        else ui.selectedLevels.add(id);
        render();
        return;
      }
      if (t.dataset.lvlPreset) {
        const p = t.dataset.lvlPreset;
        if (p === 'all') ui.selectedLevels = new Set(['T0','T1','T2','T3']);
        else if (p === 't0') ui.selectedLevels = new Set(['T0']);
        else if (p === 't01') ui.selectedLevels = new Set(['T0','T1']);
        render();
        return;
      }
      if (t.dataset.era) {
        const id = t.dataset.era;
        if (ui.selectedEras.has(id)) ui.selectedEras.delete(id);
        else ui.selectedEras.add(id);
        render();
        return;
      }
      if (t.dataset.eraAll !== undefined) {
        ui.selectedEras = t.dataset.eraAll === '1'
          ? new Set(bank.eras.map(e => e.id))
          : new Set();
        render();
        return;
      }
      if (t.dataset.eraClassic) {
        ui.selectedEras = new Set(['L1','L2','L3','L4','L5']);
        render();
        return;
      }
      if (t.dataset.type) {
        const id = t.dataset.type;
        if (ui.selectedTypes.has(id)) ui.selectedTypes.delete(id);
        else ui.selectedTypes.add(id);
        render();
        return;
      }
      if (t.dataset.tier) {
        ui.roleTier = t.dataset.tier;
        render();
        return;
      }
      if (t.dataset.toggleAuto) {
        state.settings.autoAdvanceOnCorrect = !state.settings.autoAdvanceOnCorrect;
        saveStore();
        render();
        return;
      }
      if (t.dataset.toggleEb) {
        state.settings.ebbinghausEnabled = !state.settings.ebbinghausEnabled;
        saveStore();
        render();
        return;
      }
      if (t.dataset.artIdx !== undefined) {
        if (session) {
          const cur = session.items[session.idx];
          const inp = root.querySelector('.qt-input');
          if (inp && !cur.answered) cur.typedValue = inp.value;
          cur.artIdx = Number(t.dataset.artIdx);
          render();
          const inp2 = root.querySelector('.qt-input');
          if (inp2) inp2.focus();
        }
        return;
      }
      if (t.dataset.count !== undefined) {
        ui.count = Number(t.dataset.count);
        render();
        return;
      }
      if (t.dataset.start) {
        startSession(t.dataset.start);
        return;
      }
      if (t.dataset.opt !== undefined) {
        submitChoice(Number(t.dataset.opt));
        return;
      }
      if (t.dataset.multiOpt !== undefined) {
        toggleMultiOpt(Number(t.dataset.multiOpt));
        return;
      }
      if (t.dataset.submitMulti) {
        submitMulti(false);
        return;
      }
      if (t.dataset.judge !== undefined) {
        submitJudge(t.dataset.judge === '1', false);
        return;
      }
      if (t.dataset.hint) {
        triggerHint();
        return;
      }
      if (t.dataset.giveup) {
        submitTextAnswer('', true);
        return;
      }
      if (t.dataset.giveupChoice) {
        if (session && session.items[session.idx].isJudge) submitJudge(false, true);
        else if (session && session.items[session.idx].isMulti) submitMulti(true);
        else giveUpChoice();
        return;
      }
      if (t.dataset.prev) {
        prevQuestion();
        return;
      }
      if (t.dataset.next) {
        nextQuestion();
        return;
      }
      if (t.dataset.quit) {
        clearTimersAndAudio();
        ui.tab = 'setup';
        render();
        return;
      }
      if (t.dataset.bookmark) {
        const rec = ensureRec(t.dataset.bookmark);
        rec.bookmarked = !rec.bookmarked;
        if (rec.bookmarked) rec.inMistakes = true;
        saveStore();
        render();
        return;
      }
      if (t.dataset.retryWrong) {
        const wrongQs = session.items.filter(x => x.answered && !x.lastCorrect).map(x => x.q);
        startSession('mistakes', wrongQs);
        return;
      }
      if (t.dataset.mfMode) {
        ui.mistakeFilterMode = t.dataset.mfMode;
        render();
        return;
      }
      if (t.dataset.drillOne) {
        const q = bank.questions.find(x => x.id === t.dataset.drillOne);
        if (q) startSession('mistakes', [q]);
        return;
      }
      if (t.dataset.drillFiltered) {
        const now = Date.now();
        const filtered = bank.questions.filter(q => {
          const r = getRec(q.id);
          if (!r) return false;
          if (ui.mistakeFilterEra !== 'ALL' && q.era !== ui.mistakeFilterEra) return false;
          if (ui.mistakeFilterMode === 'active') return r.inMistakes || r.bookmarked;
          if (ui.mistakeFilterMode === 'due') return isDueEbbinghaus(r, now);
          if (ui.mistakeFilterMode === 'mastered') return isMastered(r, now);
          return true;
        });
        if (filtered.length) startSession('mistakes', shuffle(filtered));
        return;
      }
      if (t.dataset.removeM) {
        const rec = getRec(t.dataset.removeM);
        if (rec) {
          rec.inMistakes = false;
          rec.bookmarked = false;
          rec.streak = MASTERY_COUNT;
          rec.correctCount = Math.max(rec.correctCount || 0, MASTERY_COUNT);
          rec.ebStage = Math.max(1, rec.ebStage || 1);
          rec.nextReviewAt = Date.now() + EB_INTERVALS_DAYS[0] * DAY_MS;
          saveStore();
          render();
        }
        return;
      }
      if (t.dataset.addM) {
        const rec = ensureRec(t.dataset.addM);
        rec.inMistakes = true;
        rec.streak = 0;
        rec.nextReviewAt = Date.now();
        saveStore();
        render();
        return;
      }
      if (t.dataset.audio) {
        const src = t.dataset.audio;
        if (activeAudio && !activeAudio.paused && activeAudio.datasetSrc === src) {
          clearTimersAndAudio();
          t.classList.remove('is-playing');
          const sp = t.querySelector('span');
          if (sp) sp.textContent = '试听曲目片段';
          return;
        }
        clearTimersAndAudio();
        const bgm = document.getElementById('soundEngine');
        if (bgm && !bgm.paused) try { bgm.pause(); } catch(_){}
        const a = new Audio(src);
        a.datasetSrc = src;
        activeAudio = a;
        t.classList.add('is-playing');
        const sp = t.querySelector('span');
        if (sp) sp.textContent = '播放中 · 点击暂停';
        a.onended = () => {
          t.classList.remove('is-playing');
          if (sp) sp.textContent = '重新试听片段';
        };
        a.play().catch(()=>{});
        return;
      }
      if (t.dataset.export) {
        exportBackup();
        return;
      }
      if (t.dataset.reset) {
        if (window.confirm('确定清空本地所有答题记录与错题库吗？此操作无法撤销。')) {
          state = { schemaVersion: 3, records: {}, settings: state.settings };
          saveStore();
          render();
        }
      }
    };

    const form = root.querySelector('#qt-text-form');
    if (form) {
      form.onsubmit = ev => {
        ev.preventDefault();
        const inp = form.querySelector('.qt-input');
        submitTextAnswer(inp ? inp.value : '', false);
      };
    }

    const eraSel = root.querySelector('#qt-era-filter');
    if (eraSel) {
      eraSel.onchange = () => {
        ui.mistakeFilterEra = eraSel.value;
        render();
      };
    }

    for (const id of ['qt-import-top', 'qt-import-file']) {
      const imp = root.querySelector('#' + id);
      if (imp) {
        imp.onchange = () => {
          importBackupFile(imp.files && imp.files[0]);
          imp.value = '';
        };
      }
    }
  }

  function bindGlobalKeys(){
    if (keyBound) return;
    keyBound = true;
    document.addEventListener('keydown', ev => {
      const root = document.getElementById('quiz');
      if (!root || root.hidden || ui.tab !== 'play' || !session) return;
      if (ev.ctrlKey || ev.metaKey) return;
      if (ev.isComposing || ev.keyCode === 229) return;
      const tag = (ev.target && ev.target.tagName) || '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';
      const cur = session.items[session.idx];
      const key = ev.key.toLowerCase();

      // 输入框内零冲突快捷键（绝不干扰中英文打字，也不触发 macOS Option 特殊字符）
      if (inInput) {
        if (ev.key === 'Tab' && !ev.shiftKey && !cur.answered && cur.isFill) {
          ev.preventDefault();
          triggerHint();
          return;
        }
        if (ev.key === 'Tab' && ev.shiftKey) {
          ev.preventDefault();
          toggleArt();
          return;
        }
        if (ev.key === 'Enter' && ev.shiftKey && !cur.answered && cur.isFill) {
          ev.preventDefault();
          submitTextAnswer('', true);
          return;
        }
        if (ev.key === 'PageUp' || (ev.key === 'ArrowLeft' && (!ev.target.value || ev.altKey))) {
          if (session.idx > 0) { ev.preventDefault(); prevQuestion(); }
          return;
        }
        if (ev.key === 'PageDown' || (ev.key === 'ArrowRight' && (!ev.target.value || ev.altKey))) {
          ev.preventDefault();
          nextQuestion();
          return;
        }
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.target.blur();
          return;
        }
        if (ev.code === 'Space' && !cur.answered && cur.isFill && !ev.target.value.trim()) {
          ev.preventDefault();
          triggerHint();
          return;
        }
        return;
      }

      // 通用快捷键（非输入态）
      if ((ev.key === 'ArrowLeft' || ev.key === 'PageUp') && session.idx > 0) {
        ev.preventDefault();
        prevQuestion();
        return;
      }
      if (ev.key === 'ArrowRight' || ev.key === 'PageDown') {
        ev.preventDefault();
        nextQuestion();
        return;
      }
      if (cur.answered && ev.key === 'Enter') {
        ev.preventDefault();
        nextQuestion();
        return;
      }
      if (!cur.answered && cur.isMulti && ev.key === 'Enter' && cur.selectedSet.size > 0) {
        ev.preventDefault();
        submitMulti(false);
        return;
      }
      if ((ev.code === 'Space' || (ev.key === 'Tab' && !ev.shiftKey)) && !cur.answered && cur.isFill) {
        ev.preventDefault();
        triggerHint();
        return;
      }
      if (key === 'p' && !cur.answered) {
        ev.preventDefault();
        if (cur.isFill) submitTextAnswer('', true);
        else if (cur.isJudge) submitJudge(false, true);
        else if (cur.isMulti) submitMulti(true);
        else giveUpChoice();
        return;
      }
      if (key === 'b') {
        ev.preventDefault();
        toggleBookmarkCurrent();
        return;
      }
      if (key === 'v' || (ev.key === 'Tab' && ev.shiftKey)) {
        ev.preventDefault();
        toggleArt();
        return;
      }
      if (key === 'm') {
        const audioBtn = root.querySelector('.qt-audio-btn');
        if (audioBtn) {
          ev.preventDefault();
          audioBtn.click();
        }
        return;
      }
      if (ev.key === 'Escape') {
        ev.preventDefault();
        clearTimersAndAudio();
        ui.tab = 'setup';
        render();
        return;
      }
      if (!cur.answered && cur.isJudge) {
        if (key === '1' || key === 't') { ev.preventDefault(); submitJudge(true, false); return; }
        if (key === '2' || key === 'f') { ev.preventDefault(); submitJudge(false, false); return; }
      }
      if (!cur.answered && cur.isMulti) {
        const n = Number(ev.key);
        if (n >= 1 && n <= 4) { ev.preventDefault(); toggleMultiOpt(n - 1); return; }
      }
      if (!cur.answered && !cur.isFill && !cur.isJudge && !cur.isMulti) {
        const n = Number(ev.key);
        if (n >= 1 && n <= 4) {
          ev.preventDefault();
          submitChoice(n - 1);
        }
      }
    });
  }

  window.renderQuizTrial = function(){
    const root = document.getElementById('quiz');
    if (!root) return;
    if (!state) state = loadStore();
    bindGlobalKeys();

    if (bank) {
      render();
      return;
    }
    root.innerHTML = '<div class="qt-shell"><div class="qt-empty">正在载入「圣剑试炼」题库…</div></div>';
    fetch('data/quiz_bank.json?v=20261217a')
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(data => {
        bank = data;
        render();
      })
      .catch(err => {
        root.innerHTML = `<div class="qt-shell"><div class="qt-empty">题库加载失败：${esc(err.message)}</div></div>`;
      });
  };
})();
