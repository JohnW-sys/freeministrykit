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
    expect(screen.getByText(/22 free tools/i)).toBeInTheDocument()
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

  it('renders the request a tool page and copies a suggestion', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    renderAt('/request')
    expect(screen.getByRole('heading', { name: /suggest a tool or improvement/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pastor / Preacher' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Small-Group Leader' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Church Admin / Volunteer' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Everyday Bible Reader' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Other' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open in Email' }))
    expect(screen.getByRole('alert')).toHaveTextContent(/short tool or feature idea/i)

    await user.type(screen.getByLabelText(/tool or feature idea/i), 'Visitor follow-up card')
    await user.click(screen.getByRole('button', { name: 'Church Admin / Volunteer' }))
    await user.type(
      screen.getByLabelText(/what it should do/i),
      'Print a card for first-time guests.',
    )
    await user.click(screen.getByRole('button', { name: 'Copy Suggestion' }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Visitor follow-up card'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining(CONTACT_EMAIL))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('[Tool Request] Visitor follow-up card'))
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL)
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
    expect(screen.getByText(/22 free browser tools/i)).toBeInTheDocument()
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
        expect(screen.getByRole('heading', { name: /suggest a tool or improvement/i })).toBeInTheDocument()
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
  ])('renders %s', (path, heading) => {
    renderAt(path)
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
  })
})
