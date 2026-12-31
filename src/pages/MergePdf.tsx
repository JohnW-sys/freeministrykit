import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBytes, fileToBytes, formatBytes, mergePdfBytes } from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const isPdf = (file: File) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

export function MergePdf() {
  const tool = toolBySlug('merge-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isPdf, []))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [dragIndex, setDragIndex] = useState<number | null>(null)

  function move(index: number, direction: -1 | 1) {
    const next = index + direction
    if (next < 0 || next >= files.length) return
    const copy = [...files]
    const [item] = copy.splice(index, 1)
    copy.splice(next, 0, item)
    setFiles(copy)
  }

  async function merge() {
    setBusy(true)
    setError('')
    try {
      const bytes = await mergePdfBytes(await Promise.all(files.map(fileToBytes)))
      downloadBytes('freeministrykit-merged.pdf', bytes, 'application/pdf')
    } catch {
      setError('Those files could not be merged. Try a standard, unencrypted PDF.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="application/pdf"
        multiple
        label="Drop PDF files"
        hint="Add Sunday bulletins, study packets, or agendas. Files stay on this device."
        onFiles={(incoming) => setFiles((current) => [...current, ...incoming.filter(isPdf)])}
      />
      <section className="card stack">
        {files.length === 0 ? <p className="muted">No PDFs added yet.</p> : null}
        {files.map((file, index) => (
          <div
            className="file-row"
            key={`${file.name}-${index}`}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex === null || dragIndex === index) return
              const copy = [...files]
              const [item] = copy.splice(dragIndex, 1)
              copy.splice(index, 0, item)
              setFiles(copy)
              setDragIndex(null)
            }}
          >
            <div>
              <strong>{file.name}</strong>
              <p className="muted">{formatBytes(file.size)}</p>
            </div>
            <div className="inline-actions">
              <button type="button" className="btn ghost" onClick={() => move(index, -1)} disabled={index === 0}>
                Up
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => move(index, 1)}
                disabled={index === files.length - 1}
              >
                Down
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setFiles(files.filter((_, fileIndex) => fileIndex !== index))}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <button type="button" className="btn primary" onClick={() => void merge()} disabled={files.length < 2 || busy}>
          {busy ? 'Merging…' : 'Download merged PDF'}
        </button>
        {error ? <p className="over">{error}</p> : null}
      </section>
    </ToolChrome>
  )
}
