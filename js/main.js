((App) => {
  'use strict';

  const { showScreen, initKanaModal, closeKanaModal, initScrollTop } = App.ui;
  const { mode, groups, preview, quiz, summary } = App.screens;

  mode.initModeScreen({
    onNext: () => {
      groups.renderGroupScreen();
      showScreen('screen-groups');
    }
  });

  groups.initGroupScreen({
    onBack: () => showScreen('screen-mode'),
    onNext: () => {
      preview.renderPreview();
      showScreen('screen-preview');
    }
  });

  preview.initPreviewScreen({
    onBack: () => showScreen('screen-groups'),
    onStartQuiz: () => quiz.startQuiz()
  });

  quiz.initQuizScreen({
    onRoundComplete: () => summary.showSummary(),
    onExit: () => showScreen('screen-preview')
  });

  summary.initSummaryScreen({
    onPlayAgain: () => quiz.startQuiz(),
    onChangeGroups: () => {
      groups.renderGroupScreen();
      showScreen('screen-groups');
    },
    onChangeMode: () => showScreen('screen-mode')
  });

  initKanaModal();
  initScrollTop();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeKanaModal();
      if (quiz.isExitModalOpen()) {
        quiz.closeExitModal();
      }
      return;
    }

    const active = document.querySelector('.screen.active')?.id;
    if (active === 'screen-question') {
      if (App.state.answered) {
        if (e.key === 'Enter') quiz.advanceQuestion();
        return;
      }
      quiz.handleChoiceKey(e.key);
    }
  });
})(window.KanaQuiz = window.KanaQuiz || {});
