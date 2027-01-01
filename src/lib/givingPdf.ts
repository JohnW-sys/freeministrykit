import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { money, type DonorStatement } from './givingStatements'

export interface StatementMeta {
  churchName: string
  churchAddress: string
  taxYear: string
  ein: string
  acknowledgment: string
}

export async function givingStatementsPdf(
  donors: DonorStatement[],
  meta: StatementMeta,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.TimesRoman)
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold)
  const ink = rgb(0.12, 0.14, 0.18)

  for (const donor of donors) {
    const page = doc.addPage([612, 792])
    let y = 740
    const write = (text: string, size = 11, useBold = false) => {
      page.drawText(text.slice(0, 95), { x: 54, y, size, font: useBold ? bold : font, color: ink })
      y -= size + 7
    }
    write(meta.churchName, 18, true)
    write(meta.churchAddress)
    if (meta.ein) write(`EIN ${meta.ein}`)
    y -= 8
    write(`${meta.taxYear} Giving Statement`, 14, true)
    write(donor.donor, 13, true)
    if (donor.address) write(donor.address)
    y -= 8
    for (const row of donor.rows) write(`${row.date}   ${row.fund}   ${money(row.amount)}`)
    y -= 6
    for (const fund of donor.funds) write(`${fund.fund} subtotal: ${money(fund.total)}`, 11, true)
    write(`Total: ${money(donor.total)}`, 13, true)
    y -= 10
    for (const line of meta.acknowledgment.match(/.{1,90}(\s|$)/g) ?? [meta.acknowledgment]) {
      write(line.trim(), 10)
    }
  }

  return doc.save()
}
