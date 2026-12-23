const base = 'shrink-0'

export function Cross({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function Capsule({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <rect x="2.4" y="8.2" width="19.2" height="7.6" rx="3.8" transform="rotate(-35 12 12)" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9.1 14.9 14.9 9.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Check({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="m5 12.8 4.2 4.2L19 7.2" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Close({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M6.5 6.5l11 11m0-11-11 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function Clock({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 7.6V12l3.1 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowRight({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M4.8 12h14.4m-5.6-5.6L19.2 12l-5.6 5.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowLeft({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M19.2 12H4.8m5.6-5.6L4.8 12l5.6 5.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Refresh({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M19.2 12a7.2 7.2 0 1 1-2.4-5.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.6 4.4v4.4h-4.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Trophy({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M8 4.5h8v4.2a4 4 0 0 1-8 0V4.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8 5.6H5.2v1.6a3 3 0 0 0 3 3M16 5.6h2.8v1.6a3 3 0 0 1-3 3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M12 12.9v4.2M8.6 19.5h6.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function Book({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M4.5 5.2c2.6-.9 5-.9 7.5.6 2.5-1.5 4.9-1.5 7.5-.6v12.4c-2.6-.9-5-.9-7.5.6-2.5-1.5-4.9-1.5-7.5-.6V5.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 5.8v12.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

export function Play({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M8.4 5.6 18 12l-9.6 6.4V5.6Z" fill="currentColor" />
    </svg>
  )
}

export function Home({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M4.5 10.6 12 4.5l7.5 6.1V19a1.5 1.5 0 0 1-1.5 1.5h-3.6v-5.4H9.6v5.4H6A1.5 1.5 0 0 1 4.5 19v-8.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function Timer({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="12" cy="13.4" r="7.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 9.8v3.8l2.6 1.6M9.4 3.4h5.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function Layers({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="m12 3.6 8.4 4.5-8.4 4.5L3.6 8.1 12 3.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m4.4 12.4 7.6 4.1 7.6-4.1M4.4 16.6l7.6 4.1 7.6-4.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Share({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="17.5" cy="6" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6.5" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8.8 10.7 6.4-3.4M8.8 13.3l6.4 3.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Download({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M12 4.4v10.2m0 0 3.8-3.8M12 14.6l-3.8-3.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.2 17.6v1.2a1.4 1.4 0 0 0 1.4 1.4h10.8a1.4 1.4 0 0 0 1.4-1.4v-1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Printer({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M7 9V4.6h10V9" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M7 17H5.4A1.4 1.4 0 0 1 4 15.6v-5.2A1.4 1.4 0 0 1 5.4 9h13.2A1.4 1.4 0 0 1 20 10.4v5.2a1.4 1.4 0 0 1-1.4 1.4H17" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <rect x="7" y="14" width="10" height="5.4" rx="1" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  )
}

export function Globe({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.8 12h16.4M12 3.8c2.2 2.3 3.4 5.2 3.4 8.2s-1.2 5.9-3.4 8.2c-2.2-2.3-3.4-5.2-3.4-8.2S9.8 6.1 12 3.8Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export function Grid({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      {[4.5, 10, 15.5].map((x) =>
        [4.5, 10, 15.5].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="4.2" height="4.2" rx="1.1" stroke="currentColor" strokeWidth="1.5" />)
      )}
    </svg>
  )
}

export function Graduation({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="m3.2 9.6 8.8-4.2 8.8 4.2-8.8 4.2-8.8-4.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6.8 11.4v4.2c0 1.5 2.3 2.6 5.2 2.6s5.2-1.1 5.2-2.6v-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20.8 9.6v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Link({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l2.6-2.6a3.6 3.6 0 0 0-5.1-5.1l-1.3 1.3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-2.6 2.6a3.6 3.6 0 0 0 5.1 5.1l1.3-1.3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function Search({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.4" stroke="currentColor" strokeWidth="1.9" />
      <path d="m15.8 15.8 3.6 3.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function Pencil({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <path d="M4 20h4l10.4-10.4a2.2 2.2 0 0 0 0-3.1l-.9-.9a2.2 2.2 0 0 0-3.1 0L4 16v4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M13.6 6.4l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Target({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function WhatsApp({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.22-8.25 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.83-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}
