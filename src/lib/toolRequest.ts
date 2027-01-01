import { CONTACT_EMAIL } from '../data/contact'

export const FORM_SUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

export interface ToolRequestPayload {
  idea: string
  details: string
  email: string
  honey: string
}

export function buildToolRequestBody(payload: ToolRequestPayload): Record<string, string> {
  const body: Record<string, string> = {
    idea: payload.idea.trim(),
    details: payload.details.trim(),
    _subject: 'FreeMinistryKit Tool Request',
    _template: 'table',
    _captcha: 'false',
    _honey: payload.honey,
  }
  const email = payload.email.trim()
  if (email) {
    body.email = email
    body.replyto = email
  }
  return body
}

export async function submitToolRequest(payload: ToolRequestPayload): Promise<void> {
  if (payload.honey.trim()) return
  const response = await fetch(FORM_SUBMIT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(buildToolRequestBody(payload)),
  })
  if (!response.ok) {
    throw new Error('Request failed')
  }
}
