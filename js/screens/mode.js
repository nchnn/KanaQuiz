((App) => {
  'use strict';

  function updateModeScreenTexts() {
    const { $ } = App.ui;
    const isKata = App.state.script === 'katakana';
    $('mode-icon-kana').textContent = isKata ? 'ア' : 'あ';
    $('mode-title-kana-to-roma').textContent = isKata ? 'Katakana → Romaji' : 'Hiragana → Romaji';
    $('mode-title-roma-to-kana').textContent = isKata ? 'Romaji → Katakana' : 'Romaji → Hiragana';
    $('style-type-desc').textContent = isKata ? 'Type the katakana character' : 'Type the hiragana character';
  }

  function initModeScreen({ onNext }) {
    const { $ } = App.ui;
    const { state, stateHelpers } = App;
    const { SOUND_SET_CATEGORIES } = App.data;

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
      SOUND_SET_CATEGORIES.forEach(c => state.soundSets.add(c));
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
      stateHelpers.syncSelectedGroupsFromSoundSets();
      onNext();
    });
  }

  App.screens = App.screens || {};
  App.screens.mode = {
    initModeScreen,
    updateModeScreenTexts
  };
})(window.KanaQuiz = window.KanaQuiz || {});
