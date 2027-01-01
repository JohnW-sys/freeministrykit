import { useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { GOSPEL_EVENTS, searchGospelEvents, type GospelEvent } from '../data/gospelHarmony'
import { TOPICS, searchTopics, type Topic } from '../data/topicalVerses'
import { copyText } from '../lib/download'
import { downloadBytes, textPdf } from '../lib/pdfTools'

export function ParallelGospels() {
  const tool = toolBySlug('parallel-gospels')!
  const [tab, setTab] = useState<'gospels' | 'topics'>('gospels')
  const [query, setQuery] = useState('')
  const events = useMemo(() => searchGospelEvents(query), [query])
  const topics = useMemo(() => searchTopics(query), [query])
  const [eventId, setEventId] = useState(GOSPEL_EVENTS[0].id)
  const [topicId, setTopicId] = useState(TOPICS[0].id)
  const event = events.find((item) => item.id === eventId) ?? events[0] ?? GOSPEL_EVENTS[0]
  const topic = topics.find((item) => item.id === topicId) ?? topics[0] ?? TOPICS[0]

  async function exportSheet(title: string, lines: string[]) {
    downloadBytes(`freeministrykit-${title.toLowerCase().replace(/\s+/g, '-')}.pdf`, await textPdf(title, lines), 'application/pdf')
  }

  return (
    <ToolChrome tool={tool}>
      <p className="tip">This explorer uses public-domain King James Version text only.</p>
      <div className="chip-row no-print">
        <button type="button" className={tab === 'gospels' ? 'chip active' : 'chip'} onClick={() => setTab('gospels')}>
          Parallel Gospels
        </button>
        <button type="button" className={tab === 'topics' ? 'chip active' : 'chip'} onClick={() => setTab('topics')}>
          Topical Verse Explorer
        </button>
      </div>
      <label className="no-print">
        Search
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search events, topics, or verses" />
      </label>
      {tab === 'gospels' ? (
        <GospelPanel
          events={events}
          event={event}
          onSelect={setEventId}
          onExport={() =>
            void exportSheet(event.title, [
              event.matthew ? `${event.matthew.ref} ${event.matthew.text}` : 'Matthew —',
              event.mark ? `${event.mark.ref} ${event.mark.text}` : 'Mark —',
              event.luke ? `${event.luke.ref} ${event.luke.text}` : 'Luke —',
              event.john ? `${event.john.ref} ${event.john.text}` : 'John —',
            ])
          }
        />
      ) : (
        <TopicPanel
          topics={topics}
          topic={topic}
          onSelect={setTopicId}
          onExport={() =>
            void exportSheet(
              topic.title,
              topic.verses.map((verse) => `${verse.ref} ${verse.text}`),
            )
          }
        />
      )}
    </ToolChrome>
  )
}

function GospelPanel({
  events,
  event,
  onSelect,
  onExport,
}: {
  events: GospelEvent[]
  event: GospelEvent
  onSelect: (id: string) => void
  onExport: () => void
}) {
  return (
    <div className="gospel-layout">
      <aside className="card stack no-print">
        {events.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === event.id ? 'creed-pick active' : 'creed-pick'}
            onClick={() => onSelect(item.id)}
          >
            {item.title}
          </button>
        ))}
      </aside>
      <section className="stack">
        <div className="inline-actions no-print">
          <button type="button" className="btn primary" onClick={onExport}>
            Print / PDF Study Sheet
          </button>
        </div>
        <div className="gospel-grid">
          {(
            [
              ['Matthew', event.matthew],
              ['Mark', event.mark],
              ['Luke', event.luke],
              ['John', event.john],
            ] as const
          ).map(([name, passage]) => (
            <article key={name} className="card">
              <h3>{name}</h3>
              {passage ? (
                <>
                  <p className="eyebrow">{passage.ref}</p>
                  <p>{passage.text}</p>
                </>
              ) : (
                <p className="muted">No parallel passage in this Gospel.</p>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function TopicPanel({
  topics,
  topic,
  onSelect,
  onExport,
}: {
  topics: Topic[]
  topic: Topic
  onSelect: (id: string) => void
  onExport: () => void
}) {
  return (
    <div className="gospel-layout">
      <aside className="card stack no-print">
        {topics.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === topic.id ? 'creed-pick active' : 'creed-pick'}
            onClick={() => onSelect(item.id)}
          >
            {item.title}
          </button>
        ))}
      </aside>
      <section className="stack">
        <div className="inline-actions no-print">
          <button type="button" className="btn primary" onClick={onExport}>
            Printable study sheet
          </button>
        </div>
        {topic.verses.map((verse) => (
          <article key={verse.ref} className="card">
            <p className="eyebrow">{verse.ref} · KJV</p>
            <p>{verse.text}</p>
            <button type="button" className="btn" onClick={() => void copyText(`${verse.ref} ${verse.text}`)}>
              Copy verse
            </button>
          </article>
        ))}
      </section>
    </div>
  )
}
