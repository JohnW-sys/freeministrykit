import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerSrc

export async function renderPdfPages(
  bytes: Uint8Array,
  scale = 0.35,
): Promise<{ dataUrl: string; width: number; height: number }[]> {
  const pdf = await getDocument({ data: bytes.slice() }).promise
  const pages: { dataUrl: string; width: number; height: number }[] = []
  for (let index = 1; index <= pdf.numPages; index += 1) {
    const page = await pdf.getPage(index)
    const viewport = page.getViewport({ scale })
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(viewport.width)
    canvas.height = Math.ceil(viewport.height)
    const context = canvas.getContext('2d')
    if (!context) continue
    await page.render({ canvas, canvasContext: context, viewport }).promise
    pages.push({
      dataUrl: canvas.toDataURL('image/jpeg', 0.72),
      width: canvas.width,
      height: canvas.height,
    })
  }
  return pages
}

export async function compressPdfBytes(
  bytes: Uint8Array,
  quality: number,
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const pdf = await getDocument({ data: bytes.slice() }).promise
  const pages: { bytes: Uint8Array; width: number; height: number }[] = []
  const scale = 1.15 + quality * 0.7
  for (let index = 1; index <= pdf.numPages; index += 1) {
    const page = await pdf.getPage(index)
    const viewport = page.getViewport({ scale })
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(viewport.width)
    canvas.height = Math.ceil(viewport.height)
    const context = canvas.getContext('2d')
    if (!context) continue
    await page.render({ canvas, canvasContext: context, viewport }).promise
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
    if (!blob) continue
    const original = page.getViewport({ scale: 1 })
    pages.push({
      bytes: new Uint8Array(await blob.arrayBuffer()),
      width: original.width,
      height: original.height,
    })
  }
  const { pdfFromJpegPages } = await import('./pdfTools')
  return { bytes: await pdfFromJpegPages(pages), pageCount: pdf.numPages }
}
