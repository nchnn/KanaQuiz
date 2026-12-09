((App) => {
  'use strict';

  function showSummary() {
    const { $, showScreen } = App.ui;
    const { state } = App;

    showScreen('screen-summary');

    const { pct, icon, grade, label } = App.engine.getGradeInfo(state.score, state.numQuestions);

    $('summary-rank-icon').textContent   = icon;
    $('summary-grade').textContent       = grade;
    $('summary-grade-label').textContent = label;
    $('sum-score').textContent           = `${state.score}/${state.numQuestions}`;
    $('sum-accuracy').textContent        = `${pct.toFixed(1)}%`;
    $('sum-streak').textContent          = `${state.maxStreak}🔥`;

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

  function initSummaryScreen({ onPlayAgain, onChangeGroups, onChangeMode }) {
    const { $ } = App.ui;
    $('btn-again').addEventListener('click', onPlayAgain);
    $('btn-change-groups').addEventListener('click', onChangeGroups);
    $('btn-change-mode').addEventListener('click', onChangeMode);
  }

  App.screens = App.screens || {};
  App.screens.summary = {
    initSummaryScreen,
    showSummary
  };
})(window.KanaQuiz = window.KanaQuiz || {});
