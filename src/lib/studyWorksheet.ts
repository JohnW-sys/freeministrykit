export type WorksheetTemplate = 'soap' | 'inductive' | 'sermon'

export interface WorksheetState {
  template: WorksheetTemplate
  largePrint: boolean
  passage: string
  fields: Record<string, string>
  weeks: number
}

export const WORKSHEET_FIELDS: Record<WorksheetTemplate, { key: string; label: string }[]> = {
  soap: [
    { key: 'scripture', label: 'Scripture' },
    { key: 'observation', label: 'Observation' },
    { key: 'application', label: 'Application' },
    { key: 'prayer', label: 'Prayer' },
  ],
  inductive: [
    { key: 'observation', label: 'Observation' },
    { key: 'interpretation', label: 'Interpretation' },
    { key: 'application', label: 'Application' },
  ],
  sermon: [
    { key: 'passage', label: 'Passage' },
    { key: 'points', label: 'Key Points' },
    { key: 'questions', label: 'Questions' },
    { key: 'takeaways', label: 'Takeaways' },
  ],
}

export const INITIAL_WORKSHEET: WorksheetState = {
  template: 'soap',
  largePrint: false,
  passage: '',
  fields: {},
  weeks: 4,
}

export function worksheetLines(state: WorksheetState, filled: boolean): string[] {
  const lines = [`Passage: ${state.passage || '______________________________'}`]
  for (const field of WORKSHEET_FIELDS[state.template]) {
    lines.push('')
    lines.push(field.label)
    lines.push(filled ? state.fields[field.key] || '' : '________________________________')
    if (!filled) {
      lines.push('________________________________')
      lines.push('________________________________')
    }
  }
  return lines
}
