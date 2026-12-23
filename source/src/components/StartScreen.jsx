import { useState } from 'react'
import { chapters, questions, questionsForChapter, formatTime } from '../lib/data'
import { Capsule, Cross, Clock, Play, Layers, Book, ArrowRight, Refresh, Globe, Timer, Graduation, Printer, Check, Search, Target } from './Icons'
import Credit from './Credit'
import WhatsAppLink from './WhatsAppLink'

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div className="font-display text-2xl font-700 text-clinic-800">{value}</div>
      <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-500">{label}</div>
    </div>
  )
}

function Toggle({ checked, onChange, label, hint, icon }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-clinic-100 bg-white/70 px-4 py-3 text-start transition hover:border-clinic-200 hover:bg-white"
    >
      <span className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-clinic-50 text-clinic-700">{icon}</span>
        <span>
          <span className="block text-sm font-semibold text-ink-900">{label}</span>
          <span className="block text-xs text-ink-500">{hint}</span>
        </span>
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${checked ? 'bg-clinic-500' : 'bg-clinic-100'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${checked ? 'start-[22px]' : 'start-0.5'}`} />
      </span>
    </button>
  )
}

export default function StartScreen({
  t,
  onToggleLang,
  saved,
  history,
  chapterStats,
  dueCount,
  onStart,
  onResume,
  onDiscard,
  onExam,
  onAnswerKey,
  onReviewDue,
  onDrill,
  onWeak,
  onSearch,
  weakCount = 0,
}) {
  const [shuffleQ, setShuffleQ] = useState(false)
  const [timed, setTimed] = useState(false)
  const [seconds, setSeconds] = useState(60)

  const start = (mode, chapter = null) => onStart({ mode, chapter, shuffle: shuffleQ, timed, secondsPerQuestion: seconds })
  const answeredCount = saved ? Object.keys(saved.answers || {}).length : 0

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-7 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-clinic-500 to-clinic-700 text-white shadow-lift">
            <Capsule className="h-6 w-6" />
            <span className="absolute -end-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-clinic-300 text-clinic-900">
              <Cross className="h-3 w-3" />
            </span>
          </div>
          <div>
            <div className="font-display text-lg font-600 leading-tight text-clinic-900">{t('app.name')}</div>
            <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-clinic-600">{t('app.tagline')}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip hidden sm:inline-flex">
            <Book className="h-3.5 w-3.5" /> {t('app.mcqs')}
          </span>
          <span className="chip hidden sm:inline-flex">
            <Layers className="h-3.5 w-3.5" /> {t('app.chapters')}
          </span>
          <WhatsAppLink t={t} variant="header" />
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-clinic-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-clinic-800 transition hover:border-clinic-300 hover:bg-white"
          >
            <Globe className="h-3.5 w-3.5" />
            {t('lang.label')}
          </button>
        </div>
      </header>

      <section className="mt-8 grid items-stretch gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="card relative overflow-hidden p-7 sm:p-9">
          <div className="pattern-cross pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative">
            <span className="chip border-clinic-200 bg-clinic-50/80">
              <span className="h-1.5 w-1.5 rounded-full bg-clinic-500" />
              {t('start.badge')}
            </span>
            <h1 className="mt-4 font-display text-[30px] font-700 leading-[1.15] tracking-tight text-clinic-950 sm:text-[38px]">
              {t('start.title1')}
              <br />
              <span className="bg-gradient-to-r from-clinic-600 to-clinic-400 bg-clip-text text-transparent">{t('start.title2')}</span>
            </h1>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-500">{t('start.desc')}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" className="btn-primary group" onClick={() => start('full')}>
                <Play className="h-4 w-4" />
                {t('start.cta')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </button>
              <span className="text-xs font-medium text-ink-500">{t('start.meta')}</span>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-clinic-100 pt-5">
              <Stat value={questions.length} label={t('stat.questions')} />
              <Stat value={chapters.length} label={t('stat.chapters')} />
              <Stat value="4" label={t('stat.options')} />
            </div>
          </div>
        </div>

        <div className="card flex flex-col gap-5 p-6">
          <div>
            <h2 className="font-display text-base font-600 text-clinic-900">{t('settings.title')}</h2>
            <p className="mt-1 text-xs text-ink-500">{t('settings.sub')}</p>
          </div>
          <div className="space-y-2.5">
            <Toggle checked={shuffleQ} onChange={setShuffleQ} label={t('settings.shuffle')} hint={t('settings.shuffleHint')} icon={<Refresh className="h-4 w-4" />} />
            <Toggle checked={timed} onChange={setTimed} label={t('settings.timed')} hint={t('settings.timedHint')} icon={<Clock className="h-4 w-4" />} />
            {timed && (
              <div className="animate-fade-in flex items-center justify-between rounded-2xl border border-clinic-100 bg-clinic-50/60 px-4 py-2.5">
                <span className="text-xs font-semibold text-clinic-800">{t('settings.seconds')}</span>
                <div className="flex gap-1.5">
                  {[30, 45, 60, 90].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeconds(s)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        seconds === s ? 'bg-clinic-600 text-white shadow-sm' : 'bg-white text-clinic-700 hover:bg-clinic-100'
                      }`}
                    >
                      {s}s
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <ul className="space-y-2.5 rounded-2xl border border-clinic-100 bg-clinic-50/40 p-4">
            {[
              [t('how.1'), t('how.1h')],
              [t('how.2'), t('how.2h')],
              [t('how.3'), t('how.3h')],
            ].map(([title, hint], i) => (
              <li key={title} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[10px] font-bold text-clinic-700 ring-1 ring-clinic-100">{i + 1}</span>
                <span>
                  <span className="block text-xs font-semibold text-clinic-900">{title}</span>
                  <span className="block text-[11px] leading-snug text-ink-500">{hint}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-auto" />
          {saved ? (
            <div className="animate-fade-in rounded-2xl border border-clinic-200 bg-gradient-to-br from-clinic-50 to-white p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-clinic-600">{t('resume.title')}</div>
              <div className="mt-1 text-sm font-semibold text-clinic-900">{saved.title}</div>
              <div className="mt-0.5 text-xs text-ink-500">
                {t('resume.answered', { a: answeredCount, t: saved.ids.length, time: formatTime(saved.elapsedMs || 0) })}
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn-primary flex-1 !px-3 !py-2 !text-xs" onClick={onResume}>
                  {t('resume.resume')}
                </button>
                <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={onDiscard}>
                  {t('resume.discard')}
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-clinic-200 bg-clinic-50/50 p-4 text-xs leading-relaxed text-ink-500">{t('tip')}</div>
          )}
        </div>
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-clinic-800 via-clinic-700 to-clinic-900 p-6 text-white shadow-soft sm:p-7">
          <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex h-full flex-col gap-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-clinic-200">
              <Graduation className="h-4 w-4" /> {t('exam.badge')}
            </div>
            <div>
              <h2 className="font-display text-xl font-600">{t('exam.title')}</h2>
              <p className="mt-1 text-sm text-clinic-100/90">{t('exam.sub')}</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExam}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-clinic-800 shadow-lg transition hover:bg-clinic-50 active:scale-[0.99]"
              >
                <Timer className="h-4 w-4" /> {t('exam.start')}
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-clinic-100/80">
                <Clock className="h-3.5 w-3.5" /> 60:00
              </span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-600 text-clinic-900">{t('mastery.title')}</h2>
              <p className="mt-1 text-xs text-ink-500">{t('mastery.sub')}</p>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {chapterStats.map((c) => {
              const pct = c.total ? Math.round((c.mastered / c.total) * 100) : 0
              return (
                <div key={c.num} className="flex items-center gap-2.5">
                  <span className="w-4 shrink-0 text-center text-[11px] font-bold text-clinic-700">{c.num}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-clinic-50">
                    <div className="h-full rounded-full bg-gradient-to-r from-clinic-400 to-clinic-600 transition-[width] duration-700" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-12 shrink-0 text-end text-[11px] font-semibold tabular-nums text-ink-700">
                    {c.mastered}/{c.total}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4">
            {dueCount > 0 ? (
              <button type="button" onClick={onReviewDue} className="btn-ghost w-full !justify-between !py-2.5 !text-xs">
                <span className="inline-flex items-center gap-2">
                  <Refresh className="h-4 w-4" /> {t('mastery.practise', { n: dueCount })}
                </span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            ) : (
              <p className="rounded-xl bg-clinic-50/60 px-3 py-2 text-[11px] leading-snug text-ink-500">{t('mastery.none')}</p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-600 text-clinic-950">{t('chapters.title')}</h2>
            <p className="mt-1 text-sm text-ink-500">{t('chapters.sub')}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {chapters.map((c, i) => {
            const count = questionsForChapter(c.num).length
            const stat = chapterStats.find((s) => s.num === c.num)
            const last = history.find((h) => h.mode === 'chapter' && h.chapter === c.num)
            const pct = stat && stat.total ? Math.round((stat.mastered / stat.total) * 100) : 0
            return (
              <button
                key={c.num}
                type="button"
                onClick={() => start('chapter', c.num)}
                style={{ animationDelay: `${i * 60}ms` }}
                className="card group animate-fade-up flex min-w-0 items-center gap-4 overflow-hidden p-5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-200 hover:shadow-soft"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-clinic-50 font-display text-lg font-700 text-clinic-700 transition group-hover:bg-clinic-100">
                  {c.num}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink-900">{c.title}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
                    <span>{t('chapters.count', { n: count })}</span>
                    <span className="h-1 w-1 rounded-full bg-clinic-300" />
                    <span>Q{c.range}</span>
                    {last && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-clinic-300" />
                        <span className="font-semibold text-clinic-700">{t('chapters.last', { p: last.scorePct })}</span>
                      </>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-clinic-50">
                      <div className="h-full rounded-full bg-clinic-400 transition-[width] duration-700" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-[10px] font-semibold tabular-nums text-ink-500">{pct}%</span>
                  </div>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-clinic-50 text-clinic-600 transition group-hover:bg-clinic-600 group-hover:text-white">
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-10">
        <div>
          <h2 className="font-display text-xl font-600 text-clinic-950">{t('more.title')}</h2>
          <p className="mt-1 text-sm text-ink-500">{t('more.sub')}</p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={onDrill}
            className="card group flex flex-col items-start gap-2 p-5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-200 hover:shadow-soft"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-clinic-50 text-clinic-700 transition group-hover:bg-clinic-100">
              <Timer className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-ink-900">{t('drill.link')}</span>
            <span className="text-xs leading-snug text-ink-500">{t('drill.sub')}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-clinic-700">
              {t('drill.hint')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </span>
          </button>

          <button
            type="button"
            onClick={onWeak}
            className="card group flex flex-col items-start gap-2 p-5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-200 hover:shadow-soft"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600 transition group-hover:bg-rose-100">
              <Target className="h-5 w-5" />
            </span>
            <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">
              {t('weak.link')}
              {weakCount > 0 && (
                <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">{weakCount}</span>
              )}
            </span>
            <span className="text-xs leading-snug text-ink-500">{t('weak.hint')}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-clinic-700">
              <Printer className="h-3.5 w-3.5" /> {t('weak.print')}
            </span>
          </button>

          <button
            type="button"
            onClick={onSearch}
            className="card group flex flex-col items-start gap-2 p-5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-200 hover:shadow-soft"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-clinic-50 text-clinic-700 transition group-hover:bg-clinic-100">
              <Search className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-ink-900">{t('search.link')}</span>
            <span className="text-xs leading-snug text-ink-500">{t('search.hint')}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-clinic-700">
              {t('search.placeholder')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </span>
          </button>
        </div>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h2 className="font-display text-xl font-600 text-clinic-950">{t('recent.title')}</h2>
          {history.length > 0 ? (
            <div className="card mt-4 divide-y divide-clinic-50 overflow-hidden">
              {history.slice(0, 4).map((h) => (
                <div key={h.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className={`grid h-9 w-9 place-items-center rounded-xl text-xs font-bold ${h.scorePct >= 70 ? 'bg-clinic-50 text-clinic-700' : 'bg-amber-50 text-amber-700'}`}>
                    {h.scorePct}%
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-ink-900">{h.title}</div>
                    <div className="text-xs text-ink-500">{t('recent.line', { c: h.correct, t: h.total, time: formatTime(h.elapsedMs) })}</div>
                  </div>
                  <span className="hidden text-xs text-ink-500 sm:block">{new Date(h.at).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="card mt-4 p-6 text-sm text-ink-500">{t('mastery.none')}</div>
          )}
        </div>

        <div className="card flex flex-col justify-center gap-3 p-6">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-clinic-600">
            <Printer className="h-4 w-4" /> {t('key.title')}
          </div>
          <p className="text-sm text-ink-500">{t('key.sub')}</p>
          <button type="button" onClick={onAnswerKey} className="btn-ghost w-full !justify-between !py-2.5 !text-xs">
            <span className="inline-flex items-center gap-2">
              <Book className="h-4 w-4" /> {t('key.link')}
            </span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
          <div className="flex items-center gap-1.5 text-[11px] text-ink-500">
            <Check className="h-3.5 w-3.5 text-clinic-500" /> {t('how.3h')}
          </div>
        </div>
      </section>

      <footer className="mt-12 flex flex-col items-center gap-1 text-center text-xs text-ink-500">
        <span>{t('footer.1')}</span>
        <span>{t('footer.2')}</span>
      </footer>
      <Credit t={t} />
    </div>
  )
}
