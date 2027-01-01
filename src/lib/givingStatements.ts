export interface GivingRow {
  date: string
  donor: string
  amount: number
  fund: string
  address: string
  email: string
}

export interface ColumnMap {
  date: number
  donor: number
  amount: number
  fund: number
  address: number
  email: number
}

export interface DonorStatement {
  donor: string
  address: string
  email: string
  rows: GivingRow[]
  total: number
  funds: { fund: string; total: number }[]
}

export const SAMPLE_GIVING_CSV = `Date,Donor Name,Amount,Fund,Donor Address,Email
2026-01-04,Sample Donor A,50.00,General,12 Sample Street,sample-a@example.church
2026-02-01,Sample Donor A,75.00,Missions,12 Sample Street,sample-a@example.church
2026-01-11,Sample Donor B,40.00,General,34 Example Ave,sample-b@example.church
2026-03-15,Sample Donor B,60.00,Building,34 Example Ave,sample-b@example.church`

export const DEFAULT_ACKNOWLEDGMENT =
  'Thank you for your gifts. No goods or services were provided in exchange for these contributions other than intangible religious benefits. Please keep this statement for your tax records.'

export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let current = ''
  let row: string[] = []
  let quoted = false
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        current += '"'
        i += 1
      } else if (char === '"') quoted = false
      else current += char
      continue
    }
    if (char === '"') quoted = true
    else if (char === ',') {
      row.push(current.trim())
      current = ''
    } else if (char === '\n') {
      row.push(current.trim())
      if (row.some(Boolean)) rows.push(row)
      row = []
      current = ''
    } else if (char !== '\r') current += char
  }
  row.push(current.trim())
  if (row.some(Boolean)) rows.push(row)
  return rows
}

function headerIndex(headers: string[], names: string[]): number {
  const lower = headers.map((header) => header.toLowerCase())
  return lower.findIndex((header) => names.some((name) => header.includes(name)))
}

export function guessColumnMap(headers: string[]): ColumnMap {
  return {
    date: Math.max(0, headerIndex(headers, ['date'])),
    donor: Math.max(0, headerIndex(headers, ['donor', 'name'])),
    amount: Math.max(0, headerIndex(headers, ['amount', 'gift'])),
    fund: Math.max(0, headerIndex(headers, ['fund', 'category'])),
    address: headerIndex(headers, ['address']),
    email: headerIndex(headers, ['email']),
  }
}

export function rowsFromTable(table: string[][], map: ColumnMap): GivingRow[] {
  return table.slice(1).flatMap((cells) => {
    const amount = Number(String(cells[map.amount] ?? '').replace(/[$,]/g, ''))
    const donor = cells[map.donor]?.trim()
    if (!donor || !Number.isFinite(amount)) return []
    return [
      {
        date: cells[map.date] ?? '',
        donor,
        amount,
        fund: cells[map.fund] || 'General',
        address: map.address >= 0 ? cells[map.address] ?? '' : '',
        email: map.email >= 0 ? cells[map.email] ?? '' : '',
      },
    ]
  })
}

export function groupDonors(rows: GivingRow[]): DonorStatement[] {
  const groups = new Map<string, GivingRow[]>()
  for (const row of rows) {
    const list = groups.get(row.donor) ?? []
    list.push(row)
    groups.set(row.donor, list)
  }
  return [...groups.entries()].map(([donor, donorRows]) => {
    const funds = new Map<string, number>()
    for (const row of donorRows) funds.set(row.fund, (funds.get(row.fund) ?? 0) + row.amount)
    return {
      donor,
      address: donorRows.find((row) => row.address)?.address ?? '',
      email: donorRows.find((row) => row.email)?.email ?? '',
      rows: donorRows,
      total: donorRows.reduce((sum, row) => sum + row.amount, 0),
      funds: [...funds.entries()].map(([fund, total]) => ({ fund, total })),
    }
  })
}

export function money(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}
