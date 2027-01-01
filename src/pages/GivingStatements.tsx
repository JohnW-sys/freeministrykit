import { useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBytes } from '../lib/pdfTools'
import { givingStatementsPdf } from '../lib/givingPdf'
import {
  DEFAULT_ACKNOWLEDGMENT,
  SAMPLE_GIVING_CSV,
  groupDonors,
  guessColumnMap,
  money,
  parseCsv,
  rowsFromTable,
  type ColumnMap,
} from '../lib/givingStatements'
import { usePersistentState } from '../lib/storage'

interface GivingMeta {
  churchName: string
  churchAddress: string
  taxYear: string
  ein: string
  acknowledgment: string
}

const INITIAL_META: GivingMeta = {
  churchName: 'Sample Community Church',
  churchAddress: '100 Example Road',
  taxYear: '2026',
  ein: '',
  acknowledgment: DEFAULT_ACKNOWLEDGMENT,
}

export function GivingStatements() {
  const tool = toolBySlug('giving-statements')!
  const [csv, setCsv] = usePersistentState('freeministrykit:giving-csv', SAMPLE_GIVING_CSV)
  const [meta, setMeta] = usePersistentState<GivingMeta>('freeministrykit:giving-meta', INITIAL_META)
  const table = useMemo(() => parseCsv(csv), [csv])
  const [map, setMap] = useState<ColumnMap>(() => guessColumnMap(table[0] ?? []))
  const rows = useMemo(() => rowsFromTable(table, map), [table, map])
  const donors = useMemo(() => groupDonors(rows), [rows])
  const headers = table[0] ?? []

  async function downloadAll() {
    downloadBytes('freeministrykit-giving-statements.pdf', await givingStatementsPdf(donors, meta), 'application/pdf')
  }

  async function downloadOne(index: number) {
    const donor = donors[index]
    downloadBytes(
      `freeministrykit-${donor.donor.replace(/\s+/g, '-').toLowerCase()}-statement.pdf`,
      await givingStatementsPdf([donor], meta),
      'application/pdf',
    )
  }

  return (
    <ToolChrome tool={tool}>
      <p className="tip">
        Donor names, amounts, and addresses stay on this device. Nothing is uploaded.
      </p>
      <div className="tool-layout">
        <section className="card stack no-print">
          <label>
            Paste spreadsheet rows or CSV
            <textarea rows={8} value={csv} onChange={(event) => setCsv(event.target.value)} />
          </label>
          <div className="inline-actions">
            <label className="btn file-pick">
              Upload CSV
              <input
                type="file"
                accept=".csv,text/csv,text/plain"
                hidden
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (!file) return
                  void file.text().then((text) => {
                    setCsv(text)
                    setMap(guessColumnMap(parseCsv(text)[0] ?? []))
                  })
                }}
              />
            </label>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCsv(SAMPLE_GIVING_CSV)
                setMap(guessColumnMap(parseCsv(SAMPLE_GIVING_CSV)[0] ?? []))
              }}
            >
              Load sample data
            </button>
          </div>
          <div className="form-grid mapping-grid">
            {(
              [
                ['date', 'Date'],
                ['donor', 'Donor Name'],
                ['amount', 'Amount'],
                ['fund', 'Fund / Category'],
                ['address', 'Donor Address'],
                ['email', 'Email'],
              ] as const
            ).map(([key, label]) => (
              <label key={key}>
                {label}
                <select
                  value={map[key]}
                  onChange={(event) => setMap({ ...map, [key]: Number(event.target.value) })}
                >
                  {key === 'address' || key === 'email' ? <option value={-1}>Not in file</option> : null}
                  {headers.map((header, index) => (
                    <option key={`${header}-${index}`} value={index}>
                      {header || `Column ${index + 1}`}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <label>
            Church name
            <input value={meta.churchName} onChange={(event) => setMeta({ ...meta, churchName: event.target.value })} />
          </label>
          <label>
            Church address
            <input
              value={meta.churchAddress}
              onChange={(event) => setMeta({ ...meta, churchAddress: event.target.value })}
            />
          </label>
          <label>
            Tax year
            <input value={meta.taxYear} onChange={(event) => setMeta({ ...meta, taxYear: event.target.value })} />
          </label>
          <label>
            EIN (optional)
            <input value={meta.ein} onChange={(event) => setMeta({ ...meta, ein: event.target.value })} />
          </label>
          <label>
            IRS acknowledgment wording
            <textarea
              rows={4}
              value={meta.acknowledgment}
              onChange={(event) => setMeta({ ...meta, acknowledgment: event.target.value })}
            />
          </label>
          <p className="muted">Confirm the exact tax wording with your church treasurer or accountant.</p>
          <button type="button" className="btn primary" onClick={() => void downloadAll()} disabled={!donors.length}>
            Download combined PDF
          </button>
        </section>
        <aside className="stack">
          {donors.map((donor, index) => (
            <article key={donor.donor} className="statement-preview">
              <h3>{donor.donor}</h3>
              <p>
                {donor.rows.length} gifts · {money(donor.total)}
              </p>
              {donor.funds.map((fund) => (
                <p key={fund.fund}>
                  {fund.fund}: {money(fund.total)}
                </p>
              ))}
              <button type="button" className="btn" onClick={() => void downloadOne(index)}>
                Download this donor PDF
              </button>
            </article>
          ))}
        </aside>
      </div>
    </ToolChrome>
  )
}
