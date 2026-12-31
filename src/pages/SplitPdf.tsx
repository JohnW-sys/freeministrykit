import { useCallback, useEffect, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import {
  downloadBytes,
  extractPdfPages,
  fileToBytes,
  parsePageRanges,
  pdfPageCount,
} from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const isPdf = (file: File) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

export function SplitPdf() {
  const tool = toolBySlug('split-pdf')!
  const [files, setFiles] = usePendingFiles(useCallback(isPdf, []))
  const file = files[0]
  const [pageCount, setPageCount] = useState(0)
  const [ranges, setRanges] = useState('1-3, 5')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!file) {
      setPageCount(0)
      return
    }
    void fileToBytes(file)
      .then(pdfPageCount)
      .then(setPageCount)
      .catch(() => setError('Could not read that PDF.'))
  }, [file])

  async function extract(pages: number[], filename: string) {
    if (!file) return
    setError('')
    try {
      const bytes = await extractPdfPages(await fileToBytes(file), pages)
      downloadBytes(filename, bytes, 'application/pdf')
    } catch {
      setError('Could not extract those pages.')
    }
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="application/pdf"
        label="Drop a PDF"
        hint="Upload a curriculum or workbook. Nothing is uploaded to a server."
        onFiles={(incoming) => setFiles(incoming.filter(isPdf).slice(0, 1))}
      />
      {file ? (
        <section className="card stack">
          <p>
            <strong>{file.name}</strong> · {pageCount} pages
          </p>
          <label>
            Page ranges
            <input value={ranges} onChange={(event) => setRanges(event.target.value)} placeholder="1-3, 5, 8-10" />
          </label>
          <div className="inline-actions">
            <button
              type="button"
              className="btn primary"
              onClick={() => void extract(parsePageRanges(ranges, pageCount), 'freeministrykit-extract.pdf')}
            >
              Download extracted pages
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() =>
                void (async () => {
                  for (let page = 1; page <= pageCount; page += 1) {
                    await extract([page], `freeministrykit-page-${page}.pdf`)
                    await new Promise((resolve) => window.setTimeout(resolve, 200))
                  }
                })()
              }
            >
              Split into one PDF per page
            </button>
          </div>
          {error ? <p className="over">{error}</p> : null}
        </section>
      ) : null}
    </ToolChrome>
  )
}
