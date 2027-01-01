import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppRoutes } from './App'
import { CONTACT_EMAIL, FEEDBACK_MAILTO, SPONSOR_MAILTO } from './data/contact'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('routes and rendering', () => {
  it('renders the redesigned home hub', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /church tools that stay on your device/i })).toBeInTheDocument()
    expect(screen.getAllByText('FreeMinistryKit').length).toBeGreaterThan(1)
    expect(screen.getByText('freeministrykit.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/search tools/i)).toBeInTheDocument()
    expect(screen.getByText(/30 free tools/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /drop any file/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /sermon time estimator/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /sermon length/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('tab', { name: /small groups/i })).toBeInTheDocument()
    expect(screen.getByText(/nothing uploaded/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sponsor' })).toHaveAttribute('href', '/sponsor')
    expect(screen.getByRole('link', { name: 'Sponsor FreeMinistryKit' })).toHaveAttribute('href', '/sponsor')
    expect(screen.getAllByRole('link', { name: 'Request a Tool' }).length).toBeGreaterThan(1)
    expect(screen.getByRole('link', { name: /suggest a new tool or feature/i })).toHaveAttribute(
      'href',
      '/request',
    )
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`,
    )
  })

  it('renders the request a tool page and submits the form', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    })
    vi.stubGlobal('fetch', fetchMock)

    renderAt('/request')
    expect(screen.getByRole('heading', { name: 'Request a Tool' })).toBeInTheDocument()
    expect(screen.getByText(/send it straight to us/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Open in Email' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Copy Suggestion' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Send Request' }))
    expect(screen.getByRole('alert')).toHaveTextContent(/tool idea/i)

    await user.type(screen.getByLabelText(/tool or feature idea/i), 'Visitor follow-up card')
    await user.type(screen.getByLabelText(/what should it do/i), 'Print a card for first-time guests.')
    await user.click(screen.getByRole('button', { name: 'Send Request' }))
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }),
    )
    expect(await screen.findByText(/thanks! your request has been sent/i)).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('renders the sponsor and contact page', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    renderAt('/sponsor')
    expect(screen.getByRole('heading', { name: /keep these church tools free/i })).toBeInTheDocument()
    expect(screen.getByText(/free browser tools/i)).toBeInTheDocument()
    expect(screen.getByText(/invasive ad networks or tracking/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sponsor Inquiry' })).toHaveAttribute('href', SPONSOR_MAILTO)
    expect(screen.getByRole('link', { name: 'General Feedback / Tool Request' })).toHaveAttribute(
      'href',
      FEEDBACK_MAILTO,
    )

    await user.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL)
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument()
  })

  it.each(['/sponsor/', '/request', '/request/', '/tools/reading-plan/'])(
    'renders %s with a trailing slash',
    (path) => {
      renderAt(path)
      if (path.startsWith('/sponsor')) {
        expect(screen.getByRole('heading', { name: /keep these church tools free/i })).toBeInTheDocument()
      } else if (path.startsWith('/request')) {
        expect(screen.getByRole('heading', { name: 'Request a Tool' })).toBeInTheDocument()
      } else {
        expect(screen.getByRole('heading', { name: 'Custom Bible Reading Plan Maker' })).toBeInTheDocument()
      }
    },
  )

  it.each([
    ['/tools/sermon-length', 'Sermon Length & Pacing Calculator'],
    ['/tools/sermon-outline', 'Sermon Outline & Pulpit Sheet Builder'],
    ['/tools/order-of-service', 'Sunday Order-of-Service Run-Sheet Builder'],
    ['/tools/discussion-guide', 'Small-Group Discussion Guide Maker'],
    ['/tools/reading-plan', 'Custom Bible Reading Plan Maker'],
    ['/tools/verse-graphic', 'Scripture Verse Slide & Graphic Maker'],
    ['/tools/memory-deck', 'Scripture Memory Flashcard Deck'],
    ['/tools/creeds', 'Historic Creeds & Confessions Explorer'],
    ['/tools/merge-pdf', 'Merge PDFs'],
    ['/tools/split-pdf', 'Split & Extract PDF Pages'],
    ['/tools/organize-pdf', 'PDF Page Organizer'],
    ['/tools/images-to-pdf', 'Images to PDF'],
    ['/tools/compress-pdf', 'Compress PDF'],
    ['/tools/sign-pdf', 'Sign & Stamp PDF'],
    ['/tools/qr-code', 'Church QR Code Maker'],
    ['/tools/image-resizer', 'Image Resizer & Compressor'],
    ['/tools/image-converter', 'Image Converter'],
    ['/tools/connect-card', 'Printable Invite & Connect Card Maker'],
    ['/tools/preaching-calendar', 'Preaching Calendar & Series Planner'],
    ['/tools/passage-formatter', 'Scripture Passage Formatter'],
    ['/tools/volunteer-scheduler', 'Volunteer & Small-Group Rotation Scheduler'],
    ['/tools/text-cleaner', 'Clean Text & Reading-Time Formatter'],
    ['/tools/church-bulletin', 'Church Bulletin & Folded Program Maker'],
    ['/tools/worship-slides', 'Worship Lyric Slide Maker'],
    ['/tools/giving-statements', 'Year-End Giving Statement Generator'],
    ['/tools/chord-transposer', 'Worship Chord Transposer & Setlist Builder'],
    ['/tools/prayer-list', 'Prayer List & Answered Prayer Organizer'],
    ['/tools/announcement-loop', 'Church Announcement Loop & Countdown Screen'],
    ['/tools/parallel-gospels', 'Parallel Gospels & Topical Bible Explorer'],
    ['/tools/study-worksheet', 'Personal Bible Study Worksheet Maker'],
  ])('renders %s', (path, heading) => {
    renderAt(path)
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
  })
})
