export const PACING_PRESETS = [
  { id: 'deliberate', label: 'Deliberate', wpm: 115 },
  { id: 'conversational', label: 'Conversational', wpm: 135 },
  { id: 'energetic', label: 'Energetic', wpm: 160 },
] as const

export interface SermonSection {
  title: string
  body: string
  words: number
}

export function countWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

export function estimateSeconds(words: number, wpm: number): number {
  if (words <= 0 || wpm <= 0) return 0
  return (words / wpm) * 60
}

export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds))
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const rest = seconds % 60
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
  }
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export function isHeadingLine(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed) return false
  if (/^#{1,6}\s+\S/.test(trimmed)) return true
  if (/^(\d+[.)]|[IVXLCDM]+[.)])\s+\S/.test(trimmed)) return true
  const letters = trimmed.replace(/[^A-Za-z]/g, '')
  if (letters.length >= 4 && trimmed.length <= 80 && letters === letters.toUpperCase()) {
    return true
  }
  return false
}

export function headingTitle(line: string): string {
  return line.trim().replace(/^#{1,6}\s+/, '')
}

export function detectSections(text: string): SermonSection[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  const sections: SermonSection[] = []
  let current: SermonSection | null = null
  let sawHeading = false

  const pushCurrent = () => {
    if (!current) return
    current.words = countWords(`${current.title}\n${current.body}`)
    sections.push(current)
  }

  for (const line of lines) {
    if (isHeadingLine(line)) {
      sawHeading = true
      pushCurrent()
      current = { title: headingTitle(line), body: '', words: 0 }
      continue
    }
    if (!current) {
      current = { title: 'Opening', body: '', words: 0 }
    }
    current.body += `${current.body ? '\n' : ''}${line}`
  }
  pushCurrent()

  if (!sawHeading) {
    return [
      {
        title: 'Full manuscript',
        body: text,
        words: countWords(text),
      },
    ]
  }

  return sections.filter((section) => section.words > 0 || section.title)
}

export function compareTarget(
  estimatedSeconds: number,
  targetMinutes: number,
): { deltaSeconds: number; status: 'under' | 'over' | 'on-target'; label: string } {
  const targetSeconds = Math.max(0, targetMinutes) * 60
  const deltaSeconds = Math.round(estimatedSeconds - targetSeconds)
  if (Math.abs(deltaSeconds) < 15) {
    return { deltaSeconds, status: 'on-target', label: 'On target' }
  }
  if (deltaSeconds > 0) {
    return {
      deltaSeconds,
      status: 'over',
      label: `${formatDuration(deltaSeconds)} over target`,
    }
  }
  return {
    deltaSeconds,
    status: 'under',
    label: `${formatDuration(Math.abs(deltaSeconds))} under target`,
  }
}

export const SAMPLE_SERMON = `# The Lord Is My Shepherd

Psalm 23 is not a greeting-card verse. It is a confession that the living God walks with his people through ordinary days and dark valleys.

## The Shepherd Provides

The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul.

## The Shepherd Guides

He leads me in paths of righteousness for his name's sake. Even when the path is costly, the Shepherd does not abandon the sheep.

## The Shepherd Protects

Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me.

## The Shepherd Keeps

Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the Lord forever.

Let us trust the Shepherd who knows our names, seek the table he prepares, and follow him home.`
