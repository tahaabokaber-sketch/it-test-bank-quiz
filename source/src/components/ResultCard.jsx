import { useEffect, useRef, useState } from 'react'
import { formatTime } from '../lib/data'
import { Share, Download, Link as LinkIcon } from './Icons'

export function encodeCompare(summary) {
  const payload = {
    v: 1,
    p: summary.scorePct,
    c: summary.correct,
    t: summary.total,
    m: summary.mode,
    ch: summary.chapter || null,
    at: Date.now(),
  }
  const json = JSON.stringify(payload)
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  return `${location.origin}${location.pathname}#c=${b64}`
}

export function decodeCompare(hash) {
  try {
    const raw = hash.replace(/^#c=/, '')
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(escape(atob(b64)))
    const data = JSON.parse(json)
    if (!data || typeof data.p !== 'number') return null
    return data
  } catch {
    return null
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawCard(canvas, summary, t, lang) {
  const W = 1080
  const H = 1350
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const rtl = lang === 'ar'
  ctx.direction = rtl ? 'rtl' : 'ltr'

  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#f0fdf9')
  bg.addColorStop(0.55, '#e6fbf3')
  bg.addColorStop(1, '#e8f6ff')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  ctx.save()
  ctx.globalAlpha = 0.5
  ctx.strokeStyle = '#99f6e0'
  ctx.lineWidth = 1
  for (let x = 0; x <= W; x += 40) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, H)
    ctx.stroke()
  }
  for (let y = 0; y <= H; y += 40) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }
  ctx.restore()

  // logo
  const markX = rtl ? W - 96 : 96
  ctx.fillStyle = '#0d9488'
  roundRect(ctx, markX - 34, 70, 68, 68, 20)
  ctx.fill()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 9
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(markX, 88)
  ctx.lineTo(markX, 120)
  ctx.moveTo(markX - 16, 104)
  ctx.lineTo(markX + 16, 104)
  ctx.stroke()

  ctx.fillStyle = '#0f766e'
  ctx.font = '600 40px Inter, system-ui, sans-serif'
  ctx.textAlign = rtl ? 'right' : 'left'
  const nameX = rtl ? W - 160 : 160
  ctx.fillText('PharmaPrep', nameX, 104)
  ctx.fillStyle = '#5b6b68'
  ctx.font = '500 22px Inter, system-ui, sans-serif'
  ctx.fillText(t('app.tagline'), nameX, 134)

  // score ring
  const cx = W / 2
  const cy = 470
  const r = 190
  ctx.lineWidth = 40
  ctx.strokeStyle = '#ccfbef'
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.stroke()

  const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r)
  grad.addColorStop(0, '#2dd4bf')
  grad.addColorStop(1, '#0f766e')
  ctx.strokeStyle = grad
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * summary.scorePct) / 100)
  ctx.stroke()

  ctx.fillStyle = '#10201d'
  ctx.textAlign = 'center'
  ctx.font = '700 120px Inter, system-ui, sans-serif'
  ctx.fillText(`${summary.scorePct}%`, cx, cy + 28)
  ctx.fillStyle = '#5b6b68'
  ctx.font = '600 26px Inter, system-ui, sans-serif'
  ctx.fillText(t('result.correct').toLowerCase() === 'correct' ? 'SCORE' : 'النتيجة', cx, cy + 78)

  // headline
  const headline =
    summary.scorePct >= 90 ? t('result.excellent') : summary.scorePct >= 75 ? t('result.strong') : summary.scorePct >= 60 ? t('result.gettingThere') : t('result.keepDrilling')
  ctx.fillStyle = '#134e4a'
  ctx.font = '700 62px Sora, Inter, system-ui, sans-serif'
  ctx.fillText(headline, cx, 760)

  ctx.fillStyle = '#5b6b68'
  ctx.font = '500 30px Inter, system-ui, sans-serif'
  ctx.fillText(t('result.line', { c: summary.correct, t: summary.total, time: formatTime(summary.elapsedMs) }), cx, 815)
  ctx.fillStyle = '#0f766e'
  ctx.font = '600 26px Inter, system-ui, sans-serif'
  ctx.fillText(summary.title, cx, 862)

  // chapter bars
  const bx = 170
  const bw = W - 340
  let y = 940
  summary.byChapter.forEach((ch) => {
    const pct = ch.total ? ch.correct / ch.total : 0
    ctx.textAlign = rtl ? 'right' : 'left'
    ctx.fillStyle = '#31423f'
    ctx.font = '600 26px Inter, system-ui, sans-serif'
    ctx.fillText(`${t('mastery.chapter', { n: ch.num })}`, rtl ? bx + bw : bx, y)
    ctx.textAlign = rtl ? 'left' : 'right'
    ctx.fillStyle = '#0f766e'
    ctx.fillText(`${ch.correct}/${ch.total}`, rtl ? bx : bx + bw, y)

    const barY = y + 18
    ctx.fillStyle = '#d7fbf0'
    roundRect(ctx, bx, barY, bw, 16, 8)
    ctx.fill()
    ctx.fillStyle = '#14b8a6'
    const fillW = Math.max(0, bw * pct)
    if (fillW > 8) {
      roundRect(ctx, rtl ? bx + bw - fillW : bx, barY, fillW, 16, 8)
      ctx.fill()
    }
    y += 74
  })

  // footer
  ctx.textAlign = 'center'
  ctx.fillStyle = '#0f766e'
  ctx.font = '600 26px Inter, system-ui, sans-serif'
  ctx.fillText('Information Technology Test Bank', cx, 1236)
  ctx.fillStyle = '#5b6b68'
  ctx.font = '500 22px Inter, system-ui, sans-serif'
  ctx.fillText(`${new Date().toLocaleDateString()} · tahaabokaber-sketch.github.io/it-test-bank-quiz`, cx, 1276)
}

export default function ResultCard({ summary, t, lang }) {
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const draw = () => canvasRef.current && drawCard(canvasRef.current, summary, t, lang)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw)
    else draw()
  }, [summary, t, lang])

  const toBlob = () =>
    new Promise((resolve) => {
      if (!canvasRef.current) return resolve(null)
      canvasRef.current.toBlob((b) => resolve(b), 'image/png')
    })

  const save = async () => {
    const blob = await toBlob()
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pharmaprep-${summary.scorePct}pct.png`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }

  const share = async () => {
    const blob = await toBlob()
    if (!blob) return
    const file = new File([blob], 'pharmaprep-result.png', { type: 'image/png' })
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'PharmaPrep', text: t('result.cardHint') })
        return
      } catch {
        /* user cancelled */
      }
    }
    save()
  }

  const copyLink = async () => {
    const link = encodeCompare(summary)
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt(t('result.copy'), link)
    }
  }

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-clinic-900">{t('result.card')}</div>
          <div className="text-xs text-ink-500">{t('result.cardHint')}</div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-clinic-100 bg-clinic-50/40">
        <canvas ref={canvasRef} className="block h-auto w-full" aria-label="Result card preview" />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={share} className="btn-primary !py-2.5 !text-xs">
          <Share className="h-4 w-4" /> {t('result.card')}
        </button>
        <button type="button" onClick={save} className="btn-ghost !py-2.5 !text-xs">
          <Download className="h-4 w-4" /> PNG
        </button>
        <button type="button" onClick={copyLink} className="btn-ghost !py-2.5 !text-xs sm:col-span-2">
          <LinkIcon className="h-4 w-4" /> {copied ? t('result.copied') : t('result.copy')}
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-snug text-ink-500">{t('result.compareHint')}</p>
    </div>
  )
}
