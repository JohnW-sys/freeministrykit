import { useEffect } from 'react'
import type { PageSeo } from '../data/seo'

import { applyPageSeo } from '../lib/seo'

export function SeoHead({
  page,
  jsonLd,
  robots,
}: {
  page: PageSeo
  jsonLd: unknown
  robots?: string
}) {
  useEffect(() => {
    applyPageSeo(page, jsonLd, robots)
  }, [jsonLd, page, robots])

  return null
}
