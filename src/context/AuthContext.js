import { createContext, useContext } from 'react'

/**
 * AuthContext holds the authenticated session and login/logout actions.
 *
 * Shape:
 *   {
 *     session: { identifier: string, loginAt: string } | null,
 *     isAuthenticated: boolean,
 *     login: (identifier: string) => void,
 *     logout: () => void,
 *   }
 */
export const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return ctx
}
