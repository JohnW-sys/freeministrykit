import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { CONTACT_EMAIL, FEEDBACK_MAILTO, SPONSOR_MAILTO } from '../data/contact'
import { SPONSOR_SEO } from '../data/seo'
import { copyText } from '../lib/download'
import { sponsorJsonLd } from '../lib/seo'

export function Sponsor() {
  const jsonLd = useMemo(() => sponsorJsonLd(), [])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    const ok = await copyText(CONTACT_EMAIL)
    if (ok) setCopied(true)
  }

  return (
    <div className="wrap sponsor-page">
      <SeoHead page={SPONSOR_SEO} jsonLd={jsonLd} />
      <p className="crumb">
        <Link to="/">FreeMinistryKit</Link>
        <span aria-hidden="true"> / </span>
        <span>Sponsor & Contact</span>
      </p>
      <header className="sponsor-hero">
        <p className="eyebrow">Sponsor & Contact</p>
        <h1>Keep these church tools free</h1>
        <p className="lede">
          FreeMinistryKit is a quiet toolkit for pastors, small-group leaders, church admins, and
          everyday Bible readers. If you would like to sponsor the site or send a note, this page is
          the place to start.
        </p>
      </header>

      <section className="card sponsor-section">
        <h2>What FreeMinistryKit is</h2>
        <p>
          FreeMinistryKit offers 22 free browser tools for sermon prep, small-group planning, church
          PDFs, media, and Bible study. There is no sign-up. Each tool runs locally in the browser, so
          files and drafts stay on the visitor’s device.
        </p>
        <p>
          The site is built to stay useful without invasive ad networks or tracking. People can open a
          tool, finish the work, and leave without creating an account.
        </p>
      </section>

      <section className="card sponsor-section">
        <h2>How sponsorship works</h2>
        <p>
          FreeMinistryKit stays free. To help cover hosting and the time it takes to maintain the
          tools, the site may carry one or two tasteful, relevant sponsor placements.
        </p>
        <p>A good fit is a Christian publisher, seminary, church-management platform, ministry podcast, or Bible study tool that pastors and church teams would actually use.</p>
        <p>
          Placements should feel like a helpful recommendation, not a banner farm. If that sounds like
          your organization, send a short note about who you are and the kind of placement you have in
          mind.
        </p>
      </section>

      <section className="card sponsor-section" id="contact">
        <h2>Contact</h2>
        <p>
          Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Use the buttons below, or
          copy the address if you read mail in the browser.
        </p>
        <div className="contact-actions">
          <a className="btn primary" href={SPONSOR_MAILTO}>
            Sponsor Inquiry
          </a>
          <a className="btn" href={FEEDBACK_MAILTO}>
            General Feedback / Tool Request
          </a>
          <button type="button" className="btn ghost" onClick={() => void copyEmail()}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
        </div>
        <p className="muted copy-status" aria-live="polite">
          {copied ? `${CONTACT_EMAIL} copied to the clipboard.` : `Email: ${CONTACT_EMAIL}`}
        </p>
      </section>
    </div>
  )
}
