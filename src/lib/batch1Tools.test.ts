import { describe, expect, it } from 'vitest'
import { bulletinBookletPdf, bulletinLetterPdf } from './bulletinPdf'
import { BULLETIN_TEMPLATES } from './bulletin'
import { capoSuggestions, detectKey, transposeChart, transposeChord } from './chords'
import { groupDonors, parseCsv, rowsFromTable, guessColumnMap, SAMPLE_GIVING_CSV } from './givingStatements'
import { parseLyricSlides, slidesToProPresenter, stripChords } from './worshipSlides'
import { PDFDocument } from 'pdf-lib'

describe('batch 1 tool logic', () => {
  it('strips chords and splits public-domain hymn lyrics into slides', () => {
    expect(stripChords('A[G]mazing [C]grace')).toBe('Amazing grace')
    const slides = parseLyricSlides(
      `Amazing Grace
Verse 1
G     C
Amazing grace how sweet the sound
That saved a wretch like me`,
      2,
    )
    expect(slides[0].lines.join(' ')).toContain('Amazing grace')
    expect(slidesToProPresenter(slides)).toContain('Amazing Grace')
  })

  it('transposes chords and suggests capo shapes', () => {
    expect(transposeChord('G', 2, false)).toBe('A')
    expect(transposeChart('[G]Amazing [C]grace', 2, false)).toContain('[A]Amazing [D]grace')
    expect(detectKey('Key: G\nG C D')).toBe('G')
    expect(capoSuggestions('A')[2]).toBe('Play in G with Capo 2')
  })

  it('groups sample giving rows by donor', () => {
    const table = parseCsv(SAMPLE_GIVING_CSV)
    const donors = groupDonors(rowsFromTable(table, guessColumnMap(table[0])))
    expect(donors).toHaveLength(2)
    expect(donors[0].total).toBe(125)
  })

  it('builds letter and booklet bulletin PDFs', async () => {
    const letter = await bulletinLetterPdf(BULLETIN_TEMPLATES.sunday)
    const booklet = await bulletinBookletPdf(BULLETIN_TEMPLATES.sunday)
    expect((await PDFDocument.load(letter)).getPageCount()).toBeGreaterThan(0)
    expect((await PDFDocument.load(booklet)).getPageCount()).toBe(2)
  })
})
