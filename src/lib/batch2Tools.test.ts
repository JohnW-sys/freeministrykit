import { describe, expect, it } from 'vitest'
import { GOSPEL_EVENTS, searchGospelEvents } from '../data/gospelHarmony'
import { TOPICS, searchTopics } from '../data/topicalVerses'
import { activeSlides, formatCountdown, secondsUntilClock } from './announcements'
import { prayerSheetText, samplePrayers, shareableRequests } from './prayerList'
import { worksheetLines, INITIAL_WORKSHEET } from './studyWorksheet'

describe('batch 2 tool logic', () => {
  it('keeps private prayers off the shareable sheet', () => {
    const requests = samplePrayers()
    expect(shareableRequests(requests)).toHaveLength(1)
    expect(prayerSheetText(requests)).toContain('Wisdom for the elders meeting')
    expect(prayerSheetText(requests)).not.toContain('private family concern')
  })

  it('hides expired announcement slides and formats a countdown', () => {
    expect(
      activeSlides(
        [
          {
            id: '1',
            title: 'Old',
            details: '',
            eventDate: '',
            expires: '2020-01-01',
            qrUrl: '',
            imageDataUrl: '',
          },
          {
            id: '2',
            title: 'Current',
            details: '',
            eventDate: '',
            expires: '',
            qrUrl: '',
            imageDataUrl: '',
          },
        ],
        '2026-01-01',
      ).map((slide) => slide.id),
    ).toEqual(['2'])
    expect(formatCountdown(65)).toBe('00:01:05')
    const now = new Date()
    now.setHours(9, 0, 0, 0)
    expect(secondsUntilClock('10:00', now)).toBe(3600)
  })

  it('includes 30 gospel events and 25 topics with searchable public-domain text', () => {
    expect(GOSPEL_EVENTS.length).toBeGreaterThanOrEqual(30)
    expect(TOPICS.length).toBeGreaterThanOrEqual(25)
    expect(searchGospelEvents('Emmaus')[0]?.title).toMatch(/Emmaus/)
    expect(searchTopics('Anxiety')[0]?.title).toMatch(/Anxiety/)
  })

  it('builds blank and filled worksheet lines', () => {
    expect(worksheetLines(INITIAL_WORKSHEET, false).join('\n')).toContain('Scripture')
    expect(worksheetLines({ ...INITIAL_WORKSHEET, fields: { prayer: 'Lord, teach me.' } }, true).join('\n')).toContain(
      'Lord, teach me.',
    )
  })
})
