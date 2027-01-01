import { PDFDocument, StandardFonts, rgb, type PDFPage, type PDFFont } from 'pdf-lib'
import { bulletinPages, type BulletinState } from './bulletin'

const INK = rgb(0.12, 0.14, 0.18)
const MUTED = rgb(0.35, 0.38, 0.44)

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return ['']
  const lines: string[] = []
  let current = words[0]
  for (const word of words.slice(1)) {
    const next = `${current} ${word}`
    if (font.widthOfTextAtSize(next, size) <= width) current = next
    else {
      lines.push(current)
      current = word
    }
  }
  lines.push(current)
  return lines
}

function drawBlock(
  page: PDFPage,
  lines: string[],
  options: { x: number; y: number; width: number; font: PDFFont; bold: PDFFont; title?: boolean },
): void {
  let y = options.y
  lines.forEach((line, index) => {
    const heading = options.title && index === 0
    const size = heading ? 16 : 11
    const font = heading ? options.bold : options.font
    for (const part of wrap(line, font, size, options.width)) {
      page.drawText(part, { x: options.x, y, size, font, color: heading ? INK : MUTED })
      y -= heading ? 22 : 15
    }
    if (!line) y -= 8
  })
}

async function bookletContentPdf(state: BulletinState): Promise<PDFDocument> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.TimesRoman)
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold)
  for (const lines of bulletinPages(state)) {
    const page = doc.addPage([396, 612])
    drawBlock(page, lines, { x: 36, y: 560, width: 324, font, bold, title: true })
  }
  return doc
}

export async function bulletinLetterPdf(state: BulletinState): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.TimesRoman)
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold)
  let page = doc.addPage([612, 792])
  let y = 740
  const blocks = bulletinPages(state).flat()
  page.drawText(state.churchName, { x: 54, y, size: 20, font: bold, color: INK })
  y -= 28
  for (const line of blocks.slice(1)) {
    if (y < 54) {
      page = doc.addPage([612, 792])
      y = 740
    }
    const heading = ['Order of Worship', 'Announcements', 'Sermon notes', 'Church contact'].includes(line)
    page.drawText(line || ' ', { x: 54, y, size: heading ? 14 : 11, font: heading ? bold : font, color: INK })
    y -= heading ? 22 : 16
  }
  return doc.save()
}

export async function bulletinBookletPdf(state: BulletinState): Promise<Uint8Array> {
  const source = await bookletContentPdf(state)
  const output = await PDFDocument.create()
  const pages = await output.embedPages(source.getPages())
  const sheet = { width: 792, height: 612 }
  const half = sheet.width / 2

  const front = output.addPage([sheet.width, sheet.height])
  front.drawPage(pages[3], { x: 0, y: 0, width: half, height: sheet.height })
  front.drawPage(pages[0], { x: half, y: 0, width: half, height: sheet.height })

  const back = output.addPage([sheet.width, sheet.height])
  back.drawPage(pages[1], { x: 0, y: 0, width: half, height: sheet.height })
  back.drawPage(pages[2], { x: half, y: 0, width: half, height: sheet.height })

  return output.save()
}
