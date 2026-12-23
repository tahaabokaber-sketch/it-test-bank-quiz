import { byNumber, chapterTitle, whyFor } from '../lib/data'
import RichText from './RichText'
import NoteField from './NoteField'
import { ArrowLeft, Check, Play } from './Icons'
import Credit from './Credit'

export default function QuestionDetail({ t, lang, questionId, mastery, notes, onNote, onBack, onPractise }) {
  const q = byNumber.get(questionId)
  if (!q) return null
  const entry = mastery[q.n] || null

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-ghost !px-4 !py-2.5 !text-xs">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('detail.back')}
        </button>
        <button type="button" onClick={() => onPractise([q.n])} className="btn-primary !px-5 !py-2.5 !text-xs">
          <Play className="h-4 w-4" /> {t('detail.practise')}
        </button>
      </div>

      <div className="card mt-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-clinic-600 font-display text-xs font-700 text-white">{q.n}</span>
          <span className="chip">{t('mastery.chapter', { n: q.chapter })}</span>
          <span className="hidden text-xs font-medium text-ink-500 sm:inline" dir="ltr">
            {chapterTitle(q.chapter)}
          </span>
        </div>

        <h1 className="mt-4 font-display text-[19px] font-600 leading-relaxed text-ink-900 sm:text-[21px]" dir="ltr">
          <RichText text={q.text} />
        </h1>

        <div className="mt-5 space-y-2.5">
          {q.options.map((o) => (
            <div
              key={o.key}
              className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3 ${
                o.correct ? 'border-clinic-400 bg-clinic-50/80' : 'border-clinic-100 bg-white'
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold ${o.correct ? 'bg-clinic-600 text-white' : 'bg-clinic-50 text-clinic-700'}`}>
                {o.key}
              </span>
              <span className="flex-1 text-[15px] leading-snug text-ink-900" dir="ltr">
                <RichText text={o.text} />
              </span>
              {o.correct && <Check className="h-4 w-4 text-clinic-600" />}
            </div>
          ))}
        </div>

        {whyFor(q, lang) && (
          <div className="mt-5 rounded-xl bg-clinic-50/70 p-4 text-[13px] leading-relaxed text-ink-700">
            <span className="me-2 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clinic-700">{t('quiz.why')}</span>
            <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{whyFor(q, lang)}</span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
          <span>
            {t('key.answer')}: {q.options.find((o) => o.correct)?.key})
          </span>
          <span className="h-1 w-1 rounded-full bg-clinic-300" />
          <span>{entry ? t('detail.stats', { right: entry.right || 0, wrong: entry.wrong || 0 }) : t('detail.notAnswered')}</span>
        </div>

        <NoteField t={t} value={notes[q.n] || ''} onChange={(v) => onNote(q.n, v)} rows={3} />
      </div>
      <Credit t={t} />
    </div>
  )
}
