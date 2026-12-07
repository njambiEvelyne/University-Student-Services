
import { useState } from 'react'

function ServiceFeedback() {
  const [formData, setFormData] = useState({
    category: '',
    rating: '',
    comments: '',
    anonymous: false,
  })

  const [feedback, setFeedback] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })

    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.rating) {
      setError('Please select a satisfaction rating.')
      return
    }

    setFeedback({ ...formData })
  }

  const handleReset = () => {
    setFeedback(null)
    setFormData({
      category: '',
      rating: '',
      comments: '',
      anonymous: false,
    })
    setError('')
  }

  return (
    <section className="service-container">
      <div className="form-heading">
        <h2>University Service Feedback</h2>
        <p>Share your experience and help us improve our services.</p>
      </div>

      {feedback ? (
        <div className="result-card">
          <h3>Feedback Summary</h3>
          <p><strong>Service:</strong> {feedback.category}</p>
          <p><strong>Satisfaction Rating:</strong> {feedback.rating} out of 5</p>
          <p><strong>Comments:</strong> {feedback.comments || 'No comments provided'}</p>
          <p><strong>Submission:</strong> {feedback.anonymous ? 'Anonymous' : 'Identified'}</p>
          <p className="success-message">Thank you! Your feedback has been submitted successfully.</p>
          <button type="button" onClick={handleReset}>Submit More Feedback</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <label>Service Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a service</option>
            <option value="Academic Services">Academic Services</option>
            <option value="ICT Services">ICT Services</option>
            <option value="Library Services">Library Services</option>
            <option value="Finance Services">Finance Services</option>
            <option value="Student Affairs">Student Affairs</option>
          </select>

          <label>Satisfaction Rating</label>
          <div className="rating-options">
            {[1, 2, 3, 4, 5].map((number) => (
              <label key={number}>
                <input
                  type="radio"
                  name="rating"
                  value={number}
                  checked={formData.rating === String(number)}
                  onChange={handleChange}
                  required
                />
                {number}
              </label>
            ))}
          </div>

          <label>Feedback Comments</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Tell us about your experience"
            rows="5"
            maxLength="500"
          />

          <p className="character-count">
            {formData.comments.length}/500 characters
          </p>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="anonymous"
              checked={formData.anonymous}
              onChange={handleChange}
            />
            Submit feedback anonymously
          </label>

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Submit Feedback</button>
        </form>
      )}
    </section>
  )
}

export default ServiceFeedback
