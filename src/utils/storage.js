const PROFILE_STORAGE_KEY = 'ku_student_profile_v1'
const REQUESTS_STORAGE_KEY = 'ku_service_requests_v1'
const SESSION_STORAGE_KEY = 'ku_auth_session_v1'
const ACCOUNTS_STORAGE_KEY = 'ku_registered_accounts_v1'

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadStudentProfile() {
  return readJson(PROFILE_STORAGE_KEY, {
    fullName: '',
    registrationNumber: '',
    email: '',
  })
}

export function saveStudentProfile(profile) {
  writeJson(PROFILE_STORAGE_KEY, {
    fullName: profile.fullName || '',
    registrationNumber: profile.registrationNumber || '',
    email: profile.email || '',
  })
}

export function loadRequests() {
  const items = readJson(REQUESTS_STORAGE_KEY, [])
  return Array.isArray(items) ? items : []
}

export function saveRequests(items) {
  writeJson(REQUESTS_STORAGE_KEY, items)
}

export function loadAuthSession() {  return readJson(SESSION_STORAGE_KEY, null)
}

export function saveAuthSession(session) {
  writeJson(SESSION_STORAGE_KEY, {
    identifier: session.identifier || '',
    fullName: session.fullName || '',
    loginAt: session.loginAt || new Date().toISOString(),
  })
}

export function clearAuthSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch {
    // Ignore
  }
}

/**
 * Registered accounts — stored as an array of account objects.
 * Shape: [{ fullName, registrationNumber, email, passwordHash, createdAt }]
 *
 * NOTE: Passwords are stored as plain text for this client-side prototype.
 * Replace with proper hashing + a backend when connecting a real API.
 */
export function loadAccounts() {
  const items = readJson(ACCOUNTS_STORAGE_KEY, [])
  return Array.isArray(items) ? items : []
}

export function saveAccounts(accounts) {
  writeJson(ACCOUNTS_STORAGE_KEY, accounts)
}

export function findAccountByIdentifier(identifier) {
  const normalised = identifier.trim().toUpperCase()
  return (
    loadAccounts().find(
      (a) =>
        a.registrationNumber.toUpperCase() === normalised ||
        a.email.toUpperCase() === normalised,
    ) || null
  )
}

export function registerAccount(account) {
  const accounts = loadAccounts()
  const newAccount = {
    fullName: account.fullName.trim(),
    registrationNumber: account.registrationNumber.trim().toUpperCase(),
    email: account.email.trim().toLowerCase(),
    password: account.password,
    createdAt: new Date().toISOString(),
  }
  accounts.push(newAccount)
  saveAccounts(accounts)
  return newAccount
}

export function accountExists(registrationNumber, email) {
  const accounts = loadAccounts()
  const normReg = registrationNumber.trim().toUpperCase()
  const normEmail = email.trim().toLowerCase()
  return accounts.some(
    (a) =>
      a.registrationNumber === normReg ||
      a.email === normEmail,
  )
}

/**
 * Verifies a login attempt against registered accounts.
 * Returns the matched account object on success, or null on failure.
 */
export function verifyLogin(identifier, password) {
  const account = findAccountByIdentifier(identifier)
  if (!account) return null
  if (account.password !== password) return null
  return account
}

export function formatSubmittedAt(isoDate) {
  try {
    return new Date(isoDate).toLocaleString('en-KE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return isoDate
  }
}

/**
 * Returns the total number of registered accounts.
 * Useful for showing "X students registered" in admin views.
 */
export function getAccountCount() {
  return loadAccounts().length
}
