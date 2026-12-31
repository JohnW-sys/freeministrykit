export interface ServiceItem {
  id: string
  title: string
  leader: string
  notes: string
  duration: number
}

export interface TimedServiceItem extends ServiceItem {
  startMinutes: number
  endMinutes: number
  startLabel: string
  endLabel: string
  rangeLabel: string
}

export function parseClock(value: string): number {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return 10 * 60
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours > 23 || minutes > 59) return 10 * 60
  return hours * 60 + minutes
}

export function formatClock(totalMinutes: number): string {
  const wrapped = ((Math.round(totalMinutes) % (24 * 60)) + 24 * 60) % (24 * 60)
  const hours24 = Math.floor(wrapped / 60)
  const minutes = wrapped % 60
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${String(minutes).padStart(2, '0')} ${suffix}`
}

export function formatRange(startMinutes: number, endMinutes: number): string {
  return `${formatClock(startMinutes)} – ${formatClock(endMinutes)}`
}

export function buildSchedule(startTime: string, items: ServiceItem[]): TimedServiceItem[] {
  let cursor = parseClock(startTime)
  return items.map((item) => {
    const duration = Math.max(0, Number(item.duration) || 0)
    const startMinutes = cursor
    const endMinutes = cursor + duration
    cursor = endMinutes
    return {
      ...item,
      duration,
      startMinutes,
      endMinutes,
      startLabel: formatClock(startMinutes),
      endLabel: formatClock(endMinutes),
      rangeLabel: formatRange(startMinutes, endMinutes),
    }
  })
}

export function totalDuration(items: ServiceItem[]): number {
  return items.reduce((sum, item) => sum + Math.max(0, Number(item.duration) || 0), 0)
}

export function schedulePlainText(
  title: string,
  startTime: string,
  items: ServiceItem[],
): string {
  const timed = buildSchedule(startTime, items)
  const lines = [
    title || 'Sunday Order of Service',
    `Start: ${formatClock(parseClock(startTime))}`,
    `Total: ${totalDuration(items)} minutes`,
    '',
  ]
  for (const item of timed) {
    const leader = item.leader ? ` — ${item.leader}` : ''
    lines.push(`${item.rangeLabel}  ${item.title}${leader} (${item.duration} min)`)
    if (item.notes.trim()) lines.push(`    ${item.notes.trim()}`)
  }
  return lines.join('\n')
}

export const DEFAULT_SERVICE_ITEMS: ServiceItem[] = [
  { id: 'welcome', title: 'Welcome', leader: '', notes: '', duration: 3 },
  { id: 'call', title: 'Call to Worship', leader: '', notes: '', duration: 2 },
  { id: 'worship', title: 'Worship Set', leader: '', notes: '', duration: 18 },
  { id: 'reading', title: 'Scripture Reading', leader: '', notes: '', duration: 4 },
  { id: 'prayer', title: 'Prayer', leader: '', notes: '', duration: 5 },
  { id: 'sermon', title: 'Sermon', leader: '', notes: '', duration: 30 },
  { id: 'offering', title: 'Offering', leader: '', notes: '', duration: 5 },
  { id: 'benediction', title: 'Benediction', leader: '', notes: '', duration: 2 },
]
