import { useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import {
  ANNOUNCEMENT_THEMES,
  INITIAL_ANNOUNCEMENTS,
  activeSlides,
  formatCountdown,
  secondsUntilClock,
  type AnnouncementSlide,
  type AnnouncementState,
} from '../lib/announcements'
import { downloadText } from '../lib/download'
import { downloadBlob } from '../lib/images'
import { downloadBytes } from '../lib/pdfTools'
import { buildLyricsPptx } from '../lib/pptx'
import { usePersistentState } from '../lib/storage'

export function AnnouncementLoop() {
  const tool = toolBySlug('announcement-loop')!
  const [state, setState] = usePersistentState<AnnouncementState>(
    'freeministrykit:announcement-loop',
    INITIAL_ANNOUNCEMENTS,
  )
  const slides = useMemo(() => activeSlides(state.slides), [state.slides])
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState<'loop' | 'countdown'>('loop')
  const [presenting, setPresenting] = useState(false)
  const [remaining, setRemaining] = useState(0)
  const [qr, setQr] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const current = slides[Math.min(index, Math.max(slides.length - 1, 0))]
  const theme = ANNOUNCEMENT_THEMES[state.theme]

  useEffect(() => {
    if (!current?.qrUrl) {
      setQr('')
      return
    }
    void QRCode.toDataURL(current.qrUrl, { width: 240, margin: 1 }).then(setQr)
  }, [current?.qrUrl])

  useEffect(() => {
    if (mode !== 'loop' || !presenting || slides.length < 2) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), state.durationSec * 1000)
    return () => window.clearInterval(timer)
  }, [mode, presenting, slides.length, state.durationSec])

  useEffect(() => {
    if (mode !== 'countdown') return
    const start =
      state.countdownMode === 'clock' ? secondsUntilClock(state.countdownClock) : state.countdownMinutes * 60
    setRemaining(start)
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [mode, state.countdownClock, state.countdownMinutes, state.countdownMode, presenting])

  useEffect(() => {
    if (!presenting) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setPresenting(false)
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % Math.max(slides.length, 1))
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + slides.length) % Math.max(slides.length, 1))
      if (event.key === 'c') setMode((value) => (value === 'loop' ? 'countdown' : 'loop'))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [presenting, slides.length])

  function updateSlide(id: string, patch: Partial<AnnouncementSlide>) {
    setState({ ...state, slides: state.slides.map((slide) => (slide.id === id ? { ...slide, ...patch } : slide)) })
  }

  async function downloadPng() {
    const canvas = canvasRef.current
    if (!canvas || !current) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = 1920
    canvas.height = 1080
    ctx.fillStyle = theme.background
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = theme.color
    ctx.font = 'bold 72px Georgia'
    ctx.fillText(current.title, 120, 220)
    ctx.font = '36px Georgia'
    wrapCanvas(ctx, current.details, 120, 320, 1400, 48)
    if (current.eventDate) ctx.fillText(current.eventDate, 120, 900)
    if (qr) {
      const image = new Image()
      image.src = qr
      await image.decode()
      ctx.drawImage(image, 1560, 740, 240, 240)
    }
    canvas.toBlob((blob) => {
      if (blob) downloadBlob('freeministrykit-announcement.png', blob)
    })
  }

  const stage = (
    <div className="present-stage" style={{ background: theme.background, color: theme.color }}>
      {mode === 'countdown' ? (
        <div>
          <p>{state.countdownHeader}</p>
          <p style={{ fontSize: '3rem' }}>{formatCountdown(remaining)}</p>
          <p>{state.countdownFooter}</p>
        </div>
      ) : current ? (
        <div>
          <h2>{current.title}</h2>
          <p>{current.details}</p>
          {current.eventDate ? <p>{current.eventDate}</p> : null}
          {current.imageDataUrl ? <img src={current.imageDataUrl} alt="" style={{ maxWidth: '40%', marginTop: '1rem' }} /> : null}
          {qr ? <img src={qr} alt="QR code" width={140} height={140} /> : null}
        </div>
      ) : (
        <p>No active slides.</p>
      )}
    </div>
  )

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack no-print">
          {state.slides.map((slide) => (
            <div key={slide.id} className="stack">
              <label>
                Title
                <input value={slide.title} onChange={(event) => updateSlide(slide.id, { title: event.target.value })} />
              </label>
              <label>
                Details
                <textarea
                  rows={3}
                  value={slide.details}
                  onChange={(event) => updateSlide(slide.id, { details: event.target.value })}
                />
              </label>
              <label>
                Event date
                <input
                  type="date"
                  value={slide.eventDate}
                  onChange={(event) => updateSlide(slide.id, { eventDate: event.target.value })}
                />
              </label>
              <label>
                Hide after
                <input
                  type="date"
                  value={slide.expires}
                  onChange={(event) => updateSlide(slide.id, { expires: event.target.value })}
                />
              </label>
              <label>
                QR code URL
                <input value={slide.qrUrl} onChange={(event) => updateSlide(slide.id, { qrUrl: event.target.value })} />
              </label>
              <label className="btn file-pick">
                Upload image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => updateSlide(slide.id, { imageDataUrl: String(reader.result || '') })
                    reader.readAsDataURL(file)
                  }}
                />
              </label>
            </div>
          ))}
          <button
            type="button"
            className="btn"
            onClick={() =>
              setState({
                ...state,
                slides: [
                  ...state.slides,
                  {
                    id: crypto.randomUUID(),
                    title: 'New announcement',
                    details: '',
                    eventDate: '',
                    expires: '',
                    qrUrl: '',
                    imageDataUrl: '',
                  },
                ],
              })
            }
          >
            Add slide
          </button>
          <label>
            Slide duration (seconds)
            <input
              type="number"
              min={3}
              max={60}
              value={state.durationSec}
              onChange={(event) => setState({ ...state, durationSec: Number(event.target.value) || 8 })}
            />
          </label>
          <div className="chip-row">
            {(['dark', 'light', 'warm'] as const).map((themeId) => (
              <button
                key={themeId}
                type="button"
                className={state.theme === themeId ? 'chip active' : 'chip'}
                onClick={() => setState({ ...state, theme: themeId })}
              >
                {themeId}
              </button>
            ))}
          </div>
          <label>
            Countdown clock time
            <input
              type="time"
              value={state.countdownClock}
              onChange={(event) => setState({ ...state, countdownClock: event.target.value, countdownMode: 'clock' })}
            />
          </label>
          <label>
            Or countdown minutes
            <input
              type="number"
              min={1}
              value={state.countdownMinutes}
              onChange={(event) =>
                setState({ ...state, countdownMinutes: Number(event.target.value) || 10, countdownMode: 'minutes' })
              }
            />
          </label>
          <label>
            Countdown header
            <input
              value={state.countdownHeader}
              onChange={(event) => setState({ ...state, countdownHeader: event.target.value })}
            />
          </label>
          <label>
            Countdown footer
            <input
              value={state.countdownFooter}
              onChange={(event) => setState({ ...state, countdownFooter: event.target.value })}
            />
          </label>
          <div className="inline-actions">
            <button type="button" className="btn primary" onClick={() => setPresenting(true)}>
              Full-Screen Display
            </button>
            <button type="button" className="btn" onClick={() => setMode(mode === 'loop' ? 'countdown' : 'loop')}>
              {mode === 'loop' ? 'Show countdown' : 'Show announcements'}
            </button>
            <button type="button" className="btn" onClick={() => void downloadPng()}>
              Download slide PNG
            </button>
            <button
              type="button"
              className="btn"
              onClick={() =>
                downloadBytes(
                  'freeministrykit-announcements.pptx',
                  buildLyricsPptx(
                    slides.map((slide) => ({
                      song: slide.title,
                      label: slide.eventDate || 'Announcement',
                      lines: [slide.details],
                    })),
                    { background: state.theme, fontSize: 32, align: 'center' },
                  ),
                  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                )
              }
            >
              Export PowerPoint
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() =>
                downloadText('freeministrykit-announcement-backup.json', JSON.stringify(state, null, 2), 'application/json')
              }
            >
              Export JSON backup
            </button>
            <button type="button" className="btn ghost" onClick={() => fileRef.current?.click()}>
              Import JSON backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file) return
                void file.text().then((text) => setState(JSON.parse(text) as AnnouncementState))
              }}
            />
          </div>
        </section>
        <aside>
          {stage}
          <canvas ref={canvasRef} hidden />
        </aside>
      </div>
      {presenting ? (
        <div className="present-overlay" role="dialog" aria-label="Announcement display">
          {stage}
          <div className="present-bar">
            <span>Arrow keys change slides · C toggles countdown · Esc exits</span>
            <button type="button" className="btn" onClick={() => setPresenting(false)}>
              Exit
            </button>
          </div>
        </div>
      ) : null}
    </ToolChrome>
  )
}

function wrapCanvas(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(/\s+/)
  let line = ''
  let top = y
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > maxWidth) {
      ctx.fillText(line, x, top)
      line = word
      top += lineHeight
    } else line = next
  }
  if (line) ctx.fillText(line, x, top)
}
