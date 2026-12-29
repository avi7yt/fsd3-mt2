import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import { formatDate } from '../constants/options'
import { getDashboardStats } from '../services/dashboard.service'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await getDashboardStats()
      setStats(response.data)
    } catch (err) {
      setError(
        err.message ||
          'Could not connect to the server. Make sure the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  const maxCategoryCount = stats?.categoryBreakdown
    ? Math.max(...stats.categoryBreakdown.map((c) => c.count), 1)
    : 1

  return (
    <div>
      <section className="page-header">
        <div>
          <h1 className="page-title">Campus Lost &amp; Found</h1>
          <p className="page-subtitle">
            Track missing and recovered items reported by students across campus.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/items" className="btn btn-secondary">
            Browse All Reports
          </Link>
          <Link to="/report" className="btn btn-primary">
            + Report an Item
          </Link>
        </div>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <h3>Loading dashboard summary…</h3>
          <p>Fetching live report counts from the campus database.</p>
        </div>
      ) : (
        stats && (
          <>
            <section className="stats-grid" aria-label="Item report statistics">
              <div className="stat-cell">
                <div className="stat-label-row">
                  <span className="stat-label">Total Reports</span>
                  <span className="stat-dot total" aria-hidden="true" />
                </div>
                <span className="stat-value">{stats.totalReports}</span>
                <span className="stat-caption">All submissions</span>
              </div>

              <div className="stat-cell">
                <div className="stat-label-row">
                  <span className="stat-label">Lost Items</span>
                  <span className="stat-dot lost" aria-hidden="true" />
                </div>
                <span className="stat-value">{stats.totalLost}</span>
                <span className="stat-caption">Reported missing</span>
              </div>

              <div className="stat-cell">
                <div className="stat-label-row">
                  <span className="stat-label">Found Items</span>
                  <span className="stat-dot found" aria-hidden="true" />
                </div>
                <span className="stat-value">{stats.totalFound}</span>
                <span className="stat-caption">Waiting for owners</span>
              </div>

              <div className="stat-cell">
                <div className="stat-label-row">
                  <span className="stat-label">Open Reports</span>
                  <span className="stat-dot open" aria-hidden="true" />
                </div>
                <span className="stat-value">{stats.totalOpen}</span>
                <span className="stat-caption">Needs attention</span>
              </div>

              <div className="stat-cell">
                <div className="stat-label-row">
                  <span className="stat-label">Returned</span>
                  <span className="stat-dot returned" aria-hidden="true" />
                </div>
                <span className="stat-value">{stats.totalReturned}</span>
                <span className="stat-caption">Back with owners</span>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Recent Reports</h2>
                  <Link to="/items" className="btn btn-ghost btn-sm">
                    View all →
                  </Link>
                </div>

                {stats.recentItems && stats.recentItems.length > 0 ? (
                  <div className="recent-list">
                    {stats.recentItems.map((item) => (
                      <Link
                        key={item._id}
                        to={`/items/${item._id}`}
                        className="recent-row"
                      >
                        <div className="recent-main">
                          <div className="recent-title-row">
                            <span className="recent-name">{item.itemName}</span>
                            <StatusBadge value={item.reportType} variant="type" />
                          </div>
                          <div className="recent-meta">
                            <span>{item.category}</span>
                            <span>·</span>
                            <span>{item.location}</span>
                            <span>·</span>
                            <span>{formatDate(item.reportDate)}</span>
                          </div>
                        </div>
                        <StatusBadge value={item.status} />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="card-body">
                    <div className="state-box" style={{ padding: '32px 20px' }}>
                      <h3>No reports yet</h3>
                      <p>
                        Start by reporting a lost or found item on campus. It will
                        appear here immediately.
                      </p>
                      <Link to="/report" className="btn btn-primary btn-sm">
                        + Report Item
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="sidebar-stack">
                <div className="card">
                  <div className="card-header">
                    <h2 className="card-title">By Category</h2>
                  </div>
                  <div className="card-body">
                    <div className="category-bars">
                      {(stats.categoryBreakdown || []).map((entry) => {
                        const pct =
                          entry.count === 0
                            ? 0
                            : Math.max((entry.count / maxCategoryCount) * 100, 8)
                        return (
                          <div key={entry.category} className="cat-row">
                            <div className="cat-row-top">
                              <span className="cat-name">{entry.category}</span>
                              <span className="cat-count">{entry.count}</span>
                            </div>
                            <div className="cat-track">
                              <div
                                className="cat-fill"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="desk-note">
                  <h3>Quick handover tips</h3>
                  <p>
                    Found someone’s ID card, charger, or notebook? Keep your report
                    accurate so it reaches its owner faster.
                  </p>
                  <ul>
                    <li>Use the exact building or floor name in the location field.</li>
                    <li>Verify ownership before handing back valuable items.</li>
                    <li>Update the status to <strong>Returned</strong> once handed over.</li>
                  </ul>
                </div>
              </div>
            </section>
          </>
        )
      )}
    </div>
  )
}
