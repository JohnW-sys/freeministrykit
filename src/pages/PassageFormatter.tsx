import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { copyText } from '../lib/download'
import {
  cleanBulletinCopy,
  responsivePlainText,
  responsiveReading,
  splitSlides,
} from '../lib/passage'
import { usePersistentState } from '../lib/storage'
import { usePendingText } from '../lib/usePendingFiles'

export function PassageFormatter() {
  const tool = toolBySlug('passage-formatter')!
  const [text, setText] = usePersistentState(
    'freeministrykit:passage-formatter',
    '16 For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
  )
  const [wordsPerSlide, setWordsPerSlide] = useState(18)
  const [view, setView] = useState<'bulletin' | 'slides' | 'responsive'>('slides')
  const [copied, setCopied] = useState(false)

  const loadText = useCallback((value: string) => setText(value), [setText])
  usePendingText(loadText)

  const bulletin = cleanBulletinCopy(text)
  const slides = splitSlides(text, wordsPerSlide)
  const reading = responsiveReading(text)
  const output =
    view === 'bulletin' ? bulletin : view === 'slides' ? slides.map((slide, index) => `Slide ${index + 1}\n${slide}`).join('\n\n') : responsivePlainText(text)

  return (
    <ToolChrome tool={tool}>
      <section className="card stack no-print">
        <label>
          Passage
          <textarea rows={8} value={text} onChange={(event) => loadText(event.target.value)} />
        </label>
        <label>
          Words per slide
          <input
            type="number"
            min={6}
            max={60}
            value={wordsPerSlide}
            onChange={(event) => setWordsPerSlide(Number(event.target.value))}
          />
        </label>
        <div className="chip-row">
          <button type="button" className={view === 'bulletin' ? 'chip active' : 'chip'} onClick={() => setView('bulletin')}>
            Bulletin copy
          </button>
          <button type="button" className={view === 'slides' ? 'chip active' : 'chip'} onClick={() => setView('slides')}>
            Projection slides
          </button>
          <button
            type="button"
            className={view === 'responsive' ? 'chip active' : 'chip'}
            onClick={() => setView('responsive')}
          >
            Responsive reading
          </button>
        </div>
        <div className="inline-actions">
          <button
            type="button"
            className="btn primary"
            onClick={async () => setCopied(await copyText(output))}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" className="btn ghost" onClick={() => window.print()}>
            Print
          </button>
        </div>
      </section>
      <section className="card print-sheet stack">
        {view === 'bulletin' ? <p className="passage-output">{bulletin}</p> : null}
        {view === 'slides'
          ? slides.map((slide, index) => (
              <article className="slide-chunk" key={slide + index}>
                <p className="eyebrow">Slide {index + 1}</p>
                <p>{slide}</p>
              </article>
            ))
          : null}
        {view === 'responsive'
          ? reading.map((item) => (
              <p key={item.role + item.line}>
                <strong>{item.role}.</strong> {item.line}
              </p>
            ))
          : null}
      </section>
    </ToolChrome>
  )
}
