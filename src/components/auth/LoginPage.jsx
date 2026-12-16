import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../context/AuthContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { verifyLogin } from '../../utils/storage'
import {
  isNonEmptyIdentifier,
  isValidPasswordLength,
  MIN_PASSWORD_LENGTH,
} from '../../utils/validation'
import { AlertIcon } from './AuthIcons'
import AuthShell from './AuthShell'
import PasswordField from './PasswordField'

function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useDocumentTitle('Sign in')

  const intendedPath = location.state?.from?.pathname || ROUTES.home

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ identifier: false, password: false })
  const [authError, setAuthError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const identifierRef = useRef(null)
  const alertRef = useRef(null)

  useEffect(() => {
    if (isAuthenticated) navigate(intendedPath, { replace: true })
  }, [isAuthenticated, navigate, intendedPath])

  useEffect(() => {
    if (authError && alertRef.current) alertRef.current.focus()
  }, [authError])

  useEffect(() => {
    identifierRef.current?.focus()
  }, [])

  const identifierError =
    touched.identifier && !isNonEmptyIdentifier(identifier)
      ? 'Please enter your registration number or university email.'
      : ''

  const passwordError =
    touched.password && !isValidPasswordLength(password)
      ? `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
      : ''

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  function handleIdentifierChange(e) {
    setIdentifier(e.target.value)
    if (authError) setAuthError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setTouched({ identifier: true, password: true })
    if (!isNonEmptyIdentifier(identifier) || !isValidPasswordLength(password)) return

    setIsSubmitting(true)
    setAuthError('')
    await new Promise((r) => setTimeout(r, 400))

    const account = verifyLogin(identifier, password)
    if (account) {
      login(account.registrationNumber, account.fullName)
      navigate(intendedPath, { replace: true })
    } else {
      setAuthError(
        'The registration number, email, or password you entered is incorrect. Please try again.',
      )
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell>
      {/* Tab switcher */}
      <div className="auth-tabs" role="tablist" aria-label="Authentication options">
        <span
          className="auth-tab active"
          role="tab"
          aria-selected={true}
          aria-current="page"
          tabIndex={0}
        >
          Sign in
        </span>
        <Link
          to={ROUTES.signup}
          className="auth-tab"
          role="tab"
          aria-selected={false}
          tabIndex={0}
        >
          Create account
        </Link>
      </div>

      <div className="login-card-header">
        <h1>Sign in to your account</h1>
        <p>Student Services Portal &mdash; Kisii University</p>
      </div>

      <hr className="login-divider" aria-hidden="true" />

      {authError && (
        <div
          className="login-alert"
          role="alert"
          aria-live="assertive"
          tabIndex={-1}
          ref={alertRef}
        >
          <span className="login-alert-icon"><AlertIcon /></span>
          <span>{authError}</span>
        </div>
      )}

      {/* Info note when arriving from a protected route */}
      {location.state?.from && !authError && (
        <div className="login-hint" role="note">
          <p>Sign in to continue. New student? <Link to={ROUTES.signup} className="auth-link">Create an account</Link> first.</p>
        </div>
      )}

      {/* Demo credentials hint */}
      <div className="login-hint" role="note" aria-label="Demo credentials for prototype">
        <p><strong>Prototype demo credentials</strong></p>
        <p>Reg: <strong>IN13/00123/23</strong> &nbsp;or&nbsp; Email: <strong>student@kisiiuniversity.ac.ke</strong></p>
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
          <label htmlFor="login-identifier">Registration number or email</label>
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
        <PasswordField
          id="login-password"
          label="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); if (authError) setAuthError('') }}
          onBlur={() => handleBlur('password')}
          error={passwordError}
          errorId="password-err"
          autoComplete="current-password"
          placeholder="Enter your password"
        />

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
        <p>
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.signup} className="auth-link">
            Create one now
          </Link>
        </p>
        <p style={{ marginTop: '8px' }}>Having trouble? Contact the ICT Help Desk.</p>
      </footer>    </AuthShell>
  )
}

export default LoginPage
