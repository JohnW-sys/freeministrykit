import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { CONTACT_EMAIL } from '../data/contact'
import { REQUEST_SEO } from '../data/seo'
import { requestJsonLd } from '../lib/seo'
import { submitToolRequest } from '../lib/toolRequest'

export function RequestTool() {
  const jsonLd = useMemo(() => requestJsonLd(), [])
  const [idea, setIdea] = useState('')
  const [details, setDetails] = useState('')
  const [email, setEmail] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  function resetForm() {
    setIdea('')
    setDetails('')
    setEmail('')
    setBotcheck('')
    setStatus('idle')
    setError('')
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!idea.trim() || !details.trim()) {
      setError('Add a tool idea and a short description of what it should do.')
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      await submitToolRequest({ idea, details, email, botcheck })
      setStatus('sent')
    } catch {
      setStatus('error')
      setError(`The request could not be sent. Please try again or email ${CONTACT_EMAIL}.`)
    }
  }

  return (
    <div className="wrap request-page">
      <SeoHead page={REQUEST_SEO} jsonLd={jsonLd} />
      <p className="crumb">
        <Link to="/">FreeMinistryKit</Link>
        <span aria-hidden="true"> / </span>
        <span>Request a Tool</span>
      </p>
      <header className="request-hero">
        <h1>Request a Tool</h1>
        <p className="lede">Missing a tool you need or have an idea to improve one? Send it straight to us.</p>
      </header>

      {status === 'sent' ? (
        <section className="card request-section" aria-live="polite">
          <h2>Thanks! Your request has been sent.</h2>
          <p>We read every note. A reply is sent only if you included an email address.</p>
          <button type="button" className="btn primary" onClick={resetForm}>
            Send another request
          </button>
        </section>
      ) : (
        <form className="card request-form" onSubmit={(event) => void onSubmit(event)} noValidate>
          <label>
            Tool or feature idea
            <input
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              placeholder="Example: printable visitor follow-up card"
              required
            />
          </label>
          <label>
            What should it do?
            <textarea
              rows={5}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              placeholder="Describe the Sunday, class, or study task this would help with."
              required
            />
          </label>
          <label>
            Your email (optional)
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
            <span className="muted">Only if you'd like a reply</span>
          </label>
          <label className="hp-field" aria-hidden="true">
            Company
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              checked={Boolean(botcheck)}
              onChange={(event) => setBotcheck(event.target.checked ? 'bot' : '')}
            />
          </label>
          {error ? (
            <p className="request-error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="btn primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Request'}
          </button>
        </form>
      )}
    </div>
  )
}
