import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../context/AuthContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { verifyCredentials } from '../../utils/authCredentials'
import {
  isNonEmptyIdentifier,
  isValidPasswordLength,
  MIN_PASSWORD_LENGTH,
} from '../../utils/validation'

/* ---- Eye / No-eye SVG icons for password toggle ---- */
function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

/* ============================================================
   LoginPage
   ============================================================ */
function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useDocumentTitle('Sign in')

  /* After login, go back to where the user was trying to reach */
  const intendedPath = location.state?.from?.pathname || ROUTES.home

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState({ identifier: false, password: false })
  const [authError, setAuthError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const identifierRef = useRef(null)
  const alertRef = useRef(null)

  /* Redirect already-authenticated users straight to where they came from */
  useEffect(() => {
    if (isAuthenticated) {
      navigate(intendedPath, { replace: true })
    }
  }, [isAuthenticated, navigate, intendedPath])

  /* Shift focus to the alert when a credential error appears */
  useEffect(() => {
    if (authError && alertRef.current) {
      alertRef.current.focus()
    }
  }, [authError])

  /* Focus the identifier field on first mount */
  useEffect(() => {
    identifierRef.current?.focus()
  }, [])

  /* ---- Derived field errors (shown after field is touched) ---- */
  const identifierError =
    touched.identifier && !isNonEmptyIdentifier(identifier)
      ? 'Please enter your registration number or university email.'
      : ''

  const passwordError =
    touched.password && !isValidPasswordLength(password)
      ? `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
      : ''

  /* ---- Handlers ---- */
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  function handleIdentifierChange(e) {
    setIdentifier(e.target.value)
    if (authError) setAuthError('')
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value)
    if (authError) setAuthError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    /* Mark both fields as touched to surface any untouched errors */
    setTouched({ identifier: true, password: true })

    if (!isNonEmptyIdentifier(identifier) || !isValidPasswordLength(password)) {
      return
    }

    setIsSubmitting(true)
    setAuthError('')

    /* Small artificial delay so the button feedback is perceivable */
    await new Promise((resolve) => setTimeout(resolve, 400))

    if (verifyCredentials(identifier, password)) {
      login(identifier.trim())
      navigate(intendedPath, { replace: true })
    } else {
      setAuthError(
        'The registration number, email, or password you entered is incorrect. Please try again.',
      )
      setIsSubmitting(false)
    }
  }

  /* ---- Render ---- */
  return (
    <div className="login-page">
      {/* Top bar */}
      <header className="login-topbar">
        <span className="login-topbar-brand" aria-label="Kisii University Student Services Portal">
          <span className="login-topbar-icon" aria-hidden="true">KU</span>
          <span>Kisii University</span>
        </span>
      </header>

      {/* Centred card */}
      <main className="login-body" id="main-content">
        <div className="login-card">
          <div className="login-card-header">
            <h1>Sign in to your account</h1>
            <p>Student Services Portal &mdash; Kisii University</p>
          </div>

          <hr className="login-divider" aria-hidden="true" />

          {/* Credential error alert */}
          {authError && (
            <div
              className="login-alert"
              role="alert"
              aria-live="assertive"
              tabIndex={-1}
              ref={alertRef}
            >
              <span className="login-alert-icon">
                <AlertIcon />
              </span>
              <span>{authError}</span>
            </div>
          )}

          {/* Demo credentials hint */}
          <div className="login-hint" role="note" aria-label="Demo credentials for prototype">
            <p><strong>Prototype demo credentials</strong></p>
            <p>Reg number: <strong>IN13/00123/23</strong> &nbsp;or&nbsp; Email: <strong>student@kisiiuniversity.ac.ke</strong></p>
            <p>Password: <strong>Kisii@2026</strong></p>
          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Sign in form"
          >
            {/* Identifier */}
            <div className="login-field">
              <label htmlFor="login-identifier">
                Registration number or email
              </label>
              <input
                ref={identifierRef}
                id="login-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={handleIdentifierChange}
                onBlur={() => handleBlur('identifier')}
                className={identifierError ? 'input-error' : ''}
                aria-describedby={identifierError ? 'identifier-err' : undefined}
                aria-invalid={Boolean(identifierError)}
                placeholder="e.g. IN13/00123/23 or your email"
                spellCheck={false}
              />
              {identifierError && (
                <span className="field-error" id="identifier-err" role="alert">
                  {identifierError}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <div className="password-row">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={handlePasswordChange}
                  onBlur={() => handleBlur('password')}
                  className={passwordError ? 'input-error' : ''}
                  aria-describedby={passwordError ? 'password-err' : undefined}
                  aria-invalid={Boolean(passwordError)}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={0}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {passwordError && (
                <span className="field-error" id="password-err" role="alert">
                  {passwordError}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <footer className="login-card-footer">
            <p>Having trouble? Contact the ICT Help Desk.</p>
          </footer>
        </div>
      </main>

      {/* Page footer */}
      <footer className="login-footer">
        <p>&copy; 2026 Kisii University &mdash; Student Services Portal</p>
      </footer>
    </div>
  )
}

export default LoginPage
