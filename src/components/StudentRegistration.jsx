
import { useState } from 'react'

function StudentRegistration() {
  const [formData, setFormData] = useState({
    fullName: '',
    registrationNumber: '',
    email: '',
    programme: '',
    yearOfStudy: '',
  })

  const [registration, setRegistration] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.fullName.trim() ||
      !formData.registrationNumber.trim() ||
      !formData.email.trim() ||
      !formData.programme ||
      !formData.yearOfStudy
    ) {
      setError('Please complete all the required fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }

    setRegistration({ ...formData })
  }

  const handleConfirm = () => {
    setRegistration(null)
    setFormData({
      fullName: '',
      registrationNumber: '',
      email: '',
      programme: '',
      yearOfStudy: '',
    })
    setError('')
  }

  return (
    <section className="service-container">
      <div className="form-heading">
        <h2>Student Registration</h2>
        <p>Enter your details to register for university services.</p>
      </div>

      {registration ? (
        <div className="result-card">
          <h3>Registration Summary</h3>
          <p><strong>Full Name:</strong> {registration.fullName}</p>
          <p><strong>Registration Number:</strong> {registration.registrationNumber}</p>
          <p><strong>Email:</strong> {registration.email}</p>
          <p><strong>Programme:</strong> {registration.programme}</p>
          <p><strong>Year of Study:</strong> {registration.yearOfStudy}</p>
          <p className="success-message">Registration details submitted successfully!</p>
          <button type="button" onClick={handleConfirm}>
            Confirm and Reset
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Registration Number</label>
          <input
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="Enter registration number"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            required
          />

          <label>Programme</label>
          <select
            name="programme"
            value={formData.programme}
            onChange={handleChange}
            required
          >
            <option value="">Select your programme</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Business Information Technology">Business Information Technology</option>
            <option value="Other">Other</option>
          </select>

          <label>Year of Study</label>
          <select
            name="yearOfStudy"
            value={formData.yearOfStudy}
            onChange={handleChange}
            required
          >
            <option value="">Select year of study</option>
            <option value="Year 1">Year 1</option>
            <option value="Year 2">Year 2</option>
            <option value="Year 3">Year 3</option>
            <option value="Year 4">Year 4</option>
            <option value="Year 5">Year 5</option>
          </select>

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Register Student</button>
        </form>
      )}
    </section>
  )
}

export default StudentRegistration
