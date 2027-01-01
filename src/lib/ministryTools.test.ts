import { describe, expect, it } from 'vitest'
import { TOOLS, fileKind, toolsForFile } from '../data/tools'
import { churchMarkersForYear, easterSunday, upcomingSundays } from './churchCalendar'
import { cleanBulletinCopy, responsivePlainText, splitSlides, stripVerseNumbers } from './passage'
import { buildQrPayload } from './qr'
import { reflowBrokenLines, textStats } from './textCleaner'
import { buildRotation, nextWeekdayDates, rotationCsv } from './volunteers'

describe('new ministry tool logic', () => {
  it('lists 30 tools and routes dropped files to matching tools', () => {
    expect(TOOLS).toHaveLength(30)
    const pdf = new File(['%PDF'], 'bulletin.pdf', { type: 'application/pdf' })
    const image = new File(['img'], 'photo.jpg', { type: 'image/jpeg' })
    const text = new File(['sermon'], 'notes.txt', { type: 'text/plain' })
    expect(fileKind(pdf)).toBe('pdf')
    expect(toolsForFile(pdf).map((tool) => tool.slug)).toEqual(
      expect.arrayContaining(['merge-pdf', 'split-pdf', 'organize-pdf', 'compress-pdf', 'sign-pdf']),
    )
    expect(toolsForFile(image).map((tool) => tool.slug)).toEqual(
      expect.arrayContaining(['images-to-pdf', 'image-resizer', 'image-converter']),
    )
    expect(toolsForFile(text).map((tool) => tool.slug)).toEqual(
      expect.arrayContaining(['sermon-length', 'text-cleaner', 'passage-formatter']),
    )
  })

  it('builds URL, Wi-Fi, and contact QR payloads', () => {
    expect(
      buildQrPayload({
        kind: 'url',
        url: 'https://example.church/give',
        ssid: '',
        password: '',
        encryption: 'WPA',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
      }),
    ).toBe('https://example.church/give')
    expect(
      buildQrPayload({
        kind: 'wifi',
        url: '',
        ssid: 'Grace;Guest',
        password: 'psalm23',
        encryption: 'WPA',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
      }),
    ).toBe('WIFI:T:WPA;S:Grace\\;Guest;P:psalm23;;')
    expect(
      buildQrPayload({
        kind: 'contact',
        url: '',
        ssid: '',
        password: '',
        encryption: 'WPA',
        contactName: 'Grace Church',
        contactPhone: '555-0100',
        contactEmail: 'office@example.church',
      }),
    ).toContain('BEGIN:VCARD')
  })

  it('formats passages for bulletins, slides, and responsive readings', () => {
    const passage = '16 For God so loved the world.\n17 For God did not send his Son to condemn the world.'
    expect(stripVerseNumbers(passage)).toContain('For God so loved the world.')
    expect(cleanBulletinCopy(passage)).toBe(
      'For God so loved the world. For God did not send his Son to condemn the world.',
    )
    expect(splitSlides(passage, 6).length).toBeGreaterThan(1)
    expect(responsivePlainText(passage)).toContain('Leader:')
    expect(responsivePlainText(passage)).toContain('Congregation:')
  })

  it('cleans pasted text and estimates reading time', () => {
    const cleaned = reflowBrokenLines('The Lord is my shepherd;\nI shall not want.\n\nHe restores my soul.')
    expect(cleaned).toContain('The Lord is my shepherd; I shall not want.')
    const stats = textStats('one two three four five')
    expect(stats.words).toBe(5)
    expect(stats.reading).toBeTruthy()
    expect(stats.speaking).toBeTruthy()
  })

  it('maps church calendar Sundays and major feast days', () => {
    expect(easterSunday(2024)).toBe('2024-03-31')
    expect(easterSunday(2025)).toBe('2025-04-20')
    expect(easterSunday(2026)).toBe('2026-04-05')
    const markers = churchMarkersForYear(2026)
    expect(markers['2026-03-29']).toBe('Palm Sunday')
    expect(markers['2026-04-05']).toBe('Easter')
    expect(markers['2026-05-24']).toBe('Pentecost')
    expect(markers['2026-12-25']).toBe('Christmas')
    expect(Object.values(markers).some((label) => label.startsWith('Advent'))).toBe(true)
    expect(upcomingSundays('2026-04-05', 3)).toEqual(['2026-04-05', '2026-04-12', '2026-04-19'])
  })

  it('builds a balanced volunteer rotation and CSV export', () => {
    const dates = nextWeekdayDates('2026-04-05', 0, 3)
    expect(dates).toEqual(['2026-04-05', '2026-04-12', '2026-04-19'])
    const assignments = buildRotation(
      dates,
      ['Greeters', 'Nursery'],
      [
        { name: 'Ann', blackouts: ['2026-04-05'] },
        { name: 'Ben', blackouts: [] },
        { name: 'Cara', blackouts: [] },
      ],
    )
    expect(assignments).toHaveLength(6)
    expect(assignments.filter((item) => item.date === '2026-04-05').map((item) => item.volunteer)).not.toContain(
      'Ann',
    )
    const counts = assignments.reduce<Record<string, number>>((map, item) => {
      map[item.volunteer] = (map[item.volunteer] ?? 0) + 1
      return map
    }, {})
    expect(Math.max(...Object.values(counts)) - Math.min(...Object.values(counts))).toBeLessThanOrEqual(1)
    expect(rotationCsv(assignments).split('\n')[0]).toBe('Date,Role,Volunteer')
  })
})
