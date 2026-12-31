import { describe, expect, it } from 'vitest'
import { buildSchedule, formatClock, parseClock, totalDuration } from './orderOfService'

describe('order of service timestamp math', () => {
  it('parses a start time and formats 12-hour clock labels', () => {
    expect(parseClock('10:00')).toBe(600)
    expect(formatClock(600)).toBe('10:00 AM')
    expect(formatClock(13 * 60 + 5)).toBe('1:05 PM')
  })

  it('builds contiguous clock ranges from durations', () => {
    const schedule = buildSchedule('10:00', [
      { id: '1', title: 'Welcome', leader: 'Ann', notes: '', duration: 5 },
      { id: '2', title: 'Worship Set', leader: 'Band', notes: '', duration: 15 },
      { id: '3', title: 'Sermon', leader: 'Pastor', notes: '', duration: 30 },
    ])

    expect(schedule.map((item) => item.rangeLabel)).toEqual([
      '10:00 AM – 10:05 AM',
      '10:05 AM – 10:20 AM',
      '10:20 AM – 10:50 AM',
    ])
    expect(totalDuration(schedule)).toBe(50)
  })
})
