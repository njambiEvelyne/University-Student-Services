import PortalShell from './components/layout/PortalShell'
import { usePortalState } from './hooks/usePortalState'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  const {
    isSidebarOpen,
    setIsSidebarOpen,
    closeSidebar,
    studentProfile,
    requests,
    handleProfileUpdate,
    handleRecordRequest,
    handleClearRequests,
  } = usePortalState()

  return (
    <PortalShell
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
      requestsCount={requests.length}
      closeSidebar={closeSidebar}
    >
      <AppRoutes
        studentProfile={studentProfile}
        requests={requests}
        handleProfileUpdate={handleProfileUpdate}
        handleRecordRequest={handleRecordRequest}
        handleClearRequests={handleClearRequests}
      />
    </PortalShell>
  )
}

export default App