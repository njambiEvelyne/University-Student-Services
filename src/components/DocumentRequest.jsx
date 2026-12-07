
import { useState } from 'react'

function DocumentRequest() {
  const [formData, setFormData] = useState({
    registrationNumber: '',
    documentType: '',
    copies: '1',
    collectionMethod: '',
  })

  const [request, setRequest] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const numberOfCopies = Number(formData.copies)

    if (!Number.isInteger(numberOfCopies) || numberOfCopies < 1) {
      setError('Please enter at least one copy.')
      return
    }

    setRequest({
      ...formData,
      totalCost: numberOfCopies * 200,
    })
  }

  const handleReset = () => {
    setRequest(null)
    setFormData({
      registrationNumber: '',
      documentType: '',
      copies: '1',
      collectionMethod: '',
    })
    setError('')
  }

  return (
    <section className="service-container">
      <div className="form-heading">
        <h2>Academic Document Request</h2>
        <p>Request official academic documents from the university.</p>
      </div>

      {request ? (
        <div className="result-card">
          <h3>Request Summary</h3>
          <p><strong>Registration Number:</strong> {request.registrationNumber}</p>
          <p><strong>Document Type:</strong> {request.documentType}</p>
          <p><strong>Number of Copies:</strong> {request.copies}</p>
          <p><strong>Collection Method:</strong> {request.collectionMethod}</p>
          <h3>Total Cost: KSh {request.totalCost.toLocaleString()}</h3>
          <p className="success-message">Your document request has been submitted!</p>
          <button type="button" onClick={handleReset}>Make Another Request</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <label>Registration Number</label>
          <input
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="Enter registration number"
            required
          />

          <label>Document Type</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="documentType"
                value="Academic Transcript"
                checked={formData.documentType === 'Academic Transcript'}
                onChange={handleChange}
                required
              />
              Academic Transcript
            </label>

            <label>
              <input
                type="radio"
                name="documentType"
                value="Provisional Results"
                checked={formData.documentType === 'Provisional Results'}
                onChange={handleChange}
              />
              Provisional Results
            </label>

            <label>
              <input
                type="radio"
                name="documentType"
                value="Graduation Letter"
                checked={formData.documentType === 'Graduation Letter'}
                onChange={handleChange}
              />
              Graduation Letter
            </label>

            <label>
              <input
                type="radio"
                name="documentType"
                value="Completion Letter"
                checked={formData.documentType === 'Completion Letter'}
                onChange={handleChange}
              />
              Completion Letter
            </label>
          </div>

          <label>Number of Copies</label>
          <input
            type="number"
            name="copies"
            min="1"
            value={formData.copies}
            onChange={handleChange}
            required
          />

          <label>Collection Method</label>
          <select
            name="collectionMethod"
            value={formData.collectionMethod}
            onChange={handleChange}
            required
          >
            <option value="">Select collection method</option>
            <option value="Physical Collection">Physical Collection</option>
            <option value="Email">Email</option>
          </select>

          <p className="cost-note">Charge: KSh 200 per copy</p>

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Submit Document Request</button>
        </form>
      )}
    </section>
  )
}

export default DocumentRequest
