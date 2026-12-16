import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import AuthProvider from './context/AuthProvider'

/**
 * Pre-seed a valid auth session and the demo account in localStorage so
 * ProtectedRoute lets the tests through without going via the login page.
 */
function seedSession() {
  // Seed the demo account so verifyLogin works in any test that calls it
  window.localStorage.setItem(
    'ku_registered_accounts_v1',
    JSON.stringify([{
      fullName: 'Demo Student',
      registrationNumber: 'IN13/00123/23',
      email: 'student@kisiiuniversity.ac.ke',
      password: 'Kisii@2026',
      createdAt: new Date().toISOString(),
    }]),
  )
  window.localStorage.setItem(
    'ku_auth_session_v1',
    JSON.stringify({
      identifier: 'IN13/00123/23',
      fullName: 'Demo Student',
      loginAt: new Date().toISOString(),
    }),
  )
}

function clearSession() {
  window.localStorage.removeItem('ku_auth_session_v1')
  window.localStorage.removeItem('ku_registered_accounts_v1')
}

describe('App navigation, profile pre-fill, and request history', () => {
  beforeEach(seedSession)
  afterEach(clearSession)

  it('renders dashboard and navigates via sidebar links', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Welcome to Kisii University' }),
    ).toBeInTheDocument()

    const sidebar = screen.getByRole('complementary', { name: 'Services sidebar' })
    await user.click(within(sidebar).getByRole('link', { name: 'ICT Support' }))

    expect(
      screen.getByRole('heading', { name: 'ICT Support Request' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: '← Back to Dashboard' }))
    expect(
      screen.getByRole('heading', { name: 'Our Services' }),
    ).toBeInTheDocument()
  })

  it('pre-fills registration number across services and records requests in history', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/registration']}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText('Full Name'), 'Brian Otieno')
    await user.type(screen.getByLabelText('Registration Number'), 'IN13/00456/24')
    await user.type(screen.getByLabelText('Email Address'), 'brian@kisii.ac.ke')
    await user.selectOptions(
      screen.getByLabelText('Programme'),
      'Software Engineering',
    )
    await user.selectOptions(screen.getByLabelText('Year of Study'), 'Year 3')
    await user.click(screen.getByRole('button', { name: 'Register Student' }))

    const sidebar = screen.getByRole('complementary', { name: 'Services sidebar' })
    await user.click(
      within(sidebar).getByRole('link', { name: 'Academic Documents' }),
    )

    expect(screen.getByLabelText('Registration Number')).toHaveValue(
      'IN13/00456/24',
    )

    await user.click(within(sidebar).getByRole('link', { name: /My Requests/i }))
    expect(
      screen.getByRole('heading', { name: 'My Service Requests' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineering — Year 3')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear History' }))
    expect(
      screen.getByText('No service requests recorded yet.'),
    ).toBeInTheDocument()
  })
})
