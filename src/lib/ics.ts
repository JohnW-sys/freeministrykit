import { compactDate } from './dates'
import type { PlanDay } from './readingPlan'

function escapeICS(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('\n', '\\n')
    .replaceAll(',', '\\,')
    .replaceAll(';', '\\;')
}

function stampUTC(now = new Date()): string {
  const year = now.getUTCFullYear()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  const day = String(now.getUTCDate()).padStart(2, '0')
  const hours = String(now.getUTCHours()).padStart(2, '0')
  const minutes = String(now.getUTCMinutes()).padStart(2, '0')
  const seconds = String(now.getUTCSeconds()).padStart(2, '0')
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`
}

function nextDateStamp(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  const next = new Date(Date.UTC(year, month - 1, day + 1))
  const y = next.getUTCFullYear()
  const m = String(next.getUTCMonth() + 1).padStart(2, '0')
  const d = String(next.getUTCDate()).padStart(2, '0')
  return `${y}${m}${d}`
}

export function buildReadingPlanICS(days: PlanDay[], calendarName = 'FreeMinistryKit Reading Plan'): string {
  const stamp = stampUTC()
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FreeMinistryKit//Bible Reading Plan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeICS(calendarName)}`,
  ]

  for (const day of days) {
    const start = compactDate(day.date)
    lines.push(
      'BEGIN:VEVENT',
      `UID:freeministrykit-${start}-${day.dayNumber}@freeministrykit.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${nextDateStamp(day.date)}`,
      `SUMMARY:${escapeICS(day.label)}`,
      `DESCRIPTION:${escapeICS(`Day ${day.dayNumber}: ${day.label}`)}`,
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR')
  return `${lines.join('\r\n')}\r\n`
}
