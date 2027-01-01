export interface AnnouncementSlide {
  id: string
  title: string
  details: string
  eventDate: string
  expires: string
  qrUrl: string
  imageDataUrl: string
}

export interface AnnouncementState {
  slides: AnnouncementSlide[]
  durationSec: number
  theme: 'dark' | 'light' | 'warm'
  countdownMode: 'clock' | 'minutes'
  countdownClock: string
  countdownMinutes: number
  countdownHeader: string
  countdownFooter: string
}

export const ANNOUNCEMENT_THEMES = {
  dark: { background: '#152033', color: '#f4efe4' },
  light: { background: '#f7f4ee', color: '#1b2433' },
  warm: { background: '#f3ead7', color: '#2b2418' },
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export function activeSlides(slides: AnnouncementSlide[], today = todayIso()): AnnouncementSlide[] {
  return slides.filter((slide) => !slide.expires || slide.expires >= today)
}

export function secondsUntilClock(clock: string, now = new Date()): number {
  const [hours, minutes] = clock.split(':').map(Number)
  const target = new Date(now)
  target.setHours(hours || 0, minutes || 0, 0, 0)
  if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 1)
  return Math.max(0, Math.round((target.getTime() - now.getTime()) / 1000))
}

export function formatCountdown(totalSeconds: number): string {
  const seconds = Math.max(0, totalSeconds)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const rest = seconds % 60
  return [hours, minutes, rest].map((value) => String(value).padStart(2, '0')).join(':')
}

export const INITIAL_ANNOUNCEMENTS: AnnouncementState = {
  durationSec: 8,
  theme: 'dark',
  countdownMode: 'clock',
  countdownClock: '10:00',
  countdownMinutes: 10,
  countdownHeader: 'Welcome',
  countdownFooter: 'The service will begin shortly',
  slides: [
    {
      id: 'welcome',
      title: 'Welcome',
      details: 'We are glad you are here. Please join us for coffee after the service.',
      eventDate: '',
      expires: '',
      qrUrl: '',
      imageDataUrl: '',
    },
    {
      id: 'prayer',
      title: 'Wednesday Prayer',
      details: 'Meet in the fellowship hall at 6:30 PM.',
      eventDate: '',
      expires: '',
      qrUrl: 'https://example.church/prayer',
      imageDataUrl: '',
    },
  ],
}
