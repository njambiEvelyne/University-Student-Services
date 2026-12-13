import { Link } from 'react-router-dom'
import { SERVICES } from '../../config/services'
import { ServiceIcon } from '../common/ServiceIcons'

function Dashboard({ studentProfile }) {
  return (
    <main className="dashboard">
      <section className="welcome-section">
        <p className="eyebrow">STUDENT SERVICES PORTAL</p>
        <h1>Welcome to Kisii University</h1>
        <p className="welcome-copy">
          Access university services conveniently from one place.
          Select a service from the sidebar or below to get started.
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
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              to={service.path}
              className="service-card"
            >
              <span className="service-icon-box">
                <ServiceIcon type={service.id} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-link">Access Service →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Dashboard
