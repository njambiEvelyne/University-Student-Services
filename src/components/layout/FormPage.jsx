import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'

function FormPage({ children }) {
  return (
    <main className="form-page">
      <Link to={ROUTES.home} className="back-button">
        ← Back to Dashboard
      </Link>
      {children}
    </main>
  )
}

export default FormPage