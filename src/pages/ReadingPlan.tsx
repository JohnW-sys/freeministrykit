import { BIBLE_BOOKS, SCOPE_LABELS, type PlanScope } from '../data/bible'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { todayISO, formatLongDate } from '../lib/dates'
import { downloadText } from '../lib/download'
import { buildReadingPlanICS } from '../lib/ics'
import { buildReadingPlan, planSignature, type PlanOptions } from '../lib/readingPlan'
import { usePersistentState } from '../lib/storage'

const WEEKDAYS = [
  { id: 0, label: 'Sun' },
  { id: 1, label: 'Mon' },
  { id: 2, label: 'Tue' },
  { id: 3, label: 'Wed' },
  { id: 4, label: 'Thu' },
  { id: 5, label: 'Fri' },
  { id: 6, label: 'Sat' },
]

interface ReadingState extends PlanOptions {
  completed: Record<string, number[]>
}

const INITIAL: ReadingState = {
  scope: 'whole',
  customBookIds: [],
  startDate: todayISO(),
  weekdays: [0, 1, 2, 3, 4, 5, 6],
  mode: 'duration',
  chaptersPerDay: 4,
  targetDays: 365,
  completed: {},
}

export function ReadingPlan() {
  const tool = toolBySlug('reading-plan')!
  const [state, setState] = usePersistentState<ReadingState>('freeministrykit:reading-plan', {
    ...INITIAL,
    startDate: todayISO(),
  })
  const options: PlanOptions = {
    scope: state.scope,
    customBookIds: state.customBookIds,
    startDate: state.startDate,
    weekdays: state.weekdays,
    mode: state.mode,
    chaptersPerDay: state.chaptersPerDay,
    targetDays: state.targetDays,
  }
  const plan = buildReadingPlan(options)
  const signature = planSignature(options)
  const done = new Set(state.completed[signature] ?? [])
  const progress = plan.days.length === 0 ? 0 : Math.round((done.size / plan.days.length) * 100)

  function toggleDay(dayNumber: number) {
    const current = new Set(state.completed[signature] ?? [])
    if (current.has(dayNumber)) current.delete(dayNumber)
    else current.add(dayNumber)
    setState({
      ...state,
      completed: { ...state.completed, [signature]: [...current] },
    })
  }

  function toggleWeekday(id: number) {
    const weekdays = state.weekdays.includes(id)
      ? state.weekdays.filter((day) => day !== id)
      : [...state.weekdays, id]
    setState({ ...state, weekdays })
  }

  function toggleBook(id: string) {
    const customBookIds = state.customBookIds.includes(id)
      ? state.customBookIds.filter((bookId) => bookId !== id)
      : [...state.customBookIds, id]
    setState({ ...state, customBookIds, scope: 'custom' })
  }

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <div className="form-grid">
          <label>
            Scope
            <select
              value={state.scope}
              onChange={(event) => setState({ ...state, scope: event.target.value as PlanScope })}
            >
              {Object.entries(SCOPE_LABELS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Start date
            <input
              type="date"
              value={state.startDate}
              onChange={(event) => setState({ ...state, startDate: event.target.value })}
            />
          </label>
          <label>
            Plan by
            <select
              value={state.mode}
              onChange={(event) =>
                setState({ ...state, mode: event.target.value as PlanOptions['mode'] })
              }
            >
              <option value="duration">Target duration</option>
              <option value="chapters">Chapters per day</option>
            </select>
          </label>
          {state.mode === 'duration' ? (
            <label>
              Target days
              <select
                value={state.targetDays}
                onChange={(event) => setState({ ...state, targetDays: Number(event.target.value) })}
              >
                {[30, 90, 180, 365].map((days) => (
                  <option key={days} value={days}>
                    {days} days
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label>
              Chapters per day
              <input
                type="number"
                min={1}
                max={50}
                value={state.chaptersPerDay}
                onChange={(event) =>
                  setState({ ...state, chaptersPerDay: Number(event.target.value) })
                }
              />
            </label>
          )}
        </div>

        <fieldset>
          <legend>Days of the week to read</legend>
          <div className="chip-row">
            {WEEKDAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                className={state.weekdays.includes(day.id) ? 'chip active' : 'chip'}
                onClick={() => toggleWeekday(day.id)}
              >
                {day.label}
              </button>
            ))}
          </div>
        </fieldset>

        {state.scope === 'custom' ? (
          <div className="book-grid">
            {BIBLE_BOOKS.map((book) => (
              <label key={book.id} className="check">
                <input
                  type="checkbox"
                  checked={state.customBookIds.includes(book.id)}
                  onChange={() => toggleBook(book.id)}
                />
                {book.name}
              </label>
            ))}
          </div>
        ) : null}

        <p className="muted">
          {plan.chapterTotal} chapters · {plan.days.length} reading days · {progress}% complete
          {plan.note ? ` · ${plan.note}` : ''}
        </p>
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="inline-actions">
          <button type="button" className="btn primary" onClick={() => window.print()}>
            Printable Checklist
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() =>
              downloadText(
                'freeministrykit-reading-plan.ics',
                buildReadingPlanICS(plan.days),
                'text/calendar',
              )
            }
          >
            Download .ics Calendar File
          </button>
        </div>
      </section>

      <section className="card print-sheet">
        <h2>Day-by-day schedule</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Done</th>
                <th>Day</th>
                <th>Date</th>
                <th>Reading</th>
              </tr>
            </thead>
            <tbody>
              {plan.days.map((day) => (
                <tr key={day.dayNumber} className={done.has(day.dayNumber) ? 'done' : ''}>
                  <td>
                    <input
                      type="checkbox"
                      checked={done.has(day.dayNumber)}
                      onChange={() => toggleDay(day.dayNumber)}
                      aria-label={`Mark day ${day.dayNumber} complete`}
                    />
                  </td>
                  <td>{day.dayNumber}</td>
                  <td>{formatLongDate(day.date)}</td>
                  <td>{day.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ToolChrome>
  )
}
