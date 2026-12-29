import { Link } from 'react-router-dom'
import { formatDate } from '../constants/options'
import StatusBadge from './StatusBadge'

export default function ItemList({ items, onDeleteRequest, hasFilters, onResetFilters }) {
  if (!items || items.length === 0) {
    return (
      <div className="state-box">
        <h3>{hasFilters ? 'No matching reports' : 'No items reported yet'}</h3>
        <p>
          {hasFilters
            ? 'Try changing your search keyword or clearing a filter to see more reports.'
            : 'When students report lost or found belongings on campus, they will show up here.'}
        </p>
        {hasFilters ? (
          <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
            Clear all filters
          </button>
        ) : (
          <Link to="/report" className="btn btn-primary">
            + Report first item
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <article key={item._id} className="item-card">
          <div className="item-card-top">
            <div className="item-badges">
              <StatusBadge value={item.reportType} variant="type" />
              <span className="badge badge-neutral">{item.category}</span>
            </div>
            <StatusBadge value={item.status} />
          </div>

          <div>
            <h3 className="item-card-title">
              <Link to={`/items/${item._id}`}>{item.itemName}</Link>
            </h3>
            <p className="item-card-desc" style={{ marginTop: 6 }}>
              {item.description}
            </p>
          </div>

          <div className="item-card-meta">
            <span className="meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              {item.location}
            </span>

            <span className="meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3.5"
                  y="5"
                  width="17"
                  height="15.5"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M3.5 9.5h17M8 3.5v3M16 3.5v3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              {formatDate(item.reportDate)}
            </span>
          </div>

          <div className="item-card-footer">
            <span className="reporter-brief" title={`${item.studentName} (${item.rollNumber})`}>
              Reported by <strong>{item.studentName}</strong>
            </span>

            <div className="card-actions">
              <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
                View Details
              </Link>
              {onDeleteRequest && (
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={() => onDeleteRequest(item)}
                  aria-label={`Delete report for ${item.itemName}`}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
