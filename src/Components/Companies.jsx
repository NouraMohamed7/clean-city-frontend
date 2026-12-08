import { useEffect, useState } from 'react'
import { companyService } from '../services'

function parseAreas(raw) {
  if (!raw) return []
  if (Array.isArray(raw)) return raw
  try {
    const v = JSON.parse(raw)
    return Array.isArray(v) ? v : [String(v)]
  } catch {
    return String(raw).split(',').map((s) => s.trim()).filter(Boolean)
  }
}

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    companyService
      .list()
      .then(({ items }) => alive && setCompanies(items))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Companies</h1>
      <p className="text-muted mb-4">Waste management companies working with the city, and the zones they cover.</p>

      {loading && <p className="text-muted">Loading companies...</p>}
      {error && <div className="alert alert-warning">Could not load companies: {error}</div>}
      {!loading && !error && companies.length === 0 && <p className="text-muted">No companies listed yet.</p>}

      <div className="row g-4">
        {companies.map((c) => {
          const areas = parseAreas(c.coverage_areas)
          return (
            <div className="col-12 col-md-6 col-lg-4" key={c.id}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title mb-1">{c.name}</h5>
                  <p className="text-muted small mb-3">{c.city?.name_en || c.city?.name}</p>
                  <div className="mb-3">
                    {areas.length > 0 ? areas.map((a) => (
                      <span key={a} className="badge rounded-pill me-1 mb-1" style={{ background: '#ecfdf5', color: '#065f46', fontWeight: 500 }}>{a}</span>
                    )) : <span className="text-muted small">No zones listed</span>}
                  </div>
                  <ul className="list-unstyled small text-secondary mb-0 mt-auto">
                    {c.phone && <li>Phone: {c.phone}</li>}
                    {c.email && <li>Email: {c.email}</li>}
                    <li>Rating: {Number(c.rating_average || 0).toFixed(1)} / 5</li>
                    <li>Resolved reports: {c.total_resolved ?? 0}</li>
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
