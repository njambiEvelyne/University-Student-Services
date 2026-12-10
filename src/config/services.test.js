import { describe, expect, it } from 'vitest'
import { SERVICES } from './services'

describe('service catalogue', () => {
  it('provides unique service identifiers and routes', () => {
    expect(new Set(SERVICES.map((service) => service.id)).size).toBe(
      SERVICES.length,
    )
    expect(new Set(SERVICES.map((service) => service.path)).size).toBe(
      SERVICES.length,
    )
  })

  it('provides a title, description, and route for each service', () => {
    for (const service of SERVICES) {
      expect(service.title).toBeTruthy()
      expect(service.description).toBeTruthy()
      expect(service.path).toMatch(/^\//)
    }
  })
})
