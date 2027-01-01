import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import type { SetlistSong } from './chords'

export async function bandPacketPdf(songs: SetlistSong[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Courier)
  const bold = await doc.embedFont(StandardFonts.CourierBold)
  for (const song of songs) {
    let page = doc.addPage([612, 792])
    let y = 740
    page.drawText(song.title, { x: 48, y, size: 16, font: bold, color: rgb(0.1, 0.12, 0.16) })
    y -= 22
    page.drawText(`Key ${song.key}   Capo ${song.capo}   BPM ${song.bpm || '—'}`, {
      x: 48,
      y,
      size: 11,
      font,
      color: rgb(0.2, 0.22, 0.26),
    })
    y -= 24
    for (const line of song.chart.split('\n')) {
      if (y < 48) {
        page = doc.addPage([612, 792])
        y = 740
      }
      page.drawText(line.slice(0, 90) || ' ', { x: 48, y, size: 10, font, color: rgb(0.12, 0.14, 0.18) })
      y -= 13
    }
    if (song.notes) {
      y -= 10
      page.drawText(`Notes: ${song.notes}`.slice(0, 90), { x: 48, y, size: 10, font, color: rgb(0.2, 0.22, 0.26) })
    }
  }
  return doc.save()
}
