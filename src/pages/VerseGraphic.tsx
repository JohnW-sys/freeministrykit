import { useEffect, useRef } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { STARTER_VERSES } from '../data/verses'
import { usePersistentState } from '../lib/storage'
import {
  ASPECT_SIZES,
  GRAPHIC_THEMES,
  drawVerseGraphic,
  type AspectRatio,
  type FontStyle,
  type GraphicInput,
  type ThemeId,
} from '../lib/verseGraphic'

const INITIAL: GraphicInput = {
  verse: STARTER_VERSES[0].text,
  reference: `${STARTER_VERSES[0].reference} (KJV)`,
  footer: '',
  aspect: '16:9',
  theme: 'parchment',
  fontStyle: 'serif',
  textSize: 54,
}

export function VerseGraphic() {
  const tool = toolBySlug('verse-graphic')!
  const [state, setState] = usePersistentState<GraphicInput>('freeministrykit:verse-graphic', INITIAL)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const draw = () => drawVerseGraphic(canvas, state)
    if (document.fonts?.ready) {
      void document.fonts.ready.then(draw)
    } else {
      draw()
    }
  }, [state])

  function download() {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'freeministrykit-verse.png'
      link.click()
      URL.revokeObjectURL(url)
    }, 'image/png')
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack">
          <label>
            Verse text
            <textarea
              rows={6}
              value={state.verse}
              onChange={(event) => setState({ ...state, verse: event.target.value })}
            />
          </label>
          <label>
            Reference
            <input
              value={state.reference}
              onChange={(event) => setState({ ...state, reference: event.target.value })}
            />
          </label>
          <label>
            Optional church or group footer
            <input
              value={state.footer}
              onChange={(event) => setState({ ...state, footer: event.target.value })}
              placeholder="Grace Community Church"
            />
          </label>
          <fieldset>
            <legend>Aspect ratio</legend>
            <div className="chip-row">
              {(Object.keys(ASPECT_SIZES) as AspectRatio[]).map((aspect) => (
                <button
                  key={aspect}
                  type="button"
                  className={state.aspect === aspect ? 'chip active' : 'chip'}
                  onClick={() => setState({ ...state, aspect })}
                >
                  {ASPECT_SIZES[aspect].label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Theme</legend>
            <div className="chip-row">
              {GRAPHIC_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={state.theme === theme.id ? 'chip active' : 'chip'}
                  onClick={() => setState({ ...state, theme: theme.id as ThemeId })}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="form-grid">
            <label>
              Font style
              <select
                value={state.fontStyle}
                onChange={(event) =>
                  setState({ ...state, fontStyle: event.target.value as FontStyle })
                }
              >
                <option value="serif">Serif</option>
                <option value="sans">Sans</option>
              </select>
            </label>
            <label>
              Text size
              <input
                type="range"
                min={36}
                max={84}
                value={state.textSize}
                onChange={(event) => setState({ ...state, textSize: Number(event.target.value) })}
              />
            </label>
          </div>
          <button type="button" className="btn primary" onClick={download}>
            Download PNG
          </button>
        </section>
        <section className="card preview-card">
          <canvas ref={canvasRef} className="verse-canvas" />
        </section>
      </div>
    </ToolChrome>
  )
}
