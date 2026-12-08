import { useState } from 'react'
import {
  isValidRegistrationNumber,
  normalizeRegistrationNumber,
} from '../utils/validation'

const DOCUMENT_TYPES = [
  'Academic Transcript',
  'Provisional Results',
  'Graduation Letter',
  'Completion Letter',
]

function DocumentRequest({ studentProfile = {}, onRecordRequest }) {
  const [formData, setFormData] = useState({
    registrationNumber: studentProfile.registrationNumber || '',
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

    const registrationNumber = normalizeRegistrationNumber(formData.registrationNumber)
    const numberOfCopies = Number(formData.copies)

    if (!registrationNumber || !formData.documentType || !formData.collectionMethod) {
      setError('Please complete all required fields.')
      return
    }

    if (!isValidRegistrationNumber(registrationNumber)) {
      setError('Please enter a valid registration number (e.g. IN13/00123/23).')
      return
    }

    if (!Number.isInteger(numberOfCopies) || numberOfCopies < 1) {
      setError('Please enter at least one copy.')
      return
    }

    const submitted = {
      ...formData,
      registrationNumber,
      totalCost: numberOfCopies * 200,
    }

    setRequest(submitted)

    onRecordRequest?.({
      type: 'documents',
      categoryLabel: 'Academic Documents',
      title: `${submitted.documentType} (${submitted.copies} ${numberOfCopies === 1 ? 'copy' : 'copies'})`,
      status: 'Submitted',
      statusTone: 'success',
      details: [
        { label: 'Registration Number', value: submitted.registrationNumber },
        { label: 'Collection Method', value: submitted.collectionMethod },
        { label: 'Total Cost', value: `KSh ${submitted.totalCost.toLocaleString()}` },
      ],
    })
  }

  const handleReset = () => {
    setRequest(null)
    setFormData({
      registrationNumber: studentProfile.registrationNumber || '',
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
        <form onSubmit={handleSubmit} className="service-form" noValidate>
          <label htmlFor="doc-reg-number">Registration Number</label>
          <input
            id="doc-reg-number"
            type="text"
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="e.g. IN13/00123/23"
            required
          />

          <fieldset className="form-fieldset">
            <legend>Document Type</legend>
            <div className="radio-group">
              {DOCUMENT_TYPES.map((docType, index) => {
                const inputId = `doc-type-${index}`
                return (
                  <label key={docType} htmlFor={inputId}>
                    <input
                      id={inputId}
                      type="radio"
                      name="documentType"
                      value={docType}
                      checked={formData.documentType === docType}
                      onChange={handleChange}
                      required={index === 0}
                    />
                    {docType}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="form-row">
            <div className="field-group">
              <label htmlFor="doc-copies">Number of Copies</label>
              <input
                id="doc-copies"
                type="number"
                name="copies"
                min="1"
                value={formData.copies}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="doc-collection">Collection Method</label>
              <select
                id="doc-collection"
                name="collectionMethod"
                value={formData.collectionMethod}
                onChange={handleChange}
                required
              >
                <option value="">Select collection method</option>
                <option value="Physical Collection">Physical Collection</option>
                <option value="Email">Email</option>
              </select>
            </div>
          </div>

          <p className="cost-note">Charge: KSh 200 per copy</p>

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit">Submit Document Request</button>
        </form>
      )}
    </section>
  )
}

export default DocumentRequest
