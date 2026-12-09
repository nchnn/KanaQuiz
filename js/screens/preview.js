((App) => {
  'use strict';

  function renderPreview() {
    const { $, openKanaModal } = App.ui;
    const { state, stateHelpers } = App;
    const { ROMAJI, getGroupCategory, getCategoryLabel } = App.data;

    const kana = state.selectedKana;
    const numGroups = state.selectedGroups.size;
    $('preview-count').textContent = `${numGroups} group${numGroups !== 1 ? 's' : ''} · ${kana.length} kana`;
    const container = $('kana-preview-flex');
    container.innerHTML = '';

    const groups = stateHelpers.getActiveGroups();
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

  function initPreviewScreen({ onBack, onStartQuiz }) {
    const { $ } = App.ui;
    const { state } = App;

    $('btn-preview-back').addEventListener('click', onBack);
    $('btn-start-quiz').addEventListener('click', onStartQuiz);

    $('btn-count-dec').addEventListener('click', () => {
      state.numQuestions = Math.max(5, state.numQuestions - 5);
      const disp = $('q-count-display');
      if (disp) disp.textContent = state.numQuestions;
    });

    $('btn-count-inc').addEventListener('click', () => {
      state.numQuestions = Math.min(200, state.numQuestions + 5);
      const disp = $('q-count-display');
      if (disp) disp.textContent = state.numQuestions;
    });
  }

  App.screens = App.screens || {};
  App.screens.preview = {
    initPreviewScreen,
    renderPreview
  };
})(window.KanaQuiz = window.KanaQuiz || {});
