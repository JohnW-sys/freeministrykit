import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { FileDrop } from '../components/FileDrop'
import { ToolChrome } from '../components/ToolChrome'
import { canvasToBlob, downloadBlob, loadImage } from '../lib/images'
import { usePendingFiles } from '../lib/usePendingFiles'

const isImage = (file: File) => file.type.startsWith('image/')

export function ImageConverter() {
  const tool = toolBySlug('image-converter')!
  const [files, setFiles] = usePendingFiles(useCallback(isImage, []))
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg')
  const [busy, setBusy] = useState(false)

  async function convertAll() {
    setBusy(true)
    try {
      for (const file of files) {
        const image = await loadImage(file)
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const context = canvas.getContext('2d')
        if (!context) continue
        if (format === 'image/jpeg') {
          context.fillStyle = '#ffffff'
          context.fillRect(0, 0, canvas.width, canvas.height)
        }
        context.drawImage(image, 0, 0)
        const blob = await canvasToBlob(canvas, format, 0.9)
        const extension = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg'
        downloadBlob(`${file.name.replace(/\.[^.]+$/, '')}.${extension}`, blob)
        await new Promise((resolve) => window.setTimeout(resolve, 220))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <ToolChrome tool={tool}>
      <FileDrop
        accept="image/*"
        multiple
        label="Drop images"
        hint="Convert one or more images to JPG, PNG, or WebP."
        onFiles={(incoming) => setFiles((current) => [...current, ...incoming.filter(isImage)])}
      />
      <section className="card stack">
        <label>
          Convert to
          <select value={format} onChange={(event) => setFormat(event.target.value as typeof format)}>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </label>
        <p className="muted">{files.length} file{files.length === 1 ? '' : 's'} selected</p>
        <button type="button" className="btn primary" onClick={() => void convertAll()} disabled={!files.length || busy}>
          {busy ? 'Converting…' : 'Convert and download'}
        </button>
      </section>
    </ToolChrome>
  )
}
