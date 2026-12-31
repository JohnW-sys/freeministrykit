import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { imageFileToJpegOrPng } from '../lib/images'
import { downloadBytes, imagesToPdf, type PageSizeName } from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const isImage = (file: File) => file.type.startsWith('image/')

export function ImagesToPdf() {
  const tool = toolBySlug('images-to-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isImage, []))
  const [pageSize, setPageSize] = useState<PageSizeName>('letter')
  const [margin, setMargin] = useState(36)
  const [error, setError] = useState('')

  async function build() {
    setError('')
    try {
      const images = await Promise.all(files.map(imageFileToJpegOrPng))
      const bytes = await imagesToPdf(images, { pageSize, margin })
      downloadBytes('freeministrykit-images.pdf', bytes, 'application/pdf')
    } catch {
      setError('Those images could not be turned into a PDF.')
    }
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="image/jpeg,image/png,image/webp"
        multiple
        label="Drop photos"
        hint="JPG, PNG, or WebP photos of notes, flyers, or prayer sheets."
        onFiles={(incoming) => setFiles((current) => [...current, ...incoming.filter(isImage)])}
      />
      <section className="card stack">
        <div className="form-grid">
          <label>
            Page size
            <select value={pageSize} onChange={(event) => setPageSize(event.target.value as PageSizeName)}>
              <option value="letter">Letter</option>
              <option value="a4">A4</option>
            </select>
          </label>
          <label>
            Margin
            <select value={margin} onChange={(event) => setMargin(Number(event.target.value))}>
              <option value={18}>Narrow</option>
              <option value={36}>Normal</option>
              <option value={54}>Wide</option>
            </select>
          </label>
        </div>
        <p className="muted">{files.length} image{files.length === 1 ? '' : 's'} ready</p>
        <button type="button" className="btn primary" onClick={() => void build()} disabled={files.length === 0}>
          Download PDF
        </button>
        {error ? <p className="over">{error}</p> : null}
      </section>
    </ToolChrome>
  )
}
