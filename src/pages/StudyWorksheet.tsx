import { useRef } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadText } from '../lib/download'
import { downloadBytes, textPdf } from '../lib/pdfTools'
import {
  INITIAL_WORKSHEET,
  WORKSHEET_FIELDS,
  worksheetLines,
  type WorksheetState,
  type WorksheetTemplate,
} from '../lib/studyWorksheet'
import { usePersistentState } from '../lib/storage'

export function StudyWorksheet() {
  const tool = toolBySlug('study-worksheet')!
  const [state, setState] = usePersistentState<WorksheetState>('freeministrykit:study-worksheet', INITIAL_WORKSHEET)
  const [history, setHistory] = usePersistentState<WorksheetState[]>('freeministrykit:study-worksheet-history', [])
  const fileRef = useRef<HTMLInputElement>(null)
  const fields = WORKSHEET_FIELDS[state.template]

  async function exportPdf(kind: 'blank' | 'filled' | 'packet') {
    if (kind === 'packet') {
      const lines = Array.from({ length: state.weeks }, (_, index) => [
        `Week ${index + 1}`,
        ...worksheetLines({ ...state, passage: '' }, false),
        '',
      ]).flat()
      downloadBytes('freeministrykit-study-packet.pdf', await textPdf('Study Packet', lines), 'application/pdf')
      return
    }
    const title = kind === 'blank' ? 'Blank Study Worksheet' : 'Study Notes'
    downloadBytes(
      `freeministrykit-study-${kind}.pdf`,
      await textPdf(title, worksheetLines(state, kind === 'filled')),
      'application/pdf',
    )
  }

  function saveNotes() {
    setHistory([{ ...state, fields: { ...state.fields } }, ...history].slice(0, 20))
  }

  return (
    <ToolChrome tool={tool}>
      <div className={`tool-layout ${state.largePrint ? 'large-print' : ''}`}>
        <section className="card stack no-print">
          <div className="chip-row">
            {(
              [
                ['soap', 'SOAP'],
                ['inductive', 'Inductive Study'],
                ['sermon', 'Sermon Notes'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={state.template === id ? 'chip active' : 'chip'}
                onClick={() => setState({ ...state, template: id as WorksheetTemplate, fields: {} })}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={state.largePrint}
              onChange={(event) => setState({ ...state, largePrint: event.target.checked })}
            />
            Large Print
          </label>
          <label>
            Passage
            <input value={state.passage} onChange={(event) => setState({ ...state, passage: event.target.value })} />
          </label>
          {fields.map((field) => (
            <label key={field.key}>
              {field.label}
              <textarea
                rows={state.largePrint ? 6 : 4}
                value={state.fields[field.key] ?? ''}
                onChange={(event) =>
                  setState({ ...state, fields: { ...state.fields, [field.key]: event.target.value } })
                }
              />
            </label>
          ))}
          <label>
            Packet weeks
            <input
              type="number"
              min={1}
              max={12}
              value={state.weeks}
              onChange={(event) => setState({ ...state, weeks: Number(event.target.value) || 4 })}
            />
          </label>
          <div className="inline-actions">
            <button type="button" className="btn" onClick={() => void exportPdf('blank')}>
              Blank worksheet PDF
            </button>
            <button type="button" className="btn primary" onClick={() => void exportPdf('filled')}>
              Filled notes PDF
            </button>
            <button type="button" className="btn" onClick={() => void exportPdf('packet')}>
              Multi-week packet PDF
            </button>
            <button type="button" className="btn" onClick={saveNotes}>
              Save notes locally
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() =>
                downloadText(
                  'freeministrykit-study-backup.json',
                  JSON.stringify({ state, history }, null, 2),
                  'application/json',
                )
              }
            >
              Export JSON backup
            </button>
            <button type="button" className="btn ghost" onClick={() => fileRef.current?.click()}>
              Import JSON backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file) return
                void file.text().then((text) => {
                  const parsed = JSON.parse(text) as { state: WorksheetState; history: WorksheetState[] }
                  setState(parsed.state)
                  setHistory(parsed.history ?? [])
                })
              }}
            />
          </div>
        </section>
        <aside className="card stack">
          <h2>Saved notes</h2>
          {history.length === 0 ? <p className="muted">Saved worksheets will appear here.</p> : null}
          {history.map((item, index) => (
            <button key={`${item.passage}-${index}`} type="button" className="creed-pick" onClick={() => setState(item)}>
              <strong>{item.passage || 'Untitled study'}</strong>
              <span>{item.template}</span>
            </button>
          ))}
        </aside>
      </div>
    </ToolChrome>
  )
}
