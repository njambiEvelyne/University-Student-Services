import { useState } from 'react'
import StudentRegistration from './components/StudentRegistration'
import AppointmentBooking from './components/AppointmentBooking'
import DocumentRequest from './components/DocumentRequest'
import ICTSupport from './components/ICTSupport'
import ServiceFeedback from './components/ServiceFeedback'
import MyRequests from './components/MyRequests'
import { ServiceIcon } from './components/ServiceIcons'
import {
  loadRequests,
  loadStudentProfile,
  saveRequests,
  saveStudentProfile,
} from './utils/storage'
import './App.css'

const services = [
  {
    id: 'registration',
    title: 'Student Registration',
    description: 'Register your student details and programme information.',
  },
  {
    id: 'appointment',
    title: 'Appointment Booking',
    description: 'Schedule appointments with university departments.',
  },
  {
    id: 'documents',
    title: 'Academic Documents',
    description: 'Request transcripts and other academic documents.',
  },
  {
    id: 'ict',
    title: 'ICT Support',
    description: 'Report technical problems and get assistance.',
  },
  {
    id: 'feedback',
    title: 'Service Feedback',
    description: 'Rate university services and share your experience.',
  },
]

function App() {
  const [activeService, setActiveService] = useState('dashboard')
  const [studentProfile, setStudentProfile] = useState(() => loadStudentProfile())
  const [requests, setRequests] = useState(() => loadRequests())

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

  const renderService = () => {
    switch (activeService) {
      case 'registration':
        return (
          <StudentRegistration
            studentProfile={studentProfile}
            onProfileUpdate={handleProfileUpdate}
            onRecordRequest={handleRecordRequest}
          />
        )
      case 'appointment':
        return (
          <AppointmentBooking
            studentProfile={studentProfile}
            onRecordRequest={handleRecordRequest}
          />
        )
      case 'documents':
        return (
          <DocumentRequest
            studentProfile={studentProfile}
            onRecordRequest={handleRecordRequest}
          />
        )
      case 'ict':
        return (
          <ICTSupport
            studentProfile={studentProfile}
            onRecordRequest={handleRecordRequest}
          />
        )
      case 'feedback':
        return <ServiceFeedback onRecordRequest={handleRecordRequest} />
      case 'requests':
        return (
          <MyRequests
            requests={requests}
            onClearRequests={handleClearRequests}
            onNavigateService={setActiveService}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <button
          type="button"
          className="brand"
          onClick={() => setActiveService('dashboard')}
        >
          <span className="brand-icon">KU</span>
          <span>Kisii University</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className={activeService === 'dashboard' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveService('dashboard')}
          >
            Home
          </button>
          <button
            type="button"
            className={activeService === 'requests' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveService('requests')}
          >
            My Requests{requests.length > 0 ? ` (${requests.length})` : ''}
          </button>
        </nav>
      </header>

      {activeService === 'dashboard' ? (
        <main className="dashboard">
          <section className="welcome-section">
            <p className="eyebrow">STUDENT SERVICES PORTAL</p>
            <h1>Welcome to Kisii University</h1>
            <p className="welcome-copy">
              Access university services conveniently from one place.
              Select a service below to get started.
            </p>
            {studentProfile.registrationNumber && (
              <p className="active-profile-note">
                Active student: <strong>{studentProfile.fullName}</strong> ({studentProfile.registrationNumber})
              </p>
            )}
          </section>

          <section className="services-section">
            <div className="section-heading">
              <h2>Our Services</h2>
              <p>Choose the service you would like to access.</p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  className="service-card"
                  onClick={() => setActiveService(service.id)}
                >
                  <span className="service-icon-box">
                    <ServiceIcon type={service.id} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="card-link">Access Service →</span>
                </button>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <main className="form-page">
          <button
            type="button"
            className="back-button"
            onClick={() => setActiveService('dashboard')}
          >
            ← Back to Dashboard
          </button>
          {renderService()}
        </main>
      )}

      <footer className="footer">
        <p>© 2026 Kisii University | Student Services Portal</p>
      </footer>
    </div>
  )
}

export default App
