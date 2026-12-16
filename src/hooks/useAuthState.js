import { useState } from 'react'
import {
  clearAuthSession,
  loadAuthSession,
  saveAuthSession,
} from '../utils/storage'

/**
 * Manages the client-side auth session that is persisted in localStorage.
 * Returns the same shape that AuthContext expects.
 */
export function useAuthState() {
  const [session, setSession] = useState(() => loadAuthSession())

  const login = (identifier, fullName = '') => {
    const newSession = {
      identifier,
      fullName,
      loginAt: new Date().toISOString(),
    }
    saveAuthSession(newSession)
    setSession(newSession)
  }

  const logout = () => {
    clearAuthSession()
    setSession(null)
  }

  return {
    session,
    isAuthenticated: session !== null,
    login,
    logout,
  }
}
