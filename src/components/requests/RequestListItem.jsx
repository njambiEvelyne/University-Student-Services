import StatusBadge from '../common/StatusBadge'
import { formatSubmittedAt } from '../../utils/storage'

function RequestListItem({ request }) {
  const details = Array.isArray(request.details) ? request.details : []

  return (
    <article className="request-item">
      <div className="request-item-top">
        <div>
          <span className="request-type">{request.categoryLabel}</span>
          <h3>{request.title}</h3>
        </div>
        <StatusBadge
          label={request.status}
          tone={request.statusTone || 'default'}
        />
      </div>

      <div className="request-details">
        {details.map((detail) => (
          <p key={detail.label}>
            <strong>{detail.label}:</strong> {detail.value}
          </p>
        ))}
      </div>

      <p className="request-timestamp">
        Submitted {formatSubmittedAt(request.createdAt)}
      </p>
    </article>
  )
}

export default RequestListItem