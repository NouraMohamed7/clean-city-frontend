import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { reportService, cityService } from '../services'

const STATUS_STYLES = {
  pending: { bg: '#fef3c7', fg: '#92400e', label: 'Pending' },
  assigned: { bg: '#dbeafe', fg: '#1e40af', label: 'Assigned' },
  in_progress: { bg: '#e0e7ff', fg: '#3730a3', label: 'In progress' },
  resolved: { bg: '#d1fae5', fg: '#065f46', label: 'Resolved' },
  rejected: { bg: '#fee2e2', fg: '#991b1b', label: 'Rejected' },
}

export function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || { bg: '#e5e7eb', fg: '#374151', label: status }
  return (
    <span className="badge rounded-pill" style={{ background: s.bg, color: s.fg, fontWeight: 600 }}>
      {s.label}
    </span>
  )
}

function ReportThumb({ report }) {
  const [broken, setBroken] = useState(false)
  const url = report.images?.[0]?.image_url
  if (!url || broken) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center text-muted small" style={{ height: 180, background: '#f1f5f9' }}>
        <span style={{ fontSize: 28 }}>{report.category?.icon || ''}</span>
        <span>No photo</span>
      </div>
    )
  }
  return (
    <div style={{ height: 180, background: '#f1f5f9', overflow: 'hidden' }}>
      <img src={url} alt="" onError={() => setBroken(true)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  )
}

export default function Reports() {
  const [reports, setReports] = useState([])
  const [cities, setCities] = useState([])
  const [status, setStatus] = useState('')
  const [cityId, setCityId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    cityService.list().then(({ items }) => setCities(items)).catch(() => setCities([]))
  }, [])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    reportService
      .list({ status, city_id: cityId, per_page: 24 })
      .then(({ items }) => alive && setReports(items))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [status, cityId])

  const count = useMemo(() => reports.length, [reports])

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Reports</h1>
          <p className="text-muted mb-0">Waste and pollution reports submitted by citizens.</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)} style={{ minWidth: 170 }}>
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="assigned">Assigned</option>
            <option value="in_progress">In progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
          <select className="form-select" value={cityId} onChange={(e) => setCityId(e.target.value)} style={{ minWidth: 170 }}>
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name_en || c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p className="text-muted">Loading reports...</p>}
      {error && <div className="alert alert-warning">Could not load reports: {error}</div>}
      {!loading && !error && count === 0 && <p className="text-muted">No reports match these filters yet.</p>}

      <div className="row g-4">
        {reports.map((r) => (
          <div className="col-12 col-md-6 col-lg-4" key={r.id}>
            <div className="card h-100 shadow-sm border-0">
              <ReportThumb report={r} />
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h5 className="card-title mb-0" style={{ fontSize: '1.05rem' }}>{r.title}</h5>
                  <StatusBadge status={r.status} />
                </div>
                <p className="text-muted small mb-2">
                  {r.category?.icon} {r.category?.name} &middot; {r.city?.name_en || r.city?.name || 'Unknown city'}
                </p>
                <p className="card-text small text-secondary flex-grow-1">
                  {(r.description || '').slice(0, 110)}{(r.description || '').length > 110 ? '...' : ''}
                </p>
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <span className="text-muted small">{new Date(r.created_at).toLocaleDateString()}</span>
                  <Link className="btn btn-sm btn-outline-success" to={`/reports/${r.id}`}>View report</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
