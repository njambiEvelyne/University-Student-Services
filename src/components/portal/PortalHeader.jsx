import { Link, NavLink } from 'react-router-dom'
import { PRIMARY_HEADER_LINKS } from '../../config/navigation'
import { ROUTES } from '../../config/routes'

function PortalHeader({ isSidebarOpen, setIsSidebarOpen, requestsCount, closeSidebar }) {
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
      </nav>
    </header>
  )
}

export default PortalHeader