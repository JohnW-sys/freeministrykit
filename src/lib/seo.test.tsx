import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '../App'
import { CONTACT_EMAIL, FEEDBACK_MAILTO, SPONSOR_MAILTO } from '../data/contact'
import { HOME_SEO, REQUEST_SEO, SPONSOR_SEO, TOOL_GUIDES, TOOL_SEO } from '../data/seo'
import { TOOLS } from '../data/tools'
import { buildRobotsTxt, buildSitemapXml, seoForPath } from './seo'
import { DEFAULT_SITE_URL, absoluteUrl, ogImageUrl } from './siteUrl'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('SEO metadata and crawl files', () => {
  it('gives the home page, sponsor page, request page, and all 22 tools unique titles, descriptions, and FAQs', () => {
    expect(TOOLS).toHaveLength(22)
    const titles = [
      HOME_SEO.title,
      SPONSOR_SEO.title,
      REQUEST_SEO.title,
      ...TOOLS.map((tool) => TOOL_SEO[tool.slug].title),
    ]
    const descriptions = [
      HOME_SEO.description,
      SPONSOR_SEO.description,
      REQUEST_SEO.description,
      ...TOOLS.map((tool) => TOOL_SEO[tool.slug].description),
    ]
    expect(new Set(titles).size).toBe(25)
    expect(new Set(descriptions).size).toBe(25)
    expect(titles.every((title) => title.endsWith('| FreeMinistryKit'))).toBe(true)
    expect(titles.some((title) => title.includes('ShepherdKit'))).toBe(false)
    expect(SPONSOR_SEO.title).toBe('Sponsor & Contact | FreeMinistryKit')
    expect(SPONSOR_SEO.path).toBe('/sponsor')
    expect(SPONSOR_SEO.description).toContain(CONTACT_EMAIL)
    expect(REQUEST_SEO.title).toBe('Request a Tool | FreeMinistryKit')
    expect(REQUEST_SEO.path).toBe('/request')
    expect(REQUEST_SEO.description).toContain(CONTACT_EMAIL)

    for (const tool of TOOLS) {
      const seo = TOOL_SEO[tool.slug]
      const guide = TOOL_GUIDES[tool.slug]
      expect(seo.path).toBe(tool.path)
      expect(seo.title.length).toBeGreaterThan(20)
      expect(seo.description.length).toBeGreaterThan(50)
      expect(guide.steps.length).toBeGreaterThanOrEqual(3)
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3)
      expect(guide.related.length).toBeGreaterThanOrEqual(3)
      for (const related of guide.related) {
        expect(TOOLS.some((item) => item.slug === related)).toBe(true)
      }
    }
  })

  it('lists the home page, sponsor page, request page, and every tool in sitemap.xml and points robots.txt at it', () => {
    const sitemap = buildSitemapXml(DEFAULT_SITE_URL)
    const robots = buildRobotsTxt(DEFAULT_SITE_URL)
    expect(sitemap.match(/<loc>/g)).toHaveLength(25)
    expect(sitemap).toContain(`<loc>${DEFAULT_SITE_URL}/</loc>`)
    expect(sitemap).toContain(`<loc>${DEFAULT_SITE_URL}/sponsor/</loc>`)
    expect(sitemap).toContain(`<loc>${DEFAULT_SITE_URL}/request/</loc>`)
    expect(sitemap).not.toContain(`<loc>${DEFAULT_SITE_URL}/sponsor</loc>`)
    expect(sitemap).not.toContain(`<loc>${DEFAULT_SITE_URL}/request</loc>`)
    expect(sitemap).toContain('<lastmod>')
    expect(sitemap).toContain('<changefreq>')
    expect(sitemap).toContain('<priority>')
    for (const tool of TOOLS) {
      expect(sitemap).toContain(`<loc>${absoluteUrl(tool.path, DEFAULT_SITE_URL)}</loc>`)
      expect(sitemap).not.toContain(`<loc>${DEFAULT_SITE_URL}${tool.path}</loc>`)
    }
    expect(robots).toContain('Allow: /')
    expect(robots).toContain(`Sitemap: ${DEFAULT_SITE_URL}/sitemap.xml`)

    const publicRobots = readFileSync(resolve('public/robots.txt'), 'utf8')
    const publicSitemap = readFileSync(resolve('public/sitemap.xml'), 'utf8')
    expect(publicRobots).toContain('Sitemap: https://freeministrykit.com/sitemap.xml')
    expect(publicSitemap.match(/<loc>/g)).toHaveLength(25)
    expect(publicSitemap).toContain('https://freeministrykit.com/sponsor/')
    expect(publicSitemap).toContain('https://freeministrykit.com/request/')
    expect(publicSitemap).toContain('https://freeministrykit.com/tools/merge-pdf/')
    expect(publicSitemap).not.toContain('<loc>https://freeministrykit.com/sponsor</loc>')
    expect(publicSitemap).not.toContain('<loc>https://freeministrykit.com/request</loc>')
  })

  it('builds trailing-slash page URLs and an absolute sharing image URL from SITE_URL', () => {
    expect(absoluteUrl('/', DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/`)
    expect(absoluteUrl('/sponsor', DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/sponsor/`)
    expect(absoluteUrl('/sponsor/', DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/sponsor/`)
    expect(absoluteUrl('/tools/reading-plan', DEFAULT_SITE_URL)).toBe(
      `${DEFAULT_SITE_URL}/tools/reading-plan/`,
    )
    expect(ogImageUrl(DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/og.jpg`)
    expect(absoluteUrl('/request', DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/request/`)
    expect(absoluteUrl('/request/', DEFAULT_SITE_URL)).toBe(`${DEFAULT_SITE_URL}/request/`)
    expect(seoForPath('/sponsor/')?.path).toBe('/sponsor')
    expect(seoForPath('/request/')?.path).toBe('/request')
    expect(seoForPath('/tools/reading-plan/')?.path).toBe('/tools/reading-plan')
  })

  it('updates home page metadata and WebApplication structured data', () => {
    renderAt('/')
    expect(document.title).toBe(HOME_SEO.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      HOME_SEO.description,
    )
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${DEFAULT_SITE_URL}/`,
    )
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/`,
    )
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain('WebApplication')
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain('FreeMinistryKit')
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(screen.getAllByText('FreeMinistryKit').length).toBeGreaterThan(1)
    expect(screen.getByRole('link', { name: 'Sponsor FreeMinistryKit' })).toHaveAttribute('href', '/sponsor')
    expect(screen.getAllByRole('link', { name: 'Request a Tool' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /suggest a new tool or feature/i })).toHaveAttribute(
      'href',
      '/request',
    )
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`,
    )
  })

  it('updates request page metadata, Open Graph tags, and JSON-LD', () => {
    renderAt('/request')
    expect(document.title).toBe(REQUEST_SEO.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      REQUEST_SEO.description,
    )
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${DEFAULT_SITE_URL}/request/`,
    )
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      REQUEST_SEO.title,
    )
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/request/`,
    )
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain('ContactPage')
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
      `${DEFAULT_SITE_URL}/request/`,
    )
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(screen.getByRole('heading', { name: /suggest a tool or improvement/i })).toBeInTheDocument()
  })

  it('updates sponsor page metadata, Open Graph tags, and contact links', () => {
    renderAt('/sponsor')
    expect(document.title).toBe(SPONSOR_SEO.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      SPONSOR_SEO.description,
    )
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${DEFAULT_SITE_URL}/sponsor/`,
    )
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      SPONSOR_SEO.title,
    )
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      SPONSOR_SEO.description,
    )
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/sponsor/`,
    )
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain('ContactPage')
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(CONTACT_EMAIL)
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
      `${DEFAULT_SITE_URL}/sponsor/`,
    )
    expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
      `${DEFAULT_SITE_URL}/og.jpg`,
    )
    expect(screen.getByRole('heading', { name: /keep these church tools free/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sponsor Inquiry' })).toHaveAttribute('href', SPONSOR_MAILTO)
    expect(screen.getByRole('link', { name: 'General Feedback / Tool Request' })).toHaveAttribute(
      'href',
      FEEDBACK_MAILTO,
    )
    expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument()
  })

  it.each(TOOLS.map((tool) => [tool.path, tool.slug]))(
    'updates metadata and renders the guide on %s',
    (path, slug) => {
      renderAt(path)
      expect(document.title).toBe(TOOL_SEO[slug].title)
      expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
        TOOL_SEO[slug].description,
      )
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        `${DEFAULT_SITE_URL}${path}/`,
      )
      expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
        `${DEFAULT_SITE_URL}${path}/`,
      )
      expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
        `${DEFAULT_SITE_URL}/og.jpg`,
      )
      expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
        `${DEFAULT_SITE_URL}/og.jpg`,
      )
      expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
        TOOL_SEO[slug].title,
      )
      expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain('FreeMinistryKit')
      expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
        `${DEFAULT_SITE_URL}${path}/`,
      )
      expect(document.getElementById('freeministrykit-jsonld')?.textContent).toContain(
        `${DEFAULT_SITE_URL}/og.jpg`,
      )
      expect(screen.getAllByText(/FreeMinistryKit/).length).toBeGreaterThan(1)
      expect(screen.getByRole('heading', { name: 'How to use this tool' })).toBeInTheDocument()
      expect(screen.getByText(TOOL_GUIDES[slug].faqs[0].question)).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: 'Related tools' })).toBeInTheDocument()
      expect(screen.getAllByRole('link', { name: /request a tool/i }).length).toBeGreaterThan(1)
      expect(
        screen.getByText(/have an idea to improve this tool or want another one/i),
      ).toBeInTheDocument()
    },
  )
})
