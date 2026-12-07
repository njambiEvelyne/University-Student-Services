
import { useState } from 'react'
import StudentRegistration from './components/StudentRegistration'
import AppointmentBooking from './components/AppointmentBooking'
import DocumentRequest from './components/DocumentRequest'
import ICTSupport from './components/ICTSupport'
import ServiceFeedback from './components/ServiceFeedback'
import './App.css'

const services = [
  {
    id: 'registration',
    title: 'Student Registration',
    description: 'Register your student details and programme information.',
    icon: '🎓',
  },
  {
    id: 'appointment',
    title: 'Appointment Booking',
    description: 'Schedule appointments with university departments.',
    icon: '📅',
  },
  {
    id: 'documents',
    title: 'Academic Documents',
    description: 'Request transcripts and other academic documents.',
    icon: '📄',
  },
  {
    id: 'ict',
    title: 'ICT Support',
    description: 'Report technical problems and get assistance.',
    icon: '💻',
  },
  {
    id: 'feedback',
    title: 'Service Feedback',
    description: 'Rate university services and share your experience.',
    icon: '💬',
  },
]

function App() {
  const [activeService, setActiveService] = useState('dashboard')

  const renderService = () => {
    switch (activeService) {
      case 'registration':
        return <StudentRegistration />
      case 'appointment':
        return <AppointmentBooking />
      case 'documents':
        return <DocumentRequest />
      case 'ict':
        return <ICTSupport />
      case 'feedback':
        return <ServiceFeedback />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">KU</span>
          <span>Kisii University</span>
        </div>

        <nav>
          <button
            className={activeService === 'dashboard' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActiveService('dashboard')}
          >
            Home
          </button>
        </nav>
      </header>

      {activeService === 'dashboard' ? (
        <main className="dashboard">
          <section className="welcome-section">
            <p className="eyebrow">STUDENT SERVICES PORTAL</p>
            <h1>Welcome to Kisii University</h1>
            <p>
              Access university services conveniently from one place.
              Select a service below to get started.
            </p>
          </section>

          <section className="services-section">
            <div className="section-heading">
              <h2>Our Services</h2>
              <p>Choose the service you would like to access.</p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <button
                  key={service.id}
                  className="service-card"
                  onClick={() => setActiveService(service.id)}
                >
                  <span className="service-icon">{service.icon}</span>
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
