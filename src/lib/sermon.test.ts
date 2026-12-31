import { describe, expect, it } from 'vitest'
import {
  compareTarget,
  countWords,
  detectSections,
  estimateSeconds,
  formatDuration,
} from './sermon'

describe('sermon pacing math', () => {
  it('counts words and estimates speaking time from wpm', () => {
    const text = 'The Lord is my shepherd I shall not want'
    expect(countWords(text)).toBe(9)
    expect(estimateSeconds(135, 135)).toBe(60)
    expect(formatDuration(90)).toBe('1:30')
    expect(formatDuration(3661)).toBe('1:01:01')
  })

  it('compares estimated time with a target length', () => {
    const over = compareTarget(32 * 60, 30)
    expect(over.status).toBe('over')
    expect(over.label).toContain('over target')

    const under = compareTarget(28 * 60, 30)
    expect(under.status).toBe('under')
    expect(under.label).toContain('under target')
  })

  it('breaks a manuscript into timed sections from markdown, numbered, and all-caps headings', () => {
    const manuscript = `# Opening Prayer
Welcome friends.

POINT ONE
The shepherd provides.

2. The valley
Even though I walk through the valley.`

    const sections = detectSections(manuscript)
    expect(sections.map((section) => section.title)).toEqual([
      'Opening Prayer',
      'POINT ONE',
      '2. The valley',
    ])
    expect(sections[0].words).toBeGreaterThan(2)
    const totalWords = sections.reduce((sum, section) => sum + section.words, 0)
    expect(totalWords).toBe(countWords(manuscript.replace(/^#+\s+/gm, '')))
  })
})
