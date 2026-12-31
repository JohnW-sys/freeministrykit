import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { compressPdfBytes } from '../lib/pdfPreview'
import { downloadBytes, fileToBytes, formatBytes } from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const isPdf = (file: File) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

export function CompressPdf() {
  const tool = toolBySlug('compress-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isPdf, []))
  const file = files[0]
  const [quality, setQuality] = useState(0.62)
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function compress() {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const output = await compressPdfBytes(await fileToBytes(file), quality)
      setResult(output.bytes)
    } catch {
      setError('Could not compress that PDF.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="application/pdf"
        label="Drop a PDF"
        hint="Re-render pages locally so a bulletin can fit an email attachment."
        onFiles={(incoming) => {
          setFiles(incoming.filter(isPdf).slice(0, 1))
          setResult(null)
        }}
      />
      {file ? (
        <section className="card stack">
          <p>
            Original: <strong>{formatBytes(file.size)}</strong>
          </p>
          <p className="muted">
            Pages are rebuilt as images. Photo-heavy bulletins usually shrink; small text-only PDFs can grow.
          </p>
          <label>
            Quality {Math.round(quality * 100)}%
            <input
              type="range"
              min={0.35}
              max={0.9}
              step={0.01}
              value={quality}
              onChange={(event) => setQuality(Number(event.target.value))}
            />
          </label>
          <button type="button" className="btn primary" onClick={() => void compress()} disabled={busy}>
            {busy ? 'Compressing…' : 'Compress PDF'}
          </button>
          {result ? (
            <>
              <p>
                Compressed: <strong>{formatBytes(result.byteLength)}</strong>
              </p>
              <button
                type="button"
                className="btn ghost"
                onClick={() => downloadBytes('freeministrykit-compressed.pdf', result, 'application/pdf')}
              >
                Download compressed PDF
              </button>
            </>
          ) : null}
          {error ? <p className="over">{error}</p> : null}
        </section>
      ) : null}
    </ToolChrome>
  )
}
