export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MIN_PASSWORD_LENGTH = 6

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
