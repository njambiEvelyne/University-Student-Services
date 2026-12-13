import { Link, NavLink } from 'react-router-dom'
import { SERVICES } from '../../config/services'
import { CloseIcon, ServiceIcon } from '../ServiceIcons'

function PortalNavigation({
  isSidebarOpen,
  setIsSidebarOpen,
  requestsCount,
  closeSidebar,
}) {
  return (
    <>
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

          <Link to="/" className="brand" onClick={closeSidebar}>
            <span className="brand-icon">KU</span>
            <span>Kisii University</span>
          </Link>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={closeSidebar}
          >
            Home
          </NavLink>
          <NavLink
            to="/requests"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={closeSidebar}
          >
            My Requests{requestsCount > 0 ? ` (${requestsCount})` : ''}
          </NavLink>
        </nav>
      </header>

      <div className="portal-layout">
        {isSidebarOpen && (
          <div
            className="sidebar-backdrop"
            aria-hidden="true"
            onClick={closeSidebar}
          />
        )}

        <aside
          className={isSidebarOpen ? 'sidebar open' : 'sidebar'}
          aria-label="Services sidebar"
        >
          <div className="sidebar-mobile-header">
            <span>Portal Menu</span>
            <button
              type="button"
              className="sidebar-close-button"
              aria-label="Close sidebar"
              onClick={closeSidebar}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-heading">Portal</p>
            <ul className="sidebar-list">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive ? 'sidebar-item active' : 'sidebar-item'
                  }
                  onClick={closeSidebar}
                >
                  <span className="sidebar-item-icon">
                    <ServiceIcon type="dashboard" size={18} />
                  </span>
                  <span>Dashboard</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/requests"
                  className={({ isActive }) =>
                    isActive ? 'sidebar-item active' : 'sidebar-item'
                  }
                  onClick={closeSidebar}
                >
                  <span className="sidebar-item-icon">
                    <ServiceIcon type="requests" size={18} />
                  </span>
                  <span>My Requests</span>
                  {requestsCount > 0 && (
                    <span className="sidebar-count">{requestsCount}</span>
                  )}
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-heading">Student Services</p>
            <ul className="sidebar-list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <NavLink
                    to={service.path}
                    className={({ isActive }) =>
                      isActive ? 'sidebar-item active' : 'sidebar-item'
                    }
                    onClick={closeSidebar}
                  >
                    <span className="sidebar-item-icon">
                      <ServiceIcon type={service.id} size={18} />
                    </span>
                    <span>{service.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}

export default PortalNavigation
