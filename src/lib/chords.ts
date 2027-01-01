const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
const CHORD_RE = /^([A-G](?:#|b)?)(.*?)(?:\/([A-G](?:#|b)?))?$/

export const SAMPLE_CHART = `Amazing Grace
Key: G

G                 C            G
Amazing grace how sweet the sound
G                 D            G
That saved a wretch like me

[G]Amazing [C]grace how [G]sweet the sound`

export interface SetlistSong {
  id: string
  title: string
  chart: string
  key: string
  capo: number
  bpm: string
  notes: string
}

export function noteIndex(note: string): number {
  const sharp = SHARP.indexOf(note)
  if (sharp >= 0) return sharp
  return FLAT.indexOf(note)
}

export function transposeNote(note: string, steps: number, flats: boolean): string {
  const index = noteIndex(note)
  if (index < 0) return note
  const next = (index + steps + 120) % 12
  return (flats ? FLAT : SHARP)[next]
}

export function transposeChord(chord: string, steps: number, flats: boolean): string {
  const match = chord.match(CHORD_RE)
  if (!match) return chord
  const [, root, quality, bass] = match
  return `${transposeNote(root, steps, flats)}${quality}${bass ? `/${transposeNote(bass, steps, flats)}` : ''}`
}

function isChordToken(token: string): boolean {
  return CHORD_RE.test(token.replace(/[|]/g, ''))
}

export function detectKey(chart: string): string {
  const labeled = chart.match(/key:\s*([A-G](?:#|b)?)/i)
  if (labeled) return labeled[1]
  const chord = chart.match(/\[([A-G](?:#|b)?)\]/) || chart.match(/\b([A-G](?:#|b)?)\b/)
  return chord?.[1] ?? 'C'
}

export function transposeChart(chart: string, steps: number, flats = false): string {
  return chart
    .split('\n')
    .map((line) => {
      if (/^\s*key:/i.test(line)) {
        return line.replace(/([A-G](?:#|b)?)/, (note) => transposeNote(note, steps, flats))
      }
      const chordPro = line.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transposeChord(chord, steps, flats)}]`)
      const tokens = chordPro.trim().split(/\s+/)
      if (tokens.length && tokens.every((token) => isChordToken(token) || token === '|')) {
        return chordPro.replace(/[A-G](?:#|b)?[^\s|]*/g, (chord) => transposeChord(chord, steps, flats))
      }
      return chordPro
    })
    .join('\n')
}

export function semitonesBetween(from: string, to: string): number {
  return (noteIndex(to) - noteIndex(from) + 12) % 12
}

export function capoSuggestions(concertKey: string, flats = false): string[] {
  return [0, 1, 2, 3, 4, 5].map((capo) => {
    const shape = transposeNote(concertKey, -capo, flats)
    return capo === 0 ? `Play in ${concertKey}` : `Play in ${shape} with Capo ${capo}`
  })
}

export function songUsageCsv(songs: SetlistSong[]): string {
  const header = 'Title,Key,Capo,BPM,Notes'
  const rows = songs.map((song) =>
    [song.title, song.key, String(song.capo), song.bpm, song.notes]
      .map((value) => `"${value.replaceAll('"', '""')}"`)
      .join(','),
  )
  return [header, ...rows].join('\n')
}
