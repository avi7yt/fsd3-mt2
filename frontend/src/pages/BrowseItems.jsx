import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ConfirmModal from '../components/ConfirmModal'
import ItemList from '../components/ItemList'
import { CATEGORIES, STATUS_OPTIONS } from '../constants/options'
import { deleteItem, getItems } from '../services/item.service'

export default function BrowseItems() {
  const location = useLocation()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(location.state?.notice || '')

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [reportType, setReportType] = useState('All')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput)
    }, 220)
    return () => clearTimeout(timer)
  }, [searchInput])

  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await getItems({
        search: debouncedSearch,
        reportType,
        category,
        status,
      })
      setItems(response.data || [])
    } catch (err) {
      setError(
        err.message ||
          'Unable to load item reports. Check that the backend server is running.'
      )
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, reportType, category, status])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  const hasFilters =
    searchInput.trim() !== '' ||
    reportType !== 'All' ||
    category !== 'All' ||
    status !== 'All'

  const resetFilters = () => {
    setSearchInput('')
    setDebouncedSearch('')
    setReportType('All')
    setCategory('All')
    setStatus('All')
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    setError('')
    try {
      await deleteItem(deleteTarget._id)
      setNotice(`Removed report "${deleteTarget.itemName}".`)
      setDeleteTarget(null)
      await loadItems()
    } catch (err) {
      setError(err.message || 'Failed to delete the report.')
      setDeleteTarget(null)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <section className="page-header">
        <div>
          <h1 className="page-title">Browse Reports</h1>
          <p className="page-subtitle">
            Search by item name or filter by type, category, and current handover status.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
        </div>
      </section>

      {notice && (
        <div className="alert alert-success" role="status">
          <span>{notice}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setNotice('')}
            aria-label="Dismiss message"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadItems}
          >
            Retry
          </button>
        </div>
      )}

      <section className="filter-bar" aria-label="Search and filter items">
        <div className="filter-row">
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.9" />
                <path
                  d="m20 20-3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              type="search"
              className="input"
              placeholder="Search items by name…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label="Search items by name"
            />
          </div>

          <select
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetFilters}
            disabled={!hasFilters}
          >
            Reset
          </button>
        </div>

        <div className="filter-pills-row">
          <div className="segmented" role="group" aria-label="Filter by report type">
            {['All', 'Lost', 'Found'].map((type) => (
              <button
                key={type}
                type="button"
                className={`seg-btn${reportType === type ? ' active' : ''}`}
                onClick={() => setReportType(type)}
              >
                {type === 'All' ? 'All Reports' : `${type} Items`}
              </button>
            ))}
          </div>

          <span className="result-count">
            {loading
              ? 'Loading…'
              : `Showing ${items.length} ${items.length === 1 ? 'report' : 'reports'}`}
          </span>
        </div>
      </section>

      {loading ? (
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <h3>Loading item reports…</h3>
          <p>Fetching reported items from MongoDB.</p>
        </div>
      ) : (
        <ItemList
          items={items}
          hasFilters={hasFilters}
          onResetFilters={resetFilters}
          onDeleteRequest={setDeleteTarget}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete item report?"
        message={
          deleteTarget
            ? `Are you sure you want to permanently remove "${deleteTarget.itemName}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Report"
        busy={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
