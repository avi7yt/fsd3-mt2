import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import ConfirmModal from '../components/ConfirmModal'
import ItemForm from '../components/ItemForm'
import StatusBadge from '../components/StatusBadge'
import { formatDate, formatDateTime } from '../constants/options'
import { deleteItem, getItemById, updateItem } from '../services/item.service'

const STATUS_DESCRIPTIONS = [
  {
    value: 'Open',
    label: 'Open',
    description: 'Still awaiting claim or recovery',
  },
  {
    value: 'Claimed',
    label: 'Claimed',
    description: 'Someone has identified this item',
  },
  {
    value: 'Returned',
    label: 'Returned',
    description: 'Handed back to its rightful owner',
  },
]

export default function ItemDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(location.state?.notice || '')

  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [editing, setEditing] = useState(false)
  const [savingEdit, setSavingEdit] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const loadItem = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await getItemById(id)
      setItem(response.data)
    } catch (err) {
      setError(err.message || 'Could not load this item report.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadItem()
  }, [loadItem])

  const handleStatusChange = async (newStatus) => {
    if (!item || item.status === newStatus) return
    setUpdatingStatus(true)
    setError('')
    setNotice('')
    try {
      const response = await updateItem(item._id, { status: newStatus })
      setItem(response.data)
      setNotice(`Status updated to ${newStatus}.`)
    } catch (err) {
      setError(err.message || 'Failed to update item status.')
    } finally {
      setUpdatingStatus(false)
    }
  }

  const handleEditSave = async (updatedFields) => {
    if (!item) return
    setSavingEdit(true)
    setError('')
    setNotice('')
    try {
      const response = await updateItem(item._id, updatedFields)
      setItem(response.data)
      setEditing(false)
      setNotice('Item details updated successfully.')
    } catch (err) {
      setError(err.message || 'Failed to save changes.')
    } finally {
      setSavingEdit(false)
    }
  }

  const handleDelete = async () => {
    if (!item) return
    setDeleting(true)
    setError('')
    try {
      await deleteItem(item._id)
      navigate('/items', {
        state: { notice: `Deleted report "${item.itemName}".` },
      })
    } catch (err) {
      setError(err.message || 'Failed to delete item report.')
      setDeleteModalOpen(false)
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" aria-hidden="true" />
        <h3>Loading item details…</h3>
        <p>Retrieving the full report from MongoDB.</p>
      </div>
    )
  }

  if (!item) {
    return (
      <div>
        <Link to="/items" className="breadcrumb">
          ← Back to Browse Items
        </Link>
        <div className="state-box">
          <h3>Report unavailable</h3>
          <p>{error || 'This item report may have been deleted or the link is invalid.'}</p>
          <Link to="/items" className="btn btn-primary">
            Browse All Reports
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Link to="/items" className="breadcrumb">
        ← Back to Browse Items
      </Link>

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
        </div>
      )}

      <div className="details-layout">
        <div className="card">
          <div className="card-body">
            {editing ? (
              <>
                <h2 className="card-title" style={{ marginBottom: 18 }}>
                  Edit Item Report
                </h2>
                <ItemForm
                  mode="edit"
                  initialValues={item}
                  submitting={savingEdit}
                  onSubmit={handleEditSave}
                  onCancel={() => setEditing(false)}
                />
              </>
            ) : (
              <>
                <div className="item-badges">
                  <StatusBadge value={item.reportType} variant="type" />
                  <span className="badge badge-neutral">{item.category}</span>
                  <StatusBadge value={item.status} />
                </div>

                <h1 className="details-title">{item.itemName}</h1>

                <p className="details-description">{item.description}</p>

                <dl className="meta-grid">
                  <div className="meta-block">
                    <dt>Campus Location</dt>
                    <dd>{item.location}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Date {item.reportType}</dt>
                    <dd>{formatDate(item.reportDate)}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Reported By</dt>
                    <dd>{item.studentName}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Roll Number</dt>
                    <dd>{item.rollNumber}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Contact Email</dt>
                    <dd>
                      <a
                        className="contact-link"
                        href={`mailto:${item.contactEmail}?subject=${encodeURIComponent(
                          `Campus Lost & Found: ${item.itemName}`
                        )}`}
                      >
                        {item.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div className="meta-block">
                    <dt>Category</dt>
                    <dd>{item.category}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Submitted On</dt>
                    <dd>{formatDateTime(item.createdAt)}</dd>
                  </div>

                  <div className="meta-block">
                    <dt>Last Updated</dt>
                    <dd>{formatDateTime(item.updatedAt)}</dd>
                  </div>
                </dl>

                <div className="form-actions" style={{ justifyContent: 'space-between' }}>
                  <a
                    className="btn btn-primary"
                    href={`mailto:${item.contactEmail}?subject=${encodeURIComponent(
                      `Campus Lost & Found: ${item.itemName}`
                    )}`}
                  >
                    Email Reporter
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditing(true)}
                  >
                    Edit Details
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <aside className="sidebar-stack">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Update Status</h2>
              <StatusBadge value={item.status} />
            </div>
            <div className="card-body">
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                Change this report’s status when the item is claimed or returned to its
                owner.
              </p>

              <div className="status-options">
                {STATUS_DESCRIPTIONS.map((option) => {
                  const isActive = item.status === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={`status-option-btn${isActive ? ' active' : ''}`}
                      disabled={updatingStatus || isActive}
                      onClick={() => handleStatusChange(option.value)}
                    >
                      <span className="status-option-info">
                        <strong>{option.label}</strong>
                        <span>{option.description}</span>
                      </span>
                      {isActive && <span className="status-check">Current</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Manage Report</h2>
            </div>
            <div className="card-body">
              <p
                style={{
                  fontSize: 13.5,
                  color: 'var(--ink-secondary)',
                  marginBottom: 14,
                }}
              >
                Need to remove a duplicate or outdated report? Deleting removes it
                permanently from the database.
              </p>
              <button
                type="button"
                className="btn btn-danger-outline"
                style={{ width: '100%' }}
                onClick={() => setDeleteModalOpen(true)}
              >
                Delete Item Report
              </button>
            </div>
          </div>
        </aside>
      </div>

      <ConfirmModal
        open={deleteModalOpen}
        title="Delete item report?"
        message={`Are you sure you want to permanently remove "${item.itemName}"? This action cannot be undone.`}
        confirmLabel="Delete Report"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  )
}
