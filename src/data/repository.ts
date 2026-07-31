import { z } from 'zod'
import { createSeedData } from './seed'
import type { PrototypeData } from '../types'

const STORAGE_KEY = 'homevia.prototype.v1'
const envelopeSchema = z.object({
  version: z.literal(1),
  patients: z.array(z.object({ id: z.string() }).passthrough()),
})

export interface LoadResult {
  data: PrototypeData
  warning?: string
}
export interface PrototypeRepository {
  load(): LoadResult
  save(data: PrototypeData): void
  reset(): PrototypeData
}

export const browserRepository: PrototypeRepository = {
  load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return { data: createSeedData() }
      let decoded: unknown
      try {
        decoded = JSON.parse(raw)
      } catch {
        return {
          data: createSeedData(),
          warning:
            'Saved demo data could not be read. Seeded fictional records were restored.',
        }
      }
      const parsed = envelopeSchema.safeParse(decoded)
      if (!parsed.success)
        return {
          data: createSeedData(),
          warning:
            'Saved demo data could not be read. Seeded fictional records were restored.',
        }
      return { data: parsed.data as unknown as PrototypeData }
    } catch {
      return {
        data: createSeedData(),
        warning:
          'Browser storage is unavailable. Changes may not survive a reload.',
      }
    }
  },
  save(data) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  },
  reset() {
    const data = createSeedData()
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return data
  },
}
