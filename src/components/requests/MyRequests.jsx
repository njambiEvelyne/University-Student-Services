import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { calculateFeedbackSummary } from '../../utils/servicesConfig'
import { formatSubmittedAt } from '../../utils/storage'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'registration', label: 'Registration' },
  { id: 'appointment', label: 'Appointments' },
  { id: 'documents', label: 'Documents' },
  { id: 'ict', label: 'ICT Support' },
  { id: 'feedback', label: 'Feedback' },
]

function getRequestDetails(request) {
  return Array.isArray(request.details) ? request.details : []
}

function MyRequests({ requests, onClearRequests }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('all')

  const serviceRequests =
    filter === 'all'
      ? requests
      : requests.filter((item) => item.type === filter)
  const normalizedSearch = search.trim().toLowerCase()
  const visibleRequests = serviceRequests.filter((item) => {
    const details = getRequestDetails(item)
    const matchesSearch =
      !normalizedSearch ||
      [
        item.id,
        item.title,
        item.categoryLabel,
        ...details.flatMap((detail) => [detail.label, detail.value]),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch)
    const itemPriority = details.find(
      (detail) => detail.label === 'Priority',
    )?.value || ''

    return (
      matchesSearch &&
      (filter !== 'ict' || priority === 'all' || itemPriority === priority)
    )
  })
  const feedbackSummary = calculateFeedbackSummary(requests)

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

      {feedbackSummary.count > 0 && (
        <section className="feedback-summary" aria-label="Feedback summary">
          <h3>Feedback at a glance</h3>
          <p>
            <strong>{feedbackSummary.count}</strong>{' '}
            {feedbackSummary.count === 1 ? 'rating submitted' : 'ratings submitted'}
          </p>
          <p>
            Average satisfaction:{' '}
            <strong>{feedbackSummary.averageRating} / 5</strong>
          </p>
        </section>
      )}

      {requests.length > 0 && (
        <div className="request-controls">
          <label className="request-search">
            <span>Search requests</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Reference number, service, or detail"
            />
          </label>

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

          {filter === 'ict' && (
            <label className="request-priority">
              <span>Priority</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                <option value="all">All priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>
          )}
        </div>
      )}

      {requests.length === 0 ? (
        <div className="empty-state">
          <p>No service requests recorded yet.</p>
          <p className="empty-note">
            Submitted registrations, appointments, document requests, ICT tickets, and
            feedback will appear here automatically.
          </p>
          <Link to={ROUTES.home} className="primary-button">
            Browse Services
          </Link>
        </div>
      ) : visibleRequests.length === 0 ? (
        <div className="empty-state">
          <p>No requests match these filters.</p>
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
                {getRequestDetails(item).map((detail) => (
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
