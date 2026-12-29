import { useState } from 'react'
import { CATEGORIES, toInputDate } from '../constants/options'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function buildInitialState(initialValues) {
  return {
    reportType: initialValues?.reportType || 'Lost',
    itemName: initialValues?.itemName || '',
    category: initialValues?.category || CATEGORIES[0],
    location: initialValues?.location || '',
    reportDate: toInputDate(initialValues?.reportDate),
    description: initialValues?.description || '',
    studentName: initialValues?.studentName || '',
    rollNumber: initialValues?.rollNumber || '',
    contactEmail: initialValues?.contactEmail || '',
  }
}

export default function ItemForm({
  initialValues,
  mode = 'create',
  submitting = false,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(() => buildInitialState(initialValues))
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.itemName.trim()) {
      nextErrors.itemName = 'Please enter the item name.'
    }
    if (!form.category) {
      nextErrors.category = 'Please choose a category.'
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Please mention where the item was lost or found.'
    }
    if (!form.reportDate) {
      nextErrors.reportDate = 'Please select the report date.'
    }
    if (!form.description.trim()) {
      nextErrors.description = 'Please add a short description to help identify it.'
    }
    if (!form.studentName.trim()) {
      nextErrors.studentName = 'Please enter your name.'
    }
    if (!form.rollNumber.trim()) {
      nextErrors.rollNumber = 'Please enter your roll number.'
    }
    if (!form.contactEmail.trim()) {
      nextErrors.contactEmail = 'Please enter a contact email.'
    } else if (!EMAIL_REGEX.test(form.contactEmail.trim())) {
      nextErrors.contactEmail = 'Please enter a valid email address.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    onSubmit({
      reportType: form.reportType,
      itemName: form.itemName.trim(),
      category: form.category,
      location: form.location.trim(),
      reportDate: form.reportDate,
      description: form.description.trim(),
      studentName: form.studentName.trim(),
      rollNumber: form.rollNumber.trim(),
      contactEmail: form.contactEmail.trim().toLowerCase(),
    })
  }

  const finalLabel =
    submitLabel || (mode === 'edit' ? 'Save Changes' : 'Submit Report')

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">Item Information</h2>
        <p className="form-section-desc">
          Share clear details so others on campus can quickly recognize this item.
        </p>

        <div className="form-grid">
          <div className="field full">
            <span className="label">
              Report Type<span className="required-star">*</span>
            </span>
            <div className="type-toggle-grid" role="radiogroup" aria-label="Report Type">
              <button
                type="button"
                role="radio"
                aria-checked={form.reportType === 'Lost'}
                className={`type-choice${
                  form.reportType === 'Lost' ? ' selected-lost' : ''
                }`}
                onClick={() => handleChange('reportType', 'Lost')}
              >
                <strong>Lost Item</strong>
                <span>I misplaced something on campus</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={form.reportType === 'Found'}
                className={`type-choice${
                  form.reportType === 'Found' ? ' selected-found' : ''
                }`}
                onClick={() => handleChange('reportType', 'Found')}
              >
                <strong>Found Item</strong>
                <span>I picked up an item someone lost</span>
              </button>
            </div>
          </div>

          <div className="field full">
            <label htmlFor="itemName" className="label">
              Item Name<span className="required-star">*</span>
            </label>
            <input
              id="itemName"
              type="text"
              className={`input${errors.itemName ? ' has-error' : ''}`}
              placeholder="e.g., Blue HP Laptop Charger, Student ID Card, Black Backpack"
              value={form.itemName}
              onChange={(e) => handleChange('itemName', e.target.value)}
              maxLength={120}
            />
            {errors.itemName && <span className="field-error">{errors.itemName}</span>}
          </div>

          <div className="field">
            <label htmlFor="category" className="label">
              Category<span className="required-star">*</span>
            </label>
            <select
              id="category"
              className={`select${errors.category ? ' has-error' : ''}`}
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="field">
            <label htmlFor="reportDate" className="label">
              Date {form.reportType === 'Lost' ? 'Lost' : 'Found'}
              <span className="required-star">*</span>
            </label>
            <input
              id="reportDate"
              type="date"
              className={`input${errors.reportDate ? ' has-error' : ''}`}
              value={form.reportDate}
              onChange={(e) => handleChange('reportDate', e.target.value)}
            />
            {errors.reportDate && (
              <span className="field-error">{errors.reportDate}</span>
            )}
          </div>

          <div className="field full">
            <label htmlFor="location" className="label">
              Campus Location<span className="required-star">*</span>
            </label>
            <input
              id="location"
              type="text"
              className={`input${errors.location ? ' has-error' : ''}`}
              placeholder="e.g., Central Library 2nd Floor, Canteen, Block B Lab 302"
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
              maxLength={160}
            />
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          <div className="field full">
            <label htmlFor="description" className="label">
              Description<span className="required-star">*</span>
            </label>
            <textarea
              id="description"
              className={`textarea${errors.description ? ' has-error' : ''}`}
              placeholder="Mention color, brand, distinguishing marks, stickers, or what was inside."
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              maxLength={1000}
            />
            {errors.description ? (
              <span className="field-error">{errors.description}</span>
            ) : (
              <span className="field-hint">
                Avoid posting sensitive numbers (like full ID card or bank digits).
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Reporter Contact Details</h2>
        <p className="form-section-desc">
          Used so the owner or finder can reach out to arrange a handover.
        </p>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="studentName" className="label">
              Student Name<span className="required-star">*</span>
            </label>
            <input
              id="studentName"
              type="text"
              className={`input${errors.studentName ? ' has-error' : ''}`}
              placeholder="Your full name"
              value={form.studentName}
              onChange={(e) => handleChange('studentName', e.target.value)}
              maxLength={100}
            />
            {errors.studentName && (
              <span className="field-error">{errors.studentName}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="rollNumber" className="label">
              Roll Number<span className="required-star">*</span>
            </label>
            <input
              id="rollNumber"
              type="text"
              className={`input${errors.rollNumber ? ' has-error' : ''}`}
              placeholder="e.g., 23CSE104"
              value={form.rollNumber}
              onChange={(e) => handleChange('rollNumber', e.target.value)}
              maxLength={40}
            />
            {errors.rollNumber && (
              <span className="field-error">{errors.rollNumber}</span>
            )}
          </div>

          <div className="field full">
            <label htmlFor="contactEmail" className="label">
              Contact Email<span className="required-star">*</span>
            </label>
            <input
              id="contactEmail"
              type="email"
              className={`input${errors.contactEmail ? ' has-error' : ''}`}
              placeholder="you@campus.edu"
              value={form.contactEmail}
              onChange={(e) => handleChange('contactEmail', e.target.value)}
            />
            {errors.contactEmail && (
              <span className="field-error">{errors.contactEmail}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        {mode === 'create' && (
          <span className="field-hint" style={{ marginRight: 'auto' }}>
            New reports are saved with status <strong>Open</strong>.
          </span>
        )}
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : finalLabel}
        </button>
      </div>
    </form>
  )
}
