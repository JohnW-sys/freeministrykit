import { useRef } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { BULLETIN_TEMPLATES, bulletinPages, type BulletinState, type BulletinTemplate } from '../lib/bulletin'
import { bulletinBookletPdf, bulletinLetterPdf } from '../lib/bulletinPdf'
import { downloadText } from '../lib/download'
import { downloadBytes } from '../lib/pdfTools'
import { usePersistentState } from '../lib/storage'

export function ChurchBulletin() {
  const tool = toolBySlug('church-bulletin')!
  const [state, setState] = usePersistentState<BulletinState>(
    'freeministrykit:church-bulletin',
    BULLETIN_TEMPLATES.sunday,
  )
  const fileRef = useRef<HTMLInputElement>(null)
  const pages = bulletinPages(state)

  function applyTemplate(template: BulletinTemplate) {
    setState(BULLETIN_TEMPLATES[template])
  }

  async function downloadLetter() {
    downloadBytes('freeministrykit-bulletin-letter.pdf', await bulletinLetterPdf(state), 'application/pdf')
  }

  async function downloadBooklet() {
    downloadBytes('freeministrykit-bulletin-booklet.pdf', await bulletinBookletPdf(state), 'application/pdf')
  }

  function exportJson() {
    downloadText('freeministrykit-bulletin-backup.json', JSON.stringify(state, null, 2), 'application/json')
  }

  async function importJson(file: File | undefined) {
    if (!file) return
    const parsed = JSON.parse(await file.text()) as BulletinState
    setState({ ...BULLETIN_TEMPLATES.sunday, ...parsed })
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack no-print">
          <div className="chip-row">
            {(
              [
                ['sunday', 'Weekly Sunday Bulletin'],
                ['funeral', 'Funeral / Memorial Program'],
                ['wedding', 'Wedding Program'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={state.template === id ? 'chip active' : 'chip'}
                onClick={() => applyTemplate(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <label>
            Church name
            <input value={state.churchName} onChange={(event) => setState({ ...state, churchName: event.target.value })} />
          </label>
          <label>
            Date
            <input value={state.date} onChange={(event) => setState({ ...state, date: event.target.value })} />
          </label>
          <label>
            Title or theme
            <input value={state.title} onChange={(event) => setState({ ...state, title: event.target.value })} />
          </label>
          <label>
            Scripture verse
            <input value={state.scripture} onChange={(event) => setState({ ...state, scripture: event.target.value })} />
          </label>
          <label>
            Order of worship
            <textarea rows={6} value={state.order} onChange={(event) => setState({ ...state, order: event.target.value })} />
          </label>
          <label>
            Announcements
            <textarea
              rows={4}
              value={state.announcements}
              onChange={(event) => setState({ ...state, announcements: event.target.value })}
            />
          </label>
          <label>
            Sermon notes or outline
            <textarea
              rows={4}
              value={state.sermonNotes}
              onChange={(event) => setState({ ...state, sermonNotes: event.target.value })}
            />
          </label>
          <label>
            Church contact info
            <textarea rows={3} value={state.contact} onChange={(event) => setState({ ...state, contact: event.target.value })} />
          </label>
          <div className="inline-actions">
            <button type="button" className="btn primary" onClick={() => void downloadLetter()}>
              Single-Sheet Letter PDF
            </button>
            <button type="button" className="btn" onClick={() => void downloadBooklet()}>
              Folded Half-Letter Booklet
            </button>
            <button type="button" className="btn ghost" onClick={exportJson}>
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
              onChange={(event) => void importJson(event.target.files?.[0])}
            />
          </div>
        </section>
        <aside className="bulletin-preview">
          {pages.map((lines, index) => (
            <div key={index} className="stack" style={{ marginBottom: '1rem' }}>
              <p className="eyebrow">Page {index + 1}</p>
              {lines.map((line, lineIndex) => (
                <p key={`${index}-${lineIndex}`}>{line || '\u00a0'}</p>
              ))}
            </div>
          ))}
        </aside>
      </div>
    </ToolChrome>
  )
}
