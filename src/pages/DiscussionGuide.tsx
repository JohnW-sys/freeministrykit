import { useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import {
  TEMPLATE_LABELS,
  generateDiscussionGuide,
  type DiscussionGuide as Guide,
  type GroupLength,
  type GuideTemplate,
} from '../lib/discussion'
import { usePersistentState } from '../lib/storage'

interface GuideState {
  title: string
  passage: string
  length: GroupLength
  template: GuideTemplate
  guide: Guide | null
  view: 'leader' | 'handout'
}

const INITIAL: GuideState = {
  title: '',
  passage: 'John 15:1-11',
  length: 60,
  template: 'oia',
  guide: null,
  view: 'leader',
}

export function DiscussionGuide() {
  const tool = toolBySlug('discussion-guide')!
  const [state, setState] = usePersistentState<GuideState>('freeministrykit:discussion-guide', INITIAL)
  const [generatedOnce, setGeneratedOnce] = useState(Boolean(state.guide))
  const guide = state.guide

  function generate() {
    const next = generateDiscussionGuide(state)
    setState({ ...state, guide: next, title: next.title })
    setGeneratedOnce(true)
  }

  function updatePrompt(blockId: string, index: number, value: string) {
    if (!guide) return
    setState({
      ...state,
      guide: {
        ...guide,
        blocks: guide.blocks.map((block) =>
          block.id === blockId
            ? {
                ...block,
                prompts: block.prompts.map((prompt, promptIndex) =>
                  promptIndex === index ? value : prompt,
                ),
              }
            : block,
        ),
      },
    })
  }

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <div className="form-grid">
          <label>
            Topic or title
            <input
              value={state.title}
              onChange={(event) => setState({ ...state, title: event.target.value })}
              placeholder="Abide in the Vine"
            />
          </label>
          <label>
            Passage
            <input
              value={state.passage}
              onChange={(event) => setState({ ...state, passage: event.target.value })}
            />
          </label>
          <label>
            Group length
            <select
              value={state.length}
              onChange={(event) =>
                setState({ ...state, length: Number(event.target.value) as GroupLength })
              }
            >
              <option value={45}>45 minutes</option>
              <option value={60}>60 minutes</option>
              <option value={90}>90 minutes</option>
            </select>
          </label>
          <label>
            Template
            <select
              value={state.template}
              onChange={(event) =>
                setState({ ...state, template: event.target.value as GuideTemplate })
              }
            >
              {Object.entries(TEMPLATE_LABELS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="inline-actions">
          <button type="button" className="btn primary" onClick={generate}>
            {generatedOnce ? 'Regenerate guide' : 'Generate guide'}
          </button>
          {guide ? (
            <>
              <button
                type="button"
                className={state.view === 'leader' ? 'btn primary' : 'btn ghost'}
                onClick={() => setState({ ...state, view: 'leader' })}
              >
                Leader Guide
              </button>
              <button
                type="button"
                className={state.view === 'handout' ? 'btn primary' : 'btn ghost'}
                onClick={() => setState({ ...state, view: 'handout' })}
              >
                Printable Member Handout
              </button>
              <button type="button" className="btn ghost" onClick={() => window.print()}>
                Print / PDF
              </button>
            </>
          ) : null}
        </div>
      </section>

      {guide && state.view === 'leader' ? (
        <section className="stack">
          <article className="card">
            <p className="eyebrow">Leader Guide</p>
            <h2>{guide.title}</h2>
            <p className="muted">
              {guide.passage} · {guide.length} minutes · {TEMPLATE_LABELS[guide.template]}
            </p>
          </article>
          {guide.blocks.map((block) => (
            <article className="card stack" key={block.id}>
              <div className="section-head">
                <h3>{block.title}</h3>
                <span className="muted">{block.minutes} min</span>
              </div>
              <p className="tip">{block.tip}</p>
              {block.prompts.map((prompt, index) => (
                <label key={`${block.id}-${index}`}>
                  Prompt {index + 1}
                  <textarea
                    rows={2}
                    value={prompt}
                    onChange={(event) => updatePrompt(block.id, index, event.target.value)}
                  />
                </label>
              ))}
            </article>
          ))}
        </section>
      ) : null}

      {guide && state.view === 'handout' ? (
        <article className="print-sheet handout card">
          <p className="eyebrow">Member handout</p>
          <h2>{guide.title}</h2>
          <p>{guide.passage}</p>
          {guide.blocks.map((block) => (
            <section key={block.id}>
              <h3>{block.title}</h3>
              {block.prompts.map((prompt) => (
                <div className="handout-prompt" key={prompt}>
                  <p>{prompt}</p>
                  <div className="write-line" />
                  <div className="write-line" />
                </div>
              ))}
            </section>
          ))}
        </article>
      ) : null}

      {guide ? (
        <article className="print-sheet print-only handout">
          <h1>{guide.title}</h1>
          <p>
            {guide.passage} · {guide.length} minutes
          </p>
          {state.view === 'leader'
            ? guide.blocks.map((block) => (
                <section key={block.id}>
                  <h2>
                    {block.title} ({block.minutes} min)
                  </h2>
                  <p>
                    <em>{block.tip}</em>
                  </p>
                  <ul>
                    {block.prompts.map((prompt) => (
                      <li key={prompt}>{prompt}</li>
                    ))}
                  </ul>
                </section>
              ))
            : guide.blocks.map((block) => (
                <section key={block.id}>
                  <h2>{block.title}</h2>
                  {block.prompts.map((prompt) => (
                    <div className="handout-prompt" key={prompt}>
                      <p>{prompt}</p>
                      <div className="write-line" />
                      <div className="write-line" />
                    </div>
                  ))}
                </section>
              ))}
        </article>
      ) : null}
    </ToolChrome>
  )
}
