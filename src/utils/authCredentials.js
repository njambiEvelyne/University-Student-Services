/**
 * Prototype credentials for the client-side demo.
 * Replace with a real API call when the university auth endpoint is ready.
 *
 * Accepted identifiers: registration number OR university email.
 * Password must match DEMO_PASSWORD exactly.
 */

export const DEMO_REGISTRATION_NUMBER = 'IN13/00123/23'
export const DEMO_EMAIL = 'student@kisiiuniversity.ac.ke'
export const DEMO_PASSWORD = 'Kisii@2026'

/**
 * Returns true if the identifier matches either the demo registration
 * number (case-insensitive) or the demo email (case-insensitive).
 */
export function isValidDemoIdentifier(identifier) {
  const normalised = identifier.trim().toUpperCase()
  return (
    normalised === DEMO_REGISTRATION_NUMBER.toUpperCase() ||
    normalised === DEMO_EMAIL.toUpperCase()
  )
}

/**
 * Returns true if the password matches the demo password exactly.
 */
export function isValidDemoPassword(password) {
  return password === DEMO_PASSWORD
}

/**
 * Verifies the full credential pair.
 * Returns `true` when both identifier and password are correct.
 */
export function verifyCredentials(identifier, password) {
  return isValidDemoIdentifier(identifier) && isValidDemoPassword(password)
}
