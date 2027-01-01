import { useEffect, useMemo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { toolSeo } from '../data/seo'
import type { ToolMeta } from '../data/tools'
import { rememberRecent } from '../lib/fileHandoff'
import { toolJsonLd } from '../lib/seo'
import { SeoHead } from './SeoHead'
import { ToolGuide } from './ToolGuide'

export function ToolChrome({
  tool,
  children,
}: {
  tool: ToolMeta
  children: ReactNode
}) {
  const seo = toolSeo(tool.slug)
  const jsonLd = useMemo(() => toolJsonLd(tool.slug), [tool.slug])

  useEffect(() => {
    rememberRecent(tool.slug)
  }, [tool.slug])

  return (
    <div className="wrap tool-page">
      {seo ? <SeoHead page={seo} jsonLd={jsonLd} /> : null}
      <p className="print-only print-brand">FreeMinistryKit</p>
      <p className="crumb">
        <Link to="/">FreeMinistryKit</Link>
        <span aria-hidden="true"> / </span>
        <span>{tool.short}</span>
      </p>
      <header className="tool-hero">
        <p className="eyebrow">{tool.audience}</p>
        <h1>{tool.name}</h1>
        <p className="lede">{tool.description}</p>
      </header>
      {children}
      <ToolGuide slug={tool.slug} />
      <p className="tool-request-note no-print">
        Have an idea to improve this tool or want another one? <Link to="/request">Request a tool</Link>
      </p>
      <p className="print-only print-brand print-brand-footer">FreeMinistryKit · freeministrykit.com</p>
    </div>
  )
}
