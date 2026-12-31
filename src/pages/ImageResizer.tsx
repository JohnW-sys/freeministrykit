import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { downloadBlob, resizeImageFile } from '../lib/images'
import { formatBytes } from '../lib/pdfTools'
import { usePendingFiles } from '../lib/usePendingFiles'

const PRESETS = [
  { id: 'slide', label: '16:9 Projection Slide 1920×1080', width: 1920, height: 1080 },
  { id: 'banner', label: 'Newsletter Banner 1200×600', width: 1200, height: 600 },
  { id: 'square', label: 'Instagram Square 1080×1080', width: 1080, height: 1080 },
]

const isImage = (file: File) => file.type.startsWith('image/')

export function ImageResizer() {
  const tool = toolBySlug('image-resizer')!
  const [files, setFiles] = usePendingFiles(useCallback(isImage, []))
  const file = files[0]
  const [preset, setPreset] = useState('slide')
  const [width, setWidth] = useState(1920)
  const [height, setHeight] = useState(1080)
  const [quality, setQuality] = useState(0.82)
  const [result, setResult] = useState<Blob | null>(null)
  const [preview, setPreview] = useState('')

  function applyPreset(id: string) {
    setPreset(id)
    const found = PRESETS.find((item) => item.id === id)
    if (found) {
      setWidth(found.width)
      setHeight(found.height)
    }
  }

  async function resize() {
    if (!file) return
    const blob = await resizeImageFile(file, {
      width,
      height,
      fit: 'cover',
      type: 'image/jpeg',
      quality,
    })
    setResult(blob)
    setPreview(URL.createObjectURL(blob))
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="image/*"
        label="Drop a photo"
        hint="Resize and compress church photos on this device."
        onFiles={(incoming) => {
          setFiles(incoming.filter(isImage).slice(0, 1))
          setResult(null)
        }}
      />
      {file ? (
        <section className="card stack">
          <p>
            Original: <strong>{formatBytes(file.size)}</strong>
          </p>
          <div className="chip-row">
            {PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={preset === item.id ? 'chip active' : 'chip'}
                onClick={() => applyPreset(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button type="button" className={preset === 'custom' ? 'chip active' : 'chip'} onClick={() => setPreset('custom')}>
              Custom
            </button>
          </div>
          <div className="form-grid">
            <label>
              Width
              <input type="number" value={width} onChange={(event) => setWidth(Number(event.target.value))} />
            </label>
            <label>
              Height
              <input type="number" value={height} onChange={(event) => setHeight(Number(event.target.value))} />
            </label>
          </div>
          <label>
            Quality {Math.round(quality * 100)}%
            <input
              type="range"
              min={0.4}
              max={0.95}
              step={0.01}
              value={quality}
              onChange={(event) => setQuality(Number(event.target.value))}
            />
          </label>
          <button type="button" className="btn primary" onClick={() => void resize()}>
            Resize image
          </button>
          {result ? (
            <>
              <p>
                New size: <strong>{formatBytes(result.size)}</strong>
              </p>
              {preview ? <img src={preview} alt="Resized preview" className="image-preview" /> : null}
              <button type="button" className="btn ghost" onClick={() => downloadBlob('freeministrykit-resized.jpg', result)}>
                Download JPG
              </button>
            </>
          ) : null}
        </section>
      ) : null}
    </ToolChrome>
  )
}
