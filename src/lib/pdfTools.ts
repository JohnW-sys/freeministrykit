import { PDFDocument, degrees, rgb, StandardFonts } from 'pdf-lib'

export function parsePageRanges(input: string, pageCount: number): number[] {
  const pages = new Set<number>()
  const parts = input
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)

  for (const part of parts) {
    const range = part.match(/^(\d+)\s*-\s*(\d+)$/)
    if (range) {
      const start = Number(range[1])
      const end = Number(range[2])
      const from = Math.min(start, end)
      const to = Math.max(start, end)
      for (let page = from; page <= to; page += 1) {
        if (page >= 1 && page <= pageCount) pages.add(page)
      }
      continue
    }
    const single = Number(part)
    if (Number.isInteger(single) && single >= 1 && single <= pageCount) pages.add(single)
  }

  return [...pages].sort((a, b) => a - b)
}

export async function mergePdfBytes(files: Uint8Array[]): Promise<Uint8Array> {
  const merged = await PDFDocument.create()
  for (const bytes of files) {
    const source = await PDFDocument.load(bytes)
    const pages = await merged.copyPages(source, source.getPageIndices())
    for (const page of pages) merged.addPage(page)
  }
  return merged.save()
}

export async function extractPdfPages(bytes: Uint8Array, pages: number[]): Promise<Uint8Array> {
  const source = await PDFDocument.load(bytes)
  const output = await PDFDocument.create()
  const indices = pages.map((page) => page - 1).filter((index) => index >= 0 && index < source.getPageCount())
  const copied = await output.copyPages(source, indices)
  for (const page of copied) output.addPage(page)
  return output.save()
}

export interface OrganizedPage {
  index: number
  rotation: number
}

export async function organizePdfPages(bytes: Uint8Array, pages: OrganizedPage[]): Promise<Uint8Array> {
  const source = await PDFDocument.load(bytes)
  const output = await PDFDocument.create()
  for (const item of pages) {
    const [copied] = await output.copyPages(source, [item.index])
    const current = copied.getRotation().angle
    copied.setRotation(degrees((current + item.rotation) % 360))
    output.addPage(copied)
  }
  return output.save()
}

export async function pdfPageCount(bytes: Uint8Array): Promise<number> {
  const doc = await PDFDocument.load(bytes)
  return doc.getPageCount()
}

export type PageSizeName = 'letter' | 'a4'

export const PAGE_SIZES: Record<PageSizeName, { width: number; height: number; label: string }> = {
  letter: { width: 612, height: 792, label: 'Letter' },
  a4: { width: 595.28, height: 841.89, label: 'A4' },
}

export async function imagesToPdf(
  images: { bytes: Uint8Array; type: 'jpg' | 'png' }[],
  options: { pageSize: PageSizeName; margin: number },
): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const size = PAGE_SIZES[options.pageSize]
  for (const image of images) {
    const embedded = image.type === 'png' ? await doc.embedPng(image.bytes) : await doc.embedJpg(image.bytes)
    const page = doc.addPage([size.width, size.height])
    const maxWidth = size.width - options.margin * 2
    const maxHeight = size.height - options.margin * 2
    const scale = Math.min(maxWidth / embedded.width, maxHeight / embedded.height)
    const width = embedded.width * scale
    const height = embedded.height * scale
    page.drawImage(embedded, {
      x: (size.width - width) / 2,
      y: (size.height - height) / 2,
      width,
      height,
    })
  }
  return doc.save()
}

export async function pdfFromJpegPages(
  pages: { bytes: Uint8Array; width: number; height: number }[],
): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  for (const item of pages) {
    const image = await doc.embedJpg(item.bytes)
    const page = doc.addPage([item.width, item.height])
    page.drawImage(image, { x: 0, y: 0, width: item.width, height: item.height })
  }
  return doc.save()
}

export async function stampPdfPage(
  bytes: Uint8Array,
  stamp: {
    pageIndex: number
    pngBytes: Uint8Array
    xRatio: number
    yRatio: number
    widthRatio: number
  },
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes)
  const page = doc.getPage(stamp.pageIndex)
  const { width, height } = page.getSize()
  const image = await doc.embedPng(stamp.pngBytes)
  const drawWidth = width * stamp.widthRatio
  const drawHeight = (image.height / image.width) * drawWidth
  const x = width * stamp.xRatio
  const y = height * (1 - stamp.yRatio) - drawHeight
  page.drawImage(image, { x, y, width: drawWidth, height: drawHeight })
  return doc.save()
}

export async function cardsToLetterPdf(cardPng: Uint8Array): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const image = await doc.embedPng(cardPng)
  const page = doc.addPage([612, 792])
  const cardWidth = 252
  const cardHeight = 144
  const left = (612 - cardWidth * 2) / 2
  const top = (792 - cardHeight * 5) / 2
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 2; col += 1) {
      page.drawImage(image, {
        x: left + col * cardWidth,
        y: 792 - top - (row + 1) * cardHeight,
        width: cardWidth,
        height: cardHeight,
      })
    }
  }
  return doc.save()
}

export async function textPdf(title: string, lines: string[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.TimesRoman)
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold)
  let page = doc.addPage([612, 792])
  let y = 740
  page.drawText(title, { x: 48, y, size: 18, font: bold, color: rgb(0.12, 0.14, 0.18) })
  y -= 28
  for (const line of lines) {
    if (y < 48) {
      page = doc.addPage([612, 792])
      y = 740
    }
    page.drawText(line.slice(0, 95), { x: 48, y, size: 11, font, color: rgb(0.15, 0.16, 0.2) })
    y -= 16
  }
  return doc.save()
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export async function fileToBytes(file: File): Promise<Uint8Array> {
  return new Uint8Array(await file.arrayBuffer())
}

export function downloadBytes(filename: string, bytes: Uint8Array, mime: string): void {
  const copy = new Uint8Array(bytes)
  const blob = new Blob([copy], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
