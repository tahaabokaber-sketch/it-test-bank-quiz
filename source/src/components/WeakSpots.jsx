import { byNumber, chapterTitle, whyFor } from '../lib/data'
import { weakSpots } from '../lib/storage'
import RichText from './RichText'
import NoteField from './NoteField'
import { ArrowLeft, ArrowRight, Printer } from './Icons'
import Credit from './Credit'

export default function WeakSpots({ t, lang, mastery, notes, onNote, onBack, onPractise }) {
  const rows = weakSpots(mastery, 25)
    .map((r) => ({ ...r, q: byNumber.get(r.n) }))
    .filter((r) => r.q)

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6 print:max-w-none print:px-0 print:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button type="button" onClick={onBack} className="btn-ghost !px-4 !py-2.5 !text-xs">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('nav.back')}
        </button>
        <div className="flex gap-2">
          {rows.length > 0 && (
            <button type="button" onClick={() => onPractise(rows.map((r) => r.n))} className="btn-ghost !px-4 !py-2.5 !text-xs">
              <ArrowRight className="h-4 w-4 rtl:rotate-180" /> {t('weak.practise', { n: rows.length })}
            </button>
          )}
          <button type="button" onClick={() => window.print()} className="btn-primary !px-5 !py-2.5 !text-xs">
            <Printer className="h-4 w-4" /> {t('weak.print')}
          </button>
        </div>
      </div>

      <header className="mt-5 print:mt-0">
        <h1 className="font-display text-2xl font-700 text-clinic-950">{t('weak.title')}</h1>
        <p className="mt-1 text-sm text-ink-500">{t('weak.sub')}</p>
        {rows.length > 0 && (
          <p className="mt-2 text-xs font-semibold text-clinic-700">
            {rows.length === 1 ? t('weak.countOne') : t('weak.count', { n: rows.length })} · {t('weak.order')}
          </p>
        )}
      </header>

      {rows.length === 0 ? (
        <div className="card mt-6 p-8 text-center text-sm text-ink-500 print:hidden">{t('weak.empty')}</div>
      ) : (
        <ol className="mt-6 space-y-4">
          {rows.map(({ q, wrong }) => {
            const correct = q.options.find((o) => o.correct)
            return (
              <li key={q.n} className="card break-inside-avoid p-4 print:border-0 print:p-0 print:pb-4">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-rose-500 text-[11px] font-bold text-white print:bg-transparent print:text-ink-900 print:ring-1 print:ring-ink-300">
                    {q.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-ink-500">
                      <span className="chip !px-2 !py-0.5 !text-[10px]">{t('mastery.chapter', { n: q.chapter })}</span>
                      <span className="hidden sm:inline" dir="ltr">
                        {chapterTitle(q.chapter)}
                      </span>
                      <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 print:bg-transparent print:text-ink-700">
                        {wrong > 1 ? t('weak.missed', { n: wrong }) : t('weak.missedOne')}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium leading-snug text-ink-900" dir="ltr">
                      <RichText text={q.text} />
                    </p>

                    <ul className="mt-2 space-y-1">
                      {q.options.map((o) => (
                        <li
                          key={o.key}
                          className={`flex items-start gap-2 rounded-lg px-2 py-1 text-[13px] leading-snug ${
                            o.correct ? 'bg-clinic-50 font-medium text-clinic-900' : 'text-ink-700'
                          } print:bg-transparent`}
                        >
                          <span className={`mt-0.5 text-[11px] font-bold ${o.correct ? 'text-clinic-700' : 'text-ink-500'}`}>{o.key})</span>
                          <span className="min-w-0 flex-1" dir="ltr">
                            <RichText text={o.text} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    {whyFor(q, lang) && (
                      <div className="mt-2 rounded-xl bg-clinic-50/70 p-3 text-[13px] leading-relaxed text-ink-700 print:bg-transparent print:p-0">
                        <span className="me-2 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clinic-700 print:hidden">
                          {t('quiz.why')}
                        </span>
                        <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{whyFor(q, lang)}</span>
                      </div>
                    )}

                    <div className="mt-2 rounded-xl border border-dashed border-clinic-200 p-2.5 print:border-0 print:p-0">
                      {notes[q.n] ? (
                        <>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-clinic-700 print:hidden">{t('weak.note')}</div>
                          <p className="text-[13px] leading-relaxed text-ink-900">{notes[q.n]}</p>
                        </>
                      ) : (
                        <div className="text-[11px] text-ink-500 print:hidden">{t('weak.noNote')}</div>
                      )}
                      <div className="print:hidden">
                        <NoteField t={t} value={notes[q.n] || ''} onChange={(v) => onNote(q.n, v)} />
                      </div>
                    </div>

                    <div className="mt-1.5 hidden text-[10px] text-ink-500 print:block">
                      {t('key.answer')}: {correct?.key})
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      <footer className="mt-10 hidden border-t border-clinic-100 pt-3 text-center text-[11px] text-ink-500 print:block">
        PharmaPrep · {t('weak.title')} · {new Date().toLocaleDateString()}
      </footer>
      <Credit t={t} />
    </div>
  )
}
