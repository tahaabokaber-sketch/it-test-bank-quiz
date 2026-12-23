import { useEffect, useMemo, useRef, useState } from 'react'
import { byNumber, chapterTitle, formatTime, letters, whyFor } from '../lib/data'
import RichText from './RichText'
import { ArrowLeft, ArrowRight, Check, Close, Clock, Timer } from './Icons'
import Credit from './Credit'

export default function QuizScreen({ t, lang, session, timed, secondsPerQuestion, onAnswer, onNext, onPrev, onExit }) {
  const q = byNumber.get(session.ids[session.index])
  const answer = q ? session.answers[q.n] : null
  const locked = Boolean(answer)
  const isLast = session.index === session.ids.length - 1

  const answeredCount = Object.keys(session.answers).length
  const correctCount = Object.values(session.answers).filter((a) => a.correct).length
  const progress = (answeredCount / session.ids.length) * 100

  const [now, setNow] = useState(() => Date.now())
  const startRef = useRef(Date.now())

  useEffect(() => {
    startRef.current = Date.now()
    setNow(Date.now())
  }, [session.index, timed])

  useEffect(() => {
    if (!timed || locked) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [timed, locked, session.index])

  const remaining = timed ? Math.max(0, secondsPerQuestion * 1000 - (now - startRef.current)) : null

  useEffect(() => {
    if (timed && !locked && remaining === 0 && q) onAnswer(q.n, null, false, true)
  }, [timed, locked, remaining, q, onAnswer])

  const correctOption = useMemo(() => q?.options.find((o) => o.correct), [q])

  if (!q) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-sm text-ink-500">Question not found.</p>
        <button type="button" className="btn-primary mt-4" onClick={onExit}>
          {t('result.home')}
        </button>
      </div>
    )
  }

  const remainingSec = remaining === null ? null : Math.ceil(remaining / 1000)
  const urgency = remainingSec === null ? 'calm' : remainingSec <= 5 ? 'critical' : remainingSec <= 12 ? 'warn' : 'calm'

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="grid h-10 w-10 place-items-center rounded-xl border border-clinic-100 bg-white/80 text-ink-500 transition hover:border-clinic-200 hover:text-clinic-800"
          aria-label={t('quiz.exit')}
        >
          <Close className="h-4 w-4" />
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="truncate text-sm font-semibold text-clinic-900">{session.title}</div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-ink-500">{t('quiz.question', { i: session.index + 1, n: session.ids.length })}</div>
        </div>

        <div className="flex items-center gap-2">
          <span className="chip tabular-nums">
            <Clock className="h-3.5 w-3.5" /> {formatTime(session.elapsedMs || 0)}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-clinic-100 bg-white/70 px-3 py-1 text-xs font-semibold tabular-nums text-clinic-700 sm:inline-flex">
            <Check className="h-3.5 w-3.5" /> {correctCount}/{answeredCount}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-clinic-100">
          <div className="h-full rounded-full bg-gradient-to-r from-clinic-400 to-clinic-600 transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[11px] font-medium text-ink-500">
          <span>{t('quiz.answeredPct', { p: Math.round(progress) })}</span>
          <span>{t('quiz.left', { a: answeredCount, b: session.ids.length - answeredCount })}</span>
        </div>
      </div>

      <div key={q.n} className="card animate-fade-up mt-5 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-clinic-600 font-display text-xs font-700 text-white">{q.n}</span>
            <span className="chip">{t('mastery.chapter', { n: q.chapter })}</span>
            <span className="hidden text-xs text-ink-500 sm:inline" dir="ltr">{chapterTitle(q.chapter)}</span>
          </div>

          {timed && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums transition-colors ${
                urgency === 'critical' ? 'animate-shake bg-rose-50 text-rose-600' : urgency === 'warn' ? 'bg-amber-50 text-amber-700' : 'bg-clinic-50 text-clinic-700'
              }`}
            >
              <Timer className="h-3.5 w-3.5" />
              {formatTime(remaining)}
            </span>
          )}
        </div>

        <h2 className="mt-4 font-display text-[19px] font-600 leading-relaxed text-ink-900 sm:text-[21px]" dir="ltr">
          <RichText text={q.text} />
        </h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((opt, i) => {
            const chosen = answer?.choice === opt.key
            let cls = 'border-clinic-100 bg-white hover:-translate-y-0.5 hover:border-clinic-300 hover:shadow-soft'
            let badge = 'bg-clinic-50 text-clinic-700 group-hover:bg-clinic-600 group-hover:text-white'
            let icon = null

            if (locked) {
              if (opt.correct) {
                cls = 'border-clinic-500 bg-clinic-50/80 ring-1 ring-clinic-400'
                badge = 'bg-clinic-600 text-white'
                icon = <Check className="h-4 w-4 text-clinic-600" />
              } else if (chosen) {
                cls = 'border-rose-300 bg-rose-50/70'
                badge = 'bg-rose-500 text-white'
                icon = <Close className="h-4 w-4 text-rose-500" />
              } else {
                cls = 'border-clinic-100 bg-white/50 opacity-60'
                badge = 'bg-clinic-50 text-clinic-500'
              }
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={locked}
                onClick={() => onAnswer(q.n, opt.key, opt.key === q.correct, false)}
                className={`group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-start transition-all duration-200 ${cls} ${locked ? 'cursor-default' : ''}`}
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold transition-colors duration-200 ${badge}`}>{opt.key}</span>
                <span className="flex-1 text-[15px] leading-snug text-ink-900" dir="ltr">
                  <RichText text={opt.text} />
                </span>
                {icon}
                {!locked && <span className="hidden text-[11px] font-semibold text-clinic-400 group-hover:text-clinic-600 sm:block">{i + 1}</span>}
              </button>
            )
          })}
        </div>

        {locked && (
          <div
            aria-live="polite"
            className={`animate-pop mt-5 rounded-2xl border p-4 ${
              answer.correct ? 'border-clinic-200 bg-clinic-50' : answer.timedOut ? 'border-amber-200 bg-amber-50' : 'border-rose-200 bg-rose-50'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white ${answer.correct ? 'bg-clinic-600' : answer.timedOut ? 'bg-amber-500' : 'bg-rose-500'}`}>
                {answer.correct ? <Check className="h-4 w-4" /> : <Close className="h-4 w-4" />}
              </span>
              <div className="min-w-0 text-sm">
                <div className={`font-semibold ${answer.correct ? 'text-clinic-800' : answer.timedOut ? 'text-amber-800' : 'text-rose-700'}`}>
                  {answer.correct ? t('quiz.correct') : answer.timedOut ? t('quiz.timeUp') : t('quiz.notQuite')}
                </div>
                {!answer.correct && (
                  <div className="mt-0.5 text-ink-700">
                    {t('quiz.correctAnswer')} <span className="font-semibold">{correctOption?.key})</span>{' '}
                    <span dir="ltr">
                      <RichText text={correctOption?.text || ''} />
                    </span>
                  </div>
                )}
                {answer.correct && <div className="mt-0.5 text-ink-500">{t('quiz.locked')}</div>}
              </div>
            </div>
            {whyFor(q, lang) && (
              <div className="mt-3 flex gap-2 border-t border-white/70 pt-3 text-[13px] leading-relaxed text-ink-700">
                <span className="mt-0.5 shrink-0 rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clinic-700">
                  {t('quiz.why')}
                </span>
                <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{whyFor(q, lang)}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={onPrev} disabled={session.index === 0} className="btn-ghost !px-4 !py-2.5 !text-xs">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('quiz.previous')}
          </button>

          <div className="hidden items-center gap-1.5 text-[11px] font-medium text-ink-500 sm:flex">
            {letters.map((l, i) => (
              <kbd key={l} className="rounded-md border border-clinic-100 bg-white px-1.5 py-0.5">
                {i + 1}
              </kbd>
            ))}
            <span className="ms-1">{t('quiz.keyHint')}</span>
          </div>

          <button type="button" onClick={onNext} disabled={!locked} className="btn-primary group !px-5 !py-2.5 !text-xs">
            {isLast ? t('quiz.seeResults') : t('quiz.next')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] text-ink-500">{t('quiz.footer')}</p>
      <Credit t={t} />
    </div>
  )
}
