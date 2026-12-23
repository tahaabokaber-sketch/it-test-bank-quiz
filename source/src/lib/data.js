import raw from '../data/questions.json'
import explanations from '../data/explanations.json'
import explanationsAr from '../data/explanations.ar.json'

export const meta = { title: raw.title, author: raw.author }
export const chapters = raw.chapters
export const questions = raw.questions.map((q) => ({
  ...q,
  why: explanations[String(q.n)] || '',
  whyAr: explanationsAr[String(q.n)] || '',
}))
export const byNumber = new Map(questions.map((q) => [q.n, q]))
export const letters = ['A', 'B', 'C', 'D']
export const allIds = questions.map((q) => q.n)

export function questionsForChapter(num) {
  return questions.filter((q) => q.chapter === num).map((q) => q.n)
}

export function chapterTitle(num) {
  const c = chapters.find((ch) => ch.num === num)
  return c ? c.title : ''
}

export function chapterRange(num) {
  const c = chapters.find((ch) => ch.num === num)
  return c ? c.range : ''
}

// The explanation follows the interface language: Arabic UI shows the Arabic
// explanation, English UI the English one. Questions and options never change.
export function whyFor(q, lang) {
  if (!q) return ''
  return lang === 'ar' && q.whyAr ? q.whyAr : q.why
}

export function shuffle(list) {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function formatTime(ms) {
  const total = Math.max(0, Math.round(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const EXAM_SECONDS = 60 * 60
export const DRILL = { count: 10, seconds: 6 * 60 }
export const DRILL_PER_QUESTION = DRILL.seconds / DRILL.count

/* ---------- keyword search over the whole bank ---------- */

const stripMarkup = (s) => String(s || '').replace(/[~^]/g, '')
const norm = (s) =>
  stripMarkup(s)
    .toLowerCase()
    .replace(/[\u0640\u064B-\u0652]/g, '') // Arabic tatweel + diacritics
    .replace(/\s+/g, ' ')
    .trim()

function fieldsOf(q) {
  return [
    { kind: 'question', text: q.text },
    ...q.options.map((o) => ({ kind: 'option', text: `${o.key}) ${o.text}` })),
    { kind: 'explanation', text: q.why },
    { kind: 'explanation', text: q.whyAr },
  ]
}

function snippet(text, term) {
  const plain = stripMarkup(text)
  const hay = plain.toLowerCase()
  const at = hay.indexOf(term)
  if (at < 0) return plain.slice(0, 110) + (plain.length > 110 ? '…' : '')
  const start = Math.max(0, at - 45)
  const end = Math.min(plain.length, at + term.length + 65)
  return (start > 0 ? '…' : '') + plain.slice(start, end) + (end < plain.length ? '…' : '')
}

export function searchBank(query, limit = 40) {
  const terms = norm(query).split(' ').filter((t) => t.length > 0)
  if (!terms.length) return []
  const out = []
  for (const q of questions) {
    const fields = fieldsOf(q)
    const hay = norm(fields.map((f) => f.text).join(' '))
    if (!terms.every((t) => hay.includes(t))) continue
    const scored = fields
      .map((f) => ({ ...f, hits: terms.filter((t) => norm(f.text).includes(t)).length }))
      .sort((a, b) => b.hits - a.hits)
    const best = scored[0]
    out.push({ q, kind: best.kind, text: snippet(best.text, terms[0]), hits: best.hits })
  }
  return out.sort((a, b) => b.hits - a.hits || a.q.n - b.q.n).slice(0, limit)
}
