import { SERVICES } from '../../config/services'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import ServiceCard from './ServiceCard'

function Dashboard({ studentProfile }) {
  useDocumentTitle('Dashboard')
  const hasProfile = Boolean(studentProfile?.registrationNumber)

  return (
    <main className="dashboard">
      <section className="welcome-section">
        <p className="eyebrow">STUDENT SERVICES PORTAL</p>
        <h1>Welcome to Kisii University</h1>
        <p className="welcome-copy">
          Access university services conveniently from one place.
          Select a service from the sidebar or below to get started.
        </p>
        {hasProfile ? (
          <p className="active-profile-note">
            Active student: <strong>{studentProfile.fullName}</strong> (
            {studentProfile.registrationNumber})
          </p>
        ) : (
          <p className="active-profile-note">
            Tip: complete Student Registration first so other forms can pre-fill
            your details.
          </p>
        )}
      </section>

      <section className="services-section" aria-labelledby="services-heading">
        <div className="section-heading">
          <h2 id="services-heading">Our Services</h2>
          <p>Choose the service you would like to access.</p>
        </div>

        <div className="service-grid">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default Dashboard