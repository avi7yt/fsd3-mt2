export default function StatusBadge({ value, variant }) {
  const label = value || 'Unknown'
  const normalized = label.toLowerCase()

  let className = 'badge badge-neutral'
  let showDot = false

  if (variant === 'type') {
    className =
      normalized === 'lost' ? 'badge badge-lost' : 'badge badge-found'
  } else {
    showDot = true
    if (normalized === 'open') {
      className = 'badge badge-open'
    } else if (normalized === 'claimed') {
      className = 'badge badge-claimed'
    } else if (normalized === 'returned') {
      className = 'badge badge-returned'
    }
  }

  return (
    <span className={className}>
      {showDot && <span className="badge-dot" aria-hidden="true" />}
      {label}
    </span>
  )
}
