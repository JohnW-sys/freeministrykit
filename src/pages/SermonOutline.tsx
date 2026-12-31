import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadText, slugify } from '../lib/download'
import {
  DEFAULT_OUTLINE,
  emptyPoint,
  outlineMarkdown,
  outlineSeconds,
  outlineWordCount,
  type SermonOutline as Outline,
} from '../lib/outline'
import { formatDuration } from '../lib/sermon'
import { usePersistentState } from '../lib/storage'

export function SermonOutline() {
  const tool = toolBySlug('sermon-outline')!
  const [outline, setOutline] = usePersistentState<Outline>('freeministrykit:sermon-outline', DEFAULT_OUTLINE)
  const words = outlineWordCount(outline)
  const time = formatDuration(outlineSeconds(outline))

  function update<K extends keyof Outline>(key: K, value: Outline[K]) {
    setOutline({ ...outline, [key]: value })
  }

  function updatePoint(id: string, key: keyof Outline['points'][number], value: string) {
    setOutline({
      ...outline,
      points: outline.points.map((point) => (point.id === id ? { ...point, [key]: value } : point)),
    })
  }

  return (
    <ToolChrome tool={tool}>
      <div className="inline-actions no-print">
        <p className="muted">
          {words} words · about {time} at 135 wpm · auto-saved in this browser
        </p>
        <button type="button" className="btn primary" onClick={() => window.print()}>
          Print-Ready Pulpit Sheet
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() =>
            downloadText(
              `${slugify(outline.title || 'sermon-outline')}.md`,
              outlineMarkdown(outline),
              'text/markdown',
            )
          }
        >
          Download Markdown
        </button>
      </div>

      <div className="tool-layout no-print">
        <section className="card stack">
          <label>
            Title
            <input value={outline.title} onChange={(event) => update('title', event.target.value)} />
          </label>
          <label>
            Passage
            <input
              value={outline.passage}
              onChange={(event) => update('passage', event.target.value)}
            />
          </label>
          <label>
            Big idea
            <textarea
              rows={3}
              value={outline.bigIdea}
              onChange={(event) => update('bigIdea', event.target.value)}
            />
          </label>
          <label>
            Introduction
            <textarea
              rows={5}
              value={outline.introduction}
              onChange={(event) => update('introduction', event.target.value)}
            />
          </label>
        </section>
        <section className="stack">
          {outline.points.map((point, index) => (
            <article className="card stack" key={point.id}>
              <div className="section-head">
                <h2>Point {index + 1}</h2>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() =>
                    setOutline({
                      ...outline,
                      points: outline.points.filter((item) => item.id !== point.id),
                    })
                  }
                >
                  Remove
                </button>
              </div>
              <label>
                Point title
                <input
                  value={point.title}
                  onChange={(event) => updatePoint(point.id, 'title', event.target.value)}
                />
              </label>
              <label>
                Scripture
                <input
                  value={point.scripture}
                  onChange={(event) => updatePoint(point.id, 'scripture', event.target.value)}
                />
              </label>
              <label>
                Illustration
                <textarea
                  rows={3}
                  value={point.illustration}
                  onChange={(event) => updatePoint(point.id, 'illustration', event.target.value)}
                />
              </label>
              <label>
                Application
                <textarea
                  rows={3}
                  value={point.application}
                  onChange={(event) => updatePoint(point.id, 'application', event.target.value)}
                />
              </label>
            </article>
          ))}
          <button
            type="button"
            className="btn ghost"
            onClick={() =>
              setOutline({
                ...outline,
                points: [...outline.points, emptyPoint(`p${Date.now()}`)],
              })
            }
          >
            Add point
          </button>
          <section className="card stack">
            <label>
              Conclusion
              <textarea
                rows={5}
                value={outline.conclusion}
                onChange={(event) => update('conclusion', event.target.value)}
              />
            </label>
          </section>
        </section>
      </div>

      <article className="pulpit-sheet print-sheet">
        <p className="eyebrow">Pulpit sheet</p>
        <h1>{outline.title || 'Untitled sermon'}</h1>
        {outline.passage ? <p className="pulpit-passage">{outline.passage}</p> : null}
        {outline.bigIdea ? (
          <p className="pulpit-idea">
            <strong>Big idea.</strong> {outline.bigIdea}
          </p>
        ) : null}
        <h2>Introduction</h2>
        <p>{outline.introduction || '—'}</p>
        {outline.points.map((point, index) => (
          <section key={point.id}>
            <h2>
              {index + 1}. {point.title || 'Point'}
            </h2>
            {point.scripture ? <p><strong>Scripture.</strong> {point.scripture}</p> : null}
            {point.illustration ? <p><strong>Illustration.</strong> {point.illustration}</p> : null}
            {point.application ? <p><strong>Application.</strong> {point.application}</p> : null}
          </section>
        ))}
        <h2>Conclusion</h2>
        <p>{outline.conclusion || '—'}</p>
      </article>
    </ToolChrome>
  )
}
