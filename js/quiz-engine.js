((App) => {
  'use strict';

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

  function buildKanaPool(groups, selectedGroups) {
    const groupNames = Object.keys(groups);
    const seen = new Set();
    const pool = [];
    groupNames.forEach((name, idx) => {
      if (selectedGroups.has(idx)) {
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
    const lastTwo = [];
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

  function getChoiceOptions(pool, correctKana, maxOptions = 4) {
    const distractorsPool = pool.filter(k => k !== correctKana);
    const distractors = sample(distractorsPool, Math.min(maxOptions - 1, distractorsPool.length));
    return shuffle([...distractors, correctKana]);
  }

  function getGradeInfo(score, total) {
    const pct = total > 0 ? (score / total) * 100 : 0;
    if (pct >= 95) return { pct, icon: '🏆', grade: 'SS', label: 'MASTER' };
    if (pct >= 85) return { pct, icon: '🌟', grade: 'S',  label: 'EXCELLENT' };
    if (pct >= 75) return { pct, icon: '🎯', grade: 'A',  label: 'GREAT' };
    if (pct >= 60) return { pct, icon: '👍', grade: 'B',  label: 'GOOD' };
    return { pct, icon: '💪', grade: 'C', label: 'KEEP PRACTICING' };
  }

  App.engine = {
    shuffle,
    sample,
    buildKanaPool,
    generateQuestions,
    getChoiceOptions,
    getGradeInfo
  };
})(window.KanaQuiz = window.KanaQuiz || {});
