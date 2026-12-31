export type AspectRatio = '16:9' | '1:1' | '9:16'
export type FontStyle = 'serif' | 'sans'
export type ThemeId = 'parchment' | 'navy' | 'olive' | 'dawn' | 'charcoal'

export interface GraphicTheme {
  id: ThemeId
  name: string
  background: string
  ink: string
  accent: string
  muted: string
}

export const GRAPHIC_THEMES: GraphicTheme[] = [
  {
    id: 'parchment',
    name: 'Warm Parchment',
    background: '#f3ead7',
    ink: '#2b2418',
    accent: '#9a7340',
    muted: '#6d604c',
  },
  {
    id: 'navy',
    name: 'Midnight Navy',
    background: '#152033',
    ink: '#f4efe4',
    accent: '#d4b483',
    muted: '#c5c0b4',
  },
  {
    id: 'olive',
    name: 'Deep Olive',
    background: '#2c3324',
    ink: '#f3efe4',
    accent: '#c6b27a',
    muted: '#c9c3b2',
  },
  {
    id: 'dawn',
    name: 'Soft Dawn',
    background: '#f7efe8',
    ink: '#3a2c2a',
    accent: '#b56b5a',
    muted: '#7a6560',
  },
  {
    id: 'charcoal',
    name: 'Minimal Charcoal',
    background: '#1c1c1c',
    ink: '#f5f2ea',
    accent: '#d8d2c4',
    muted: '#b7b1a6',
  },
]

export const ASPECT_SIZES: Record<AspectRatio, { width: number; height: number; label: string }> = {
  '16:9': { width: 1920, height: 1080, label: '16:9 Church Projection Slide' },
  '1:1': { width: 1080, height: 1080, label: '1:1 Square' },
  '9:16': { width: 1080, height: 1920, label: '9:16 Phone Story/Wallpaper' },
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.replace(/\r\n/g, '\n').split('\n')
  const lines: string[] = []
  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean)
    if (words.length === 0) {
      lines.push('')
      continue
    }
    let current = words[0]
    for (const word of words.slice(1)) {
      const next = `${current} ${word}`
      if (ctx.measureText(next).width <= maxWidth) {
        current = next
      } else {
        lines.push(current)
        current = word
      }
    }
    lines.push(current)
  }
  return lines
}

export interface GraphicInput {
  verse: string
  reference: string
  footer: string
  aspect: AspectRatio
  theme: ThemeId
  fontStyle: FontStyle
  textSize: number
}

export function drawVerseGraphic(
  canvas: HTMLCanvasElement,
  input: GraphicInput,
): void {
  const size = ASPECT_SIZES[input.aspect]
  canvas.width = size.width
  canvas.height = size.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const theme = GRAPHIC_THEMES.find((item) => item.id === input.theme) ?? GRAPHIC_THEMES[0]
  ctx.fillStyle = theme.background
  ctx.fillRect(0, 0, size.width, size.height)

  const inset = Math.round(Math.min(size.width, size.height) * 0.07)
  ctx.strokeStyle = theme.accent
  ctx.lineWidth = Math.max(3, Math.round(size.width * 0.004))
  ctx.strokeRect(inset, inset, size.width - inset * 2, size.height - inset * 2)

  const family =
    input.fontStyle === 'serif'
      ? '"Fraunces", "Palatino Linotype", Palatino, Georgia, serif'
      : '"Source Sans 3", "Segoe UI", sans-serif'
  const verseSize = Math.round((size.width / 1920) * input.textSize * (input.aspect === '9:16' ? 1.35 : 1))
  const refSize = Math.round(verseSize * 0.42)
  const footerSize = Math.round(verseSize * 0.32)
  const maxWidth = size.width - inset * 2 - Math.round(size.width * 0.08)

  ctx.fillStyle = theme.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `500 ${verseSize}px ${family}`

  const verse = input.verse.trim() || 'Enter a verse to preview this graphic.'
  const lines = wrapText(ctx, verse, maxWidth)
  const lineHeight = Math.round(verseSize * 1.35)
  const blockHeight = lines.length * lineHeight
  let y = size.height / 2 - blockHeight / 2 - refSize

  for (const line of lines) {
    ctx.fillText(line, size.width / 2, y)
    y += lineHeight
  }

  ctx.fillStyle = theme.accent
  ctx.font = `600 ${refSize}px ${family}`
  ctx.fillText(input.reference.trim() || 'Scripture', size.width / 2, y + refSize * 0.6)

  if (input.footer.trim()) {
    ctx.fillStyle = theme.muted
    ctx.font = `500 ${footerSize}px ${family}`
    ctx.fillText(input.footer.trim(), size.width / 2, size.height - inset - footerSize)
  }
}
