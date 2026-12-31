import { useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { copyText, downloadText } from '../lib/download'
import { todayISO } from '../lib/dates'
import { usePersistentState } from '../lib/storage'
import {
  buildRotation,
  nextWeekdayDates,
  parseDateList,
  rotationCsv,
  rotationText,
  type Volunteer,
} from '../lib/volunteers'

interface SchedulerState {
  startDate: string
  weekday: number
  count: number
  roles: string
  volunteers: string
}

export function VolunteerScheduler() {
  const tool = toolBySlug('volunteer-scheduler')!
  const [state, setState] = usePersistentState<SchedulerState>('freeministrykit:volunteer-scheduler', {
    startDate: todayISO(),
    weekday: 0,
    count: 8,
    roles: 'Greeters\nNursery\nSound/Slides\nHospitality\nPrayer',
    volunteers: 'Ann\nBen\nCara\nDavid\nElena\nFrank',
  })
  const [copied, setCopied] = useState(false)

  const dates = nextWeekdayDates(state.startDate, state.weekday, state.count)
  const roles = state.roles.split('\n').map((item) => item.trim()).filter(Boolean)
  const volunteers: Volunteer[] = state.volunteers
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, blackouts] = line.split('|')
      return { name: name.trim(), blackouts: parseDateList(blackouts ?? '') }
    })
  const assignments = useMemo(() => buildRotation(dates, roles, volunteers), [dates, roles, volunteers])

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <div className="form-grid">
          <label>
            Start date
            <input
              type="date"
              value={state.startDate}
              onChange={(event) => setState({ ...state, startDate: event.target.value })}
            />
          </label>
          <label>
            Weekday
            <select
              value={state.weekday}
              onChange={(event) => setState({ ...state, weekday: Number(event.target.value) })}
            >
              <option value={0}>Sunday</option>
              <option value={3}>Wednesday</option>
            </select>
          </label>
          <label>
            How many dates
            <input
              type="number"
              min={1}
              max={26}
              value={state.count}
              onChange={(event) => setState({ ...state, count: Number(event.target.value) })}
            />
          </label>
        </div>
        <label>
          Roles, one per line
          <textarea rows={5} value={state.roles} onChange={(event) => setState({ ...state, roles: event.target.value })} />
        </label>
        <label>
          Volunteers, one per line. Add blackout dates after a | 
          <textarea
            rows={6}
            value={state.volunteers}
            onChange={(event) => setState({ ...state, volunteers: event.target.value })}
            placeholder={'Ann\nBen | 2026-01-11, 2026-01-18'}
          />
        </label>
        <div className="inline-actions">
          <button type="button" className="btn primary" onClick={() => window.print()}>
            Print
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={async () => setCopied(await copyText(rotationText(assignments)))}
          >
            {copied ? 'Copied' : 'Copy Text'}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => downloadText('freeministrykit-rotation.csv', rotationCsv(assignments), 'text/csv')}
          >
            CSV Export
          </button>
        </div>
      </section>
      <section className="card print-sheet">
        <h2>Rotation</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Role</th>
                <th>Volunteer</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((item) => (
                <tr key={`${item.date}-${item.role}`}>
                  <td>{item.date}</td>
                  <td>{item.role}</td>
                  <td>{item.volunteer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ToolChrome>
  )
}
