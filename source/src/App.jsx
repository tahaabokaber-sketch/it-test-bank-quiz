import { useCallback, useEffect, useMemo, useState } from 'react'
import { allIds, byNumber, chapterTitle, chapters, DRILL, EXAM_SECONDS, questionsForChapter, shuffle } from './lib/data'
import { translate, isRtl } from './lib/i18n'
import {
  clearSession,
  dueIds,
  loadHistory,
  loadMastery,
  loadNotes,
  loadSession,
  loadSettings,
  masteryByChapter,
  pushHistory,
  recordMastery,
  saveMastery,
  saveNote,
  saveSession,
  saveSettings,
  weakSpots,
} from './lib/storage'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import ExamScreen from './components/ExamScreen'
import ResultScreen from './components/ResultScreen'
import AnswerKey from './components/AnswerKey'
import CompareScreen from './components/CompareScreen'
import WeakSpots from './components/WeakSpots'
import SearchScreen from './components/SearchScreen'
import QuestionDetail from './components/QuestionDetail'
import { decodeCompare } from './components/ResultCard'

function buildSummary(session) {
  const byChapterMap = new Map()
  const wrongItems = []
  const skippedItems = []
  const allItems = []

  session.ids.forEach((n) => {
    const q = byNumber.get(n)
    if (!q) return
    const raw = session.answers[n] || null
    const choice = raw?.choice || null
    const correct = Boolean(choice && choice === q.correct)
    const answer = { choice, correct, timedOut: Boolean(raw?.timedOut) }

    if (!byChapterMap.has(q.chapter)) byChapterMap.set(q.chapter, { num: q.chapter, title: chapterTitle(q.chapter), correct: 0, total: 0 })
    const bucket = byChapterMap.get(q.chapter)
    bucket.total += 1
    if (correct) bucket.correct += 1

    allItems.push({ q, answer })
    if (!choice) skippedItems.push({ q, answer })
    else if (!correct) wrongItems.push({ q, answer })
  })

  const total = session.ids.length
  const correct = allItems.filter((i) => i.answer.correct).length
  return {
    title: session.title,
    mode: session.mode,
    chapter: session.chapter || null,
    config: {
      mode: session.mode,
      chapter: session.chapter,
      ids: session.ids,
      shuffle: session.shuffle,
      timed: session.timed,
      secondsPerQuestion: session.secondsPerQuestion,
    },
    total,
    correct,
    wrong: wrongItems.length,
    skipped: skippedItems.length,
    scorePct: total ? Math.round((correct / total) * 100) : 0,
    elapsedMs: session.elapsedMs || 0,
    byChapter: [...byChapterMap.values()].sort((a, b) => a.num - b.num),
    wrongItems,
    skippedItems,
    allItems,
  }
}

export default function App() {
  const [settings, setSettings] = useState(() => loadSettings())
  const lang = settings.lang || 'en'
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang])

  const [screen, setScreen] = useState('start')
  const [session, setSession] = useState(null)
  const [summary, setSummary] = useState(null)
  const [history, setHistory] = useState(() => loadHistory())
  const [mastery, setMastery] = useState(() => loadMastery())
  const [saved, setSaved] = useState(() => loadSession())
  const [compare, setCompare] = useState(null)
  const [remainingMs, setRemainingMs] = useState(EXAM_SECONDS * 1000)
  const [notes, setNotes] = useState(() => loadNotes())
  const [detailId, setDetailId] = useState(null)

  // language + direction
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr'
  }, [lang])

  // compare-by-link hash
  useEffect(() => {
    const read = () => {
      if (location.hash.startsWith('#c=')) {
        const data = decodeCompare(location.hash)
        if (data) {
          setCompare(data)
          setScreen('compare')
          return
        }
      }
      setCompare(null)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  // service worker (offline / installable)
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (screen === 'quiz' && session) saveSession(session)
  }, [screen, session])

  // practice clock
  useEffect(() => {
    if (screen !== 'quiz' || !session) return
    const id = setInterval(() => setSession((s) => (s ? { ...s, elapsedMs: (s.elapsedMs || 0) + 1000 } : s)), 1000)
    return () => clearInterval(id)
  }, [screen, session?.id])

  // exam clock
  useEffect(() => {
    if ((screen !== 'exam' && screen !== 'drill') || !session) return
    const tick = () => {
      const left = Math.max(0, (session.endsAt || 0) - Date.now())
      setRemainingMs(left)
      setSession((s) => (s ? { ...s, elapsedMs: Math.min(EXAM_SECONDS * 1000, Date.now() - s.startedAt) } : s))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [screen, session?.id])

  const dueCount = useMemo(() => dueIds(mastery, allIds).length, [mastery])
  const chapterStats = useMemo(() => masteryByChapter(mastery, chapters, questionsForChapter), [mastery])

  const startRun = useCallback(({ mode, chapter, shuffle: shouldShuffle, timed, secondsPerQuestion, ids: forcedIds, title }) => {
    let ids = forcedIds || (mode === 'chapter' ? questionsForChapter(chapter) : allIds)
    if (shouldShuffle) ids = shuffle(ids)
    const runTitle = title || (mode === 'chapter' ? `Chapter ${chapter} · ${chapterTitle(chapter)}` : `Full test · ${ids.length} questions`)
    setSession({
      id: Date.now(),
      mode,
      chapter,
      title: runTitle,
      ids,
      answers: {},
      index: 0,
      timed,
      secondsPerQuestion,
      shuffle: shouldShuffle,
      elapsedMs: 0,
      startedAt: Date.now(),
      finished: false,
    })
    setSummary(null)
    setScreen('quiz')
    window.scrollTo({ top: 0 })
  }, [])

  const startExam = useCallback(() => {
    const now = Date.now()
    setSession({
      id: now,
      mode: 'exam',
      chapter: null,
      title: t('exam.title'),
      ids: allIds,
      answers: {},
      index: 0,
      timed: true,
      secondsPerQuestion: EXAM_SECONDS,
      shuffle: false,
      elapsedMs: 0,
      startedAt: now,
      endsAt: now + EXAM_SECONDS * 1000,
      finished: false,
    })
    setRemainingMs(EXAM_SECONDS * 1000)
    setSummary(null)
    setScreen('exam')
    window.scrollTo({ top: 0 })
  }, [t])

  const startDrill = useCallback(() => {
    const now = Date.now()
    const ids = shuffle(allIds).slice(0, DRILL.count)
    setSession({
      id: now,
      mode: 'drill',
      chapter: null,
      title: t('drill.title'),
      ids,
      answers: {},
      index: 0,
      timed: true,
      secondsPerQuestion: DRILL.seconds / DRILL.count,
      shuffle: true,
      elapsedMs: 0,
      startedAt: now,
      endsAt: now + DRILL.seconds * 1000,
      limitMs: DRILL.seconds * 1000,
      finished: false,
    })
    setRemainingMs(DRILL.seconds * 1000)
    setSummary(null)
    setScreen('drill')
    window.scrollTo({ top: 0 })
  }, [t])

  const updateNote = useCallback((n, text) => {
    setNotes(saveNote(n, text))
  }, [])

  const practiseIds = useCallback(
    (ids) => {
      if (!ids || !ids.length) return
      startRun({ mode: 'custom', chapter: null, shuffle: false, timed: false, secondsPerQuestion: 60, ids, title: t('mastery.practise', { n: ids.length }) })
    },
    [startRun, t]
  )

  const weakCount = useMemo(() => weakSpots(mastery, 25).length, [mastery])

  const reviewDue = useCallback(() => {
    const ids = dueIds(mastery, allIds)
    if (!ids.length) return
    startRun({ mode: 'review', chapter: null, shuffle: true, timed: false, secondsPerQuestion: 60, ids, title: t('mastery.practise', { n: ids.length }) })
  }, [mastery, startRun, t])

  const handleAnswer = useCallback((n, choice, correct, timedOut) => {
    setSession((s) => {
      if (!s || s.answers[n]) return s
      return { ...s, answers: { ...s.answers, [n]: { choice, correct, timedOut: Boolean(timedOut) } } }
    })
  }, [])

  const finishRun = useCallback(
    (current, timedOut = false) => {
      const sum = buildSummary(current)
      if (current.mode === 'drill') {
        sum.drill = {
          limitMs: current.limitMs || DRILL.seconds * 1000,
          finishedInTime: !timedOut,
          remainingMs: Math.max(0, (current.endsAt || 0) - Date.now()),
        }
      }
      const entry = {
        id: current.id,
        at: Date.now(),
        title: current.title,
        mode: current.mode,
        chapter: current.chapter || null,
        total: sum.total,
        correct: sum.correct,
        scorePct: sum.scorePct,
        elapsedMs: current.elapsedMs || 0,
      }
      setHistory(pushHistory(entry))
      // only questions the student actually answered move their mastery
      const answered = sum.allItems.filter((i) => i.answer.choice).map((i) => ({ n: i.q.n, correct: i.answer.correct }))
      const nextMastery = recordMastery(mastery, answered)
      setMastery(nextMastery)
      saveMastery(nextMastery)
      clearSession()
      setSaved(null)
      setSummary(sum)
      setSession(null)
      setScreen('result')
      window.scrollTo({ top: 0 })
    },
    [mastery]
  )

  const handleNext = useCallback(() => {
    if (!session) return
    if (session.index + 1 < session.ids.length) {
      setSession({ ...session, index: session.index + 1 })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      finishRun(session)
    }
  }, [session, finishRun])

  const handlePrev = useCallback(() => {
    if (!session || session.index === 0) return
    setSession({ ...session, index: session.index - 1 })
  }, [session])

  const handleExit = useCallback(() => {
    if (session) saveSession(session)
    setSaved(loadSession())
    setSession(null)
    setScreen('start')
    window.scrollTo({ top: 0 })
  }, [session])

  // practice keyboard shortcuts
  useEffect(() => {
    if (screen !== 'quiz' || !session) return
    const onKey = (e) => {
      const q = byNumber.get(session.ids[session.index])
      if (!q) return
      const answer = session.answers[q.n]
      const key = e.key.toLowerCase()
      if (!answer && (['1', '2', '3', '4'].includes(key) || ['a', 'b', 'c', 'd'].includes(key))) {
        const idx = ['1', '2', '3', '4'].includes(key) ? Number(key) - 1 : ['a', 'b', 'c', 'd'].indexOf(key)
        const opt = q.options[idx]
        if (opt) {
          e.preventDefault()
          handleAnswer(q.n, opt.key, opt.key === q.correct, false)
        }
        return
      }
      if (answer && (key === 'enter' || key === 'arrowright')) {
        e.preventDefault()
        handleNext()
      }
      if (key === 'arrowleft') {
        e.preventDefault()
        handlePrev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screen, session, handleAnswer, handleNext, handlePrev])

  const toggleLang = () => {
    const next = { ...settings, lang: lang === 'en' ? 'ar' : 'en' }
    setSettings(next)
    saveSettings(next)
  }

  if (screen === 'compare' && compare) {
    const best = history.find((h) => h.mode === compare.m && (compare.m !== 'chapter' || h.chapter === compare.ch)) || null
    return (
      <CompareScreen
        t={t}
        data={compare}
        best={best}
        onPlay={() => {
          if (compare.m === 'chapter' && compare.ch) startRun({ mode: 'chapter', chapter: compare.ch, shuffle: false, timed: false, secondsPerQuestion: 60 })
          else if (compare.m === 'exam') startExam()
          else startRun({ mode: 'full', chapter: null, shuffle: false, timed: false, secondsPerQuestion: 60 })
        }}
        onHome={() => {
          window.history.replaceState(null, '', location.pathname + location.search)
          setCompare(null)
          setScreen('start')
        }}
      />
    )
  }

  if (screen === 'quiz' && session) {
    return (
      <QuizScreen
        t={t}
        lang={lang}
        session={session}
        timed={session.timed}
        secondsPerQuestion={session.secondsPerQuestion}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onPrev={handlePrev}
        onExit={handleExit}
      />
    )
  }

  if (screen === 'exam' && session) {
    return (
      <ExamScreen
        t={t}
        session={session}
        remainingMs={remainingMs}
        onSelect={(n, key) => setSession((s) => (s ? { ...s, answers: { ...s.answers, [n]: { choice: key } } } : s))}
        onJump={(i) => setSession((s) => (s && i >= 0 && i < s.ids.length ? { ...s, index: i } : s))}
        onSubmit={(timedOut) => finishRun(session, Boolean(timedOut))}
        onExit={() => {
          if (window.confirm(t('quiz.exit') + '?')) {
            clearSession()
            setSession(null)
            setSaved(null)
            setScreen('start')
          }
        }}
      />
    )
  }

  if (screen === 'drill' && session) {
    return (
      <ExamScreen
        t={t}
        variant="drill"
        session={session}
        remainingMs={remainingMs}
        onSelect={(n, key) => setSession((s) => (s ? { ...s, answers: { ...s.answers, [n]: { choice: key } } } : s))}
        onJump={(i) => setSession((s) => (s && i >= 0 && i < s.ids.length ? { ...s, index: i } : s))}
        onSubmit={(timedOut) => finishRun(session, Boolean(timedOut))}
        onExit={() => {
          if (window.confirm(t('quiz.exit') + '?')) {
            setSession(null)
            setSaved(null)
            setScreen('start')
          }
        }}
      />
    )
  }

  if (screen === 'key') {
    return <AnswerKey t={t} lang={lang} onBack={() => setScreen('start')} />
  }

  if (screen === 'result' && summary) {
    const retake = () => {
      const cfg = summary.config
      setSession({
        id: Date.now(),
        mode: cfg.mode,
        chapter: cfg.chapter,
        title: summary.title,
        ids: cfg.shuffle ? shuffle(cfg.ids) : cfg.ids,
        answers: {},
        index: 0,
        timed: cfg.timed,
        secondsPerQuestion: cfg.secondsPerQuestion,
        shuffle: cfg.shuffle,
        elapsedMs: 0,
        startedAt: Date.now(),
        finished: false,
      })
      setSummary(null)
      setScreen('quiz')
      window.scrollTo({ top: 0 })
    }
    const retryWrong = () => {
      const ids = [...summary.wrongItems, ...summary.skippedItems].map((i) => i.q.n)
      if (!ids.length) return
      startRun({ mode: 'wrong', chapter: null, shuffle: false, timed: false, secondsPerQuestion: 60, ids, title: `Review · ${ids.length}` })
    }
    return (
      <ResultScreen
        t={t}
        lang={lang}
        summary={summary}
        notes={notes}
        onNote={updateNote}
        onRetake={retake}
        onRetryWrong={retryWrong}
        onAnswerKey={() => setScreen('key')}
        onHome={() => {
          setSummary(null)
          setSaved(loadSession())
          setScreen('start')
          window.scrollTo({ top: 0 })
        }}
      />
    )
  }

  if (screen === 'weak') {
    return <WeakSpots t={t} lang={lang} mastery={mastery} notes={notes} onNote={updateNote} onBack={() => setScreen('start')} onPractise={practiseIds} />
  }

  if (screen === 'search') {
    return (
      <SearchScreen
        t={t}
        onBack={() => setScreen('start')}
        onOpen={(n) => {
          setDetailId(n)
          setScreen('question')
          window.scrollTo({ top: 0 })
        }}
        onPractise={practiseIds}
      />
    )
  }

  if (screen === 'question' && detailId) {
    return (
      <QuestionDetail
        t={t}
        lang={lang}
        questionId={detailId}
        mastery={mastery}
        notes={notes}
        onNote={updateNote}
        onBack={() => setScreen('search')}
        onPractise={practiseIds}
      />
    )
  }

  return (
    <StartScreen
      t={t}
      onToggleLang={toggleLang}
      saved={saved}
      history={history}
      chapterStats={chapterStats}
      dueCount={dueCount}
      onStart={startRun}
      onExam={startExam}
      onReviewDue={reviewDue}
      onDrill={startDrill}
      onWeak={() => setScreen('weak')}
      onSearch={() => setScreen('search')}
      weakCount={weakCount}
      onAnswerKey={() => setScreen('key')}
      onResume={() => {
        if (!saved) return
        setSession(saved)
        setScreen('quiz')
        window.scrollTo({ top: 0 })
      }}
      onDiscard={() => {
        clearSession()
        setSaved(null)
      }}
    />
  )
}
