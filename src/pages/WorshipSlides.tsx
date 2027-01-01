import { useEffect, useMemo, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBytes } from '../lib/pdfTools'
import { downloadText } from '../lib/download'
import { buildLyricsPptx } from '../lib/pptx'
import { usePersistentState } from '../lib/storage'
import {
  SAMPLE_HYMNS,
  SLIDE_BACKGROUNDS,
  parseLyricSlides,
  slidesToProPresenter,
  type SlideStyle,
} from '../lib/worshipSlides'

export function WorshipSlides() {
  const tool = toolBySlug('worship-slides')!
  const [lyrics, setLyrics] = usePersistentState('freeministrykit:worship-slides', SAMPLE_HYMNS[0].lyrics)
  const [linesPerSlide, setLinesPerSlide] = useState(2)
  const [style, setStyle] = usePersistentState<SlideStyle>('freeministrykit:worship-slides-style', {
    background: 'dark',
    fontSize: 32,
    align: 'center',
  })
  const [index, setIndex] = useState(0)
  const [presenting, setPresenting] = useState(false)
  const slides = useMemo(() => parseLyricSlides(lyrics, linesPerSlide), [lyrics, linesPerSlide])
  const current = slides[Math.min(index, Math.max(slides.length - 1, 0))]
  const theme = SLIDE_BACKGROUNDS[style.background]

  useEffect(() => {
    if (!presenting) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setPresenting(false)
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        setIndex((value) => Math.min(value + 1, slides.length - 1))
      }
      if (event.key === 'ArrowLeft') setIndex((value) => Math.max(value - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [presenting, slides.length])

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack no-print">
          <div className="chip-row">
            {SAMPLE_HYMNS.map((hymn) => (
              <button key={hymn.title} type="button" className="chip" onClick={() => setLyrics(hymn.lyrics)}>
                {hymn.title}
              </button>
            ))}
          </div>
          <label>
            Lyrics
            <textarea rows={12} value={lyrics} onChange={(event) => setLyrics(event.target.value)} />
          </label>
          <label>
            Lines per slide
            <input
              type="number"
              min={1}
              max={8}
              value={linesPerSlide}
              onChange={(event) => setLinesPerSlide(Number(event.target.value) || 1)}
            />
          </label>
          <div className="chip-row">
            {(['dark', 'light', 'warm'] as const).map((background) => (
              <button
                key={background}
                type="button"
                className={style.background === background ? 'chip active' : 'chip'}
                onClick={() => setStyle({ ...style, background })}
              >
                {background}
              </button>
            ))}
          </div>
          <label>
            Font size
            <input
              type="number"
              min={18}
              max={64}
              value={style.fontSize}
              onChange={(event) => setStyle({ ...style, fontSize: Number(event.target.value) || 32 })}
            />
          </label>
          <div className="chip-row">
            <button
              type="button"
              className={style.align === 'center' ? 'chip active' : 'chip'}
              onClick={() => setStyle({ ...style, align: 'center' })}
            >
              Center
            </button>
            <button
              type="button"
              className={style.align === 'left' ? 'chip active' : 'chip'}
              onClick={() => setStyle({ ...style, align: 'left' })}
            >
              Left
            </button>
          </div>
          <div className="inline-actions">
            <button type="button" className="btn primary" onClick={() => setPresenting(true)} disabled={!slides.length}>
              Full-Screen Presentation
            </button>
            <button
              type="button"
              className="btn"
              onClick={() =>
                downloadBytes(
                  'freeministrykit-worship-slides.pptx',
                  buildLyricsPptx(slides, style),
                  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                )
              }
            >
              Export PowerPoint
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => downloadText('freeministrykit-worship-slides.txt', slidesToProPresenter(slides), 'text/plain')}
            >
              Export ProPresenter txt
            </button>
          </div>
        </section>
        <aside>
          <div
            className="slide-preview"
            style={{
              background: theme.background,
              color: theme.color,
              fontSize: style.fontSize,
              textAlign: style.align,
            }}
          >
            {current ? (
              <div>
                <p className="eyebrow">{current.label}</p>
                <p>{current.lines.join('\n')}</p>
              </div>
            ) : (
              <p>Paste lyrics to preview slides.</p>
            )}
          </div>
          <div className="inline-actions" style={{ marginTop: '0.8rem' }}>
            <button type="button" className="btn" onClick={() => setIndex((value) => Math.max(value - 1, 0))}>
              Previous
            </button>
            <span>
              {slides.length ? index + 1 : 0} / {slides.length}
            </span>
            <button
              type="button"
              className="btn"
              onClick={() => setIndex((value) => Math.min(value + 1, slides.length - 1))}
            >
              Next
            </button>
          </div>
        </aside>
      </div>
      {presenting && current ? (
        <div
          className="present-overlay"
          onClick={() => setIndex((value) => Math.min(value + 1, slides.length - 1))}
          role="dialog"
          aria-label="Presentation mode"
        >
          <div
            className="present-stage"
            style={{ background: theme.background, color: theme.color, textAlign: style.align }}
          >
            <div>
              <p>{current.lines.join('\n')}</p>
            </div>
          </div>
          <div className="present-bar">
            <button
              type="button"
              className="btn"
              onClick={(event) => {
                event.stopPropagation()
                setIndex((value) => Math.max(value - 1, 0))
              }}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn"
              onClick={(event) => {
                event.stopPropagation()
                setPresenting(false)
              }}
            >
              Exit
            </button>
          </div>
        </div>
      ) : null}
    </ToolChrome>
  )
}
