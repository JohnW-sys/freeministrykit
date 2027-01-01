import { CONTACT_EMAIL } from '../data/contact'
import { HOME_SEO, REQUEST_SEO, SPONSOR_SEO, TOOL_GUIDES, TOOL_SEO, allIndexablePages, type FaqItem, type PageSeo } from '../data/seo'
import { TOOLS } from '../data/tools'
import { absoluteUrl, getSiteUrl, normalizePathname, ogImageUrl } from './siteUrl'

export function upsertMeta(selector: string, attributes: Record<string, string>): void {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    document.head.append(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

export function applyPageSeo(page: PageSeo, jsonLd: unknown, robots = 'index,follow'): void {
  const siteUrl = getSiteUrl()
  const url = absoluteUrl(page.path, siteUrl)
  const image = ogImageUrl(siteUrl)
  document.title = page.title
  upsertMeta('meta[name="description"]', { name: 'description', content: page.description })
  upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })
  upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: url })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: page.title })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: page.description })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: page.title })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: page.description })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })

  let script = document.getElementById('freeministrykit-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'freeministrykit-jsonld'
    script.setAttribute('type', 'application/ld+json')
    document.head.append(script)
  }
  script.textContent = JSON.stringify(jsonLd)
}

export function homeJsonLd(siteUrl = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeMinistryKit',
    url: absoluteUrl('/', siteUrl),
    image: ogImageUrl(siteUrl),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: HOME_SEO.description,
  }
}

export function sponsorJsonLd(siteUrl = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: SPONSOR_SEO.title,
    url: absoluteUrl(SPONSOR_SEO.path, siteUrl),
    image: ogImageUrl(siteUrl),
    description: SPONSOR_SEO.description,
    email: CONTACT_EMAIL,
  }
}

export function requestJsonLd(siteUrl = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: REQUEST_SEO.title,
    url: absoluteUrl(REQUEST_SEO.path, siteUrl),
    image: ogImageUrl(siteUrl),
    description: REQUEST_SEO.description,
    email: CONTACT_EMAIL,
  }
}

export function toolJsonLd(slug: string, siteUrl = getSiteUrl()) {
  const seo = TOOL_SEO[slug]
  const guide = TOOL_GUIDES[slug]
  const tool = TOOLS.find((item) => item.slug === slug)
  if (!seo || !guide || !tool) return []
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${tool.name} | FreeMinistryKit`,
      url: absoluteUrl(seo.path, siteUrl),
      image: ogImageUrl(siteUrl),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description: seo.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq: FaqItem) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]
}

export function buildSitemapXml(siteUrl = getSiteUrl(), lastmod = '2026-12-31'): string {
  const urls = allIndexablePages()
    .map(
      (page) => `  <url>
    <loc>${absoluteUrl(page.path, siteUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

export function buildRobotsTxt(siteUrl = getSiteUrl()): string {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
}

export function seoForPath(pathname: string): PageSeo | undefined {
  const path = normalizePathname(pathname)
  if (path === '/') return HOME_SEO
  if (path === '/sponsor') return SPONSOR_SEO
  if (path === '/request') return REQUEST_SEO
  return Object.values(TOOL_SEO).find((page) => page.path === path)
}
