import { Link } from 'react-router-dom'
import { ServiceIcon } from '../common/ServiceIcons'

function ServiceCard({ service }) {
  return (
    <Link to={service.path} className="service-card">
      <span className="service-icon-box">
        <ServiceIcon type={service.id} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="card-link">Access Service →</span>
    </Link>
  )
}

export default ServiceCard