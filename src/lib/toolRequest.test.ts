import { describe, expect, it, vi } from 'vitest'
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL, buildToolRequestBody, submitToolRequest } from './toolRequest'

describe('tool request form submit', () => {
  it('builds a Web3Forms payload with optional reply fields', () => {
    expect(
      buildToolRequestBody({
        idea: 'Visitor card',
        details: 'Print a follow-up card.',
        email: 'pastor@example.church',
        botcheck: '',
      }),
    ).toEqual({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: 'FreeMinistryKit Tool Request: Visitor card',
      from_name: 'FreeMinistryKit',
      botcheck: '',
      idea: 'Visitor card',
      details: 'Print a follow-up card.',
      email: 'pastor@example.church',
      replyto: 'pastor@example.church',
    })
  })

  it('posts JSON to the Web3Forms endpoint and requires success', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    })
    vi.stubGlobal('fetch', fetchMock)
    await submitToolRequest({
      idea: 'Visitor card',
      details: 'Print a follow-up card.',
      email: '',
      botcheck: '',
    })
    expect(fetchMock).toHaveBeenCalledWith(
      WEB3FORMS_URL,
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(
          buildToolRequestBody({
            idea: 'Visitor card',
            details: 'Print a follow-up card.',
            email: '',
            botcheck: '',
          }),
        ),
      }),
    )
    expect(WEB3FORMS_URL).toBe('https://api.web3forms.com/submit')
    vi.unstubAllGlobals()
  })
})
