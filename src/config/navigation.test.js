import { describe, expect, it } from 'vitest'
import { PORTAL_NAV_ITEMS, PRIMARY_HEADER_LINKS } from './navigation'
import { ROUTES } from './routes'

describe('navigation config', () => {
  it('links portal sidebar items to ROUTES', () => {
    expect(PORTAL_NAV_ITEMS.map((item) => item.path)).toEqual([
      ROUTES.home,
      ROUTES.requests,
    ])
  })

  it('exposes header shortcuts for home and requests', () => {
    expect(PRIMARY_HEADER_LINKS).toHaveLength(2)
    expect(PRIMARY_HEADER_LINKS[0].path).toBe(ROUTES.home)
    expect(PRIMARY_HEADER_LINKS[1].showRequestCount).toBe(true)
  })
})