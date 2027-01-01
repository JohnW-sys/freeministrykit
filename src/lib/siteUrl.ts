export const DEFAULT_SITE_URL = 'https://freeministrykit.com'
export const OG_IMAGE_PATH = '/og.jpg'

export function normalizeSiteUrl(value: string | undefined | null): string {
  const trimmed = (value ?? '').trim().replace(/\/+$/, '')
  return trimmed || DEFAULT_SITE_URL
}

export function getSiteUrl(): string {
  return normalizeSiteUrl(import.meta.env.VITE_SITE_URL)
}

export function normalizePathname(path: string): string {
  if (!path || path === '/') return '/'
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  return withLeadingSlash.replace(/\/+$/, '') || '/'
}

export function absoluteUrl(path: string, siteUrl = getSiteUrl()): string {
  const base = normalizeSiteUrl(siteUrl)
  const pathname = normalizePathname(path)
  if (pathname === '/') return `${base}/`
  return `${base}${pathname}/`
}

export function absoluteAssetUrl(path: string, siteUrl = getSiteUrl()): string {
  const base = normalizeSiteUrl(siteUrl)
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}

export function ogImageUrl(siteUrl = getSiteUrl()): string {
  return absoluteAssetUrl(OG_IMAGE_PATH, siteUrl)
}
