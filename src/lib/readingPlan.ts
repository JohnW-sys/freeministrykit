import { booksForScope, type BibleBook, type PlanScope } from '../data/bible'
import { addDays, parseISODate, toISODate } from './dates'

export interface ChapterRef {
  bookId: string
  bookName: string
  chapter: number
}

export interface PlanDay {
  dayNumber: number
  date: string
  readings: ChapterRef[]
  label: string
}

export interface PlanOptions {
  scope: PlanScope
  customBookIds: string[]
  startDate: string
  weekdays: number[]
  mode: 'chapters' | 'duration'
  chaptersPerDay: number
  targetDays: number
}

export function flattenBooks(books: BibleBook[]): ChapterRef[] {
  const chapters: ChapterRef[] = []
  for (const book of books) {
    for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
      chapters.push({ bookId: book.id, bookName: book.name, chapter })
    }
  }
  return chapters
}

export function formatReadingLabel(readings: ChapterRef[]): string {
  if (readings.length === 0) return 'Rest'
  const groups: { bookName: string; start: number; end: number }[] = []
  for (const reading of readings) {
    const last = groups[groups.length - 1]
    if (last && last.bookName === reading.bookName && reading.chapter === last.end + 1) {
      last.end = reading.chapter
    } else {
      groups.push({
        bookName: reading.bookName,
        start: reading.chapter,
        end: reading.chapter,
      })
    }
  }
  return groups
    .map((group) =>
      group.start === group.end
        ? `${group.bookName} ${group.start}`
        : `${group.bookName} ${group.start}–${group.end}`,
    )
    .join('; ')
}

export function collectReadingDates(
  startDate: string,
  weekdays: number[],
  count: number,
): string[] {
  const allowed = new Set(weekdays)
  if (allowed.size === 0 || count <= 0) return []
  const dates: string[] = []
  let cursor = parseISODate(startDate)
  let guard = 0
  while (dates.length < count && guard < 20000) {
    if (allowed.has(cursor.getDay())) {
      dates.push(toISODate(cursor))
    }
    cursor = addDays(cursor, 1)
    guard += 1
  }
  return dates
}

export function distributeChapters(chapters: ChapterRef[], dayCount: number): ChapterRef[][] {
  if (dayCount <= 0) return []
  const days: ChapterRef[][] = Array.from({ length: dayCount }, () => [])
  if (chapters.length === 0) return days
  const base = Math.floor(chapters.length / dayCount)
  const extra = chapters.length % dayCount
  let index = 0
  for (let day = 0; day < dayCount; day += 1) {
    const take = base + (day < extra ? 1 : 0)
    days[day] = chapters.slice(index, index + take)
    index += take
  }
  return days
}

export function chunkBySize(chapters: ChapterRef[], size: number): ChapterRef[][] {
  const width = Math.max(1, Math.floor(size) || 1)
  const days: ChapterRef[][] = []
  for (let index = 0; index < chapters.length; index += width) {
    days.push(chapters.slice(index, index + width))
  }
  return days
}

export function buildReadingPlan(options: PlanOptions): {
  days: PlanDay[]
  chapterTotal: number
  note: string
} {
  const books = booksForScope(options.scope, options.customBookIds)
  const chapters = flattenBooks(books)
  const chapterTotal = chapters.length
  if (chapterTotal === 0) {
    return { days: [], chapterTotal: 0, note: 'Choose at least one book to begin a plan.' }
  }

  let groups: ChapterRef[][]
  let note = ''

  if (options.mode === 'duration') {
    const requested = Math.max(1, Math.floor(options.targetDays) || 1)
    if (requested > chapterTotal) {
      groups = chunkBySize(chapters, 1)
      note = `This selection has ${chapterTotal} chapters, so the plan finishes in ${chapterTotal} reading days.`
    } else {
      groups = distributeChapters(chapters, requested)
    }
  } else {
    groups = chunkBySize(chapters, options.chaptersPerDay)
  }

  const dates = collectReadingDates(options.startDate, options.weekdays, groups.length)
  const days = groups.map((readings, index) => ({
    dayNumber: index + 1,
    date: dates[index] ?? options.startDate,
    readings,
    label: formatReadingLabel(readings),
  }))

  return { days, chapterTotal, note }
}

export function planSignature(options: PlanOptions): string {
  return JSON.stringify({
    scope: options.scope,
    customBookIds: [...options.customBookIds].sort(),
    startDate: options.startDate,
    weekdays: [...options.weekdays].sort(),
    mode: options.mode,
    chaptersPerDay: options.chaptersPerDay,
    targetDays: options.targetDays,
  })
}
