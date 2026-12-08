import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { reportService } from '../services'

const COLORS = {
  pending: '#f59e0b',
  assigned: '#3b82f6',
  in_progress: '#6366f1',
  resolved: '#10b981',
  rejected: '#ef4444',
}

export default function Map() {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)
  const [reports, setReports] = useState([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Create the map once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, { scrollWheelZoom: true }).setView([30.0444, 31.2357], 8)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    reportService
      .list({ status, per_page: 200 })
      .then(({ items }) => alive && setReports(items.filter((r) => r.latitude && r.longitude)))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [status])

  // Draw the pins whenever the data changes.
  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    layer.clearLayers()
    reports.forEach((r) => {
      const color = COLORS[r.status] || '#6b7280'
      L.circleMarker([Number(r.latitude), Number(r.longitude)], {
        radius: 9,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.9,
      })
        .bindPopup(
          `<strong>${r.title}</strong><br/>` +
            `${r.category?.name || ''} &middot; ${String(r.status).replace('_', ' ')}<br/>` +
            `<a href="/reports/${r.id}">Open report</a>`
        )
        .addTo(layer)
    })
  }, [reports])

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1" style={{ color: '#065f46' }}>Map</h1>
          <p className="text-muted mb-0">Reported waste across the city. Tap a pin to see the report.</p>
        </div>
        <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)} style={{ maxWidth: 200 }}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="assigned">Assigned</option>
          <option value="in_progress">In progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {error && <div className="alert alert-warning">Could not load reports: {error}</div>}

      <div ref={containerRef} style={{ height: 520, borderRadius: 12, overflow: 'hidden' }} className="shadow-sm" />

      <div className="d-flex flex-wrap gap-3 mt-3 small text-muted">
        {Object.entries(COLORS).map(([key, color]) => (
          <span key={key} className="d-inline-flex align-items-center gap-2">
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
            {String(key).replace('_', ' ')}
          </span>
        ))}
        <span className="ms-auto">{loading ? 'Loading pins...' : `${reports.length} reports on the map`}</span>
      </div>
    </div>
  )
}
