import { useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { CREEDS, creedMatches, creedPlainText } from '../data/creeds'
import { copyText } from '../lib/download'

export function Creeds() {
  const tool = toolBySlug('creeds')!
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(CREEDS[0].id)
  const [responsive, setResponsive] = useState(false)
  const [projection, setProjection] = useState(false)
  const [copied, setCopied] = useState(false)

  const matches = useMemo(() => CREEDS.filter((creed) => creedMatches(creed, query)), [query])
  const creed = matches.find((item) => item.id === activeId) ?? matches[0] ?? CREEDS[0]

  return (
    <ToolChrome tool={tool}>
      <div className={projection ? 'creed-layout projection' : 'creed-layout'}>
        <aside className="card stack no-print">
          <label>
            Search creeds
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a phrase, year, or reference"
            />
          </label>
          <div className="stack">
            {matches.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === creed.id ? 'creed-pick active' : 'creed-pick'}
                onClick={() => setActiveId(item.id)}
              >
                <strong>{item.title}</strong>
                <span>{item.year}</span>
              </button>
            ))}
            {matches.length === 0 ? <p className="muted">No creed matches that search.</p> : null}
          </div>
        </aside>

        <article className={projection ? 'card creed-reader projection-reader print-sheet' : 'card creed-reader print-sheet'}>
          <p className="eyebrow">{creed.year}</p>
          <h2>{creed.title}</h2>
          <p className="lede">{creed.summary}</p>
          <div className="inline-actions no-print">
            <button
              type="button"
              className={responsive ? 'btn primary' : 'btn ghost'}
              onClick={() => setResponsive((value) => !value)}
            >
              Responsive reading
            </button>
            <button
              type="button"
              className={projection ? 'btn primary' : 'btn ghost'}
              onClick={() => setProjection((value) => !value)}
            >
              Projection formatting
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={async () => {
                setCopied(await copyText(creedPlainText(creed)))
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" className="btn ghost" onClick={() => window.print()}>
              Print
            </button>
          </div>

          {creed.sections.map((section) => (
            <section key={section.heading ?? section.lines[0]}>
              {section.heading ? <h3>{section.heading}</h3> : null}
              {section.lines.map((line, index) => {
                if (!responsive) return <p key={line}>{line}</p>
                const [leader, people] = splitResponsive(line)
                return (
                  <p className="responsive-line" key={line}>
                    <span>
                      <strong>{index % 2 === 0 ? 'Leader' : 'People'}.</strong> {leader}
                    </span>
                    {people ? (
                      <span>
                        <strong>{index % 2 === 0 ? 'People' : 'Leader'}.</strong> {people}
                      </span>
                    ) : null}
                  </p>
                )
              })}
            </section>
          ))}

          <section className="no-print">
            <h3>Key Scripture references</h3>
            <ul>
              {creed.scriptures.map((reference) => (
                <li key={reference}>{reference}</li>
              ))}
            </ul>
            <p className="muted">{creed.source}</p>
          </section>
        </article>
      </div>
    </ToolChrome>
  )
}

function splitResponsive(line: string): [string, string | null] {
  const parts = line.split(':')
  if (parts.length < 2) return [line, null]
  return [parts[0].trim(), parts.slice(1).join(':').trim()]
}
