import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'

const NOT_FOUND_SEO = {
  path: '/404',
  title: 'Page not found | FreeMinistryKit',
  description: 'That FreeMinistryKit page is not available. Return to the free church tools home page.',
  changefreq: 'monthly' as const,
  priority: '0.1',
}

export function NotFound() {
  return (
    <div className="wrap tool-page">
      <SeoHead page={NOT_FOUND_SEO} jsonLd={{}} robots="noindex,follow" />
      <h1>Page not found</h1>
      <p>That tool is not in this kit.</p>
      <Link className="btn primary" to="/">
        Back to FreeMinistryKit
      </Link>
    </div>
  )
}
