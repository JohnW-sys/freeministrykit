import { PDFDocument } from 'pdf-lib'
import { describe, expect, it } from 'vitest'
import {
  extractPdfPages,
  mergePdfBytes,
  organizePdfPages,
  parsePageRanges,
  pdfPageCount,
  textPdf,
} from './pdfTools'

async function samplePdf(pageCount: number): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  for (let index = 0; index < pageCount; index += 1) {
    const page = doc.addPage([300, 400])
    page.drawText(`Page ${index + 1}`, { x: 24, y: 360, size: 18 })
  }
  return doc.save()
}

describe('PDF utilities', () => {
  it('parses page ranges and ignores pages outside the document', () => {
    expect(parsePageRanges('1-3, 5, 8-10', 9)).toEqual([1, 2, 3, 5, 8, 9])
    expect(parsePageRanges('4-2', 6)).toEqual([2, 3, 4])
    expect(parsePageRanges('nope, 0, 99', 3)).toEqual([])
  })

  it('merges, extracts, and reorders real PDF bytes', async () => {
    const first = await samplePdf(2)
    const second = await samplePdf(3)
    const merged = await mergePdfBytes([first, second])
    expect(await pdfPageCount(merged)).toBe(5)

    const extracted = await extractPdfPages(merged, parsePageRanges('2, 4-5', 5))
    expect(await pdfPageCount(extracted)).toBe(3)

    const organized = await organizePdfPages(merged, [
      { index: 4, rotation: 90 },
      { index: 0, rotation: 0 },
    ])
    expect(await pdfPageCount(organized)).toBe(2)
    const organizedDoc = await PDFDocument.load(organized)
    expect(organizedDoc.getPage(0).getRotation().angle).toBe(90)
  })

  it('builds a printable text PDF for calendars and handouts', async () => {
    const bytes = await textPdf('Preaching calendar', ['2026-04-05 Easter', '2026-04-12 Sunday'])
    expect(await pdfPageCount(bytes)).toBe(1)
    expect(bytes.byteLength).toBeGreaterThan(200)
  })
})
