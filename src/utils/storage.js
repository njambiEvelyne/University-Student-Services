const PROFILE_STORAGE_KEY = 'ku_student_profile_v1'
const REQUESTS_STORAGE_KEY = 'ku_service_requests_v1'
const SESSION_STORAGE_KEY = 'ku_auth_session_v1'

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

export function loadAuthSession() {
  return readJson(SESSION_STORAGE_KEY, null)
}

export function saveAuthSession(session) {
  writeJson(SESSION_STORAGE_KEY, {
    identifier: session.identifier || '',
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
