import { useState } from 'react'

function getCurrentTimeHHMM() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

function AppointmentBooking({ studentProfile = {}, onRecordRequest }) {
  const [formData, setFormData] = useState({
    registrationNumber: studentProfile.registrationNumber || '',
    department: '',
    appointmentDate: '',
    appointmentTime: '',
    purpose: '',
  })

  const [appointment, setAppointment] = useState(null)
  const [error, setError] = useState('')

  const today = new Date().toLocaleDateString('en-CA')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const cleaned = {
      registrationNumber: formData.registrationNumber.trim().toUpperCase(),
      department: formData.department,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      purpose: formData.purpose.trim(),
    }

    if (
      !cleaned.registrationNumber ||
      !cleaned.department ||
      !cleaned.appointmentDate ||
      !cleaned.appointmentTime ||
      !cleaned.purpose
    ) {
      setError('Please complete all required fields.')
      return
    }

    if (cleaned.appointmentDate < today) {
      setError('Please select today or a future date.')
      return
    }

    if (
      cleaned.appointmentDate === today &&
      cleaned.appointmentTime < getCurrentTimeHHMM()
    ) {
      setError('Please select an upcoming time for today.')
      return
    }

    setAppointment(cleaned)

    onRecordRequest?.({
      type: 'appointment',
      categoryLabel: 'Appointment Booking',
      title: `${cleaned.department} — ${cleaned.appointmentDate} at ${cleaned.appointmentTime}`,
      status: 'Scheduled',
      statusTone: 'info',
      details: [
        { label: 'Registration Number', value: cleaned.registrationNumber },
        { label: 'Purpose', value: cleaned.purpose },
      ],
    })
  }

  const handleReset = () => {
    setAppointment(null)
    setFormData({
      registrationNumber: studentProfile.registrationNumber || '',
      department: '',
      appointmentDate: '',
      appointmentTime: '',
      purpose: '',
    })
    setError('')
  }

  return (
    <section className="service-container">
      <div className="form-heading">
        <h2>Appointment Booking</h2>
        <p>Book an appointment with your preferred university department.</p>
      </div>

      {appointment ? (
        <div className="result-card">
          <h3>Appointment Details</h3>
          <p><strong>Registration Number:</strong> {appointment.registrationNumber}</p>
          <p><strong>Department:</strong> {appointment.department}</p>
          <p><strong>Date:</strong> {appointment.appointmentDate}</p>
          <p><strong>Time:</strong> {appointment.appointmentTime}</p>
          <p><strong>Purpose:</strong> {appointment.purpose}</p>
          <p className="success-message">Your appointment has been booked successfully!</p>
          <button type="button" onClick={handleReset}>Book Another Appointment</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <label htmlFor="appt-reg-number">Registration Number</label>
          <input
            id="appt-reg-number"
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="Enter registration number"
            required
          />

          <label htmlFor="appt-department">Department</label>
          <select
            id="appt-department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select department</option>
            <option value="Academic Affairs">Academic Affairs</option>
            <option value="Finance">Finance</option>
            <option value="Student Affairs">Student Affairs</option>
            <option value="ICT Department">ICT Department</option>
            <option value="Admissions">Admissions</option>
          </select>

          <div className="form-row">
            <div className="field-group">
              <label htmlFor="appt-date">Appointment Date</label>
              <input
                id="appt-date"
                type="date"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
                min={today}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="appt-time">Appointment Time</label>
              <input
                id="appt-time"
                type="time"
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label htmlFor="appt-purpose">Purpose of Appointment</label>
          <textarea
            id="appt-purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Explain the reason for your appointment"
            rows="4"
            required
          />

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit">Book Appointment</button>
        </form>
      )}
    </section>
  )
}

export default AppointmentBooking
