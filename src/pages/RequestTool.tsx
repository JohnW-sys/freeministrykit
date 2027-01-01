import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { CONTACT_EMAIL } from '../data/contact'
import { REQUEST_SEO } from '../data/seo'
import { copyText } from '../lib/download'
import { requestJsonLd } from '../lib/seo'
import {
  REQUEST_AUDIENCES,
  formatToolRequestCopyText,
  formatToolRequestMailto,
  type RequestAudience,
} from '../lib/toolRequest'

export function RequestTool() {
  const jsonLd = useMemo(() => requestJsonLd(), [])
  const [idea, setIdea] = useState('')
  const [audience, setAudience] = useState<RequestAudience>('Pastor / Preacher')
  const [details, setDetails] = useState('')
  const [name, setName] = useState('')
  const [ideaError, setIdeaError] = useState('')
  const [copiedSuggestion, setCopiedSuggestion] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const fields = { idea, audience, details, name }

  useEffect(() => {
    if (!copiedSuggestion && !copiedEmail) return
    const timer = window.setTimeout(() => {
      setCopiedSuggestion(false)
      setCopiedEmail(false)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [copiedEmail, copiedSuggestion])

  function requireIdea(): boolean {
    if (idea.trim()) {
      setIdeaError('')
      return true
    }
    setIdeaError('Add a short tool or feature idea before sending or copying.')
    return false
  }

  function openEmail(event: FormEvent) {
    event.preventDefault()
    if (!requireIdea()) return
    window.location.href = formatToolRequestMailto(fields)
  }

  async function copySuggestion() {
    if (!requireIdea()) return
    const ok = await copyText(formatToolRequestCopyText(fields))
    if (ok) setCopiedSuggestion(true)
  }

  async function copyEmail() {
    const ok = await copyText(CONTACT_EMAIL)
    if (ok) setCopiedEmail(true)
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
        <p className="eyebrow">Request a Tool</p>
        <h1>Suggest a tool or improvement</h1>
        <p className="lede">
          FreeMinistryKit is a small set of free browser tools for pastors, small-group leaders, church
          admins, and everyday Bible readers. If something is missing, or a current tool could work
          better, send a short note.
        </p>
      </header>

      <section className="card request-section">
        <h2>What to include</h2>
        <p>
          A useful request names the task, who it is for, and the problem it should solve. There is no
          account and no form service. The buttons below open your email app or copy the note so you
          can paste it into webmail.
        </p>
        <p>
          Suggestions are read as time allows. This page does not promise a ship date or a public
          roadmap.
        </p>
      </section>

      <form className="card request-form" onSubmit={openEmail} noValidate>
        <label>
          Tool or feature idea
          <input
            value={idea}
            onChange={(event) => {
              setIdea(event.target.value)
              if (ideaError) setIdeaError('')
            }}
            placeholder="Example: printable visitor follow-up card"
            required
            aria-invalid={ideaError ? true : undefined}
            aria-describedby={ideaError ? 'idea-error' : undefined}
          />
        </label>
        {ideaError ? (
          <p className="request-error" id="idea-error" role="alert">
            {ideaError}
          </p>
        ) : null}

        <fieldset className="audience-pills">
          <legend>Who it&apos;s for</legend>
          <div className="chip-row">
            {REQUEST_AUDIENCES.map((item) => (
              <button
                key={item}
                type="button"
                className={audience === item ? 'chip active' : 'chip'}
                aria-pressed={audience === item}
                onClick={() => setAudience(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          What it should do / problem it solves
          <textarea
            rows={5}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="Describe the Sunday, class, or study task this would help with."
          />
        </label>

        <label>
          Name or church role <span className="muted">(optional)</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Example: youth pastor, church secretary"
          />
        </label>

        <div className="contact-actions">
          <button type="submit" className="btn primary">
            Open in Email
          </button>
          <button type="button" className="btn" onClick={() => void copySuggestion()}>
            {copiedSuggestion ? 'Copied!' : 'Copy Suggestion'}
          </button>
        </div>
        <p className="muted copy-status" aria-live="polite">
          {copiedSuggestion
            ? 'Suggestion copied. Paste it into your email and send it to hello@freeministrykit.com.'
            : 'Open in Email uses your mail app. Copy Suggestion is the fallback for webmail.'}
        </p>
      </form>

      <section className="card request-section">
        <h2>Email</h2>
        <p>
          Write directly to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you would rather
          skip the form.
        </p>
        <div className="contact-actions">
          <a className="btn" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <button type="button" className="btn ghost" onClick={() => void copyEmail()}>
            {copiedEmail ? 'Copied!' : 'Copy email'}
          </button>
        </div>
        <p className="muted copy-status" aria-live="polite">
          {copiedEmail ? `${CONTACT_EMAIL} copied to the clipboard.` : `Email: ${CONTACT_EMAIL}`}
        </p>
      </section>
    </div>
  )
}
