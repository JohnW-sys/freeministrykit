export const DEFAULT_SITE_URL = 'https://freeministrykit.com'

export function normalizeSiteUrl(value: string | undefined | null): string {
  const trimmed = (value ?? '').trim().replace(/\/+$/, '')
  return trimmed || DEFAULT_SITE_URL
}

export function getSiteUrl(): string {
  return normalizeSiteUrl(import.meta.env.VITE_SITE_URL)
}

export function absoluteUrl(path: string, siteUrl = getSiteUrl()): string {
  if (path === '/' || path === '') return `${siteUrl}/`
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}
