import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBlob } from '../lib/images'
import { cardsToLetterPdf, downloadBytes } from '../lib/pdfTools'
import { usePersistentState } from '../lib/storage'

interface CardState {
  church: string
  times: string
  location: string
  website: string
  message: string
}

const INITIAL: CardState = {
  church: 'Grace Community Church',
  times: 'Sundays 9:00 & 10:45 AM',
  location: '120 Chapel Street',
  website: 'https://example.church',
  message: 'You are welcome here.',
}

export function ConnectCard() {
  const tool = toolBySlug('connect-card')!
  const [state, setState] = usePersistentState('freeministrykit:connect-card', INITIAL)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    void drawCard(canvas, state).catch(() => undefined)
  }, [state])

  async function downloadPng() {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      if (blob) downloadBlob('freeministrykit-connect-card.png', blob)
    })
  }

  async function downloadSheet() {
    const canvas = canvasRef.current
    if (!canvas) return
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
    if (!blob) return
    const pdf = await cardsToLetterPdf(new Uint8Array(await blob.arrayBuffer()))
    downloadBytes('freeministrykit-connect-cards.pdf', pdf, 'application/pdf')
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack">
          <label>
            Church name
            <input value={state.church} onChange={(event) => setState({ ...state, church: event.target.value })} />
          </label>
          <label>
            Service times
            <input value={state.times} onChange={(event) => setState({ ...state, times: event.target.value })} />
          </label>
          <label>
            Location
            <input value={state.location} onChange={(event) => setState({ ...state, location: event.target.value })} />
          </label>
          <label>
            Website
            <input value={state.website} onChange={(event) => setState({ ...state, website: event.target.value })} />
          </label>
          <label>
            Message
            <input value={state.message} onChange={(event) => setState({ ...state, message: event.target.value })} />
          </label>
          <div className="inline-actions">
            <button type="button" className="btn primary" onClick={() => void downloadPng()}>
              Download PNG
            </button>
            <button type="button" className="btn ghost" onClick={() => void downloadSheet()}>
              Download 10-up Letter PDF
            </button>
          </div>
        </section>
        <section className="card preview-card">
          <canvas ref={canvasRef} className="connect-canvas" />
        </section>
      </div>
    </ToolChrome>
  )
}

async function drawCard(canvas: HTMLCanvasElement, state: CardState) {
  canvas.width = 1050
  canvas.height = 600
  const context = canvas.getContext('2d')
  if (!context) return
  context.fillStyle = '#f7f4ee'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = '#1a1f2b'
  context.fillRect(0, 0, 18, canvas.height)
  context.font = '600 54px Fraunces, Georgia, serif'
  context.fillText(state.church, 56, 120)
  context.font = '28px "Source Sans 3", sans-serif'
  context.fillStyle = '#5c564c'
  context.fillText(state.message, 56, 180)
  context.fillStyle = '#1a1f2b'
  context.font = '30px "Source Sans 3", sans-serif'
  context.fillText(state.times, 56, 280)
  context.fillText(state.location, 56, 330)
  context.fillText(state.website.replace(/^https?:\/\//, ''), 56, 380)
  if (state.website) {
    const qr = await QRCode.toDataURL(state.website, { width: 220, margin: 0 })
    const image = document.createElement('img')
    image.src = qr
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = () => reject(new Error('Could not draw QR code'))
    })
    context.drawImage(image, 780, 300, 200, 200)
  }
}
