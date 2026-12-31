import { Link } from 'react-router-dom'
import { toolGuide } from '../data/seo'
import { toolBySlug } from '../data/tools'

export function ToolGuide({ slug }: { slug: string }) {
  const guide = toolGuide(slug)
  if (!guide) return null

  return (
    <section className="tool-guide no-print" aria-labelledby="tool-guide-heading">
      <div className="card stack">
        <p className="eyebrow">Guide</p>
        <h2 id="tool-guide-heading">How to use this tool</h2>
        <ol className="guide-steps">
          {guide.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="card stack">
        <h2>Questions people ask</h2>
        <div className="faq-list">
          {guide.faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="card stack">
        <h2>Related tools</h2>
        <div className="related-tools">
          {guide.related.map((relatedSlug) => {
            const tool = toolBySlug(relatedSlug)
            if (!tool) return null
            return (
              <Link key={tool.slug} className="chip" to={tool.path}>
                {tool.short}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
