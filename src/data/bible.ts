export type Testament = 'OT' | 'NT'

export interface BibleBook {
  id: string
  name: string
  chapters: number
  testament: Testament
}

export const BIBLE_BOOKS: BibleBook[] = [
  { id: 'gen', name: 'Genesis', chapters: 50, testament: 'OT' },
  { id: 'exo', name: 'Exodus', chapters: 40, testament: 'OT' },
  { id: 'lev', name: 'Leviticus', chapters: 27, testament: 'OT' },
  { id: 'num', name: 'Numbers', chapters: 36, testament: 'OT' },
  { id: 'deut', name: 'Deuteronomy', chapters: 34, testament: 'OT' },
  { id: 'josh', name: 'Joshua', chapters: 24, testament: 'OT' },
  { id: 'judg', name: 'Judges', chapters: 21, testament: 'OT' },
  { id: 'ruth', name: 'Ruth', chapters: 4, testament: 'OT' },
  { id: '1sam', name: '1 Samuel', chapters: 31, testament: 'OT' },
  { id: '2sam', name: '2 Samuel', chapters: 24, testament: 'OT' },
  { id: '1kgs', name: '1 Kings', chapters: 22, testament: 'OT' },
  { id: '2kgs', name: '2 Kings', chapters: 25, testament: 'OT' },
  { id: '1chr', name: '1 Chronicles', chapters: 29, testament: 'OT' },
  { id: '2chr', name: '2 Chronicles', chapters: 36, testament: 'OT' },
  { id: 'ezra', name: 'Ezra', chapters: 10, testament: 'OT' },
  { id: 'neh', name: 'Nehemiah', chapters: 13, testament: 'OT' },
  { id: 'esth', name: 'Esther', chapters: 10, testament: 'OT' },
  { id: 'job', name: 'Job', chapters: 42, testament: 'OT' },
  { id: 'ps', name: 'Psalms', chapters: 150, testament: 'OT' },
  { id: 'prov', name: 'Proverbs', chapters: 31, testament: 'OT' },
  { id: 'eccl', name: 'Ecclesiastes', chapters: 12, testament: 'OT' },
  { id: 'song', name: 'Song of Solomon', chapters: 8, testament: 'OT' },
  { id: 'isa', name: 'Isaiah', chapters: 66, testament: 'OT' },
  { id: 'jer', name: 'Jeremiah', chapters: 52, testament: 'OT' },
  { id: 'lam', name: 'Lamentations', chapters: 5, testament: 'OT' },
  { id: 'ezek', name: 'Ezekiel', chapters: 48, testament: 'OT' },
  { id: 'dan', name: 'Daniel', chapters: 12, testament: 'OT' },
  { id: 'hos', name: 'Hosea', chapters: 14, testament: 'OT' },
  { id: 'joel', name: 'Joel', chapters: 3, testament: 'OT' },
  { id: 'amos', name: 'Amos', chapters: 9, testament: 'OT' },
  { id: 'obad', name: 'Obadiah', chapters: 1, testament: 'OT' },
  { id: 'jonah', name: 'Jonah', chapters: 4, testament: 'OT' },
  { id: 'mic', name: 'Micah', chapters: 7, testament: 'OT' },
  { id: 'nah', name: 'Nahum', chapters: 3, testament: 'OT' },
  { id: 'hab', name: 'Habakkuk', chapters: 3, testament: 'OT' },
  { id: 'zeph', name: 'Zephaniah', chapters: 3, testament: 'OT' },
  { id: 'hag', name: 'Haggai', chapters: 2, testament: 'OT' },
  { id: 'zech', name: 'Zechariah', chapters: 14, testament: 'OT' },
  { id: 'mal', name: 'Malachi', chapters: 4, testament: 'OT' },
  { id: 'matt', name: 'Matthew', chapters: 28, testament: 'NT' },
  { id: 'mark', name: 'Mark', chapters: 16, testament: 'NT' },
  { id: 'luke', name: 'Luke', chapters: 24, testament: 'NT' },
  { id: 'john', name: 'John', chapters: 21, testament: 'NT' },
  { id: 'acts', name: 'Acts', chapters: 28, testament: 'NT' },
  { id: 'rom', name: 'Romans', chapters: 16, testament: 'NT' },
  { id: '1cor', name: '1 Corinthians', chapters: 16, testament: 'NT' },
  { id: '2cor', name: '2 Corinthians', chapters: 13, testament: 'NT' },
  { id: 'gal', name: 'Galatians', chapters: 6, testament: 'NT' },
  { id: 'eph', name: 'Ephesians', chapters: 6, testament: 'NT' },
  { id: 'phil', name: 'Philippians', chapters: 4, testament: 'NT' },
  { id: 'col', name: 'Colossians', chapters: 4, testament: 'NT' },
  { id: '1thess', name: '1 Thessalonians', chapters: 5, testament: 'NT' },
  { id: '2thess', name: '2 Thessalonians', chapters: 3, testament: 'NT' },
  { id: '1tim', name: '1 Timothy', chapters: 6, testament: 'NT' },
  { id: '2tim', name: '2 Timothy', chapters: 4, testament: 'NT' },
  { id: 'titus', name: 'Titus', chapters: 3, testament: 'NT' },
  { id: 'phlm', name: 'Philemon', chapters: 1, testament: 'NT' },
  { id: 'heb', name: 'Hebrews', chapters: 13, testament: 'NT' },
  { id: 'jas', name: 'James', chapters: 5, testament: 'NT' },
  { id: '1pet', name: '1 Peter', chapters: 5, testament: 'NT' },
  { id: '2pet', name: '2 Peter', chapters: 3, testament: 'NT' },
  { id: '1john', name: '1 John', chapters: 5, testament: 'NT' },
  { id: '2john', name: '2 John', chapters: 1, testament: 'NT' },
  { id: '3john', name: '3 John', chapters: 1, testament: 'NT' },
  { id: 'jude', name: 'Jude', chapters: 1, testament: 'NT' },
  { id: 'rev', name: 'Revelation', chapters: 22, testament: 'NT' },
]

export const TOTAL_CHAPTERS = BIBLE_BOOKS.reduce((sum, book) => sum + book.chapters, 0)

export type PlanScope =
  | 'whole'
  | 'nt'
  | 'gospels'
  | 'poetry'
  | 'pentateuch'
  | 'epistles'
  | 'custom'

export const SCOPE_LABELS: Record<PlanScope, string> = {
  whole: 'Whole Bible',
  nt: 'New Testament',
  gospels: 'Gospels',
  poetry: 'Psalms & Proverbs',
  pentateuch: 'Pentateuch',
  epistles: 'Epistles',
  custom: 'Custom books',
}

const GOSPEL_IDS = ['matt', 'mark', 'luke', 'john']
const POETRY_IDS = ['ps', 'prov']
const PENTATEUCH_IDS = ['gen', 'exo', 'lev', 'num', 'deut']
const EPISTLE_IDS = [
  'rom',
  '1cor',
  '2cor',
  'gal',
  'eph',
  'phil',
  'col',
  '1thess',
  '2thess',
  '1tim',
  '2tim',
  'titus',
  'phlm',
  'heb',
  'jas',
  '1pet',
  '2pet',
  '1john',
  '2john',
  '3john',
  'jude',
]

export function booksForScope(scope: PlanScope, customIds: string[] = []): BibleBook[] {
  if (scope === 'whole') return BIBLE_BOOKS
  if (scope === 'nt') return BIBLE_BOOKS.filter((book) => book.testament === 'NT')
  if (scope === 'gospels') return BIBLE_BOOKS.filter((book) => GOSPEL_IDS.includes(book.id))
  if (scope === 'poetry') return BIBLE_BOOKS.filter((book) => POETRY_IDS.includes(book.id))
  if (scope === 'pentateuch') return BIBLE_BOOKS.filter((book) => PENTATEUCH_IDS.includes(book.id))
  if (scope === 'epistles') return BIBLE_BOOKS.filter((book) => EPISTLE_IDS.includes(book.id))
  const selected = new Set(customIds)
  return BIBLE_BOOKS.filter((book) => selected.has(book.id))
}

export function chapterCount(books: BibleBook[]): number {
  return books.reduce((sum, book) => sum + book.chapters, 0)
}
