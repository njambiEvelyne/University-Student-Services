
import { useState } from 'react'

function ICTSupport() {
  const [formData, setFormData] = useState({
    email: '',
    category: '',
    priority: '',
    description: '',
  })

  const [ticket, setTicket] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const referenceNumber = `ICT-${Date.now()}`

    setTicket({
      ...formData,
      referenceNumber,
      status: 'Pending',
    })
  }

  const handleReset = () => {
    setTicket(null)
    setFormData({
      email: '',
      category: '',
      priority: '',
      description: '',
    })
    setError('')
  }

  return (
    <section className="service-container">
      <div className="form-heading">
        <h2>ICT Support Request</h2>
        <p>Report technical problems and request assistance from ICT.</p>
      </div>

      {ticket ? (
        <div className="result-card">
          <h3>Support Ticket Generated</h3>
          <p><strong>Reference Number:</strong> {ticket.referenceNumber}</p>
          <p><strong>Student Email:</strong> {ticket.email}</p>
          <p><strong>Problem Category:</strong> {ticket.category}</p>
          <p><strong>Priority:</strong> {ticket.priority}</p>
          <p><strong>Description:</strong> {ticket.description}</p>
          <p><strong>Status:</strong> <span className="pending-status">{ticket.status}</span></p>
          <p className="success-message">Your support request has been received.</p>
          <button type="button" onClick={handleReset}>Submit Another Request</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <label>Student Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your student email"
            required
          />

          <label>Problem Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select problem category</option>
            <option value="LMS">LMS</option>
            <option value="Student Portal">Student Portal</option>
            <option value="Internet">Internet</option>
            <option value="Email">Email</option>
          </select>

          <label>Priority Level</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
          >
            <option value="">Select priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label>Problem Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the technical problem"
            rows="5"
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Submit Support Request</button>
        </form>
      )}
    </section>
  )
}

export default ICTSupport
