import { useState } from 'react'
import { EyeIcon, EyeOffIcon } from './AuthIcons'
import { passwordStrengthMessage } from '../../utils/validation'

/**
 * Reusable password input with show/hide toggle.
 * Optionally shows a strength indicator bar when showStrength is true.
 *
 * Props:
 *   id            — input element id (required)
 *   label         — visible label text (required)
 *   value         — controlled value (required)
 *   onChange      — change handler (required)
 *   onBlur        — blur handler (required)
 *   error         — field-level error message string
 *   errorId       — id for the error span (for aria-describedby)
 *   autoComplete  — input autocomplete attribute (default: current-password)
 *   placeholder   — input placeholder text
 *   showStrength  — whether to render the strength bar (default: false)
 */
function PasswordField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  errorId,
  autoComplete = 'current-password',
  placeholder = 'Enter your password',
  showStrength = false,
}) {
  const [visible, setVisible] = useState(false)

  /* Strength calculation — 0 weak, 1 fair, 2 strong */
  function getStrength(pw) {
    if (pw.length === 0) return -1
    let score = 0
    if (pw.length >= 8) score++
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
    if (/[0-9]/.test(pw)) score++
    return score // 0–3
  }

  const strength = showStrength ? getStrength(value) : -1
  const strengthHint = showStrength ? passwordStrengthMessage(value) : ''

  const strengthLevels = [
    { label: 'Weak',   cls: 'weak',   bars: 1 },
    { label: 'Fair',   cls: 'fair',   bars: 2 },
    { label: 'Strong', cls: 'strong', bars: 3 },
  ]
  const level = strength >= 1 ? strengthLevels[Math.min(strength - 1, 2)] : null

  return (
    <div className="login-field">
      <label htmlFor={id}>{label}</label>
      <div className="password-row">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={error ? 'input-error' : ''}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          placeholder={placeholder}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>

      {/* Strength bars */}
      {showStrength && value.length > 0 && (
        <div className="password-strength" aria-live="polite">
          <div className="strength-bars" aria-hidden="true">
            {[1, 2, 3].map((n) => {
              let cls = ''
              if (level && n <= level.bars) {
                cls = ` filled-${level.cls}`
              }
              return <div key={n} className={`strength-bar${cls}`} />
            })}
          </div>
          {level && (
            <span className={`strength-label ${level.cls}`}>{level.label}</span>
          )}
        </div>
      )}

      {/* Hint when password is typed but not yet strong */}
      {showStrength && strengthHint && (
        <span className="field-error" role="status">
          {strengthHint}
        </span>
      )}

      {/* Field error (e.g. confirm password mismatch) */}
      {error && (
        <span className="field-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default PasswordField
