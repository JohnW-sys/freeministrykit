import { describe, expect, it } from 'vitest'
import { firstLetterHint, nextMastery } from './memory'

describe('first-letter memory hint generator', () => {
  it('keeps the first letter of each word and trailing punctuation', () => {
    expect(firstLetterHint('For God so loved the world...')).toBe('F G s l t w...')
    expect(
      firstLetterHint('The Lord is my shepherd; I shall not want.'),
    ).toBe('T L i m s; I s n w.')
  })

  it('advances and resets mastery', () => {
    expect(nextMastery('new', true)).toBe('learning')
    expect(nextMastery('learning', true)).toBe('mastered')
    expect(nextMastery('mastered', false)).toBe('learning')
  })
})
