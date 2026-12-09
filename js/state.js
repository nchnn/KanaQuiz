((App) => {
  'use strict';

  const state = {
    script:         'hiragana',      // 'hiragana' | 'katakana'
    soundSets:      new Set(),
    mode:           'kana-to-roma',  // 'kana-to-roma' | 'roma-to-kana'
    answerStyle:    'type',          // 'type' | 'choice'
    selectedGroups: new Set(),
    selectedKana:   [],
    numQuestions:   30,

    // Per-round
    questions:      [],
    qIndex:         0,
    score:          0,
    streak:         0,
    maxStreak:      0,
    mistakes:       [],
    history:        [],
    answered:       false,
    wrongLogCount:  0,
    choiceData:     null
  };

  function getActiveGroups() {
    return App.data.getGroupsForScript(state.script);
  }

  function syncSelectedGroupsFromSoundSets() {
    state.selectedGroups.clear();
    const groups = getActiveGroups();
    const groupCount = Object.keys(groups).length;
    for (let i = 0; i < groupCount; i++) {
      const cat = App.data.getGroupCategory(i);
      if (state.soundSets.has(cat)) {
        state.selectedGroups.add(i);
      }
    }
  }

  function resetRoundState() {
    state.questions     = [];
    state.qIndex        = 0;
    state.score         = 0;
    state.streak        = 0;
    state.maxStreak     = 0;
    state.mistakes      = [];
    state.history       = [];
    state.answered      = false;
    state.wrongLogCount = 0;
    state.choiceData    = null;
  }

  App.state = state;
  App.stateHelpers = {
    getActiveGroups,
    syncSelectedGroupsFromSoundSets,
    resetRoundState
  };
})(window.KanaQuiz = window.KanaQuiz || {});
