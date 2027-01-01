import { describe, expect, it, vi } from 'vitest'
import { CONTACT_EMAIL } from '../data/contact'
import { FORM_SUBMIT_URL, buildToolRequestBody, submitToolRequest } from './toolRequest'

describe('tool request form submit', () => {
  it('builds a FormSubmit payload with optional reply fields', () => {
    expect(
      buildToolRequestBody({
        idea: 'Visitor card',
        details: 'Print a follow-up card.',
        email: 'pastor@example.church',
        honey: '',
      }),
    ).toEqual({
      idea: 'Visitor card',
      details: 'Print a follow-up card.',
      email: 'pastor@example.church',
      replyto: 'pastor@example.church',
      _subject: 'FreeMinistryKit Tool Request',
      _template: 'table',
      _captcha: 'false',
      _honey: '',
    })
  })

  it('posts JSON to the FormSubmit ajax endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    await submitToolRequest({
      idea: 'Visitor card',
      details: 'Print a follow-up card.',
      email: '',
      honey: '',
    })
    expect(fetchMock).toHaveBeenCalledWith(
      FORM_SUBMIT_URL,
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }),
    )
    expect(FORM_SUBMIT_URL).toBe(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`)
    vi.unstubAllGlobals()
  })
})
