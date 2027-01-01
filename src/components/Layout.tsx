import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CONTACT_EMAIL } from '../data/contact'
import { TOOLS } from '../data/tools'
import { readRecent } from '../lib/fileHandoff'
import { FAVORITES_KEY, usePersistentState } from '../lib/storage'

interface HubValue {
  query: string
  setQuery: (value: string) => void
  favorites: string[]
  toggleFavorite: (slug: string) => void
}

const HubContext = createContext<HubValue | null>(null)

export function useHub(): HubValue {
  const value = useContext(HubContext)
  if (!value) throw new Error('Hub context is missing')
  return value
}

export function Layout({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = usePersistentState<string[]>(FAVORITES_KEY, [])
  const searchRef = useRef<HTMLInputElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const recent = readRecent()

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      event.preventDefault()
      if (location.pathname !== '/') navigate('/')
      window.setTimeout(() => searchRef.current?.focus(), 0)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [location.pathname, navigate])

  const hub = useMemo<HubValue>(
    () => ({
      query,
      setQuery,
      favorites,
      toggleFavorite(slug: string) {
        setFavorites((current) =>
          current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
        )
      },
    }),
    [favorites, query, setFavorites],
  )

  function onSearch(value: string) {
    setQuery(value)
    if (location.pathname !== '/') navigate('/')
  }

  return (
    <HubContext.Provider value={hub}>
      <div className="app-shell">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link to="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                FM
              </span>
              <span>
                <strong>FreeMinistryKit</strong>
                <em className="tool-badge">{TOOLS.length} free tools · runs in your browser</em>
              </span>
            </Link>
            <label className="header-search">
              <span className="sr-only">Search tools</span>
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => onSearch(event.target.value)}
                placeholder="Search tools  /"
              />
            </label>
            <nav className="header-nav" aria-label="Primary">
              <Link to="/?panel=saved">Saved{favorites.length ? ` (${favorites.length})` : ''}</Link>
              <Link to="/?panel=recent">Recent{recent.length ? ` (${recent.length})` : ''}</Link>
              <Link to="/sponsor">Sponsor</Link>
              <Link to="/request">Request a Tool</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p className="footer-brand">
              <strong>FreeMinistryKit</strong>
              <span>freeministrykit.com</span>
            </p>
          </div>
          <div className="wrap footer-grid">
            <div className="privacy-callout">
              <p className="eyebrow">Private by design</p>
              <p>
                <strong>Nothing uploaded — every tool runs locally in your browser.</strong> Files,
                drafts, and starred tools stay on this device. No account is required.
              </p>
            </div>
            <div className="sponsor-spot">
              <p className="eyebrow">Kept free</p>
              <p>
                FreeMinistryKit stays free through a small number of relevant sponsor placements.
              </p>
              <p>
                <Link to="/sponsor">Sponsor FreeMinistryKit</Link>
              </p>
              <p>
                <Link to="/request">Request a Tool</Link>
              </p>
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </HubContext.Provider>
  )
}
