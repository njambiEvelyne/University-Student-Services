import { useState } from 'react'
import {
  isValidEmail,
  isValidRegistrationNumber,
  normalizeRegistrationNumber,
} from '../../utils/validation'

function StudentRegistration({
  studentProfile = {},
  onProfileUpdate,
  onRecordRequest,
}) {
  const [formData, setFormData] = useState({
    fullName: studentProfile.fullName || '',
    registrationNumber: studentProfile.registrationNumber || '',
    email: studentProfile.email || '',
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

    const cleaned = {
      fullName: formData.fullName.trim(),
      registrationNumber: normalizeRegistrationNumber(formData.registrationNumber),
      email: formData.email.trim(),
      programme: formData.programme,
      yearOfStudy: formData.yearOfStudy,
    }

    if (
      !cleaned.fullName ||
      !cleaned.registrationNumber ||
      !cleaned.email ||
      !cleaned.programme ||
      !cleaned.yearOfStudy
    ) {
      setError('Please complete all the required fields.')
      return
    }

    if (!isValidRegistrationNumber(cleaned.registrationNumber)) {
      setError('Please enter a valid registration number (e.g. IN13/00123/23).')
      return
    }

    if (!isValidEmail(cleaned.email)) {
      setError('Please enter a valid email address.')
      return
    }

    setRegistration(cleaned)

    onProfileUpdate?.({
      fullName: cleaned.fullName,
      registrationNumber: cleaned.registrationNumber,
      email: cleaned.email,
    })

    onRecordRequest?.({
      type: 'registration',
      categoryLabel: 'Student Registration',
      title: `${cleaned.programme} — ${cleaned.yearOfStudy}`,
      status: 'Registered',
      statusTone: 'success',
      details: [
        { label: 'Full Name', value: cleaned.fullName },
        { label: 'Registration Number', value: cleaned.registrationNumber },
        { label: 'Email', value: cleaned.email },
      ],
    })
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
        <form onSubmit={handleSubmit} className="service-form" noValidate>
          <label htmlFor="reg-full-name">Full Name</label>
          <input
            id="reg-full-name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="reg-number">Registration Number</label>
          <input
            id="reg-number"
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="e.g. IN13/00123/23"
            required
          />

          <label htmlFor="reg-email">Email Address</label>
          <input
            id="reg-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            required
          />

          <label htmlFor="reg-programme">Programme</label>
          <select
            id="reg-programme"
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

          <label htmlFor="reg-year">Year of Study</label>
          <select
            id="reg-year"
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

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit">Register Student</button>
        </form>
      )}
    </section>
  )
}

export default StudentRegistration
