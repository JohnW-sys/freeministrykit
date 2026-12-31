import { useCallback, useState } from 'react'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { copyText } from '../lib/download'
import { usePersistentState } from '../lib/storage'
import { reflowBrokenLines, textStats } from '../lib/textCleaner'
import { usePendingText } from '../lib/usePendingFiles'

export function TextCleaner() {
  const tool = toolBySlug('text-cleaner')!
  const [text, setText] = usePersistentState(
    'freeministrykit:text-cleaner',
    'The Lord is my shepherd;\nI shall not want.\nHe makes me lie down\nin green pastures.',
  )
  const [copied, setCopied] = useState(false)
  const cleaned = reflowBrokenLines(text)
  const stats = textStats(cleaned)

  const loadText = useCallback((value: string) => setText(value), [setText])
  usePendingText(loadText)

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack">
          <label>
            Pasted text
            <textarea rows={16} value={text} onChange={(event) => setText(event.target.value)} />
          </label>
        </section>
        <section className="card stack">
          <h2>Cleaned text</h2>
          <p className="passage-output">{cleaned}</p>
          <div className="stats">
            <div>
              <span>Words</span>
              <strong>{stats.words}</strong>
            </div>
            <div>
              <span>Characters</span>
              <strong>{stats.characters}</strong>
            </div>
            <div>
              <span>Reading time</span>
              <strong>{stats.reading}</strong>
            </div>
            <div>
              <span>Speaking time</span>
              <strong>{stats.speaking}</strong>
            </div>
          </div>
          <button
            type="button"
            className="btn primary"
            onClick={async () => setCopied(await copyText(cleaned))}
          >
            {copied ? 'Copied' : 'Copy cleaned text'}
          </button>
        </section>
      </div>
    </ToolChrome>
  )
}
