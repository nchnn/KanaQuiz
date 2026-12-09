((App) => {
  'use strict';

  const $ = id => document.getElementById(id);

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

  function openKanaModal(ch) {
    const modal = $('kana-modal');
    if (!modal) return;
    $('kana-modal-char').textContent = ch;
    $('kana-modal-roma').textContent = App.data.ROMAJI[ch] ?? '?';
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

  App.ui = {
    $,
    showScreen,
    openKanaModal,
    closeKanaModal,
    initKanaModal,
    initScrollTop
  };
})(window.KanaQuiz = window.KanaQuiz || {});
