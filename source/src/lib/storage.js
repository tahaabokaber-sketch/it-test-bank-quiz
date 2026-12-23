const SESSION_KEY = 'pharmaquiz.session.v1'
const HISTORY_KEY = 'pharmaquiz.history.v1'
const MASTERY_KEY = 'pharmaquiz.mastery.v1'
const SETTINGS_KEY = 'pharmaquiz.settings.v1'
const NOTES_KEY = 'pharmaquiz.notes.v1'

// Spaced review intervals, in days, indexed by the current correct streak.
const INTERVALS = [0, 1, 3, 7, 16, 35]
const DAY = 24 * 60 * 60 * 1000

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function loadSession() {
  const s = read(SESSION_KEY, null)
  if (!s || !Array.isArray(s.ids) || s.ids.length === 0 || s.finished) return null
  return s
}

export function saveSession(session) {
  if (!session || session.finished) return
  write(SESSION_KEY, session)
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}

export function loadHistory() {
  const h = read(HISTORY_KEY, [])
  return Array.isArray(h) ? h : []
}

export function pushHistory(entry) {
  const next = [entry, ...loadHistory()].slice(0, 10)
  write(HISTORY_KEY, next)
  return next
}

/* ---------- mastery ---------- */

export function loadMastery() {
  const m = read(MASTERY_KEY, {})
  return m && typeof m === 'object' ? m : {}
}

export function saveMastery(mastery) {
  write(MASTERY_KEY, mastery)
}

export function recordMastery(mastery, results) {
  // results: [{ n, correct }]
  const next = { ...mastery }
  const now = Date.now()
  for (const { n, correct } of results) {
    const prev = next[n] || { streak: 0, seen: 0, right: 0, wrong: 0, dueAt: 0 }
    const streak = correct ? prev.streak + 1 : 0
    const intervalDays = correct ? INTERVALS[Math.min(streak, INTERVALS.length - 1)] : 0
    next[n] = {
      streak,
      seen: prev.seen + 1,
      right: prev.right + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
      lastAt: now,
      dueAt: correct ? now + intervalDays * DAY : now,
    }
  }
  return next
}

export function isMastered(entry) {
  return Boolean(entry && entry.streak >= 2)
}

export function dueIds(mastery, ids) {
  const now = Date.now()
  return ids.filter((n) => {
    const e = mastery[n]
    if (!e) return false
    if (isMastered(e)) return false
    return (e.dueAt || 0) <= now
  })
}

export function masteryByChapter(mastery, chapters, questionsForChapter) {
  return chapters.map((c) => {
    const ids = questionsForChapter(c.num)
    const mastered = ids.filter((n) => isMastered(mastery[n])).length
    const touched = ids.filter((n) => mastery[n] && mastery[n].seen > 0).length
    return { num: c.num, title: c.title, total: ids.length, mastered, touched }
  })
}

/* ---------- personal notes ---------- */

export function loadNotes() {
  const n = read(NOTES_KEY, {})
  return n && typeof n === 'object' ? n : {}
}

export function saveNote(n, text) {
  const all = loadNotes()
  const clean = String(text || '').trim()
  if (clean) all[n] = clean
  else delete all[n]
  write(NOTES_KEY, all)
  return { ...all }
}

/* ---------- weak spots ---------- */

// Questions the student has missed, worst first. A question missed twice beats
// one missed once; ties go to the lower hit rate, then the more recent miss.
export function weakSpots(mastery, limit = 25) {
  return Object.entries(mastery || {})
    .filter(([, e]) => e && (e.wrong || 0) > 0)
    .map(([n, e]) => ({ n: Number(n), wrong: e.wrong || 0, right: e.right || 0, seen: e.seen || 0, lastAt: e.lastAt || 0 }))
    .sort(
      (a, b) =>
        b.wrong - a.wrong ||
        a.right / Math.max(1, a.seen) - b.right / Math.max(1, b.seen) ||
        b.lastAt - a.lastAt
    )
    .slice(0, limit)
}

/* ---------- settings ---------- */

export function loadSettings() {
  const s = read(SETTINGS_KEY, null)
  return s && typeof s === 'object' ? s : { lang: 'en' }
}

export function saveSettings(settings) {
  write(SETTINGS_KEY, settings)
}

export function clearAll() {
  for (const key of [SESSION_KEY, HISTORY_KEY, MASTERY_KEY, NOTES_KEY]) {
    try {
      localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
  }
}
