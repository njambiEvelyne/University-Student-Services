import { AuthContext } from './AuthContext'
import { useAuthState } from '../hooks/useAuthState'

/**
 * Wraps the app to supply auth state to every component via AuthContext.
 */
function AuthProvider({ children }) {
  const auth = useAuthState()

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
}

export default AuthProvider
