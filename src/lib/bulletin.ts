export type BulletinTemplate = 'sunday' | 'funeral' | 'wedding'

export interface BulletinState {
  template: BulletinTemplate
  churchName: string
  date: string
  title: string
  scripture: string
  order: string
  announcements: string
  sermonNotes: string
  contact: string
}

export const BULLETIN_TEMPLATES: Record<BulletinTemplate, BulletinState> = {
  sunday: {
    template: 'sunday',
    churchName: 'Grace Community Church',
    date: 'Sunday, January 4',
    title: 'The Lord Is My Shepherd',
    scripture: 'Psalm 23',
    order: 'Welcome\nHymn\nPrayer\nScripture reading\nSermon\nClosing hymn\nBenediction',
    announcements: 'Wednesday prayer meets at 6:30 PM.\nYouth group meets after the evening meal.',
    sermonNotes: '1. The Lord provides.\n2. The Lord restores.\n3. The Lord stays with us.',
    contact: '120 Chapel Street · 555-0140 · office@example.church',
  },
  funeral: {
    template: 'funeral',
    churchName: 'Grace Community Church',
    date: 'Saturday, January 10',
    title: 'A Service of Witness to the Resurrection',
    scripture: 'John 11:25',
    order: 'Prelude\nGreeting\nHymn\nScripture readings\nRemembrances\nHomily\nPrayers\nCommendation',
    announcements: 'A reception follows in the fellowship hall.',
    sermonNotes: 'Jesus said, “I am the resurrection and the life.”',
    contact: 'Grace Community Church · 120 Chapel Street',
  },
  wedding: {
    template: 'wedding',
    churchName: 'Grace Community Church',
    date: 'Saturday, June 13',
    title: 'Holy Matrimony',
    scripture: '1 Corinthians 13',
    order: 'Prelude\nProcessional\nGreeting\nVows\nExchange of rings\nPrayer\nBlessing\nRecessional',
    announcements: 'Please silence phones during the service.',
    sermonNotes: 'Love is patient and kind.',
    contact: 'Grace Community Church · 120 Chapel Street',
  },
}

export function bulletinPages(state: BulletinState): string[][] {
  return [
    [state.churchName, state.date, state.title, state.scripture],
    ['Order of Worship', ...state.order.split('\n').filter(Boolean)],
    ['Announcements', ...state.announcements.split('\n').filter(Boolean), '', 'Sermon notes', ...state.sermonNotes.split('\n').filter(Boolean)],
    ['Church contact', ...state.contact.split('\n').filter(Boolean)],
  ]
}
