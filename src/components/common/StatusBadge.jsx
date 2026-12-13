const STATUS_CLASS = {
  success: 'status-success',
  info: 'status-info',
  pending: 'status-pending',
  default: 'status-default',
}

function StatusBadge({ label, tone = 'default' }) {
  const className = STATUS_CLASS[tone] || STATUS_CLASS.default
  return <span className={`status-badge ${className}`}>{label}</span>
}

export default StatusBadge