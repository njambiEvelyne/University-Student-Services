import { useState } from 'react'
import { formatSubmittedAt } from '../utils/storage'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'registration', label: 'Registration' },
  { id: 'appointment', label: 'Appointments' },
  { id: 'documents', label: 'Documents' },
  { id: 'ict', label: 'ICT Support' },
  { id: 'feedback', label: 'Feedback' },
]

function MyRequests({ requests, onClearRequests, onNavigateService }) {
  const [filter, setFilter] = useState('all')

  const visibleRequests =
    filter === 'all'
      ? requests
      : requests.filter((item) => item.type === filter)

  return (
    <section className="service-container">
      <div className="requests-header">
        <div className="form-heading">
          <h2>My Service Requests</h2>
          <p>Review submissions saved on this browser across all university services.</p>
        </div>

        {requests.length > 0 && (
          <button
            type="button"
            className="secondary-button"
            onClick={onClearRequests}
          >
            Clear History
          </button>
        )}
      </div>

      {requests.length > 0 && (
        <div className="filter-bar" role="tablist" aria-label="Filter requests by service">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={filter === option.id}
              className={filter === option.id ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {requests.length === 0 ? (
        <div className="empty-state">
          <p>No service requests recorded yet.</p>
          <p className="empty-note">
            Submitted registrations, appointments, document requests, ICT tickets, and
            feedback will appear here automatically.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => onNavigateService('dashboard')}
          >
            Browse Services
          </button>
        </div>
      ) : visibleRequests.length === 0 ? (
        <div className="empty-state">
          <p>No records found under this category.</p>
        </div>
      ) : (
        <div className="requests-list">
          {visibleRequests.map((item) => (
            <article key={item.id} className="request-item">
              <div className="request-item-top">
                <div>
                  <span className="request-type">{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className={`status-badge status-${item.statusTone || 'default'}`}>
                  {item.status}
                </span>
              </div>

              <div className="request-details">
                {item.details.map((detail) => (
                  <p key={detail.label}>
                    <strong>{detail.label}:</strong> {detail.value}
                  </p>
                ))}
              </div>

              <p className="request-timestamp">
                Submitted {formatSubmittedAt(item.createdAt)}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default MyRequests
