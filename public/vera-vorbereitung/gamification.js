// ==============================
// GAMIFICATION MODULE
// gamification.js — VERA Vorbereitung
// ==============================

// ---- STORAGE HELPERS ----
function gStore(key, fallback) {
  try { var v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
  catch(e) { return fallback; }
}
function gSave(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {}
}

// ---- HIGHSCORE ----
// Key: "hs__{subject}__{category}__{level}"  → { score, total, pct, date }
function hsKey(subject, category, level) {
  return 'hs__' + subject + '__' + category + '__' + level;
}
function getHighscore(subject, category, level) {
  return gStore(hsKey(subject, category, level), null);
}
function saveHighscore(subject, category, level, score, total) {
  var pct = Math.round((score / total) * 100);
  var prev = getHighscore(subject, category, level);
  var isNew = !prev || pct > prev.pct;
  if (isNew) {
    gSave(hsKey(subject, category, level), {
      score: score, total: total, pct: pct,
      date: new Date().toLocaleDateString('de-DE')
    });
  }
  return { isNew: isNew, prev: prev, pct: pct };
}

// ---- STREAK ----
// Tracks daily usage. "streak_data" → { lastDate: "DD.MM.YYYY", count: N, todayDone: bool }
function getStreak() {
  return gStore('streak_data', { lastDate: null, count: 0, todayDone: false });
}
function updateStreak() {
  var today = new Date().toLocaleDateString('de-DE');
  var s = getStreak();
  if (s.lastDate === today) {
    // already played today — mark done, keep streak
    s.todayDone = true;
  } else {
    // check if yesterday
    var yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    var yStr = yesterday.toLocaleDateString('de-DE');
    if (s.lastDate === yStr) {
      s.count += 1; // extend streak
    } else if (s.lastDate === null) {
      s.count = 1; // first ever
    } else {
      s.count = 1; // streak broken, reset
    }
    s.lastDate = today;
    s.todayDone = true;
  }
  gSave('streak_data', s);
  return s;
}

// ---- MASTERY (for home progress display) ----
// Key: "mastered__{subject}__{category}__{level}" → true/false
function masteryKey(subject, category, level) {
  return 'mastered__' + subject + '__' + category + '__' + level;
}
function getMastered(subject, category, level) {
  return gStore(masteryKey(subject, category, level), false);
}
function saveMastery(subject, category, level, pct) {
  if (pct >= 80) {
    gSave(masteryKey(subject, category, level), true);
  }
}

// ---- BADGES ----
// 8 Badges that can be unlocked:
var BADGES = [
  { id: 'erster_quiz',   icon: '🎯', name: 'Erster Start',       desc: 'Erstes Quiz abgeschlossen!' },
  { id: 'perfekt',       icon: '🏆', name: 'Perfektionist',      desc: '100% in einem Quiz erreicht!' },
  { id: 'lese_profi',    icon: '📚', name: 'Lese-Profi',         desc: 'Lesen Level 3 gemeistert (≥80%)!' },
  { id: 'mathe_ass',     icon: '🔢', name: 'Mathe-Ass',          desc: 'Alle Mathe-Kategorien auf Level 1 ≥80%!' },
  { id: 'deutsch_star',  icon: '⭐', name: 'Deutsch-Star',       desc: 'Alle Deutsch-Kategorien auf Level 1 ≥80%!' },
  { id: 'streak3',       icon: '🔥', name: '3-Tage-Streak',      desc: '3 Tage hintereinander geübt!' },
  { id: 'ausdauer',      icon: '💪', name: 'Ausdauer-Champion',  desc: '10 Quizze insgesamt abgeschlossen!' },
  { id: 'level3_held',   icon: '🦸', name: 'Level-3-Held',       desc: 'Level 3 in einem Fach gemeistert (≥80%)!' },
];

function getBadges() {
  return gStore('badges', {});
}
function hasBadge(id) {
  var b = getBadges();
  return !!b[id];
}
function unlockBadge(id) {
  if (hasBadge(id)) return false;
  var b = getBadges();
  b[id] = { date: new Date().toLocaleDateString('de-DE') };
  gSave('badges', b);
  return true; // newly unlocked
}
function getQuizCount() {
  return gStore('quiz_count', 0);
}
function incrementQuizCount() {
  var c = getQuizCount() + 1;
  gSave('quiz_count', c);
  return c;
}

// Check all badge conditions after a quiz
// Returns array of newly unlocked badge objects
function checkBadges(subject, category, level, pct, score, total) {
  var newlyUnlocked = [];

  function tryUnlock(id) {
    if (unlockBadge(id)) {
      var badge = BADGES.find(function(b){ return b.id === id; });
      if (badge) newlyUnlocked.push(badge);
    }
  }

  var qCount = incrementQuizCount();

  // Erster Quiz
  if (qCount >= 1) tryUnlock('erster_quiz');

  // Perfektionist
  if (pct === 100) tryUnlock('perfekt');

  // Lese-Profi
  if (subject === 'deutsch' && category === 'lesen' && level === 'level3' && pct >= 80) tryUnlock('lese_profi');

  // Level-3-Held
  if (level === 'level3' && pct >= 80) tryUnlock('level3_held');

  // Ausdauer
  if (qCount >= 10) tryUnlock('ausdauer');

  // 3-Tage-Streak
  var streak = getStreak();
  if (streak.count >= 3) tryUnlock('streak3');

  // Mathe-Ass: alle Mathe-Kategorien Level1 gemeistert
  var matheKats = ['einmaleins','multiplizieren','dividieren','gemischt','sachaufgaben','geometrie'];
  if (matheKats.every(function(k){ return getMastered('mathe', k, 'level1'); })) tryUnlock('mathe_ass');

  // Deutsch-Star: alle Deutsch-Kategorien Level1 gemeistert
  var deutschKats = ['lesen','rechtschreibung','grammatik'];
  if (deutschKats.every(function(k){ return getMastered('deutsch', k, 'level1'); })) tryUnlock('deutsch_star');

  return newlyUnlocked;
}

// ---- PROGRESS for home view ----
// Returns an object describing mastery per subject per level
function getSubjectProgress(subject) {
  var cats = subject === 'deutsch'
    ? ['lesen','rechtschreibung','grammatik']
    : ['einmaleins','multiplizieren','dividieren','gemischt','sachaufgaben','geometrie'];
  var levels = ['level1','level2','level3'];
  var result = {};
  levels.forEach(function(lv) {
    var masteredCount = cats.filter(function(c) { return getMastered(subject, c, lv); }).length;
    result[lv] = { mastered: masteredCount, total: cats.length };
  });
  return result;
}

// ---- CONFETTI ----
function launchConfetti() {
  if (typeof confetti === 'undefined') return;
  var end = Date.now() + 2200;
  var colors = ['#1a7bc8','#f5a623','#e84c7d','#2db87a','#fff'];
  (function frame() {
    confetti({ particleCount: 6, angle: 60,  spread: 55, origin: { x: 0 }, colors: colors });
    confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

// ---- EXPORTS (global) ----
window.gami = {
  getHighscore:       getHighscore,
  saveHighscore:      saveHighscore,
  getStreak:          getStreak,
  updateStreak:       updateStreak,
  getMastered:        getMastered,
  saveMastery:        saveMastery,
  checkBadges:        checkBadges,
  getBadges:          getBadges,
  BADGES:             BADGES,
  getSubjectProgress: getSubjectProgress,
  launchConfetti:     launchConfetti,
  getQuizCount:       getQuizCount,
};
