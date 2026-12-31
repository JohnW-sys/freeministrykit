import { useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { copyText } from '../lib/download'
import {
  DEFAULT_SERVICE_ITEMS,
  buildSchedule,
  formatClock,
  parseClock,
  schedulePlainText,
  totalDuration,
  type ServiceItem,
} from '../lib/orderOfService'
import { usePersistentState } from '../lib/storage'

interface ServiceState {
  title: string
  startTime: string
  items: ServiceItem[]
}

const INITIAL: ServiceState = {
  title: 'Sunday Gathering',
  startTime: '10:00',
  items: DEFAULT_SERVICE_ITEMS,
}

export function OrderOfService() {
  const tool = toolBySlug('order-of-service')!
  const [state, setState] = usePersistentState<ServiceState>('freeministrykit:order-of-service', INITIAL)
  const [copied, setCopied] = useState(false)
  const schedule = buildSchedule(state.startTime, state.items)
  const total = totalDuration(state.items)

  function updateItem(id: string, patch: Partial<ServiceItem>) {
    setState({
      ...state,
      items: state.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    })
  }

  function move(id: string, direction: -1 | 1) {
    const index = state.items.findIndex((item) => item.id === id)
    const next = index + direction
    if (index < 0 || next < 0 || next >= state.items.length) return
    const items = [...state.items]
    const [removed] = items.splice(index, 1)
    items.splice(next, 0, removed)
    setState({ ...state, items })
  }

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <div className="form-grid">
          <label>
            Service title
            <input
              value={state.title}
              onChange={(event) => setState({ ...state, title: event.target.value })}
            />
          </label>
          <label>
            Start time
            <input
              type="time"
              value={state.startTime}
              onChange={(event) => setState({ ...state, startTime: event.target.value })}
            />
          </label>
        </div>
        <p className="muted">
          Starts at {formatClock(parseClock(state.startTime))} · total {total} minutes · ends at{' '}
          {formatClock(parseClock(state.startTime) + total)}
        </p>
        <div className="inline-actions">
          <button type="button" className="btn primary" onClick={() => window.print()}>
            Print / PDF Run Sheet
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={async () => {
              const ok = await copyText(schedulePlainText(state.title, state.startTime, state.items))
              setCopied(ok)
            }}
          >
            {copied ? 'Copied' : 'Copy Plain Text'}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() =>
              setState({
                ...state,
                items: [
                  ...state.items,
                  {
                    id: `item-${Date.now()}`,
                    title: 'Custom item',
                    leader: '',
                    notes: '',
                    duration: 5,
                  },
                ],
              })
            }
          >
            Add item
          </button>
        </div>
      </section>

      <section className="stack no-print">
        {schedule.map((item, index) => (
          <article className="card service-row" key={item.id}>
            <div className="service-time">
              <strong>{item.rangeLabel}</strong>
              <span>{item.duration} min</span>
            </div>
            <div className="stack">
              <label>
                Element
                <input
                  value={item.title}
                  onChange={(event) => updateItem(item.id, { title: event.target.value })}
                />
              </label>
              <div className="form-grid">
                <label>
                  Leader / owner
                  <input
                    value={item.leader}
                    onChange={(event) => updateItem(item.id, { leader: event.target.value })}
                  />
                </label>
                <label>
                  Duration (minutes)
                  <input
                    type="number"
                    min={0}
                    value={item.duration}
                    onChange={(event) =>
                      updateItem(item.id, { duration: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
              <label>
                Notes
                <input
                  value={item.notes}
                  onChange={(event) => updateItem(item.id, { notes: event.target.value })}
                />
              </label>
              <div className="inline-actions">
                <button type="button" className="btn ghost" onClick={() => move(item.id, -1)} disabled={index === 0}>
                  Move up
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => move(item.id, 1)}
                  disabled={index === schedule.length - 1}
                >
                  Move down
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() =>
                    setState({ ...state, items: state.items.filter((entry) => entry.id !== item.id) })
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <article className="print-sheet run-sheet">
        <h1>{state.title}</h1>
        <p>
          {formatClock(parseClock(state.startTime))} start · {total} minutes
        </p>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Element</th>
              <th>Leader</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item) => (
              <tr key={item.id}>
                <td>{item.rangeLabel}</td>
                <td>{item.title}</td>
                <td>{item.leader || '—'}</td>
                <td>{item.notes || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </ToolChrome>
  )
}
