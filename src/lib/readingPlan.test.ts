import { describe, expect, it } from 'vitest'
import { BIBLE_BOOKS, TOTAL_CHAPTERS, booksForScope, chapterCount } from '../data/bible'
import { buildReadingPlanICS } from './ics'
import { buildReadingPlan, flattenBooks } from './readingPlan'

describe('Bible reading plan chapter math', () => {
  it('uses the Protestant canon totals', () => {
    expect(BIBLE_BOOKS).toHaveLength(66)
    expect(TOTAL_CHAPTERS).toBe(1189)
    expect(chapterCount(booksForScope('nt'))).toBe(260)
    expect(chapterCount(booksForScope('gospels'))).toBe(89)
    expect(chapterCount(booksForScope('poetry'))).toBe(181)
    expect(chapterCount(booksForScope('pentateuch'))).toBe(187)
    expect(chapterCount(booksForScope('epistles'))).toBe(121)
  })

  it('assigns every chapter once across a 365-day whole-Bible plan', () => {
    const plan = buildReadingPlan({
      scope: 'whole',
      customBookIds: [],
      startDate: '2026-01-01',
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      mode: 'duration',
      chaptersPerDay: 3,
      targetDays: 365,
    })

    expect(plan.chapterTotal).toBe(1189)
    expect(plan.days).toHaveLength(365)

    const assigned = plan.days.flatMap((day) => day.readings)
    expect(assigned).toHaveLength(1189)
    expect(new Set(assigned.map((item) => `${item.bookId}:${item.chapter}`)).size).toBe(1189)
    expect(assigned[0]).toMatchObject({ bookName: 'Genesis', chapter: 1 })
    expect(assigned.at(-1)).toMatchObject({ bookName: 'Revelation', chapter: 22 })
  })

  it('skips unselected weekdays and can pace by chapters per day', () => {
    const plan = buildReadingPlan({
      scope: 'gospels',
      customBookIds: [],
      startDate: '2026-01-01',
      weekdays: [1, 2, 3, 4, 5],
      mode: 'chapters',
      chaptersPerDay: 5,
      targetDays: 30,
    })

    expect(flattenBooks(booksForScope('gospels'))).toHaveLength(89)
    expect(plan.days[0].readings).toHaveLength(5)
    expect(plan.days.every((day) => {
      const weekday = new Date(`${day.date}T00:00:00`).getDay()
      return weekday >= 1 && weekday <= 5
    })).toBe(true)
    expect(plan.days.flatMap((day) => day.readings)).toHaveLength(89)
  })
})

describe('reading plan ICS generation', () => {
  it('emits a calendar with one all-day event per reading day', () => {
    const plan = buildReadingPlan({
      scope: 'custom',
      customBookIds: ['jude'],
      startDate: '2026-03-02',
      weekdays: [1],
      mode: 'chapters',
      chaptersPerDay: 1,
      targetDays: 7,
    })
    const ics = buildReadingPlanICS(plan.days, 'Jude Plan')

    expect(ics.startsWith('BEGIN:VCALENDAR')).toBe(true)
    expect(ics).toContain('END:VCALENDAR')
    expect(ics).toContain('X-WR-CALNAME:Jude Plan')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1)
    expect(ics).toContain('DTSTART;VALUE=DATE:20260302')
    expect(ics).toContain('SUMMARY:Jude 1')
  })
})
