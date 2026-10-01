'use strict';

// ─── KANA DATA ────────────────────────────────────────────
const HIRAGANA_GROUPS = {
  "1 – A-O (あ-お)":                   ['あ','い','う','え','お'],
  "2 – Ka-Ko (か-こ)":                  ['か','き','く','け','こ'],
  "3 – Sa-So (さ-そ)":                  ['さ','し','す','せ','そ'],
  "4 – Ta-To (た-と)":                  ['た','ち','つ','て','と'],
  "5 – Na-No (な-の)":                  ['な','に','ぬ','ね','の'],
  "6 – Ha-Ho (は-ほ)":                  ['は','ひ','ふ','へ','ほ'],
  "7 – Ma-Mo (ま-も)":                  ['ま','み','む','め','も'],
  "8 – Ya/Yu/Yo (や-よ)":               ['や','ゆ','よ'],
  "9 – Ra-Ro (ら-ろ)":                  ['ら','り','る','れ','ろ'],
  "10 – Wa/Wo/N (わ-ん)":               ['わ','を','ん'],
  "11 – Ga-Go (が-ご)":                 ['が','ぎ','ぐ','げ','ご'],
  "12 – Za-Zo (ざ-ぞ)":                 ['ざ','じ','ず','ぜ','ぞ'],
  "13 – Da-Do (だ-ど)":                 ['だ','ぢ','づ','で','ど'],
  "14 – Ba-Bo (ば-ぼ)":                 ['ば','び','ぶ','べ','ぼ'],
  "15 – Pa-Po (ぱ-ぽ)":                 ['ぱ','ぴ','ぷ','ぺ','ぽ'],
  "16 – Contracted Sounds (きゃ-ぴょ)": [
    'きゃ','きゅ','きょ','しゃ','しゅ','しょ','ちゃ','ちゅ','ちょ',
    'にゃ','にゅ','にょ','ひゃ','ひゅ','ひょ','みゃ','みゅ','みょ',
    'りゃ','りゅ','りょ','ぎゃ','ぎゅ','ぎょ','じゃ','じゅ','じょ',
    'びゃ','びゅ','びょ','ぴゃ','ぴゅ','ぴょ'
  ]
};

const KATAKANA_GROUPS = {
  "1 – A-O (ア-オ)":                   ['ア','イ','ウ','エ','オ'],
  "2 – Ka-Ko (カ-コ)":                  ['カ','キ','ク','ケ','コ'],
  "3 – Sa-So (サ-ソ)":                  ['サ','シ','ス','セ','ソ'],
  "4 – Ta-To (タ-ト)":                  ['タ','チ','ツ','テ','ト'],
  "5 – Na-No (ナ-ノ)":                  ['ナ','ニ','ヌ','ネ','ノ'],
  "6 – Ha-Ho (ハ-ホ)":                  ['ハ','ヒ','フ','ヘ','ホ'],
  "7 – Ma-Mo (マ-モ)":                  ['マ','ミ','ム','メ','モ'],
  "8 – Ya/Yu/Yo (ヤ-ヨ)":               ['ヤ','ユ','ヨ'],
  "9 – Ra-Ro (ラ-ロ)":                  ['ラ','リ','ル','レ','ロ'],
  "10 – Wa/Wo/N (ワ-ン)":               ['ワ','ヲ','ン'],
  "11 – Ga-Go (ガ-ゴ)":                 ['ガ','ギ','グ','ゲ','ゴ'],
  "12 – Za-Zo (ザ-ゾ)":                 ['ザ','ジ','ズ','ゼ','ゾ'],
  "13 – Da-Do (ダ-ド)":                 ['ダ','ヂ','ヅ','デ','ド'],
  "14 – Ba-Bo (バ-ボ)":                 ['バ','ビ','ブ','ベ','ボ'],
  "15 – Pa-Po (パ-ポ)":                 ['パ','ピ','プ','ペ','ポ'],
  "16 – Contracted Sounds (キャ-ピョ)": [
    'キャ','キュ','キョ','シャ','シュ','ショ','チャ','チュ','チョ',
    'ニャ','ニュ','ニョ','ヒャ','ヒュ','ヒョ','ミャ','ミュ','ミョ',
    'リャ','リュ','リョ','ギャ','ギュ','ギョ','ジャ','ジュ','ジョ',
    'ビャ','ビュ','ビョ','ピャ','ピュ','ピョ'
  ]
};

const ROMAJI = {
  // Hiragana Main
  'あ':'a','い':'i','う':'u','え':'e','お':'o',
  'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
  'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
  'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
  'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
  'は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
  'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
  'や':'ya','ゆ':'yu','よ':'yo',
  'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
  'わ':'wa','を':'wo','ん':'n',
  // Hiragana Diacritical
  'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
  'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
  'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
  'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
  'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
  // Hiragana Contracted
  'きゃ':'kya','きゅ':'kyu','きょ':'kyo',
  'しゃ':'sha','しゅ':'shu','しょ':'sho',
  'ちゃ':'cha','ちゅ':'chu','ちょ':'cho',
  'にゃ':'nya','にゅ':'nyu','にょ':'nyo',
  'ひゃ':'hya','ひゅ':'hyu','ひょ':'hyo',
  'みゃ':'mya','みゅ':'myu','みょ':'myo',
  'りゃ':'rya','りゅ':'ryu','りょ':'ryo',
  'ぎゃ':'gya','ぎゅ':'gyu','ぎょ':'gyo',
  'じゃ':'ja','じゅ':'ju','じょ':'jo',
  'びゃ':'bya','びゅ':'byu','びょ':'byo',
  'ぴゃ':'pya','ぴゅ':'pyu','ぴょ':'pyo',

  // Katakana Main
  'ア':'a','イ':'i','ウ':'u','エ':'e','オ':'o',
  'カ':'ka','キ':'ki','ク':'ku','ケ':'ke','コ':'ko',
  'サ':'sa','シ':'shi','ス':'su','セ':'se','ソ':'so',
  'タ':'ta','チ':'chi','ツ':'tsu','テ':'te','ト':'to',
  'ナ':'na','ニ':'ni','ヌ':'nu','ネ':'ne','ノ':'no',
  'ハ':'ha','ヒ':'hi','フ':'fu','ヘ':'he','ホ':'ho',
  'マ':'ma','ミ':'mi','ム':'mu','メ':'me','モ':'mo',
  'ヤ':'ya','ユ':'yu','ヨ':'yo',
  'ラ':'ra','リ':'ri','ル':'ru','レ':'re','ロ':'ro',
  'ワ':'wa','ヲ':'wo','ン':'n',
  // Katakana Diacritical
  'ガ':'ga','ギ':'gi','グ':'gu','ゲ':'ge','ゴ':'go',
  'ザ':'za','ジ':'ji','ズ':'zu','ゼ':'ze','ゾ':'zo',
  'ダ':'da','ヂ':'ji','ヅ':'zu','デ':'de','ド':'do',
  'バ':'ba','ビ':'bi','ブ':'bu','ベ':'be','ボ':'bo',
  'パ':'pa','ピ':'pi','プ':'pu','ペ':'pe','ポ':'po',
  // Katakana Contracted
  'キャ':'kya','キュ':'kyu','キョ':'kyo',
  'シャ':'sha','シュ':'shu','ショ':'sho',
  'チャ':'cha','チュ':'chu','チョ':'cho',
  'ニャ':'nya','ニュ':'nyu','ニョ':'nyo',
  'ヒャ':'hya','ヒュ':'hyu','ヒョ':'hyo',
  'ミャ':'mya','ミュ':'myu','ミョ':'myo',
  'リャ':'rya','リュ':'ryu','リョ':'ryo',
  'ギャ':'gya','ギュ':'gyu','ギョ':'gyo',
  'ジャ':'ja','ジュ':'ju','ジョ':'jo',
  'ビャ':'bya','ビュ':'byu','ビョ':'byo',
  'ピャ':'pya','ピュ':'pyu','ピョ':'pyo'
};

// ─── STATE ───────────────────────────────────────────────
const state = {
  script:       'hiragana',      // 'hiragana' | 'katakana'
  soundSets:    new Set(),
  mode:         'kana-to-roma',  // 'kana-to-roma' | 'roma-to-kana'
  answerStyle:  'type',          // 'type' | 'choice'
  selectedGroups: new Set(),
  selectedKana:   [],
  numQuestions:   30,

  // Per-round
  questions:    [],
  qIndex:       0,
  score:        0,
  streak:       0,
  maxStreak:    0,
  mistakes:     [],
  answered:     false,
};

// ─── HELPERS ─────────────────────────────────────────────
const $ = id => document.getElementById(id);

function getActiveGroups() {
  return state.script === 'katakana' ? KATAKANA_GROUPS : HIRAGANA_GROUPS;
}

function getGroupCategory(index) {
  if (index <= 9) return 'main';
  if (index <= 14) return 'diacritical';
  return 'contracted';
}

function getCategoryLabel(category) {
  if (category === 'main') return 'Main';
  if (category === 'diacritical') return 'Diacritical';
  return 'Contracted';
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
  const topBtn = $('btn-scroll-top');
  if (topBtn) topBtn.classList.remove('visible');
  // Restart animation
  target.style.animation = 'none';
  requestAnimationFrame(() => { target.style.animation = ''; });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

function buildKanaPool() {
  const groups = getActiveGroups();
  const groupNames = Object.keys(groups);
  const seen = new Set();
  const pool = [];
  groupNames.forEach((name, idx) => {
    if (state.selectedGroups.has(idx)) {
      for (const k of groups[name]) {
        if (!seen.has(k)) {
          seen.add(k);
          pool.push(k);
        }
      }
    }
  });
  return pool;
}

function generateQuestions(pool, total) {
  if (!pool.length) return [];
  const qs = [];
  let lastTwo = [];
  for (let i = 0; i < total; i++) {
    let attempts = 0;
    let cand;
    do {
      cand = pool[Math.floor(Math.random() * pool.length)];
      attempts++;
    } while (
      attempts < 50 &&
      lastTwo.length >= 2 &&
      lastTwo[lastTwo.length - 1] === cand &&
      lastTwo[lastTwo.length - 2] === cand
    );
    qs.push(cand);
    lastTwo.push(cand);
    if (lastTwo.length > 2) lastTwo.shift();
  }
  return qs;
}

// ─── SCREEN: MODE SELECT ─────────────────────────────────
function initModeScreen() {
  // Script Switcher
  const scriptBtns = $('script-options').querySelectorAll('.seg-btn');
  scriptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scriptBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.script = btn.dataset.value;
      updateModeScreenTexts();
    });
  });

  // Sound Sets Toggles
  const soundSetBtns = $('sound-sets').querySelectorAll('.sound-set-btn');
  const ALL_CATEGORIES = ['main', 'diacritical', 'contracted'];

  function updateSoundSetUI() {
    soundSetBtns.forEach(btn => {
      const cat = btn.dataset.category;
      const isOn = state.soundSets.has(cat);
      btn.classList.toggle('selected', isOn);
      btn.querySelector('.sound-set-check').textContent = isOn ? '✓' : '';
    });
  }

  soundSetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      if (state.soundSets.has(cat)) {
        state.soundSets.delete(cat);
      } else {
        state.soundSets.add(cat);
      }
      updateSoundSetUI();
    });
  });

  $('btn-sets-all').addEventListener('click', () => {
    ALL_CATEGORIES.forEach(c => state.soundSets.add(c));
    updateSoundSetUI();
  });

  $('btn-sets-none').addEventListener('click', () => {
    state.soundSets.clear();
    updateSoundSetUI();
  });

  // Quiz Direction buttons
  const modeBtns = $('mode-options').querySelectorAll('.option-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.mode = btn.dataset.value;
      const styleSection = $('answer-style-section');
      if (state.mode === 'roma-to-kana') {
        styleSection.classList.remove('hidden');
      } else {
        styleSection.classList.add('hidden');
        state.answerStyle = 'type';
      }
    });
  });

  // Answer style buttons
  const styleBtns = $('style-options').querySelectorAll('.option-btn');
  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      styleBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.answerStyle = btn.dataset.value;
    });
  });

  $('btn-mode-next').addEventListener('click', () => {
    if (state.mode === 'kana-to-roma') state.answerStyle = 'type';
    syncSelectedGroupsFromSoundSets();
    renderGroupScreen();
    showScreen('screen-groups');
  });
}

function updateModeScreenTexts() {
  const isKata = state.script === 'katakana';
  $('mode-icon-kana').textContent = isKata ? 'ア' : 'あ';
  $('mode-title-kana-to-roma').textContent = isKata ? 'Katakana → Romaji' : 'Hiragana → Romaji';
  $('mode-title-roma-to-kana').textContent = isKata ? 'Romaji → Katakana' : 'Romaji → Hiragana';
  $('style-type-desc').textContent = isKata ? 'Type the katakana character' : 'Type the hiragana character';
}

function syncSelectedGroupsFromSoundSets() {
  state.selectedGroups.clear();
  const groups = getActiveGroups();
  const groupCount = Object.keys(groups).length;
  for (let i = 0; i < groupCount; i++) {
    const cat = getGroupCategory(i);
    if (state.soundSets.has(cat)) {
      state.selectedGroups.add(i);
    }
  }
}

// ─── SCREEN: GROUP SELECT ────────────────────────────────
function initGroupScreen() {
  $('btn-select-all').addEventListener('click', () => {
    const groups = getActiveGroups();
    const groupCount = Object.keys(groups).length;
    for (let i = 0; i < groupCount; i++) state.selectedGroups.add(i);
    const grid = $('group-grid');
    [...grid.children].forEach(c => c.classList.add('checked'));
    updateGroupSummary();
  });

  $('btn-clear-all').addEventListener('click', () => {
    state.selectedGroups.clear();
    const grid = $('group-grid');
    [...grid.children].forEach(c => c.classList.remove('checked'));
    updateGroupSummary();
  });

  $('btn-groups-back').addEventListener('click', () => showScreen('screen-mode'));
  $('btn-groups-next').addEventListener('click', () => {
    state.selectedKana = buildKanaPool();
    renderPreview();
    showScreen('screen-preview');
  });
}

function renderGroupScreen() {
  const grid = $('group-grid');
  grid.innerHTML = '';
  const groups = getActiveGroups();
  const groupNames = Object.keys(groups);

  groupNames.forEach((name, idx) => {
    const kana = groups[name];
    const cat = getGroupCategory(idx);
    const catLabel = getCategoryLabel(cat);

    const card = document.createElement('div');
    card.className = `group-card ${state.selectedGroups.has(idx) ? 'checked' : ''}`;
    card.dataset.idx = idx;
    card.innerHTML = `
      <div class="group-check">✓</div>
      <div class="group-info">
        <div class="group-name">${name}</div>
        <div class="group-kana-preview">${kana.slice(0, 5).join(' ')}${kana.length > 5 ? ' …' : ''}</div>
      </div>
      <div class="group-meta">
        <span class="group-tag ${cat}">${catLabel}</span>
        <span class="group-count">${kana.length} kana</span>
      </div>
    `;
    card.addEventListener('click', () => toggleGroup(idx, card));
    grid.appendChild(card);
  });

  updateGroupSummary();
}

function toggleGroup(idx, card) {
  if (state.selectedGroups.has(idx)) {
    state.selectedGroups.delete(idx);
    card.classList.remove('checked');
  } else {
    state.selectedGroups.add(idx);
    card.classList.add('checked');
  }
  updateGroupSummary();
}

function updateGroupSummary() {
  const g = state.selectedGroups.size;
  const k = buildKanaPool().length;
  $('groups-summary').textContent = `${g} group${g !== 1 ? 's' : ''} · ${k} kana`;
  $('btn-groups-next').disabled = (g === 0);
}

// ─── SCREEN: PREVIEW ─────────────────────────────────────
let _qCount = 30;

function initPreviewScreen() {
  $('btn-preview-back').addEventListener('click', () => showScreen('screen-groups'));
  $('btn-start-quiz').addEventListener('click', startQuiz);

  $('btn-count-dec').addEventListener('click', () => {
    _qCount = Math.max(5, _qCount - 5);
    const disp = $('q-count-display');
    if (disp) disp.textContent = _qCount;
  });
  $('btn-count-inc').addEventListener('click', () => {
    _qCount = Math.min(200, _qCount + 5);
    const disp = $('q-count-display');
    if (disp) disp.textContent = _qCount;
  });
}

function renderPreview() {
  const kana = state.selectedKana;
  const numGroups = state.selectedGroups.size;
  $('preview-count').textContent = `${numGroups} group${numGroups !== 1 ? 's' : ''} · ${kana.length} kana`;
  const container = $('kana-preview-flex');
  container.innerHTML = '';

  const groups = getActiveGroups();
  const groupNames = Object.keys(groups);
  const sortedGroupIndices = [...state.selectedGroups].sort((a, b) => a - b);

  sortedGroupIndices.forEach(idx => {
    const groupName = groupNames[idx];
    const groupKana = groups[groupName] || [];
    const cat = getGroupCategory(idx);
    const catLabel = getCategoryLabel(cat);

    const section = document.createElement('div');
    section.className = 'preview-group-section';

    const header = document.createElement('div');
    header.className = 'preview-group-header';
    header.innerHTML = `
      <span class="preview-group-title">${groupName}</span>
      <div class="group-meta">
        <span class="group-tag ${cat}">${catLabel}</span>
        <span class="preview-group-count">${groupKana.length} kana</span>
      </div>
    `;
    section.appendChild(header);

    const cardsWrap = document.createElement('div');
    cardsWrap.className = 'preview-group-cards';

    groupKana.forEach(ch => {
      const card = document.createElement('div');
      card.className = 'kana-card';
      card.title = 'Click to enlarge';
      card.innerHTML = `<span class="kana-char">${ch}</span><span class="kana-roma">${ROMAJI[ch] ?? '?'}</span>`;
      card.addEventListener('click', () => openKanaModal(ch));
      cardsWrap.appendChild(card);
    });

    section.appendChild(cardsWrap);
    container.appendChild(section);
  });
}

// ─── WRONG LOG HELPER ──────────────────────────────────────
let _wrongLogCount = 0;

function appendWrongLog(question, correctDisplay, correctRoma, userTyped) {
  const log   = $('wrong-log');
  const panel = $('wrong-log-panel');
  if (!log || !panel) return;
  _wrongLogCount++;
  panel.classList.remove('hidden');
  const badge = $('wrong-log-count');
  if (badge) badge.textContent = _wrongLogCount;
  const isKanaQ = state.mode === 'kana-to-roma';
  const entry = document.createElement('div');
  entry.className = 'wrong-log-entry';
  entry.innerHTML = `
    <span class="wrong-log-idx">Q${state.qIndex + 1}</span>
    <span class="wrong-log-q${isKanaQ ? '' : ' romaji-q'}">${question}</span>
    <span class="wrong-log-arrow">→</span>
    <span class="wrong-log-correct">${correctDisplay}</span>
  `;
  log.appendChild(entry);
}

// ─── QUIZ LOGIC ───────────────────────────────────────────
let _advanceTimeout = null;

function startQuiz() {
  if (_advanceTimeout) { clearTimeout(_advanceTimeout); _advanceTimeout = null; }
  const exitModal = $('exit-modal');
  if (exitModal) exitModal.classList.add('hidden');

  state.numQuestions = Math.max(5, Math.min(200, _qCount || 30));
  state.questions = generateQuestions(state.selectedKana, state.numQuestions);
  state.qIndex   = 0;
  state.score    = 0;
  state.streak   = 0;
  state.maxStreak = 0;
  state.mistakes = [];
  _wrongLogCount = 0;
  const log   = $('wrong-log');
  const panel = $('wrong-log-panel');
  if (log)   log.innerHTML = '';
  if (panel) { panel.classList.add('hidden'); panel.classList.remove('collapsed'); }
  const badge = $('wrong-log-count');
  if (badge) badge.textContent = '0';
  showScreen('screen-question');
  loadQuestion();
}

function loadQuestion() {
  const idx  = state.qIndex;
  const kanaChar = state.questions[idx];
  const roma = ROMAJI[kanaChar] ?? '?';
  state.answered = false;

  // Reset hero card
  const wrap = $('hero-char-wrap');
  wrap.classList.remove('correct', 'wrong');
  const reveal = $('hero-correct-reveal');
  reveal.textContent = '';
  reveal.className = 'hero-correct-reveal hidden';

  // Progress bar
  $('quiz-progress-fill').style.width = `${(idx / state.numQuestions) * 100}%`;
  $('q-counter').textContent = `Q ${idx + 1}/${state.numQuestions}`;
  $('q-score').textContent   = `\u2713 ${state.score}`;
  $('q-streak').textContent  = `\uD83D\uDD25 ${state.streak}`;

  const heroChar = $('hero-char');
  const heroSub  = $('hero-sub');
  const scriptTitle = state.script === 'katakana' ? 'Katakana' : 'Hiragana';

  if (state.mode === 'kana-to-roma') {
    // Show kana, type romaji
    $('question-label').textContent = 'What is the Romaji for:';
    heroChar.textContent = kanaChar;
    heroChar.className   = 'hero-char';
    heroSub.textContent  = '';
    showTypeMode(kanaChar, roma, roma);
  } else {
    // roma-to-kana
    $('question-label').textContent = `Which ${scriptTitle} matches:`;
    heroChar.textContent = roma.toUpperCase();
    heroChar.className   = 'hero-char romaji';
    heroSub.textContent  = '';
    if (state.answerStyle === 'choice') {
      showChoiceMode(kanaChar, roma);
    } else {
      showTypeMode(roma, kanaChar, kanaChar);
    }
  }
}

// ─── MULTIPLE CHOICE MODE ────────────────────────────────
function showChoiceMode(correctKana, roma) {
  $('choice-area').classList.remove('hidden');
  $('type-area').classList.add('hidden');
  $('question-hint').textContent = 'Press A / B / C / D or click to choose';

  const pool = state.selectedKana.filter(k => k !== correctKana);
  const distractors = sample(pool, Math.min(3, pool.length));
  const options = shuffle([...distractors, correctKana]);
  const labels = ['A', 'B', 'C', 'D'];

  const charEls = { A: $('ca'), B: $('cb'), C: $('cc'), D: $('cd') };
  const btnEls  = { A: $('choice-A'), B: $('choice-B'), C: $('choice-C'), D: $('choice-D') };

  // Reset state
  Object.values(btnEls).forEach(b => {
    b.disabled = false;
    b.className = 'choice-btn';
  });

  labels.forEach((lbl, i) => {
    const ch = options[i];
    if (ch !== undefined) {
      charEls[lbl].textContent  = ch;
      charEls[lbl].className    = 'choice-char';
      btnEls[lbl].style.display = '';
      btnEls[lbl].onclick = () => submitChoice(lbl, ch, correctKana, roma, options, labels, btnEls);
    } else {
      btnEls[lbl].style.display = 'none';
    }
  });

  // Store for keyboard
  window._choiceData = { options, labels, btnEls, correctKana, roma };
}

function submitChoice(pickedLabel, pickedChar, correctKana, roma, options, labels, btnEls) {
  if (state.answered) return;
  state.answered = true;

  Object.values(btnEls).forEach(b => b.disabled = true);

  const isCorrect = pickedChar === correctKana;
  labels.forEach((lbl, i) => {
    const ch = options[i];
    if (ch === undefined) return;
    if (ch === correctKana) btnEls[lbl].classList.add('correct');
    else if (lbl === pickedLabel) btnEls[lbl].classList.add('wrong');
  });

  // Hero card border + reveal
  const wrap = $('hero-char-wrap');
  const reveal = $('hero-correct-reveal');
  wrap.classList.add(isCorrect ? 'correct' : 'wrong');
  const question = state.mode === 'kana-to-roma' ? correctKana : roma;
  reveal.textContent = isCorrect ? `\u2713 ${roma}` : `\u2713 ${correctKana} = ${roma}`;
  reveal.className = `hero-correct-reveal ${isCorrect ? 'correct-reveal' : 'wrong-reveal'}`;

  $('question-hint').textContent = isCorrect
    ? `\u2713 Correct!`
    : `\u2717 Wrong \u2014 correct: ${correctKana} (${roma})`;

  if (!isCorrect) appendWrongLog(question, correctKana, roma, pickedChar);

  handleResult(isCorrect, {
    question: state.mode === 'kana-to-roma' ? correctKana : roma,
    correct:  state.mode === 'kana-to-roma' ? roma : correctKana,
    answer:   pickedChar
  });

  if (_advanceTimeout) clearTimeout(_advanceTimeout);
  _advanceTimeout = setTimeout(() => { _advanceTimeout = null; advanceQuestion(); }, 900);
}

// ─── TYPING MODE ──────────────────────────────────────────
function showTypeMode(promptText, correctAnswer, displayCorrect) {
  $('choice-area').classList.add('hidden');
  $('type-area').classList.remove('hidden');
  $('question-hint').textContent = 'Type your answer and press Enter or Submit';

  const inp = $('type-input');
  const fb  = $('type-feedback');
  inp.value = '';
  inp.className = 'type-input';
  inp.disabled = false;
  inp.placeholder = state.mode === 'kana-to-roma' ? 'Type romaji (e.g. ka)\u2026' : `Type ${state.script === 'katakana' ? 'katakana' : 'hiragana'}\u2026`;
  fb.className = 'type-feedback hidden';
  fb.textContent = '';

  setTimeout(() => inp.focus(), 80);

  const submitFn = () => {
    if (state.answered) { advanceQuestion(); return; }
    const userAns = inp.value.trim();
    if (!userAns) return;
    state.answered = true;
    inp.disabled = true;

    const isCorrect = userAns.toLowerCase() === correctAnswer.toLowerCase();
    inp.classList.add(isCorrect ? 'correct' : 'wrong');

    // Hero card border + reveal
    const wrap = $('hero-char-wrap');
    const reveal = $('hero-correct-reveal');
    wrap.classList.add(isCorrect ? 'correct' : 'wrong');
    reveal.textContent = isCorrect ? `\u2713 ${displayCorrect}` : `\u2713 ${displayCorrect}`;
    reveal.className = `hero-correct-reveal ${isCorrect ? 'correct-reveal' : 'wrong-reveal'}`;

    // Small feedback pill (just ✓ / ✗)
    fb.className = `type-feedback ${isCorrect ? 'correct-msg' : 'wrong-msg'}`;
    fb.textContent = isCorrect ? '\u2713 Correct!' : `\u2717 You typed: "${userAns}"`;

    $('question-hint').textContent = 'Press Enter to continue \u2192';

    if (!isCorrect) {
      const question = promptText;
      appendWrongLog(question, displayCorrect, displayCorrect, userAns);
    }

    handleResult(isCorrect, {
      question: promptText,
      correct:  correctAnswer,
      answer:   userAns
    });

    if (_advanceTimeout) clearTimeout(_advanceTimeout);
    _advanceTimeout = setTimeout(() => { _advanceTimeout = null; advanceQuestion(); }, 900);
  };

  $('btn-type-submit').onclick = submitFn;
  inp.onkeydown = e => { if (e.key === 'Enter') { e.stopPropagation(); submitFn(); } };
}

function handleResult(isCorrect, mistakeData) {
  if (isCorrect) {
    state.score++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    $('q-score').textContent  = `✓ ${state.score}`;
    $('q-streak').textContent = `🔥 ${state.streak}`;
  } else {
    state.streak = 0;
    state.mistakes.push(mistakeData);
    $('q-streak').textContent = `🔥 0`;
  }
}

function advanceQuestion() {
  if (_advanceTimeout) { clearTimeout(_advanceTimeout); _advanceTimeout = null; }
  state.qIndex++;
  if (state.qIndex >= state.numQuestions) {
    showSummary();
  } else {
    loadQuestion();
  }
}

// ─── ROUND SUMMARY ────────────────────────────────────────
function showSummary() {
  showScreen('screen-summary');

  const pct = state.numQuestions > 0
    ? (state.score / state.numQuestions) * 100
    : 0;

  let icon, grade, label;
  if (pct >= 95) { icon = '🏆'; grade = 'SS'; label = 'MASTER'; }
  else if (pct >= 85) { icon = '🌟'; grade = 'S';  label = 'EXCELLENT'; }
  else if (pct >= 75) { icon = '🎯'; grade = 'A';  label = 'GREAT'; }
  else if (pct >= 60) { icon = '👍'; grade = 'B';  label = 'GOOD'; }
  else                { icon = '💪'; grade = 'C';  label = 'KEEP PRACTICING'; }

  $('summary-rank-icon').textContent  = icon;
  $('summary-grade').textContent      = grade;
  $('summary-grade-label').textContent = label;
  $('sum-score').textContent    = `${state.score}/${state.numQuestions}`;
  $('sum-accuracy').textContent = `${pct.toFixed(1)}%`;
  $('sum-streak').textContent   = `${state.maxStreak}🔥`;

  // Animate accuracy bar after brief delay
  setTimeout(() => {
    $('accuracy-bar-fill').style.width = `${pct}%`;
  }, 200);

  // Mistakes
  const sec  = $('mistakes-section');
  const grid = $('mistakes-grid');
  grid.innerHTML = '';
  if (state.mistakes.length > 0) {
    sec.classList.remove('hidden');
    state.mistakes.slice(0, 12).forEach(m => {
      const chip = document.createElement('div');
      chip.className = 'mistake-chip';
      chip.innerHTML = `
        <span class="mistake-kana">${m.question}</span>
        <span class="mistake-arrow">→</span>
        <span class="mistake-ans">${m.correct}</span>
      `;
      grid.appendChild(chip);
    });
  } else {
    sec.classList.add('hidden');
  }
}

function initSummaryScreen() {
  $('btn-again').addEventListener('click', () => startQuiz());
  $('btn-change-groups').addEventListener('click', () => {
    renderGroupScreen();
    showScreen('screen-groups');
  });
  $('btn-change-mode').addEventListener('click', () => showScreen('screen-mode'));
}

// ─── KANA MODAL ──────────────────────────────────────────
function openKanaModal(ch) {
  const modal = $('kana-modal');
  if (!modal) return;
  $('kana-modal-char').textContent = ch;
  $('kana-modal-roma').textContent = ROMAJI[ch] ?? '?';
  modal.classList.remove('hidden');
}

function closeKanaModal() {
  const modal = $('kana-modal');
  if (modal) modal.classList.add('hidden');
}

function initKanaModal() {
  const modal = $('kana-modal');
  const closeBtn = $('kana-modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeKanaModal);
  }
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeKanaModal();
    });
  }
}

// ─── GLOBAL KEYBOARD ─────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeKanaModal();
    return;
  }

  const active = document.querySelector('.screen.active')?.id;

  if (active === 'screen-question') {
    if (state.answered) {
      if (e.key === 'Enter') advanceQuestion();
      return;
    }

    const cd = window._choiceData;
    if (cd && !$('choice-area').classList.contains('hidden')) {
      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      const ki  = map[e.key.toLowerCase()];
      if (ki !== undefined && cd.options[ki] !== undefined) {
        const lbl = cd.labels[ki];
        cd.btnEls[lbl].click();
      }
    }
  }
});

// ─── GO TO TOP BUTTON ────────────────────────────────────
function initScrollTop() {
  const btn = $('btn-scroll-top');
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 200) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── BOOT ─────────────────────────────────────────────────
initModeScreen();
initGroupScreen();
initPreviewScreen();
initSummaryScreen();
initKanaModal();
initScrollTop();
initWrongLogToggle();
initExitQuiz();

// ─── WRONG LOG TOGGLE ────────────────────────────────────
function initWrongLogToggle() {
  const btn   = $('wrong-log-toggle');
  const panel = $('wrong-log-panel');
  if (!btn || !panel) return;
  btn.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
  });
}

// ─── EXIT / BACK QUIZ ────────────────────────────────────
function initExitQuiz() {
  const exitBtn    = $('btn-quiz-exit');
  const modal      = $('exit-modal');
  const cancelBtn  = $('btn-exit-cancel');
  const confirmBtn = $('btn-exit-confirm');
  if (!exitBtn) return;

  function openExitModal() {
    if (modal) modal.classList.remove('hidden');
  }

  function closeExitModal() {
    if (modal) modal.classList.add('hidden');
    const inp = $('type-input');
    if (inp && !inp.disabled && !$('type-area').classList.contains('hidden')) {
      inp.focus();
    }
  }

  function doExit() {
    if (_advanceTimeout) {
      clearTimeout(_advanceTimeout);
      _advanceTimeout = null;
    }
    closeExitModal();
    showScreen('screen-preview');
  }

  exitBtn.addEventListener('click', () => {
    if (state.qIndex === 0 && !state.answered) {
      doExit();
    } else {
      openExitModal();
    }
  });

  if (cancelBtn)  cancelBtn.addEventListener('click', closeExitModal);
  if (confirmBtn) confirmBtn.addEventListener('click', doExit);

  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeExitModal();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeExitModal();
    }
  });
}
