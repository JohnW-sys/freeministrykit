export function stripVerseNumbers(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/^\s*(?:\[\d+\]|\d+[.)]?)\s+/, '').trim())
    .join('\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}

export function cleanBulletinCopy(text: string): string {
  return stripVerseNumbers(text).replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim()
}

export function splitSlides(text: string, wordsPerSlide: number): string[] {
  const words = cleanBulletinCopy(text).split(/\s+/).filter(Boolean)
  const size = Math.max(4, wordsPerSlide)
  const slides: string[] = []
  for (let index = 0; index < words.length; index += size) {
    slides.push(words.slice(index, index + size).join(' '))
  }
  return slides
}

export function responsiveReading(text: string): { role: 'Leader' | 'Congregation'; line: string }[] {
  const cleaned = stripVerseNumbers(text)
  const chunks = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
  return chunks.map((line, index) => ({
    role: index % 2 === 0 ? 'Leader' : 'Congregation',
    line,
  }))
}

export function responsivePlainText(text: string): string {
  return responsiveReading(text)
    .map((item) => `${item.role}: ${item.line}`)
    .join('\n')
}
