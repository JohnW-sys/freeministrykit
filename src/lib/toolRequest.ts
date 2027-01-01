import { CONTACT_EMAIL } from '../data/contact'

export const REQUEST_AUDIENCES = [
  'Pastor / Preacher',
  'Small-Group Leader',
  'Church Admin / Volunteer',
  'Everyday Bible Reader',
  'Other',
] as const

export type RequestAudience = (typeof REQUEST_AUDIENCES)[number]

export interface ToolRequestFields {
  idea: string
  audience: RequestAudience
  details: string
  name: string
}

export function formatToolRequestSubject(idea: string): string {
  return `[Tool Request] ${idea.trim()}`
}

export function formatToolRequestBody(fields: ToolRequestFields): string {
  const lines = [
    `Tool or feature idea: ${fields.idea.trim()}`,
    `Who it's for: ${fields.audience}`,
    `What it should do: ${fields.details.trim() || '(not provided)'}`,
    `Name or church role: ${fields.name.trim() || '(not provided)'}`,
  ]
  return lines.join('\n')
}

export function formatToolRequestMailto(fields: ToolRequestFields): string {
  const subject = encodeURIComponent(formatToolRequestSubject(fields.idea))
  const body = encodeURIComponent(formatToolRequestBody(fields))
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}

export function formatToolRequestCopyText(fields: ToolRequestFields): string {
  return [
    `To: ${CONTACT_EMAIL}`,
    `Subject: ${formatToolRequestSubject(fields.idea)}`,
    '',
    formatToolRequestBody(fields),
  ].join('\n')
}
