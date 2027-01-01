export type ToolCategory = 'sermon' | 'groups' | 'pdf' | 'media' | 'study'

export interface ToolMeta {
  slug: string
  path: string
  name: string
  short: string
  description: string
  category: ToolCategory
  audience: string
  icon: string
  featured?: number
  accepts?: Array<'pdf' | 'image' | 'text'>
}

export const CATEGORIES: { id: 'all' | ToolCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sermon', label: 'Sermon & Teaching' },
  { id: 'groups', label: 'Small Groups & Planning' },
  { id: 'pdf', label: 'PDF & Printouts' },
  { id: 'media', label: 'Church Media & Images' },
  { id: 'study', label: 'Bible Study' },
]

export const TOOLS: ToolMeta[] = [
  {
    slug: 'sermon-length',
    path: '/tools/sermon-length',
    name: 'Sermon Length & Pacing Calculator',
    short: 'Sermon Length',
    description: 'Paste a manuscript to see word count, speaking time, and section pacing.',
    category: 'sermon',
    audience: 'Pastors & teachers',
    icon: '⏱',
    featured: 2,
    accepts: ['text'],
  },
  {
    slug: 'sermon-outline',
    path: '/tools/sermon-outline',
    name: 'Sermon Outline & Pulpit Sheet Builder',
    short: 'Pulpit Sheet',
    description: 'Shape title, passage, points, and conclusion, then print a pulpit sheet.',
    category: 'sermon',
    audience: 'Pastors & teachers',
    icon: '📄',
  },
  {
    slug: 'order-of-service',
    path: '/tools/order-of-service',
    name: 'Sunday Order-of-Service Run-Sheet Builder',
    short: 'Order of Service',
    description: 'Build a Sunday run sheet with clock times, leaders, and notes.',
    category: 'sermon',
    audience: 'Pastors & worship leaders',
    icon: '🕮',
  },
  {
    slug: 'preaching-calendar',
    path: '/tools/preaching-calendar',
    name: 'Preaching Calendar & Series Planner',
    short: 'Preaching Calendar',
    description: 'Map sermon series across Sundays and export a printable plan or calendar file.',
    category: 'sermon',
    audience: 'Pastors & teachers',
    icon: '📅',
  },
  {
    slug: 'text-cleaner',
    path: '/tools/text-cleaner',
    name: 'Clean Text & Reading-Time Formatter',
    short: 'Text Cleaner',
    description: 'Fix messy pasted text, then count words and estimate reading time.',
    category: 'sermon',
    audience: 'Pastors & teachers',
    icon: '✎',
    accepts: ['text'],
  },
  {
    slug: 'discussion-guide',
    path: '/tools/discussion-guide',
    name: 'Small-Group Discussion Guide Maker',
    short: 'Discussion Guide',
    description: 'Generate a timed leader guide and a printable member handout.',
    category: 'groups',
    audience: 'Small-group leaders',
    icon: '💬',
    featured: 4,
  },
  {
    slug: 'reading-plan',
    path: '/tools/reading-plan',
    name: 'Custom Bible Reading Plan Maker',
    short: 'Reading Plan',
    description: 'Build a day-by-day plan, track progress, and download a calendar file.',
    category: 'groups',
    audience: 'Groups & everyday readers',
    icon: '☑',
    featured: 7,
  },
  {
    slug: 'volunteer-scheduler',
    path: '/tools/volunteer-scheduler',
    name: 'Volunteer & Small-Group Rotation Scheduler',
    short: 'Volunteer Scheduler',
    description: 'Build a fair rotation for greeters, nursery, sound, and hospitality.',
    category: 'groups',
    audience: 'Ministry coordinators',
    icon: '👥',
  },
  {
    slug: 'merge-pdf',
    path: '/tools/merge-pdf',
    name: 'Merge PDFs',
    short: 'Merge PDFs',
    description: 'Combine bulletins, study packets, or agendas into one PDF.',
    category: 'pdf',
    audience: 'Church office',
    icon: '⧉',
    featured: 1,
    accepts: ['pdf'],
  },
  {
    slug: 'split-pdf',
    path: '/tools/split-pdf',
    name: 'Split & Extract PDF Pages',
    short: 'Split PDF',
    description: 'Extract page ranges or split a workbook into a new PDF.',
    category: 'pdf',
    audience: 'Church office',
    icon: '✂',
    accepts: ['pdf'],
  },
  {
    slug: 'organize-pdf',
    path: '/tools/organize-pdf',
    name: 'PDF Page Organizer',
    short: 'Organize PDF',
    description: 'Reorder, rotate, or delete pages, then download a clean PDF.',
    category: 'pdf',
    audience: 'Church office',
    icon: '⇅',
    accepts: ['pdf'],
  },
  {
    slug: 'images-to-pdf',
    path: '/tools/images-to-pdf',
    name: 'Images to PDF',
    short: 'Images to PDF',
    description: 'Turn photos of notes, flyers, or prayer sheets into a printable PDF.',
    category: 'pdf',
    audience: 'Church office',
    icon: '🖼',
    accepts: ['image'],
  },
  {
    slug: 'compress-pdf',
    path: '/tools/compress-pdf',
    name: 'Compress PDF',
    short: 'Compress PDF',
    description: 'Shrink oversized newsletters and bulletins for email attachments.',
    category: 'pdf',
    audience: 'Church office',
    icon: '⬇',
    accepts: ['pdf'],
  },
  {
    slug: 'sign-pdf',
    path: '/tools/sign-pdf',
    name: 'Sign & Stamp PDF',
    short: 'Sign PDF',
    description: 'Draw or type a signature and place it on permission slips or forms.',
    category: 'pdf',
    audience: 'Church office',
    icon: '✍',
    featured: 5,
    accepts: ['pdf'],
  },
  {
    slug: 'qr-code',
    path: '/tools/qr-code',
    name: 'Church QR Code Maker',
    short: 'QR Code',
    description: 'Make PNG and SVG QR codes for giving, Wi-Fi, or event links.',
    category: 'media',
    audience: 'Church office',
    icon: '▦',
    featured: 3,
  },
  {
    slug: 'image-resizer',
    path: '/tools/image-resizer',
    name: 'Image Resizer & Compressor',
    short: 'Image Resizer',
    description: 'Resize church photos for slides, newsletters, or social posts.',
    category: 'media',
    audience: 'Church media',
    icon: '⤢',
    featured: 6,
    accepts: ['image'],
  },
  {
    slug: 'image-converter',
    path: '/tools/image-converter',
    name: 'Image Converter',
    short: 'Image Converter',
    description: 'Convert JPG, PNG, and WebP images in the browser.',
    category: 'media',
    audience: 'Church media',
    icon: '⇄',
    accepts: ['image'],
  },
  {
    slug: 'connect-card',
    path: '/tools/connect-card',
    name: 'Printable Invite & Connect Card Maker',
    short: 'Connect Card',
    description: 'Design a 3.5×2 inch invite card and a print-ready 10-up sheet.',
    category: 'media',
    audience: 'Church office',
    icon: '🎫',
    featured: 8,
  },
  {
    slug: 'verse-graphic',
    path: '/tools/verse-graphic',
    name: 'Scripture Verse Slide & Graphic Maker',
    short: 'Verse Graphic',
    description: 'Turn a verse into a projection slide, square graphic, or wallpaper.',
    category: 'study',
    audience: 'Everyone',
    icon: '✝',
  },
  {
    slug: 'memory-deck',
    path: '/tools/memory-deck',
    name: 'Scripture Memory Flashcard Deck',
    short: 'Memory Deck',
    description: 'Practice verses with flip cards, first-letter hints, and mastery tracking.',
    category: 'study',
    audience: 'Everyone',
    icon: '🃏',
  },
  {
    slug: 'creeds',
    path: '/tools/creeds',
    name: 'Historic Creeds & Confessions Explorer',
    short: 'Creeds',
    description: 'Read, search, copy, or project the historic Christian creeds.',
    category: 'study',
    audience: 'Everyone',
    icon: '📜',
  },
  {
    slug: 'passage-formatter',
    path: '/tools/passage-formatter',
    name: 'Scripture Passage Formatter',
    short: 'Passage Formatter',
    description: 'Clean bulletin copy, split slides, or format a responsive reading.',
    category: 'study',
    audience: 'Everyone',
    icon: '¶',
    accepts: ['text'],
  },
  {
    slug: 'church-bulletin',
    path: '/tools/church-bulletin',
    name: 'Church Bulletin & Folded Program Maker',
    short: 'Church Bulletin',
    description: 'Build a Sunday bulletin, funeral program, or wedding program and export a print-ready PDF.',
    category: 'pdf',
    audience: 'Church office',
    icon: '📰',
  },
  {
    slug: 'worship-slides',
    path: '/tools/worship-slides',
    name: 'Worship Lyric Slide Maker',
    short: 'Worship Slides',
    description: 'Turn hymn and song lyrics into projection slides, a PowerPoint file, or ProPresenter text.',
    category: 'media',
    audience: 'Worship leaders',
    icon: '🎵',
    accepts: ['text'],
  },
  {
    slug: 'giving-statements',
    path: '/tools/giving-statements',
    name: 'Year-End Giving Statement Generator',
    short: 'Giving Statements',
    description: 'Turn a giving CSV into grouped donor statements and print-ready PDFs on this device.',
    category: 'groups',
    audience: 'Church office',
    icon: '🧾',
    accepts: ['text'],
  },
  {
    slug: 'chord-transposer',
    path: '/tools/chord-transposer',
    name: 'Worship Chord Transposer & Setlist Builder',
    short: 'Chord Transposer',
    description: 'Transpose chord charts, plan a setlist, and print a band packet PDF.',
    category: 'media',
    audience: 'Worship leaders',
    icon: '🎸',
    accepts: ['text'],
  },
]

export const COMMON_TASKS = [
  { label: 'Merge Bulletin PDF', path: '/tools/merge-pdf' },
  { label: 'Split Study Guide', path: '/tools/split-pdf' },
  { label: 'Shrink Church Photos', path: '/tools/image-resizer' },
  { label: 'Make Sunday QR Code', path: '/tools/qr-code' },
  { label: 'Time My Sermon', path: '/tools/sermon-length' },
  { label: 'Print Small-Group Handout', path: '/tools/discussion-guide' },
  { label: 'Format Passage for Slides', path: '/tools/passage-formatter' },
  { label: 'Build Volunteer Roster', path: '/tools/volunteer-scheduler' },
]

export function toolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((tool) => tool.slug === slug)
}

export function featuredTools(): ToolMeta[] {
  return TOOLS.filter((tool) => tool.featured).sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
}

export function toolsForFile(file: File): ToolMeta[] {
  const kind = fileKind(file)
  if (!kind) return []
  return TOOLS.filter((tool) => tool.accepts?.includes(kind))
}

export function fileKind(file: File): 'pdf' | 'image' | 'text' | null {
  if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) return 'pdf'
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('text/') || /\.(txt|md|csv)$/i.test(file.name)) return 'text'
  return null
}
