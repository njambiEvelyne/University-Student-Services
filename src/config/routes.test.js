import { describe, expect, it } from 'vitest'
import { ROUTES } from './routes'

describe('ROUTES', () => {
  it('defines stable paths for all portal views', () => {
    expect(ROUTES.home).toBe('/')
    expect(ROUTES.registration).toBe('/registration')
    expect(ROUTES.appointments).toBe('/appointments')
    expect(ROUTES.documents).toBe('/documents')
    expect(ROUTES.ictSupport).toBe('/ict-support')
    expect(ROUTES.feedback).toBe('/feedback')
    expect(ROUTES.requests).toBe('/requests')
  })

  it('defines auth routes for login and signup', () => {
    expect(ROUTES.login).toBe('/login')
    expect(ROUTES.signup).toBe('/signup')
  })
})
