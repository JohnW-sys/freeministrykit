import { useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { STARTER_VERSES, type MemoryVerse } from '../data/verses'
import { firstLetterHint, nextMastery, type Mastery } from '../lib/memory'
import { usePersistentState } from '../lib/storage'

interface DeckState {
  verses: MemoryVerse[]
  mastery: Record<string, Mastery>
}

const INITIAL: DeckState = {
  verses: STARTER_VERSES,
  mastery: {},
}

export function MemoryDeck() {
  const tool = toolBySlug('memory-deck')!
  const [state, setState] = usePersistentState<DeckState>('freeministrykit:memory-deck', INITIAL)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [mode, setMode] = useState<'flip' | 'hint'>('flip')
  const [draft, setDraft] = useState({ reference: '', text: '' })
  const [editingId, setEditingId] = useState<string | null>(null)

  const verses = state.verses
  const current = verses[Math.min(index, Math.max(verses.length - 1, 0))]
  const mastery = current ? (state.mastery[current.id] ?? 'new') : 'new'
  const masteredCount = useMemo(
    () => verses.filter((verse) => state.mastery[verse.id] === 'mastered').length,
    [state.mastery, verses],
  )

  function mark(knewIt: boolean) {
    if (!current) return
    setState({
      ...state,
      mastery: { ...state.mastery, [current.id]: nextMastery(mastery, knewIt) },
    })
    setFlipped(false)
    setIndex((value) => (verses.length === 0 ? 0 : (value + 1) % verses.length))
  }

  function saveDraft() {
    if (!draft.reference.trim() || !draft.text.trim()) return
    if (editingId) {
      setState({
        ...state,
        verses: verses.map((verse) =>
          verse.id === editingId
            ? { ...verse, reference: draft.reference.trim(), text: draft.text.trim() }
            : verse,
        ),
      })
    } else {
      const verse: MemoryVerse = {
        id: `custom-${Date.now()}`,
        reference: draft.reference.trim(),
        text: draft.text.trim(),
        translation: 'KJV',
      }
      setState({ ...state, verses: [...verses, verse] })
    }
    setDraft({ reference: '', text: '' })
    setEditingId(null)
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="stack">
          <div className="inline-actions">
            <button
              type="button"
              className={mode === 'flip' ? 'btn primary' : 'btn ghost'}
              onClick={() => {
                setMode('flip')
                setFlipped(false)
              }}
            >
              Flip Card
            </button>
            <button
              type="button"
              className={mode === 'hint' ? 'btn primary' : 'btn ghost'}
              onClick={() => {
                setMode('hint')
                setFlipped(false)
              }}
            >
              First-Letter Hint Mode
            </button>
          </div>

          {current ? (
            <button
              type="button"
              className={flipped || mode === 'hint' ? 'flashcard revealed' : 'flashcard'}
              onClick={() => setFlipped((value) => !value)}
            >
              <p className="eyebrow">
                {current.reference} · {mastery}
              </p>
              {mode === 'hint' && !flipped ? (
                <p className="hint-text">{firstLetterHint(current.text)}</p>
              ) : flipped || mode === 'hint' ? (
                <p>{current.text}</p>
              ) : (
                <p>Tap to reveal the verse</p>
              )}
            </button>
          ) : (
            <p className="empty">Add a verse to begin practicing.</p>
          )}

          <div className="inline-actions">
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setFlipped(false)
                setIndex((value) => (value - 1 + verses.length) % verses.length)
              }}
              disabled={verses.length === 0}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setFlipped(false)
                setIndex((value) => (value + 1) % verses.length)
              }}
              disabled={verses.length === 0}
            >
              Next
            </button>
            <button type="button" className="btn ghost" onClick={() => mark(false)} disabled={!current}>
              Still learning
            </button>
            <button type="button" className="btn primary" onClick={() => mark(true)} disabled={!current}>
              I knew it
            </button>
          </div>
          <p className="muted">
            {masteredCount} of {verses.length} marked mastered · progress stays in this browser
          </p>
        </section>

        <aside className="stack">
          <section className="card stack">
            <h2>{editingId ? 'Edit verse' : 'Add a verse'}</h2>
            <label>
              Reference
              <input
                value={draft.reference}
                onChange={(event) => setDraft({ ...draft, reference: event.target.value })}
              />
            </label>
            <label>
              Verse text
              <textarea
                rows={4}
                value={draft.text}
                onChange={(event) => setDraft({ ...draft, text: event.target.value })}
              />
            </label>
            <button type="button" className="btn primary" onClick={saveDraft}>
              {editingId ? 'Save changes' : 'Add to deck'}
            </button>
          </section>
          <section className="card stack">
            <h2>Deck</h2>
            {verses.map((verse, verseIndex) => (
              <div className="deck-row" key={verse.id}>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setIndex(verseIndex)
                    setFlipped(false)
                  }}
                >
                  {verse.reference}
                </button>
                <span className="muted">{state.mastery[verse.id] ?? 'new'}</span>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    setEditingId(verse.id)
                    setDraft({ reference: verse.reference, text: verse.text })
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    setState({
                      ...state,
                      verses: verses.filter((item) => item.id !== verse.id),
                    })
                    setIndex(0)
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </ToolChrome>
  )
}
