export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MIN_PASSWORD_LENGTH = 6

/**
 * Minimum password length for new account creation.
 * Stronger than MIN_PASSWORD_LENGTH which is used only for
 * the login form's basic non-empty check.
 */
export const PASSWORD_SIGNUP_MIN = 8

// Supports standard Kenyan university formats e.g. IN13/00123/23 or CS/0045/2024
export const REGISTRATION_NUMBER_REGEX =
  /^[A-Z0-9]{2,10}(?:[/-][A-Z0-9]{2,8}){1,3}$/

export const OFFICE_HOURS_START = '08:00'
export const OFFICE_HOURS_END = '17:00'

export function normalizeRegistrationNumber(value) {
  return value.trim().toUpperCase()
}

export function isValidRegistrationNumber(value) {
  return REGISTRATION_NUMBER_REGEX.test(normalizeRegistrationNumber(value))
}

export function isValidEmail(value) {
  return EMAIL_REGEX.test(value.trim())
}

export function isWeekday(dateString) {
  if (!dateString) return false
  const parsed = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return false
  const day = parsed.getDay()
  return day !== 0 && day !== 6
}

export function isWithinOfficeHours(timeString) {
  return timeString >= OFFICE_HOURS_START && timeString <= OFFICE_HOURS_END
}

export function getCurrentTimeHHMM() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

/**
 * Checks that an identifier is non-empty after trimming.
 * Accepts both registration numbers and email addresses — the
 * actual credential check is handled by authCredentials.js.
 */
export function isNonEmptyIdentifier(value) {
  return value.trim().length > 0
}

/**
 * Returns true when a password meets the minimum length requirement.
 */
export function isValidPasswordLength(value) {
  return value.length >= MIN_PASSWORD_LENGTH
}

export const PASSWORD_MIN_LENGTH = 8

/**
 * Password must be at least 8 characters and contain at least
 * one uppercase letter, one lowercase letter, and one digit.
 */
export function isStrongPassword(value) {
  if (value.length < PASSWORD_MIN_LENGTH) return false
  if (!/[A-Z]/.test(value)) return false
  if (!/[a-z]/.test(value)) return false
  if (!/[0-9]/.test(value)) return false
  return true
}

export function passwordStrengthMessage(value) {
  if (value.length === 0) return ''
  if (value.length < PASSWORD_MIN_LENGTH)
    return `At least ${PASSWORD_MIN_LENGTH} characters required.`
  if (!/[A-Z]/.test(value)) return 'Add at least one uppercase letter.'
  if (!/[a-z]/.test(value)) return 'Add at least one lowercase letter.'
  if (!/[0-9]/.test(value)) return 'Add at least one number.'
  return ''
}

/**
 * Returns true when both password fields match exactly.
 */
export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword
}

/**
 * Returns true when a full name has at least two words.
 */
export function isValidFullName(value) {
  return value.trim().split(/\s+/).length >= 2
}
