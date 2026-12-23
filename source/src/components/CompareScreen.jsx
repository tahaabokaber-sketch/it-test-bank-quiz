import { ArrowRight, Home, Share, Trophy } from './Icons'

export default function CompareScreen({ t, data, best, onPlay, onHome }) {
  const theirs = Math.max(0, Math.min(100, Number(data.p) || 0))
  const yours = best ? best.scorePct : null
  const winning = yours !== null && yours >= theirs

  const setTitle =
    data.m === 'chapter' && data.ch ? t('mastery.chapter', { n: data.ch }) : data.m === 'exam' ? t('exam.title') : t('start.cta')

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <div className="card animate-fade-up relative overflow-hidden p-6 sm:p-8">
        <div className="pattern-cross pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative">
          <span className="chip">
            <Share className="h-3.5 w-3.5" /> {t('compare.badge')}
          </span>
          <h1 className="mt-3 font-display text-2xl font-700 text-clinic-950 sm:text-3xl">{t('compare.title')}</h1>
          <p className="mt-1.5 text-sm text-ink-500">{t('compare.sub', { who: 'PharmaPrep', p: theirs, title: setTitle })}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-clinic-100 bg-white/80 p-5 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500">{t('compare.badge')}</div>
              <div className="mt-1 font-display text-4xl font-700 tabular-nums text-clinic-800">{theirs}%</div>
              <div className="mt-1 text-xs text-ink-500">
                {data.c}/{data.t} · {setTitle}
              </div>
            </div>
            <div className={`rounded-2xl border p-5 text-center ${winning ? 'border-clinic-300 bg-clinic-50' : 'border-clinic-100 bg-white/80'}`}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500">{t('compare.yours')}</div>
              <div className={`mt-1 font-display text-4xl font-700 tabular-nums ${yours === null ? 'text-ink-500' : 'text-clinic-800'}`}>
                {yours === null ? '—' : `${yours}%`}
              </div>
              <div className="mt-1 text-xs text-ink-500">{yours === null ? t('compare.none') : best.title}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={onPlay}>
              <Trophy className="h-4 w-4" /> {t('compare.cta', { p: theirs })}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button type="button" className="btn-ghost" onClick={onHome}>
              <Home className="h-4 w-4" /> {t('compare.home')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
