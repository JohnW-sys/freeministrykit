import { addDays, parseISODate, toISODate } from './dates'

export function easterSunday(year: number): string {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function nearestSunday(iso: string): string {
  const date = parseISODate(iso)
  const day = date.getDay()
  const delta = day === 0 ? 0 : day <= 3 ? -day : 7 - day
  return toISODate(addDays(date, delta))
}

export function churchMarkersForYear(year: number): Record<string, string> {
  const easter = easterSunday(year)
  const palm = toISODate(addDays(parseISODate(easter), -7))
  const pentecost = toISODate(addDays(parseISODate(easter), 49))
  const advent1 = nearestSunday(`${year}-11-30`)
  const markers: Record<string, string> = {
    [palm]: 'Palm Sunday',
    [easter]: 'Easter',
    [pentecost]: 'Pentecost',
    [`${year}-12-25`]: 'Christmas',
  }
  for (let week = 0; week < 4; week += 1) {
    const date = toISODate(addDays(parseISODate(advent1), week * 7))
    markers[date] = week === 0 ? 'Advent' : `Advent ${week + 1}`
  }
  return markers
}

export function upcomingSundays(startDate: string, count: number): string[] {
  const dates: string[] = []
  let cursor = parseISODate(startDate)
  if (cursor.getDay() !== 0) {
    cursor = addDays(cursor, (7 - cursor.getDay()) % 7)
  }
  for (let index = 0; index < count; index += 1) {
    dates.push(toISODate(cursor))
    cursor = addDays(cursor, 7)
  }
  return dates
}

export function markerForDate(iso: string): string {
  const year = Number(iso.slice(0, 4))
  return churchMarkersForYear(year)[iso] ?? churchMarkersForYear(year - 1)[iso] ?? ''
}
