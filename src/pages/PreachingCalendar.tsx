import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { markerForDate, upcomingSundays } from '../lib/churchCalendar'
import { formatLongDate, todayISO } from '../lib/dates'
import { downloadText } from '../lib/download'
import { downloadBytes, textPdf } from '../lib/pdfTools'
import { usePersistentState } from '../lib/storage'

interface SeriesRow {
  date: string
  speaker: string
  passage: string
  theme: string
}

interface CalendarState {
  startDate: string
  weeks: number
  series: string
  rows: SeriesRow[]
}

function buildRows(startDate: string, weeks: number, previous: SeriesRow[] = []): SeriesRow[] {
  return upcomingSundays(startDate, weeks).map((date) => {
    const existing = previous.find((row) => row.date === date)
    return existing ?? { date, speaker: '', passage: '', theme: '' }
  })
}

export function PreachingCalendar() {
  const tool = toolBySlug('preaching-calendar')!
  const [state, setState] = usePersistentState<CalendarState>('freeministrykit:preaching-calendar', {
    startDate: todayISO(),
    weeks: 8,
    series: 'Gospel of Mark',
    rows: buildRows(todayISO(), 8),
  })

  function refresh(startDate: string, weeks: number) {
    setState({
      ...state,
      startDate,
      weeks,
      rows: buildRows(startDate, weeks, state.rows),
    })
  }

  function updateRow(date: string, key: keyof SeriesRow, value: string) {
    setState({
      ...state,
      rows: state.rows.map((row) => (row.date === date ? { ...row, [key]: value } : row)),
    })
  }

  function ics(): string {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FreeMinistryKit//Preaching Calendar//EN']
    for (const row of state.rows) {
      const stamp = row.date.replaceAll('-', '')
      lines.push(
        'BEGIN:VEVENT',
        `UID:freeministrykit-preach-${stamp}@freeministrykit.local`,
        `DTSTART;VALUE=DATE:${stamp}`,
        `SUMMARY:${row.theme || state.series || 'Sunday sermon'}`,
        `DESCRIPTION:${[row.passage, row.speaker].filter(Boolean).join(' · ')}`,
        'END:VEVENT',
      )
    }
    lines.push('END:VCALENDAR')
    return `${lines.join('\r\n')}\r\n`
  }

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <div className="form-grid">
          <label>
            Start date
            <input
              type="date"
              value={state.startDate}
              onChange={(event) => refresh(event.target.value, state.weeks)}
            />
          </label>
          <label>
            Weeks
            <input
              type="number"
              min={1}
              max={52}
              value={state.weeks}
              onChange={(event) => refresh(state.startDate, Number(event.target.value))}
            />
          </label>
          <label>
            Series name
            <input value={state.series} onChange={(event) => setState({ ...state, series: event.target.value })} />
          </label>
        </div>
        <div className="inline-actions">
          <button type="button" className="btn primary" onClick={() => window.print()}>
            Printable PDF
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => downloadText('freeministrykit-preaching-calendar.ics', ics(), 'text/calendar')}
          >
            Download .ics Calendar File
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() =>
              void textPdf(
                state.series || 'Preaching calendar',
                state.rows.map(
                  (row) =>
                    `${row.date}  ${markerForDate(row.date) || 'Sunday'}  ${row.passage || '—'}  ${row.speaker || '—'}  ${row.theme || ''}`,
                ),
              ).then((bytes) => downloadBytes('freeministrykit-preaching-calendar.pdf', bytes, 'application/pdf'))
            }
          >
            Download PDF
          </button>
        </div>
      </section>
      <section className="card print-sheet">
        <h2>{state.series || 'Preaching calendar'}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Sunday</th>
                <th>Church calendar</th>
                <th>Speaker</th>
                <th>Passage</th>
                <th>Theme</th>
              </tr>
            </thead>
            <tbody>
              {state.rows.map((row) => (
                <tr key={row.date} className={markerForDate(row.date) ? 'marked' : ''}>
                  <td>{formatLongDate(row.date)}</td>
                  <td>{markerForDate(row.date) || '—'}</td>
                  <td>
                    <input
                      className="no-print"
                      value={row.speaker}
                      onChange={(event) => updateRow(row.date, 'speaker', event.target.value)}
                    />
                    <span className="print-only">{row.speaker}</span>
                  </td>
                  <td>
                    <input
                      className="no-print"
                      value={row.passage}
                      onChange={(event) => updateRow(row.date, 'passage', event.target.value)}
                    />
                    <span className="print-only">{row.passage}</span>
                  </td>
                  <td>
                    <input
                      className="no-print"
                      value={row.theme}
                      onChange={(event) => updateRow(row.date, 'theme', event.target.value)}
                    />
                    <span className="print-only">{row.theme}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ToolChrome>
  )
}
