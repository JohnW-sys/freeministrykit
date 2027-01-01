import { useMemo, useRef, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { bandPacketPdf } from '../lib/chordPdf'
import {
  SAMPLE_CHART,
  capoSuggestions,
  detectKey,
  semitonesBetween,
  songUsageCsv,
  transposeChart,
  type SetlistSong,
} from '../lib/chords'
import { downloadText } from '../lib/download'
import { downloadBytes } from '../lib/pdfTools'
import { usePersistentState } from '../lib/storage'

const KEYS = ['C', 'C#', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

function newSong(chart = SAMPLE_CHART): SetlistSong {
  return {
    id: crypto.randomUUID(),
    title: chart.split('\n')[0] || 'Untitled song',
    chart,
    key: detectKey(chart),
    capo: 0,
    bpm: '',
    notes: '',
  }
}

export function ChordTransposer() {
  const tool = toolBySlug('chord-transposer')!
  const [songs, setSongs] = usePersistentState<SetlistSong[]>('freeministrykit:chord-setlist', [newSong()])
  const [activeId, setActiveId] = useState(songs[0]?.id ?? '')
  const [flats, setFlats] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const active = songs.find((song) => song.id === activeId) ?? songs[0]
  const suggestions = useMemo(() => (active ? capoSuggestions(active.key, flats) : []), [active, flats])

  function update(id: string, patch: Partial<SetlistSong>) {
    setSongs(songs.map((song) => (song.id === id ? { ...song, ...patch } : song)))
  }

  function transpose(steps: number) {
    if (!active) return
    const chart = transposeChart(active.chart, steps, flats)
    update(active.id, { chart, key: detectKey(chart) })
  }

  function move(id: string, direction: -1 | 1) {
    const index = songs.findIndex((song) => song.id === id)
    const next = index + direction
    if (index < 0 || next < 0 || next >= songs.length) return
    const copy = [...songs]
    const [removed] = copy.splice(index, 1)
    copy.splice(next, 0, removed)
    setSongs(copy)
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack no-print">
          <label>
            Chord chart
            <textarea
              rows={12}
              value={active?.chart ?? ''}
              onChange={(event) => {
                if (!active) return
                update(active.id, {
                  chart: event.target.value,
                  title: event.target.value.split('\n')[0] || active.title,
                  key: detectKey(event.target.value),
                })
              }}
            />
          </label>
          <div className="inline-actions">
            <button type="button" className="btn" onClick={() => transpose(-1)}>
              Down a semitone
            </button>
            <button type="button" className="btn" onClick={() => transpose(1)}>
              Up a semitone
            </button>
            <button type="button" className="btn" onClick={() => setSongs([newSong()])}>
              Load sample chart
            </button>
          </div>
          <label>
            Target key
            <select
              value={active?.key ?? 'G'}
              onChange={(event) => {
                if (!active) return
                const steps = semitonesBetween(detectKey(active.chart), event.target.value)
                const chart = transposeChart(active.chart, steps, flats)
                update(active.id, { chart, key: event.target.value })
              }}
            >
              {KEYS.map((key) => (
                <option key={key}>{key}</option>
              ))}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={flats} onChange={(event) => setFlats(event.target.checked)} />
            Prefer flats
          </label>
          <div className="tip">
            {suggestions.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>
        <aside className="card stack">
          <h2>Setlist</h2>
          {songs.map((song) => (
            <div key={song.id} className="setlist-row">
              <button type="button" className={song.id === active?.id ? 'chip active' : 'chip'} onClick={() => setActiveId(song.id)}>
                {song.title} · {song.key}
              </button>
              <div className="inline-actions">
                <button type="button" className="btn ghost" onClick={() => move(song.id, -1)}>
                  Up
                </button>
                <button type="button" className="btn ghost" onClick={() => move(song.id, 1)}>
                  Down
                </button>
              </div>
              <label>
                Capo
                <input
                  type="number"
                  min={0}
                  max={7}
                  value={song.capo}
                  onChange={(event) => update(song.id, { capo: Number(event.target.value) || 0 })}
                />
              </label>
              <label>
                BPM
                <input value={song.bpm} onChange={(event) => update(song.id, { bpm: event.target.value })} />
              </label>
              <label>
                Notes
                <input value={song.notes} onChange={(event) => update(song.id, { notes: event.target.value })} />
              </label>
            </div>
          ))}
          <div className="inline-actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                const song = newSong('New Song\nKey: C\n\nC G Am F')
                setSongs([...songs, song])
                setActiveId(song.id)
              }}
            >
              Add song
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() =>
                void bandPacketPdf(songs).then((bytes) =>
                  downloadBytes('freeministrykit-band-packet.pdf', bytes, 'application/pdf'),
                )
              }
            >
              Band Packet PDF
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => downloadText('freeministrykit-song-usage.csv', songUsageCsv(songs), 'text/csv')}
            >
              Song Usage CSV
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => downloadText('freeministrykit-setlist-backup.json', JSON.stringify(songs, null, 2), 'application/json')}
            >
              Export JSON backup
            </button>
            <button type="button" className="btn ghost" onClick={() => fileRef.current?.click()}>
              Import JSON backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file) return
                void file.text().then((text) => {
                  const parsed = JSON.parse(text) as SetlistSong[]
                  setSongs(parsed)
                  setActiveId(parsed[0]?.id ?? '')
                })
              }}
            />
          </div>
        </aside>
      </div>
    </ToolChrome>
  )
}
