import PortalHeader from './PortalHeader'
import PortalSidebar from './PortalSidebar'

/**
 * Combined navigation chrome kept for compatibility with older imports.
 * Prefer PortalShell, which places sidebar and main content in one layout row.
 */
function PortalNavigation({
  isSidebarOpen,
  setIsSidebarOpen,
  requestsCount,
  closeSidebar,
}) {
  return (
    <>
      <PortalHeader
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        requestsCount={requestsCount}
        closeSidebar={closeSidebar}
      />
      <PortalSidebar
        isSidebarOpen={isSidebarOpen}
        requestsCount={requestsCount}
        closeSidebar={closeSidebar}
      />
    </>
  )
}

export default PortalNavigation