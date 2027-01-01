export interface SlideStyle {
  background: 'dark' | 'light' | 'warm'
  fontSize: number
  align: 'left' | 'center'
}

export interface LyricSlide {
  song: string
  label: string
  lines: string[]
}

export const SAMPLE_HYMNS = [
  {
    title: 'Amazing Grace',
    lyrics: `Amazing Grace
Verse 1
Amazing grace! how sweet the sound,
That saved a wretch like me!
I once was lost, but now am found,
Was blind, but now I see.

Verse 2
'Twas grace that taught my heart to fear,
And grace my fears relieved;
How precious did that grace appear
The hour I first believed!`,
  },
  {
    title: 'Holy, Holy, Holy',
    lyrics: `Holy, Holy, Holy
Verse 1
Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to thee.
Holy, holy, holy! merciful and mighty!
God in three persons, blessed Trinity!`,
  },
  {
    title: 'Come, Thou Fount',
    lyrics: `Come, Thou Fount
Verse 1
Come, thou Fount of every blessing,
Tune my heart to sing thy grace;
Streams of mercy, never ceasing,
Call for songs of loudest praise.`,
  },
  {
    title: 'Doxology',
    lyrics: `Doxology
Praise God, from whom all blessings flow;
Praise him, all creatures here below;
Praise him above, ye heavenly host;
Praise Father, Son, and Holy Ghost. Amen.`,
  },
]

const CHORD_TOKEN =
  /^(?:[A-G](?:#|b)?(?:maj|min|m|sus|dim|aug|add)?\d*(?:\/[A-G](?:#|b)?)?)$/

export function stripChords(line: string): string {
  return line
    .replace(/\[[^\]]+\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

export function isChordLine(line: string): boolean {
  const tokens = line.trim().split(/\s+/).filter(Boolean)
  return tokens.length > 0 && tokens.every((token) => CHORD_TOKEN.test(token.replace(/[|]/g, '')))
}

export function parseLyricSlides(source: string, linesPerSlide: number): LyricSlide[] {
  const slides: LyricSlide[] = []
  const songs = source
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)

  for (const songBlock of songs.length ? songs : [source]) {
    const rawLines = songBlock.split('\n').map((line) => line.trimEnd())
    const song = stripChords(rawLines[0] || 'Song')
    let label = 'Verse'
    let buffer: string[] = []

    const flush = () => {
      if (!buffer.length) return
      for (let i = 0; i < buffer.length; i += linesPerSlide) {
        slides.push({ song, label, lines: buffer.slice(i, i + linesPerSlide) })
      }
      buffer = []
    }

    for (const raw of rawLines.slice(1)) {
      const line = stripChords(raw)
      if (!line) {
        flush()
        continue
      }
      if (isChordLine(raw) || isChordLine(line)) continue
      if (/^(verse|chorus|bridge|refrain|tag|ending|intro)\b/i.test(line)) {
        flush()
        label = line.replace(/:$/, '')
        continue
      }
      buffer.push(line)
    }
    flush()
    if (!slides.some((slide) => slide.song === song) && rawLines.length === 1) {
      slides.push({ song, label: 'Verse', lines: [song] })
    }
  }

  return slides
}

export function slidesToProPresenter(slides: LyricSlide[]): string {
  return slides
    .map((slide) => `${slide.song} — ${slide.label}\n${slide.lines.join('\n')}`)
    .join('\n\n')
}

export const SLIDE_BACKGROUNDS = {
  dark: { background: '#152033', color: '#f4efe4' },
  light: { background: '#f7f4ee', color: '#1b2433' },
  warm: { background: '#f3ead7', color: '#2b2418' },
}
