import { useEffect, useMemo, useState } from 'react'
import { byNumber, formatTime, letters } from '../lib/data'
import RichText from './RichText'
import { ArrowLeft, ArrowRight, Check, Clock, Grid, Timer, Trophy } from './Icons'
import Credit from './Credit'

export default function ExamScreen({ t, session, remainingMs, onSelect, onJump, onSubmit, onExit, variant = 'exam' }) {
  const [mapOpen, setMapOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const q = byNumber.get(session.ids[session.index])
  const chosen = q ? session.answers[q.n]?.choice : null
  const answeredCount = Object.keys(session.answers).length
  const isLast = session.index === session.ids.length - 1
  const progress = (answeredCount / session.ids.length) * 100

  useEffect(() => {
    if (remainingMs <= 0) onSubmit(true)
  }, [remainingMs, onSubmit])

  const urgency = remainingMs <= 2 * 60 * 1000 ? 'critical' : remainingMs <= 10 * 60 * 1000 ? 'warn' : 'calm'

  // Drill pace: how far ahead or behind the 36-seconds-per-question target he is.
  const isDrill = variant === 'drill'
  const limit = session.limitMs || 6 * 60 * 1000
  const perQuestion = limit / Math.max(1, session.ids.length)
  const paceDiff = answeredCount * perQuestion - Math.max(0, limit - remainingMs)
  const onPace = Math.abs(paceDiff) < 6000
  const paceLabel = onPace
    ? t('drill.onPace')
    : paceDiff > 0
    ? t('drill.ahead', { time: formatTime(Math.abs(paceDiff)) })
    : t('drill.behind', { time: formatTime(Math.abs(paceDiff)) })
  const paceTone = onPace || paceDiff > 0 ? 'bg-clinic-50 text-clinic-700' : 'bg-amber-50 text-amber-700'

  const grid = useMemo(
    () =>
      session.ids.map((n, i) => ({
        n,
        i,
        answered: Boolean(session.answers[n]?.choice),
      })),
    [session.ids, session.answers]
  )

  if (!q) return null

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="grid h-10 w-10 place-items-center rounded-xl border border-clinic-100 bg-white/80 text-ink-500 transition hover:border-clinic-200 hover:text-clinic-800"
          aria-label={t('quiz.exit')}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none"><path d="M6.5 6.5l11 11m0-11-11 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="truncate text-sm font-semibold text-clinic-900">{isDrill ? t('drill.title') : t('exam.title')}</div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-ink-500">{t('quiz.question', { i: session.index + 1, n: session.ids.length })}</div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold tabular-nums ${
            urgency === 'critical' ? 'animate-shake bg-rose-50 text-rose-600' : urgency === 'warn' ? 'bg-amber-50 text-amber-700' : 'bg-clinic-50 text-clinic-700'
          }`}
        >
          <Timer className="h-4 w-4" />
          {formatTime(remainingMs)}
        </span>
      </div>

      <div className="mt-4">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-clinic-100">
          <div className="h-full rounded-full bg-gradient-to-r from-clinic-400 to-clinic-600 transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[11px] font-medium text-ink-500">
          <span>{t('quiz.answeredPct', { p: Math.round(progress) })}</span>
          <button type="button" onClick={() => setMapOpen((v) => !v)} className="inline-flex items-center gap-1 font-semibold text-clinic-700 hover:text-clinic-900">
            <Grid className="h-3.5 w-3.5" /> {t('exam.grid')}
          </button>
        </div>
        {isDrill && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums ${paceTone}`}>
              <Timer className="h-3.5 w-3.5" /> {paceLabel}
            </span>
            <span className="text-[11px] font-medium text-ink-500">{t('drill.target')}</span>
          </div>
        )}
      </div>

      {mapOpen && (
        <div className="card animate-fade-in mt-3 p-4">
          <div className={`grid gap-1.5 ${session.ids.length <= 12 ? 'grid-cols-5' : 'grid-cols-10'}`}>
            {grid.map((g) => (
              <button
                key={g.n}
                type="button"
                onClick={() => {
                  onJump(g.i)
                  setMapOpen(false)
                }}
                className={`grid h-7 place-items-center rounded-md text-[10px] font-semibold transition ${
                  g.i === session.index
                    ? 'bg-clinic-700 text-white ring-2 ring-clinic-300'
                    : g.answered
                    ? 'bg-clinic-100 text-clinic-800 hover:bg-clinic-200'
                    : 'bg-white text-ink-500 ring-1 ring-clinic-100 hover:bg-clinic-50'
                }`}
              >
                {g.n}
              </button>
            ))}
          </div>
        </div>
      )}

      <div key={q.n} className="card animate-fade-up mt-5 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-clinic-600 font-display text-xs font-700 text-white">{q.n}</span>
          <span className="chip">{t('mastery.chapter', { n: q.chapter })}</span>
        </div>

        <h2 className="mt-4 font-display text-[19px] font-600 leading-relaxed text-ink-900 sm:text-[21px]" dir="ltr">
          <RichText text={q.text} />
        </h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((opt) => {
            const selected = chosen === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onSelect(q.n, opt.key)}
                className={`group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-start transition-all duration-200 ${
                  selected
                    ? 'border-clinic-500 bg-clinic-50/80 ring-1 ring-clinic-400'
                    : 'border-clinic-100 bg-white hover:-translate-y-0.5 hover:border-clinic-300 hover:shadow-soft'
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold transition-colors duration-200 ${
                    selected ? 'bg-clinic-600 text-white' : 'bg-clinic-50 text-clinic-700 group-hover:bg-clinic-600 group-hover:text-white'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="flex-1 text-[15px] leading-snug text-ink-900" dir="ltr">
                  <RichText text={opt.text} />
                </span>
                {selected && <Check className="h-4 w-4 text-clinic-600" />}
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={() => onJump(session.index - 1)} disabled={session.index === 0} className="btn-ghost !px-4 !py-2.5 !text-xs">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('quiz.previous')}
          </button>

          <span className="hidden items-center gap-1.5 text-[11px] font-medium text-ink-500 sm:flex">
            <Clock className="h-3.5 w-3.5" /> {formatTime(session.elapsedMs || 0)}
          </span>

          {isLast ? (
            <button type="button" onClick={() => setConfirmOpen(true)} className="btn-primary !px-5 !py-2.5 !text-xs">
              <Trophy className="h-4 w-4" /> {isDrill ? t('drill.submit') : t('exam.submit')}
            </button>
          ) : (
            <button type="button" onClick={() => onJump(session.index + 1)} className="btn-primary group !px-5 !py-2.5 !text-xs">
              {t('quiz.next')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <button type="button" onClick={() => setConfirmOpen(true)} className="text-xs font-semibold text-clinic-700 underline decoration-clinic-200 underline-offset-4 hover:text-clinic-900">
          {isDrill ? t('drill.submit') : t('exam.submit')}
        </button>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-clinic-950/40 p-5 backdrop-blur-sm">
          <div className="animate-pop w-full max-w-sm rounded-3xl bg-white p-6 shadow-soft">
            <h3 className="font-display text-lg font-600 text-clinic-900">{isDrill ? t('drill.submit') : t('exam.submit')}</h3>
            <p className="mt-2 text-sm text-ink-500">
              {isDrill ? t('drill.confirm', { n: session.ids.length - answeredCount }) : t('exam.confirm', { n: session.ids.length - answeredCount })}
            </p>
            <div className="mt-5 flex gap-2">
              <button type="button" className="btn-ghost flex-1 !py-2.5 !text-xs" onClick={() => setConfirmOpen(false)}>
                {t('key.back')}
              </button>
              <button type="button" className="btn-primary flex-1 !py-2.5 !text-xs" onClick={() => onSubmit(false)}>
                {isDrill ? t('drill.submit') : t('exam.submit')}
              </button>
            </div>
          </div>
        </div>
      )}
      <Credit t={t} />
    </div>
  )
}
