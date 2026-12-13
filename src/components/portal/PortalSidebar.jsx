import { NavLink } from 'react-router-dom'
import { PORTAL_NAV_ITEMS } from '../../config/navigation'
import { SERVICES } from '../../config/services'
import { CloseIcon, ServiceIcon } from '../common/ServiceIcons'

function PortalSidebar({ isSidebarOpen, requestsCount, closeSidebar }) {
  return (
    <>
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
            {PORTAL_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    isActive ? 'sidebar-item active' : 'sidebar-item'
                  }
                  onClick={closeSidebar}
                >
                  <span className="sidebar-item-icon">
                    <ServiceIcon type={item.icon} size={18} />
                  </span>
                  <span>{item.label}</span>
                  {item.showRequestCount && requestsCount > 0 && (
                    <span className="sidebar-count">{requestsCount}</span>
                  )}
                </NavLink>
              </li>
            ))}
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
    </>
  )
}

export default PortalSidebar