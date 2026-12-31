export interface Volunteer {
  name: string
  blackouts: string[]
}

export interface Assignment {
  date: string
  role: string
  volunteer: string
}

export function buildRotation(
  dates: string[],
  roles: string[],
  volunteers: Volunteer[],
): Assignment[] {
  const counts = new Map(volunteers.map((volunteer) => [volunteer.name, 0]))
  const assignments: Assignment[] = []

  for (const date of dates) {
    const used = new Set<string>()
    for (const role of roles) {
      const available = volunteers
        .filter((volunteer) => !volunteer.blackouts.includes(date))
        .sort((a, b) => {
          const countDiff = (counts.get(a.name) ?? 0) - (counts.get(b.name) ?? 0)
          if (countDiff !== 0) return countDiff
          return a.name.localeCompare(b.name)
        })
      const pick =
        available.find((volunteer) => !used.has(volunteer.name)) ?? available[0] ?? null
      const name = pick?.name ?? 'Unfilled'
      if (pick) {
        used.add(pick.name)
        counts.set(pick.name, (counts.get(pick.name) ?? 0) + 1)
      }
      assignments.push({ date, role, volunteer: name })
    }
  }

  return assignments
}

export function rotationCsv(assignments: Assignment[]): string {
  const rows = [['Date', 'Role', 'Volunteer'], ...assignments.map((item) => [item.date, item.role, item.volunteer])]
  return rows.map((row) => row.map(csvCell).join(',')).join('\n')
}

export function rotationText(assignments: Assignment[]): string {
  const byDate = new Map<string, Assignment[]>()
  for (const item of assignments) {
    const list = byDate.get(item.date) ?? []
    list.push(item)
    byDate.set(item.date, list)
  }
  return [...byDate.entries()]
    .map(([date, items]) => `${date}\n${items.map((item) => `  ${item.role}: ${item.volunteer}`).join('\n')}`)
    .join('\n\n')
}

function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value
}

export function parseDateList(value: string): string[] {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean)
}

export function nextWeekdayDates(startDate: string, weekday: number, count: number): string[] {
  const dates: string[] = []
  const cursor = new Date(`${startDate}T00:00:00`)
  while (cursor.getDay() !== weekday) cursor.setDate(cursor.getDate() + 1)
  for (let index = 0; index < count; index += 1) {
    const year = cursor.getFullYear()
    const month = String(cursor.getMonth() + 1).padStart(2, '0')
    const day = String(cursor.getDate()).padStart(2, '0')
    dates.push(`${year}-${month}-${day}`)
    cursor.setDate(cursor.getDate() + 7)
  }
  return dates
}
