export const PRAYER_CATEGORIES = ['Church', 'Family', 'Health', 'Missions', 'Personal'] as const

export interface PrayerRequest {
  id: string
  title: string
  details: string
  category: (typeof PRAYER_CATEGORIES)[number]
  dateAdded: string
  followUp: string
  shareable: boolean
  answered: boolean
  answeredDate: string
  praiseNote: string
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export function shareableRequests(requests: PrayerRequest[]): PrayerRequest[] {
  return requests.filter((item) => item.shareable && !item.answered)
}

export function answeredRequests(requests: PrayerRequest[]): PrayerRequest[] {
  return requests.filter((item) => item.answered)
}

export function prayerSheetText(requests: PrayerRequest[]): string {
  const shareable = shareableRequests(requests)
  if (!shareable.length) return 'No shareable prayer requests.'
  return [
    'Shareable Prayer Sheet',
    '',
    ...shareable.map(
      (item) =>
        `${item.category}: ${item.title}${item.details ? `\n${item.details}` : ''}${item.followUp ? `\nFollow-up: ${item.followUp}` : ''}`,
    ),
  ].join('\n\n')
}

export function samplePrayers(): PrayerRequest[] {
  return [
    {
      id: 'sample-1',
      title: 'Wisdom for the elders meeting',
      details: 'Pray for unity as the church plans the spring outreach.',
      category: 'Church',
      dateAdded: todayIso(),
      followUp: '',
      shareable: true,
      answered: false,
      answeredDate: '',
      praiseNote: '',
    },
    {
      id: 'sample-2',
      title: 'A private family concern',
      details: 'Kept off the shareable sheet.',
      category: 'Family',
      dateAdded: todayIso(),
      followUp: '',
      shareable: false,
      answered: false,
      answeredDate: '',
      praiseNote: '',
    },
  ]
}
