((App) => {
  'use strict';

  let _advanceTimeout = null;
  let _onRoundComplete = null;
  let _onExit = null;

  function appendWrongLog(question, correctDisplay) {
    const { $ } = App.ui;
    const { state } = App;

    const log   = $('wrong-log');
    const panel = $('wrong-log-panel');
    if (!log || !panel) return;
    state.wrongLogCount++;
    panel.classList.remove('hidden');
    const badge = $('wrong-log-count');
    if (badge) badge.textContent = state.wrongLogCount;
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

  function renderKanaTracks() {
    const { $ } = App.ui;
    const { state } = App;
    const { ROMAJI } = App.data;
    const isRomaQ = state.mode !== 'kana-to-roma';

    const upcomingEl = $('track-upcoming');
    if (upcomingEl) {
      upcomingEl.innerHTML = '';
      for (let offset = 1; offset <= 5; offset++) {
        const ch = state.questions[state.qIndex + offset];
        if (ch === undefined) break;
        const displayPrompt = isRomaQ ? (ROMAJI[ch] ?? '?').toUpperCase() : ch;
        const item = document.createElement('div');
        item.className = 'track-item upcoming';
        item.innerHTML = `<span class="track-char${isRomaQ ? ' romaji' : ''}">${displayPrompt}</span>`;
        upcomingEl.appendChild(item);
      }
    }

    const historyEl = $('track-history');
    if (historyEl) {
      historyEl.innerHTML = '';
      const recent = state.history.slice(-5).reverse();
      recent.forEach(entry => {
        const item = document.createElement('div');
        item.className = `track-item history ${entry.isCorrect ? 'correct' : 'wrong'}`;
        item.innerHTML = `
          <span class="track-ans${entry.isRomajiPrompt ? ' kana-ans' : ''}">${entry.answer}</span>
          <span class="track-char${entry.isRomajiPrompt ? ' romaji' : ''}">${entry.prompt}</span>
        `;
        historyEl.appendChild(item);
      });
    }
  }

  function handleResult(isCorrect, resultData) {
    const { $ } = App.ui;
    const { state } = App;
    const isRomajiPrompt = state.mode !== 'kana-to-roma';

    state.history.push({
      prompt: isRomajiPrompt ? String(resultData.question).toUpperCase() : resultData.question,
      answer: resultData.correct,
      isCorrect,
      isRomajiPrompt
    });

    if (isCorrect) {
      state.score++;
      state.streak++;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      $('q-score').textContent  = `✓ ${state.score}`;
      $('q-streak').textContent = `🔥 ${state.streak}`;
    } else {
      state.streak = 0;
      state.mistakes.push(resultData);
      $('q-streak').textContent = `🔥 0`;
    }
  }

  function advanceQuestion() {
    const { state } = App;
    if (_advanceTimeout) {
      clearTimeout(_advanceTimeout);
      _advanceTimeout = null;
    }
    state.qIndex++;
    if (state.qIndex >= state.numQuestions) {
      if (_onRoundComplete) _onRoundComplete();
    } else {
      loadQuestion();
    }
  }

  function submitChoice(pickedLabel, pickedChar, correctKana, roma, options, labels, btnEls) {
    const { $ } = App.ui;
    const { state } = App;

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
      ? '\u2713 Correct!'
      : `\u2717 Wrong \u2014 correct: ${correctKana} (${roma})`;

    if (!isCorrect) appendWrongLog(question, correctKana);

    handleResult(isCorrect, {
      question: state.mode === 'kana-to-roma' ? correctKana : roma,
      correct:  state.mode === 'kana-to-roma' ? roma : correctKana,
      answer:   pickedChar
    });

    if (_advanceTimeout) clearTimeout(_advanceTimeout);
    _advanceTimeout = setTimeout(() => {
      _advanceTimeout = null;
      advanceQuestion();
    }, 900);
  }

  function showChoiceMode(correctKana, roma) {
    const { $ } = App.ui;
    const { state } = App;

    $('choice-area').classList.remove('hidden');
    $('type-area').classList.add('hidden');
    $('question-hint').textContent = 'Press A / B / C / D or click to choose';

    const options = App.engine.getChoiceOptions(state.selectedKana, correctKana, 4);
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

    // Store for keyboard handling
    state.choiceData = { options, labels, btnEls, correctKana, roma };
  }

  function showTypeMode(promptText, correctAnswer, displayCorrect) {
    const { $ } = App.ui;
    const { state } = App;

    $('choice-area').classList.add('hidden');
    $('type-area').classList.remove('hidden');
    $('question-hint').textContent = 'Type your answer \u2014 auto-submits when correct (or press Enter)';

    const inp = $('type-input');
    const fb  = $('type-feedback');
    inp.value = '';
    inp.className = 'type-input';
    inp.disabled = false;
    inp.placeholder = state.mode === 'kana-to-roma'
      ? 'Type romaji (e.g. ka)\u2026'
      : `Type ${state.script === 'katakana' ? 'katakana' : 'hiragana'}\u2026`;
    fb.className = 'type-feedback hidden';
    fb.textContent = '';

    inp.focus();
    setTimeout(() => inp.focus(), 50);

    const submitFn = (isAuto = false) => {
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
      reveal.textContent = `\u2713 ${displayCorrect}`;
      reveal.className = `hero-correct-reveal ${isCorrect ? 'correct-reveal' : 'wrong-reveal'}`;

      // Small feedback pill (just ✓ / ✗)
      fb.className = `type-feedback ${isCorrect ? 'correct-msg' : 'wrong-msg'}`;
      fb.textContent = isCorrect ? '\u2713 Correct!' : `\u2717 You typed: "${userAns}"`;

      $('question-hint').textContent = 'Press Enter to continue \u2192';

      if (!isCorrect) {
        appendWrongLog(promptText, displayCorrect);
      }

      handleResult(isCorrect, {
        question: promptText,
        correct:  correctAnswer,
        answer:   userAns
      });

      const delay = (isAuto && isCorrect) ? 300 : 900;
      if (_advanceTimeout) clearTimeout(_advanceTimeout);
      _advanceTimeout = setTimeout(() => {
        _advanceTimeout = null;
        advanceQuestion();
      }, delay);
    };

    const checkAutoSubmit = () => {
      if (state.answered) return;
      const userAns = inp.value.trim();
      if (userAns && userAns.toLowerCase() === correctAnswer.toLowerCase()) {
        submitFn(true);
      }
    };

    $('btn-type-submit').onclick = () => submitFn(false);
    inp.oninput = e => {
      if (e.isComposing) return;
      checkAutoSubmit();
    };
    inp.oncompositionend = () => checkAutoSubmit();
    inp.onkeydown = e => { if (e.key === 'Enter') { e.stopPropagation(); submitFn(false); } };
  }

  function loadQuestion() {
    const { $ } = App.ui;
    const { state } = App;
    const { ROMAJI } = App.data;

    const idx  = state.qIndex;
    const kanaChar = state.questions[idx];
    const roma = ROMAJI[kanaChar] ?? '?';
    state.answered = false;
    state.choiceData = null;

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

    renderKanaTracks();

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

  function startQuiz() {
    const { $, showScreen } = App.ui;
    const { state, stateHelpers } = App;

    if (_advanceTimeout) {
      clearTimeout(_advanceTimeout);
      _advanceTimeout = null;
    }
    const exitModal = $('exit-modal');
    if (exitModal) exitModal.classList.add('hidden');

    state.numQuestions = Math.max(5, Math.min(200, state.numQuestions || 30));
    stateHelpers.resetRoundState();
    state.questions = App.engine.generateQuestions(state.selectedKana, state.numQuestions);

    const log   = $('wrong-log');
    const panel = $('wrong-log-panel');
    if (log)   log.innerHTML = '';
    if (panel) { panel.classList.add('hidden'); panel.classList.remove('collapsed'); }
    const badge = $('wrong-log-count');
    if (badge) badge.textContent = '0';

    showScreen('screen-question');
    loadQuestion();
  }

  function handleChoiceKey(key) {
    const { $ } = App.ui;
    const cd = App.state.choiceData;
    if (!cd || $('choice-area').classList.contains('hidden')) return;
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    const ki  = map[key.toLowerCase()];
    if (ki !== undefined && cd.options[ki] !== undefined) {
      const lbl = cd.labels[ki];
      cd.btnEls[lbl].click();
    }
  }

  function isExitModalOpen() {
    const modal = App.ui.$('exit-modal');
    return Boolean(modal && !modal.classList.contains('hidden'));
  }

  function openExitModal() {
    const modal = App.ui.$('exit-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeExitModal() {
    const { $ } = App.ui;
    const modal = $('exit-modal');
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
    if (_onExit) _onExit();
  }

  function initQuizScreen({ onRoundComplete, onExit }) {
    const { $ } = App.ui;
    const { state } = App;
    _onRoundComplete = onRoundComplete;
    _onExit = onExit;

    // Wrong log toggle
    const wrongToggleBtn = $('wrong-log-toggle');
    const wrongPanel = $('wrong-log-panel');
    if (wrongToggleBtn && wrongPanel) {
      wrongToggleBtn.addEventListener('click', () => {
        wrongPanel.classList.toggle('collapsed');
      });
    }

    // Exit quiz modal
    const exitBtn    = $('btn-quiz-exit');
    const modal      = $('exit-modal');
    const cancelBtn  = $('btn-exit-cancel');
    const confirmBtn = $('btn-exit-confirm');
    if (!exitBtn) return;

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
  }

  App.screens = App.screens || {};
  App.screens.quiz = {
    initQuizScreen,
    startQuiz,
    advanceQuestion,
    handleChoiceKey,
    isExitModalOpen,
    closeExitModal
  };
})(window.KanaQuiz = window.KanaQuiz || {});
