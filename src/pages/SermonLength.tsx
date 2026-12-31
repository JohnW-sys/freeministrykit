import { useCallback } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import {
  PACING_PRESETS,
  SAMPLE_SERMON,
  compareTarget,
  countWords,
  detectSections,
  estimateSeconds,
  formatDuration,
} from '../lib/sermon'
import { usePersistentState } from '../lib/storage'
import { usePendingText } from '../lib/usePendingFiles'

interface SermonLengthState {
  text: string
  preset: string
  customWpm: number
  targetMinutes: number
}

const INITIAL: SermonLengthState = {
  text: SAMPLE_SERMON,
  preset: 'conversational',
  customWpm: 140,
  targetMinutes: 30,
}

export function SermonLength() {
  const tool = toolBySlug('sermon-length')!
  const [state, setState] = usePersistentState('freeministrykit:sermon-length', INITIAL)
  const loadDroppedText = useCallback(
    (text: string) => setState((current) => ({ ...current, text })),
    [setState],
  )
  usePendingText(loadDroppedText)
  const wpm =
    state.preset === 'custom'
      ? Math.max(60, state.customWpm || 140)
      : (PACING_PRESETS.find((item) => item.id === state.preset)?.wpm ?? 135)
  const words = countWords(state.text)
  const seconds = estimateSeconds(words, wpm)
  const comparison = compareTarget(seconds, state.targetMinutes)
  const sections = detectSections(state.text)

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack">
          <label>
            Manuscript or outline
            <textarea
              rows={18}
              value={state.text}
              onChange={(event) => setState({ ...state, text: event.target.value })}
              placeholder="Paste your sermon here. Use # headings, numbered points, or ALL CAPS lines for sections."
            />
          </label>
          <div className="inline-actions">
            <button
              type="button"
              className="btn ghost"
              onClick={() => setState({ ...state, text: SAMPLE_SERMON })}
            >
              Load sample
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setState({ ...state, text: '' })}
            >
              Clear
            </button>
          </div>
        </section>

        <aside className="stack">
          <section className="card stack">
            <h2>Pacing</h2>
            <div className="chip-row">
              {PACING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={state.preset === preset.id ? 'chip active' : 'chip'}
                  onClick={() => setState({ ...state, preset: preset.id })}
                >
                  {preset.label} {preset.wpm} wpm
                </button>
              ))}
              <button
                type="button"
                className={state.preset === 'custom' ? 'chip active' : 'chip'}
                onClick={() => setState({ ...state, preset: 'custom' })}
              >
                Custom
              </button>
            </div>
            {state.preset === 'custom' ? (
              <label>
                Custom words per minute
                <input
                  type="number"
                  min={60}
                  max={240}
                  value={state.customWpm}
                  onChange={(event) =>
                    setState({ ...state, customWpm: Number(event.target.value) })
                  }
                />
              </label>
            ) : null}
            <label>
              Target length (minutes)
              <input
                type="number"
                min={1}
                max={120}
                value={state.targetMinutes}
                onChange={(event) =>
                  setState({ ...state, targetMinutes: Number(event.target.value) })
                }
              />
            </label>
          </section>

          <section className="card stats">
            <div>
              <span>Words</span>
              <strong>{words}</strong>
            </div>
            <div>
              <span>Estimated time</span>
              <strong>{formatDuration(seconds)}</strong>
            </div>
            <div>
              <span>Vs {state.targetMinutes} min</span>
              <strong className={comparison.status}>{comparison.label}</strong>
            </div>
          </section>
        </aside>
      </div>

      <section className="card">
        <h2>Section breakdown</h2>
        <p className="muted">
          Headings are detected from markdown `#` lines, numbered points, or short ALL CAPS lines.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Section</th>
                <th>Words</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {sections.map((section) => (
                <tr key={section.title + section.words}>
                  <td>{section.title}</td>
                  <td>{section.words}</td>
                  <td>{formatDuration(estimateSeconds(section.words, wpm))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ToolChrome>
  )
}
