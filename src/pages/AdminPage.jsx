import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import Header from '../components/Header'
import { useTours } from '../context/TourContext'
import { useAuth } from '../context/AuthContext'

const TOUR_COLORS = ['#C8964A','#5B9BD5','#6BB88A','#A67EC8','#D47E7E','#6BBFB5','#E0B572']

export default function AdminPage() {
  const { isAdmin } = useAuth()
  const { tours, createTour, deleteTour } = useTours()
  const navigate = useNavigate()
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', band: '', startDate: '', endDate: '', color: '#C8964A' })

  function set(k, v) { setForm(p => ({ ...p, [k]: v })) }

  function handleCreate(e) {
    e.preventDefault()
    if (!form.name || !form.band || !form.startDate || !form.endDate) return alert('Fill in all fields.')
    const id = createTour(form)
    setShowCreate(false)
    setForm({ name: '', band: '', startDate: '', endDate: '', color: '#C8964A' })
    navigate(`/tour/${id}`)
  }

  function handleDelete(id, name) {
    if (confirm(`Delete "${name}"? This cannot be undone.`)) deleteTour(id)
  }

  const fmt = (d) => { try { return format(parseISO(d), 'MMM d, yyyy') } catch { return d } }

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: '10px',
    border: '1.5px solid rgba(255,255,255,0.1)',
    fontSize: '14px', outline: 'none', color: 'var(--text)', background: 'var(--dark-2)',
  }
  const labelStyle = {
    display: 'block', fontSize: '11px', fontWeight: '500',
    color: 'var(--text-3)', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px',
  }

  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
        <Header />
        <div style={{ maxWidth: '480px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
          <p style={{ fontSize: '48px' }}>🔒</p>
          <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>Admin only</h1>
          <p style={{ color: 'var(--text-3)', marginBottom: '20px' }}>Log in as admin to manage tours.</p>
          <Link to="/" style={{ color: 'var(--amber)' }}>← Back to tours</Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
      <Header />
      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '40px 24px' }}>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text)', letterSpacing: '-0.4px', marginBottom: '6px' }}>
              Manage tours
            </h1>
            <p style={{ color: 'var(--text-3)', fontSize: '14px' }}>Create and edit tours for your team.</p>
          </div>
          <button onClick={() => setShowCreate(!showCreate)} style={{
            padding: '10px 20px', background: 'var(--amber)', color: '#1A0F00',
            border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', flexShrink: 0,
          }}>+ New tour</button>
        </div>

        {showCreate && (
          <div style={{
            background: 'var(--dark-3)', borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-2)', padding: '24px', marginBottom: '24px',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: 'var(--text)' }}>
              Create new tour
            </h2>
            <form onSubmit={handleCreate}>
              <div style={{ display: 'grid', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Tour name</label>
                  <input style={inputStyle} placeholder="e.g. Southeast Asia Summer Tour 2024"
                    value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Band / artist name</label>
                  <input style={inputStyle} placeholder="e.g. The Resonants"
                    value={form.band} onChange={e => set('band', e.target.value)} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={labelStyle}>Start date</label>
                    <input type="date" style={{ ...inputStyle, colorScheme: 'dark' }} value={form.startDate} onChange={e => set('startDate', e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>End date</label>
                    <input type="date" style={{ ...inputStyle, colorScheme: 'dark' }} value={form.endDate} onChange={e => set('endDate', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Tour color</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {TOUR_COLORS.map(c => (
                      <button key={c} type="button" onClick={() => set('color', c)} style={{
                        width: '28px', height: '28px', borderRadius: '50%', background: c,
                        border: form.color === c ? '3px solid #fff' : '3px solid transparent',
                        cursor: 'pointer', outline: form.color === c ? '2px solid ' + c : 'none',
                        outlineOffset: '2px',
                      }} />
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '22px' }}>
                <button type="submit" style={{
                  padding: '10px 24px', background: 'var(--amber)', color: '#1A0F00',
                  border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '500', cursor: 'pointer',
                }}>Create tour</button>
                <button type="button" onClick={() => setShowCreate(false)} style={{
                  padding: '10px 18px', background: 'rgba(255,255,255,0.06)',
                  color: 'var(--text-2)', border: '1px solid var(--border)',
                  borderRadius: '9px', fontSize: '14px', cursor: 'pointer',
                }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {tours.length === 0 ? (
          <div style={{
            padding: '60px 24px', textAlign: 'center',
            border: '1.5px dashed rgba(255,255,255,0.08)', borderRadius: 'var(--radius-xl)',
          }}>
            <p style={{ fontSize: '44px', marginBottom: '14px' }}>🗺</p>
            <p style={{ color: 'var(--text-3)' }}>No tours yet. Create your first one above.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tours.map(t => (
              <div key={t.id} style={{
                background: 'var(--dark-3)', borderRadius: 'var(--radius)',
                border: '1px solid var(--border)', padding: '16px 18px',
                display: 'flex', alignItems: 'center', gap: '14px',
              }}>
                <div style={{ width: '4px', alignSelf: 'stretch', borderRadius: '99px', background: t.color || 'var(--amber)', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: '500', color: 'var(--text)', fontSize: '15px', marginBottom: '2px' }}>{t.name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-3)' }}>
                    {t.band} · {fmt(t.startDate)} — {fmt(t.endDate)} · {t.days.length} days
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link to={`/tour/${t.id}`}>
                    <button style={{
                      padding: '7px 14px', background: 'var(--amber-pale)', color: 'var(--amber-light)',
                      border: '1px solid rgba(200,150,74,0.25)', borderRadius: '8px',
                      fontSize: '12px', fontWeight: '500', cursor: 'pointer',
                    }}>Edit itinerary</button>
                  </Link>
                  <button onClick={() => handleDelete(t.id, t.name)} style={{
                    padding: '7px 12px', background: 'rgba(212,126,126,0.1)', color: '#D47E7E',
                    border: '1px solid rgba(212,126,126,0.2)', borderRadius: '8px',
                    fontSize: '12px', cursor: 'pointer',
                  }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{
          marginTop: '40px', padding: '18px 20px',
          background: 'var(--dark-3)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)',
        }}>
          <p style={{ fontSize: '12px', color: 'var(--amber)', fontWeight: '500', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Admin password
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: '1.6' }}>
            Default password: <code style={{
              background: 'rgba(200,150,74,0.12)', color: 'var(--amber)',
              padding: '2px 8px', borderRadius: '5px', fontSize: '12px',
            }}>tourly2024</code>.
            To change it, update <code style={{ background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>ADMIN_PASSWORD</code> in <code style={{ background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>src/context/AuthContext.jsx</code> and redeploy.
          </p>
        </div>
      </div>
    </div>
  )
}
