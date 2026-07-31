import { describe, expect, it } from 'vitest'
import { createSeedData } from './seed'

describe('seed data', () => {
  it('contains a resumable end-to-end care episode', () => {
    const mary = createSeedData().patients.find(
      (patient) => patient.id === 'mary-wilson',
    )
    expect(mary?.episode.admission.status).toBe('complete')
    expect(mary?.episode.visits.some((visit) => visit.status === 'draft')).toBe(
      true,
    )
    expect(mary?.episode.dischargePlan?.status).toBe('draft')
    expect(mary?.episode.timeline.map((event) => event.date)).toEqual(
      [...mary!.episode.timeline.map((event) => event.date)].sort(),
    )
  })
})
