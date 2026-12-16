import { Link, NavLink, useNavigate } from 'react-router-dom'
import { PRIMARY_HEADER_LINKS } from '../../config/navigation'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../context/AuthContext'

function LogoutIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

function PortalHeader({ isSidebarOpen, setIsSidebarOpen, requestsCount, closeSidebar }) {
  const { logout, session } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(ROUTES.login, { replace: true })
  }

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={isSidebarOpen ? 'Close services menu' : 'Open services menu'}
          aria-expanded={isSidebarOpen}
          onClick={() => setIsSidebarOpen((open) => !open)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <Link to={ROUTES.home} className="brand" onClick={closeSidebar}>
          <span className="brand-icon">KU</span>
          <span>Kisii University</span>
        </Link>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        {PRIMARY_HEADER_LINKS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.end}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={closeSidebar}
          >
            {item.showRequestCount && requestsCount > 0
              ? `${item.label} (${requestsCount})`
              : item.label}
          </NavLink>
        ))}

        {session && (
          <span className="nav-session-label" aria-hidden="true">
            {session.fullName
              ? session.fullName
              : session.identifier.length > 24
              ? `${session.identifier.slice(0, 24)}…`
              : session.identifier}
          </span>
        )}

        <button
          type="button"
          className="nav-logout-button"
          onClick={handleLogout}
          aria-label="Sign out of the portal"
        >
          <LogoutIcon />
          <span>Sign out</span>
        </button>
      </nav>
    </header>
  )
}

export default PortalHeader
