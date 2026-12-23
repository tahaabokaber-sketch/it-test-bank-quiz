import { WhatsApp } from './Icons'

// Taha's own number, as he confirmed it: +20 127 483 9375.
export const WHATSAPP_NUMBER = '201274839375'
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}`

export default function WhatsAppLink({ t, variant = 'footer' }) {
  if (variant === 'header') {
    return (
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('wa.ask')}
        title={t('wa.ask')}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-clinic-200 bg-white/80 px-2.5 text-xs font-semibold text-clinic-800 transition hover:border-clinic-300 hover:bg-white"
      >
        <WhatsApp className="h-4 w-4 text-[#25D366]" />
        <span className="hidden sm:inline">{t('wa.label')}</span>
      </a>
    )
  }

  if (variant === 'button') {
    return (
      <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 !text-xs">
        <WhatsApp className="h-4 w-4 text-[#25D366]" /> {t('wa.ask')}
      </a>
    )
  }

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('wa.ask')}
      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-clinic-700 transition hover:bg-white/70 print:hidden"
    >
      <WhatsApp className="h-4 w-4 text-[#25D366]" /> {t('wa.label')}
    </a>
  )
}
