// Mandatory footer identity — replace with your exact Roll Number and Full Name before submission.
export const STUDENT_INFO = {
  name: 'Akash Vishwakarma',
  rollNumber: '2500320100125',
  course: 'Full Stack Development · MT-2',
}

export const REPORT_TYPES = ['Lost', 'Found']

export const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
]

export const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned']

export function formatDate(dateValue) {
  if (!dateValue) return '—'
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(dateValue) {
  if (!dateValue) return '—'
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function toInputDate(dateValue) {
  if (!dateValue) {
    return new Date().toISOString().split('T')[0]
  }
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().split('T')[0]
  }
  return date.toISOString().split('T')[0]
}
