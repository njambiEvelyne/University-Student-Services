import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PUBLIC_ROUTE_PATHS } from '../../config/routes'
import PortalHeader from '../portal/PortalHeader'
import PortalSidebar from '../portal/PortalSidebar'
import PortalFooter from './PortalFooter'
import SkipToContent from './SkipToContent'

function PortalShell({
  isSidebarOpen,
  setIsSidebarOpen,
  requestsCount,
  closeSidebar,
  children,
}) {
  const location = useLocation()
  const PUBLIC_ROUTES = PUBLIC_ROUTE_PATHS
  const isPublicPage = PUBLIC_ROUTES.includes(location.pathname)

  useEffect(() => {
    if (!isSidebarOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeSidebar()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isSidebarOpen, closeSidebar])

  /* Public pages (login, signup) render their own standalone layout */
  if (isPublicPage) {
    return <>{children}</>
  }

  return (
    <div className="app">
      <SkipToContent />
      <PortalHeader
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        requestsCount={requestsCount}
        closeSidebar={closeSidebar}
      />
      <div className="portal-layout">
        <PortalSidebar
          isSidebarOpen={isSidebarOpen}
          requestsCount={requestsCount}
          closeSidebar={closeSidebar}
        />
        <div className="portal-main" id="main-content">
          {children}
        </div>
      </div>
      <PortalFooter />
    </div>
  )
}

export default PortalShell
