import { useState } from 'react'
import { isValidEmail } from '../../utils/validation'

function ICTSupport({ studentProfile = {}, onRecordRequest }) {
  const [formData, setFormData] = useState({
    email: studentProfile.email || '',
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

    const cleaned = {
      email: formData.email.trim(),
      category: formData.category,
      priority: formData.priority,
      description: formData.description.trim(),
    }

    if (
      !cleaned.email ||
      !cleaned.category ||
      !cleaned.priority ||
      !cleaned.description
    ) {
      setError('Please complete all required fields.')
      return
    }

    if (!isValidEmail(cleaned.email)) {
      setError('Please enter a valid student email address.')
      return
    }

    const referenceNumber = `ICT-${Date.now()}`
    const createdTicket = {
      ...cleaned,
      referenceNumber,
      status: 'Pending',
    }

    setTicket(createdTicket)

    onRecordRequest?.({
      type: 'ict',
      categoryLabel: 'ICT Support',
      title: `${createdTicket.referenceNumber} — ${createdTicket.category}`,
      status: createdTicket.status,
      statusTone: 'pending',
      details: [
        { label: 'Priority', value: createdTicket.priority },
        { label: 'Student Email', value: createdTicket.email },
        { label: 'Description', value: createdTicket.description },
      ],
    })
  }

  const handleReset = () => {
    setTicket(null)
    setFormData({
      email: studentProfile.email || '',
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
        <form onSubmit={handleSubmit} className="service-form" noValidate>
          <label htmlFor="ict-email">Student Email</label>
          <input
            id="ict-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your student email"
            required
          />

          <div className="form-row">
            <div className="field-group">
              <label htmlFor="ict-category">Problem Category</label>
              <select
                id="ict-category"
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
            </div>

            <div className="field-group">
              <label htmlFor="ict-priority">Priority Level</label>
              <select
                id="ict-priority"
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
            </div>
          </div>

          <label htmlFor="ict-description">Problem Description</label>
          <textarea
            id="ict-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the technical problem"
            rows="5"
            required
          />

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit">Submit Support Request</button>
        </form>
      )}
    </section>
  )
}

export default ICTSupport
