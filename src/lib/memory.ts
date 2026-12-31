export type Mastery = 'new' | 'learning' | 'mastered'

export function firstLetterHint(text: string): string {
  return text.replace(/\S+/g, (token) => {
    const match = token.match(/^([^A-Za-z]*)([A-Za-z])(.*)$/)
    if (!match) return token
    const [, prefix, letter, rest] = match
    const trailing = rest.match(/[^A-Za-z0-9]*$/)?.[0] ?? ''
    return `${prefix}${letter}${trailing}`
  })
}

export function nextMastery(current: Mastery, knewIt: boolean): Mastery {
  if (!knewIt) return current === 'mastered' ? 'learning' : 'new'
  if (current === 'new') return 'learning'
  return 'mastered'
}
