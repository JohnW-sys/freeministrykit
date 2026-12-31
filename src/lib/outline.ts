import { countWords, estimateSeconds } from './sermon'

export interface OutlinePoint {
  id: string
  title: string
  scripture: string
  illustration: string
  application: string
}

export interface SermonOutline {
  title: string
  passage: string
  bigIdea: string
  introduction: string
  points: OutlinePoint[]
  conclusion: string
}

export function emptyPoint(id: string): OutlinePoint {
  return { id, title: '', scripture: '', illustration: '', application: '' }
}

export const DEFAULT_OUTLINE: SermonOutline = {
  title: '',
  passage: '',
  bigIdea: '',
  introduction: '',
  points: [emptyPoint('p1'), emptyPoint('p2'), emptyPoint('p3')],
  conclusion: '',
}

export function outlineWordCount(outline: SermonOutline): number {
  const chunks = [
    outline.title,
    outline.passage,
    outline.bigIdea,
    outline.introduction,
    outline.conclusion,
    ...outline.points.flatMap((point) => [
      point.title,
      point.scripture,
      point.illustration,
      point.application,
    ]),
  ]
  return chunks.reduce((sum, chunk) => sum + countWords(chunk), 0)
}

export function outlineSeconds(outline: SermonOutline, wpm = 135): number {
  return estimateSeconds(outlineWordCount(outline), wpm)
}

export function outlineMarkdown(outline: SermonOutline): string {
  const lines = [
    `# ${outline.title || 'Untitled sermon'}`,
    '',
    outline.passage ? `**Passage:** ${outline.passage}` : '',
    outline.bigIdea ? `**Big idea:** ${outline.bigIdea}` : '',
    '',
    '## Introduction',
    '',
    outline.introduction || '',
    '',
  ]
  outline.points.forEach((point, index) => {
    lines.push(`## ${index + 1}. ${point.title || 'Point'}`)
    lines.push('')
    if (point.scripture) lines.push(`**Scripture:** ${point.scripture}`, '')
    if (point.illustration) lines.push(`**Illustration:** ${point.illustration}`, '')
    if (point.application) lines.push(`**Application:** ${point.application}`, '')
  })
  lines.push('## Conclusion', '', outline.conclusion || '', '')
  return lines.filter((line, index, all) => !(line === '' && all[index - 1] === '')).join('\n')
}
