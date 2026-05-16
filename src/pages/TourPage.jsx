import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import Header from '../components/Header'
import DaySection from '../components/DaySection'
import { useTours } from '../context/TourContext'
import { useAuth } from '../context/AuthContext'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&q=80',
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80',
  'https://images.unsplash.com/photo-1429514513361-8fa32282fd5f?w=900&q=80',
]

export default function TourPage() {
  const { tourId } = useParams()
  const { getTour, addDay, deleteDay } = useTours()
  const { isAdmin } = useAuth()
  const tour = getTour(tourId)

  const [showAddDay, setShowAddDay] = useState(false)
  const [newDate, setNewDate] = useState('')
  const [newCity, setNewCity] = useState('')
  const [copied, setCopied] = useState(false)

  if (!tour) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
        <Header />
        <div style={{ maxWidth: '480px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
          <p style={{ fontSize: '48px' }}>🤔</p>
          <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>Tour not found</h1>
          <Link to="/" style={{ color: 'var(--amber)' }}>← Back to tours</Link>
        </div>
      </div>
    )
  }

  const imgSrc = HERO_IMAGES[tour.id.charCodeAt(5) % HERO_IMAGES.length]
  const fmt = (d) => { try { return format(parseISO(d), 'MMM d, yyyy') } catch { return d } }
  const allEvents = tour.days.flatMap(d => d.events)
  const counts = allEvents.reduce((a, e) => { a[e.type] = (a[e.type] || 0) + 1; return a }, {})

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleAddDay() {
    if (!newDate || !newCity) return alert('Enter a date and city.')
    addDay(tourId, newDate, newCity)
    setNewDate(''); setNewCity(''); setShowAddDay(false)
  }

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: '10px',
    border: '1.5px solid rgba(255,255,255,0.1)',
    fontSize: '14px', outline: 'none',
    color: 'var(--text)', background: 'var(--dark-2)', colorScheme: 'dark',
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
      <Header />

      <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
        <img src={imgSrc} alt="" style={{
          width: '100%', height: '100%', objectFit: 'cover',
          filter: 'brightness(0.45) saturate(0.7)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, var(--dark) 0%, transparent 60%)',
        }} />
        <div style={{
          position: 'absolute', bottom: '28px', left: '24px', right: '24px',
          maxWidth: '660px', margin: '0 auto',
        }}>
          <Link to="/" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
            ← All tours
          </Link>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ width: '32px', height: '4px', borderRadius: '99px', background: tour.color || 'var(--amber)', marginBottom: '8px' }} />
              <h1 style={{
                fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: '700',
                color: '#fff', lineHeight: '1.2', marginBottom: '4px',
              }}>{tour.name}</h1>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>{tour.band}</p>
            </div>
            <button onClick={copyLink} style={{
              padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: '500',
              background: copied ? 'rgba(107,184,138,0.2)' : 'rgba(255,255,255,0.12)',
              color: copied ? '#6BB88A' : '#fff',
              border: copied ? '1px solid rgba(107,184,138,0.3)' : '1px solid rgba(255,255,255,0.15)',
              cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s', backdropFilter: 'blur(8px)',
            }}>
              {copied ? '✓ Copied!' : '🔗 Share'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 24px 60px' }}>

        <div style={{
          background: 'var(--dark-3)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)', padding: '16px 20px',
          marginBottom: '32px', marginTop: '-4px',
          display: 'flex', flexWrap: 'wrap', gap: '20px',
        }}>
          {[
            { label: 'Dates', val: `${fmt(tour.startDate)} — ${fmt(tour.endDate)}` },
            { label: 'Days', val: tour.days.length },
            { label: 'Total events', val: allEvents.length },
          ].map(({ label, val }) => (
            <div key={label}>
              <p style={{ fontSize: '10px', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '3px' }}>{label}</p>
              <p style={{ fontSize: '14px', color: 'var(--text)', fontWeight: '500' }}>{val}</p>
            </div>
          ))}
          {Object.entries(counts).length > 0 && (
            <div style={{ width: '100%', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {Object.entries(counts).map(([type, count]) => (
                <span key={type} style={{
                  padding: '3px 10px', borderRadius: '99px', fontSize: '11px',
                  fontWeight: '500', background: 'rgba(255,255,255,0.06)', color: 'var(--text-2)',
                }}>{count} {type}{count > 1 ? 's' : ''}</span>
              ))}
            </div>
          )}
        </div>

        {tour.days.length === 0 ? (
          <div style={{
            padding: '60px 24px', textAlign: 'center',
            border: '1.5px dashed rgba(255,255,255,0.08)', borderRadius: 'var(--radius-xl)',
          }}>
            <p style={{ fontSize: '44px', marginBottom: '14px' }}>📅</p>
            <h2 style={{ fontSize: '20px', color: 'var(--text)', marginBottom: '8px' }}>No days yet</h2>
            <p style={{ color: 'var(--text-3)', fontSize: '14px' }}>
              {isAdmin ? 'Add the first day below.' : 'The itinerary is being prepared.'}
            </p>
          </div>
        ) : (
          tour.days.map(day => (
            <DaySection key={day.id} day={day} tourId={tourId} onDeleteDay={(id) => deleteDay(tourId, id)} />
          ))
        )}

        {isAdmin && (
          <div style={{ marginTop: '8px' }}>
            {!showAddDay ? (
              <button onClick={() => setShowAddDay(true)} style={{
                width: '100%', padding: '12px', background: 'transparent',
                color: 'var(--amber)', border: '1.5px dashed rgba(200,150,74,0.35)',
                borderRadius: 'var(--radius)', fontSize: '14px', fontWeight: '500', cursor: 'pointer',
              }}>+ Add day</button>
            ) : (
              <div style={{
                background: 'var(--dark-3)', borderRadius: 'var(--radius)',
                border: '1px solid var(--border-2)', padding: '20px',
              }}>
                <h3 style={{ fontSize: '16px', marginBottom: '16px', color: 'var(--text)' }}>Add a day</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-3)', fontWeight: '500', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</label>
                    <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-3)', fontWeight: '500', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>City</label>
                    <input type="text" placeholder="e.g. Surabaya, Indonesia" value={newCity} onChange={e => setNewCity(e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={handleAddDay} style={{
                    padding: '9px 20px', background: 'var(--amber)', color: '#1A0F00',
                    border: 'none', borderRadius: '9px', fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                  }}>Add day</button>
                  <button onClick={() => setShowAddDay(false)} style={{
                    padding: '9px 16px', background: 'rgba(255,255,255,0.06)',
                    color: 'var(--text-3)', border: '1px solid var(--border)',
                    borderRadius: '9px', fontSize: '13px', cursor: 'pointer',
                  }}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        )}

        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-3)', marginTop: '48px' }}>
          Tourly · Share this page with your team
        </p>
      </div>
    </div>
  )
}
