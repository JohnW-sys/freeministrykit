import { useCallback, useEffect, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBytes, fileToBytes, organizePdfPages } from '../lib/pdfTools'
import { renderPdfPages } from '../lib/pdfPreview'
import { usePendingFiles } from '../lib/usePendingFiles'

const isPdf = (file: File) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

interface PageItem {
  id: string
  index: number
  rotation: number
  preview: string
}

export function OrganizePdf() {
  const tool = toolBySlug('organize-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isPdf, []))
  const file = files[0]
  const [pages, setPages] = useState<PageItem[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!file) {
      setPages([])
      return
    }
    void fileToBytes(file)
      .then((bytes) => renderPdfPages(bytes))
      .then((previews) =>
        setPages(
          previews.map((preview, index) => ({
            id: `${index}-${preview.dataUrl.slice(-12)}`,
            index,
            rotation: 0,
            preview: preview.dataUrl,
          })),
        ),
      )
      .catch(() => setError('Could not preview that PDF.'))
  }, [file])

  function move(index: number, direction: -1 | 1) {
    const next = index + direction
    if (next < 0 || next >= pages.length) return
    const copy = [...pages]
    const [item] = copy.splice(index, 1)
    copy.splice(next, 0, item)
    setPages(copy)
  }

  async function download() {
    if (!file) return
    const bytes = await organizePdfPages(
      await fileToBytes(file),
      pages.map((page) => ({ index: page.index, rotation: page.rotation })),
    )
    downloadBytes('freeministrykit-organized.pdf', bytes, 'application/pdf')
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="application/pdf"
        label="Drop a PDF"
        hint="Preview pages, then reorder, rotate, or delete them."
        onFiles={(incoming) => setFiles(incoming.filter(isPdf).slice(0, 1))}
      />
      {pages.length > 0 ? (
        <section className="stack">
          <div className="page-grid">
            {pages.map((page, index) => (
              <article className="card page-card" key={page.id}>
                <img
                  src={page.preview}
                  alt={`Page ${page.index + 1}`}
                  style={{ transform: `rotate(${page.rotation}deg)` }}
                />
                <p>Page {page.index + 1}</p>
                <div className="inline-actions">
                  <button type="button" className="btn ghost" onClick={() => move(index, -1)}>
                    Left
                  </button>
                  <button type="button" className="btn ghost" onClick={() => move(index, 1)}>
                    Right
                  </button>
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() =>
                      setPages(
                        pages.map((item) =>
                          item.id === page.id ? { ...item, rotation: (item.rotation + 90) % 360 } : item,
                        ),
                      )
                    }
                  >
                    Rotate
                  </button>
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => setPages(pages.filter((item) => item.id !== page.id))}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
          <button type="button" className="btn primary" onClick={() => void download()} disabled={pages.length === 0}>
            Download organized PDF
          </button>
        </section>
      ) : null}
      {error ? <p className="over">{error}</p> : null}
    </ToolChrome>
  )
}
