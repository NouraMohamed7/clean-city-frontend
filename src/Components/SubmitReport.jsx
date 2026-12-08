import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { categoryService, cityService, reportService } from '../services'

export default function SubmitReport() {
  const { isAuthenticated, ready } = useAuth()
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [cities, setCities] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    title: '', description: '', severity: 'medium', city_id: '', category_id: '', address: '', latitude: '', longitude: '',
  })
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const [locating, setLocating] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    cityService.list().then(({ items }) => setCities(items)).catch(() => setCities([]))
    categoryService.list().then(({ items }) => setCategories(items)).catch(() => setCategories([]))
  }, [])

  function update(field) {
    return (event) => setForm((f) => ({ ...f, [field]: event.target.value }))
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError('This browser cannot read your location. Type the coordinates instead.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
        }))
        setLocating(false)
      },
      () => {
        setError('Could not read your location. Allow location access, or type the coordinates.')
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const data = new FormData()
    Object.entries(form).forEach(([key, value]) => data.append(key, value))
    files.forEach((file) => data.append('images[]', file))
    try {
      const report = await reportService.create(data)
      navigate(`/reports/${report.id}`, { replace: true })
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  if (ready && !isAuthenticated) {
    return (
      <div className="container py-5" style={{ maxWidth: 520 }}>
        <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Report waste</h1>
        <p className="text-muted">You need an account to submit a report, so the city can follow up with you.</p>
        <div className="d-flex gap-2">
          <Link to="/login" state={{ from: '/reports/new' }} className="btn text-white" style={{ backgroundColor: '#16a34a' }}>Login</Link>
          <Link to="/register" className="btn btn-outline-success">Create an account</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5" style={{ maxWidth: 640 }}>
      <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Report waste</h1>
      <p className="text-muted mb-4">A photo and a location are what the cleaning team needs most.</p>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <form onSubmit={onSubmit} className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label" htmlFor="title">What is it?</label>
            <input id="title" className="form-control" value={form.title} onChange={update('title')} required placeholder="Pile of rubbish on the corner" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea id="description" className="form-control" rows="3" value={form.description} onChange={update('description')} required minLength={20} placeholder="At least 20 characters: what you see, how bad it is, anything that helps." />
          </div>
          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="category_id">Type of waste</label>
              <select id="category_id" className="form-select" value={form.category_id} onChange={update('category_id')} required>
                <option value="">Choose a type</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </select>
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="severity">How serious</label>
              <select id="severity" className="form-select" value={form.severity} onChange={update('severity')}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="city_id">City</label>
              <select id="city_id" className="form-select" value={form.city_id} onChange={update('city_id')} required>
                <option value="">Choose a city</option>
                {cities.map((c) => <option key={c.id} value={c.id}>{c.name_en || c.name}</option>)}
              </select>
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="address">Address (optional)</label>
              <input id="address" className="form-control" value={form.address} onChange={update('address')} placeholder="Street and landmark" />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <input id="latitude" className="form-control" style={{ maxWidth: 160 }} value={form.latitude} onChange={update('latitude')} placeholder="Latitude" required />
              <input id="longitude" className="form-control" style={{ maxWidth: 160 }} value={form.longitude} onChange={update('longitude')} placeholder="Longitude" required />
              <button type="button" className="btn btn-outline-success btn-sm" onClick={useMyLocation} disabled={locating}>
                {locating ? 'Finding you...' : 'Use my location'}
              </button>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="images">Photo (optional, up to 5)</label>
            <input id="images" ref={fileRef} type="file" className="form-control" accept="image/*" multiple
              onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} />
            {files.length > 0 && <div className="form-text">{files.length} photo(s) selected.</div>}
          </div>

          <button id="submit-report" type="submit" className="btn text-white w-100" style={{ backgroundColor: '#16a34a' }} disabled={busy}>
            {busy ? 'Sending...' : 'Send report'}
          </button>
        </div>
      </form>
    </div>
  )
}
