import type { ReactNode } from 'react'

const ICONS: Record<string, ReactNode> = {
  'sermon-length': (
    <>
      <circle cx="12" cy="13" r="7" />
      <path d="M12 13V9M9 3h6" />
    </>
  ),
  'sermon-outline': (
    <>
      <path d="M7 4h10v16H7z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  'order-of-service': (
    <>
      <path d="M5 6h14M5 12h14M5 18h10" />
    </>
  ),
  'preaching-calendar': (
    <>
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M8 4v4M16 4v4M4 11h16" />
    </>
  ),
  'text-cleaner': (
    <>
      <path d="M5 7h14M5 12h10M5 17h12" />
    </>
  ),
  'discussion-guide': (
    <>
      <path d="M5 6h14v9H9l-4 3z" />
    </>
  ),
  'reading-plan': (
    <>
      <path d="M6 5h9a3 3 0 0 1 3 3v11H9a3 3 0 0 0-3 3z" />
      <path d="M6 5v14" />
    </>
  ),
  'volunteer-scheduler': (
    <>
      <circle cx="9" cy="9" r="2.4" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.5 18c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4M13 18c.4-1.8 1.6-3 3-3 1.5 0 2.7 1.1 3.2 3" />
    </>
  ),
  'merge-pdf': (
    <>
      <path d="M8 4h6l4 4v12H8z" />
      <path d="M14 4v4h4M4 10h6M4 14h6" />
    </>
  ),
  'split-pdf': (
    <>
      <path d="M8 4h6l4 4v12H8z" />
      <path d="M12 11v6M9 14h6" />
    </>
  ),
  'organize-pdf': (
    <>
      <rect x="5" y="5" width="6" height="6" />
      <rect x="13" y="13" width="6" height="6" />
      <path d="M13 8h4v4M11 16H7v-4" />
    </>
  ),
  'images-to-pdf': (
    <>
      <rect x="4" y="6" width="10" height="8" rx="1" />
      <path d="M10 16h10v4H10zM16 6h4v8" />
    </>
  ),
  'compress-pdf': (
    <>
      <path d="M8 4h6l4 4v12H8z" />
      <path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" />
    </>
  ),
  'sign-pdf': (
    <>
      <path d="M5 17c3-1 4-6 7-6 2 0 2 3 4 3 1.5 0 2.5-1 3-2" />
      <path d="M5 20h14" />
    </>
  ),
  'qr-code': (
    <>
      <rect x="4" y="4" width="6" height="6" />
      <rect x="14" y="4" width="6" height="6" />
      <rect x="4" y="14" width="6" height="6" />
      <path d="M14 14h2v2h-2zM18 14h2v6h-2zM14 18h2v2h-2z" />
    </>
  ),
  'image-resizer': (
    <>
      <rect x="4" y="6" width="16" height="12" rx="1.5" />
      <path d="M8 14l3-3 2 2 3-4 2 3" />
    </>
  ),
  'image-converter': (
    <>
      <path d="M7 8h10M14 5l3 3-3 3M17 16H7M10 13l-3 3 3 3" />
    </>
  ),
  'connect-card': (
    <>
      <rect x="3" y="7" width="18" height="10" rx="1.5" />
      <path d="M6 11h7M6 14h5" />
    </>
  ),
  'verse-graphic': (
    <>
      <path d="M12 4v16M8 8h8" />
    </>
  ),
  'memory-deck': (
    <>
      <rect x="6" y="5" width="10" height="14" rx="1.5" />
      <path d="M9 8h6" />
    </>
  ),
  creeds: (
    <>
      <path d="M7 4h10v16H7z" />
      <path d="M10 8h4M10 12h4M10 16h3" />
    </>
  ),
  'passage-formatter': (
    <>
      <path d="M6 7h12M6 12h12M6 17h8" />
    </>
  ),
}

export function ToolIcon({ slug }: { slug: string }) {
  return (
    <span className="tool-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[slug] ?? <circle cx="12" cy="12" r="6" />}
      </svg>
    </span>
  )
}
