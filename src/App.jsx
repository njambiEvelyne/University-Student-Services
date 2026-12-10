import { useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import StudentRegistration from './components/StudentRegistration'
import AppointmentBooking from './components/AppointmentBooking'
import DocumentRequest from './components/DocumentRequest'
import ICTSupport from './components/ICTSupport'
import ServiceFeedback from './components/ServiceFeedback'
import MyRequests from './components/MyRequests'
import Dashboard from './components/portal/Dashboard'
import { ServiceIcon } from './components/ServiceIcons'
import { SERVICES } from './config/services'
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
            My Requests{requests.length > 0 ? ` (${requests.length})` : ''}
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
              ✕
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
                  {requests.length > 0 && (
                    <span className="sidebar-count">{requests.length}</span>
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
