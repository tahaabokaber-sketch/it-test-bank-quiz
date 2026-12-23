import { useEffect, useState } from 'react'
import { Pencil } from './Icons'

export default function NoteField({ t, value, onChange, rows = 2 }) {
  const [text, setText] = useState(value || '')

  useEffect(() => {
    setText(value || '')
  }, [value])

  const update = (next) => {
    setText(next)
    onChange(next)
  }

  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-clinic-700">
        <Pencil className="h-3.5 w-3.5" /> {t('note.label')}
      </div>
      <textarea
        value={text}
        onChange={(e) => update(e.target.value)}
        rows={rows}
        placeholder={t('note.placeholder')}
        className="mt-1.5 w-full resize-y rounded-xl border border-clinic-100 bg-white px-3 py-2 text-[13px] leading-relaxed text-ink-900 outline-none transition placeholder:text-ink-500/60 focus:border-clinic-400 focus:ring-2 focus:ring-clinic-100 print:border-0 print:px-0 print:text-ink-900"
      />
      <div className="mt-1 flex items-center justify-between text-[10px] text-ink-500 print:hidden">
        <span>{t('note.saved')}</span>
        {text ? (
          <button type="button" onClick={() => update('')} className="font-semibold text-clinic-700 hover:underline">
            {t('note.clear')}
          </button>
        ) : null}
      </div>
    </div>
  )
}
