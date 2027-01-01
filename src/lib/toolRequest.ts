export const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
export const WEB3FORMS_ACCESS_KEY = '4e9e60fe-2d2e-433e-b377-e24d50e018be'

export interface ToolRequestPayload {
  idea: string
  details: string
  email: string
  botcheck: string
}

export function buildToolRequestBody(payload: ToolRequestPayload): Record<string, string> {
  const idea = payload.idea.trim()
  const body: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `FreeMinistryKit Tool Request: ${idea}`,
    from_name: 'FreeMinistryKit',
    botcheck: payload.botcheck,
    idea,
    details: payload.details.trim(),
  }
  const email = payload.email.trim()
  if (email) {
    body.email = email
    body.replyto = email
  }
  return body
}

export async function submitToolRequest(payload: ToolRequestPayload): Promise<void> {
  if (payload.botcheck.trim()) return
  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(buildToolRequestBody(payload)),
  })
  const data = (await response.json().catch(() => null)) as { success?: boolean } | null
  if (!response.ok || data?.success !== true) {
    throw new Error('Request failed')
  }
}
