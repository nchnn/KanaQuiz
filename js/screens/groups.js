((App) => {
  'use strict';

  function updateGroupSummary() {
    const { $ } = App.ui;
    const { state, stateHelpers } = App;
    const g = state.selectedGroups.size;
    const k = App.engine.buildKanaPool(stateHelpers.getActiveGroups(), state.selectedGroups).length;
    $('groups-summary').textContent = `${g} group${g !== 1 ? 's' : ''} · ${k} kana`;
    $('btn-groups-next').disabled = (g === 0);
  }

  function toggleGroup(idx, card) {
    const { state } = App;
    if (state.selectedGroups.has(idx)) {
      state.selectedGroups.delete(idx);
      card.classList.remove('checked');
    } else {
      state.selectedGroups.add(idx);
      card.classList.add('checked');
    }
    updateGroupSummary();
  }

  function renderGroupScreen() {
    const { $ } = App.ui;
    const { state, stateHelpers } = App;
    const { getGroupCategory, getCategoryLabel } = App.data;

    const grid = $('group-grid');
    grid.innerHTML = '';
    const groups = stateHelpers.getActiveGroups();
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

  function initGroupScreen({ onBack, onNext }) {
    const { $ } = App.ui;
    const { state, stateHelpers } = App;

    $('btn-select-all').addEventListener('click', () => {
      const groups = stateHelpers.getActiveGroups();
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

    $('btn-groups-back').addEventListener('click', onBack);
    $('btn-groups-next').addEventListener('click', () => {
      state.selectedKana = App.engine.buildKanaPool(stateHelpers.getActiveGroups(), state.selectedGroups);
      onNext();
    });
  }

  App.screens = App.screens || {};
  App.screens.groups = {
    initGroupScreen,
    renderGroupScreen
  };
})(window.KanaQuiz = window.KanaQuiz || {});
