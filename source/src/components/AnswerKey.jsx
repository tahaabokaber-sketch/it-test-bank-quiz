import { chapters, questions, whyFor } from '../lib/data'
import RichText from './RichText'
import { ArrowLeft, Printer } from './Icons'
import Credit from './Credit'

export default function AnswerKey({ t, lang = 'en', onBack }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 print:max-w-none print:px-0 print:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button type="button" onClick={onBack} className="btn-ghost !px-4 !py-2.5 !text-xs">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('key.back')}
        </button>
        <button type="button" onClick={() => window.print()} className="btn-primary !px-5 !py-2.5 !text-xs">
          <Printer className="h-4 w-4" /> {t('key.print')}
        </button>
      </div>

      <header className="mt-5 print:mt-0">
        <h1 className="font-display text-2xl font-700 text-clinic-950">{t('key.title')}</h1>
        <p className="mt-1 text-sm text-ink-500">{t('key.sub')}</p>
      </header>

      <div className="mt-6 space-y-8">
        {chapters.map((c) => (
          <section key={c.num} className="print:break-inside-avoid">
            <h2 className="border-b border-clinic-100 pb-2 font-display text-base font-600 text-clinic-900">
              {t('mastery.chapter', { n: c.num })} · {c.title}
            </h2>
            <ol className="mt-3 space-y-3">
              {questions
                .filter((q) => q.chapter === c.num)
                .map((q) => {
                  const correct = q.options.find((o) => o.correct)
                  return (
                    <li key={q.n} className="break-inside-avoid rounded-xl border border-clinic-100 p-3 print:border-0 print:p-0 print:pb-2">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-clinic-50 text-[11px] font-bold text-clinic-700 print:bg-transparent">
                          {q.n}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-snug text-ink-900" dir="ltr">
                            <RichText text={q.text} />
                          </p>
                          <p className="mt-1 text-sm text-clinic-800">
                            <span className="font-semibold">
                              {t('key.answer')}: {correct?.key})
                            </span>{' '}
                            <span dir="ltr">
                              <RichText text={correct?.text || ''} />
                            </span>
                          </p>
                          {whyFor(q, lang) && (
                            <p className="mt-1 text-xs leading-relaxed text-ink-500" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                              {whyFor(q, lang)}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
            </ol>
          </section>
        ))}
      </div>

      <footer className="mt-10 border-t border-clinic-100 pt-4 text-center text-xs text-ink-500">
        PharmaPrep · Information Technology Test Bank · 100 MCQs
      </footer>
      <Credit t={t} />
    </div>
  )
}
