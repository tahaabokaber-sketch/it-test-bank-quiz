import { useEffect, useMemo, useRef, useState } from 'react'
import { chapterTitle, searchBank } from '../lib/data'
import { ArrowLeft, ArrowRight, Search } from './Icons'
import Credit from './Credit'

export default function SearchScreen({ t, onBack, onOpen, onPractise }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const results = useMemo(() => searchBank(query, 40), [query])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-ghost !px-4 !py-2.5 !text-xs">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('nav.back')}
        </button>
        {results.length > 0 && (
          <button type="button" onClick={() => onPractise(results.map((r) => r.q.n))} className="btn-ghost !px-4 !py-2.5 !text-xs">
            <ArrowRight className="h-4 w-4 rtl:rotate-180" /> {t('search.practise', { n: results.length })}
          </button>
        )}
      </div>

      <header className="mt-5">
        <h1 className="font-display text-2xl font-700 text-clinic-950">{t('search.title')}</h1>
        <p className="mt-1 text-sm text-ink-500">{t('search.sub')}</p>
      </header>

      <div className="card mt-5 flex items-center gap-3 p-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-clinic-50 text-clinic-700">
          <Search className="h-4 w-4" />
        </span>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search.placeholder')}
          className="min-w-0 flex-1 bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500/70"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} className="rounded-lg px-2 py-1 text-[11px] font-semibold text-clinic-700 hover:bg-clinic-50">
            {t('note.clear')}
          </button>
        )}
      </div>

      {!query.trim() ? (
        <div className="card mt-4 p-8 text-center text-sm text-ink-500">{t('search.prompt')}</div>
      ) : results.length === 0 ? (
        <div className="card mt-4 p-8 text-center text-sm text-ink-500">{t('search.none')}</div>
      ) : (
        <>
          <div className="mt-4 text-xs font-semibold text-clinic-700">{t('search.results', { n: results.length })}</div>
          <div className="mt-2 space-y-2.5">
            {results.map(({ q, kind, text }) => (
              <button
                key={q.n}
                type="button"
                onClick={() => onOpen(q.n)}
                className="card group flex w-full items-start gap-3 p-4 text-start transition hover:-translate-y-0.5 hover:border-clinic-200 hover:shadow-soft"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-clinic-600 text-[11px] font-bold text-white">{q.n}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-snug text-ink-900" dir="ltr">
                    {q.text.replace(/[~^]/g, '')}
                  </span>
                  <span className="mt-1 block text-[12px] leading-relaxed text-ink-500" dir={/[آ-ي]/.test(text) ? 'rtl' : 'ltr'}>
                    {text}
                  </span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-semibold uppercase tracking-wider text-clinic-600">
                    <span>{t('mastery.chapter', { n: q.chapter })}</span>
                    <span className="h-1 w-1 rounded-full bg-clinic-300" />
                    <span dir="ltr">{chapterTitle(q.chapter)}</span>
                    <span className="h-1 w-1 rounded-full bg-clinic-300" />
                    <span>{kind === 'option' ? t('stat.options') : kind === 'explanation' ? t('detail.explanation') : t('detail.title', { n: q.n })}</span>
                  </span>
                </span>
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-clinic-50 text-clinic-600 transition group-hover:bg-clinic-600 group-hover:text-white">
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      <Credit t={t} />
    </div>
  )
}
