import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // Form state
  const [form, setForm] = useState({
    serviceName: '',
    endpointUrl: '',
    status: 'Operational',
    severity: 'Low',
    notes: '',
  })

  // Incidents list & UI state
  const [incidents, setIncidents] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')

  // Fetch incidents on mount
  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const res = await fetch('/api/incidents')
        const data = await res.json()
        if (res.ok) setIncidents(data)
        else throw new Error(data.message || 'Failed to load incidents')
      } catch (err) {
        setMessage(err.message || 'Error loading incidents')
        setMessageType('error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Keep form in sync (controlled inputs)
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  // Submit new incident
  const handleSubmit = async (e) => {
    e.preventDefault()
    // Client-side required check
    if (!form.serviceName.trim() || !form.endpointUrl.trim()) {
      setMessage('serviceName and endpointUrl are required')
      setMessageType('error')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setMessage('Incident created')
        setMessageType('success')
        setForm({ serviceName: '', endpointUrl: '', status: 'Operational', severity: 'Low', notes: '' })
        setIncidents((prev) => [...prev, data])
      } else {
        setMessage(data.message || 'Failed to create incident')
        setMessageType('error')
      }
    } catch (err) {
      setMessage('Network error')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  // Delete incident
  const handleDelete = async (id) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/incidents/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (res.ok) {
        setMessage('Incident deleted')
        setMessageType('success')
        setIncidents((prev) => prev.filter((i) => i._id !== id))
      } else {
        setMessage(data.message || 'Failed to delete incident')
        setMessageType('error')
      }
    } catch (err) {
      setMessage('Network error')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  // Update incident status
  const handleStatusUpdate = async (id, newStatus) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/incidents/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const data = await res.json()
      if (res.ok) {
        setMessage('Status updated')
        setMessageType('success')
        setIncidents((prev) =>
          prev.map((i) => (i._id === id ? { ...i, status: newStatus } : i))
        )
      } else {
        setMessage(data.message || 'Failed to update status')
        setMessageType('error')
      }
    } catch (err) {
      setMessage('Network error')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  // Filtered incidents
  const filtered = incidents.filter(
    (i) => filter === 'All' || i.status === filter
  )

  // Auto-clear message after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000)
      return () => clearTimeout(timer)
    }
  }, [message])

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        {/* Form section */}
        <div style={{ marginBottom: '24px', textAlign: 'left', width: '100%' }}>
          <h2>Create Incident</h2>
          <form onSubmit={handleSubmit} style={{ marginBottom: '16px' }}>
            <label>
              Service Name
              <input
                type="text"
                name="serviceName"
                value={form.serviceName}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                }}
              />
            </label>
            <label>
              Endpoint URL
              <input
                type="text"
                name="endpointUrl"
                value={form.endpointUrl}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                }}
              />
            </label>
            <label>
              Status
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                }}
              >
                <option value="Operational">Operational</option>
                <option value="Degraded">Degraded</option>
                <option value="Down">Down</option>
              </select>
            </label>
            <label>
              Severity
              <select
                name="severity"
                value={form.severity}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                }}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </label>
            <label>
              Notes
              <input
                type="text"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '12px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  resize: 'vertical',
                }}
              />
            </label>
            <button
              type="submit"
              style={{
                background: '#aa3bff',
                color: '#fff',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Add Incident
            </button>
          </form>
          {message && (
            <div
              style={{
                padding: '8px 12px',
                marginTop: '8px',
                borderRadius: '4px',
                color: messageType === 'success' ? '#1a7c3c' : '#b00',
                background: messageType === 'success' ? '#d1e7dd' : '#f8d7da',
                border: `1px solid ${messageType === 'success' ? '#1a7c3c' : '#f1a0a0'}`,
              }}
            >
              {message}
            </div>
          )}
        </div>

        {/* Filter buttons */}
        <div style={{ marginBottom: '16px', textAlign: 'left' }}>
          <button
            style={{
              marginRight: '8px',
              padding: '6px 12px',
              border: '1px solid #e5e4e7',
              background: filter === 'All' ? '#aa3bff' : '#fff',
              color: filter === 'All' ? '#fff' : '#202020',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={() => setFilter('All')}
          >
            All
          </button>
          <button
            style={{
              marginRight: '8px',
              padding: '6px 12px',
              border: '1px solid #e5e4e7',
              background: filter === 'Operational' ? '#aa3bff' : '#fff',
              color: filter === 'Operational' ? '#fff' : '#202020',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={() => setFilter('Operational')}
          >
            Operational
          </button>
          <button
            style={{
              marginRight: '8px',
              padding: '6px 12px',
              border: '1px solid #e5e4e7',
              background: filter === 'Degraded' ? '#aa3bff' : '#fff',
              color: filter === 'Degraded' ? '#fff' : '#202020',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={() => setFilter('Degraded')}
          >
            Degraded
          </button>
          <button
            style={{
              padding: '6px 12px',
              border: '1px solid #e5e4e7',
              background: filter === 'Down' ? '#aa3bff' : '#fff',
              color: filter === 'Down' ? '#fff' : '#202020',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={() => setFilter('Down')}
          >
            Down
          </button>
        </div>

        {/* Loading indicator */}
        {loading && <p style={{ textAlign: 'center', margin: '32px 0' }}>Loading…</p>}

        {/* Incident cards */}
        {!loading && filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: '#6b6375' }}>
            No incidents match the selected filter.
          </p>
        )}

        {filtered.map((inc) => (
          <div
            key={inc._id}
            style={{
              border: '1px solid #e5e4e7',
              borderRadius: '4px',
              padding: '16px',
              marginBottom: '16px',
              background: '#fff',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontWeight: 'bold' }}>{inc.serviceName}</span>
              <span
                style={{
                  padding: '4px 8px',
                  borderRadius: '10px',
                  background:
                    inc.status === 'Operational'
                      ? '#d1e7dd'
                      : inc.status === 'Degraded'
                      ? '#fff3cd'
                      : '#f8d7da',
                  color:
                    inc.status === 'Operational'
                      ? '#0f5132'
                      : inc.status === 'Degraded'
                      ? '#664203'
                      : '#842029',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                {inc.status}
              </span>
            </div>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>URL:</strong> {inc.endpointUrl}
            </p>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>Severity:</strong> {inc.severity}
            </p>
            {inc.notes && (
              <p style={{ margin: '8px 0', fontSize: '14px', color: '#6b6375' }}>
                {inc.notes}
              </p>
            )}
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              {/* Change Status button */}
              <button
                style={{
                  flex: 1,
                  padding: '6px',
                  border: '1px solid #aa3bff',
                  background: '#f0e6ff',
                  color: '#aa3bff',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
                onClick={() => handleStatusUpdate(inc._id, 'Operational')}
              >
                Operational
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '6px',
                  border: '1px solid #aaa',
                  background: '#f8f9fa',
                  color: '#333',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
                onClick={() => handleStatusUpdate(inc._id, 'Degraded')}
              >
                Degraded
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '6px',
                  border: '1px solid #dc3545',
                  background: '#f8d7da',
                  color: '#dc3545',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
                onClick={() => handleStatusUpdate(inc._id, 'Down')}
              >
                Down
              </button>
              {/* Delete button */}
              <button
                style={{
                  marginLeft: '8px',
                  padding: '6px 12px',
                  border: '1px solid #dc3545',
                  background: '#f8d7da',
                  color: '#dc3545',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
                onClick={() => handleDelete(inc._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

export default App
