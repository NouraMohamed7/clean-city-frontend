import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { cityService } from '../services'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [cities, setCities] = useState([])
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', city_id: '', role: 'user',
    company_name: '', company_phone: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    cityService.list().then(({ items }) => setCities(items)).catch(() => setCities([]))
  }, [])

  function update(field) {
    return (event) => setForm((f) => ({ ...f, [field]: event.target.value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const city = cities.find((c) => String(c.id) === String(form.city_id))
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      password_confirmation: form.password_confirmation,
      role: form.role,
      city_id: form.city_id || null,
    }
    if (form.role === 'company') {
      payload.company = {
        name: form.company_name.trim(),
        city_id: form.city_id || null,
        phone: form.company_phone.trim() || null,
        // The company is placed on its city centre until it sets its own point.
        latitude: city?.latitude ?? 0,
        longitude: city?.longitude ?? 0,
      }
    }
    try {
      await register(payload)
      navigate('/reports', { replace: true })
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Create an account</h1>
      <p className="text-muted mb-4">Citizens report waste. Companies get the reports for their area.</p>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <form onSubmit={onSubmit} className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Full name</label>
            <input id="name" className="form-control" value={form.name} onChange={update('name')} required />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input id="email" type="email" className="form-control" value={form.email} onChange={update('email')} autoComplete="email" required />
          </div>
          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="password">Password</label>
              <input id="password" type="password" className="form-control" value={form.password} onChange={update('password')} autoComplete="new-password" required />
              <div className="form-text">At least 8 characters.</div>
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label" htmlFor="password_confirmation">Repeat password</label>
              <input id="password_confirmation" type="password" className="form-control" value={form.password_confirmation} onChange={update('password_confirmation')} autoComplete="new-password" required />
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
              <label className="form-label" htmlFor="role">Account type</label>
              <select id="role" className="form-select" value={form.role} onChange={update('role')}>
                <option value="user">Citizen</option>
                <option value="company">Cleaning company</option>
              </select>
            </div>
          </div>

          {form.role === 'company' && (
            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-7">
                <label className="form-label" htmlFor="company_name">Company name</label>
                <input id="company_name" className="form-control" value={form.company_name} onChange={update('company_name')} required />
              </div>
              <div className="col-12 col-sm-5">
                <label className="form-label" htmlFor="company_phone">Phone</label>
                <input id="company_phone" className="form-control" value={form.company_phone} onChange={update('company_phone')} />
              </div>
            </div>
          )}

          <button className="btn text-white w-100" style={{ backgroundColor: '#16a34a' }} disabled={busy}>
            {busy ? 'Creating account...' : 'Create account'}
          </button>
        </div>
      </form>

      <p className="text-muted small mt-3 mb-0">
        Already have an account? <Link to="/login" style={{ color: '#16a34a' }}>Login</Link>
      </p>
    </div>
  )
}
