import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { renderPdfPages } from '../lib/pdfPreview'
import { downloadBytes, fileToBytes, stampPdfPage } from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const isPdf = (file: File) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

export function SignPdf() {
  const tool = toolBySlug('sign-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isPdf, []))
  const file = files[0]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [pages, setPages] = useState<string[]>([])
  const [pageIndex, setPageIndex] = useState(0)
  const [mode, setMode] = useState<'draw' | 'type' | 'stamp'>('draw')
  const [typed, setTyped] = useState('Pastor Lee')
  const [stamp, setStamp] = useState('Approved')
  const [includeDate, setIncludeDate] = useState(true)
  const [place, setPlace] = useState({ x: 0.55, y: 0.78 })
  const drawing = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = 520
    canvas.height = 160
    const context = canvas.getContext('2d')
    if (!context) return
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.strokeStyle = '#1a1f2b'
    context.lineWidth = 2.4
    context.lineCap = 'round'
  }, [mode])

  useEffect(() => {
    if (!file) {
      setPages([])
      return
    }
    void fileToBytes(file)
      .then((bytes) => renderPdfPages(bytes, 1))
      .then((previews) => {
        setPages(previews.map((page) => page.dataUrl))
        setPageIndex(0)
      })
  }, [file])

  function pointer(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  function renderSignature(): Uint8Array | null {
    const canvas = document.createElement('canvas')
    canvas.width = 520
    canvas.height = 160
    const context = canvas.getContext('2d')
    if (!context) return null
    context.clearRect(0, 0, canvas.width, canvas.height)
    if (mode === 'draw' && canvasRef.current) {
      context.drawImage(canvasRef.current, 0, 0)
    } else if (mode === 'type') {
      context.fillStyle = '#1a1f2b'
      context.font = '64px "Fraunces", Georgia, serif'
      context.fillText(typed, 16, 100)
    } else {
      context.strokeStyle = '#8a3d32'
      context.lineWidth = 4
      context.strokeRect(12, 28, 300, 90)
      context.fillStyle = '#8a3d32'
      context.font = '36px "Source Sans 3", sans-serif'
      context.fillText(stamp, 36, 86)
    }
    if (includeDate) {
      context.fillStyle = '#1a1f2b'
      context.font = '22px "Source Sans 3", sans-serif'
      context.fillText(new Date().toLocaleDateString(), 16, 148)
    }
    const data = canvas.toDataURL('image/png').split(',')[1]
    const binary = atob(data)
    const bytes = new Uint8Array(binary.length)
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
    return bytes
  }

  async function download() {
    if (!file) return
    const png = renderSignature()
    if (!png) return
    const bytes = await stampPdfPage(await fileToBytes(file), {
      pageIndex,
      pngBytes: png,
      xRatio: place.x,
      yRatio: place.y,
      widthRatio: 0.32,
    })
    downloadBytes('freeministrykit-signed.pdf', bytes, 'application/pdf')
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="application/pdf"
        label="Drop a PDF"
        hint="Sign permission slips, waivers, or expense forms on this device."
        onFiles={(incoming) => setFiles(incoming.filter(isPdf).slice(0, 1))}
      />
      {file ? (
        <div className="tool-layout">
          <section className="card stack">
            <div className="chip-row">
              <button type="button" className={mode === 'draw' ? 'chip active' : 'chip'} onClick={() => setMode('draw')}>
                Draw
              </button>
              <button type="button" className={mode === 'type' ? 'chip active' : 'chip'} onClick={() => setMode('type')}>
                Type
              </button>
              <button type="button" className={mode === 'stamp' ? 'chip active' : 'chip'} onClick={() => setMode('stamp')}>
                Stamp
              </button>
            </div>
            {mode === 'draw' ? (
              <canvas
                ref={canvasRef}
                className="sign-pad"
                onPointerDown={(event) => {
                  drawing.current = true
                  const context = canvasRef.current?.getContext('2d')
                  const point = pointer(event)
                  context?.beginPath()
                  context?.moveTo(point.x, point.y)
                }}
                onPointerMove={(event) => {
                  if (!drawing.current) return
                  const context = canvasRef.current?.getContext('2d')
                  const point = pointer(event)
                  context?.lineTo(point.x, point.y)
                  context?.stroke()
                }}
                onPointerUp={() => {
                  drawing.current = false
                }}
              />
            ) : null}
            {mode === 'type' ? (
              <label>
                Signature name
                <input value={typed} onChange={(event) => setTyped(event.target.value)} />
              </label>
            ) : null}
            {mode === 'stamp' ? (
              <label>
                Stamp text
                <input value={stamp} onChange={(event) => setStamp(event.target.value)} />
              </label>
            ) : null}
            <label className="check">
              <input
                type="checkbox"
                checked={includeDate}
                onChange={(event) => setIncludeDate(event.target.checked)}
              />
              Add today’s date
            </label>
            <label>
              Page
              <select value={pageIndex} onChange={(event) => setPageIndex(Number(event.target.value))}>
                {pages.map((_, index) => (
                  <option key={index} value={index}>
                    Page {index + 1}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className="btn primary" onClick={() => void download()}>
              Download signed PDF
            </button>
          </section>
          <section className="card">
            <p className="muted">Click the page to place the signature.</p>
            {pages[pageIndex] ? (
              <button
                type="button"
                className="sign-preview"
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect()
                  setPlace({
                    x: (event.clientX - rect.left) / rect.width,
                    y: (event.clientY - rect.top) / rect.height,
                  })
                }}
              >
                <img src={pages[pageIndex]} alt={`Page ${pageIndex + 1}`} />
                <span className="sign-marker" style={{ left: `${place.x * 100}%`, top: `${place.y * 100}%` }} />
              </button>
            ) : null}
          </section>
        </div>
      ) : null}
    </ToolChrome>
  )
}
