import { useMemo, useState, type DragEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useHub } from '../components/Layout'
import { SeoHead } from '../components/SeoHead'
import { ToolIcon } from '../components/ToolIcon'
import { HOME_SEO } from '../data/seo'
import {
  CATEGORIES,
  COMMON_TASKS,
  TOOLS,
  featuredTools,
  fileKind,
  toolsForFile,
  type ToolCategory,
  type ToolMeta,
} from '../data/tools'
import { readRecent, setPendingFiles } from '../lib/fileHandoff'
import { homeJsonLd } from '../lib/seo'
import { countWords, estimateSeconds, formatDuration } from '../lib/sermon'

export function Home() {
  const { query, favorites, toggleFavorite } = useHub()
  const [params] = useSearchParams()
  const panel = params.get('panel')
  const [category, setCategory] = useState<'all' | ToolCategory>('all')
  const [dropped, setDropped] = useState<File[]>([])
  const [dropActive, setDropActive] = useState(false)
  const [tryText, setTryText] = useState(
    'The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.',
  )
  const navigate = useNavigate()
  const recentSlugs = readRecent()

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return TOOLS.filter((tool) => {
      const inCategory = category === 'all' || tool.category === category
      const haystack = `${tool.name} ${tool.description} ${tool.audience} ${tool.short}`.toLowerCase()
      return inCategory && (!needle || haystack.includes(needle))
    })
  }, [category, query])

  const savedTools = TOOLS.filter((tool) => favorites.includes(tool.slug))
  const recentTools = recentSlugs
    .map((slug) => TOOLS.find((tool) => tool.slug === slug))
    .filter((tool): tool is ToolMeta => Boolean(tool))
  const matches = dropped[0] ? toolsForFile(dropped[0]) : []
  const tryWords = countWords(tryText)
  const tryTime = formatDuration(estimateSeconds(tryWords, 135))

  function acceptFiles(list: FileList | File[] | null) {
    if (!list || list.length === 0) return
    const files = [...list].filter((file) => fileKind(file))
    setDropped(files)
  }

  function openWithFiles(tool: ToolMeta) {
    setPendingFiles(dropped)
    navigate(tool.path)
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDropActive(false)
    acceptFiles(event.dataTransfer.files)
  }

  const jsonLd = useMemo(() => homeJsonLd(), [])

  return (
    <div className="wrap home">
      <SeoHead page={HOME_SEO} jsonLd={jsonLd} />
      <section className="hero">
        <p className="eyebrow">FreeMinistryKit</p>
        <h1>Church tools that stay on your device</h1>
        <p className="lede">
          Free browser tools for pastors, small-group leaders & everyday Bible readers.
        </p>
        <div className="value-pills">
          <span>100% free</span>
          <span>Runs in your browser</span>
          <span>No sign-up</span>
          <span>Files stay on your device</span>
        </div>
      </section>

      <section
        className={dropActive ? 'dropzone home-drop active' : 'dropzone home-drop'}
        onDragOver={(event) => {
          event.preventDefault()
          setDropActive(true)
        }}
        onDragLeave={() => setDropActive(false)}
        onDrop={onDrop}
      >
        <div>
          <p className="eyebrow">Smart launcher</p>
          <h2>Drop any file</h2>
          <p className="muted">
            Drop a PDF, image, or text file. FreeMinistryKit suggests matching tools and opens the one you
            pick with the file already loaded.
          </p>
        </div>
        <label className="btn primary file-pick">
          Choose a file
          <input
            type="file"
            accept="application/pdf,image/*,text/plain,.txt,.md,.csv"
            multiple
            hidden
            onChange={(event) => acceptFiles(event.target.files)}
          />
        </label>
        {dropped.length > 0 ? (
          <div className="match-panel">
            <p>
              <strong>{dropped.map((file) => file.name).join(', ')}</strong>
              {matches.length ? ' can open in:' : ' is not a PDF, image, or text file.'}
            </p>
            <div className="chip-row">
              {matches.map((tool) => (
                <button key={tool.slug} type="button" className="chip" onClick={() => openWithFiles(tool)}>
                  {tool.short}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="try-now card">
        <div>
          <p className="eyebrow">Try it now</p>
          <h2>Sermon time estimator</h2>
          <p className="muted">Paste a few lines and see speaking time at 135 words per minute.</p>
        </div>
        <label>
          <span className="sr-only">Sermon excerpt</span>
          <textarea rows={4} value={tryText} onChange={(event) => setTryText(event.target.value)} />
        </label>
        <div className="try-stats">
          <div>
            <span>Words</span>
            <strong>{tryWords}</strong>
          </div>
          <div>
            <span>Speaking time</span>
            <strong>{tryTime}</strong>
          </div>
          <Link className="btn ghost" to="/tools/sermon-length">
            Open full calculator
          </Link>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Featured tools</h2>
          <p className="muted">The Sunday-morning set.</p>
        </div>
        <div className="featured-grid">
          {featuredTools().map((tool) => (
            <Link key={tool.slug} className="featured-card card" to={tool.path}>
              <span className="featured-num">{String(tool.featured).padStart(2, '0')}</span>
              <ToolIcon slug={tool.slug} />
              <strong>{tool.short}</strong>
              <span className="muted">{tool.description}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Common tasks</h2>
        </div>
        <div className="task-pills">
          {COMMON_TASKS.map((task) => (
            <Link key={task.path} className="chip" to={task.path}>
              {task.label}
            </Link>
          ))}
        </div>
      </section>

      {panel === 'saved' ? (
        <ToolSection
          title="Saved tools"
          empty="Star a tool to keep it here."
          tools={savedTools}
          favorites={favorites}
          onToggle={toggleFavorite}
        />
      ) : null}

      {panel === 'recent' ? (
        <ToolSection
          title="Recent tools"
          empty="Open a tool and it will show up here."
          tools={recentTools}
          favorites={favorites}
          onToggle={toggleFavorite}
        />
      ) : null}

      <section id="tools">
        <div className="section-head">
          <h2>Tool library</h2>
          <p className="muted">{TOOLS.length} tools, grouped for church work.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Tool categories">
          {CATEGORIES.map((item) => {
            const count =
              item.id === 'all' ? TOOLS.length : TOOLS.filter((tool) => tool.category === item.id).length
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={category === item.id}
                className={category === item.id ? 'tab active' : 'tab'}
                onClick={() => setCategory(item.id)}
              >
                {item.label} ({count})
              </button>
            )
          })}
        </div>
        {visible.length === 0 ? (
          <p className="empty">No tools match that search. Try another word or category.</p>
        ) : (
          <div className="tool-grid">
            {visible.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                pinned={favorites.includes(tool.slug)}
                onToggle={() => toggleFavorite(tool.slug)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="card request-callout">
        <p>
          Missing a tool you need?{' '}
          <Link to="/request">Suggest a new tool or feature →</Link>
        </p>
      </section>
    </div>
  )
}

function ToolSection({
  title,
  empty,
  tools,
  favorites,
  onToggle,
}: {
  title: string
  empty: string
  tools: ToolMeta[]
  favorites: string[]
  onToggle: (slug: string) => void
}) {
  return (
    <section>
      <h2>{title}</h2>
      {tools.length === 0 ? (
        <p className="empty">{empty}</p>
      ) : (
        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              pinned={favorites.includes(tool.slug)}
              onToggle={() => onToggle(tool.slug)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

function ToolCard({
  tool,
  pinned,
  onToggle,
}: {
  tool: ToolMeta
  pinned: boolean
  onToggle: () => void
}) {
  return (
    <article className="tool-card card">
      <div className="tool-card-top">
        <ToolIcon slug={tool.slug} />
        <button
          type="button"
          className={pinned ? 'pin active' : 'pin'}
          aria-pressed={pinned}
          aria-label={pinned ? `Unstar ${tool.short}` : `Star ${tool.short}`}
          onClick={onToggle}
        >
          {pinned ? '★' : '☆'}
        </button>
      </div>
      <h3>
        <Link to={tool.path}>{tool.name}</Link>
      </h3>
      <p>{tool.description}</p>
    </article>
  )
}
