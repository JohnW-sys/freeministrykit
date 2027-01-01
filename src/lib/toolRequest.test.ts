import { describe, expect, it } from 'vitest'
import { CONTACT_EMAIL } from '../data/contact'
import {
  formatToolRequestCopyText,
  formatToolRequestMailto,
  formatToolRequestSubject,
} from './toolRequest'

const fields = {
  idea: 'Visitor follow-up card',
  audience: 'Church Admin / Volunteer' as const,
  details: 'Print a card for first-time guests.',
  name: 'Church secretary',
}

describe('tool request email formatting', () => {
  it('builds a mailto link with the request subject and body', () => {
    expect(formatToolRequestSubject(fields.idea)).toBe('[Tool Request] Visitor follow-up card')
    const mailto = formatToolRequestMailto(fields)
    expect(mailto.startsWith(`mailto:${CONTACT_EMAIL}?`)).toBe(true)
    expect(mailto).toContain(encodeURIComponent('[Tool Request] Visitor follow-up card'))
    expect(mailto).toContain(encodeURIComponent('Church Admin / Volunteer'))
    expect(mailto).toContain(encodeURIComponent('Print a card for first-time guests.'))
  })

  it('includes the destination email in the copied suggestion text', () => {
    const text = formatToolRequestCopyText(fields)
    expect(text).toContain(`To: ${CONTACT_EMAIL}`)
    expect(text).toContain('Subject: [Tool Request] Visitor follow-up card')
    expect(text).toContain('Church secretary')
  })
})
