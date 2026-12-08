import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(email.trim(), password)
      navigate(location.state?.from || '/reports', { replace: true })
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 460 }}>
      <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Login</h1>
      <p className="text-muted mb-4">Sign in to report waste and follow your reports.</p>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <form onSubmit={onSubmit} className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input id="email" type="email" className="form-control" value={email} autoComplete="email"
              onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input id="password" type="password" className="form-control" value={password} autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn text-white w-100" style={{ backgroundColor: '#16a34a' }} disabled={busy}>
            {busy ? 'Signing in...' : 'Login'}
          </button>
        </div>
      </form>

      <p className="text-muted small mt-3 mb-0">
        No account yet? <Link to="/register" style={{ color: '#16a34a' }}>Register</Link>
      </p>
    </div>
  )
}
