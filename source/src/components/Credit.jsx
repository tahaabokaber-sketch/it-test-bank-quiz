import WhatsAppLink from './WhatsAppLink'

// Credit line and contact link, shown at the bottom of every screen.
export default function Credit({ t }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-3 text-center print:pb-0 print:pt-2">
      <div className="flex flex-col items-center justify-center gap-0.5 sm:flex-row sm:gap-2">
        <span className="text-[11px] font-medium tracking-wide text-ink-500/80 print:text-ink-700" dir="rtl" lang="ar">
          إعداد المهندس طه أبوخبر
        </span>
        <span className="hidden h-3 w-px bg-clinic-200 sm:block print:hidden" aria-hidden="true" />
        {t ? <WhatsAppLink t={t} /> : null}
      </div>
    </div>
  )
}
