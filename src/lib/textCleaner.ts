import { countWords, estimateSeconds, formatDuration } from './sermon'

export function normalizeQuotes(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00a0/g, ' ')
}

export function reflowBrokenLines(text: string): string {
  const lines = normalizeQuotes(text).replace(/\r\n/g, '\n').split('\n')
  const paragraphs: string[] = []
  let current = ''

  for (const raw of lines) {
    const line = raw.replace(/[ \t]+/g, ' ').trim()
    if (!line) {
      if (current) paragraphs.push(current)
      current = ''
      continue
    }
    if (!current) {
      current = line
      continue
    }
    const continues = !/[.!?:"”']$/.test(current) || /^[a-z]/.test(line)
    current = continues ? `${current} ${line}` : `${current}\n${line}`
  }
  if (current) paragraphs.push(current)
  return paragraphs.join('\n\n').replace(/[ \t]{2,}/g, ' ').trim()
}

export function textStats(text: string): {
  words: number
  characters: number
  charactersNoSpaces: number
  reading: string
  speaking: string
} {
  const words = countWords(text)
  return {
    words,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    reading: formatDuration(estimateSeconds(words, 200)),
    speaking: formatDuration(estimateSeconds(words, 135)),
  }
}
