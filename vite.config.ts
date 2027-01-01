import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'
import { CONTACT_EMAIL } from './src/data/contact.ts'
import { HOME_SEO, REQUEST_SEO, SPONSOR_SEO, TOOL_GUIDES, TOOL_SEO, allIndexablePages } from './src/data/seo.ts'
import { TOOLS } from './src/data/tools.ts'

const DEFAULT_SITE_URL = 'https://freeministrykit.com'

function siteUrlFromEnv(): string {
  const raw =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VITE_SITE_URL ||
    DEFAULT_SITE_URL
  return raw.trim().replace(/\/+$/, '') || DEFAULT_SITE_URL
}

function normalizePathname(path: string): string {
  if (!path || path === '/') return '/'
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  return withLeadingSlash.replace(/\/+$/, '') || '/'
}

function absoluteUrl(path: string, siteUrl: string): string {
  const pathname = normalizePathname(path)
  if (pathname === '/') return `${siteUrl}/`
  return `${siteUrl}${pathname}/`
}

function ogImageUrl(siteUrl: string): string {
  return `${siteUrl}/og.jpg`
}

function sitemapXml(siteUrl: string): string {
  const urls = allIndexablePages()
    .map(
      (page) => `  <url>
    <loc>${absoluteUrl(page.path, siteUrl)}</loc>
    <lastmod>2026-12-31</lastmod>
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

function robotsTxt(siteUrl: string): string {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function stripSeoTags(html: string): string {
  return html
    .replace(/<meta\s+name="description"[\s\S]*?\/>/g, '')
    .replace(/<meta\s+name="robots"[^>]*>/g, '')
    .replace(/<link\s+rel="canonical"[^>]*>/g, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>/g, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json" id="freeministrykit-jsonld">[\s\S]*?<\/script>/g, '')
}

function applyHtmlSeo(
  html: string,
  page: { path: string; title: string; description: string },
  siteUrl: string,
  jsonLd: unknown,
): string {
  const url = absoluteUrl(page.path, siteUrl)
  const image = ogImageUrl(siteUrl)
  const tags = `
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="${escapeHtml(url)}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escapeHtml(url)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <script type="application/ld+json" id="freeministrykit-jsonld">${JSON.stringify(jsonLd)}</script>`

  return stripSeoTags(html)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace('</head>', `${tags}\n  </head>`)
}

function homeJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeMinistryKit',
    url: absoluteUrl('/', siteUrl),
    image: ogImageUrl(siteUrl),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: HOME_SEO.description,
  }
}

function sponsorJsonLd(siteUrl: string) {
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

function requestJsonLd(siteUrl: string) {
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

function toolJsonLd(slug: string, siteUrl: string) {
  const seo = TOOL_SEO[slug]
  const guide = TOOL_GUIDES[slug]
  const tool = TOOLS.find((item) => item.slug === slug)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${tool?.name ?? slug} | FreeMinistryKit`,
      url: absoluteUrl(seo.path, siteUrl),
      image: ogImageUrl(siteUrl),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: seo.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ]
}

function seoPlugin(): Plugin {
  const siteUrl = siteUrlFromEnv()
  return {
    name: 'freeministrykit-seo',
    transformIndexHtml(html) {
      return applyHtmlSeo(html, HOME_SEO, siteUrl, homeJsonLd(siteUrl))
    },
    closeBundle() {
      const dist = resolve('dist')
      writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml(siteUrl))
      writeFileSync(resolve(dist, 'robots.txt'), robotsTxt(siteUrl))
      const indexHtml = readFileSync(resolve(dist, 'index.html'), 'utf8')
      const sponsorFile = resolve(dist, `.${SPONSOR_SEO.path}`, 'index.html')
      mkdirSync(dirname(sponsorFile), { recursive: true })
      writeFileSync(sponsorFile, applyHtmlSeo(indexHtml, SPONSOR_SEO, siteUrl, sponsorJsonLd(siteUrl)))
      const requestFile = resolve(dist, `.${REQUEST_SEO.path}`, 'index.html')
      mkdirSync(dirname(requestFile), { recursive: true })
      writeFileSync(requestFile, applyHtmlSeo(indexHtml, REQUEST_SEO, siteUrl, requestJsonLd(siteUrl)))
      for (const tool of TOOLS) {
        const seo = TOOL_SEO[tool.slug]
        const file = resolve(dist, `.${tool.path}`, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, applyHtmlSeo(indexHtml, seo, siteUrl, toolJsonLd(tool.slug, siteUrl)))
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml')
          res.end(sitemapXml(siteUrl))
          return
        }
        if (req.url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain')
          res.end(robotsTxt(siteUrl))
          return
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), seoPlugin()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrlFromEnv()),
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
