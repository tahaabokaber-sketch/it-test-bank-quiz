import raw from '../data/questions.json'
import explanations from '../data/explanations.json'

export const meta = { title: raw.title, author: raw.author }
export const chapters = raw.chapters
export const questions = raw.questions.map((q) => ({ ...q, why: explanations[String(q.n)] || '' }))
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
