import PortalHeader from '../portal/PortalHeader'
import PortalSidebar from '../portal/PortalSidebar'
import PortalFooter from './PortalFooter'

function PortalShell({
  isSidebarOpen,
  setIsSidebarOpen,
  requestsCount,
  closeSidebar,
  children,
}) {
  return (
    <div className="app">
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
        <div className="portal-main">{children}</div>
      </div>
      <PortalFooter />
    </div>
  )
}

export default PortalShell