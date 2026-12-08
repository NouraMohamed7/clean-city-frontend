import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { reportService } from '../services'
import { StatusBadge } from './Reports'

export default function ReportDetail() {
  const { id } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [broken, setBroken] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    reportService
      .get(id)
      .then((r) => alive && setReport(r))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [id])

  if (loading) return <div className="container py-5"><p className="text-muted">Loading report...</p></div>
  if (error || !report) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Could not load this report: {error || 'not found'}</div>
        <Link to="/reports" className="btn btn-outline-success btn-sm">Back to reports</Link>
      </div>
    )
  }

  const photo = report.images?.[0]?.image_url

  return (
    <div className="container py-5">
      <Link to="/reports" className="text-decoration-none small" style={{ color: '#065f46' }}>&larr; All reports</Link>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mt-2 mb-4">
        <div>
          <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>{report.title}</h1>
          <p className="text-muted mb-0">
            {report.category?.icon} {report.category?.name} &middot; {report.city?.name_en || report.city?.name}
          </p>
        </div>
        <StatusBadge status={report.status} />
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="rounded overflow-hidden shadow-sm" style={{ background: '#f1f5f9', minHeight: 260 }}>
            {photo && !broken ? (
              <img src={photo} alt="" onError={() => setBroken(true)} style={{ width: '100%', display: 'block' }} />
            ) : (
              <div className="d-flex align-items-center justify-content-center" style={{ height: 260 }}>No photo</div>
            )}
          </div>
          <p className="mt-3">{report.description}</p>
        </div>
        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="text-uppercase text-muted small mb-3">Details</h6>
              <dl className="row mb-0 small">
                <dt className="col-5">Address</dt><dd className="col-7">{report.address || 'Not given'}</dd>
                <dt className="col-5">Severity</dt><dd className="col-7 text-capitalize">{report.severity}</dd>
                <dt className="col-5">Reported</dt><dd className="col-7">{new Date(report.created_at).toLocaleString()}</dd>
                <dt className="col-5">Upvotes</dt><dd className="col-7">{report.upvotes_count ?? 0}</dd>
                <dt className="col-5">Company</dt><dd className="col-7">{report.assigned_company?.name || 'Not assigned yet'}</dd>
                <dt className="col-5">Location</dt>
                <dd className="col-7">{report.latitude}, {report.longitude}</dd>
              </dl>
            </div>
          </div>
          {report.status_history?.length > 0 && (
            <div className="card border-0 shadow-sm mt-3">
              <div className="card-body">
                <h6 className="text-uppercase text-muted small mb-3">History</h6>
                <ul className="list-unstyled small mb-0">
                  {report.status_history.map((h) => (
                    <li key={h.id} className="mb-2">
                      <span className="text-capitalize fw-semibold">{String(h.to_status || h.status || '').replace('_', ' ')}</span>
                      <span className="text-muted"> - {new Date(h.created_at).toLocaleString()}</span>
                      {h.note ? <div className="text-secondary">{h.note}</div> : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
