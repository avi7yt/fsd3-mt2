import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ItemForm from '../components/ItemForm'
import { createItem } from '../services/item.service'

export default function ReportItem() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (formData) => {
    setSubmitting(true)
    setError('')
    try {
      const response = await createItem(formData)
      const createdId = response?.data?._id
      if (createdId) {
        navigate(`/items/${createdId}`, {
          state: { notice: 'Your item report has been submitted and is now Open.' },
        })
      } else {
        navigate('/items')
      }
    } catch (err) {
      setError(err.message || 'Unable to submit report. Please try again.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-sheet">
      <Link to="/" className="breadcrumb">
        ← Back to Dashboard
      </Link>

      <section className="page-header">
        <div>
          <h1 className="page-title">Report an Item</h1>
          <p className="page-subtitle">
            File a report if you have lost a belonging or found something left behind on campus.
          </p>
        </div>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <ItemForm
            mode="create"
            submitting={submitting}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/items')}
          />
        </div>
      </div>
    </div>
  )
}
