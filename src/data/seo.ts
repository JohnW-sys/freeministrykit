export interface FaqItem {
  question: string
  answer: string
}

export interface PageSeo {
  path: string
  title: string
  description: string
  changefreq: 'weekly' | 'monthly'
  priority: string
}

export interface ToolGuide {
  slug: string
  steps: string[]
  faqs: FaqItem[]
  related: string[]
}

export const HOME_SEO: PageSeo = {
  path: '/',
  title: 'Free Church Tools for Pastors & Small-Group Leaders | FreeMinistryKit',
  description:
    'Free browser tools for sermon pacing, Bible reading plans, church PDFs, QR codes, and small-group prep. No sign-up. Files stay on your device.',
  changefreq: 'weekly',
  priority: '1.0',
}

export const SPONSOR_SEO: PageSeo = {
  path: '/sponsor',
  title: 'Sponsor & Contact | FreeMinistryKit',
  description:
    'Sponsor FreeMinistryKit or send feedback. Free, no-sign-up browser tools for pastors, small-group leaders, church admins, and Bible readers. Contact hello@freeministrykit.com.',
  changefreq: 'monthly',
  priority: '0.6',
}

export const REQUEST_SEO: PageSeo = {
  path: '/request',
  title: 'Request a Tool | FreeMinistryKit',
  description:
    'Suggest a new FreeMinistryKit tool or improvement for pastors, small-group leaders, church admins, and Bible readers. Email hello@freeministrykit.com. No account required.',
  changefreq: 'monthly',
  priority: '0.6',
}

export const TOOL_SEO: Record<string, PageSeo> = {
  'sermon-length': {
    path: '/tools/sermon-length',
    title: 'Free Sermon Length & Pacing Calculator | FreeMinistryKit',
    description:
      'Paste a sermon manuscript to see word count, speaking time, and section pacing. A free sermon timer for pastors, with no sign-up and nothing uploaded.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  'sermon-outline': {
    path: '/tools/sermon-outline',
    title: 'Free Sermon Outline & Pulpit Sheet Builder | FreeMinistryKit',
    description:
      'Build a sermon outline with title, passage, points, and conclusion, then print a clean pulpit sheet. Free for pastors and Bible teachers.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'order-of-service': {
    path: '/tools/order-of-service',
    title: 'Free Sunday Order of Service Run-Sheet Builder | FreeMinistryKit',
    description:
      'Plan a Sunday order of service with clock times, leaders, and notes. Print a worship run sheet in your browser with no account required.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'preaching-calendar': {
    path: '/tools/preaching-calendar',
    title: 'Free Preaching Calendar & Sermon Series Planner | FreeMinistryKit',
    description:
      'Map a sermon series across Sundays, mark Easter, Advent, and Christmas, then export a printable PDF or .ics calendar file.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'text-cleaner': {
    path: '/tools/text-cleaner',
    title: 'Free Text Cleaner & Reading Time Calculator | FreeMinistryKit',
    description:
      'Fix messy text copied from PDFs or emails, count words, and estimate reading and speaking time. Runs locally in your browser.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  'discussion-guide': {
    path: '/tools/discussion-guide',
    title: 'Free Small-Group Discussion Guide Maker | FreeMinistryKit',
    description:
      'Create a timed small-group leader guide and a printable member handout. Free discussion questions for Bible studies and church groups.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  'reading-plan': {
    path: '/tools/reading-plan',
    title: 'Free Custom Bible Reading Plan Maker (Printable PDF & .ics) | FreeMinistryKit',
    description:
      'Build a day-by-day Bible reading plan, track progress, and download a printable schedule or calendar file. Free for groups and everyday readers.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  'volunteer-scheduler': {
    path: '/tools/volunteer-scheduler',
    title: 'Free Church Volunteer Rotation Scheduler | FreeMinistryKit',
    description:
      'Build a fair volunteer rotation for greeters, nursery, sound, hospitality, and prayer. Print, copy, or export CSV. Blackout dates supported.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'merge-pdf': {
    path: '/tools/merge-pdf',
    title: 'Merge Church Bulletin PDFs Free in Browser | FreeMinistryKit',
    description:
      'Combine Sunday bulletins, study packets, or elders’ agendas into one PDF. Reorder files, download the merge, and keep every file on your device.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  'split-pdf': {
    path: '/tools/split-pdf',
    title: 'Split & Extract PDF Pages Free for Study Guides | FreeMinistryKit',
    description:
      'Extract page ranges from a curriculum or workbook PDF, or split every page into its own file. Free, private, and no upload required.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'organize-pdf': {
    path: '/tools/organize-pdf',
    title: 'Reorder, Rotate & Delete PDF Pages Free | FreeMinistryKit',
    description:
      'Preview church PDF pages, then reorder, rotate, or delete blanks before you print or email. A free browser PDF organizer for church offices.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'images-to-pdf': {
    path: '/tools/images-to-pdf',
    title: 'Convert Photos to PDF Free for Church Printouts | FreeMinistryKit',
    description:
      'Turn phone photos of whiteboard notes, flyers, or prayer sheets into a Letter or A4 PDF. Choose margins and download a printable file.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'compress-pdf': {
    path: '/tools/compress-pdf',
    title: 'Compress Church Bulletin PDF Free for Email | FreeMinistryKit',
    description:
      'Shrink oversized newsletters and Sunday bulletins so they fit email attachment limits. See before-and-after file size in your browser.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'sign-pdf': {
    path: '/tools/sign-pdf',
    title: 'Sign & Stamp PDF Forms Free for Church Offices | FreeMinistryKit',
    description:
      'Draw or type a signature, add a date or approval stamp, and place it on youth permission slips, VBS waivers, or expense forms.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'qr-code': {
    path: '/tools/qr-code',
    title: 'Free Church QR Code Maker for Giving, Wi-Fi & Events | FreeMinistryKit',
    description:
      'Make downloadable PNG and SVG QR codes for giving links, church Wi-Fi, or event contacts. Add a bulletin label and keep generation local.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  'image-resizer': {
    path: '/tools/image-resizer',
    title: 'Free Church Photo Resizer for Slides & Newsletters | FreeMinistryKit',
    description:
      'Resize and compress church photos for 16:9 projection slides, newsletter banners, or Instagram squares. See before-and-after file size.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'image-converter': {
    path: '/tools/image-converter',
    title: 'Free JPG PNG WebP Image Converter for Church Media | FreeMinistryKit',
    description:
      'Convert one or more church images between JPG, PNG, and WebP in the browser. No upload, no account, and downloads stay on your device.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  'connect-card': {
    path: '/tools/connect-card',
    title: 'Free Printable Church Invite & Connect Card Maker | FreeMinistryKit',
    description:
      'Design a 3.5×2 inch church invite, small-group card, or visitor connect card with service times and a QR code. Download PNG or a 10-up Letter sheet.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'verse-graphic': {
    path: '/tools/verse-graphic',
    title: 'Free Scripture Verse Slide & Graphic Maker | FreeMinistryKit',
    description:
      'Turn a Bible verse into a projection slide, square graphic, or phone wallpaper. Free scripture graphics for worship and social posts.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'memory-deck': {
    path: '/tools/memory-deck',
    title: 'Free Scripture Memory Flashcard Deck | FreeMinistryKit',
    description:
      'Practice Bible verses with flip cards, first-letter hints, and mastery tracking. A free scripture memory tool for individuals and small groups.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  creeds: {
    path: '/tools/creeds',
    title: 'Historic Creeds & Confessions Explorer | FreeMinistryKit',
    description:
      'Read, search, copy, or project the Apostles’ Creed, Nicene Creed, and other historic Christian confessions. Free for teaching and worship.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  'passage-formatter': {
    path: '/tools/passage-formatter',
    title: 'Free Scripture Passage Formatter for Slides & Readings | FreeMinistryKit',
    description:
      'Paste a Bible passage to clean bulletin copy, split projection slides, or format a leader and congregation responsive reading.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'church-bulletin': {
    path: '/tools/church-bulletin',
    title: 'Free Church Bulletin & Folded Program Maker | FreeMinistryKit',
    description:
      'Create a Sunday bulletin, funeral program, or wedding program, then export a Letter PDF or a folded half-letter booklet. Drafts stay on your device.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'worship-slides': {
    path: '/tools/worship-slides',
    title: 'Free Worship Lyric Slide Maker | FreeMinistryKit',
    description:
      'Paste hymn lyrics, strip chords, preview slides, and export PowerPoint or ProPresenter text. Includes public-domain hymn examples.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'giving-statements': {
    path: '/tools/giving-statements',
    title: 'Free Year-End Giving Statement Generator | FreeMinistryKit',
    description:
      'Upload a giving CSV, group gifts by donor, and download print-ready year-end statements. Donor data stays on your device and is never uploaded.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'chord-transposer': {
    path: '/tools/chord-transposer',
    title: 'Free Worship Chord Transposer & Setlist Builder | FreeMinistryKit',
    description:
      'Transpose chord charts, try capo suggestions, build a setlist, and export a band packet PDF or song usage CSV. Runs locally in your browser.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'prayer-list': {
    path: '/tools/prayer-list',
    title: 'Free Prayer List & Answered Prayer Organizer | FreeMinistryKit',
    description:
      'Keep a private prayer list with categories, follow-up notes, and answered prayers. Print a shareable sheet that leaves private requests out.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'announcement-loop': {
    path: '/tools/announcement-loop',
    title: 'Free Church Announcement Loop & Countdown Screen | FreeMinistryKit',
    description:
      'Create looping announcement slides, a pre-service countdown, and a full-screen lobby display. Export PowerPoint or a slide PNG in your browser.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'parallel-gospels': {
    path: '/tools/parallel-gospels',
    title: 'Free Parallel Gospels & Topical Bible Explorer | FreeMinistryKit',
    description:
      'Compare Gospel events side by side and browse public-domain KJV verses by topic. Search, copy, and print a study sheet in your browser.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  'study-worksheet': {
    path: '/tools/study-worksheet',
    title: 'Free Personal Bible Study Worksheet Maker | FreeMinistryKit',
    description:
      'Fill out SOAP, inductive, or sermon-note worksheets, use large print, and export a blank page, filled notes, or a multi-week study packet.',
    changefreq: 'monthly',
    priority: '0.8',
  },
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  'sermon-length': {
    slug: 'sermon-length',
    steps: [
      'Paste your manuscript or outline into the text box. Markdown headings, numbered points, and short ALL CAPS lines are treated as sections.',
      'Choose a pacing preset or enter a custom words-per-minute rate that matches how you usually preach.',
      'Set a target length, then watch total time and each section’s time update as you edit.',
      'Trim or expand sections until the estimate sits close to your Sunday slot.',
    ],
    faqs: [
      {
        question: 'What speaking pace should a pastor use?',
        answer:
          'Many preachers land between 115 and 160 words per minute. Conversational preaching is often near 135 wpm. Use the presets as a starting point, then match the rate to your own delivery.',
      },
      {
        question: 'Does FreeMinistryKit upload my sermon manuscript?',
        answer:
          'No. The calculator runs in your browser. The draft stays on this device in local storage, and nothing is sent to a server.',
      },
      {
        question: 'How does the tool detect sermon sections?',
        answer:
          'It looks for markdown # headings, numbered or Roman-numeral points, and short ALL CAPS lines. If it finds no headings, it times the manuscript as one full message.',
      },
      {
        question: 'Can I drop a text file from the home page?',
        answer:
          'Yes. Drop a .txt or similar text file on the FreeMinistryKit home page and open Sermon Length. The file loads into the calculator on this device.',
      },
    ],
    related: ['sermon-outline', 'text-cleaner', 'preaching-calendar', 'order-of-service'],
  },
  'sermon-outline': {
    slug: 'sermon-outline',
    steps: [
      'Enter the sermon title, main passage, and big idea.',
      'Add each preaching point and a short conclusion or response.',
      'Review the pulpit sheet preview and adjust wording until it reads cleanly at a glance.',
      'Print the sheet or keep the draft on this device for Sunday morning.',
    ],
    faqs: [
      {
        question: 'What belongs on a pulpit sheet?',
        answer:
          'Most pastors keep the title, passage, big idea, two to four points, and a closing appeal. The sheet is a prompt, not a full manuscript.',
      },
      {
        question: 'Can I print the outline?',
        answer:
          'Yes. Use the print action to send a clean pulpit sheet to your printer. Hide browser headers in the print dialog if you want a tighter page.',
      },
      {
        question: 'Is my outline saved online?',
        answer:
          'No account is required. The draft is stored in this browser so you can return to it later on the same device.',
      },
    ],
    related: ['sermon-length', 'order-of-service', 'passage-formatter', 'preaching-calendar'],
  },
  'order-of-service': {
    slug: 'order-of-service',
    steps: [
      'Set the service start time and add each element, such as welcome, songs, Scripture, sermon, and dismissal.',
      'Give every item a length, leader, and optional note for the booth or platform.',
      'Check the running clock so the service still lands near the planned end time.',
      'Print the run sheet for worship leaders, ushers, and the sound team.',
    ],
    faqs: [
      {
        question: 'Who uses a Sunday run sheet?',
        answer:
          'Worship leaders, pastors, musicians, and tech volunteers use it to see what happens next, who is leading, and when each part should start.',
      },
      {
        question: 'Can I change the start time after I add items?',
        answer:
          'Yes. Update the start time and the clock times recalculate from the lengths you entered.',
      },
      {
        question: 'Does this replace planning software?',
        answer:
          'It is a free, local run sheet for churches that want a printable Sunday plan without creating an account.',
      },
    ],
    related: ['sermon-outline', 'volunteer-scheduler', 'discussion-guide', 'qr-code'],
  },
  'preaching-calendar': {
    slug: 'preaching-calendar',
    steps: [
      'Choose a start date, the number of weeks, and a series name.',
      'FreeMinistryKit fills the upcoming Sundays and marks dates such as Palm Sunday, Easter, Pentecost, Advent, and Christmas.',
      'Add the speaker, passage, and theme for each week.',
      'Print the plan, download a PDF, or export an .ics file for your calendar app.',
    ],
    faqs: [
      {
        question: 'Which church calendar dates are highlighted?',
        answer:
          'The planner marks Palm Sunday, Easter, Pentecost, the four Sundays of Advent, and Christmas for the years covered by your series.',
      },
      {
        question: 'Can guest preachers be listed?',
        answer:
          'Yes. Each Sunday has a speaker field, so you can note a guest, associate pastor, or lay preacher.',
      },
      {
        question: 'What is the .ics file for?',
        answer:
          'Import it into Google Calendar, Apple Calendar, or Outlook to place each preaching Sunday on your schedule.',
      },
    ],
    related: ['sermon-outline', 'sermon-length', 'reading-plan', 'order-of-service'],
  },
  'text-cleaner': {
    slug: 'text-cleaner',
    steps: [
      'Paste text copied from a PDF, email, or website into the left box.',
      'Review the cleaned version, which repairs broken line wraps and normalizes quotes and spacing.',
      'Check word count, character count, reading time, and speaking time.',
      'Copy the cleaned text into a sermon draft, bulletin, or discussion guide.',
    ],
    faqs: [
      {
        question: 'Why does text from a PDF look broken?',
        answer:
          'PDF copy often inserts a line break at the end of every visual line. The cleaner joins those wraps back into paragraphs when the sentence continues.',
      },
      {
        question: 'How are reading and speaking times estimated?',
        answer:
          'Reading time uses about 200 words per minute. Speaking time uses about 135 words per minute, a common conversational preaching pace.',
      },
      {
        question: 'Is the pasted text uploaded?',
        answer:
          'No. Cleaning, counting, and timing all happen in your browser.',
      },
    ],
    related: ['sermon-length', 'passage-formatter', 'discussion-guide', 'sermon-outline'],
  },
  'discussion-guide': {
    slug: 'discussion-guide',
    steps: [
      'Enter the passage, theme, and the amount of time your group usually has.',
      'Review the generated leader guide with timed sections and prompts.',
      'Switch to the member handout if you want a simpler printable page.',
      'Print or copy the guide before your small group meets.',
    ],
    faqs: [
      {
        question: 'How long should a small-group discussion last?',
        answer:
          'Many groups plan 45 to 75 minutes, including a short welcome, the passage, discussion, and prayer. Set the time to match your gathering.',
      },
      {
        question: 'Can I print a handout for members?',
        answer:
          'Yes. The member view is meant for printing or sharing as a simple page people can write on.',
      },
      {
        question: 'Do I need an account to save a guide?',
        answer:
          'No. The current draft stays in this browser on your device.',
      },
    ],
    related: ['passage-formatter', 'reading-plan', 'volunteer-scheduler', 'verse-graphic'],
  },
  'reading-plan': {
    slug: 'reading-plan',
    steps: [
      'Choose a Bible scope, such as the whole Bible, New Testament, or selected books.',
      'Set a start date and how many days or chapters you want to cover.',
      'Review the day-by-day list and mark readings as you finish them.',
      'Download a calendar file or print the plan for a class or family.',
    ],
    faqs: [
      {
        question: 'Which Bible books are included?',
        answer:
          'The planner uses the 66-book Protestant canon, with chapter counts for each book so daily portions stay accurate.',
      },
      {
        question: 'Can a small group follow the same plan?',
        answer:
          'Yes. Print the schedule or share the calendar file so everyone has the same daily readings.',
      },
      {
        question: 'Where is reading progress stored?',
        answer:
          'Progress is saved in this browser on your device. It is not uploaded and does not require an account.',
      },
      {
        question: 'Can I export the plan to my calendar?',
        answer:
          'Yes. Download the .ics file and import it into the calendar app you already use.',
      },
    ],
    related: ['memory-deck', 'discussion-guide', 'passage-formatter', 'verse-graphic'],
  },
  'volunteer-scheduler': {
    slug: 'volunteer-scheduler',
    steps: [
      'Choose a start date, Sunday or Wednesday, and how many weeks to schedule.',
      'List roles such as Greeters, Nursery, Sound/Slides, Hospitality, and Prayer, one per line.',
      'List volunteers one per line. Add blackout dates after a | if someone cannot serve on certain days.',
      'Review the rotation, then print it, copy the text, or export a CSV.',
    ],
    faqs: [
      {
        question: 'How does the scheduler keep the rotation fair?',
        answer:
          'It prefers people with fewer assignments so far, skips blackout dates, and avoids giving one person two roles on the same day when enough volunteers are available.',
      },
      {
        question: 'What if someone cannot serve on a given Sunday?',
        answer:
          'Add those dates after the volunteer’s name, for example: Ben | 2026-01-11, 2026-01-18.',
      },
      {
        question: 'Can I put the roster in a spreadsheet?',
        answer:
          'Yes. CSV Export downloads a file you can open in Excel, Google Sheets, or Numbers.',
      },
    ],
    related: ['order-of-service', 'discussion-guide', 'connect-card', 'preaching-calendar'],
  },
  'merge-pdf': {
    slug: 'merge-pdf',
    steps: [
      'Drop the bulletin, study packet, or agenda PDFs onto the page, or choose them from your device.',
      'Drag a row or use Up and Down until the files are in the order you want.',
      'Remove any file that should not be in the packet.',
      'Download the merged PDF. The files never leave this browser.',
    ],
    faqs: [
      {
        question: 'Are my church PDFs uploaded to a server?',
        answer:
          'No. Merge PDFs runs entirely in your browser. Bulletins, minutes, and study packets stay on your device.',
      },
      {
        question: 'Can I merge more than two files?',
        answer:
          'Yes. Add as many PDFs as you need, put them in order, and download one combined file.',
      },
      {
        question: 'What if a PDF is password-protected?',
        answer:
          'Encrypted or unusual PDFs may fail to merge. Export an unlocked copy from the original app, then try again.',
      },
      {
        question: 'Can I start from the home-page drop zone?',
        answer:
          'Yes. Drop a PDF on the FreeMinistryKit home page and choose Merge PDFs to open this tool with the file already loaded.',
      },
    ],
    related: ['split-pdf', 'organize-pdf', 'compress-pdf', 'images-to-pdf'],
  },
  'split-pdf': {
    slug: 'split-pdf',
    steps: [
      'Drop a curriculum, workbook, or bulletin PDF onto the page.',
      'Enter page ranges such as 1-3, 5, 8-10 for the pages you want to keep.',
      'Download the extracted PDF, or split every page into its own file.',
      'Share or print only the pages your class or team needs.',
    ],
    faqs: [
      {
        question: 'How do I write page ranges?',
        answer:
          'Use commas between items and hyphens for spans. For example, 1-3, 5, 8-10 keeps pages 1 through 3, page 5, and pages 8 through 10.',
      },
      {
        question: 'Does splitting upload the workbook?',
        answer:
          'No. The PDF is read and rewritten in your browser.',
      },
      {
        question: 'Can I extract a single page?',
        answer:
          'Yes. Enter that page number, or use Split into one PDF per page if you need every page separately.',
      },
    ],
    related: ['merge-pdf', 'organize-pdf', 'compress-pdf', 'sign-pdf'],
  },
  'organize-pdf': {
    slug: 'organize-pdf',
    steps: [
      'Drop the PDF you want to clean up, such as a scanned packet with blank or sideways pages.',
      'Use the page previews to check order and orientation.',
      'Move pages left or right, rotate a page 90 degrees, or delete pages you do not need.',
      'Download the organized PDF for printing or email.',
    ],
    faqs: [
      {
        question: 'Can I remove blank scan pages?',
        answer:
          'Yes. Delete any blank or unwanted page in the preview grid, then download the cleaned file.',
      },
      {
        question: 'Will rotating a page change the original file?',
        answer:
          'No. The original stays on your device. The download is a new PDF with the order and rotation you chose.',
      },
      {
        question: 'Are page previews created on a server?',
        answer:
          'No. Previews are rendered in your browser from the file you selected.',
      },
    ],
    related: ['merge-pdf', 'split-pdf', 'sign-pdf', 'compress-pdf'],
  },
  'images-to-pdf': {
    slug: 'images-to-pdf',
    steps: [
      'Drop JPG, PNG, or WebP photos of notes, flyers, or prayer sheets.',
      'Choose Letter or A4 and a narrow, normal, or wide margin.',
      'Confirm how many images are ready. Each image becomes one PDF page.',
      'Download the printable PDF.',
    ],
    faqs: [
      {
        question: 'Which image types can I convert?',
        answer:
          'JPG, PNG, and WebP photos work. WebP images are converted in the browser before they are placed on the page.',
      },
      {
        question: 'Should I use Letter or A4?',
        answer:
          'Use Letter for most U.S. church printers and A4 where that is the local standard.',
      },
      {
        question: 'Are the photos uploaded?',
        answer:
          'No. The PDF is built on your device from the images you selected.',
      },
    ],
    related: ['image-resizer', 'image-converter', 'merge-pdf', 'compress-pdf'],
  },
  'compress-pdf': {
    slug: 'compress-pdf',
    steps: [
      'Drop the oversized newsletter, bulletin, or photo-heavy PDF.',
      'Move the quality slider. Lower quality usually makes a smaller file.',
      'Compress the PDF and compare the original and new file sizes.',
      'Download the smaller file if it now fits your email attachment limit.',
    ],
    faqs: [
      {
        question: 'Why did a small text PDF get larger?',
        answer:
          'Compression rebuilds each page as an image. Photo-heavy bulletins usually shrink. Small text-only PDFs can grow, so keep the original if the new file is bigger.',
      },
      {
        question: 'Will text still be selectable after compression?',
        answer:
          'Usually no. The compressed file is made of page images, which is a tradeoff for a smaller email attachment.',
      },
      {
        question: 'Is the PDF uploaded to compress it?',
        answer:
          'No. Pages are re-rendered and rebuilt in your browser.',
      },
    ],
    related: ['merge-pdf', 'image-resizer', 'images-to-pdf', 'split-pdf'],
  },
  'sign-pdf': {
    slug: 'sign-pdf',
    steps: [
      'Drop the permission slip, waiver, or expense form.',
      'Draw a signature, type a name, or add a church approval stamp. Include today’s date if you want it.',
      'Choose the page and click where the signature should sit.',
      'Download the signed PDF and keep the original unsigned copy if you need it.',
    ],
    faqs: [
      {
        question: 'Can I sign youth or VBS forms?',
        answer:
          'Yes. This tool is meant for everyday church paperwork such as permission slips, waivers, and expense forms. Follow your church’s policy for official records.',
      },
      {
        question: 'Is the signed PDF stored online?',
        answer:
          'No. Drawing, stamping, and download all happen in your browser.',
      },
      {
        question: 'Can I place the signature on a later page?',
        answer:
          'Yes. Choose the page number, then click the preview to set the position.',
      },
    ],
    related: ['merge-pdf', 'organize-pdf', 'compress-pdf', 'split-pdf'],
  },
  'qr-code': {
    slug: 'qr-code',
    steps: [
      'Choose Link, Wi-Fi, or Contact.',
      'Enter the giving URL, network name and password, or church contact details.',
      'Add an optional label such as “Scan to give” for bulletins and slides.',
      'Download a PNG or SVG and place it in the bulletin, slide deck, or welcome card.',
    ],
    faqs: [
      {
        question: 'Can I make a church Wi-Fi QR code?',
        answer:
          'Yes. Choose Wi-Fi, enter the network name, password, and encryption type. Guests can scan to join without typing the password.',
      },
      {
        question: 'Should I download PNG or SVG?',
        answer:
          'PNG is easy for slides and bulletins. SVG stays sharp at any print size.',
      },
      {
        question: 'Is the giving URL sent to a QR service?',
        answer:
          'No. The code is generated in your browser.',
      },
      {
        question: 'Will the label print under the code?',
        answer:
          'Yes. The PNG download includes the optional label beneath the QR code.',
      },
    ],
    related: ['connect-card', 'order-of-service', 'image-resizer', 'verse-graphic'],
  },
  'image-resizer': {
    slug: 'image-resizer',
    steps: [
      'Drop a church photo or graphic.',
      'Choose a preset: 16:9 projection slide 1920×1080, newsletter banner 1200×600, Instagram square 1080×1080, or custom dimensions.',
      'Adjust quality, then resize and compare the original and new file sizes.',
      'Download the JPG for slides, email, or social posts.',
    ],
    faqs: [
      {
        question: 'What size should a worship slide image be?',
        answer:
          '1920×1080 is a common 16:9 projection size. Use the Projection Slide preset unless your screens use another resolution.',
      },
      {
        question: 'Does resizing crop the photo?',
        answer:
          'Yes. The tool fills the target frame, so edges may crop. Choose custom dimensions if you need a different shape.',
      },
      {
        question: 'Are photos uploaded to resize them?',
        answer:
          'No. Resizing and compression happen on a canvas in your browser.',
      },
    ],
    related: ['image-converter', 'verse-graphic', 'images-to-pdf', 'compress-pdf'],
  },
  'image-converter': {
    slug: 'image-converter',
    steps: [
      'Drop one or more images from your phone or computer.',
      'Choose JPG, PNG, or WebP as the output format.',
      'Convert and download. Multiple files download one after another.',
      'Use the converted files in slides, the bulletin, or the church website.',
    ],
    faqs: [
      {
        question: 'When should I use PNG instead of JPG?',
        answer:
          'PNG is better for logos and graphics that need a transparent background. JPG is usually smaller for photographs.',
      },
      {
        question: 'Can I convert several images at once?',
        answer:
          'Yes. Drop multiple files, choose the format, and download each converted image.',
      },
      {
        question: 'Does conversion upload the files?',
        answer:
          'No. Each image is redrawn on a canvas in your browser.',
      },
    ],
    related: ['image-resizer', 'images-to-pdf', 'verse-graphic', 'qr-code'],
  },
  'connect-card': {
    slug: 'connect-card',
    steps: [
      'Enter the church name, service times, location, website, and a short welcome message.',
      'Review the 3.5×2 inch card preview, including the website QR code.',
      'Download a PNG for digital sharing, or a print-ready 10-up Letter PDF.',
      'Print, cut, and place the cards in the lobby, pews, or welcome bags.',
    ],
    faqs: [
      {
        question: 'What size is a standard invite card?',
        answer:
          'This maker uses 3.5×2 inches, a common size for church invite and connect cards. The PDF sheet places 10 cards on Letter paper.',
      },
      {
        question: 'Does the card include a QR code?',
        answer:
          'Yes. If you enter a website, the card draws a QR code that points to that address.',
      },
      {
        question: 'Can I reuse the same card next month?',
        answer:
          'Yes. The card details stay in this browser so you can edit times or the message later.',
      },
    ],
    related: ['qr-code', 'image-resizer', 'discussion-guide', 'order-of-service'],
  },
  'verse-graphic': {
    slug: 'verse-graphic',
    steps: [
      'Choose a sample verse or paste the reference and text you want to display.',
      'Pick a layout for a projection slide, square graphic, or phone wallpaper.',
      'Adjust the look until the verse is easy to read from the back of the room.',
      'Download the image for worship slides, social posts, or a lock screen.',
    ],
    faqs: [
      {
        question: 'Which Bible translation can I use?',
        answer:
          'You can paste any verse text you have permission to display. Public-domain translations such as the King James Version are commonly used for free graphics. Check the license before projecting a copyrighted translation.',
      },
      {
        question: 'What size is the projection slide?',
        answer:
          'The slide layout is made for widescreen projection so the verse stays readable in a sanctuary or classroom.',
      },
      {
        question: 'Is the verse image created online?',
        answer:
          'No. The graphic is drawn on a canvas in your browser and downloaded to your device.',
      },
    ],
    related: ['passage-formatter', 'memory-deck', 'image-resizer', 'creeds'],
  },
  'memory-deck': {
    slug: 'memory-deck',
    steps: [
      'Open the deck and read the reference on the front of the card.',
      'Flip the card to check the verse, or switch to first-letter hints if you want a prompt.',
      'Mark a verse as known when you can say it without help.',
      'Return later. Mastery progress stays on this device.',
    ],
    faqs: [
      {
        question: 'How do first-letter hints work?',
        answer:
          'Hint mode shows the first letter of each word so you can practice recall without seeing the full verse.',
      },
      {
        question: 'Can a small group use the same deck?',
        answer:
          'Yes. Project the card or pass a device around. Each person’s mastery marks stay in that browser.',
      },
      {
        question: 'Are the sample verses copyrighted?',
        answer:
          'The starter verses are from public-domain wording suitable for practice. You can use the deck as a pattern for other passages you have permission to memorize.',
      },
    ],
    related: ['verse-graphic', 'reading-plan', 'passage-formatter', 'creeds'],
  },
  creeds: {
    slug: 'creeds',
    steps: [
      'Choose a historic creed or confession from the list.',
      'Search or read the text, then copy a portion for a bulletin or class.',
      'Turn on projection mode if you want to display the creed for a congregation.',
      'Use the text in teaching, membership classes, or personal study.',
    ],
    faqs: [
      {
        question: 'Which creeds are included?',
        answer:
          'The explorer includes historic Christian texts such as the Apostles’ Creed and Nicene Creed, along with other classic confessions used in teaching.',
      },
      {
        question: 'Can I project a creed during worship?',
        answer:
          'Yes. Projection mode uses a dark, high-contrast reader that is easier to see from the congregation.',
      },
      {
        question: 'Are these texts free to copy?',
        answer:
          'The historic creeds in this tool are public-domain texts. If you add a modern translation or commentary, follow that source’s license.',
      },
    ],
    related: ['verse-graphic', 'passage-formatter', 'memory-deck', 'discussion-guide'],
  },
  'passage-formatter': {
    slug: 'passage-formatter',
    steps: [
      'Paste the Scripture passage, including verse numbers if that is how you copied it.',
      'Choose bulletin copy to strip verse numbers and extra line breaks.',
      'Or split the passage into projection slides, setting how many words belong on each slide.',
      'Or format a Leader / Congregation responsive reading, then copy or print the result.',
    ],
    faqs: [
      {
        question: 'Can I paste verses copied from a Bible website?',
        answer:
          'Yes. Paste the text, then choose bulletin, slides, or responsive reading. Check the translation’s license before printing or projecting it.',
      },
      {
        question: 'How many words should go on a slide?',
        answer:
          'Many churches use about 12 to 24 words per slide so the text stays large. Adjust the words-per-slide setting to match your screens.',
      },
      {
        question: 'What is a responsive reading?',
        answer:
          'The formatter alternates lines between Leader and Congregation so the passage can be read aloud together.',
      },
      {
        question: 'Can I drop a text file of the passage?',
        answer:
          'Yes. Drop a text file on the home page and open Passage Formatter to load it on this device.',
      },
    ],
    related: ['verse-graphic', 'discussion-guide', 'text-cleaner', 'sermon-outline'],
  },
  'church-bulletin': {
    slug: 'church-bulletin',
    steps: [
      'Choose Weekly Sunday Bulletin, Funeral / Memorial Program, or Wedding Program.',
      'Edit the cover details, order of worship, announcements, sermon notes, and church contact info.',
      'Download a single-sheet Letter PDF, or a folded half-letter booklet imposed for double-sided printing.',
      'Export a JSON backup if you want a copy outside this browser.',
    ],
    faqs: [
      {
        question: 'How does the folded booklet print?',
        answer:
          'The booklet PDF places pages 4 and 1 on the front of a landscape Letter sheet, and pages 2 and 3 on the back, so it folds into a half-letter program.',
      },
      {
        question: 'Is my bulletin saved online?',
        answer:
          'No. The draft stays in this browser. Use the JSON backup if you want a file you can keep elsewhere.',
      },
      {
        question: 'Can I switch templates after I start editing?',
        answer:
          'Yes. Choosing another template loads that starter text. Export a JSON backup first if you want to keep the current draft.',
      },
    ],
    related: ['order-of-service', 'sermon-outline', 'passage-formatter', 'merge-pdf'],
  },
  'worship-slides': {
    slug: 'worship-slides',
    steps: [
      'Paste lyrics, or load a public-domain hymn example.',
      'Set lines per slide and choose a dark, light, or warm background.',
      'Preview the slides, then open full-screen presentation mode and use arrow keys or clicks to advance.',
      'Export a PowerPoint file or ProPresenter-ready text.',
    ],
    faqs: [
      {
        question: 'Does the tool remove chords?',
        answer:
          'Yes. Chord lines and inline chords such as [G] or [Am7] are stripped so the slides show lyrics only.',
      },
      {
        question: 'Which sample songs are included?',
        answer:
          'The examples are public-domain hymns such as Amazing Grace, Holy Holy Holy, Come Thou Fount, and the Doxology. Do not paste copyrighted modern lyrics unless you have permission to project them.',
      },
      {
        question: 'Are the lyrics uploaded to make slides?',
        answer:
          'No. Slide splitting, preview, and export all happen in your browser.',
      },
    ],
    related: ['chord-transposer', 'verse-graphic', 'passage-formatter', 'image-resizer'],
  },
  'giving-statements': {
    slug: 'giving-statements',
    steps: [
      'Upload a CSV or paste spreadsheet rows, or load the labeled sample data.',
      'Confirm the column mapping for date, donor, amount, fund, and optional address or email.',
      'Enter the church name, tax year, optional EIN, and acknowledgment wording.',
      'Download one combined PDF or an individual donor statement.',
    ],
    faqs: [
      {
        question: 'Is donor data uploaded?',
        answer:
          'No. Parsing, totals, and PDF creation all happen on this device. Nothing is sent to a server.',
      },
      {
        question: 'Is the acknowledgment wording official tax advice?',
        answer:
          'No. Confirm the exact year-end wording with your church treasurer or accountant before mailing statements.',
      },
      {
        question: 'Can I try the tool without real donor data?',
        answer:
          'Yes. Load sample data uses clearly labeled example donors so you can test mapping and PDFs first.',
      },
    ],
    related: ['qr-code', 'merge-pdf', 'volunteer-scheduler', 'connect-card'],
  },
  'chord-transposer': {
    slug: 'chord-transposer',
    steps: [
      'Paste a chord chart, including chords above lyrics or inline [G] ChordPro-style chords.',
      'Transpose by semitone or pick a target key, and review the capo suggestions.',
      'Add songs to the setlist with capo, BPM, and notes.',
      'Print a band packet PDF, export song usage CSV, or save a JSON backup.',
    ],
    faqs: [
      {
        question: 'Which chord notations work?',
        answer:
          'The transposer reads chords on their own lines above lyrics and inline ChordPro chords such as [G] or [Am7].',
      },
      {
        question: 'What is the song usage CSV for?',
        answer:
          'It lists each setlist song with key, capo, BPM, and notes so a church can keep a simple record for copyright or CCLI reporting.',
      },
      {
        question: 'Is the setlist stored online?',
        answer:
          'No. The setlist stays in this browser. Export a JSON backup if you want a file outside this device.',
      },
    ],
    related: ['worship-slides', 'order-of-service', 'verse-graphic', 'text-cleaner'],
  },
  'prayer-list': {
    slug: 'prayer-list',
    steps: [
      'Add a request with a category, details, and whether it is shareable or private.',
      'Keep follow-up notes on each open request.',
      'Mark a request answered, add the answered date, and write a praise note.',
      'Print or copy the shareable prayer sheet, which leaves private requests out.',
    ],
    faqs: [
      {
        question: 'Are prayer requests uploaded?',
        answer:
          'No. The list stays strictly on this device. Export a JSON backup if you want a copy outside this browser.',
      },
      {
        question: 'What appears on the shareable prayer sheet?',
        answer:
          'Only open requests marked Shareable. Private requests and answered prayers stay off the sheet.',
      },
      {
        question: 'Where do answered prayers go?',
        answer:
          'Use the Answered Prayers view to see requests you have marked answered, with the date and praise note.',
      },
    ],
    related: ['discussion-guide', 'volunteer-scheduler', 'reading-plan', 'connect-card'],
  },
  'announcement-loop': {
    slug: 'announcement-loop',
    steps: [
      'Add announcement slides with a title, details, optional date, expiration, QR URL, or image.',
      'Choose a theme and slide duration.',
      'Set a countdown to a clock time or a number of minutes.',
      'Open full-screen display mode, or export PowerPoint and a slide PNG.',
    ],
    faqs: [
      {
        question: 'How do expired slides work?',
        answer:
          'If a slide has a hide-after date that is already past, it is left out of the loop automatically.',
      },
      {
        question: 'Can this run on a lobby TV?',
        answer:
          'Yes. Full-screen display mode runs in the browser. Use arrow keys to change slides, C to toggle the countdown, and Esc to exit.',
      },
      {
        question: 'Are uploaded images sent to a server?',
        answer:
          'No. Images and slide text stay in this browser. Export a JSON backup if you want a file copy.',
      },
    ],
    related: ['qr-code', 'worship-slides', 'church-bulletin', 'image-resizer'],
  },
  'parallel-gospels': {
    slug: 'parallel-gospels',
    steps: [
      'Open Parallel Gospels and choose an event to compare Matthew, Mark, Luke, and John.',
      'Search by event name, reference, or a phrase from the public-domain text.',
      'Switch to Topical Verse Explorer to browse practical topics and copy a verse.',
      'Print or download a study sheet for the current event or topic.',
    ],
    faqs: [
      {
        question: 'Which Bible translation is used?',
        answer:
          'The explorer uses public-domain King James Version text only. It does not include copyrighted modern translations.',
      },
      {
        question: 'Why is a Gospel column sometimes empty?',
        answer:
          'Not every event appears in all four Gospels. Empty columns are marked so the comparison stays honest.',
      },
      {
        question: 'Can I print a study sheet?',
        answer:
          'Yes. Use the study sheet button to download a PDF of the current Gospel event or topic.',
      },
    ],
    related: ['passage-formatter', 'reading-plan', 'study-worksheet', 'verse-graphic'],
  },
  'study-worksheet': {
    slug: 'study-worksheet',
    steps: [
      'Choose SOAP, Inductive Study, or Sermon Notes.',
      'Fill in the passage and prompts on screen, or leave them blank for a printable sheet.',
      'Turn on Large Print if you want bigger type.',
      'Export a blank worksheet, filled notes, or a multi-week packet, and save notes locally.',
    ],
    faqs: [
      {
        question: 'What is SOAP?',
        answer:
          'SOAP stands for Scripture, Observation, Application, and Prayer. It is a simple pattern for personal Bible study.',
      },
      {
        question: 'Are my notes saved online?',
        answer:
          'No. Notes stay in this browser. Export a JSON backup if you want a file outside this device.',
      },
      {
        question: 'Can I print blank worksheets for a class?',
        answer:
          'Yes. Download a blank worksheet or a multi-week packet with empty lines for writing.',
      },
    ],
    related: ['parallel-gospels', 'passage-formatter', 'sermon-outline', 'discussion-guide'],
  },
}

export function toolSeo(slug: string): PageSeo | undefined {
  return TOOL_SEO[slug]
}

export function toolGuide(slug: string): ToolGuide | undefined {
  return TOOL_GUIDES[slug]
}

export function allIndexablePages(): PageSeo[] {
  return [HOME_SEO, SPONSOR_SEO, REQUEST_SEO, ...Object.values(TOOL_SEO)]
}
