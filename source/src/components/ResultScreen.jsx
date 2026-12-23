import { useEffect, useState } from 'react'
import { chapterTitle, formatTime, whyFor } from '../lib/data'
import RichText from './RichText'
import ResultCard from './ResultCard'
import NoteField from './NoteField'
import WhatsAppLink from './WhatsAppLink'
import { ArrowRight, Book, Check, Close, Home, Refresh, Timer, Trophy } from './Icons'
import Credit from './Credit'

function ScoreRing({ pct, label }) {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setShown(pct), 120)
    return () => clearTimeout(id)
  }, [pct])
  const r = 62
  const c = 2 * Math.PI * r
  const offset = c - (shown / 100) * c
  return (
    <div className="relative grid h-40 w-40 shrink-0 place-items-center">
      <svg viewBox="0 0 150 150" className="h-40 w-40 -rotate-90">
        <circle cx="75" cy="75" r={r} fill="none" stroke="#ccfbef" strokeWidth="12" />
        <circle
          cx="75"
          cy="75"
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="font-display text-4xl font-700 tabular-nums text-clinic-900">{pct}%</div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">{label}</div>
      </div>
    </div>
  )
}

function Stat({ label, value, tone = 'default' }) {
  const tones = {
    default: 'bg-clinic-50 text-clinic-800',
    good: 'bg-clinic-50 text-clinic-700',
    bad: 'bg-rose-50 text-rose-700',
    mute: 'bg-slate-50 text-slate-600',
  }
  return (
    <div className={`rounded-2xl px-4 py-3 ${tones[tone]}`}>
      <div className="font-display text-xl font-700 tabular-nums">{value}</div>
      <div className="text-[11px] font-semibold uppercase tracking-wider opacity-70">{label}</div>
    </div>
  )
}

export default function ResultScreen({ t, lang, summary, notes = {}, onNote = () => {}, onRetake, onRetryWrong, onHome, onAnswerKey }) {
  const [tab, setTab] = useState(summary.wrongItems.length ? 'wrong' : 'all')
  const [expanded, setExpanded] = useState(null)

  const items = tab === 'wrong' ? summary.wrongItems : tab === 'skipped' ? summary.skippedItems : summary.allItems

  const headline =
    summary.scorePct >= 90 ? t('result.excellent') : summary.scorePct >= 75 ? t('result.strong') : summary.scorePct >= 60 ? t('result.gettingThere') : t('result.keepDrilling')

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      <div className="card animate-fade-up relative overflow-hidden p-6 sm:p-8">
        <div className="pattern-cross pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
          <ScoreRing pct={summary.scorePct} label={t('card.score')} />
          <div className="min-w-0 flex-1 text-center sm:text-start">
            <div className="chip">
              <Trophy className="h-3.5 w-3.5" /> {summary.title}
            </div>
            <h1 className="mt-3 font-display text-2xl font-700 text-clinic-950 sm:text-3xl">{headline}</h1>
            <p className="mt-1.5 text-sm text-ink-500">
              {t('result.line', { c: summary.correct, t: summary.total, time: formatTime(summary.elapsedMs) })}{' '}
              {summary.wrongItems.length + summary.skippedItems.length > 0 ? t('result.missed') : t('result.clean')}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Stat label={t('result.correct')} value={summary.correct} tone="good" />
              <Stat label={t('result.wrong')} value={summary.wrong} tone="bad" />
              <Stat label={t('result.skipped')} value={summary.skipped} tone="mute" />
              <Stat label={t('result.time')} value={formatTime(summary.elapsedMs)} />
            </div>
          </div>
        </div>

        {summary.drill && (
          <div
            className={`relative mt-5 flex items-start gap-3 rounded-2xl border p-4 ${
              summary.drill.finishedInTime ? 'border-clinic-200 bg-clinic-50' : 'border-amber-200 bg-amber-50'
            }`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${
                summary.drill.finishedInTime ? 'bg-clinic-600' : 'bg-amber-500'
              }`}
            >
              {summary.drill.finishedInTime ? <Check className="h-4 w-4" /> : <Timer className="h-4 w-4" />}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-ink-900">{summary.drill.finishedInTime ? t('drill.intime') : t('drill.overtime')}</div>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-700">
                {summary.drill.finishedInTime
                  ? t('drill.intimeLine', { time: formatTime(summary.drill.remainingMs) })
                  : t('drill.overtimeLine', { n: summary.skipped })}
              </p>
              <p className="mt-1 text-[11px] font-medium text-ink-500">
                {t('drill.avg', { time: formatTime(Math.round(summary.elapsedMs / Math.max(1, summary.total - summary.skipped))) })} · {t('drill.target')}
              </p>
            </div>
          </div>
        )}

        <div className="relative mt-7 border-t border-clinic-100 pt-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-clinic-600">{t('result.byChapter')}</div>
          <div className="mt-3 space-y-2.5">
            {summary.byChapter.map((ch) => {
              const pct = ch.total ? Math.round((ch.correct / ch.total) * 100) : 0
              return (
                <div key={ch.num} className="flex items-center gap-3">
                  <span className="w-6 shrink-0 text-center text-xs font-bold text-clinic-700">{ch.num}</span>
                  <span className="hidden w-56 shrink-0 truncate text-xs font-medium text-ink-700 sm:block" dir="ltr">
                    {ch.title}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-clinic-50">
                    <div className="h-full rounded-full bg-gradient-to-r from-clinic-400 to-clinic-600 transition-[width] duration-700" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-16 shrink-0 text-end text-xs font-semibold tabular-nums text-ink-700">
                    {ch.correct}/{ch.total}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="relative mt-7 flex flex-wrap gap-2">
          <button type="button" className="btn-primary group" onClick={onRetake}>
            <Refresh className="h-4 w-4" /> {t('result.retake')}
          </button>
          {summary.wrongItems.length + summary.skippedItems.length > 0 && (
            <button type="button" className="btn-ghost" onClick={onRetryWrong}>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" /> {t('result.retryWrong', { n: summary.wrongItems.length + summary.skippedItems.length })}
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={onAnswerKey}>
            <Book className="h-4 w-4" /> {t('result.key')}
          </button>
          <WhatsAppLink t={t} variant="button" />
          <button type="button" className="btn-ghost" onClick={onHome}>
            <Home className="h-4 w-4" /> {t('result.home')}
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-600 text-clinic-950">{t('review.title')}</h2>
            <div className="flex gap-1.5 rounded-xl border border-clinic-100 bg-white/70 p-1">
              {[
                { key: 'wrong', label: `${t('review.wrong')} (${summary.wrongItems.length})` },
                { key: 'skipped', label: `${t('review.skipped')} (${summary.skippedItems.length})` },
                { key: 'all', label: `${t('review.all')} (${summary.total})` },
              ].map((tb) => (
                <button
                  key={tb.key}
                  type="button"
                  onClick={() => setTab(tb.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${tab === tb.key ? 'bg-clinic-600 text-white' : 'text-clinic-700 hover:bg-clinic-50'}`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>

          {items.length === 0 ? (
            <div className="card mt-4 p-8 text-center text-sm text-ink-500">{t('result.clean')}</div>
          ) : (
            <div className="mt-4 space-y-3">
              {items.map(({ q, answer }) => {
                const open = expanded === q.n
                const correctOption = q.options.find((o) => o.correct)
                return (
                  <div key={q.n} className="card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpanded(open ? null : q.n)}
                      className="flex w-full items-start gap-3 p-4 text-start transition hover:bg-clinic-50/40"
                    >
                      <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-bold ${answer?.correct ? 'bg-clinic-600 text-white' : 'bg-rose-500 text-white'}`}>
                        {q.n}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium leading-snug text-ink-900" dir="ltr">
                          <RichText text={q.text} />
                        </span>
                        <span className="mt-1 block text-xs text-ink-500">
                          {t('key.answer')}: {correctOption?.key}){' '}
                          <span dir="ltr">
                            <RichText text={correctOption?.text || ''} />
                          </span>
                        </span>
                      </span>
                      <span className="mt-0.5 text-xs text-ink-500">{open ? t('review.hide') : t('review.show')}</span>
                    </button>

                    {open && (
                      <div className="animate-fade-in space-y-2 border-t border-clinic-50 p-4">
                        {q.options.map((o) => {
                          const isCorrect = o.correct
                          const isChosen = answer?.choice === o.key
                          return (
                            <div
                              key={o.key}
                              className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-sm ${
                                isCorrect
                                  ? 'border-clinic-300 bg-clinic-50 text-clinic-900'
                                  : isChosen
                                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                                  : 'border-clinic-50 bg-white text-ink-700'
                              }`}
                            >
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/70 text-[11px] font-bold">{o.key}</span>
                              <span className="flex-1" dir="ltr">
                                <RichText text={o.text} />
                              </span>
                              {isCorrect && <Check className="h-4 w-4 text-clinic-600" />}
                              {isChosen && !isCorrect && <Close className="h-4 w-4 text-rose-500" />}
                            </div>
                          )
                        })}
                        {whyFor(q, lang) && (
                          <div className="rounded-xl bg-clinic-50/70 p-3 text-[13px] leading-relaxed text-ink-700">
                            <span className="me-2 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clinic-700">{t('quiz.why')}</span>
                            <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{whyFor(q, lang)}</span>
                          </div>
                        )}
                        <NoteField t={t} value={notes[q.n] || ''} onChange={(v) => onNote(q.n, v)} />
                        <div className="pt-1 text-xs text-ink-500">
                          {t('mastery.chapter', { n: q.chapter })} · {chapterTitle(q.chapter)} ·{' '}
                          {answer?.timedOut
                            ? t('review.timeoutTag')
                            : answer?.choice
                            ? t('review.youChose', { x: answer.choice })
                            : t('review.skippedTag')}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <ResultCard summary={summary} t={t} lang={lang} />
        </aside>
      </div>
      <Credit t={t} />
    </div>
  )
}
