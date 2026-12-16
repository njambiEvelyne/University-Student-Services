import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../context/AuthContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import {
  accountExists,
  registerAccount,
} from '../../utils/storage'
import {
  isStrongPassword,
  isValidEmail,
  isValidFullName,
  isValidRegistrationNumber,
  passwordsMatch,
} from '../../utils/validation'
import { AlertIcon, CheckCircleIcon } from './AuthIcons'
import AuthShell from './AuthShell'
import PasswordField from './PasswordField'

function SignupPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()

  useDocumentTitle('Create account')

  /* Redirect if already logged in */
  useEffect(() => {
    if (isAuthenticated) navigate(ROUTES.home, { replace: true })
  }, [isAuthenticated, navigate])

  const [form, setForm] = useState({
    fullName: '',
    registrationNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [touched, setTouched] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const fullNameRef = useRef(null)
  const alertRef = useRef(null)

  /* Focus the first field on mount */
  useEffect(() => {
    fullNameRef.current?.focus()
  }, [])

  /* Focus the alert when it appears */
  useEffect(() => {
    if (submitError && alertRef.current) alertRef.current.focus()
  }, [submitError])

  /* ---- Field-level errors ---- */
  const errors = {
    fullName:
      touched.fullName && !isValidFullName(form.fullName)
        ? 'Enter your first and last name.'
        : '',
    registrationNumber:
      touched.registrationNumber && !isValidRegistrationNumber(form.registrationNumber)
        ? 'Enter a valid registration number, e.g. IN13/00123/23.'
        : '',
    email:
      touched.email && !isValidEmail(form.email)
        ? 'Enter a valid university email address.'
        : '',
    password:
      touched.password && !isStrongPassword(form.password)
        ? '' // shown by PasswordField strength bar
        : '',
    confirmPassword:
      touched.confirmPassword && !passwordsMatch(form.password, form.confirmPassword)
        ? 'Passwords do not match.'
        : '',
  }

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (submitError) setSubmitError('')
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  function allValid() {
    return (
      isValidFullName(form.fullName) &&
      isValidRegistrationNumber(form.registrationNumber) &&
      isValidEmail(form.email) &&
      isStrongPassword(form.password) &&
      passwordsMatch(form.password, form.confirmPassword)
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setTouched({
      fullName: true,
      registrationNumber: true,
      email: true,
      password: true,
      confirmPassword: true,
    })

    if (!allValid()) return

    setIsSubmitting(true)
    setSubmitError('')

    await new Promise((r) => setTimeout(r, 400))

    if (accountExists(form.registrationNumber, form.email)) {
      setSubmitError(
        'An account with this registration number or email already exists. Use the Sign in tab to log in.',
      )
      setIsSubmitting(false)
      return
    }

    const account = registerAccount({
      fullName: form.fullName,
      registrationNumber: form.registrationNumber,
      email: form.email,
      password: form.password,
    })

    setSuccess(true)

    /* Auto-login and redirect after a short pause so the success message is seen */
    await new Promise((r) => setTimeout(r, 1200))
    login(account.registrationNumber, account.fullName)
    navigate(ROUTES.home, { replace: true })
  }

  /* ---- Render ---- */
  return (
    <AuthShell cardClass="signup-card">
      {/* Tab switcher */}
      <div className="auth-tabs" role="tablist" aria-label="Authentication options">
        <Link
          to={ROUTES.login}
          className="auth-tab"
          role="tab"
          aria-selected={false}
          tabIndex={0}
        >
          Sign in
        </Link>
        <span
          className="auth-tab active"
          role="tab"
          aria-selected={true}
          aria-current="page"
          tabIndex={0}
        >
          Create account
        </span>
      </div>

      <div className="login-card-header">
        <h1>Create your account</h1>
        <p>Student Services Portal &mdash; Kisii University</p>
      </div>

      <hr className="login-divider" aria-hidden="true" />

      {/* Success message */}
      {success && (
        <div className="login-alert success" role="status" aria-live="polite">
          <span className="login-alert-icon"><CheckCircleIcon /></span>
          <span>Account created! Signing you in&hellip;</span>
        </div>
      )}

      {/* Error banner */}
      {submitError && !success && (
        <div
          className="login-alert"
          role="alert"
          aria-live="assertive"
          tabIndex={-1}
          ref={alertRef}
        >
          <span className="login-alert-icon"><AlertIcon /></span>
          <span>{submitError}</span>
        </div>
      )}

      <form
        className="login-form"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Create account form"
      >
        {/* Full name */}
        <div className="login-field">
          <label htmlFor="signup-fullname">Full name</label>
          <input
            ref={fullNameRef}
            id="signup-fullname"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            onBlur={() => handleBlur('fullName')}
            className={errors.fullName ? 'input-error' : ''}
            aria-describedby={errors.fullName ? 'fullname-err' : undefined}
            aria-invalid={Boolean(errors.fullName)}
            placeholder="e.g. Jane Akinyi Otieno"
          />
          {errors.fullName && (
            <span className="field-error" id="fullname-err" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        {/* Registration number */}
        <div className="login-field">
          <label htmlFor="signup-regnumber">Registration number</label>
          <input
            id="signup-regnumber"
            type="text"
            autoComplete="off"
            inputMode="text"
            value={form.registrationNumber}
            onChange={handleChange('registrationNumber')}
            onBlur={() => handleBlur('registrationNumber')}
            className={errors.registrationNumber ? 'input-error' : ''}
            aria-describedby={errors.registrationNumber ? 'regnumber-err' : undefined}
            aria-invalid={Boolean(errors.registrationNumber)}
            placeholder="e.g. IN13/00123/23"
            spellCheck={false}
          />
          {errors.registrationNumber && (
            <span className="field-error" id="regnumber-err" role="alert">
              {errors.registrationNumber}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="login-field">
          <label htmlFor="signup-email">University email</label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange('email')}
            onBlur={() => handleBlur('email')}
            className={errors.email ? 'input-error' : ''}
            aria-describedby={errors.email ? 'email-err' : undefined}
            aria-invalid={Boolean(errors.email)}
            placeholder="e.g. jane.otieno@kisiiuniversity.ac.ke"
          />
          {errors.email && (
            <span className="field-error" id="email-err" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Password with strength meter */}
        <PasswordField
          id="signup-password"
          label="Password"
          value={form.password}
          onChange={handleChange('password')}
          onBlur={() => handleBlur('password')}
          error={errors.password}
          errorId="password-err"
          autoComplete="new-password"
          placeholder="Choose a strong password"
          showStrength
        />

        {/* Confirm password */}
        <PasswordField
          id="signup-confirm"
          label="Confirm password"
          value={form.confirmPassword}
          onChange={handleChange('confirmPassword')}
          onBlur={() => handleBlur('confirmPassword')}
          error={errors.confirmPassword}
          errorId="confirm-err"
          autoComplete="new-password"
          placeholder="Re-enter your password"
        />

        <button
          type="submit"
          className="login-submit"
          disabled={isSubmitting || success}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>

        <p className="signup-terms">
          By creating an account you agree to use this portal in accordance
          with Kisii University student policies.
        </p>
      </form>

      <footer className="login-card-footer">
        <p>
          Already have an account?{' '}
          <Link to={ROUTES.login} className="auth-link">
            Sign in
          </Link>
        </p>
      </footer>
    </AuthShell>
  )
}

export default SignupPage
