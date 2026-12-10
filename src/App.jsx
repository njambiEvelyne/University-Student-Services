import { useState } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import StudentRegistration from './components/StudentRegistration'
import AppointmentBooking from './components/AppointmentBooking'
import DocumentRequest from './components/DocumentRequest'
import ICTSupport from './components/ICTSupport'
import ServiceFeedback from './components/ServiceFeedback'
import MyRequests from './components/MyRequests'
import Dashboard from './components/portal/Dashboard'
import PortalNavigation from './components/portal/PortalNavigation'
import {
  loadRequests,
  loadStudentProfile,
  saveRequests,
  saveStudentProfile,
} from './utils/storage'
import './App.css'

function FormPage({ children }) {
  return (
    <main className="form-page">
      <Link to="/" className="back-button">
        ← Back to Dashboard
      </Link>
      {children}
    </main>
  )
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [studentProfile, setStudentProfile] = useState(() => loadStudentProfile())
  const [requests, setRequests] = useState(() => loadRequests())

  const closeSidebar = () => setIsSidebarOpen(false)

  const handleProfileUpdate = (profile) => {
    setStudentProfile(profile)
    saveStudentProfile(profile)
  }

  const handleRecordRequest = (entry) => {
    const newRecord = {
      ...entry,
      id: `${entry.type}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }

    setRequests((prev) => {
      const updated = [newRecord, ...prev]
      saveRequests(updated)
      return updated
    })
  }

  const handleClearRequests = () => {
    setRequests([])
    saveRequests([])
  }

  return (
    <div className="app">
      <PortalNavigation
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        requestsCount={requests.length}
        closeSidebar={closeSidebar}
      />
      <div className="portal-layout">
        <div className="portal-main">
          <Routes>
            <Route
              path="/"
              element={<Dashboard studentProfile={studentProfile} />}
            />
            <Route
              path="/registration"
              element={
                <FormPage>
                  <StudentRegistration
                    studentProfile={studentProfile}
                    onProfileUpdate={handleProfileUpdate}
                    onRecordRequest={handleRecordRequest}
                  />
                </FormPage>
              }
            />
            <Route
              path="/appointments"
              element={
                <FormPage>
                  <AppointmentBooking
                    studentProfile={studentProfile}
                    existingRequests={requests}
                    onRecordRequest={handleRecordRequest}
                  />
                </FormPage>
              }
            />
            <Route
              path="/documents"
              element={
                <FormPage>
                  <DocumentRequest
                    studentProfile={studentProfile}
                    onRecordRequest={handleRecordRequest}
                  />
                </FormPage>
              }
            />
            <Route
              path="/ict-support"
              element={
                <FormPage>
                  <ICTSupport
                    studentProfile={studentProfile}
                    onRecordRequest={handleRecordRequest}
                  />
                </FormPage>
              }
            />
            <Route
              path="/feedback"
              element={
                <FormPage>
                  <ServiceFeedback onRecordRequest={handleRecordRequest} />
                </FormPage>
              }
            />
            <Route
              path="/requests"
              element={
                <FormPage>
                  <MyRequests
                    requests={requests}
                    onClearRequests={handleClearRequests}
                  />
                </FormPage>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Kisii University | Student Services Portal</p>
      </footer>
    </div>
  )
}

export default App
