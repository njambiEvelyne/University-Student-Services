import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROUTES } from '../../config/routes'

/**
 * Wraps a route that requires an authenticated session.
 * Unauthenticated visitors are redirected to the login page;
 * the original path is preserved in location state so the app
 * can return there after a successful sign-in or sign-up.
 *
 * The redirect goes to /login rather than /signup because the
 * user may already have an account — they can switch to sign-up
 * from the tab switcher on the login page.
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.login}
        state={{ from: location }}
        replace
      />
    )
  }

  return children
}

export default ProtectedRoute
