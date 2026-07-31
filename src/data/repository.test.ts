import { beforeEach, describe, expect, it } from 'vitest'
import { browserRepository } from './repository'

describe('browserRepository', () => {
  beforeEach(() => localStorage.clear())

  it('seeds a deterministic fictional workspace', () => {
    const result = browserRepository.load()
    expect(result.data.version).toBe(1)
    expect(result.data.patients[0].id).toBe('mary-wilson')
    expect(result.data.patients.every((patient) => patient.id.length > 0)).toBe(
      true,
    )
  })

  it('round-trips versioned prototype data', () => {
    const seeded = browserRepository.load().data
    browserRepository.save(seeded)
    expect(browserRepository.load().data).toEqual(seeded)
  })

  it('recovers safely from malformed storage', () => {
    localStorage.setItem('homevia.prototype.v1', '{broken')
    const result = browserRepository.load()
    expect(result.warning).toMatch(/could not be read/i)
    expect(result.data.patients).toHaveLength(6)
  })
})
