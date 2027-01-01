import { useMemo, useRef, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { copyText, downloadText } from '../lib/download'
import { downloadBytes, textPdf } from '../lib/pdfTools'
import {
  PRAYER_CATEGORIES,
  answeredRequests,
  prayerSheetText,
  samplePrayers,
  shareableRequests,
  todayIso,
  type PrayerRequest,
} from '../lib/prayerList'
import { usePersistentState } from '../lib/storage'

export function PrayerList() {
  const tool = toolBySlug('prayer-list')!
  const [requests, setRequests] = usePersistentState<PrayerRequest[]>('freeministrykit:prayer-list', samplePrayers())
  const [view, setView] = useState<'open' | 'answered'>('open')
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [category, setCategory] = useState<(typeof PRAYER_CATEGORIES)[number]>('Church')
  const [copied, setCopied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const visible = useMemo(
    () => (view === 'answered' ? answeredRequests(requests) : requests.filter((item) => !item.answered)),
    [requests, view],
  )

  function addRequest() {
    if (!title.trim()) return
    setRequests([
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        details: details.trim(),
        category,
        dateAdded: todayIso(),
        followUp: '',
        shareable: true,
        answered: false,
        answeredDate: '',
        praiseNote: '',
      },
      ...requests,
    ])
    setTitle('')
    setDetails('')
  }

  function update(id: string, patch: Partial<PrayerRequest>) {
    setRequests(requests.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  return (
    <ToolChrome tool={tool}>
      <p className="tip">Prayer requests stay strictly on this device. Nothing is uploaded.</p>
      <div className="tool-layout">
        <section className="card stack no-print">
          <label>
            Request
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Pray for..." />
          </label>
          <label>
            Details
            <textarea rows={3} value={details} onChange={(event) => setDetails(event.target.value)} />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value as typeof category)}>
              {PRAYER_CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button type="button" className="btn primary" onClick={addRequest}>
            Add request
          </button>
          <div className="chip-row">
            <button type="button" className={view === 'open' ? 'chip active' : 'chip'} onClick={() => setView('open')}>
              Open requests
            </button>
            <button
              type="button"
              className={view === 'answered' ? 'chip active' : 'chip'}
              onClick={() => setView('answered')}
            >
              Answered Prayers
            </button>
          </div>
          <div className="inline-actions">
            <button
              type="button"
              className="btn"
              onClick={() =>
                void textPdf('Shareable Prayer Sheet', prayerSheetText(requests).split('\n')).then((bytes) =>
                  downloadBytes('freeministrykit-prayer-sheet.pdf', bytes, 'application/pdf'),
                )
              }
            >
              Print shareable PDF
            </button>
            <button
              type="button"
              className="btn"
              onClick={() =>
                void copyText(prayerSheetText(requests)).then((ok) => {
                  if (ok) setCopied(true)
                })
              }
            >
              {copied ? 'Copied!' : 'Copy shareable sheet'}
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => downloadText('freeministrykit-prayer-backup.json', JSON.stringify(requests, null, 2), 'application/json')}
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
                void file.text().then((text) => setRequests(JSON.parse(text) as PrayerRequest[]))
              }}
            />
          </div>
        </section>
        <aside className="stack">
          {visible.map((item) => (
            <article key={item.id} className="card stack">
              <p className="eyebrow">
                {item.category} · {item.dateAdded}
              </p>
              <h3>{item.title}</h3>
              <p>{item.details}</p>
              <label>
                Follow-up notes
                <textarea
                  rows={2}
                  value={item.followUp}
                  onChange={(event) => update(item.id, { followUp: event.target.value })}
                />
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  checked={item.shareable}
                  onChange={(event) => update(item.id, { shareable: event.target.checked })}
                />
                Shareable
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  checked={item.answered}
                  onChange={(event) =>
                    update(item.id, {
                      answered: event.target.checked,
                      answeredDate: event.target.checked ? todayIso() : '',
                    })
                  }
                />
                Answered
              </label>
              {item.answered ? (
                <label>
                  Praise note
                  <textarea
                    rows={2}
                    value={item.praiseNote}
                    onChange={(event) => update(item.id, { praiseNote: event.target.value })}
                  />
                </label>
              ) : null}
              {item.answeredDate ? <p className="muted">Answered {item.answeredDate}</p> : null}
            </article>
          ))}
          <p className="muted">{shareableRequests(requests).length} shareable open requests</p>
        </aside>
      </div>
    </ToolChrome>
  )
}
